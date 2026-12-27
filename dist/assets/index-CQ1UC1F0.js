(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=t(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nl="170",wu=0,Hc=1,Eu=2,dd=1,ud=2,hi=3,Ni=0,on=1,At=2,fi=0,ns=1,Ln=2,Bc=3,Uc=4,Cu=5,Zi=100,Tu=101,Au=102,Ru=103,Pu=104,Iu=200,Ou=201,Lu=202,Nu=203,Hr=204,Br=205,Du=206,Fu=207,Hu=208,Bu=209,Uu=210,ku=211,zu=212,Gu=213,Vu=214,Ur=0,kr=1,zr=2,Us=3,Gr=4,Vr=5,Wr=6,qr=7,fd=0,Wu=1,qu=2,Oi=0,pd=1,md=2,gd=3,Dl=4,$u=5,xd=6,vd=7,yd=300,ks=301,zs=302,$r=303,Kr=304,Ra=306,Zt=1e3,Qi=1001,Xr=1002,Sn=1003,Ku=1004,Uo=1005,Jn=1006,ka=1007,es=1008,gi=1009,_d=1010,Sd=1011,wo=1012,Fl=1013,is=1014,Zn=1015,pi=1016,Hl=1017,Bl=1018,Gs=1020,Md=35902,bd=1021,wd=1022,Vn=1023,Ed=1024,Cd=1025,Ls=1026,Vs=1027,Ul=1028,kl=1029,Td=1030,zl=1031,Gl=1033,ma=33776,ga=33777,xa=33778,va=33779,Yr=35840,Jr=35841,Zr=35842,jr=35843,Qr=36196,el=37492,tl=37496,nl=37808,il=37809,sl=37810,ol=37811,al=37812,rl=37813,ll=37814,cl=37815,hl=37816,dl=37817,ul=37818,fl=37819,pl=37820,ml=37821,ya=36492,gl=36494,xl=36495,Ad=36283,vl=36284,yl=36285,_l=36286,Xu=3200,Yu=3201,Rd=0,Ju=1,Pi="",Mt="srgb",$s="srgb-linear",Pa="linear",St="srgb",hs=7680,kc=519,Zu=512,ju=513,Qu=514,Pd=515,ef=516,tf=517,nf=518,sf=519,zc=35044,Ps=35048,Gc="300 es",ui=2e3,Ma=2001;class Ks{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const o=i.indexOf(t);o!==-1&&i.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let o=0,a=i.length;o<a;o++)i[o].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],za=Math.PI/180,Sl=180/Math.PI;function Xs(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[s&255]+Qt[s>>8&255]+Qt[s>>16&255]+Qt[s>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function Jt(s,e,t){return Math.max(e,Math.min(t,s))}function of(s,e){return(s%e+e)%e}function Ga(s,e,t){return(1-t)*s+t*e}function ao(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class H{constructor(e=0,t=0){H.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*n-a*i+e.x,this.y=o*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class st{constructor(e,t,n,i,o,a,r,l,c){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,a,r,l,c)}set(e,t,n,i,o,a,r,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=r,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,o=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],x=n[8],v=i[0],p=i[3],m=i[6],g=i[1],y=i[4],_=i[7],R=i[2],A=i[5],C=i[8];return o[0]=a*v+r*g+l*R,o[3]=a*p+r*y+l*A,o[6]=a*m+r*_+l*C,o[1]=c*v+h*g+d*R,o[4]=c*p+h*y+d*A,o[7]=c*m+h*_+d*C,o[2]=u*v+f*g+x*R,o[5]=u*p+f*y+x*A,o[8]=u*m+f*_+x*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*r*c-n*o*h+n*r*l+i*o*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8],d=h*a-r*c,u=r*l-h*o,f=c*o-a*l,x=t*d+n*u+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return e[0]=d*v,e[1]=(i*c-h*n)*v,e[2]=(r*n-i*a)*v,e[3]=u*v,e[4]=(h*t-i*l)*v,e[5]=(i*o-r*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*o)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*a+c*r)+a+e,-i*c,i*l,-i*(-c*a+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(Va.makeScale(e,t)),this}rotate(e){return this.premultiply(Va.makeRotation(-e)),this}translate(e,t){return this.premultiply(Va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Va=new st;function Id(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ba(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function af(){const s=ba("canvas");return s.style.display="block",s}const Vc={};function yo(s){s in Vc||(Vc[s]=!0,console.warn(s))}function rf(s,e,t){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function lf(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function cf(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ft={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===St&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===St&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?Pa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Wc=[.64,.33,.3,.6,.15,.06],qc=[.2126,.7152,.0722],$c=[.3127,.329],Kc=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft.define({[$s]:{primaries:Wc,whitePoint:$c,transfer:Pa,toXYZ:Kc,fromXYZ:Xc,luminanceCoefficients:qc,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:Wc,whitePoint:$c,transfer:St,toXYZ:Kc,fromXYZ:Xc,luminanceCoefficients:qc,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}});let ds;class hf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ds===void 0&&(ds=ba("canvas")),ds.width=e.width,ds.height=e.height;const n=ds.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ds}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ba("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),o=i.data;for(let a=0;a<o.length;a++)o[a]=mi(o[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let df=0;class Od{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Xs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let a=0,r=i.length;a<r;a++)i[a].isDataTexture?o.push(Wa(i[a].image)):o.push(Wa(i[a]))}else o=Wa(i);n.url=o}return t||(e.images[this.uuid]=n),n}}function Wa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uf=0;class an extends Ks{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,n=Qi,i=Qi,o=Jn,a=es,r=Vn,l=gi,c=an.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Xs(),this.name="",this.source=new Od(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zt:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zt:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=yd;an.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,n=0,i=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*o,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*o,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*o,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,o;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],x=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,R=(m+1)/2,A=(h+u)/4,C=(d+v)/4,I=(x+p)/4;return y>_&&y>R?y<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(y),i=A/n,o=C/n):_>R?_<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(_),n=A/i,o=I/i):R<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(R),n=C/o,i=I/o),this.set(n,i,o,t),this}let g=Math.sqrt((p-x)*(p-x)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(p-x)/g,this.y=(d-v)/g,this.z=(u-h)/g,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ff extends Ks{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new an(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Od(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends ff{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ld extends an{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class pf extends an{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Po{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,o,a,r){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=o[a+0],f=o[a+1],x=o[a+2],v=o[a+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(r===1){e[t+0]=u,e[t+1]=f,e[t+2]=x,e[t+3]=v;return}if(d!==v||l!==u||c!==f||h!==x){let p=1-r;const m=l*u+c*f+h*x+d*v,g=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const R=Math.sqrt(y),A=Math.atan2(R,m*g);p=Math.sin(p*A)/R,r=Math.sin(r*A)/R}const _=r*g;if(l=l*p+u*_,c=c*p+f*_,h=h*p+x*_,d=d*p+v*_,p===1-r){const R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,o,a){const r=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=o[a],u=o[a+1],f=o[a+2],x=o[a+3];return e[t]=r*x+h*d+l*f-c*u,e[t+1]=l*x+h*u+c*d-r*f,e[t+2]=c*x+h*f+r*u-l*d,e[t+3]=h*x-r*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,o=e._z,a=e._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(i/2),d=r(o/2),u=l(n/2),f=l(i/2),x=l(o/2);switch(a){case"XYZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"YZX":this._x=u*h*d+c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d-u*f*x;break;case"XZY":this._x=u*h*d-c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d+u*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],o=t[8],a=t[1],r=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+r+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(a-i)*f}else if(n>r&&n>d){const f=2*Math.sqrt(1+n-r-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(o+c)/f}else if(r>d){const f=2*Math.sqrt(1+r-n-d);this._w=(o-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-r);this._w=(a-i)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,o=e._z,a=e._w,r=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*r+i*c-o*l,this._y=i*h+a*l+o*r-n*c,this._z=o*h+a*c+n*l-i*r,this._w=a*h-n*r-i*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,o=this._z,a=this._w;let r=a*e._w+n*e._x+i*e._y+o*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=a,this._x=n,this._y=i,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(e=0,t=0,n=0){E.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*i,this.y=o[1]*t+o[4]*n+o[7]*i,this.z=o[2]*t+o[5]*n+o[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,o=e.elements,a=1/(o[3]*t+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*i+o[12])*a,this.y=(o[1]*t+o[5]*n+o[9]*i+o[13])*a,this.z=(o[2]*t+o[6]*n+o[10]*i+o[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,o=e.x,a=e.y,r=e.z,l=e.w,c=2*(a*i-r*n),h=2*(r*t-o*i),d=2*(o*n-a*t);return this.x=t+l*c+a*d-r*h,this.y=n+l*h+r*c-o*d,this.z=i+l*d+o*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i,this.y=o[1]*t+o[5]*n+o[9]*i,this.z=o[2]*t+o[6]*n+o[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,o=e.z,a=t.x,r=t.y,l=t.z;return this.x=i*l-o*r,this.y=o*a-n*l,this.z=n*r-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qa.copy(this).projectOnVector(e),this.sub(qa)}reflect(e){return this.sub(qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qa=new E,Yc=new Po;class as{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(o,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(e.matrixWorld),this.union(ko)}const i=e.children;for(let o=0,a=i.length;o<a;o++)this.expandByObject(i[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),zo.subVectors(this.max,ro),us.subVectors(e.a,ro),fs.subVectors(e.b,ro),ps.subVectors(e.c,ro),bi.subVectors(fs,us),wi.subVectors(ps,fs),zi.subVectors(us,ps);let t=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-zi.z,zi.y,bi.z,0,-bi.x,wi.z,0,-wi.x,zi.z,0,-zi.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-zi.y,zi.x,0];return!$a(t,us,fs,ps,zo)||(t=[1,0,0,0,1,0,0,0,1],!$a(t,us,fs,ps,zo))?!1:(Go.crossVectors(bi,wi),t=[Go.x,Go.y,Go.z],$a(t,us,fs,ps,zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const oi=[new E,new E,new E,new E,new E,new E,new E,new E],Bn=new E,ko=new as,us=new E,fs=new E,ps=new E,bi=new E,wi=new E,zi=new E,ro=new E,zo=new E,Go=new E,Gi=new E;function $a(s,e,t,n,i){for(let o=0,a=s.length-3;o<=a;o+=3){Gi.fromArray(s,o);const r=i.x*Math.abs(Gi.x)+i.y*Math.abs(Gi.y)+i.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const mf=new as,lo=new E,Ka=new E;class rs{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):mf.setFromPoints(e).getCenter(n);let i=0;for(let o=0,a=e.length;o<a;o++)i=Math.max(i,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);const t=lo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(lo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(Ka)),this.expandByPoint(lo.copy(e.center).sub(Ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new E,Xa=new E,Vo=new E,Ei=new E,Ya=new E,Wo=new E,Ja=new E;class Vl{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Xa.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(Xa);const o=e.distanceTo(t)*.5,a=-this.direction.dot(Vo),r=Ei.dot(this.direction),l=-Ei.dot(Vo),c=Ei.lengthSq(),h=Math.abs(1-a*a);let d,u,f,x;if(h>0)if(d=a*l-r,u=a*r-l,x=o*h,d>=0)if(u>=-x)if(u<=x){const v=1/h;d*=v,u*=v,f=d*(d+a*u+2*r)+u*(a*d+u+2*l)+c}else u=o,d=Math.max(0,-(a*u+r)),f=-d*d+u*(u+2*l)+c;else u=-o,d=Math.max(0,-(a*u+r)),f=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*o+r)),u=d>0?-o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(d=Math.max(0,-(a*o+r)),u=d>0?o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c);else u=a>0?-o:o,d=Math.max(0,-(a*u+r)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Xa).addScaledVector(Vo,u),f}intersectSphere(e,t){ai.subVectors(e.center,this.origin);const n=ai.dot(this.direction),i=ai.dot(ai)-n*n,o=e.radius*e.radius;if(i>o)return null;const a=Math.sqrt(o-i),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,o,a,r,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(o=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||o>i||((o>n||isNaN(n))&&(n=o),(a<i||isNaN(i))&&(i=a),d>=0?(r=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(r=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,i,o){Ya.subVectors(t,e),Wo.subVectors(n,e),Ja.crossVectors(Ya,Wo);let a=this.direction.dot(Ja),r;if(a>0){if(i)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Ei.subVectors(this.origin,e);const l=r*this.direction.dot(Wo.crossVectors(Ei,Wo));if(l<0)return null;const c=r*this.direction.dot(Ya.cross(Ei));if(c<0||l+c>a)return null;const h=-r*Ei.dot(Ja);return h<0?null:this.at(h/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,t,n,i,o,a,r,l,c,h,d,u,f,x,v,p){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,a,r,l,c,h,d,u,f,x,v,p)}set(e,t,n,i,o,a,r,l,c,h,d,u,f,x,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=o,m[5]=a,m[9]=r,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=x,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/ms.setFromMatrixColumn(e,0).length(),o=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,o=e.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){const u=a*h,f=a*d,x=r*h,v=r*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+x*c,t[5]=u-v*c,t[9]=-r*l,t[2]=v-u*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,x=c*h,v=c*d;t[0]=u+v*r,t[4]=x*r-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-r,t[2]=f*r-x,t[6]=v+u*r,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,x=c*h,v=c*d;t[0]=u-v*r,t[4]=-a*d,t[8]=x+f*r,t[1]=f+x*r,t[5]=a*h,t[9]=v-u*r,t[2]=-a*c,t[6]=r,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,x=r*h,v=r*d;t[0]=l*h,t[4]=x*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-x,t[2]=-c,t[6]=r*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,x=r*l,v=r*c;t[0]=l*h,t[4]=v-u*d,t[8]=x*d+f,t[1]=d,t[5]=a*h,t[9]=-r*h,t[2]=-c*h,t[6]=f*d+x,t[10]=u-v*d}else if(e.order==="XZY"){const u=a*l,f=a*c,x=r*l,v=r*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=f*d-x,t[2]=x*d-f,t[6]=r*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gf,e,xf)}lookAt(e,t,n){const i=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ci.crossVectors(n,vn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ci.crossVectors(n,vn)),Ci.normalize(),qo.crossVectors(vn,Ci),i[0]=Ci.x,i[4]=qo.x,i[8]=vn.x,i[1]=Ci.y,i[5]=qo.y,i[9]=vn.y,i[2]=Ci.z,i[6]=qo.z,i[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,o=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],x=n[2],v=n[6],p=n[10],m=n[14],g=n[3],y=n[7],_=n[11],R=n[15],A=i[0],C=i[4],I=i[8],M=i[12],S=i[1],L=i[5],k=i[9],B=i[13],W=i[2],X=i[6],q=i[10],ie=i[14],$=i[3],ue=i[7],xe=i[11],Ae=i[15];return o[0]=a*A+r*S+l*W+c*$,o[4]=a*C+r*L+l*X+c*ue,o[8]=a*I+r*k+l*q+c*xe,o[12]=a*M+r*B+l*ie+c*Ae,o[1]=h*A+d*S+u*W+f*$,o[5]=h*C+d*L+u*X+f*ue,o[9]=h*I+d*k+u*q+f*xe,o[13]=h*M+d*B+u*ie+f*Ae,o[2]=x*A+v*S+p*W+m*$,o[6]=x*C+v*L+p*X+m*ue,o[10]=x*I+v*k+p*q+m*xe,o[14]=x*M+v*B+p*ie+m*Ae,o[3]=g*A+y*S+_*W+R*$,o[7]=g*C+y*L+_*X+R*ue,o[11]=g*I+y*k+_*q+R*xe,o[15]=g*M+y*B+_*ie+R*Ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],o=e[12],a=e[1],r=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],x=e[3],v=e[7],p=e[11],m=e[15];return x*(+o*l*d-i*c*d-o*r*u+n*c*u+i*r*f-n*l*f)+v*(+t*l*f-t*c*u+o*a*u-i*a*f+i*c*h-o*l*h)+p*(+t*c*d-t*r*f-o*a*d+n*a*f+o*r*h-n*c*h)+m*(-i*r*h-t*l*d+t*r*u+i*a*d-n*a*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],x=e[12],v=e[13],p=e[14],m=e[15],g=d*p*c-v*u*c+v*l*f-r*p*f-d*l*m+r*u*m,y=x*u*c-h*p*c-x*l*f+a*p*f+h*l*m-a*u*m,_=h*v*c-x*d*c+x*r*f-a*v*f-h*r*m+a*d*m,R=x*d*l-h*v*l-x*r*u+a*v*u+h*r*p-a*d*p,A=t*g+n*y+i*_+o*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=g*C,e[1]=(v*u*o-d*p*o-v*i*f+n*p*f+d*i*m-n*u*m)*C,e[2]=(r*p*o-v*l*o+v*i*c-n*p*c-r*i*m+n*l*m)*C,e[3]=(d*l*o-r*u*o-d*i*c+n*u*c+r*i*f-n*l*f)*C,e[4]=y*C,e[5]=(h*p*o-x*u*o+x*i*f-t*p*f-h*i*m+t*u*m)*C,e[6]=(x*l*o-a*p*o-x*i*c+t*p*c+a*i*m-t*l*m)*C,e[7]=(a*u*o-h*l*o+h*i*c-t*u*c-a*i*f+t*l*f)*C,e[8]=_*C,e[9]=(x*d*o-h*v*o-x*n*f+t*v*f+h*n*m-t*d*m)*C,e[10]=(a*v*o-x*r*o+x*n*c-t*v*c-a*n*m+t*r*m)*C,e[11]=(h*r*o-a*d*o-h*n*c+t*d*c+a*n*f-t*r*f)*C,e[12]=R*C,e[13]=(h*v*i-x*d*i+x*n*u-t*v*u-h*n*p+t*d*p)*C,e[14]=(x*r*i-a*v*i-x*n*l+t*v*l+a*n*p-t*r*p)*C,e[15]=(a*d*i-h*r*i+h*n*l-t*d*l-a*n*u+t*r*u)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,o=e.z;return t[0]*=n,t[4]*=i,t[8]*=o,t[1]*=n,t[5]*=i,t[9]*=o,t[2]*=n,t[6]*=i,t[10]*=o,t[3]*=n,t[7]*=i,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),o=1-n,a=e.x,r=e.y,l=e.z,c=o*a,h=o*r;return this.set(c*a+n,c*r-i*l,c*l+i*r,0,c*r+i*l,h*r+n,h*l-i*a,0,c*l-i*r,h*l+i*a,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,o,a){return this.set(1,n,o,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,o=t._x,a=t._y,r=t._z,l=t._w,c=o+o,h=a+a,d=r+r,u=o*c,f=o*h,x=o*d,v=a*h,p=a*d,m=r*d,g=l*c,y=l*h,_=l*d,R=n.x,A=n.y,C=n.z;return i[0]=(1-(v+m))*R,i[1]=(f+_)*R,i[2]=(x-y)*R,i[3]=0,i[4]=(f-_)*A,i[5]=(1-(u+m))*A,i[6]=(p+g)*A,i[7]=0,i[8]=(x+y)*C,i[9]=(p-g)*C,i[10]=(1-(u+v))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let o=ms.set(i[0],i[1],i[2]).length();const a=ms.set(i[4],i[5],i[6]).length(),r=ms.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),e.x=i[12],e.y=i[13],e.z=i[14],Un.copy(this);const c=1/o,h=1/a,d=1/r;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,t.setFromRotationMatrix(Un),n.x=o,n.y=a,n.z=r,this}makePerspective(e,t,n,i,o,a,r=ui){const l=this.elements,c=2*o/(t-e),h=2*o/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i);let f,x;if(r===ui)f=-(a+o)/(a-o),x=-2*a*o/(a-o);else if(r===Ma)f=-a/(a-o),x=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,o,a,r=ui){const l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-o),u=(t+e)*c,f=(n+i)*h;let x,v;if(r===ui)x=(a+o)*d,v=-2*d;else if(r===Ma)x=o*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ms=new E,Un=new yt,gf=new E(0,0,0),xf=new E(1,1,1),Ci=new E,qo=new E,vn=new E,Jc=new yt,Zc=new Po;class Nn{constructor(e=0,t=0,n=0,i=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,o=i[0],a=i[4],r=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Jt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class Wl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vf=0;const jc=new E,gs=new Po,ri=new yt,$o=new E,co=new E,yf=new E,_f=new Po,Qc=new E(1,0,0),eh=new E(0,1,0),th=new E(0,0,1),nh={type:"added"},Sf={type:"removed"},xs={type:"childadded",child:null},Za={type:"childremoved",child:null};class kt extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new E,t=new Nn,n=new Po,i=new E(1,1,1);function o(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yt},normalMatrix:{value:new st}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(Qc,e)}rotateY(e){return this.rotateOnAxis(eh,e)}rotateZ(e){return this.rotateOnAxis(th,e)}translateOnAxis(e,t){return jc.copy(e).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qc,e)}translateY(e){return this.translateOnAxis(eh,e)}translateZ(e){return this.translateOnAxis(th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$o.copy(e):$o.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(co,$o,this.up):ri.lookAt($o,co,this.up),this.quaternion.setFromRotationMatrix(ri),i&&(ri.extractRotation(i.matrixWorld),gs.setFromRotationMatrix(ri),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nh),xs.child=e,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sf),Za.child=e,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nh),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,yf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,_f,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];o(e.shapes,d)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(e.materials,this.material[l]));i.material=r}else i.material=o(e.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(o(e.animations,l))}}if(t){const r=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),x=a(e.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}kt.DEFAULT_UP=new E(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new E,li=new E,ja=new E,ci=new E,vs=new E,ys=new E,ih=new E,Qa=new E,er=new E,tr=new E,nr=new Et,ir=new Et,sr=new Et;class Gn{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),kn.subVectors(e,t),i.cross(kn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(e,t,n,i,o){kn.subVectors(i,t),li.subVectors(n,t),ja.subVectors(e,t);const a=kn.dot(kn),r=kn.dot(li),l=kn.dot(ja),c=li.dot(li),h=li.dot(ja),d=a*c-r*r;if(d===0)return o.set(0,0,0),null;const u=1/d,f=(c*l-r*h)*u,x=(a*h-r*l)*u;return o.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,i,o,a,r,l){return this.getBarycoord(e,t,n,i,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(r,ci.z),l)}static getInterpolatedAttribute(e,t,n,i,o,a){return nr.setScalar(0),ir.setScalar(0),sr.setScalar(0),nr.fromBufferAttribute(e,t),ir.fromBufferAttribute(e,n),sr.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(nr,o.x),a.addScaledVector(ir,o.y),a.addScaledVector(sr,o.z),a}static isFrontFacing(e,t,n,i){return kn.subVectors(n,t),li.subVectors(e,t),kn.cross(li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),kn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,o){return Gn.getInterpolation(e,this.a,this.b,this.c,t,n,i,o)}containsPoint(e){return Gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,o=this.c;let a,r;vs.subVectors(i,n),ys.subVectors(o,n),Qa.subVectors(e,n);const l=vs.dot(Qa),c=ys.dot(Qa);if(l<=0&&c<=0)return t.copy(n);er.subVectors(e,i);const h=vs.dot(er),d=ys.dot(er);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(vs,a);tr.subVectors(e,o);const f=vs.dot(tr),x=ys.dot(tr);if(x>=0&&f<=x)return t.copy(o);const v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return r=c/(c-x),t.copy(n).addScaledVector(ys,r);const p=h*x-f*d;if(p<=0&&d-h>=0&&f-x>=0)return ih.subVectors(o,i),r=(d-h)/(d-h+(f-x)),t.copy(i).addScaledVector(ih,r);const m=1/(p+v+u);return a=v*m,r=u*m,t.copy(n).addScaledVector(vs,a).addScaledVector(ys,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function or(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=of(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,a=2*n-o;this.r=or(a,o,e+1/3),this.g=or(a,o,e),this.b=or(a,o,e-1/3)}return ft.toWorkingColorSpace(this,i),this}setStyle(e,t=Mt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=i[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){const n=Nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return ft.fromWorkingColorSpace(en.copy(this),e),Math.round(Jt(en.r*255,0,255))*65536+Math.round(Jt(en.g*255,0,255))*256+Math.round(Jt(en.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(en.copy(this),t);const n=en.r,i=en.g,o=en.b,a=Math.max(n,i,o),r=Math.min(n,i,o);let l,c;const h=(r+a)/2;if(r===a)l=0,c=0;else{const d=a-r;switch(c=h<=.5?d/(a+r):d/(2-a-r),a){case n:l=(i-o)/d+(i<o?6:0);break;case i:l=(o-n)/d+2;break;case o:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Mt){ft.fromWorkingColorSpace(en.copy(this),e);const t=en.r,n=en.g,i=en.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(Ko);const n=Ga(Ti.h,Ko.h,t),i=Ga(Ti.s,Ko.s,t),o=Ga(Ti.l,Ko.l,t);return this.setHSL(n,i,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*i,this.g=o[1]*t+o[4]*n+o[7]*i,this.b=o[2]*t+o[5]*n+o[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Ie;Ie.NAMES=Nd;let Mf=0;class Ys extends Ks{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Xs(),this.name="",this.blending=ns,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hr,this.blendDst=Br,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hr&&(n.blendSrc=this.blendSrc),this.blendDst!==Br&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(t){const o=i(e.textures),a=i(e.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Me extends Ys{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new E,Xo=new H;class nn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ao(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ao(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ao(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ao(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ao(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),i=pn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),i=pn(i,this.array),o=pn(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zc&&(e.usage=this.usage),e}}class Dd extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Fd extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let bf=0;const Rn=new yt,ar=new kt,_s=new E,yn=new as,ho=new as,Xt=new E;class zt extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Id(e)?Fd:Dd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new st().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return ar.lookAt(e),ar.updateMatrix(),this.applyMatrix4(ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,o=e.length;i<o;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{for(let n=0,i=t.count;n<i;n++){const o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const o=t[n];yn.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){const r=t[o];ho.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(yn.min,ho.min),yn.expandByPoint(Xt),Xt.addVectors(yn.max,ho.max),yn.expandByPoint(Xt)):(yn.expandByPoint(ho.min),yn.expandByPoint(ho.max))}yn.getCenter(n);let i=0;for(let o=0,a=e.count;o<a;o++)Xt.fromBufferAttribute(e,o),i=Math.max(i,n.distanceToSquared(Xt));if(t)for(let o=0,a=t.length;o<a;o++){const r=t[o],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Xt.fromBufferAttribute(r,c),l&&(_s.fromBufferAttribute(e,c),Xt.add(_s)),i=Math.max(i,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let I=0;I<n.count;I++)r[I]=new E,l[I]=new E;const c=new E,h=new E,d=new E,u=new H,f=new H,x=new H,v=new E,p=new E;function m(I,M,S){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,S),u.fromBufferAttribute(o,I),f.fromBufferAttribute(o,M),x.fromBufferAttribute(o,S),h.sub(c),d.sub(c),f.sub(u),x.sub(u);const L=1/(f.x*x.y-x.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(L),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(L),r[I].add(v),r[M].add(v),r[S].add(v),l[I].add(p),l[M].add(p),l[S].add(p))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let I=0,M=g.length;I<M;++I){const S=g[I],L=S.start,k=S.count;for(let B=L,W=L+k;B<W;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const y=new E,_=new E,R=new E,A=new E;function C(I){R.fromBufferAttribute(i,I),A.copy(R);const M=r[I];y.copy(M),y.sub(R.multiplyScalar(R.dot(M))).normalize(),_.crossVectors(A,M);const L=_.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,L)}for(let I=0,M=g.length;I<M;++I){const S=g[I],L=S.start,k=S.count;for(let B=L,W=L+k;B<W;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new E,o=new E,a=new E,r=new E,l=new E,c=new E,h=new E,d=new E;if(e)for(let u=0,f=e.count;u<f;u+=3){const x=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,o),d.subVectors(i,o),h.cross(d),r.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),r.add(h),l.add(h),c.add(h),n.setXYZ(x,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,o),d.subVectors(i,o),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(r,l){const c=r.array,h=r.itemSize,d=r.normalized,u=new c.constructor(l.length*h);let f=0,x=0;for(let v=0,p=l.length;v<p;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*h;for(let m=0;m<h;m++)u[x++]=c[f++]}return new nn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zt,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],c=e(l,n);t.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,o=!0)}o&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const o=e.morphAttributes;for(const c in o){const h=[],d=o[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sh=new yt,Vi=new Vl,Yo=new rs,oh=new E,Jo=new E,Zo=new E,jo=new E,rr=new E,Qo=new E,ah=new E,ea=new E;class w extends kt{constructor(e=new zt,t=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const r=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const r=this.morphTargetInfluences;if(o&&r){Qo.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=r[l],d=o[l];h!==0&&(rr.fromBufferAttribute(d,e),a?Qo.addScaledVector(rr,h):Qo.addScaledVector(rr.sub(t),h))}t.add(Qo)}return t}raycast(e,t){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(o),Vi.copy(e.ray).recast(e.near),!(Yo.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Yo,oh)===null||Vi.origin.distanceToSquared(oh)>(e.far-e.near)**2))&&(sh.copy(o).invert(),Vi.copy(e.ray).applyMatrix4(sh),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,n){let i;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,f=o.drawRange;if(r!==null)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){const p=u[x],m=a[p.materialIndex],g=Math.max(p.start,f.start),y=Math.min(r.count,Math.min(p.start+p.count,f.start+f.count));for(let _=g,R=y;_<R;_+=3){const A=r.getX(_),C=r.getX(_+1),I=r.getX(_+2);i=ta(this,m,e,n,c,h,d,A,C,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const x=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let p=x,m=v;p<m;p+=3){const g=r.getX(p),y=r.getX(p+1),_=r.getX(p+2);i=ta(this,a,e,n,c,h,d,g,y,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){const p=u[x],m=a[p.materialIndex],g=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=g,R=y;_<R;_+=3){const A=_,C=_+1,I=_+2;i=ta(this,m,e,n,c,h,d,A,C,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=x,m=v;p<m;p+=3){const g=p,y=p+1,_=p+2;i=ta(this,a,e,n,c,h,d,g,y,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function wf(s,e,t,n,i,o,a,r){let l;if(e.side===on?l=n.intersectTriangle(a,o,i,!0,r):l=n.intersectTriangle(i,o,a,e.side===Ni,r),l===null)return null;ea.copy(r),ea.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ea);return c<t.near||c>t.far?null:{distance:c,point:ea.clone(),object:s}}function ta(s,e,t,n,i,o,a,r,l,c){s.getVertexPosition(r,Jo),s.getVertexPosition(l,Zo),s.getVertexPosition(c,jo);const h=wf(s,e,t,n,Jo,Zo,jo,ah);if(h){const d=new E;Gn.getBarycoord(ah,Jo,Zo,jo,d),i&&(h.uv=Gn.getInterpolatedAttribute(i,r,l,c,d,new H)),o&&(h.uv1=Gn.getInterpolatedAttribute(o,r,l,c,d,new H)),a&&(h.normal=Gn.getInterpolatedAttribute(a,r,l,c,d,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new E,materialIndex:0};Gn.getNormal(Jo,Zo,jo,u.normal),h.face=u,h.barycoord=d}return h}class oe extends zt{constructor(e=1,t=1,n=1,i=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:o,depthSegments:a};const r=this;i=Math.floor(i),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;x("z","y","x",-1,-1,n,t,e,a,o,0),x("z","y","x",1,-1,n,t,-e,a,o,1),x("x","z","y",1,1,e,n,t,i,a,2),x("x","z","y",1,-1,e,n,-t,i,a,3),x("x","y","z",1,-1,e,t,n,i,o,4),x("x","y","z",-1,-1,e,t,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(d,2));function x(v,p,m,g,y,_,R,A,C,I,M){const S=_/C,L=R/I,k=_/2,B=R/2,W=A/2,X=C+1,q=I+1;let ie=0,$=0;const ue=new E;for(let xe=0;xe<q;xe++){const Ae=xe*L-B;for(let qe=0;qe<X;qe++){const lt=qe*S-k;ue[v]=lt*g,ue[p]=Ae*y,ue[m]=W,c.push(ue.x,ue.y,ue.z),ue[v]=0,ue[p]=0,ue[m]=A>0?1:-1,h.push(ue.x,ue.y,ue.z),d.push(qe/C),d.push(1-xe/I),ie+=1}}for(let xe=0;xe<I;xe++)for(let Ae=0;Ae<C;Ae++){const qe=u+Ae+X*xe,lt=u+Ae+X*(xe+1),Z=u+(Ae+1)+X*(xe+1),he=u+(Ae+1)+X*xe;l.push(qe,lt,he),l.push(lt,Z,he),$+=6}r.addGroup(f,$,M),f+=$,u+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ws(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function rn(s){const e={};for(let t=0;t<s.length;t++){const n=Ws(s[t]);for(const i in n)e[i]=n[i]}return e}function Ef(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Hd(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const Eo={clone:Ws,merge:rn};var Cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wt extends Ys{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cf,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=Ef(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Bd extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ai=new E,rh=new H,lh=new H;class _n extends Bd{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sl*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,rh,lh),t.subVectors(lh,rh)}setViewOffset(e,t,n,i,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(za*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,o=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const r=this.filmOffset;r!==0&&(o+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ss=-90,Ms=1;class Af extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new _n(Ss,Ms,e,t);i.layers=this.layers,this.add(i);const o=new _n(Ss,Ms,e,t);o.layers=this.layers,this.add(o);const a=new _n(Ss,Ms,e,t);a.layers=this.layers,this.add(a);const r=new _n(Ss,Ms,e,t);r.layers=this.layers,this.add(r);const l=new _n(Ss,Ms,e,t);l.layers=this.layers,this.add(l);const c=new _n(Ss,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,o,a,r,l]=t;for(const c of t)this.remove(c);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,o),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,r),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Ud extends an{constructor(e,t,n,i,o,a,r,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ks,super(e,t,n,i,o,a,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rf extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ud(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Jn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new oe(5,5,5),o=new Wt({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:fi});o.uniforms.tEquirect.value=t;const a=new w(i,o),r=t.minFilter;return t.minFilter===es&&(t.minFilter=Jn),new Af(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(o)}}const lr=new E,Pf=new E,If=new st;class Xi{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=lr.subVectors(n,t).cross(Pf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(lr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||If.getNormalMatrix(e),i=this.coplanarPoint(lr).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new rs,na=new E;class ql{constructor(e=new Xi,t=new Xi,n=new Xi,i=new Xi,o=new Xi,a=new Xi){this.planes=[e,t,n,i,o,a]}set(e,t,n,i,o,a){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(i),r[4].copy(o),r[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui){const n=this.planes,i=e.elements,o=i[0],a=i[1],r=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],x=i[9],v=i[10],p=i[11],m=i[12],g=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-o,u-c,p-f,_-m).normalize(),n[1].setComponents(l+o,u+c,p+f,_+m).normalize(),n[2].setComponents(l+a,u+h,p+x,_+g).normalize(),n[3].setComponents(l-a,u-h,p-x,_-g).normalize(),n[4].setComponents(l-r,u-d,p-v,_-y).normalize(),t===ui)n[5].setComponents(l+r,u+d,p+v,_+y).normalize();else if(t===Ma)n[5].setComponents(r,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(na.x=i.normal.x>0?e.max.x:e.min.x,na.y=i.normal.y>0?e.max.y:e.min.y,na.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function kd(){let s=null,e=!1,t=null,n=null;function i(o,a){t(o,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){s=o}}}function Of(s){const e=new WeakMap;function t(r,l){const c=r.array,h=r.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),r.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,r),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<d.length;f++){const x=d[u],v=d[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,x=d.length;f<x;f++){const v=d[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(s.deleteBuffer(l.buffer),e.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=e.get(r);(!h||h.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:i,remove:o,update:a}}class Qe extends zt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const o=e/2,a=t/2,r=Math.floor(n),l=Math.floor(i),c=r+1,h=l+1,d=e/r,u=t/l,f=[],x=[],v=[],p=[];for(let m=0;m<h;m++){const g=m*u-a;for(let y=0;y<c;y++){const _=y*d-o;x.push(_,-g,0),v.push(0,0,1),p.push(y/r),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let g=0;g<r;g++){const y=g+c*m,_=g+c*(m+1),R=g+1+c*(m+1),A=g+1+c*m;f.push(y,_,A),f.push(_,R,A)}this.setIndex(f),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qe(e.width,e.height,e.widthSegments,e.heightSegments)}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nf=`#ifdef USE_ALPHAHASH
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
#endif`,Df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zf=`#ifdef USE_BATCHING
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
#endif`,Gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$f=`#ifdef USE_IRIDESCENCE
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
#endif`,Kf=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,np=`#define PI 3.141592653589793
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
} // validated`,ip=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sp=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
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
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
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
#endif`,Ip=`struct PhysicalMaterial {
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
}`,Op=`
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const O0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`#include <common>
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
}`,U0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
}`,q0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,K0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,Y0=`#define LAMBERT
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
}`,J0=`#define MATCAP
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
}`,Z0=`#define MATCAP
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
}`,j0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,em=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,nm=`#define STANDARD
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
}`,im=`#define STANDARD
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
}`,sm=`#define TOON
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
}`,om=`#define TOON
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
}`,am=`uniform float size;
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
}`,rm=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 color;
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
}`,hm=`uniform float rotation;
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
}`,dm=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Lf,alphahash_pars_fragment:Nf,alphamap_fragment:Df,alphamap_pars_fragment:Ff,alphatest_fragment:Hf,alphatest_pars_fragment:Bf,aomap_fragment:Uf,aomap_pars_fragment:kf,batching_pars_vertex:zf,batching_vertex:Gf,begin_vertex:Vf,beginnormal_vertex:Wf,bsdfs:qf,iridescence_fragment:$f,bumpmap_pars_fragment:Kf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:Jf,clipping_planes_vertex:Zf,color_fragment:jf,color_pars_fragment:Qf,color_pars_vertex:ep,color_vertex:tp,common:np,cube_uv_reflection_fragment:ip,defaultnormal_vertex:sp,displacementmap_pars_vertex:op,displacementmap_vertex:ap,emissivemap_fragment:rp,emissivemap_pars_fragment:lp,colorspace_fragment:cp,colorspace_pars_fragment:hp,envmap_fragment:dp,envmap_common_pars_fragment:up,envmap_pars_fragment:fp,envmap_pars_vertex:pp,envmap_physical_pars_fragment:Ep,envmap_vertex:mp,fog_vertex:gp,fog_pars_vertex:xp,fog_fragment:vp,fog_pars_fragment:yp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:Sp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:bp,lights_pars_begin:wp,lights_toon_fragment:Cp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Rp,lights_physical_fragment:Pp,lights_physical_pars_fragment:Ip,lights_fragment_begin:Op,lights_fragment_maps:Lp,lights_fragment_end:Np,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Fp,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Bp,map_fragment:Up,map_pars_fragment:kp,map_particle_fragment:zp,map_particle_pars_fragment:Gp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:qp,morphcolor_vertex:$p,morphnormal_vertex:Kp,morphtarget_pars_vertex:Xp,morphtarget_vertex:Yp,normal_fragment_begin:Jp,normal_fragment_maps:Zp,normal_pars_fragment:jp,normal_pars_vertex:Qp,normal_vertex:e0,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:o0,opaque_fragment:a0,packing:r0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:h0,dithering_pars_fragment:d0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:f0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:x0,skinbase_vertex:v0,skinning_pars_vertex:y0,skinning_vertex:_0,skinnormal_vertex:S0,specularmap_fragment:M0,specularmap_pars_fragment:b0,tonemapping_fragment:w0,tonemapping_pars_fragment:E0,transmission_fragment:C0,transmission_pars_fragment:T0,uv_pars_fragment:A0,uv_pars_vertex:R0,uv_vertex:P0,worldpos_vertex:I0,background_vert:O0,background_frag:L0,backgroundCube_vert:N0,backgroundCube_frag:D0,cube_vert:F0,cube_frag:H0,depth_vert:B0,depth_frag:U0,distanceRGBA_vert:k0,distanceRGBA_frag:z0,equirect_vert:G0,equirect_frag:V0,linedashed_vert:W0,linedashed_frag:q0,meshbasic_vert:$0,meshbasic_frag:K0,meshlambert_vert:X0,meshlambert_frag:Y0,meshmatcap_vert:J0,meshmatcap_frag:Z0,meshnormal_vert:j0,meshnormal_frag:Q0,meshphong_vert:em,meshphong_frag:tm,meshphysical_vert:nm,meshphysical_frag:im,meshtoon_vert:sm,meshtoon_frag:om,points_vert:am,points_frag:rm,shadow_vert:lm,shadow_frag:cm,sprite_vert:hm,sprite_frag:dm},Se={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Yn={basic:{uniforms:rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:rn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:rn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:rn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:rn([Se.points,Se.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:rn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:rn([Se.common,Se.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:rn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:rn([Se.sprite,Se.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:rn([Se.common,Se.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:rn([Se.lights,Se.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Yn.physical={uniforms:rn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const ia={r:0,b:0,g:0},qi=new Nn,um=new yt;function fm(s,e,t,n,i,o,a){const r=new Ie(0);let l=o===!0?0:1,c,h,d=null,u=0,f=null;function x(g){let y=g.isScene===!0?g.background:null;return y&&y.isTexture&&(y=(g.backgroundBlurriness>0?t:e).get(y)),y}function v(g){let y=!1;const _=x(g);_===null?m(r,l):_&&_.isColor&&(m(_,1),y=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(g,y){const _=x(y);_&&(_.isCubeTexture||_.mapping===Ra)?(h===void 0&&(h=new w(new oe(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Ws(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),qi.copy(y.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(qi)),h.material.toneMapped=ft.getTransfer(_.colorSpace)!==St,(d!==_||u!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=s.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new w(new Qe(2,2),new Wt({name:"BackgroundMaterial",uniforms:Ws(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ft.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function m(g,y){g.getRGB(ia,Hd(s)),n.buffers.color.setClear(ia.r,ia.g,ia.b,y,a)}return{getClearColor:function(){return r},setClearColor:function(g,y=1){r.set(g),l=y,m(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,m(r,l)},render:v,addToRenderList:p}}function pm(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let o=i,a=!1;function r(S,L,k,B,W){let X=!1;const q=d(B,k,L);o!==q&&(o=q,c(o.object)),X=f(S,B,k,W),X&&x(S,B,k,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(S,L,k,B),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function d(S,L,k){const B=k.wireframe===!0;let W=n[S.id];W===void 0&&(W={},n[S.id]=W);let X=W[L.id];X===void 0&&(X={},W[L.id]=X);let q=X[B];return q===void 0&&(q=u(l()),X[B]=q),q}function u(S){const L=[],k=[],B=[];for(let W=0;W<t;W++)L[W]=0,k[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:B,object:S,attributes:{},index:null}}function f(S,L,k,B){const W=o.attributes,X=L.attributes;let q=0;const ie=k.getAttributes();for(const $ in ie)if(ie[$].location>=0){const xe=W[$];let Ae=X[$];if(Ae===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(Ae=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(Ae=S.instanceColor)),xe===void 0||xe.attribute!==Ae||Ae&&xe.data!==Ae.data)return!0;q++}return o.attributesNum!==q||o.index!==B}function x(S,L,k,B){const W={},X=L.attributes;let q=0;const ie=k.getAttributes();for(const $ in ie)if(ie[$].location>=0){let xe=X[$];xe===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(xe=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(xe=S.instanceColor));const Ae={};Ae.attribute=xe,xe&&xe.data&&(Ae.data=xe.data),W[$]=Ae,q++}o.attributes=W,o.attributesNum=q,o.index=B}function v(){const S=o.newAttributes;for(let L=0,k=S.length;L<k;L++)S[L]=0}function p(S){m(S,0)}function m(S,L){const k=o.newAttributes,B=o.enabledAttributes,W=o.attributeDivisors;k[S]=1,B[S]===0&&(s.enableVertexAttribArray(S),B[S]=1),W[S]!==L&&(s.vertexAttribDivisor(S,L),W[S]=L)}function g(){const S=o.newAttributes,L=o.enabledAttributes;for(let k=0,B=L.length;k<B;k++)L[k]!==S[k]&&(s.disableVertexAttribArray(k),L[k]=0)}function y(S,L,k,B,W,X,q){q===!0?s.vertexAttribIPointer(S,L,k,W,X):s.vertexAttribPointer(S,L,k,B,W,X)}function _(S,L,k,B){v();const W=B.attributes,X=k.getAttributes(),q=L.defaultAttributeValues;for(const ie in X){const $=X[ie];if($.location>=0){let ue=W[ie];if(ue===void 0&&(ie==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),ie==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),ue!==void 0){const xe=ue.normalized,Ae=ue.itemSize,qe=e.get(ue);if(qe===void 0)continue;const lt=qe.buffer,Z=qe.type,he=qe.bytesPerElement,ve=Z===s.INT||Z===s.UNSIGNED_INT||ue.gpuType===Fl;if(ue.isInterleavedBufferAttribute){const z=ue.data,le=z.stride,Le=ue.offset;if(z.isInstancedInterleavedBuffer){for(let ze=0;ze<$.locationSize;ze++)m($.location+ze,z.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ze=0;ze<$.locationSize;ze++)p($.location+ze);s.bindBuffer(s.ARRAY_BUFFER,lt);for(let ze=0;ze<$.locationSize;ze++)y($.location+ze,Ae/$.locationSize,Z,xe,le*he,(Le+Ae/$.locationSize*ze)*he,ve)}else{if(ue.isInstancedBufferAttribute){for(let z=0;z<$.locationSize;z++)m($.location+z,ue.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let z=0;z<$.locationSize;z++)p($.location+z);s.bindBuffer(s.ARRAY_BUFFER,lt);for(let z=0;z<$.locationSize;z++)y($.location+z,Ae/$.locationSize,Z,xe,Ae*he,Ae/$.locationSize*z*he,ve)}}else if(q!==void 0){const xe=q[ie];if(xe!==void 0)switch(xe.length){case 2:s.vertexAttrib2fv($.location,xe);break;case 3:s.vertexAttrib3fv($.location,xe);break;case 4:s.vertexAttrib4fv($.location,xe);break;default:s.vertexAttrib1fv($.location,xe)}}}}g()}function R(){I();for(const S in n){const L=n[S];for(const k in L){const B=L[k];for(const W in B)h(B[W].object),delete B[W];delete L[k]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const k in L){const B=L[k];for(const W in B)h(B[W].object),delete B[W];delete L[k]}delete n[S.id]}function C(S){for(const L in n){const k=n[L];if(k[S.id]===void 0)continue;const B=k[S.id];for(const W in B)h(B[W].object),delete B[W];delete k[S.id]}}function I(){M(),a=!0,o!==i&&(o=i,c(o.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:I,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:g}}function mm(s,e,t){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function r(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let x=0;x<d;x++)f+=h[x];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)a(c[x],h[x],u[x]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let x=0;for(let v=0;v<d;v++)x+=h[v]*u[v];t.update(x,n,1)}}this.setMode=i,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function gm(s,e,t,n){let i;function o(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==Vn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(C){const I=C===pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==gi&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Zn&&!I)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:R,maxSamples:A}}function xm(s){const e=this;let t=null,n=0,i=!1,o=!1;const a=new Xi,r=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const x=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||x===null||x.length===0||o&&!p)o?h(null):c();else{const g=o?0:n,y=g*4;let _=m.clippingState||null;l.value=_,_=h(x,u,y,f);for(let R=0;R!==y;++R)_[R]=t[R];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,x){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=l.value,x!==!0||p===null){const m=f+v*4,g=u.matrixWorldInverse;r.getNormalMatrix(g),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=f;y!==v;++y,_+=4)a.copy(d[y]).applyMatrix4(g,r),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function vm(s){let e=new WeakMap;function t(a,r){return r===$r?a.mapping=ks:r===Kr&&(a.mapping=zs),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===$r||r===Kr)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Rf(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const r=a.target;r.removeEventListener("dispose",i);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}class $l extends Bd{constructor(e=-1,t=1,n=1,i=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-e,a=n+e,r=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Is=4,ch=[.125,.215,.35,.446,.526,.582],ji=20,cr=new $l,hh=new Ie;let hr=null,dr=0,ur=0,fr=!1;const Yi=(1+Math.sqrt(5))/2,bs=1/Yi,dh=[new E(-Yi,bs,0),new E(Yi,bs,0),new E(-bs,0,Yi),new E(bs,0,Yi),new E(0,Yi,-bs),new E(0,Yi,bs),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class Ml{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){hr=this._renderer.getRenderTarget(),dr=this._renderer.getActiveCubeFace(),ur=this._renderer.getActiveMipmapLevel(),fr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hr,dr,ur),this._renderer.xr.enabled=fr,e.scissorTest=!1,sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hr=this._renderer.getRenderTarget(),dr=this._renderer.getActiveCubeFace(),ur=this._renderer.getActiveMipmapLevel(),fr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:pi,format:Vn,colorSpace:$s,depthBuffer:!1},i=uh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uh(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ym(o)),this._blurMaterial=_m(o,e,t)}return i}_compileMaterial(e){const t=new w(this._lodPlanes[0],e);this._renderer.compile(t,cr)}_sceneToCubeUV(e,t,n,i){const r=new _n(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(hh),h.toneMapping=Oi,h.autoClear=!1;const f=new Me({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),x=new w(new oe,f);let v=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,v=!0):(f.color.copy(hh),v=!0);for(let m=0;m<6;m++){const g=m%3;g===0?(r.up.set(0,l[m],0),r.lookAt(c[m],0,0)):g===1?(r.up.set(0,0,l[m]),r.lookAt(0,c[m],0)):(r.up.set(0,l[m],0),r.lookAt(0,0,c[m]));const y=this._cubeSize;sa(i,g*y,m>2?y:0,y,y),h.setRenderTarget(i),v&&h.render(x,r),h.render(e,r)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ks||e.mapping===zs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());const o=i?this._cubemapMaterial:this._equirectMaterial,a=new w(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=e;const l=this._cubeSize;sa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,cr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=dh[(i-o-1)%dh.length];this._blur(e,o-1,o,a,r)}t.autoClear=n}_blur(e,t,n,i,o){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",o),this._halfBlur(a,e,n,n,i,"longitudinal",o)}_halfBlur(e,t,n,i,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new w(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*ji-1),v=o/x,p=isFinite(o)?1+Math.floor(h*v):ji;p>ji&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ji}`);const m=[];let g=0;for(let C=0;C<ji;++C){const I=C/v,M=Math.exp(-I*I/2);m.push(M),C===0?g+=M:C<p&&(g+=2*M)}for(let C=0;C<m.length;C++)m[C]=m[C]/g;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=a==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:y}=this;u.dTheta.value=x,u.mipInt.value=y-n;const _=this._sizeLods[i],R=3*_*(i>y-Is?i-y+Is:0),A=4*(this._cubeSize-_);sa(t,R,A,3*_,2*_),l.setRenderTarget(t),l.render(d,cr)}}function ym(s){const e=[],t=[],n=[];let i=s;const o=s-Is+1+ch.length;for(let a=0;a<o;a++){const r=Math.pow(2,i);t.push(r);let l=1/r;a>s-Is?l=ch[a-s+Is-1]:a===0&&(l=0),n.push(l);const c=1/(r-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,x=6,v=3,p=2,m=1,g=new Float32Array(v*x*f),y=new Float32Array(p*x*f),_=new Float32Array(m*x*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,I=A>2?0:-1,M=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];g.set(M,v*x*A),y.set(u,p*x*A);const S=[A,A,A,A,A,A];_.set(S,m*x*A)}const R=new zt;R.setAttribute("position",new nn(g,v)),R.setAttribute("uv",new nn(y,p)),R.setAttribute("faceIndex",new nn(_,m)),e.push(R),i>Is&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function uh(s,e,t){const n=new Wn(s,e,t);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function _m(s,e,t){const n=new Float32Array(ji),i=new E(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function fh(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function ph(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Kl(){return`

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
	`}function Sm(s){let e=new WeakMap,t=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===$r||l===Kr,h=l===ks||l===zs;if(c||h){let d=e.get(r);const u=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return t===null&&(t=new Ml(s)),d=c?t.fromEquirectangular(r,d):t.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,e.set(r,d),d.texture;if(d!==void 0)return d.texture;{const f=r.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Ml(s)),d=c?t.fromEquirectangular(r):t.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,e.set(r,d),r.addEventListener("dispose",o),d.texture):null}}}return r}function i(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Mm(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&yo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bm(s,e,t,n){const i={},o=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const x in u.attributes)e.remove(u.attributes[x]);for(const x in u.morphAttributes){const v=u.morphAttributes[x];for(let p=0,m=v.length;p<m;p++)e.remove(v[p])}u.removeEventListener("dispose",a),delete i[u.id];const f=o.get(u);f&&(e.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function r(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const x in u)e.update(u[x],s.ARRAY_BUFFER);const f=d.morphAttributes;for(const x in f){const v=f[x];for(let p=0,m=v.length;p<m;p++)e.update(v[p],s.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,x=d.attributes.position;let v=0;if(f!==null){const g=f.array;v=f.version;for(let y=0,_=g.length;y<_;y+=3){const R=g[y+0],A=g[y+1],C=g[y+2];u.push(R,A,A,C,C,R)}}else if(x!==void 0){const g=x.array;v=x.version;for(let y=0,_=g.length/3-1;y<_;y+=3){const R=y+0,A=y+1,C=y+2;u.push(R,A,A,C,C,R)}}else return;const p=new(Id(u)?Fd:Dd)(u,1);p.version=v;const m=o.get(d);m&&e.remove(m),o.set(d,p)}function h(d){const u=o.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return o.get(d)}return{get:r,update:l,getWireframeAttribute:h}}function wm(s,e,t){let n;function i(u){n=u}let o,a;function r(u){o=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,o,u*a),t.update(f,n,1)}function c(u,f,x){x!==0&&(s.drawElementsInstanced(n,f,o,u*a,x),t.update(f,n,x))}function h(u,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,x);let p=0;for(let m=0;m<x;m++)p+=f[m];t.update(p,n,1)}function d(u,f,x,v){if(x===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)c(u[m]/a,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,v,0,x);let m=0;for(let g=0;g<x;g++)m+=f[g]*v[g];t.update(m,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Em(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=r*(o/3);break;case s.LINES:t.lines+=r*(o/2);break;case s.LINE_STRIP:t.lines+=r*(o-1);break;case s.LINE_LOOP:t.lines+=r*o;break;case s.POINTS:t.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Cm(s,e,t){const n=new WeakMap,i=new Et;function o(a,r,l){const c=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(r);if(u===void 0||u.count!==d){let S=function(){I.dispose(),n.delete(r),r.removeEventListener("dispose",S)};var f=S;u!==void 0&&u.texture.dispose();const x=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,p=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],g=r.morphAttributes.normal||[],y=r.morphAttributes.color||[];let _=0;x===!0&&(_=1),v===!0&&(_=2),p===!0&&(_=3);let R=r.attributes.position.count*_,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const C=new Float32Array(R*A*4*d),I=new Ld(C,R,A,d);I.type=Zn,I.needsUpdate=!0;const M=_*4;for(let L=0;L<d;L++){const k=m[L],B=g[L],W=y[L],X=R*A*4*L;for(let q=0;q<k.count;q++){const ie=q*M;x===!0&&(i.fromBufferAttribute(k,q),C[X+ie+0]=i.x,C[X+ie+1]=i.y,C[X+ie+2]=i.z,C[X+ie+3]=0),v===!0&&(i.fromBufferAttribute(B,q),C[X+ie+4]=i.x,C[X+ie+5]=i.y,C[X+ie+6]=i.z,C[X+ie+7]=0),p===!0&&(i.fromBufferAttribute(W,q),C[X+ie+8]=i.x,C[X+ie+9]=i.y,C[X+ie+10]=i.z,C[X+ie+11]=W.itemSize===4?i.w:1)}}u={count:d,texture:I,size:new H(R,A)},n.set(r,u),r.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let x=0;for(let p=0;p<c.length;p++)x+=c[p];const v=r.morphTargetsRelative?1:1-x;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:o}}function Tm(s,e,t,n){let i=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}class zd extends an{constructor(e,t,n,i,o,a,r,l,c,h=Ls){if(h!==Ls&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ls&&(n=is),n===void 0&&h===Vs&&(n=Gs),super(null,i,o,a,r,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Gd=new an,mh=new zd(1,1),Vd=new Ld,Wd=new pf,qd=new Ud,gh=[],xh=[],vh=new Float32Array(16),yh=new Float32Array(9),_h=new Float32Array(4);function Js(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let o=gh[i];if(o===void 0&&(o=new Float32Array(i),gh[i]=o),e!==0){n.toArray(o,0);for(let a=1,r=0;a!==e;++a)r+=t,s[a].toArray(o,r)}return o}function qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function $t(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ia(s,e){let t=xh[e];t===void 0&&(t=new Int32Array(e),xh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Am(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Rm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2fv(this.addr,e),$t(t,e)}}function Pm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;s.uniform3fv(this.addr,e),$t(t,e)}}function Im(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4fv(this.addr,e),$t(t,e)}}function Om(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,n))return;_h.set(n),s.uniformMatrix2fv(this.addr,!1,_h),$t(t,n)}}function Lm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,n))return;yh.set(n),s.uniformMatrix3fv(this.addr,!1,yh),$t(t,n)}}function Nm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,n))return;vh.set(n),s.uniformMatrix4fv(this.addr,!1,vh),$t(t,n)}}function Dm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Fm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2iv(this.addr,e),$t(t,e)}}function Hm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3iv(this.addr,e),$t(t,e)}}function Bm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4iv(this.addr,e),$t(t,e)}}function Um(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function km(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2uiv(this.addr,e),$t(t,e)}}function zm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3uiv(this.addr,e),$t(t,e)}}function Gm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4uiv(this.addr,e),$t(t,e)}}function Vm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(mh.compareFunction=Pd,o=mh):o=Gd,t.setTexture2D(e||o,i)}function Wm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Wd,i)}function qm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||qd,i)}function $m(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Vd,i)}function Km(s){switch(s){case 5126:return Am;case 35664:return Rm;case 35665:return Pm;case 35666:return Im;case 35674:return Om;case 35675:return Lm;case 35676:return Nm;case 5124:case 35670:return Dm;case 35667:case 35671:return Fm;case 35668:case 35672:return Hm;case 35669:case 35673:return Bm;case 5125:return Um;case 36294:return km;case 36295:return zm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return $m}}function Xm(s,e){s.uniform1fv(this.addr,e)}function Ym(s,e){const t=Js(e,this.size,2);s.uniform2fv(this.addr,t)}function Jm(s,e){const t=Js(e,this.size,3);s.uniform3fv(this.addr,t)}function Zm(s,e){const t=Js(e,this.size,4);s.uniform4fv(this.addr,t)}function jm(s,e){const t=Js(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Qm(s,e){const t=Js(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function eg(s,e){const t=Js(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function tg(s,e){s.uniform1iv(this.addr,e)}function ng(s,e){s.uniform2iv(this.addr,e)}function ig(s,e){s.uniform3iv(this.addr,e)}function sg(s,e){s.uniform4iv(this.addr,e)}function og(s,e){s.uniform1uiv(this.addr,e)}function ag(s,e){s.uniform2uiv(this.addr,e)}function rg(s,e){s.uniform3uiv(this.addr,e)}function lg(s,e){s.uniform4uiv(this.addr,e)}function cg(s,e,t){const n=this.cache,i=e.length,o=Ia(t,i);qt(n,o)||(s.uniform1iv(this.addr,o),$t(n,o));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Gd,o[a])}function hg(s,e,t){const n=this.cache,i=e.length,o=Ia(t,i);qt(n,o)||(s.uniform1iv(this.addr,o),$t(n,o));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Wd,o[a])}function dg(s,e,t){const n=this.cache,i=e.length,o=Ia(t,i);qt(n,o)||(s.uniform1iv(this.addr,o),$t(n,o));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||qd,o[a])}function ug(s,e,t){const n=this.cache,i=e.length,o=Ia(t,i);qt(n,o)||(s.uniform1iv(this.addr,o),$t(n,o));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Vd,o[a])}function fg(s){switch(s){case 5126:return Xm;case 35664:return Ym;case 35665:return Jm;case 35666:return Zm;case 35674:return jm;case 35675:return Qm;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return og;case 36294:return ag;case 36295:return rg;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return ug}}class pg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Km(t.type)}}class mg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fg(t.type)}}class gg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let o=0,a=i.length;o!==a;++o){const r=i[o];r.setValue(e,t[r.id],n)}}}const pr=/(\w+)(\])?(\[|\.)?/g;function Sh(s,e){s.seq.push(e),s.map[e.id]=e}function xg(s,e,t){const n=s.name,i=n.length;for(pr.lastIndex=0;;){const o=pr.exec(n),a=pr.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===i){Sh(t,c===void 0?new pg(r,s,e):new mg(r,s,e));break}else{let d=t.map[r];d===void 0&&(d=new gg(r),Sh(t,d)),t=d}}}class _a{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=e.getActiveUniform(t,i),a=e.getUniformLocation(t,o.name);xg(o,a,this)}}setValue(e,t,n,i){const o=this.map[t];o!==void 0&&o.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let o=0,a=t.length;o!==a;++o){const r=t[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,o=e.length;i!==o;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Mh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const vg=37297;let yg=0;function _g(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=i;a<o;a++){const r=a+1;n.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return n.join(`
`)}const bh=new st;function Sg(s){ft._getMatrix(bh,ft.workingColorSpace,s);const e=`mat3( ${bh.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(s)){case Pa:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function wh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+i+`

`+_g(s.getShaderSource(e),a)}else return i}function Mg(s,e){const t=Sg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bg(s,e){let t;switch(e){case pd:t="Linear";break;case md:t="Reinhard";break;case gd:t="Cineon";break;case Dl:t="ACESFilmic";break;case xd:t="AgX";break;case vd:t="Neutral";break;case $u:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oa=new E;function wg(){ft.getLuminanceCoefficients(oa);const s=oa.x.toFixed(4),e=oa.y.toFixed(4),t=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function Cg(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tg(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(e,i),a=o.name;let r=1;o.type===s.FLOAT_MAT2&&(r=2),o.type===s.FLOAT_MAT3&&(r=3),o.type===s.FLOAT_MAT4&&(r=4),t[a]={type:o.type,location:s.getAttribLocation(e,a),locationSize:r}}return t}function _o(s){return s!==""}function Eh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ch(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(s){return s.replace(Ag,Pg)}const Rg=new Map;function Pg(s,e){let t=ot[e];if(t===void 0){const n=Rg.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bl(t)}const Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Th(s){return s.replace(Ig,Og)}function Og(s,e,t,n){let i="";for(let o=parseInt(e);o<parseInt(t);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Ah(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Lg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===dd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ud?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ng(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ks:case zs:e="ENVMAP_TYPE_CUBE";break;case Ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dg(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case zs:e="ENVMAP_MODE_REFRACTION";break}return e}function Fg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case fd:e="ENVMAP_BLENDING_MULTIPLY";break;case Wu:e="ENVMAP_BLENDING_MIX";break;case qu:e="ENVMAP_BLENDING_ADD";break}return e}function Hg(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Bg(s,e,t,n){const i=s.getContext(),o=t.defines;let a=t.vertexShader,r=t.fragmentShader;const l=Lg(t),c=Ng(t),h=Dg(t),d=Fg(t),u=Hg(t),f=Eg(t),x=Cg(o),v=i.createProgram();let p,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(_o).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(_o).join(`
`),m.length>0&&(m+=`
`)):(p=[Ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),m=[Ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?ot.tonemapping_pars_fragment:"",t.toneMapping!==Oi?bg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Mg("linearToOutputTexel",t.outputColorSpace),wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_o).join(`
`)),a=bl(a),a=Eh(a,t),a=Ch(a,t),r=bl(r),r=Eh(r,t),r=Ch(r,t),a=Th(a),r=Th(r),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+p+a,_=g+m+r,R=Mh(i,i.VERTEX_SHADER,y),A=Mh(i,i.FRAGMENT_SHADER,_);i.attachShader(v,R),i.attachShader(v,A),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(L){if(s.debug.checkShaderErrors){const k=i.getProgramInfoLog(v).trim(),B=i.getShaderInfoLog(R).trim(),W=i.getShaderInfoLog(A).trim();let X=!0,q=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,R,A);else{const ie=wh(i,R,"vertex"),$=wh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+ie+`
`+$)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||W==="")&&(q=!1);q&&(L.diagnostics={runnable:X,programLog:k,vertexShader:{log:B,prefix:p},fragmentShader:{log:W,prefix:m}})}i.deleteShader(R),i.deleteShader(A),I=new _a(i,v),M=Tg(i,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,vg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=A,this}let Ug=0;class kg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new zg(e),t.set(e,n)),n}}class zg{constructor(e){this.id=Ug++,this.code=e,this.usedTimes=0}}function Gg(s,e,t,n,i,o,a){const r=new Wl,l=new kg,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,S,L,k,B){const W=k.fog,X=B.geometry,q=M.isMeshStandardMaterial?k.environment:null,ie=(M.isMeshStandardMaterial?t:e).get(M.envMap||q),$=ie&&ie.mapping===Ra?ie.image.height:null,ue=x[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ae=xe!==void 0?xe.length:0;let qe=0;X.morphAttributes.position!==void 0&&(qe=1),X.morphAttributes.normal!==void 0&&(qe=2),X.morphAttributes.color!==void 0&&(qe=3);let lt,Z,he,ve;if(ue){const Ze=Yn[ue];lt=Ze.vertexShader,Z=Ze.fragmentShader}else lt=M.vertexShader,Z=M.fragmentShader,l.update(M),he=l.getVertexShaderID(M),ve=l.getFragmentShaderID(M);const z=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),Le=B.isInstancedMesh===!0,ze=B.isBatchedMesh===!0,ke=!!M.map,Y=!!M.matcap,de=!!ie,O=!!M.aoMap,De=!!M.lightMap,ae=!!M.bumpMap,Te=!!M.normalMap,me=!!M.displacementMap,Ke=!!M.emissiveMap,Re=!!M.metalnessMap,P=!!M.roughnessMap,b=M.anisotropy>0,U=M.clearcoat>0,J=M.dispersion>0,se=M.iridescence>0,j=M.sheen>0,Fe=M.transmission>0,ye=b&&!!M.anisotropyMap,Pe=U&&!!M.clearcoatMap,at=U&&!!M.clearcoatNormalMap,re=U&&!!M.clearcoatRoughnessMap,Oe=se&&!!M.iridescenceMap,Ge=se&&!!M.iridescenceThicknessMap,Xe=j&&!!M.sheenColorMap,Ne=j&&!!M.sheenRoughnessMap,rt=!!M.specularMap,nt=!!M.specularColorMap,_t=!!M.specularIntensityMap,D=Fe&&!!M.transmissionMap,_e=Fe&&!!M.thicknessMap,K=!!M.gradientMap,ne=!!M.alphaMap,Ee=M.alphaTest>0,be=!!M.alphaHash,et=!!M.extensions;let Tt=Oi;M.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Tt=s.toneMapping);const Gt={shaderID:ue,shaderType:M.type,shaderName:M.name,vertexShader:lt,fragmentShader:Z,defines:M.defines,customVertexShaderID:he,customFragmentShaderID:ve,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ze,batchingColor:ze&&B._colorsTexture!==null,instancing:Le,instancingColor:Le&&B.instanceColor!==null,instancingMorph:Le&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:z===null?s.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:$s,alphaToCoverage:!!M.alphaToCoverage,map:ke,matcap:Y,envMap:de,envMapMode:de&&ie.mapping,envMapCubeUVHeight:$,aoMap:O,lightMap:De,bumpMap:ae,normalMap:Te,displacementMap:u&&me,emissiveMap:Ke,normalMapObjectSpace:Te&&M.normalMapType===Ju,normalMapTangentSpace:Te&&M.normalMapType===Rd,metalnessMap:Re,roughnessMap:P,anisotropy:b,anisotropyMap:ye,clearcoat:U,clearcoatMap:Pe,clearcoatNormalMap:at,clearcoatRoughnessMap:re,dispersion:J,iridescence:se,iridescenceMap:Oe,iridescenceThicknessMap:Ge,sheen:j,sheenColorMap:Xe,sheenRoughnessMap:Ne,specularMap:rt,specularColorMap:nt,specularIntensityMap:_t,transmission:Fe,transmissionMap:D,thicknessMap:_e,gradientMap:K,opaque:M.transparent===!1&&M.blending===ns&&M.alphaToCoverage===!1,alphaMap:ne,alphaTest:Ee,alphaHash:be,combine:M.combine,mapUv:ke&&v(M.map.channel),aoMapUv:O&&v(M.aoMap.channel),lightMapUv:De&&v(M.lightMap.channel),bumpMapUv:ae&&v(M.bumpMap.channel),normalMapUv:Te&&v(M.normalMap.channel),displacementMapUv:me&&v(M.displacementMap.channel),emissiveMapUv:Ke&&v(M.emissiveMap.channel),metalnessMapUv:Re&&v(M.metalnessMap.channel),roughnessMapUv:P&&v(M.roughnessMap.channel),anisotropyMapUv:ye&&v(M.anisotropyMap.channel),clearcoatMapUv:Pe&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:at&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&v(M.sheenRoughnessMap.channel),specularMapUv:rt&&v(M.specularMap.channel),specularColorMapUv:nt&&v(M.specularColorMap.channel),specularIntensityMapUv:_t&&v(M.specularIntensityMap.channel),transmissionMapUv:D&&v(M.transmissionMap.channel),thicknessMapUv:_e&&v(M.thicknessMap.channel),alphaMapUv:ne&&v(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Te||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(ke||ne),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:le,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:qe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Tt,decodeVideoTexture:ke&&M.map.isVideoTexture===!0&&ft.getTransfer(M.map.colorSpace)===St,decodeVideoTextureEmissive:Ke&&M.emissiveMap.isVideoTexture===!0&&ft.getTransfer(M.emissiveMap.colorSpace)===St,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===At,flipSided:M.side===on,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:et&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&M.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function m(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)S.push(L),S.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(g(S,M),y(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function g(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){r.disableAll(),S.supportsVertexTextures&&r.enable(0),S.instancing&&r.enable(1),S.instancingColor&&r.enable(2),S.instancingMorph&&r.enable(3),S.matcap&&r.enable(4),S.envMap&&r.enable(5),S.normalMapObjectSpace&&r.enable(6),S.normalMapTangentSpace&&r.enable(7),S.clearcoat&&r.enable(8),S.iridescence&&r.enable(9),S.alphaTest&&r.enable(10),S.vertexColors&&r.enable(11),S.vertexAlphas&&r.enable(12),S.vertexUv1s&&r.enable(13),S.vertexUv2s&&r.enable(14),S.vertexUv3s&&r.enable(15),S.vertexTangents&&r.enable(16),S.anisotropy&&r.enable(17),S.alphaHash&&r.enable(18),S.batching&&r.enable(19),S.dispersion&&r.enable(20),S.batchingColor&&r.enable(21),M.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reverseDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),M.push(r.mask)}function _(M){const S=x[M.type];let L;if(S){const k=Yn[S];L=Eo.clone(k.uniforms)}else L=M.uniforms;return L}function R(M,S){let L;for(let k=0,B=h.length;k<B;k++){const W=h[k];if(W.cacheKey===S){L=W,++L.usedTimes;break}}return L===void 0&&(L=new Bg(s,S,M,o),h.push(L)),L}function A(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function C(M){l.remove(M)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:R,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:I}}function Vg(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let r=s.get(a);return r===void 0&&(r={},s.set(a,r)),r}function n(a){s.delete(a)}function i(a,r,l){s.get(a)[r]=l}function o(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:o}}function Wg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Rh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ph(){const s=[];let e=0;const t=[],n=[],i=[];function o(){e=0,t.length=0,n.length=0,i.length=0}function a(d,u,f,x,v,p){let m=s[e];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:x,renderOrder:d.renderOrder,z:v,group:p},s[e]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=x,m.renderOrder=d.renderOrder,m.z=v,m.group=p),e++,m}function r(d,u,f,x,v,p){const m=a(d,u,f,x,v,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(d,u,f,x,v,p){const m=a(d,u,f,x,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(d,u){t.length>1&&t.sort(d||Wg),n.length>1&&n.sort(u||Rh),i.length>1&&i.sort(u||Rh)}function h(){for(let d=e,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:o,push:r,unshift:l,finish:h,sort:c}}function qg(){let s=new WeakMap;function e(n,i){const o=s.get(n);let a;return o===void 0?(a=new Ph,s.set(n,[a])):i>=o.length?(a=new Ph,o.push(a)):a=o[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function $g(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new Ie};break;case"SpotLight":t={position:new E,direction:new E,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new E,halfWidth:new E,halfHeight:new E};break}return s[e.id]=t,t}}}function Kg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Xg=0;function Yg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Jg(s){const e=new $g,t=Kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const i=new E,o=new yt,a=new yt;function r(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,x=0,v=0,p=0,m=0,g=0,y=0,_=0,R=0,A=0,C=0;c.sort(Yg);for(let M=0,S=c.length;M<S;M++){const L=c[M],k=L.color,B=L.intensity,W=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*B,d+=k.g*B,u+=k.b*B;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],B);C++}else if(L.isDirectionalLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ie=L.shadow,$=t.get(L);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=L.shadow.matrix,g++}n.directional[f]=q,f++}else if(L.isSpotLight){const q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(k).multiplyScalar(B),q.distance=W,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[v]=q;const ie=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,ie.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[v]=ie.matrix,L.castShadow){const $=t.get(L);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=X,_++}v++}else if(L.isRectAreaLight){const q=e.get(L);q.color.copy(k).multiplyScalar(B),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=q,p++}else if(L.isPointLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const ie=L.shadow,$=t.get(L);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,$.shadowCameraNear=ie.camera.near,$.shadowCameraFar=ie.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=X,n.pointShadowMatrix[x]=L.shadow.matrix,y++}n.point[x]=q,x++}else if(L.isHemisphereLight){const q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(B),q.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[m]=q,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==f||I.pointLength!==x||I.spotLength!==v||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==g||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==R||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,I.directionalLength=f,I.pointLength=x,I.spotLength=v,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=g,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=R,I.numLightProbes=C,n.version=Xg++)}function l(c,h){let d=0,u=0,f=0,x=0,v=0;const p=h.matrixWorldInverse;for(let m=0,g=c.length;m<g;m++){const y=c[m];if(y.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),d++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const _=n.rectArea[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),a.identity(),o.copy(y.matrixWorld),o.premultiply(p),a.extractRotation(o),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),u++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:r,setupView:l,state:n}}function Ih(s){const e=new Jg(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function a(h){n.push(h)}function r(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function Zg(s){let e=new WeakMap;function t(i,o=0){const a=e.get(i);let r;return a===void 0?(r=new Ih(s),e.set(i,[r])):o>=a.length?(r=new Ih(s),a.push(r)):r=a[o],r}function n(){e=new WeakMap}return{get:t,dispose:n}}class jg extends Ys{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Qg extends Ys{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tx=`uniform sampler2D shadow_pass;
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
}`;function nx(s,e,t){let n=new ql;const i=new H,o=new H,a=new Et,r=new jg({depthPacking:Yu}),l=new Qg,c={},h=t.maxTextureSize,d={[Ni]:on,[on]:Ni,[At]:At},u=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:ex,fragmentShader:tx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const x=new zt;x.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new w(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dd;let m=this.type;this.render=function(A,C,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const M=s.getRenderTarget(),S=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),k=s.state;k.setBlending(fi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const B=m!==hi&&this.type===hi,W=m===hi&&this.type!==hi;for(let X=0,q=A.length;X<q;X++){const ie=A[X],$=ie.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);const ue=$.getFrameExtents();if(i.multiply(ue),o.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/ue.x),i.x=o.x*ue.x,$.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/ue.y),i.y=o.y*ue.y,$.mapSize.y=o.y)),$.map===null||B===!0||W===!0){const Ae=this.type!==hi?{minFilter:Sn,magFilter:Sn}:{};$.map!==null&&$.map.dispose(),$.map=new Wn(i.x,i.y,Ae),$.map.texture.name=ie.name+".shadowMap",$.camera.updateProjectionMatrix()}s.setRenderTarget($.map),s.clear();const xe=$.getViewportCount();for(let Ae=0;Ae<xe;Ae++){const qe=$.getViewport(Ae);a.set(o.x*qe.x,o.y*qe.y,o.x*qe.z,o.y*qe.w),k.viewport(a),$.updateMatrices(ie,Ae),n=$.getFrustum(),_(C,I,$.camera,ie,this.type)}$.isPointLightShadow!==!0&&this.type===hi&&g($,I),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(M,S,L)};function g(A,C){const I=e.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Wn(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,I,u,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,I,f,v,null)}function y(A,C,I,M){let S=null;const L=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=I.isPointLight===!0?l:r,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const k=S.uuid,B=C.uuid;let W=c[k];W===void 0&&(W={},c[k]=W);let X=W[B];X===void 0&&(X=S.clone(),W[B]=X,C.addEventListener("dispose",R)),S=X}if(S.visible=C.visible,S.wireframe=C.wireframe,M===hi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:d[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=s.properties.get(S);k.light=I}return S}function _(A,C,I,M,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===hi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const B=e.update(A),W=A.material;if(Array.isArray(W)){const X=B.groups;for(let q=0,ie=X.length;q<ie;q++){const $=X[q],ue=W[$.materialIndex];if(ue&&ue.visible){const xe=y(A,ue,M,S);A.onBeforeShadow(s,A,C,I,B,xe,$),s.renderBufferDirect(I,null,B,xe,A,$),A.onAfterShadow(s,A,C,I,B,xe,$)}}}else if(W.visible){const X=y(A,W,M,S);A.onBeforeShadow(s,A,C,I,B,X,null),s.renderBufferDirect(I,null,B,X,A,null),A.onAfterShadow(s,A,C,I,B,X,null)}}const k=A.children;for(let B=0,W=k.length;B<W;B++)_(k[B],C,I,M,S)}function R(A){A.target.removeEventListener("dispose",R);for(const I in c){const M=c[I],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const ix={[Ur]:kr,[zr]:Wr,[Gr]:qr,[Us]:Vr,[kr]:Ur,[Wr]:zr,[qr]:Gr,[Vr]:Us};function sx(s,e){function t(){let D=!1;const _e=new Et;let K=null;const ne=new Et(0,0,0,0);return{setMask:function(Ee){K!==Ee&&!D&&(s.colorMask(Ee,Ee,Ee,Ee),K=Ee)},setLocked:function(Ee){D=Ee},setClear:function(Ee,be,et,Tt,Gt){Gt===!0&&(Ee*=Tt,be*=Tt,et*=Tt),_e.set(Ee,be,et,Tt),ne.equals(_e)===!1&&(s.clearColor(Ee,be,et,Tt),ne.copy(_e))},reset:function(){D=!1,K=null,ne.set(-1,0,0,0)}}}function n(){let D=!1,_e=!1,K=null,ne=null,Ee=null;return{setReversed:function(be){if(_e!==be){const et=e.get("EXT_clip_control");_e?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);const Tt=Ee;Ee=null,this.setClear(Tt)}_e=be},getReversed:function(){return _e},setTest:function(be){be?z(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(be){K!==be&&!D&&(s.depthMask(be),K=be)},setFunc:function(be){if(_e&&(be=ix[be]),ne!==be){switch(be){case Ur:s.depthFunc(s.NEVER);break;case kr:s.depthFunc(s.ALWAYS);break;case zr:s.depthFunc(s.LESS);break;case Us:s.depthFunc(s.LEQUAL);break;case Gr:s.depthFunc(s.EQUAL);break;case Vr:s.depthFunc(s.GEQUAL);break;case Wr:s.depthFunc(s.GREATER);break;case qr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ne=be}},setLocked:function(be){D=be},setClear:function(be){Ee!==be&&(_e&&(be=1-be),s.clearDepth(be),Ee=be)},reset:function(){D=!1,K=null,ne=null,Ee=null,_e=!1}}}function i(){let D=!1,_e=null,K=null,ne=null,Ee=null,be=null,et=null,Tt=null,Gt=null;return{setTest:function(Ze){D||(Ze?z(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(Ze){_e!==Ze&&!D&&(s.stencilMask(Ze),_e=Ze)},setFunc:function(Ze,ln,bn){(K!==Ze||ne!==ln||Ee!==bn)&&(s.stencilFunc(Ze,ln,bn),K=Ze,ne=ln,Ee=bn)},setOp:function(Ze,ln,bn){(be!==Ze||et!==ln||Tt!==bn)&&(s.stencilOp(Ze,ln,bn),be=Ze,et=ln,Tt=bn)},setLocked:function(Ze){D=Ze},setClear:function(Ze){Gt!==Ze&&(s.clearStencil(Ze),Gt=Ze)},reset:function(){D=!1,_e=null,K=null,ne=null,Ee=null,be=null,et=null,Tt=null,Gt=null}}}const o=new t,a=new n,r=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],x=null,v=!1,p=null,m=null,g=null,y=null,_=null,R=null,A=null,C=new Ie(0,0,0),I=0,M=!1,S=null,L=null,k=null,B=null,W=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ie=0;const $=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec($)[1]),q=ie>=1):$.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=ie>=2);let ue=null,xe={};const Ae=s.getParameter(s.SCISSOR_BOX),qe=s.getParameter(s.VIEWPORT),lt=new Et().fromArray(Ae),Z=new Et().fromArray(qe);function he(D,_e,K,ne){const Ee=new Uint8Array(4),be=s.createTexture();s.bindTexture(D,be),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let et=0;et<K;et++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(_e,0,s.RGBA,1,1,ne,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(_e+et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return be}const ve={};ve[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),z(s.DEPTH_TEST),a.setFunc(Us),ae(!1),Te(Hc),z(s.CULL_FACE),O(fi);function z(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function le(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Le(D,_e){return d[D]!==_e?(s.bindFramebuffer(D,_e),d[D]=_e,D===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=_e),D===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=_e),!0):!1}function ze(D,_e){let K=f,ne=!1;if(D){K=u.get(_e),K===void 0&&(K=[],u.set(_e,K));const Ee=D.textures;if(K.length!==Ee.length||K[0]!==s.COLOR_ATTACHMENT0){for(let be=0,et=Ee.length;be<et;be++)K[be]=s.COLOR_ATTACHMENT0+be;K.length=Ee.length,ne=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,ne=!0);ne&&s.drawBuffers(K)}function ke(D){return x!==D?(s.useProgram(D),x=D,!0):!1}const Y={[Zi]:s.FUNC_ADD,[Tu]:s.FUNC_SUBTRACT,[Au]:s.FUNC_REVERSE_SUBTRACT};Y[Ru]=s.MIN,Y[Pu]=s.MAX;const de={[Iu]:s.ZERO,[Ou]:s.ONE,[Lu]:s.SRC_COLOR,[Hr]:s.SRC_ALPHA,[Uu]:s.SRC_ALPHA_SATURATE,[Hu]:s.DST_COLOR,[Du]:s.DST_ALPHA,[Nu]:s.ONE_MINUS_SRC_COLOR,[Br]:s.ONE_MINUS_SRC_ALPHA,[Bu]:s.ONE_MINUS_DST_COLOR,[Fu]:s.ONE_MINUS_DST_ALPHA,[ku]:s.CONSTANT_COLOR,[zu]:s.ONE_MINUS_CONSTANT_COLOR,[Gu]:s.CONSTANT_ALPHA,[Vu]:s.ONE_MINUS_CONSTANT_ALPHA};function O(D,_e,K,ne,Ee,be,et,Tt,Gt,Ze){if(D===fi){v===!0&&(le(s.BLEND),v=!1);return}if(v===!1&&(z(s.BLEND),v=!0),D!==Cu){if(D!==p||Ze!==M){if((m!==Zi||_!==Zi)&&(s.blendEquation(s.FUNC_ADD),m=Zi,_=Zi),Ze)switch(D){case ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ln:s.blendFunc(s.ONE,s.ONE);break;case Bc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ln:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Bc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}g=null,y=null,R=null,A=null,C.set(0,0,0),I=0,p=D,M=Ze}return}Ee=Ee||_e,be=be||K,et=et||ne,(_e!==m||Ee!==_)&&(s.blendEquationSeparate(Y[_e],Y[Ee]),m=_e,_=Ee),(K!==g||ne!==y||be!==R||et!==A)&&(s.blendFuncSeparate(de[K],de[ne],de[be],de[et]),g=K,y=ne,R=be,A=et),(Tt.equals(C)===!1||Gt!==I)&&(s.blendColor(Tt.r,Tt.g,Tt.b,Gt),C.copy(Tt),I=Gt),p=D,M=!1}function De(D,_e){D.side===At?le(s.CULL_FACE):z(s.CULL_FACE);let K=D.side===on;_e&&(K=!K),ae(K),D.blending===ns&&D.transparent===!1?O(fi):O(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),o.setMask(D.colorWrite);const ne=D.stencilWrite;r.setTest(ne),ne&&(r.setMask(D.stencilWriteMask),r.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),r.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ke(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?z(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(D){S!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),S=D)}function Te(D){D!==wu?(z(s.CULL_FACE),D!==L&&(D===Hc?s.cullFace(s.BACK):D===Eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),L=D}function me(D){D!==k&&(q&&s.lineWidth(D),k=D)}function Ke(D,_e,K){D?(z(s.POLYGON_OFFSET_FILL),(B!==_e||W!==K)&&(s.polygonOffset(_e,K),B=_e,W=K)):le(s.POLYGON_OFFSET_FILL)}function Re(D){D?z(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function P(D){D===void 0&&(D=s.TEXTURE0+X-1),ue!==D&&(s.activeTexture(D),ue=D)}function b(D,_e,K){K===void 0&&(ue===null?K=s.TEXTURE0+X-1:K=ue);let ne=xe[K];ne===void 0&&(ne={type:void 0,texture:void 0},xe[K]=ne),(ne.type!==D||ne.texture!==_e)&&(ue!==K&&(s.activeTexture(K),ue=K),s.bindTexture(D,_e||ve[D]),ne.type=D,ne.texture=_e)}function U(){const D=xe[ue];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ge(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xe(D){lt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),lt.copy(D))}function Ne(D){Z.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function rt(D,_e){let K=c.get(_e);K===void 0&&(K=new WeakMap,c.set(_e,K));let ne=K.get(D);ne===void 0&&(ne=s.getUniformBlockIndex(_e,D.name),K.set(D,ne))}function nt(D,_e){const ne=c.get(_e).get(D);l.get(_e)!==ne&&(s.uniformBlockBinding(_e,ne,D.__bindingPointIndex),l.set(_e,ne))}function _t(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ue=null,xe={},d={},u=new WeakMap,f=[],x=null,v=!1,p=null,m=null,g=null,y=null,_=null,R=null,A=null,C=new Ie(0,0,0),I=0,M=!1,S=null,L=null,k=null,B=null,W=null,lt.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:z,disable:le,bindFramebuffer:Le,drawBuffers:ze,useProgram:ke,setBlending:O,setMaterial:De,setFlipSided:ae,setCullFace:Te,setLineWidth:me,setPolygonOffset:Ke,setScissorTest:Re,activeTexture:P,bindTexture:b,unbindTexture:U,compressedTexImage2D:J,compressedTexImage3D:se,texImage2D:Oe,texImage3D:Ge,updateUBOMapping:rt,uniformBlockBinding:nt,texStorage2D:at,texStorage3D:re,texSubImage2D:j,texSubImage3D:Fe,compressedTexSubImage2D:ye,compressedTexSubImage3D:Pe,scissor:Xe,viewport:Ne,reset:_t}}function Oh(s,e,t,n){const i=ox(n);switch(t){case bd:return s*e;case Ed:return s*e;case Cd:return s*e*2;case Ul:return s*e/i.components*i.byteLength;case kl:return s*e/i.components*i.byteLength;case Td:return s*e*2/i.components*i.byteLength;case zl:return s*e*2/i.components*i.byteLength;case wd:return s*e*3/i.components*i.byteLength;case Vn:return s*e*4/i.components*i.byteLength;case Gl:return s*e*4/i.components*i.byteLength;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xa:case va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jr:case jr:return Math.max(s,16)*Math.max(e,8)/4;case Yr:case Zr:return Math.max(s,8)*Math.max(e,8)/2;case Qr:case el:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case tl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case sl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ol:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ul:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case fl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case pl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ya:case gl:case xl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ad:case vl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case yl:case _l:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ox(s){switch(s){case gi:case _d:return{byteLength:1,components:1};case wo:case Sd:case pi:return{byteLength:2,components:1};case Hl:case Bl:return{byteLength:2,components:4};case is:case Fl:case Zn:return{byteLength:4,components:1};case Md:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ax(s,e,t,n,i,o,a){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new H,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,b){return f?new OffscreenCanvas(P,b):ba("canvas")}function v(P,b,U){let J=1;const se=Re(P);if((se.width>U||se.height>U)&&(J=U/Math.max(se.width,se.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(J*se.width),Fe=Math.floor(J*se.height);d===void 0&&(d=x(j,Fe));const ye=b?x(j,Fe):d;return ye.width=j,ye.height=Fe,ye.getContext("2d").drawImage(P,0,0,j,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+j+"x"+Fe+")."),ye}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function g(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,b,U,J,se=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=b;if(b===s.RED&&(U===s.FLOAT&&(j=s.R32F),U===s.HALF_FLOAT&&(j=s.R16F),U===s.UNSIGNED_BYTE&&(j=s.R8)),b===s.RED_INTEGER&&(U===s.UNSIGNED_BYTE&&(j=s.R8UI),U===s.UNSIGNED_SHORT&&(j=s.R16UI),U===s.UNSIGNED_INT&&(j=s.R32UI),U===s.BYTE&&(j=s.R8I),U===s.SHORT&&(j=s.R16I),U===s.INT&&(j=s.R32I)),b===s.RG&&(U===s.FLOAT&&(j=s.RG32F),U===s.HALF_FLOAT&&(j=s.RG16F),U===s.UNSIGNED_BYTE&&(j=s.RG8)),b===s.RG_INTEGER&&(U===s.UNSIGNED_BYTE&&(j=s.RG8UI),U===s.UNSIGNED_SHORT&&(j=s.RG16UI),U===s.UNSIGNED_INT&&(j=s.RG32UI),U===s.BYTE&&(j=s.RG8I),U===s.SHORT&&(j=s.RG16I),U===s.INT&&(j=s.RG32I)),b===s.RGB_INTEGER&&(U===s.UNSIGNED_BYTE&&(j=s.RGB8UI),U===s.UNSIGNED_SHORT&&(j=s.RGB16UI),U===s.UNSIGNED_INT&&(j=s.RGB32UI),U===s.BYTE&&(j=s.RGB8I),U===s.SHORT&&(j=s.RGB16I),U===s.INT&&(j=s.RGB32I)),b===s.RGBA_INTEGER&&(U===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),U===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),U===s.UNSIGNED_INT&&(j=s.RGBA32UI),U===s.BYTE&&(j=s.RGBA8I),U===s.SHORT&&(j=s.RGBA16I),U===s.INT&&(j=s.RGBA32I)),b===s.RGB&&U===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),b===s.RGBA){const Fe=se?Pa:ft.getTransfer(J);U===s.FLOAT&&(j=s.RGBA32F),U===s.HALF_FLOAT&&(j=s.RGBA16F),U===s.UNSIGNED_BYTE&&(j=Fe===St?s.SRGB8_ALPHA8:s.RGBA8),U===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),U===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(P,b){let U;return P?b===null||b===is||b===Gs?U=s.DEPTH24_STENCIL8:b===Zn?U=s.DEPTH32F_STENCIL8:b===wo&&(U=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===is||b===Gs?U=s.DEPTH_COMPONENT24:b===Zn?U=s.DEPTH_COMPONENT32F:b===wo&&(U=s.DEPTH_COMPONENT16),U}function R(P,b){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Sn&&P.minFilter!==Jn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function A(P){const b=P.target;b.removeEventListener("dispose",A),I(b),b.isVideoTexture&&h.delete(b)}function C(P){const b=P.target;b.removeEventListener("dispose",C),S(b)}function I(P){const b=n.get(P);if(b.__webglInit===void 0)return;const U=P.source,J=u.get(U);if(J){const se=J[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&M(P),Object.keys(J).length===0&&u.delete(U)}n.remove(P)}function M(P){const b=n.get(P);s.deleteTexture(b.__webglTexture);const U=P.source,J=u.get(U);delete J[b.__cacheKey],a.memory.textures--}function S(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let se=0;se<b.__webglFramebuffer[J].length;se++)s.deleteFramebuffer(b.__webglFramebuffer[J][se]);else s.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)s.deleteFramebuffer(b.__webglFramebuffer[J]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const U=P.textures;for(let J=0,se=U.length;J<se;J++){const j=n.get(U[J]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(U[J])}n.remove(P)}let L=0;function k(){L=0}function B(){const P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function W(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function X(P,b){const U=n.get(P);if(P.isVideoTexture&&me(P),P.isRenderTargetTexture===!1&&P.version>0&&U.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(U,P,b);return}}t.bindTexture(s.TEXTURE_2D,U.__webglTexture,s.TEXTURE0+b)}function q(P,b){const U=n.get(P);if(P.version>0&&U.__version!==P.version){Z(U,P,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,U.__webglTexture,s.TEXTURE0+b)}function ie(P,b){const U=n.get(P);if(P.version>0&&U.__version!==P.version){Z(U,P,b);return}t.bindTexture(s.TEXTURE_3D,U.__webglTexture,s.TEXTURE0+b)}function $(P,b){const U=n.get(P);if(P.version>0&&U.__version!==P.version){he(U,P,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+b)}const ue={[Zt]:s.REPEAT,[Qi]:s.CLAMP_TO_EDGE,[Xr]:s.MIRRORED_REPEAT},xe={[Sn]:s.NEAREST,[Ku]:s.NEAREST_MIPMAP_NEAREST,[Uo]:s.NEAREST_MIPMAP_LINEAR,[Jn]:s.LINEAR,[ka]:s.LINEAR_MIPMAP_NEAREST,[es]:s.LINEAR_MIPMAP_LINEAR},Ae={[Zu]:s.NEVER,[sf]:s.ALWAYS,[ju]:s.LESS,[Pd]:s.LEQUAL,[Qu]:s.EQUAL,[nf]:s.GEQUAL,[ef]:s.GREATER,[tf]:s.NOTEQUAL};function qe(P,b){if(b.type===Zn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Jn||b.magFilter===ka||b.magFilter===Uo||b.magFilter===es||b.minFilter===Jn||b.minFilter===ka||b.minFilter===Uo||b.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,ue[b.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,ue[b.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,ue[b.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,xe[b.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,xe[b.minFilter]),b.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Sn||b.minFilter!==Uo&&b.minFilter!==es||b.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function lt(P,b){let U=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",A));const J=b.source;let se=u.get(J);se===void 0&&(se={},u.set(J,se));const j=W(b);if(j!==P.__cacheKey){se[j]===void 0&&(se[j]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,U=!0),se[j].usedTimes++;const Fe=se[P.__cacheKey];Fe!==void 0&&(se[P.__cacheKey].usedTimes--,Fe.usedTimes===0&&M(b)),P.__cacheKey=j,P.__webglTexture=se[j].texture}return U}function Z(P,b,U){let J=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=s.TEXTURE_3D);const se=lt(P,b),j=b.source;t.bindTexture(J,P.__webglTexture,s.TEXTURE0+U);const Fe=n.get(j);if(j.version!==Fe.__version||se===!0){t.activeTexture(s.TEXTURE0+U);const ye=ft.getPrimaries(ft.workingColorSpace),Pe=b.colorSpace===Pi?null:ft.getPrimaries(b.colorSpace),at=b.colorSpace===Pi||ye===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let re=v(b.image,!1,i.maxTextureSize);re=Ke(b,re);const Oe=o.convert(b.format,b.colorSpace),Ge=o.convert(b.type);let Xe=y(b.internalFormat,Oe,Ge,b.colorSpace,b.isVideoTexture);qe(J,b);let Ne;const rt=b.mipmaps,nt=b.isVideoTexture!==!0,_t=Fe.__version===void 0||se===!0,D=j.dataReady,_e=R(b,re);if(b.isDepthTexture)Xe=_(b.format===Vs,b.type),_t&&(nt?t.texStorage2D(s.TEXTURE_2D,1,Xe,re.width,re.height):t.texImage2D(s.TEXTURE_2D,0,Xe,re.width,re.height,0,Oe,Ge,null));else if(b.isDataTexture)if(rt.length>0){nt&&_t&&t.texStorage2D(s.TEXTURE_2D,_e,Xe,rt[0].width,rt[0].height);for(let K=0,ne=rt.length;K<ne;K++)Ne=rt[K],nt?D&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Ne.width,Ne.height,Oe,Ge,Ne.data):t.texImage2D(s.TEXTURE_2D,K,Xe,Ne.width,Ne.height,0,Oe,Ge,Ne.data);b.generateMipmaps=!1}else nt?(_t&&t.texStorage2D(s.TEXTURE_2D,_e,Xe,re.width,re.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,re.width,re.height,Oe,Ge,re.data)):t.texImage2D(s.TEXTURE_2D,0,Xe,re.width,re.height,0,Oe,Ge,re.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){nt&&_t&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_e,Xe,rt[0].width,rt[0].height,re.depth);for(let K=0,ne=rt.length;K<ne;K++)if(Ne=rt[K],b.format!==Vn)if(Oe!==null)if(nt){if(D)if(b.layerUpdates.size>0){const Ee=Oh(Ne.width,Ne.height,b.format,b.type);for(const be of b.layerUpdates){const et=Ne.data.subarray(be*Ee/Ne.data.BYTES_PER_ELEMENT,(be+1)*Ee/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,be,Ne.width,Ne.height,1,Oe,et)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Ne.width,Ne.height,re.depth,Oe,Ne.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Xe,Ne.width,Ne.height,re.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Ne.width,Ne.height,re.depth,Oe,Ge,Ne.data):t.texImage3D(s.TEXTURE_2D_ARRAY,K,Xe,Ne.width,Ne.height,re.depth,0,Oe,Ge,Ne.data)}else{nt&&_t&&t.texStorage2D(s.TEXTURE_2D,_e,Xe,rt[0].width,rt[0].height);for(let K=0,ne=rt.length;K<ne;K++)Ne=rt[K],b.format!==Vn?Oe!==null?nt?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,Ne.width,Ne.height,Oe,Ne.data):t.compressedTexImage2D(s.TEXTURE_2D,K,Xe,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?D&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Ne.width,Ne.height,Oe,Ge,Ne.data):t.texImage2D(s.TEXTURE_2D,K,Xe,Ne.width,Ne.height,0,Oe,Ge,Ne.data)}else if(b.isDataArrayTexture)if(nt){if(_t&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_e,Xe,re.width,re.height,re.depth),D)if(b.layerUpdates.size>0){const K=Oh(re.width,re.height,b.format,b.type);for(const ne of b.layerUpdates){const Ee=re.data.subarray(ne*K/re.data.BYTES_PER_ELEMENT,(ne+1)*K/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,re.width,re.height,1,Oe,Ge,Ee)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Oe,Ge,re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Xe,re.width,re.height,re.depth,0,Oe,Ge,re.data);else if(b.isData3DTexture)nt?(_t&&t.texStorage3D(s.TEXTURE_3D,_e,Xe,re.width,re.height,re.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Oe,Ge,re.data)):t.texImage3D(s.TEXTURE_3D,0,Xe,re.width,re.height,re.depth,0,Oe,Ge,re.data);else if(b.isFramebufferTexture){if(_t)if(nt)t.texStorage2D(s.TEXTURE_2D,_e,Xe,re.width,re.height);else{let K=re.width,ne=re.height;for(let Ee=0;Ee<_e;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,Xe,K,ne,0,Oe,Ge,null),K>>=1,ne>>=1}}else if(rt.length>0){if(nt&&_t){const K=Re(rt[0]);t.texStorage2D(s.TEXTURE_2D,_e,Xe,K.width,K.height)}for(let K=0,ne=rt.length;K<ne;K++)Ne=rt[K],nt?D&&t.texSubImage2D(s.TEXTURE_2D,K,0,0,Oe,Ge,Ne):t.texImage2D(s.TEXTURE_2D,K,Xe,Oe,Ge,Ne);b.generateMipmaps=!1}else if(nt){if(_t){const K=Re(re);t.texStorage2D(s.TEXTURE_2D,_e,Xe,K.width,K.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Oe,Ge,re)}else t.texImage2D(s.TEXTURE_2D,0,Xe,Oe,Ge,re);p(b)&&m(J),Fe.__version=j.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function he(P,b,U){if(b.image.length!==6)return;const J=lt(P,b),se=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+U);const j=n.get(se);if(se.version!==j.__version||J===!0){t.activeTexture(s.TEXTURE0+U);const Fe=ft.getPrimaries(ft.workingColorSpace),ye=b.colorSpace===Pi?null:ft.getPrimaries(b.colorSpace),Pe=b.colorSpace===Pi||Fe===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const at=b.isCompressedTexture||b.image[0].isCompressedTexture,re=b.image[0]&&b.image[0].isDataTexture,Oe=[];for(let ne=0;ne<6;ne++)!at&&!re?Oe[ne]=v(b.image[ne],!0,i.maxCubemapSize):Oe[ne]=re?b.image[ne].image:b.image[ne],Oe[ne]=Ke(b,Oe[ne]);const Ge=Oe[0],Xe=o.convert(b.format,b.colorSpace),Ne=o.convert(b.type),rt=y(b.internalFormat,Xe,Ne,b.colorSpace),nt=b.isVideoTexture!==!0,_t=j.__version===void 0||J===!0,D=se.dataReady;let _e=R(b,Ge);qe(s.TEXTURE_CUBE_MAP,b);let K;if(at){nt&&_t&&t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,rt,Ge.width,Ge.height);for(let ne=0;ne<6;ne++){K=Oe[ne].mipmaps;for(let Ee=0;Ee<K.length;Ee++){const be=K[Ee];b.format!==Vn?Xe!==null?nt?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,0,0,be.width,be.height,Xe,be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,rt,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,0,0,be.width,be.height,Xe,Ne,be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,rt,be.width,be.height,0,Xe,Ne,be.data)}}}else{if(K=b.mipmaps,nt&&_t){K.length>0&&_e++;const ne=Re(Oe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,rt,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(re){nt?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Oe[ne].width,Oe[ne].height,Xe,Ne,Oe[ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,rt,Oe[ne].width,Oe[ne].height,0,Xe,Ne,Oe[ne].data);for(let Ee=0;Ee<K.length;Ee++){const et=K[Ee].image[ne].image;nt?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,0,0,et.width,et.height,Xe,Ne,et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,rt,et.width,et.height,0,Xe,Ne,et.data)}}else{nt?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Xe,Ne,Oe[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,rt,Xe,Ne,Oe[ne]);for(let Ee=0;Ee<K.length;Ee++){const be=K[Ee];nt?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,0,0,Xe,Ne,be.image[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,rt,Xe,Ne,be.image[ne])}}}p(b)&&m(s.TEXTURE_CUBE_MAP),j.__version=se.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ve(P,b,U,J,se,j){const Fe=o.convert(U.format,U.colorSpace),ye=o.convert(U.type),Pe=y(U.internalFormat,Fe,ye,U.colorSpace),at=n.get(b),re=n.get(U);if(re.__renderTarget=b,!at.__hasExternalTextures){const Oe=Math.max(1,b.width>>j),Ge=Math.max(1,b.height>>j);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,j,Pe,Oe,Ge,b.depth,0,Fe,ye,null):t.texImage2D(se,j,Pe,Oe,Ge,0,Fe,ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Te(b)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,se,re.__webglTexture,0,ae(b)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,se,re.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function z(P,b,U){if(s.bindRenderbuffer(s.RENDERBUFFER,P),b.depthBuffer){const J=b.depthTexture,se=J&&J.isDepthTexture?J.type:null,j=_(b.stencilBuffer,se),Fe=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=ae(b);Te(b)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,j,b.width,b.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,j,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,j,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Fe,s.RENDERBUFFER,P)}else{const J=b.textures;for(let se=0;se<J.length;se++){const j=J[se],Fe=o.convert(j.format,j.colorSpace),ye=o.convert(j.type),Pe=y(j.internalFormat,Fe,ye,j.colorSpace),at=ae(b);U&&Te(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,Pe,b.width,b.height):Te(b)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,Pe,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Pe,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function le(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);const se=J.__webglTexture,j=ae(b);if(b.depthTexture.format===Ls)Te(b)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(b.depthTexture.format===Vs)Te(b)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Le(P){const b=n.get(P),U=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",se)};J.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=J}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");le(b.__webglFramebuffer,P)}else if(U){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=s.createRenderbuffer(),z(b.__webglDepthbuffer[J],P,!1);else{const se=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,j)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),z(b.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(P,b,U){const J=n.get(P);b!==void 0&&ve(J.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),U!==void 0&&Le(P)}function ke(P){const b=P.texture,U=n.get(P),J=n.get(b);P.addEventListener("dispose",C);const se=P.textures,j=P.isWebGLCubeRenderTarget===!0,Fe=se.length>1;if(Fe||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=b.version,a.memory.textures++),j){U.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer[ye]=[];for(let Pe=0;Pe<b.mipmaps.length;Pe++)U.__webglFramebuffer[ye][Pe]=s.createFramebuffer()}else U.__webglFramebuffer[ye]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer=[];for(let ye=0;ye<b.mipmaps.length;ye++)U.__webglFramebuffer[ye]=s.createFramebuffer()}else U.__webglFramebuffer=s.createFramebuffer();if(Fe)for(let ye=0,Pe=se.length;ye<Pe;ye++){const at=n.get(se[ye]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&Te(P)===!1){U.__webglMultisampledFramebuffer=s.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ye=0;ye<se.length;ye++){const Pe=se[ye];U.__webglColorRenderbuffer[ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,U.__webglColorRenderbuffer[ye]);const at=o.convert(Pe.format,Pe.colorSpace),re=o.convert(Pe.type),Oe=y(Pe.internalFormat,at,re,Pe.colorSpace,P.isXRRenderTarget===!0),Ge=ae(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,Oe,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,U.__webglColorRenderbuffer[ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(U.__webglDepthRenderbuffer=s.createRenderbuffer(),z(U.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),qe(s.TEXTURE_CUBE_MAP,b);for(let ye=0;ye<6;ye++)if(b.mipmaps&&b.mipmaps.length>0)for(let Pe=0;Pe<b.mipmaps.length;Pe++)ve(U.__webglFramebuffer[ye][Pe],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe);else ve(U.__webglFramebuffer[ye],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);p(b)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let ye=0,Pe=se.length;ye<Pe;ye++){const at=se[ye],re=n.get(at);t.bindTexture(s.TEXTURE_2D,re.__webglTexture),qe(s.TEXTURE_2D,at),ve(U.__webglFramebuffer,P,at,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,0),p(at)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let ye=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ye=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,J.__webglTexture),qe(ye,b),b.mipmaps&&b.mipmaps.length>0)for(let Pe=0;Pe<b.mipmaps.length;Pe++)ve(U.__webglFramebuffer[Pe],P,b,s.COLOR_ATTACHMENT0,ye,Pe);else ve(U.__webglFramebuffer,P,b,s.COLOR_ATTACHMENT0,ye,0);p(b)&&m(ye),t.unbindTexture()}P.depthBuffer&&Le(P)}function Y(P){const b=P.textures;for(let U=0,J=b.length;U<J;U++){const se=b[U];if(p(se)){const j=g(P),Fe=n.get(se).__webglTexture;t.bindTexture(j,Fe),m(j),t.unbindTexture()}}}const de=[],O=[];function De(P){if(P.samples>0){if(Te(P)===!1){const b=P.textures,U=P.width,J=P.height;let se=s.COLOR_BUFFER_BIT;const j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Fe=n.get(P),ye=b.length>1;if(ye)for(let Pe=0;Pe<b.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Pe=0;Pe<b.length;Pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[Pe]);const at=n.get(b[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,U,J,0,0,U,J,se,s.NEAREST),l===!0&&(de.length=0,O.length=0,de.push(s.COLOR_ATTACHMENT0+Pe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(de.push(j),O.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ye)for(let Pe=0;Pe<b.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[Pe]);const at=n.get(b[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,at,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ae(P){return Math.min(i.maxSamples,P.samples)}function Te(P){const b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function me(P){const b=a.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Ke(P,b){const U=P.colorSpace,J=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||U!==$s&&U!==Pi&&(ft.getTransfer(U)===St?(J!==Vn||se!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),b}function Re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=ie,this.setTextureCube=$,this.rebindTextures=ze,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Te}function rx(s,e){function t(n,i=Pi){let o;const a=ft.getTransfer(i);if(n===gi)return s.UNSIGNED_BYTE;if(n===Hl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Md)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===_d)return s.BYTE;if(n===Sd)return s.SHORT;if(n===wo)return s.UNSIGNED_SHORT;if(n===Fl)return s.INT;if(n===is)return s.UNSIGNED_INT;if(n===Zn)return s.FLOAT;if(n===pi)return s.HALF_FLOAT;if(n===bd)return s.ALPHA;if(n===wd)return s.RGB;if(n===Vn)return s.RGBA;if(n===Ed)return s.LUMINANCE;if(n===Cd)return s.LUMINANCE_ALPHA;if(n===Ls)return s.DEPTH_COMPONENT;if(n===Vs)return s.DEPTH_STENCIL;if(n===Ul)return s.RED;if(n===kl)return s.RED_INTEGER;if(n===Td)return s.RG;if(n===zl)return s.RG_INTEGER;if(n===Gl)return s.RGBA_INTEGER;if(n===ma||n===ga||n===xa||n===va)if(a===St)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ma)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ma)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yr||n===Jr||n===Zr||n===jr)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Yr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qr||n===el||n===tl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Qr||n===el)return a===St?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===tl)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nl||n===il||n===sl||n===ol||n===al||n===rl||n===ll||n===cl||n===hl||n===dl||n===ul||n===fl||n===pl||n===ml)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===nl)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return a===St?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ya||n===gl||n===xl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===ya)return a===St?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ad||n===vl||n===yl||n===_l)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===ya)return o.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class lx extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class $e extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cx={type:"move"};class mr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(cx)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dx=`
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

}`;class ux{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new an,o=e.properties.get(i);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Wt({vertexShader:hx,fragmentShader:dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new w(new Qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fx extends Ks{constructor(e,t){super();const n=this;let i=null,o=1,a=null,r="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,x=null;const v=new ux,p=t.getContextAttributes();let m=null,g=null;const y=[],_=[],R=new H;let A=null;const C=new _n;C.viewport=new Et;const I=new _n;I.viewport=new Et;const M=[C,I],S=new lx;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let he=y[Z];return he===void 0&&(he=new mr,y[Z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Z){let he=y[Z];return he===void 0&&(he=new mr,y[Z]=he),he.getGripSpace()},this.getHand=function(Z){let he=y[Z];return he===void 0&&(he=new mr,y[Z]=he),he.getHandSpace()};function B(Z){const he=_.indexOf(Z.inputSource);if(he===-1)return;const ve=y[he];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,c||a),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",X);for(let Z=0;Z<y.length;Z++){const he=_[Z];he!==null&&(_[Z]=null,y[Z].disconnect(he))}L=null,k=null,v.reset(),e.setRenderTarget(m),f=null,u=null,d=null,i=null,g=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",W),i.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),i.renderState.layers===void 0){const he={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,t,he),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new Wn(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let he=null,ve=null,z=null;p.depth&&(z=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=p.stencil?Vs:Ls,ve=p.stencil?Gs:is);const le={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:o};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(le),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),g=new Wn(u.textureWidth,u.textureHeight,{format:Vn,type:gi,depthTexture:new zd(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(r),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(Z){for(let he=0;he<Z.removed.length;he++){const ve=Z.removed[he],z=_.indexOf(ve);z>=0&&(_[z]=null,y[z].disconnect(ve))}for(let he=0;he<Z.added.length;he++){const ve=Z.added[he];let z=_.indexOf(ve);if(z===-1){for(let Le=0;Le<y.length;Le++)if(Le>=_.length){_.push(ve),z=Le;break}else if(_[Le]===null){_[Le]=ve,z=Le;break}if(z===-1)break}const le=y[z];le&&le.connect(ve)}}const q=new E,ie=new E;function $(Z,he,ve){q.setFromMatrixPosition(he.matrixWorld),ie.setFromMatrixPosition(ve.matrixWorld);const z=q.distanceTo(ie),le=he.projectionMatrix.elements,Le=ve.projectionMatrix.elements,ze=le[14]/(le[10]-1),ke=le[14]/(le[10]+1),Y=(le[9]+1)/le[5],de=(le[9]-1)/le[5],O=(le[8]-1)/le[0],De=(Le[8]+1)/Le[0],ae=ze*O,Te=ze*De,me=z/(-O+De),Ke=me*-O;if(he.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ke),Z.translateZ(me),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),le[10]===-1)Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Re=ze+me,P=ke+me,b=ae-Ke,U=Te+(z-Ke),J=Y*ke/P*Re,se=de*ke/P*Re;Z.projectionMatrix.makePerspective(b,U,J,se,Re,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ue(Z,he){he===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(he.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let he=Z.near,ve=Z.far;v.texture!==null&&(v.depthNear>0&&(he=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),S.near=I.near=C.near=he,S.far=I.far=C.far=ve,(L!==S.near||k!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,k=S.far),C.layers.mask=Z.layers.mask|2,I.layers.mask=Z.layers.mask|4,S.layers.mask=C.layers.mask|I.layers.mask;const z=Z.parent,le=S.cameras;ue(S,z);for(let Le=0;Le<le.length;Le++)ue(le[Le],z);le.length===2?$(S,C,I):S.projectionMatrix.copy(C.projectionMatrix),xe(Z,S,z)};function xe(Z,he,ve){ve===null?Z.matrix.copy(he.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(he.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Sl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let Ae=null;function qe(Z,he){if(h=he.getViewerPose(c||a),x=he,h!==null){const ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let z=!1;ve.length!==S.cameras.length&&(S.cameras.length=0,z=!0);for(let Le=0;Le<ve.length;Le++){const ze=ve[Le];let ke=null;if(f!==null)ke=f.getViewport(ze);else{const de=d.getViewSubImage(u,ze);ke=de.viewport,Le===0&&(e.setRenderTargetTextures(g,de.colorTexture,u.ignoreDepthValues?void 0:de.depthStencilTexture),e.setRenderTarget(g))}let Y=M[Le];Y===void 0&&(Y=new _n,Y.layers.enable(Le),Y.viewport=new Et,M[Le]=Y),Y.matrix.fromArray(ze.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(ze.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(ke.x,ke.y,ke.width,ke.height),Le===0&&(S.matrix.copy(Y.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),z===!0&&S.cameras.push(Y)}const le=i.enabledFeatures;if(le&&le.includes("depth-sensing")){const Le=d.getDepthInformation(ve[0]);Le&&Le.isValid&&Le.texture&&v.init(e,Le,i.renderState)}}for(let ve=0;ve<y.length;ve++){const z=_[ve],le=y[ve];z!==null&&le!==void 0&&le.update(z,he,c||a)}Ae&&Ae(Z,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),x=null}const lt=new kd;lt.setAnimationLoop(qe),this.setAnimationLoop=function(Z){Ae=Z},this.dispose=function(){}}}const $i=new Nn,px=new yt;function mx(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Hd(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,g,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),d(p,m)):m.isMeshPhongMaterial?(o(p,m),h(p,m)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(o(p,m),x(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&r(p,m)):m.isPointsMaterial?l(p,m,g,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===on&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===on&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const g=e.get(m),y=g.envMap,_=g.envMapRotation;y&&(p.envMap.value=y,$i.copy(_),$i.x*=-1,$i.y*=-1,$i.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),p.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler($i)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function r(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,g,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*g,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,g){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=g.texture,p.transmissionSamplerSize.value.set(g.width,g.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const g=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(g.matrixWorld),p.nearDistance.value=g.shadow.camera.near,p.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gx(s,e,t,n){let i={},o={},a=[];const r=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,y){const _=y.program;n.uniformBlockBinding(g,_)}function c(g,y){let _=i[g.id];_===void 0&&(x(g),_=h(g),i[g.id]=_,g.addEventListener("dispose",p));const R=y.program;n.updateUBOMapping(g,R);const A=e.render.frame;o[g.id]!==A&&(u(g),o[g.id]=A)}function h(g){const y=d();g.__bindingPointIndex=y;const _=s.createBuffer(),R=g.__size,A=g.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,R,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function d(){for(let g=0;g<r;g++)if(a.indexOf(g)===-1)return a.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(g){const y=i[g.id],_=g.uniforms,R=g.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let A=0,C=_.length;A<C;A++){const I=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,S=I.length;M<S;M++){const L=I[M];if(f(L,A,M,R)===!0){const k=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let X=0;X<B.length;X++){const q=B[X],ie=v(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,k+W,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,W),W+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(g,y,_,R){const A=g.value,C=y+"_"+_;if(R[C]===void 0)return typeof A=="number"||typeof A=="boolean"?R[C]=A:R[C]=A.clone(),!0;{const I=R[C];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return R[C]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function x(g){const y=g.uniforms;let _=0;const R=16;for(let C=0,I=y.length;C<I;C++){const M=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,L=M.length;S<L;S++){const k=M[S],B=Array.isArray(k.value)?k.value:[k.value];for(let W=0,X=B.length;W<X;W++){const q=B[W],ie=v(q),$=_%R,ue=$%ie.boundary,xe=$+ue;_+=ue,xe!==0&&R-xe<ie.storage&&(_+=R-xe),k.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=ie.storage}}}const A=_%R;return A>0&&(_+=R-A),g.__size=_,g.__cache={},this}function v(g){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=48,y.storage=48):g.isMatrix4?(y.boundary=64,y.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),y}function p(g){const y=g.target;y.removeEventListener("dispose",p);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete o[y.id]}function m(){for(const g in i)s.deleteBuffer(i[g]);a=[],i={},o={}}return{bind:l,update:c,dispose:m}}class xx{constructor(e={}){const{canvas:t=af(),context:n=null,depth:i=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const x=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const g=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=Oi,this.toneMappingExposure=1;const _=this;let R=!1,A=0,C=0,I=null,M=-1,S=null;const L=new Et,k=new Et;let B=null;const W=new Ie(0);let X=0,q=t.width,ie=t.height,$=1,ue=null,xe=null;const Ae=new Et(0,0,q,ie),qe=new Et(0,0,q,ie);let lt=!1;const Z=new ql;let he=!1,ve=!1;const z=new yt,le=new yt,Le=new E,ze=new Et,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Y=!1;function de(){return I===null?$:1}let O=n;function De(T,F){return t.getContext(T,F)}try{const T={alpha:!0,depth:i,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nl}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){const F="webgl2";if(O=De(F,T),O===null)throw De(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ae,Te,me,Ke,Re,P,b,U,J,se,j,Fe,ye,Pe,at,re,Oe,Ge,Xe,Ne,rt,nt,_t,D;function _e(){ae=new Mm(O),ae.init(),nt=new rx(O,ae),Te=new gm(O,ae,e,nt),me=new sx(O,ae),Te.reverseDepthBuffer&&u&&me.buffers.depth.setReversed(!0),Ke=new Em(O),Re=new Vg,P=new ax(O,ae,me,Re,Te,nt,Ke),b=new vm(_),U=new Sm(_),J=new Of(O),_t=new pm(O,J),se=new bm(O,J,Ke,_t),j=new Tm(O,se,J,Ke),Xe=new Cm(O,Te,P),re=new xm(Re),Fe=new Gg(_,b,U,ae,Te,_t,re),ye=new mx(_,Re),Pe=new qg,at=new Zg(ae),Ge=new fm(_,b,U,me,j,f,l),Oe=new nx(_,j,Te),D=new gx(O,Ke,Te,me),Ne=new mm(O,ae,Ke),rt=new wm(O,ae,Ke),Ke.programs=Fe.programs,_.capabilities=Te,_.extensions=ae,_.properties=Re,_.renderLists=Pe,_.shadowMap=Oe,_.state=me,_.info=Ke}_e();const K=new fx(_,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=ae.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ae.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(T){T!==void 0&&($=T,this.setSize(q,ie,!1))},this.getSize=function(T){return T.set(q,ie)},this.setSize=function(T,F,V=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=T,ie=F,t.width=Math.floor(T*$),t.height=Math.floor(F*$),V===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(q*$,ie*$).floor()},this.setDrawingBufferSize=function(T,F,V){q=T,ie=F,$=V,t.width=Math.floor(T*V),t.height=Math.floor(F*V),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(Ae)},this.setViewport=function(T,F,V,G){T.isVector4?Ae.set(T.x,T.y,T.z,T.w):Ae.set(T,F,V,G),me.viewport(L.copy(Ae).multiplyScalar($).round())},this.getScissor=function(T){return T.copy(qe)},this.setScissor=function(T,F,V,G){T.isVector4?qe.set(T.x,T.y,T.z,T.w):qe.set(T,F,V,G),me.scissor(k.copy(qe).multiplyScalar($).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(T){me.setScissorTest(lt=T)},this.setOpaqueSort=function(T){ue=T},this.setTransparentSort=function(T){xe=T},this.getClearColor=function(T){return T.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor.apply(Ge,arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha.apply(Ge,arguments)},this.clear=function(T=!0,F=!0,V=!0){let G=0;if(T){let N=!1;if(I!==null){const fe=I.texture.format;N=fe===Gl||fe===zl||fe===kl}if(N){const fe=I.texture.type,we=fe===gi||fe===is||fe===wo||fe===Gs||fe===Hl||fe===Bl,He=Ge.getClearColor(),Ue=Ge.getClearAlpha(),Je=He.r,tt=He.g,Be=He.b;we?(x[0]=Je,x[1]=tt,x[2]=Be,x[3]=Ue,O.clearBufferuiv(O.COLOR,0,x)):(v[0]=Je,v[1]=tt,v[2]=Be,v[3]=Ue,O.clearBufferiv(O.COLOR,0,v))}else G|=O.COLOR_BUFFER_BIT}F&&(G|=O.DEPTH_BUFFER_BIT),V&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Pe.dispose(),at.dispose(),Re.dispose(),b.dispose(),U.dispose(),j.dispose(),_t.dispose(),D.dispose(),Fe.dispose(),K.dispose(),K.removeEventListener("sessionstart",to),K.removeEventListener("sessionend",no),$n.stop()};function ne(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=Ke.autoReset,F=Oe.enabled,V=Oe.autoUpdate,G=Oe.needsUpdate,N=Oe.type;_e(),Ke.autoReset=T,Oe.enabled=F,Oe.autoUpdate=V,Oe.needsUpdate=G,Oe.type=N}function be(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function et(T){const F=T.target;F.removeEventListener("dispose",et),Tt(F)}function Tt(T){Gt(T),Re.remove(T)}function Gt(T){const F=Re.get(T).programs;F!==void 0&&(F.forEach(function(V){Fe.releaseProgram(V)}),T.isShaderMaterial&&Fe.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,V,G,N,fe){F===null&&(F=ke);const we=N.isMesh&&N.matrixWorld.determinant()<0,He=Ha(T,F,V,G,N);me.setMaterial(G,we);let Ue=V.index,Je=1;if(G.wireframe===!0){if(Ue=se.getWireframeAttribute(V),Ue===void 0)return;Je=2}const tt=V.drawRange,Be=V.attributes.position;let je=tt.start*Je,xt=(tt.start+tt.count)*Je;fe!==null&&(je=Math.max(je,fe.start*Je),xt=Math.min(xt,(fe.start+fe.count)*Je)),Ue!==null?(je=Math.max(je,0),xt=Math.min(xt,Ue.count)):Be!=null&&(je=Math.max(je,0),xt=Math.min(xt,Be.count));const bt=xt-je;if(bt<0||bt===1/0)return;_t.setup(N,G,He,V,Ue);let jt,ut=Ne;if(Ue!==null&&(jt=J.get(Ue),ut=rt,ut.setIndex(jt)),N.isMesh)G.wireframe===!0?(me.setLineWidth(G.wireframeLinewidth*de()),ut.setMode(O.LINES)):ut.setMode(O.TRIANGLES);else if(N.isLine){let Ve=G.linewidth;Ve===void 0&&(Ve=1),me.setLineWidth(Ve*de()),N.isLineSegments?ut.setMode(O.LINES):N.isLineLoop?ut.setMode(O.LINE_LOOP):ut.setMode(O.LINE_STRIP)}else N.isPoints?ut.setMode(O.POINTS):N.isSprite&&ut.setMode(O.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ut.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))ut.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ve=N._multiDrawStarts,wn=N._multiDrawCounts,mt=N._multiDrawCount,cn=Ue?J.get(Ue).bytesPerElement:1,ii=Re.get(G).currentProgram.getUniforms();for(let Ot=0;Ot<mt;Ot++)ii.setValue(O,"_gl_DrawID",Ot),ut.render(Ve[Ot]/cn,wn[Ot])}else if(N.isInstancedMesh)ut.renderInstances(je,bt,N.count);else if(V.isInstancedBufferGeometry){const Ve=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,wn=Math.min(V.instanceCount,Ve);ut.renderInstances(je,bt,wn)}else ut.render(je,bt)};function Ze(T,F,V){T.transparent===!0&&T.side===At&&T.forceSinglePass===!1?(T.side=on,T.needsUpdate=!0,Kn(T,F,V),T.side=Ni,T.needsUpdate=!0,Kn(T,F,V),T.side=At):Kn(T,F,V)}this.compile=function(T,F,V=null){V===null&&(V=T),m=at.get(V),m.init(F),y.push(m),V.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),T!==V&&T.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();const G=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const fe=N.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){const He=fe[we];Ze(He,V,N),G.add(He)}else Ze(fe,V,N),G.add(fe)}),y.pop(),m=null,G},this.compileAsync=function(T,F,V=null){const G=this.compile(T,F,V);return new Promise(N=>{function fe(){if(G.forEach(function(we){Re.get(we).currentProgram.isReady()&&G.delete(we)}),G.size===0){N(T);return}setTimeout(fe,10)}ae.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let ln=null;function bn(T){ln&&ln(T)}function to(){$n.stop()}function no(){$n.start()}const $n=new kd;$n.setAnimationLoop(bn),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(T){ln=T,K.setAnimationLoop(T),T===null?$n.stop():$n.start()},K.addEventListener("sessionstart",to),K.addEventListener("sessionend",no),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,F,I),m=at.get(T,y.length),m.init(F),y.push(m),le.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(le),ve=this.localClippingEnabled,he=re.init(this.clippingPlanes,ve),p=Pe.get(T,g.length),p.init(),g.push(p),K.enabled===!0&&K.isPresenting===!0){const fe=_.xr.getDepthSensingMesh();fe!==null&&vi(fe,F,-1/0,_.sortObjects)}vi(T,F,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ue,xe),Y=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Y&&Ge.addToRenderList(p,T),this.info.render.frame++,he===!0&&re.beginShadows();const V=m.state.shadowsArray;Oe.render(V,T,F),he===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=p.opaque,N=p.transmissive;if(m.setupLights(),F.isArrayCamera){const fe=F.cameras;if(N.length>0)for(let we=0,He=fe.length;we<He;we++){const Ue=fe[we];ei(G,N,T,Ue)}Y&&Ge.render(T);for(let we=0,He=fe.length;we<He;we++){const Ue=fe[we];Ui(p,T,Ue,Ue.viewport)}}else N.length>0&&ei(G,N,T,F),Y&&Ge.render(T),Ui(p,T,F);I!==null&&(P.updateMultisampleRenderTarget(I),P.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(_,T,F),_t.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(m=y[y.length-1],he===!0&&re.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?p=g[g.length-1]:p=null};function vi(T,F,V,G){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){G&&ze.setFromMatrixPosition(T.matrixWorld).applyMatrix4(le);const we=j.update(T),He=T.material;He.visible&&p.push(T,we,He,V,ze.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){const we=j.update(T),He=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ze.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ze.copy(we.boundingSphere.center)),ze.applyMatrix4(T.matrixWorld).applyMatrix4(le)),Array.isArray(He)){const Ue=we.groups;for(let Je=0,tt=Ue.length;Je<tt;Je++){const Be=Ue[Je],je=He[Be.materialIndex];je&&je.visible&&p.push(T,we,je,V,ze.z,Be)}}else He.visible&&p.push(T,we,He,V,ze.z,null)}}const fe=T.children;for(let we=0,He=fe.length;we<He;we++)vi(fe[we],F,V,G)}function Ui(T,F,V,G){const N=T.opaque,fe=T.transmissive,we=T.transparent;m.setupLightsView(V),he===!0&&re.setGlobalState(_.clippingPlanes,V),G&&me.viewport(L.copy(G)),N.length>0&&ls(N,F,V),fe.length>0&&ls(fe,F,V),we.length>0&&ls(we,F,V),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function ei(T,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new Wn(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?pi:gi,minFilter:es,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));const fe=m.state.transmissionRenderTarget[G.id],we=G.viewport||L;fe.setSize(we.z,we.w);const He=_.getRenderTarget();_.setRenderTarget(fe),_.getClearColor(W),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),Y&&Ge.render(V);const Ue=_.toneMapping;_.toneMapping=Oi;const Je=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),he===!0&&re.setGlobalState(_.clippingPlanes,G),ls(T,V,G),P.updateMultisampleRenderTarget(fe),P.updateRenderTargetMipmap(fe),ae.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Be=0,je=F.length;Be<je;Be++){const xt=F[Be],bt=xt.object,jt=xt.geometry,ut=xt.material,Ve=xt.group;if(ut.side===At&&bt.layers.test(G.layers)){const wn=ut.side;ut.side=on,ut.needsUpdate=!0,ti(bt,V,G,jt,ut,Ve),ut.side=wn,ut.needsUpdate=!0,tt=!0}}tt===!0&&(P.updateMultisampleRenderTarget(fe),P.updateRenderTargetMipmap(fe))}_.setRenderTarget(He),_.setClearColor(W,X),Je!==void 0&&(G.viewport=Je),_.toneMapping=Ue}function ls(T,F,V){const G=F.isScene===!0?F.overrideMaterial:null;for(let N=0,fe=T.length;N<fe;N++){const we=T[N],He=we.object,Ue=we.geometry,Je=G===null?we.material:G,tt=we.group;He.layers.test(V.layers)&&ti(He,F,V,Ue,Je,tt)}}function ti(T,F,V,G,N,fe){T.onBeforeRender(_,F,V,G,N,fe),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(_,F,V,G,T,fe),N.transparent===!0&&N.side===At&&N.forceSinglePass===!1?(N.side=on,N.needsUpdate=!0,_.renderBufferDirect(V,F,G,N,T,fe),N.side=Ni,N.needsUpdate=!0,_.renderBufferDirect(V,F,G,N,T,fe),N.side=At):_.renderBufferDirect(V,F,G,N,T,fe),T.onAfterRender(_,F,V,G,N,fe)}function Kn(T,F,V){F.isScene!==!0&&(F=ke);const G=Re.get(T),N=m.state.lights,fe=m.state.shadowsArray,we=N.state.version,He=Fe.getParameters(T,N.state,fe,F,V),Ue=Fe.getProgramCacheKey(He);let Je=G.programs;G.environment=T.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(T.isMeshStandardMaterial?U:b).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Je===void 0&&(T.addEventListener("dispose",et),Je=new Map,G.programs=Je);let tt=Je.get(Ue);if(tt!==void 0){if(G.currentProgram===tt&&G.lightsStateVersion===we)return Do(T,He),tt}else He.uniforms=Fe.getUniforms(T),T.onBeforeCompile(He,_),tt=Fe.acquireProgram(He,Ue),Je.set(Ue,tt),G.uniforms=He.uniforms;const Be=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Be.clippingPlanes=re.uniform),Do(T,He),G.needsLights=Bt(T),G.lightsStateVersion=we,G.needsLights&&(Be.ambientLightColor.value=N.state.ambient,Be.lightProbe.value=N.state.probe,Be.directionalLights.value=N.state.directional,Be.directionalLightShadows.value=N.state.directionalShadow,Be.spotLights.value=N.state.spot,Be.spotLightShadows.value=N.state.spotShadow,Be.rectAreaLights.value=N.state.rectArea,Be.ltc_1.value=N.state.rectAreaLTC1,Be.ltc_2.value=N.state.rectAreaLTC2,Be.pointLights.value=N.state.point,Be.pointLightShadows.value=N.state.pointShadow,Be.hemisphereLights.value=N.state.hemi,Be.directionalShadowMap.value=N.state.directionalShadowMap,Be.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Be.spotShadowMap.value=N.state.spotShadowMap,Be.spotLightMatrix.value=N.state.spotLightMatrix,Be.spotLightMap.value=N.state.spotLightMap,Be.pointShadowMap.value=N.state.pointShadowMap,Be.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=tt,G.uniformsList=null,tt}function cs(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=_a.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Do(T,F){const V=Re.get(T);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Ha(T,F,V,G,N){F.isScene!==!0&&(F=ke),P.resetTextureUnits();const fe=F.fog,we=G.isMeshStandardMaterial?F.environment:null,He=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:$s,Ue=(G.isMeshStandardMaterial?U:b).get(G.envMap||we),Je=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,tt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Be=!!V.morphAttributes.position,je=!!V.morphAttributes.normal,xt=!!V.morphAttributes.color;let bt=Oi;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=_.toneMapping);const jt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=jt!==void 0?jt.length:0,Ve=Re.get(G),wn=m.state.lights;if(he===!0&&(ve===!0||T!==S)){const hn=T===S&&G.id===M;re.setState(G,T,hn)}let mt=!1;G.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==wn.state.version||Ve.outputColorSpace!==He||N.isBatchedMesh&&Ve.batching===!1||!N.isBatchedMesh&&Ve.batching===!0||N.isBatchedMesh&&Ve.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ve.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ve.instancing===!1||!N.isInstancedMesh&&Ve.instancing===!0||N.isSkinnedMesh&&Ve.skinning===!1||!N.isSkinnedMesh&&Ve.skinning===!0||N.isInstancedMesh&&Ve.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ve.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ve.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ve.instancingMorph===!1&&N.morphTexture!==null||Ve.envMap!==Ue||G.fog===!0&&Ve.fog!==fe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==re.numPlanes||Ve.numIntersection!==re.numIntersection)||Ve.vertexAlphas!==Je||Ve.vertexTangents!==tt||Ve.morphTargets!==Be||Ve.morphNormals!==je||Ve.morphColors!==xt||Ve.toneMapping!==bt||Ve.morphTargetsCount!==ut)&&(mt=!0):(mt=!0,Ve.__version=G.version);let cn=Ve.currentProgram;mt===!0&&(cn=Kn(G,F,N));let ii=!1,Ot=!1,yi=!1;const wt=cn.getUniforms(),En=Ve.uniforms;if(me.useProgram(cn.program)&&(ii=!0,Ot=!0,yi=!0),G.id!==M&&(M=G.id,Ot=!0),ii||S!==T){me.buffers.depth.getReversed()?(z.copy(T.projectionMatrix),lf(z),cf(z),wt.setValue(O,"projectionMatrix",z)):wt.setValue(O,"projectionMatrix",T.projectionMatrix),wt.setValue(O,"viewMatrix",T.matrixWorldInverse);const Cn=wt.map.cameraPosition;Cn!==void 0&&Cn.setValue(O,Le.setFromMatrixPosition(T.matrixWorld)),Te.logarithmicDepthBuffer&&wt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&wt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Ot=!0,yi=!0)}if(N.isSkinnedMesh){wt.setOptional(O,N,"bindMatrix"),wt.setOptional(O,N,"bindMatrixInverse");const hn=N.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),wt.setValue(O,"boneTexture",hn.boneTexture,P))}N.isBatchedMesh&&(wt.setOptional(O,N,"batchingTexture"),wt.setValue(O,"batchingTexture",N._matricesTexture,P),wt.setOptional(O,N,"batchingIdTexture"),wt.setValue(O,"batchingIdTexture",N._indirectTexture,P),wt.setOptional(O,N,"batchingColorTexture"),N._colorsTexture!==null&&wt.setValue(O,"batchingColorTexture",N._colorsTexture,P));const _i=V.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&Xe.update(N,V,cn),(Ot||Ve.receiveShadow!==N.receiveShadow)&&(Ve.receiveShadow=N.receiveShadow,wt.setValue(O,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(En.envMap.value=Ue,En.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(En.envMapIntensity.value=F.environmentIntensity),Ot&&(wt.setValue(O,"toneMappingExposure",_.toneMappingExposure),Ve.needsLights&&ni(En,yi),fe&&G.fog===!0&&ye.refreshFogUniforms(En,fe),ye.refreshMaterialUniforms(En,G,$,ie,m.state.transmissionRenderTarget[T.id]),_a.upload(O,cs(Ve),En,P)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(_a.upload(O,cs(Ve),En,P),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&wt.setValue(O,"center",N.center),wt.setValue(O,"modelViewMatrix",N.modelViewMatrix),wt.setValue(O,"normalMatrix",N.normalMatrix),wt.setValue(O,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const hn=G.uniformsGroups;for(let Cn=0,Tn=hn.length;Cn<Tn;Cn++){const io=hn[Cn];D.update(io,cn),D.bind(io,cn)}}return cn}function ni(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Bt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,F,V){Re.get(T.texture).__webglTexture=F,Re.get(T.depthTexture).__webglTexture=V;const G=Re.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const V=Re.get(T);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,V=0){I=T,A=F,C=V;let G=!0,N=null,fe=!1,we=!1;if(T){const Ue=Re.get(T);if(Ue.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(O.FRAMEBUFFER,null),G=!1;else if(Ue.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Ue.__hasExternalTextures)P.rebindTextures(T,Re.get(T.texture).__webglTexture,Re.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Be=T.depthTexture;if(Ue.__boundDepthTexture!==Be){if(Be!==null&&Re.has(Be)&&(T.width!==Be.image.width||T.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Je=T.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(we=!0);const tt=Re.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(tt[F])?N=tt[F][V]:N=tt[F],fe=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?N=Re.get(T).__webglMultisampledFramebuffer:Array.isArray(tt)?N=tt[V]:N=tt,L.copy(T.viewport),k.copy(T.scissor),B=T.scissorTest}else L.copy(Ae).multiplyScalar($).floor(),k.copy(qe).multiplyScalar($).floor(),B=lt;if(me.bindFramebuffer(O.FRAMEBUFFER,N)&&G&&me.drawBuffers(T,N),me.viewport(L),me.scissor(k),me.setScissorTest(B),fe){const Ue=Re.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ue.__webglTexture,V)}else if(we){const Ue=Re.get(T.texture),Je=F||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.__webglTexture,V||0,Je)}M=-1},this.readRenderTargetPixels=function(T,F,V,G,N,fe,we){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Re.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(He=He[we]),He){me.bindFramebuffer(O.FRAMEBUFFER,He);try{const Ue=T.texture,Je=Ue.format,tt=Ue.type;if(!Te.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-G&&V>=0&&V<=T.height-N&&O.readPixels(F,V,G,N,nt.convert(Je),nt.convert(tt),fe)}finally{const Ue=I!==null?Re.get(I).__webglFramebuffer:null;me.bindFramebuffer(O.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(T,F,V,G,N,fe,we){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Re.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(He=He[we]),He){const Ue=T.texture,Je=Ue.format,tt=Ue.type;if(!Te.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-G&&V>=0&&V<=T.height-N){me.bindFramebuffer(O.FRAMEBUFFER,He);const Be=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.bufferData(O.PIXEL_PACK_BUFFER,fe.byteLength,O.STREAM_READ),O.readPixels(F,V,G,N,nt.convert(Je),nt.convert(tt),0);const je=I!==null?Re.get(I).__webglFramebuffer:null;me.bindFramebuffer(O.FRAMEBUFFER,je);const xt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await rf(O,xt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,fe),O.deleteBuffer(Be),O.deleteSync(xt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,V=0){T.isTexture!==!0&&(yo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const G=Math.pow(2,-V),N=Math.floor(T.image.width*G),fe=Math.floor(T.image.height*G),we=F!==null?F.x:0,He=F!==null?F.y:0;P.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,we,He,N,fe),me.unbindTexture()},this.copyTextureToTexture=function(T,F,V=null,G=null,N=0){T.isTexture!==!0&&(yo("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],F=arguments[2],N=arguments[3]||0,V=null);let fe,we,He,Ue,Je,tt,Be,je,xt;const bt=T.isCompressedTexture?T.mipmaps[N]:T.image;V!==null?(fe=V.max.x-V.min.x,we=V.max.y-V.min.y,He=V.isBox3?V.max.z-V.min.z:1,Ue=V.min.x,Je=V.min.y,tt=V.isBox3?V.min.z:0):(fe=bt.width,we=bt.height,He=bt.depth||1,Ue=0,Je=0,tt=0),G!==null?(Be=G.x,je=G.y,xt=G.z):(Be=0,je=0,xt=0);const jt=nt.convert(F.format),ut=nt.convert(F.type);let Ve;F.isData3DTexture?(P.setTexture3D(F,0),Ve=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Ve=O.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Ve=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);const wn=O.getParameter(O.UNPACK_ROW_LENGTH),mt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),cn=O.getParameter(O.UNPACK_SKIP_PIXELS),ii=O.getParameter(O.UNPACK_SKIP_ROWS),Ot=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,bt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ue),O.pixelStorei(O.UNPACK_SKIP_ROWS,Je),O.pixelStorei(O.UNPACK_SKIP_IMAGES,tt);const yi=T.isDataArrayTexture||T.isData3DTexture,wt=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const En=Re.get(T),_i=Re.get(F),hn=Re.get(En.__renderTarget),Cn=Re.get(_i.__renderTarget);me.bindFramebuffer(O.READ_FRAMEBUFFER,hn.__webglFramebuffer),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let Tn=0;Tn<He;Tn++)yi&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Re.get(T).__webglTexture,N,tt+Tn),T.isDepthTexture?(wt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Re.get(F).__webglTexture,N,xt+Tn),O.blitFramebuffer(Ue,Je,fe,we,Be,je,fe,we,O.DEPTH_BUFFER_BIT,O.NEAREST)):wt?O.copyTexSubImage3D(Ve,N,Be,je,xt+Tn,Ue,Je,fe,we):O.copyTexSubImage2D(Ve,N,Be,je,xt+Tn,Ue,Je,fe,we);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else wt?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ve,N,Be,je,xt,fe,we,He,jt,ut,bt.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Ve,N,Be,je,xt,fe,we,He,jt,bt.data):O.texSubImage3D(Ve,N,Be,je,xt,fe,we,He,jt,ut,bt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,N,Be,je,fe,we,jt,ut,bt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,N,Be,je,bt.width,bt.height,jt,bt.data):O.texSubImage2D(O.TEXTURE_2D,N,Be,je,fe,we,jt,ut,bt);O.pixelStorei(O.UNPACK_ROW_LENGTH,wn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,mt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,cn),O.pixelStorei(O.UNPACK_SKIP_ROWS,ii),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ot),N===0&&F.generateMipmaps&&O.generateMipmap(Ve),me.unbindTexture()},this.copyTextureToTexture3D=function(T,F,V=null,G=null,N=0){return T.isTexture!==!0&&(yo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,T=arguments[2],F=arguments[3],N=arguments[4]||0),yo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,V,G,N)},this.initRenderTarget=function(T){Re.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){A=0,C=0,I=null,me.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}class Xl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new Xl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $d extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class vx extends an{constructor(e=null,t=1,n=1,i,o,a,r,l,c=Sn,h=Sn,d,u){super(null,a,r,l,c,h,i,o,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lh extends nn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ws=new yt,Nh=new yt,aa=[],Dh=new as,yx=new yt,uo=new w,fo=new rs;class Kd extends w{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,yx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new as),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),Dh.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(Dh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),fo.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,a=e*o+1;for(let r=0;r<n.length;r++)n[r]=i[a+r]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),e.ray.intersectsSphere(fo)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,ws),Nh.multiplyMatrices(n,ws),uo.matrixWorld=Nh,uo.raycast(e,aa);for(let a=0,r=aa.length;a<r;a++){const l=aa[a];l.instanceId=o,l.object=this,t.push(l)}aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Lh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vx(new Float32Array(i*this.count),i,this.count,Ul,Zn));const o=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=i*e;o[l]=r,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class _x extends Ys{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fh=new yt,wl=new Vl,ra=new rs,la=new E;class Sx extends kt{constructor(e=new zt,t=new _x){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,o=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(i),ra.radius+=o,e.ray.intersectsSphere(ra)===!1)return;Fh.copy(i).invert(),wl.copy(e.ray).applyMatrix4(Fh);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=u,v=f;x<v;x++){const p=c.getX(x);la.fromBufferAttribute(d,p),Hh(la,p,l,i,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let x=u,v=f;x<v;x++)la.fromBufferAttribute(d,x),Hh(la,x,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const r=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function Hh(s,e,t,n,i,o,a){const r=wl.distanceSqToPoint(s);if(r<t){const l=new E;wl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Rt extends an{constructor(e,t,n,i,o,a,r,l,c){super(e,t,n,i,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),o=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),o+=n.distanceTo(i),t.push(o),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const o=n.length;let a;t?a=t:a=e*n[o-1];let r=0,l=o-1,c;for(;r<=l;)if(i=Math.floor(r+(l-r)/2),c=n[i]-a,c<0)r=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(o-1);const h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(o-1)}getTangent(e,t){let i=e-1e-4,o=e+1e-4;i<0&&(i=0),o>1&&(o=1);const a=this.getPoint(i),r=this.getPoint(o),l=t||(a.isVector2?new H:new E);return l.copy(r).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new E,i=[],o=[],a=[],r=new E,l=new yt;for(let f=0;f<=e;f++){const x=f/e;i[f]=this.getTangentAt(x,new E)}o[0]=new E,a[0]=new E;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),r.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],r),a[0].crossVectors(i[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),a[f]=a[f-1].clone(),r.crossVectors(i[f-1],i[f]),r.length()>Number.EPSILON){r.normalize();const x=Math.acos(Jt(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(r,x))}a[f].crossVectors(i[f],o[f])}if(t===!0){let f=Math.acos(Jt(o[0].dot(o[e]),-1,1));f/=e,i[0].dot(r.crossVectors(o[0],o[e]))>0&&(f=-f);for(let x=1;x<=e;x++)o[x].applyMatrix4(l.makeRotationAxis(i[x],f*x)),a[x].crossVectors(i[x],o[x])}return{tangents:i,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Yl extends Qn{constructor(e=0,t=0,n=1,i=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(e,t=new H){const n=t,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(a?o=0:o=i),this.aClockwise===!0&&!a&&(o===i?o=-i:o=o-i);const r=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Mx extends Yl{constructor(e,t,n,i,o,a){super(e,t,n,n,i,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Jl(){let s=0,e=0,t=0,n=0;function i(o,a,r,l){s=o,e=r,t=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){i(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,h,d){let u=(a-o)/c-(r-o)/(c+h)+(r-a)/h,f=(r-a)/h-(l-a)/(h+d)+(l-r)/d;u*=h,f*=h,i(a,r,u,f)},calc:function(o){const a=o*o,r=a*o;return s+e*o+t*a+n*r}}}const ca=new E,gr=new Jl,xr=new Jl,vr=new Jl;class Zs extends Qn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new E){const n=t,i=this.points,o=i.length,a=(o-(this.closed?0:1))*e;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,h;this.closed||r>0?c=i[(r-1)%o]:(ca.subVectors(i[0],i[1]).add(i[0]),c=ca);const d=i[r%o],u=i[(r+1)%o];if(this.closed||r+2<o?h=i[(r+2)%o]:(ca.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=ca),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),x<1e-4&&(x=v),p<1e-4&&(p=v),gr.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,x,v,p),xr.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,x,v,p),vr.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,x,v,p)}else this.curveType==="catmullrom"&&(gr.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),xr.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),vr.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(gr.calc(l),xr.calc(l),vr.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Bh(s,e,t,n,i){const o=(n-e)*.5,a=(i-t)*.5,r=s*s,l=s*r;return(2*t-2*n+o+a)*l+(-3*t+3*n-2*o-a)*r+o*s+t}function bx(s,e){const t=1-s;return t*t*e}function wx(s,e){return 2*(1-s)*s*e}function Ex(s,e){return s*s*e}function So(s,e,t,n){return bx(s,e)+wx(s,t)+Ex(s,n)}function Cx(s,e){const t=1-s;return t*t*t*e}function Tx(s,e){const t=1-s;return 3*t*t*s*e}function Ax(s,e){return 3*(1-s)*s*s*e}function Rx(s,e){return s*s*s*e}function Mo(s,e,t,n,i){return Cx(s,e)+Tx(s,t)+Ax(s,n)+Rx(s,i)}class Xd extends Qn{constructor(e=new H,t=new H,n=new H,i=new H){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new H){const n=t,i=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(Mo(e,i.x,o.x,a.x,r.x),Mo(e,i.y,o.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Px extends Qn{constructor(e=new E,t=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new E){const n=t,i=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(Mo(e,i.x,o.x,a.x,r.x),Mo(e,i.y,o.y,a.y,r.y),Mo(e,i.z,o.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yd extends Qn{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ix extends Qn{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jd extends Qn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,i=this.v0,o=this.v1,a=this.v2;return n.set(So(e,i.x,o.x,a.x),So(e,i.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zl extends Qn{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){const n=t,i=this.v0,o=this.v1,a=this.v2;return n.set(So(e,i.x,o.x,a.x),So(e,i.y,o.y,a.y),So(e,i.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zd extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new H){const n=t,i=this.points,o=(i.length-1)*e,a=Math.floor(o),r=o-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Bh(r,l.x,c.x,h.x,d.x),Bh(r,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new H().fromArray(i))}return this}}var wa=Object.freeze({__proto__:null,ArcCurve:Mx,CatmullRomCurve3:Zs,CubicBezierCurve:Xd,CubicBezierCurve3:Px,EllipseCurve:Yl,LineCurve:Yd,LineCurve3:Ix,QuadraticBezierCurve:Jd,QuadraticBezierCurve3:Zl,SplineCurve:Zd});class Ox extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const a=i[o]-n,r=this.curves[o],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const a=o[i],r=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(r);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new wa[i.type]().fromJSON(i))}return this}}class El extends Ox{constructor(e){super(),this.type="Path",this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Yd(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const o=new Jd(this.currentPoint.clone(),new H(e,t),new H(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,o,a){const r=new Xd(this.currentPoint.clone(),new H(e,t),new H(n,i),new H(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Zd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,o,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+r,t+l,n,i,o,a),this}absarc(e,t,n,i,o,a){return this.absellipse(e,t,n,n,i,o,a),this}ellipse(e,t,n,i,o,a,r,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,o,a,r,l),this}absellipse(e,t,n,i,o,a,r,l){const c=new Yl(e,t,n,i,o,a,r,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class tn extends zt{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Jt(i,0,Math.PI*2);const o=[],a=[],r=[],l=[],c=[],h=1/t,d=new E,u=new H,f=new E,x=new E,v=new E;let p=0,m=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:p=e[g+1].x-e[g].x,m=e[g+1].y-e[g].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[g+1].x-e[g].x,m=e[g+1].y-e[g].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(x)}for(let g=0;g<=t;g++){const y=n+g*h*i,_=Math.sin(y),R=Math.cos(y);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*_,d.y=e[A].y,d.z=e[A].x*R,a.push(d.x,d.y,d.z),u.x=g/t,u.y=A/(e.length-1),r.push(u.x,u.y);const C=l[3*A+0]*_,I=l[3*A+1],M=l[3*A+0]*R;c.push(C,I,M)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){const _=y+g*e.length,R=_,A=_+e.length,C=_+e.length+1,I=_+1;o.push(R,A,I),o.push(C,I,A)}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("uv",new dt(r,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.points,e.segments,e.phiStart,e.phiLength)}}class Ds extends tn{constructor(e=1,t=1,n=4,i=8){const o=new El;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Ds(e.radius,e.length,e.capSegments,e.radialSegments)}}class ss extends zt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const o=[],a=[],r=[],l=[],c=new E,h=new H;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(r,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Q extends zt{constructor(e=1,t=1,n=1,i=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],d=[],u=[],f=[];let x=0;const v=[],p=n/2;let m=0;g(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(f,2));function g(){const _=new E,R=new E;let A=0;const C=(t-e)/n;for(let I=0;I<=o;I++){const M=[],S=I/o,L=S*(t-e)+e;for(let k=0;k<=i;k++){const B=k/i,W=B*l+r,X=Math.sin(W),q=Math.cos(W);R.x=L*X,R.y=-S*n+p,R.z=L*q,d.push(R.x,R.y,R.z),_.set(X,C,q).normalize(),u.push(_.x,_.y,_.z),f.push(B,1-S),M.push(x++)}v.push(M)}for(let I=0;I<i;I++)for(let M=0;M<o;M++){const S=v[M][I],L=v[M+1][I],k=v[M+1][I+1],B=v[M][I+1];(e>0||M!==0)&&(h.push(S,L,B),A+=3),(t>0||M!==o-1)&&(h.push(L,k,B),A+=3)}c.addGroup(m,A,0),m+=A}function y(_){const R=x,A=new H,C=new E;let I=0;const M=_===!0?e:t,S=_===!0?1:-1;for(let k=1;k<=i;k++)d.push(0,p*S,0),u.push(0,S,0),f.push(.5,.5),x++;const L=x;for(let k=0;k<=i;k++){const W=k/i*l+r,X=Math.cos(W),q=Math.sin(W);C.x=M*q,C.y=p*S,C.z=M*X,d.push(C.x,C.y,C.z),u.push(0,S,0),A.x=X*.5+.5,A.y=q*.5*S+.5,f.push(A.x,A.y),x++}for(let k=0;k<i;k++){const B=R+k,W=L+k;_===!0?h.push(W,W+1,B):h.push(W+1,W,B),I+=3}c.addGroup(m,I,_===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Q(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class di extends Q{constructor(e=1,t=1,n=32,i=1,o=!1,a=0,r=Math.PI*2){super(0,e,t,n,i,o,a,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(e){return new di(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Io extends zt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const o=[],a=[];r(i),c(n),h(),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(o.slice(),3)),this.setAttribute("uv",new dt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function r(g){const y=new E,_=new E,R=new E;for(let A=0;A<t.length;A+=3)f(t[A+0],y),f(t[A+1],_),f(t[A+2],R),l(y,_,R,g)}function l(g,y,_,R){const A=R+1,C=[];for(let I=0;I<=A;I++){C[I]=[];const M=g.clone().lerp(_,I/A),S=y.clone().lerp(_,I/A),L=A-I;for(let k=0;k<=L;k++)k===0&&I===A?C[I][k]=M:C[I][k]=M.clone().lerp(S,k/L)}for(let I=0;I<A;I++)for(let M=0;M<2*(A-I)-1;M++){const S=Math.floor(M/2);M%2===0?(u(C[I][S+1]),u(C[I+1][S]),u(C[I][S])):(u(C[I][S+1]),u(C[I+1][S+1]),u(C[I+1][S]))}}function c(g){const y=new E;for(let _=0;_<o.length;_+=3)y.x=o[_+0],y.y=o[_+1],y.z=o[_+2],y.normalize().multiplyScalar(g),o[_+0]=y.x,o[_+1]=y.y,o[_+2]=y.z}function h(){const g=new E;for(let y=0;y<o.length;y+=3){g.x=o[y+0],g.y=o[y+1],g.z=o[y+2];const _=p(g)/2/Math.PI+.5,R=m(g)/Math.PI+.5;a.push(_,1-R)}x(),d()}function d(){for(let g=0;g<a.length;g+=6){const y=a[g+0],_=a[g+2],R=a[g+4],A=Math.max(y,_,R),C=Math.min(y,_,R);A>.9&&C<.1&&(y<.2&&(a[g+0]+=1),_<.2&&(a[g+2]+=1),R<.2&&(a[g+4]+=1))}}function u(g){o.push(g.x,g.y,g.z)}function f(g,y){const _=g*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function x(){const g=new E,y=new E,_=new E,R=new E,A=new H,C=new H,I=new H;for(let M=0,S=0;M<o.length;M+=9,S+=6){g.set(o[M+0],o[M+1],o[M+2]),y.set(o[M+3],o[M+4],o[M+5]),_.set(o[M+6],o[M+7],o[M+8]),A.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),I.set(a[S+4],a[S+5]),R.copy(g).add(y).add(_).divideScalar(3);const L=p(R);v(A,S+0,g,L),v(C,S+2,y,L),v(I,S+4,_,L)}}function v(g,y,_,R){R<0&&g.x===1&&(a[y]=g.x-1),_.x===0&&_.z===0&&(a[y]=R/2/Math.PI+.5)}function p(g){return Math.atan2(g.z,-g.x)}function m(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.vertices,e.indices,e.radius,e.details)}}class jl extends Io{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new jl(e.radius,e.detail)}}class Oa extends El{constructor(e){super(e),this.uuid=Xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new El().fromJSON(i))}return this}}const Lx={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let o=jd(s,0,i,t,!0);const a=[];if(!o||o.next===o.prev)return a;let r,l,c,h,d,u,f;if(n&&(o=Bx(s,e,o,t)),s.length>80*t){r=c=s[0],l=h=s[1];for(let x=t;x<i;x+=t)d=s[x],u=s[x+1],d<r&&(r=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-r,h-l),f=f!==0?32767/f:0}return Co(o,a,t,r,l,f,0),a}};function jd(s,e,t,n,i){let o,a;if(i===Yx(s,e,t,n)>0)for(o=e;o<t;o+=n)a=Uh(o,s[o],s[o+1],a);else for(o=t-n;o>=e;o-=n)a=Uh(o,s[o],s[o+1],a);return a&&La(a,a.next)&&(Ao(a),a=a.next),a}function os(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(La(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Ao(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Co(s,e,t,n,i,o,a){if(!s)return;!a&&o&&Vx(s,n,i,o);let r=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,o?Dx(s,n,i,o):Nx(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Ao(s),s=c.next,r=c.next;continue}if(s=c,s===r){a?a===1?(s=Fx(os(s),e,t),Co(s,e,t,n,i,o,2)):a===2&&Hx(s,e,t,n,i,o):Co(os(s),e,t,n,i,o,1);break}}}function Nx(s){const e=s.prev,t=s,n=s.next;if(Nt(e,t,n)>=0)return!1;const i=e.x,o=t.x,a=n.x,r=e.y,l=t.y,c=n.y,h=i<o?i<a?i:a:o<a?o:a,d=r<l?r<c?r:c:l<c?l:c,u=i>o?i>a?i:a:o>a?o:a,f=r>l?r>c?r:c:l>c?l:c;let x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=f&&Os(i,r,o,l,a,c,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Dx(s,e,t,n){const i=s.prev,o=s,a=s.next;if(Nt(i,o,a)>=0)return!1;const r=i.x,l=o.x,c=a.x,h=i.y,d=o.y,u=a.y,f=r<l?r<c?r:c:l<c?l:c,x=h<d?h<u?h:u:d<u?d:u,v=r>l?r>c?r:c:l>c?l:c,p=h>d?h>u?h:u:d>u?d:u,m=Cl(f,x,e,t,n),g=Cl(v,p,e,t,n);let y=s.prevZ,_=s.nextZ;for(;y&&y.z>=m&&_&&_.z<=g;){if(y.x>=f&&y.x<=v&&y.y>=x&&y.y<=p&&y!==i&&y!==a&&Os(r,h,l,d,c,u,y.x,y.y)&&Nt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=x&&_.y<=p&&_!==i&&_!==a&&Os(r,h,l,d,c,u,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=x&&y.y<=p&&y!==i&&y!==a&&Os(r,h,l,d,c,u,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=g;){if(_.x>=f&&_.x<=v&&_.y>=x&&_.y<=p&&_!==i&&_!==a&&Os(r,h,l,d,c,u,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Fx(s,e,t){let n=s;do{const i=n.prev,o=n.next.next;!La(i,o)&&Qd(i,n,n.next,o)&&To(i,o)&&To(o,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),Ao(n),Ao(n.next),n=s=o),n=n.next}while(n!==s);return os(n)}function Hx(s,e,t,n,i,o){let a=s;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&$x(a,r)){let l=eu(a,r);a=os(a,a.next),l=os(l,l.next),Co(a,e,t,n,i,o,0),Co(l,e,t,n,i,o,0);return}r=r.next}a=a.next}while(a!==s)}function Bx(s,e,t,n){const i=[];let o,a,r,l,c;for(o=0,a=e.length;o<a;o++)r=e[o]*n,l=o<a-1?e[o+1]*n:s.length,c=jd(s,r,l,n,!1),c===c.next&&(c.steiner=!0),i.push(qx(c));for(i.sort(Ux),o=0;o<i.length;o++)t=kx(i[o],t);return t}function Ux(s,e){return s.x-e.x}function kx(s,e){const t=zx(s,e);if(!t)return e;const n=eu(t,s);return os(n,n.next),os(t,t.next)}function zx(s,e){let t=e,n=-1/0,i;const o=s.x,a=s.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=o&&u>n&&(n=u,i=t.x<t.next.x?t:t.next,u===o))return i}t=t.next}while(t!==e);if(!i)return null;const r=i,l=i.x,c=i.y;let h=1/0,d;t=i;do o>=t.x&&t.x>=l&&o!==t.x&&Os(a<c?o:n,a,l,c,a<c?n:o,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(o-t.x),To(t,s)&&(d<h||d===h&&(t.x>i.x||t.x===i.x&&Gx(i,t)))&&(i=t,h=d)),t=t.next;while(t!==r);return i}function Gx(s,e){return Nt(s.prev,s,e.prev)<0&&Nt(e.next,s,s.next)<0}function Vx(s,e,t,n){let i=s;do i.z===0&&(i.z=Cl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Wx(i)}function Wx(s){let e,t,n,i,o,a,r,l,c=1;do{for(t=s,s=null,o=null,a=0;t;){for(a++,n=t,r=0,e=0;e<c&&(r++,n=n.nextZ,!!n);e++);for(l=c;r>0||l>0&&n;)r!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,r--):(i=n,n=n.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;t=n}o.nextZ=null,c*=2}while(a>1);return s}function Cl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function qx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Os(s,e,t,n,i,o,a,r){return(i-a)*(e-r)>=(s-a)*(o-r)&&(s-a)*(n-r)>=(t-a)*(e-r)&&(t-a)*(o-r)>=(i-a)*(n-r)}function $x(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Kx(s,e)&&(To(s,e)&&To(e,s)&&Xx(s,e)&&(Nt(s.prev,s,e.prev)||Nt(s,e.prev,e))||La(s,e)&&Nt(s.prev,s,s.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function La(s,e){return s.x===e.x&&s.y===e.y}function Qd(s,e,t,n){const i=da(Nt(s,e,t)),o=da(Nt(s,e,n)),a=da(Nt(t,n,s)),r=da(Nt(t,n,e));return!!(i!==o&&a!==r||i===0&&ha(s,t,e)||o===0&&ha(s,n,e)||a===0&&ha(t,s,n)||r===0&&ha(t,e,n))}function ha(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function da(s){return s>0?1:s<0?-1:0}function Kx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Qd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function To(s,e){return Nt(s.prev,s,s.next)<0?Nt(s,e,s.next)>=0&&Nt(s,s.prev,e)>=0:Nt(s,e,s.prev)<0||Nt(s,s.next,e)<0}function Xx(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,o=(s.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&i<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function eu(s,e){const t=new Tl(s.i,s.x,s.y),n=new Tl(e.i,e.x,e.y),i=s.next,o=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function Uh(s,e,t,n){const i=new Tl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ao(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Tl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yx(s,e,t,n){let i=0;for(let o=e,a=t-n;o<t;o+=n)i+=(s[a]-s[o])*(s[o+1]+s[a+1]),a=o;return i}class bo{static area(e){const t=e.length;let n=0;for(let i=t-1,o=0;o<t;i=o++)n+=e[i].x*e[o].y-e[o].x*e[i].y;return n*.5}static isClockWise(e){return bo.area(e)<0}static triangulateShape(e,t){const n=[],i=[],o=[];kh(e),zh(n,e);let a=e.length;t.forEach(kh);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,zh(n,t[l]);const r=Lx.triangulate(n,i);for(let l=0;l<r.length;l+=3)o.push(r.slice(l,l+3));return o}}function kh(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function zh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Oo extends zt{constructor(e=new Oa([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],o=[];for(let r=0,l=e.length;r<l;r++){const c=e[r];a(c)}this.setAttribute("position",new dt(i,3)),this.setAttribute("uv",new dt(o,2)),this.computeVertexNormals();function a(r){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Jx;let y,_=!1,R,A,C,I;m&&(y=m.getSpacedPoints(h),_=!0,u=!1,R=m.computeFrenetFrames(h,!1),A=new E,C=new E,I=new E),u||(p=0,f=0,x=0,v=0);const M=r.extractPoints(c);let S=M.shape;const L=M.holes;if(!bo.isClockWise(S)){S=S.reverse();for(let Y=0,de=L.length;Y<de;Y++){const O=L[Y];bo.isClockWise(O)&&(L[Y]=O.reverse())}}const B=bo.triangulateShape(S,L),W=S;for(let Y=0,de=L.length;Y<de;Y++){const O=L[Y];S=S.concat(O)}function X(Y,de,O){return de||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(de,O)}const q=S.length,ie=B.length;function $(Y,de,O){let De,ae,Te;const me=Y.x-de.x,Ke=Y.y-de.y,Re=O.x-Y.x,P=O.y-Y.y,b=me*me+Ke*Ke,U=me*P-Ke*Re;if(Math.abs(U)>Number.EPSILON){const J=Math.sqrt(b),se=Math.sqrt(Re*Re+P*P),j=de.x-Ke/J,Fe=de.y+me/J,ye=O.x-P/se,Pe=O.y+Re/se,at=((ye-j)*P-(Pe-Fe)*Re)/(me*P-Ke*Re);De=j+me*at-Y.x,ae=Fe+Ke*at-Y.y;const re=De*De+ae*ae;if(re<=2)return new H(De,ae);Te=Math.sqrt(re/2)}else{let J=!1;me>Number.EPSILON?Re>Number.EPSILON&&(J=!0):me<-Number.EPSILON?Re<-Number.EPSILON&&(J=!0):Math.sign(Ke)===Math.sign(P)&&(J=!0),J?(De=-Ke,ae=me,Te=Math.sqrt(b)):(De=me,ae=Ke,Te=Math.sqrt(b/2))}return new H(De/Te,ae/Te)}const ue=[];for(let Y=0,de=W.length,O=de-1,De=Y+1;Y<de;Y++,O++,De++)O===de&&(O=0),De===de&&(De=0),ue[Y]=$(W[Y],W[O],W[De]);const xe=[];let Ae,qe=ue.concat();for(let Y=0,de=L.length;Y<de;Y++){const O=L[Y];Ae=[];for(let De=0,ae=O.length,Te=ae-1,me=De+1;De<ae;De++,Te++,me++)Te===ae&&(Te=0),me===ae&&(me=0),Ae[De]=$(O[De],O[Te],O[me]);xe.push(Ae),qe=qe.concat(Ae)}for(let Y=0;Y<p;Y++){const de=Y/p,O=f*Math.cos(de*Math.PI/2),De=x*Math.sin(de*Math.PI/2)+v;for(let ae=0,Te=W.length;ae<Te;ae++){const me=X(W[ae],ue[ae],De);z(me.x,me.y,-O)}for(let ae=0,Te=L.length;ae<Te;ae++){const me=L[ae];Ae=xe[ae];for(let Ke=0,Re=me.length;Ke<Re;Ke++){const P=X(me[Ke],Ae[Ke],De);z(P.x,P.y,-O)}}}const lt=x+v;for(let Y=0;Y<q;Y++){const de=u?X(S[Y],qe[Y],lt):S[Y];_?(C.copy(R.normals[0]).multiplyScalar(de.x),A.copy(R.binormals[0]).multiplyScalar(de.y),I.copy(y[0]).add(C).add(A),z(I.x,I.y,I.z)):z(de.x,de.y,0)}for(let Y=1;Y<=h;Y++)for(let de=0;de<q;de++){const O=u?X(S[de],qe[de],lt):S[de];_?(C.copy(R.normals[Y]).multiplyScalar(O.x),A.copy(R.binormals[Y]).multiplyScalar(O.y),I.copy(y[Y]).add(C).add(A),z(I.x,I.y,I.z)):z(O.x,O.y,d/h*Y)}for(let Y=p-1;Y>=0;Y--){const de=Y/p,O=f*Math.cos(de*Math.PI/2),De=x*Math.sin(de*Math.PI/2)+v;for(let ae=0,Te=W.length;ae<Te;ae++){const me=X(W[ae],ue[ae],De);z(me.x,me.y,d+O)}for(let ae=0,Te=L.length;ae<Te;ae++){const me=L[ae];Ae=xe[ae];for(let Ke=0,Re=me.length;Ke<Re;Ke++){const P=X(me[Ke],Ae[Ke],De);_?z(P.x,P.y+y[h-1].y,y[h-1].x+O):z(P.x,P.y,d+O)}}}Z(),he();function Z(){const Y=i.length/3;if(u){let de=0,O=q*de;for(let De=0;De<ie;De++){const ae=B[De];le(ae[2]+O,ae[1]+O,ae[0]+O)}de=h+p*2,O=q*de;for(let De=0;De<ie;De++){const ae=B[De];le(ae[0]+O,ae[1]+O,ae[2]+O)}}else{for(let de=0;de<ie;de++){const O=B[de];le(O[2],O[1],O[0])}for(let de=0;de<ie;de++){const O=B[de];le(O[0]+q*h,O[1]+q*h,O[2]+q*h)}}n.addGroup(Y,i.length/3-Y,0)}function he(){const Y=i.length/3;let de=0;ve(W,de),de+=W.length;for(let O=0,De=L.length;O<De;O++){const ae=L[O];ve(ae,de),de+=ae.length}n.addGroup(Y,i.length/3-Y,1)}function ve(Y,de){let O=Y.length;for(;--O>=0;){const De=O;let ae=O-1;ae<0&&(ae=Y.length-1);for(let Te=0,me=h+p*2;Te<me;Te++){const Ke=q*Te,Re=q*(Te+1),P=de+De+Ke,b=de+ae+Ke,U=de+ae+Re,J=de+De+Re;Le(P,b,U,J)}}}function z(Y,de,O){l.push(Y),l.push(de),l.push(O)}function le(Y,de,O){ze(Y),ze(de),ze(O);const De=i.length/3,ae=g.generateTopUV(n,i,De-3,De-2,De-1);ke(ae[0]),ke(ae[1]),ke(ae[2])}function Le(Y,de,O,De){ze(Y),ze(de),ze(De),ze(de),ze(O),ze(De);const ae=i.length/3,Te=g.generateSideWallUV(n,i,ae-6,ae-3,ae-2,ae-1);ke(Te[0]),ke(Te[1]),ke(Te[3]),ke(Te[1]),ke(Te[2]),ke(Te[3])}function ze(Y){i.push(l[Y*3+0]),i.push(l[Y*3+1]),i.push(l[Y*3+2])}function ke(Y){o.push(Y.x),o.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Zx(t,n,e)}static fromJSON(e,t){const n=[];for(let o=0,a=e.shapes.length;o<a;o++){const r=t[e.shapes[o]];n.push(r)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new wa[i.type]().fromJSON(i)),new Oo(n,e.options)}}const Jx={generateTopUV:function(s,e,t,n,i){const o=e[t*3],a=e[t*3+1],r=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new H(o,a),new H(r,l),new H(c,h)]},generateSideWallUV:function(s,e,t,n,i,o){const a=e[t*3],r=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],x=e[i*3+2],v=e[o*3],p=e[o*3+1],m=e[o*3+2];return Math.abs(r-h)<Math.abs(a-c)?[new H(a,1-l),new H(c,1-d),new H(u,1-x),new H(v,1-m)]:[new H(r,1-l),new H(h,1-d),new H(f,1-x),new H(p,1-m)]}};function Zx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];t.shapes.push(o.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ql extends Io{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ql(e.radius,e.detail)}}class ec extends Io{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ec(e.radius,e.detail)}}class qn extends zt{constructor(e=.5,t=1,n=32,i=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const r=[],l=[],c=[],h=[];let d=e;const u=(t-e)/i,f=new E,x=new H;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){const m=o+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}d+=u}for(let v=0;v<i;v++){const p=v*(n+1);for(let m=0;m<n;m++){const g=m+p,y=g,_=g+n+1,R=g+n+2,A=g+1;r.push(y,_,A),r.push(_,R,A)}}this.setIndex(r),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class sn extends zt{constructor(e=1,t=32,n=16,i=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:o,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let c=0;const h=[],d=new E,u=new E,f=[],x=[],v=[],p=[];for(let m=0;m<=n;m++){const g=[],y=m/n;let _=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){const A=R/t;d.x=-e*Math.cos(i+A*o)*Math.sin(a+y*r),d.y=e*Math.cos(a+y*r),d.z=e*Math.sin(i+A*o)*Math.sin(a+y*r),x.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(A+_,1-y),g.push(c++)}h.push(g)}for(let m=0;m<n;m++)for(let g=0;g<t;g++){const y=h[m][g+1],_=h[m][g],R=h[m+1][g],A=h[m+1][g+1];(m!==0||a>0)&&f.push(y,_,A),(m!==n-1||l<Math.PI)&&f.push(_,R,A)}this.setIndex(f),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ct extends zt{constructor(e=1,t=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const a=[],r=[],l=[],c=[],h=new E,d=new E,u=new E;for(let f=0;f<=n;f++)for(let x=0;x<=i;x++){const v=x/i*o,p=f/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),r.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(x/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=i;x++){const v=(i+1)*f+x-1,p=(i+1)*(f-1)+x-1,m=(i+1)*(f-1)+x,g=(i+1)*f+x;a.push(v,p,g),a.push(p,m,g)}this.setIndex(a),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Bi extends zt{constructor(e=new Zl(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:o};const a=e.computeFrenetFrames(t,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new E,l=new E,c=new H;let h=new E;const d=[],u=[],f=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(f,2));function v(){for(let y=0;y<t;y++)p(y);p(o===!1?t:0),g(),m()}function p(y){h=e.getPointAt(y/t,h);const _=a.normals[y],R=a.binormals[y];for(let A=0;A<=i;A++){const C=A/i*Math.PI*2,I=Math.sin(C),M=-Math.cos(C);l.x=M*_.x+I*R.x,l.y=M*_.y+I*R.y,l.z=M*_.z+I*R.z,l.normalize(),u.push(l.x,l.y,l.z),r.x=h.x+n*l.x,r.y=h.y+n*l.y,r.z=h.z+n*l.z,d.push(r.x,r.y,r.z)}}function m(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){const R=(i+1)*(y-1)+(_-1),A=(i+1)*y+(_-1),C=(i+1)*y+_,I=(i+1)*(y-1)+_;x.push(R,A,I),x.push(A,C,I)}}function g(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)c.x=y/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Bi(new wa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class jx extends Wt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class ee extends Ys{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rd,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mn extends ee{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class tc extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Qx extends tc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const yr=new yt,Gh=new E,Vh=new E;class tu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ql,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gh),Vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vh),t.updateMatrixWorld(),yr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wh=new yt,po=new E,_r=new E;class ev extends tu{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new H(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),po.setFromMatrixPosition(e.matrixWorld),n.position.copy(po),_r.copy(n.position),_r.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_r),n.updateMatrixWorld(),i.makeTranslation(-po.x,-po.y,-po.z),Wh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh)}}class Ea extends tc{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ev}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class tv extends tu{constructor(){super(new $l(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nv extends tc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new tv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class nu{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=qh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function qh(){return performance.now()}const $h=new yt;class iv{constructor(e,t,n=0,i=1/0){this.ray=new Vl(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $h.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($h),this}intersectObject(e,t=!0,n=[]){return Al(e,this,n,t),n.sort(Kh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,o=e.length;i<o;i++)Al(e[i],this,n,t);return n.sort(Kh),n}}function Kh(s,e){return s.distance-e.distance}function Al(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const o=s.children;for(let a=0,r=o.length;a<r;a++)Al(o[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nl);const iu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class js{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const sv=new $l(-1,1,1,-1,0,1);class ov extends zt{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}}const av=new ov;class nc{constructor(e){this._mesh=new w(av,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,sv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class rv extends js{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Eo.clone(e.uniforms),this.material=new Wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new nc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Xh extends js{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class lv extends js{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class cv{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new Wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rv(iu),this.copyPass.material.blending=fi,this.clock=new nu}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,o=this.passes.length;i<o;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Xh!==void 0&&(a instanceof Xh?n=!0:a instanceof lv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class hv extends js{constructor(e,t,n=null,i=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ie}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const dv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class qs extends js{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new H(e.x,e.y):new H(256,256),this.clearColor=new Ie(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Wn(o,a,{type:pi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new Wn(o,a,{type:pi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Wn(o,a,{type:pi});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),a=Math.round(a/2)}const r=dv;this.highPassUniforms=Eo.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Wt({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new H(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=iu;this.copyUniforms=Eo.clone(h.uniforms),this.blendMaterial=new Wt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ln,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ie,this.oldClearAlpha=1,this.basic=new Me,this.fsQuad=new nc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new H(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=qs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=qs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Wt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}qs.BlurDirectionX=new H(1,0);qs.BlurDirectionY=new H(0,1);const uv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class fv extends js{constructor(){super();const e=uv;this.uniforms=Eo.clone(e.uniforms),this.material=new jx({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new nc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===md?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class pv{constructor(){this.ctx=null,this.noiseBuffer=null,this.waterSource=null,this.waterGain=null,this.hums={},this.muted=!1}toggleMute(){var e,t;if(this.muted=!this.muted,this.muted&&this.waterGain&&this.ctx&&this.waterGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.05),this.muted&&this.ctx)for(const n of Object.values(this.hums))(t=(e=n.gain)==null?void 0:e.gain)==null||t.setTargetAtTime(1e-4,this.ctx.currentTime,.05);return this.muted}setHumLoop(e,t,n=220,i="lowpass",o=.03){if(this.muted&&(t=!1),t){const a=this.ensure();if(!a||!this.noiseBuffer)return;if(!this.hums[e]){const r=a.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0;const l=a.createBiquadFilter();l.type=i,l.frequency.value=n,i==="bandpass"&&(l.Q.value=1.4);const c=a.createGain();c.gain.setValueAtTime(1e-4,a.currentTime),r.connect(l),l.connect(c),c.connect(a.destination),r.start(),this.hums[e]={src:r,gain:c}}this.hums[e].gain.gain.setTargetAtTime(o,a.currentTime,.12)}else if(this.hums[e]&&this.ctx){const a=this.hums[e];delete this.hums[e],a.gain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.1),setTimeout(()=>{var r,l;try{(r=a.src)==null||r.stop()}catch{}try{(l=a.gain)==null||l.disconnect()}catch{}},280)}}ensure(){if(this.muted)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e;const t=this.ctx.sampleRate*1.5,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);for(let o=0;o<t;o++)i[o]=Math.random()*2-1;this.noiseBuffer=n}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}playGlassClink(e=1){const t=this.ensure();if(!t)return;const n=t.currentTime,i=t.createOscillator(),o=t.createOscillator(),a=t.createGain();i.type="sine",o.type="triangle",i.frequency.setValueAtTime(2100*e,n),o.frequency.setValueAtTime(3680*e,n),a.gain.setValueAtTime(.075,n),a.gain.exponentialRampToValueAtTime(5e-4,n+.14),i.connect(a),o.connect(a),a.connect(t.destination),i.start(n),o.start(n),i.stop(n+.15),o.stop(n+.15)}playPour(){const e=this.ensure();if(!e||!this.noiseBuffer)return;const t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(520,t),i.frequency.exponentialRampToValueAtTime(1280,t+.36),i.Q.value=3.5;const o=e.createGain();o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.13,t+.06),o.gain.exponentialRampToValueAtTime(.001,t+.38),n.connect(i),i.connect(o),o.connect(e.destination),n.start(t),n.stop(t+.4)}playIgnite(){const e=this.ensure();if(!e||!this.noiseBuffer)return;const t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(1100,t),i.frequency.exponentialRampToValueAtTime(220,t+.35);const o=e.createGain();o.gain.setValueAtTime(.18,t),o.gain.exponentialRampToValueAtTime(.001,t+.36),n.connect(i),i.connect(o),o.connect(e.destination),n.start(t),n.stop(t+.38)}playExplosion(e=1){const t=this.ensure();if(!t||!this.noiseBuffer)return;const n=t.currentTime,i=t.createOscillator(),o=t.createGain();i.type="sine",i.frequency.setValueAtTime(135,n),i.frequency.exponentialRampToValueAtTime(32,n+.45),o.gain.setValueAtTime(.28*e,n),o.gain.exponentialRampToValueAtTime(.001,n+.5),i.connect(o),o.connect(t.destination),i.start(n),i.stop(n+.52);const a=t.createBufferSource();a.buffer=this.noiseBuffer;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(2400,n),r.frequency.exponentialRampToValueAtTime(280,n+.65);const l=t.createGain();l.gain.setValueAtTime(.22*e,n),l.gain.exponentialRampToValueAtTime(.001,n+.68),a.connect(r),r.connect(l),l.connect(t.destination),a.start(n),a.stop(n+.7)}playFizz(){const e=this.ensure();if(!e||!this.noiseBuffer)return;const t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer;const i=e.createBiquadFilter();i.type="highpass",i.frequency.value=2800;const o=e.createGain();o.gain.setValueAtTime(.06,t),o.gain.exponentialRampToValueAtTime(.001,t+.5),n.connect(i),i.connect(o),o.connect(e.destination),n.start(t),n.stop(t+.52)}playVisorBoot(){const e=this.ensure();if(!e)return;const t=e.currentTime;[520,780,1180,1560].forEach((i,o)=>{const a=e.createOscillator(),r=e.createGain();a.type="sine",a.frequency.setValueAtTime(i,t+o*.06),r.gain.setValueAtTime(.045,t+o*.06),r.gain.exponentialRampToValueAtTime(.001,t+o*.06+.14),a.connect(r),r.connect(e.destination),a.start(t+o*.06),a.stop(t+o*.06+.15)})}playBeep(e=1280){const t=this.ensure();if(!t)return;const n=t.currentTime,i=t.createOscillator(),o=t.createGain();i.type="sine",i.frequency.setValueAtTime(e,n),o.gain.setValueAtTime(.055,n),o.gain.exponentialRampToValueAtTime(.001,n+.09),i.connect(o),o.connect(t.destination),i.start(n),i.stop(n+.1)}playScanLock(){const e=this.ensure();if(!e)return;const t=e.currentTime;[940,1420].forEach((n,i)=>{const o=e.createOscillator(),a=e.createGain();o.type="triangle",o.frequency.setValueAtTime(n,t+i*.045),a.gain.setValueAtTime(.032,t+i*.045),a.gain.exponentialRampToValueAtTime(8e-4,t+i*.045+.08),o.connect(a),a.connect(e.destination),o.start(t+i*.045),o.stop(t+i*.045+.09)})}setWaterRunning(e,t=1){const n=this.ensure();if(!(!n||!this.noiseBuffer)){if(e){if(!this.waterSource){const o=n.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0;const a=n.createBiquadFilter();a.type="bandpass",a.frequency.value=1150,a.Q.value=.7;const r=n.createBiquadFilter();r.type="lowpass",r.frequency.value=3400;const l=n.createGain();l.gain.setValueAtTime(.001,n.currentTime),o.connect(a),a.connect(r),r.connect(l),l.connect(n.destination),o.start(),this.waterSource=o,this.waterGain=l}const i=Math.max(.001,Math.min(.11,.085*t));this.waterGain.gain.setTargetAtTime(i,n.currentTime,.08)}else if(this.waterGain){this.waterGain.gain.setTargetAtTime(1e-4,n.currentTime,.08);const i=this.waterSource,o=this.waterGain;this.waterSource=null,this.waterGain=null,setTimeout(()=>{try{i==null||i.stop()}catch{}try{o==null||o.disconnect()}catch{}},250)}}}}const We=new pv,ct={H2O:{id:"H2O",name:"Deionized Water",formula:"H₂O",molarity:55.5,density:1,color:13363703,opacity:.2,state:"liquid",pH:7,kind:"solvent",bottleType:"clear",hazard:"0-0-0",shelf:"island"},H2O2:{id:"H2O2",name:"Hydrogen Peroxide (30%)",formula:"H₂O₂",molarity:9.8,density:1.11,color:14677503,opacity:.26,state:"liquid",pH:5,kind:"oxidizer",bottleType:"amber",hazard:"3-0-2",shelf:"hood"},Ethanol:{id:"Ethanol",name:"Absolute Ethanol",formula:"C₂H₅OH",molarity:17.1,density:.79,color:15661311,opacity:.2,state:"liquid",pH:7,kind:"organic",bottleType:"clear",hazard:"1-3-0",shelf:"organic"},Acetone:{id:"Acetone",name:"Propanone (Acetone)",formula:"CH₃COCH₃",molarity:13.6,density:.79,color:15858175,opacity:.2,state:"liquid",pH:7,kind:"organic",bottleType:"clear",hazard:"1-3-0",shelf:"organic"},Glycerin:{id:"Glycerin",name:"Glycerol (Anhydrous)",formula:"C₃H₈O₃",molarity:13.7,density:1.26,color:16054524,opacity:.32,state:"liquid",pH:7,kind:"organic",bottleType:"clear",hazard:"1-1-0",shelf:"hood"},HCl:{id:"HCl",name:"Hydrochloric Acid (3M)",formula:"HCl",molarity:3,density:1.05,color:15398655,opacity:.24,state:"liquid",pH:.5,kind:"acid",strength:1,bottleType:"clear",hazard:"3-0-1",shelf:"island"},H2SO4:{id:"H2SO4",name:"Sulfuric Acid (2M)",formula:"H₂SO₄",molarity:2,density:1.12,color:15792127,opacity:.28,state:"liquid",pH:.3,kind:"acid",strength:1.5,bottleType:"clear",hazard:"3-0-2",shelf:"island"},HNO3:{id:"HNO3",name:"Nitric Acid (6M)",formula:"HNO₃",molarity:6,density:1.19,color:16774870,opacity:.3,state:"liquid",pH:.2,kind:"acid",strength:1,bottleType:"amber",hazard:"3-0-2",shelf:"hood"},CH3COOH:{id:"CH3COOH",name:"Acetic Acid (2M)",formula:"CH₃COOH",molarity:2,density:1.02,color:15529983,opacity:.24,state:"liquid",pH:2.4,kind:"acid",strength:.15,bottleType:"clear",hazard:"2-2-0",shelf:"organic"},H2C2O4:{id:"H2C2O4",name:"Oxalic Acid (0.5M)",formula:"H₂C₂O₄",molarity:.5,density:1.03,color:15792639,opacity:.25,state:"liquid",pH:1.6,kind:"acid",strength:.4,bottleType:"clear",hazard:"2-0-0",shelf:"island"},NaOH:{id:"NaOH",name:"Sodium Hydroxide (2M)",formula:"NaOH",molarity:2,density:1.08,color:15398399,opacity:.24,state:"liquid",pH:13.8,kind:"base",strength:1,bottleType:"clear",hazard:"3-0-1",shelf:"island"},KOH:{id:"KOH",name:"Potassium Hydroxide (2M)",formula:"KOH",molarity:2,density:1.09,color:15595263,opacity:.24,state:"liquid",pH:13.9,kind:"base",strength:1,bottleType:"clear",hazard:"3-0-1",shelf:"island"},NH3:{id:"NH3",name:"Aqueous Ammonia (4M)",formula:"NH₄OH",molarity:4,density:.96,color:15595775,opacity:.24,state:"liquid",pH:11.8,kind:"base",strength:.45,bottleType:"clear",hazard:"2-1-0",shelf:"island"},CaOH2:{id:"CaOH2",name:"Limewater (Sat.)",formula:"Ca(OH)₂",molarity:.02,density:1.01,color:15923967,opacity:.24,state:"liquid",pH:12.2,kind:"base",strength:.2,bottleType:"clear",hazard:"2-0-0",shelf:"salt"},Phenolphthalein:{id:"Phenolphthalein",name:"Phenolphthalein",formula:"C₂₀H₁₄O₄",molarity:.03,density:.85,color:16120319,opacity:.25,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"1-2-0",shelf:"island"},MethylOrange:{id:"MethylOrange",name:"Methyl Orange",formula:"C₁₄H₁₄N₃NaO₃S",molarity:.02,density:.98,color:16347926,opacity:.84,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"2-0-0",shelf:"island"},UniversalInd:{id:"UniversalInd",name:"Universal pH Indicator",formula:"pH Mix",molarity:.05,density:.9,color:1096065,opacity:.78,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"1-2-0",shelf:"island"},MethyleneBlue:{id:"MethyleneBlue",name:"Methylene Blue Indicator",formula:"C₁₆H₁₈ClN₃S",molarity:.01,density:1,color:1920728,opacity:.88,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"1-0-0",shelf:"organic"},Starch:{id:"Starch",name:"Starch Indicator (1%)",formula:"(C₆H₁₀O₅)ₙ",molarity:.05,density:1,color:15857145,opacity:.42,state:"liquid",pH:7,kind:"indicator",bottleType:"dropper",hazard:"0-0-0",shelf:"organic"},KMnO4:{id:"KMnO4",name:"Potassium Permanganate",formula:"KMnO₄",molarity:.1,density:1.02,color:10295117,opacity:.92,state:"liquid",pH:7,kind:"oxidizer",bottleType:"amber",hazard:"2-0-2",shelf:"island"},K2Cr2O7:{id:"K2Cr2O7",name:"Potassium Dichromate",formula:"K₂Cr₂O₇",molarity:.2,density:1.04,color:15357964,opacity:.88,state:"liquid",pH:4.5,kind:"oxidizer",bottleType:"amber",hazard:"3-0-1",shelf:"organic"},K2CrO4:{id:"K2CrO4",name:"Potassium Chromate",formula:"K₂CrO₄",molarity:.2,density:1.03,color:16436245,opacity:.82,state:"liquid",pH:8.6,kind:"salt",bottleType:"clear",hazard:"3-0-1",shelf:"salt"},Iodine:{id:"Iodine",name:"Lugol Iodine Solution",formula:"I₂ / KI",molarity:.1,density:1.02,color:7877903,opacity:.88,state:"liquid",pH:6.5,kind:"oxidizer",bottleType:"amber",hazard:"2-0-0",shelf:"organic"},BromineWater:{id:"BromineWater",name:"Bromine Water (Sat.)",formula:"Br₂ (aq)",molarity:.2,density:1.03,color:12730636,opacity:.82,state:"liquid",pH:5.5,kind:"oxidizer",bottleType:"amber",hazard:"3-0-1",shelf:"organic"},Na2S2O3:{id:"Na2S2O3",name:"Sodium Thiosulfate",formula:"Na₂S₂O₃",molarity:.5,density:1.06,color:15857663,opacity:.26,state:"liquid",pH:7.2,kind:"salt",bottleType:"clear",hazard:"1-0-0",shelf:"organic"},Tollens:{id:"Tollens",name:"Tollens Reagent",formula:"[Ag(NH₃)₂]⁺",molarity:.15,density:1.02,color:15988731,opacity:.26,state:"liquid",pH:11.2,kind:"organic",bottleType:"amber",hazard:"2-0-1",shelf:"organic"},FehlingA:{id:"FehlingA",name:"Fehling Solution A+B",formula:"Cu²⁺ Tartrate",molarity:.3,density:1.05,color:165063,opacity:.78,state:"liquid",pH:12,kind:"organic",bottleType:"clear",hazard:"2-0-0",shelf:"organic"},Glucose:{id:"Glucose",name:"D-Glucose Solution",formula:"C₆H₁₂O₆",molarity:.5,density:1.03,color:16054783,opacity:.28,state:"liquid",pH:7,kind:"organic",bottleType:"clear",hazard:"0-0-0",shelf:"organic"},Phenol:{id:"Phenol",name:"Phenol Solution (5%)",formula:"C₆H₅OH",molarity:.5,density:1.02,color:16642808,opacity:.3,state:"liquid",pH:5.8,kind:"organic",bottleType:"amber",hazard:"3-2-0",shelf:"organic"},Luminol:{id:"Luminol",name:"Luminol Reagent (Alkaline)",formula:"C₈H₇N₃O₂",molarity:.05,density:1.02,color:14742270,opacity:.32,state:"liquid",pH:11,kind:"organic",bottleType:"amber",hazard:"1-0-0",shelf:"organic"},CuSO4:{id:"CuSO4",name:"Copper(II) Sulfate",formula:"CuSO₄",molarity:.5,density:1.08,color:959977,opacity:.68,state:"liquid",pH:4.8,kind:"salt",bottleType:"clear",hazard:"2-0-0",flameColor:2293657,shelf:"island"},CuCl2:{id:"CuCl2",name:"Copper(II) Chloride",formula:"CuCl₂",molarity:.5,density:1.07,color:889992,opacity:.72,state:"liquid",pH:4.4,kind:"salt",bottleType:"clear",hazard:"2-0-0",flameColor:3003583,shelf:"salt"},FeCl3:{id:"FeCl3",name:"Iron(III) Chloride",formula:"FeCl₃",molarity:.5,density:1.07,color:14251782,opacity:.74,state:"liquid",pH:2.2,kind:"salt",bottleType:"amber",hazard:"2-0-0",shelf:"island"},FeSO4:{id:"FeSO4",name:"Iron(II) Sulfate",formula:"FeSO₄",molarity:.5,density:1.06,color:8843180,opacity:.52,state:"liquid",pH:4,kind:"salt",bottleType:"clear",hazard:"1-0-0",shelf:"salt"},K4FeCN6:{id:"K4FeCN6",name:"Pot. Ferrocyanide",formula:"K₄[Fe(CN)₆]",molarity:.3,density:1.04,color:16639626,opacity:.52,state:"liquid",pH:7.2,kind:"salt",bottleType:"amber",hazard:"1-0-0",shelf:"island"},KSCN:{id:"KSCN",name:"Pot. Thiocyanate",formula:"KSCN",molarity:.5,density:1.03,color:15857663,opacity:.25,state:"liquid",pH:7,kind:"salt",bottleType:"clear",hazard:"1-0-0",shelf:"salt"},PbNO3:{id:"PbNO3",name:"Lead(II) Nitrate",formula:"Pb(NO₃)₂",molarity:.3,density:1.09,color:15857663,opacity:.28,state:"liquid",pH:4.5,kind:"salt",bottleType:"clear",hazard:"3-0-1",shelf:"island"},KI:{id:"KI",name:"Potassium Iodide",formula:"KI",molarity:.6,density:1.07,color:16054783,opacity:.26,state:"liquid",pH:7,kind:"salt",bottleType:"amber",hazard:"1-0-0",flameColor:12616956,shelf:"island"},KBr:{id:"KBr",name:"Potassium Bromide",formula:"KBr",molarity:.6,density:1.06,color:16054783,opacity:.25,state:"liquid",pH:7,kind:"salt",bottleType:"clear",hazard:"1-0-0",flameColor:12616956,shelf:"salt"},AgNO3:{id:"AgNO3",name:"Silver Nitrate",formula:"AgNO₃",molarity:.2,density:1.03,color:16054783,opacity:.26,state:"liquid",pH:5.5,kind:"salt",bottleType:"amber",hazard:"3-0-1",shelf:"salt"},BaCl2:{id:"BaCl2",name:"Barium Chloride",formula:"BaCl₂",molarity:.4,density:1.06,color:15857663,opacity:.26,state:"liquid",pH:6.8,kind:"salt",bottleType:"clear",hazard:"3-0-0",flameColor:8702998,shelf:"salt"},CaCl2:{id:"CaCl2",name:"Calcium Chloride",formula:"CaCl₂",molarity:.5,density:1.06,color:15923455,opacity:.25,state:"liquid",pH:6.9,kind:"salt",bottleType:"clear",hazard:"1-0-0",flameColor:16347926,shelf:"salt"},Na2CO3:{id:"Na2CO3",name:"Sodium Carbonate",formula:"Na₂CO₃",molarity:1,density:1.09,color:15857663,opacity:.26,state:"liquid",pH:11.4,kind:"base",strength:.4,bottleType:"clear",hazard:"2-0-0",flameColor:16498468,shelf:"salt"},NaHCO3:{id:"NaHCO3",name:"Sodium Bicarbonate",formula:"NaHCO₃",molarity:.8,density:1.05,color:16054783,opacity:.24,state:"liquid",pH:8.4,kind:"base",strength:.15,bottleType:"clear",hazard:"0-0-0",flameColor:16498468,shelf:"salt"},Na2S:{id:"Na2S",name:"Sodium Sulfide (S²⁻)",formula:"Na₂S",molarity:.4,density:1.05,color:16710083,opacity:.34,state:"liquid",pH:12.1,kind:"salt",bottleType:"amber",hazard:"3-1-1",shelf:"salt"},Na2SO3:{id:"Na2SO3",name:"Sodium Sulfite (SO₃²⁻)",formula:"Na₂SO₃",molarity:.5,density:1.06,color:15857663,opacity:.26,state:"liquid",pH:9.2,kind:"salt",bottleType:"clear",hazard:"1-0-0",shelf:"salt"},NaNO2:{id:"NaNO2",name:"Sodium Nitrite (NO₂⁻)",formula:"NaNO₂",molarity:.5,density:1.05,color:16579555,opacity:.28,state:"liquid",pH:7.8,kind:"salt",bottleType:"amber",hazard:"2-0-2",shelf:"salt"},NaCl:{id:"NaCl",name:"Sodium Chloride",formula:"NaCl",molarity:1,density:1.04,color:15529983,opacity:.24,state:"liquid",pH:7,kind:"salt",bottleType:"clear",hazard:"0-0-0",flameColor:16758531,shelf:"salt"},SrCl2:{id:"SrCl2",name:"Strontium Chloride",formula:"SrCl₂",molarity:.5,density:1.06,color:15857919,opacity:.26,state:"liquid",pH:6.9,kind:"salt",bottleType:"clear",hazard:"1-0-0",flameColor:15680580,shelf:"salt"},LiCl:{id:"LiCl",name:"Lithium Chloride",formula:"LiCl",molarity:.5,density:1.04,color:15857919,opacity:.26,state:"liquid",pH:7,kind:"salt",bottleType:"clear",hazard:"1-0-0",flameColor:16007006,shelf:"salt"},CoCl2:{id:"CoCl2",name:"Cobalt(II) Chloride",formula:"CoCl₂",molarity:.4,density:1.05,color:16007006,opacity:.64,state:"liquid",pH:5.5,kind:"salt",bottleType:"clear",hazard:"2-0-0",shelf:"salt"},NiSO4:{id:"NiSO4",name:"Nickel(II) Sulfate",formula:"NiSO₄",molarity:.4,density:1.06,color:1096065,opacity:.64,state:"liquid",pH:5.4,kind:"salt",bottleType:"clear",hazard:"2-0-0",shelf:"salt"},MnSO4:{id:"MnSO4",name:"Manganese(II) Sulfate",formula:"MnSO₄",molarity:.4,density:1.06,color:16574451,opacity:.36,state:"liquid",pH:5.6,kind:"salt",bottleType:"clear",hazard:"2-0-0",shelf:"salt"},ZnSO4:{id:"ZnSO4",name:"Zinc Sulfate (Zn²⁺)",formula:"ZnSO₄",molarity:.5,density:1.07,color:15857663,opacity:.26,state:"liquid",pH:5.2,kind:"salt",bottleType:"clear",hazard:"2-0-0",shelf:"salt"},AlCl3:{id:"AlCl3",name:"Aluminium Chloride",formula:"AlCl₃",molarity:.5,density:1.06,color:15792127,opacity:.26,state:"liquid",pH:3.4,kind:"salt",bottleType:"clear",hazard:"2-0-1",shelf:"salt"},ZnGranules:{id:"ZnGranules",name:"Zinc Metal Granules",formula:"Zn (s)",molarity:15,density:7.14,color:9741240,opacity:.95,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"1-1-0",shelf:"hood"},CuTurnings:{id:"CuTurnings",name:"Copper Turnings",formula:"Cu (s)",molarity:14,density:8.96,color:14251845,opacity:.98,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"1-0-0",flameColor:2293657,shelf:"hood"},MgRibbon:{id:"MgRibbon",name:"Magnesium Ribbon",formula:"Mg (s)",molarity:12,density:1.74,color:14870768,opacity:.98,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"1-3-1",flameColor:16777215,shelf:"hood"},AlPowder:{id:"AlPowder",name:"Aluminium Powder",formula:"Al (s)",molarity:14,density:2.7,color:13358561,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"1-2-1",shelf:"hood"},LiMetal:{id:"LiMetal",name:"Lithium Metal",formula:"Li (s)",molarity:10,density:.53,color:13751771,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"3-3-2",flameColor:16007006,shelf:"hood"},NaMetal:{id:"NaMetal",name:"Sodium Metal (in Oil)",formula:"Na (s)",molarity:10,density:.97,color:13358561,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"3-3-2",flameColor:16498468,shelf:"hood"},KMetal:{id:"KMetal",name:"Potassium Metal",formula:"K (s)",molarity:9,density:.86,color:14870768,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"3-3-3",flameColor:12616956,shelf:"hood"},CaC2:{id:"CaC2",name:"Calcium Carbide",formula:"CaC₂ (s)",molarity:8,density:2.22,color:4674921,opacity:.96,state:"solid",pH:7,kind:"salt",bottleType:"jar",hazard:"2-3-2",shelf:"hood"},MnO2:{id:"MnO2",name:"Manganese(IV) Oxide",formula:"MnO₂ (s)",molarity:8,density:5.03,color:1976635,opacity:.98,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"2-0-1",shelf:"hood"},Fe2O3:{id:"Fe2O3",name:"Iron(III) Oxide (Thermite)",formula:"Fe₂O₃ (s)",molarity:7,density:5.24,color:10033947,opacity:.98,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"1-0-1",shelf:"hood"},NH4Cr2O7:{id:"NH4Cr2O7",name:"Ammonium Dichromate",formula:"(NH₄)₂Cr₂O₇",molarity:5,density:2.15,color:16347926,opacity:.96,state:"solid",pH:4.5,kind:"oxidizer",bottleType:"jar",hazard:"3-2-2",shelf:"hood"},KClO3:{id:"KClO3",name:"Potassium Chlorate",formula:"KClO₃ (s)",molarity:6,density:2.34,color:16317180,opacity:.96,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"2-0-3",shelf:"hood"},KNO3Solid:{id:"KNO3Solid",name:"Potassium Nitrate (Saltpeter)",formula:"KNO₃ (s)",molarity:6,density:2.11,color:16317180,opacity:.96,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"1-0-2",shelf:"hood"},Sucrose:{id:"Sucrose",name:"Sucrose Crystals",formula:"C₁₂H₂₂O₁₁ (s)",molarity:4,density:1.59,color:16777215,opacity:.95,state:"solid",pH:7,kind:"organic",bottleType:"jar",hazard:"0-1-0",shelf:"hood"},IodineSolid:{id:"IodineSolid",name:"Iodine Crystals",formula:"I₂ (s)",molarity:5,density:4.93,color:3223169,opacity:.98,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"2-0-1",shelf:"hood"},KMnO4Solid:{id:"KMnO4Solid",name:"KMnO₄ Crystals (Solid)",formula:"KMnO₄ (s)",molarity:6,density:2.7,color:8591427,opacity:.98,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"2-0-2",shelf:"hood"},Sulfur:{id:"Sulfur",name:"Sulfur Powder",formula:"S₈ (s)",molarity:8,density:2.07,color:16436245,opacity:.96,state:"solid",pH:7,kind:"oxidizer",bottleType:"jar",hazard:"1-2-0",shelf:"hood"},Charcoal:{id:"Charcoal",name:"Activated Carbon / Charcoal",formula:"C (s)",molarity:10,density:1.8,color:1579035,opacity:.98,state:"solid",pH:7,kind:"organic",bottleType:"jar",hazard:"0-2-0",shelf:"hood"},CaMetal:{id:"CaMetal",name:"Calcium Metal Turnings",formula:"Ca (s)",molarity:10,density:1.55,color:14870768,opacity:.96,state:"solid",pH:7,kind:"metal",bottleType:"jar",hazard:"2-2-2",flameColor:16347926,shelf:"hood"}},Ca=[{cat:"JEE Salt Analysis",name:"Fe³⁺ Blood-Red Thiocyanate",eq:"FeCl₃ + 3 KSCN → [Fe(SCN)(H₂O)₅]²⁺ (Blood Red)",note:"Confirmatory test for Group III Fe³⁺ ion."},{cat:"JEE Salt Analysis",name:"Prussian Blue Synthesis (Fe³⁺)",eq:"4 FeCl₃ + 3 K₄[Fe(CN)₆] → Fe₄[Fe(CN)₆]₃↓ + 12 KCl",note:"Intense royal Prussian Blue precipitate confirms Fe³⁺."},{cat:"JEE Salt Analysis",name:"Turnbull Blue (Fe²⁺ + Ferrocyanide)",eq:"FeSO₄ + K₄[Fe(CN)₆] → Bluish-White / Light Blue ↓",note:"Distinguishes Fe²⁺ from Fe³⁺."},{cat:"JEE Salt Analysis",name:"Copper(II) Ferrocyanide (Chocolate)",eq:"2 CuSO₄ + K₄[Fe(CN)₆] → Cu₂[Fe(CN)₆]↓ (Chocolate Brown)",note:"Classic JEE confirmatory test for Cu²⁺."},{cat:"JEE Salt Analysis",name:"Copper(II) Tetraammine Complex",eq:"[Cu(H₂O)₆]²⁺ + 4 NH₃ → [Cu(NH₃)₄]²⁺ (Deep Sapphire)",note:"Pale blue Cu(OH)₂ dissolves in excess NH₄OH."},{cat:"JEE Salt Analysis",name:"Copper(II) Hydroxide Precipitation",eq:"CuSO₄ + 2 NaOH → Cu(OH)₂↓ (Sky Blue) + Na₂SO₄",note:"Turns black CuO↓ on boiling (>70 °C)!"},{cat:"JEE Salt Analysis",name:"Copper(II) Sulfide Black Precipitate",eq:"CuSO₄ + Na₂S → CuS↓ (Black) + Na₂SO₄",note:"Group II black sulfide precipitate."},{cat:"JEE Salt Analysis",name:"Lead(II) Sulfide Black Precipitate",eq:"Pb(NO₃)₂ + Na₂S → PbS↓ (Black)",note:"Group I/II black sulfide."},{cat:"JEE Salt Analysis",name:"Lead(II) Chromate Yellow Test",eq:"Pb(NO₃)₂ + K₂CrO₄ → PbCrO₄↓ (Chrome Yellow)",note:"Confirmatory test for Pb²⁺."},{cat:"JEE Salt Analysis",name:"Lead(II) Iodide Golden Rain",eq:"Pb(NO₃)₂ + 2 KI → PbI₂↓ (Golden Crystals)",note:"Dissolves on heating >70 °C and recrystallizes."},{cat:"JEE Salt Analysis",name:"Silver Chloride White Precipitate",eq:"AgNO₃ + Cl⁻ → AgCl↓ (Curdy White)",note:"Confirms Cl⁻ anion; dissolves in NH₄OH."},{cat:"JEE Salt Analysis",name:"Silver Bromide Pale Yellow",eq:"AgNO₃ + KBr → AgBr↓ (Pale Yellow)",note:"Confirms Br⁻ anion."},{cat:"JEE Salt Analysis",name:"Silver Iodide Bright Yellow",eq:"AgNO₃ + KI → AgI↓ (Yellow)",note:"Confirms I⁻ anion; insoluble in NH₄OH."},{cat:"JEE Salt Analysis",name:"Silver Chromate Brick-Red",eq:"2 AgNO₃ + K₂CrO₄ → Ag₂CrO₄↓ (Brick Red)",note:"Used in Mohr titration endpoint."},{cat:"JEE Salt Analysis",name:"Sulfate Barium White Test",eq:"BaCl₂ + SO₄²⁻ → BaSO₄↓ (Dense White)",note:"Confirms SO₄²⁻; insoluble in conc. HCl."},{cat:"JEE Salt Analysis",name:"Barium Chromate Yellow",eq:"BaCl₂ + K₂CrO₄ → BaCrO₄↓ (Yellow)",note:"Confirms Ba²⁺ in Group V."},{cat:"JEE Salt Analysis",name:"Carbonate / Bicarbonate Effervescence",eq:"CO₃²⁻ / HCO₃⁻ + 2 H⁺ → H₂O + CO₂(g)↑",note:"Brisk colorless CO₂ effervescence."},{cat:"JEE Salt Analysis",name:"Limewater Milky Test",eq:"CO₃²⁻ + Ca(OH)₂ → CaCO₃↓ (Milky White)",note:"Confirms carbonate / CO₂."},{cat:"JEE Salt Analysis",name:"Sulfite SO₂ Evolution & KMnO₄ Bleach",eq:"SO₃²⁻ + 2 H⁺ → SO₂↑ + H₂O | SO₃²⁻ + MnO₄⁻ → Colorless",note:"Sulfite reduces purple permanganate & orange dichromate."},{cat:"JEE Salt Analysis",name:"Sulfide H₂S Rotten-Egg Gas Evolution",eq:"Na₂S + 2 HCl → 2 NaCl + H₂S(g)↑",note:"Turns Pb(NO₃)₂ black."},{cat:"JEE Salt Analysis",name:"Nitrite Brown NO₂ Evolution",eq:"2 NaNO₂ + 2 HCl → NO↑ + NO₂↑ (Brown) + H₂O",note:"Dilute acid releases brown fumes from NO₂⁻!"},{cat:"JEE Salt Analysis",name:"Nitrite + KI Starch-Blue Oxidation",eq:"2 NO₂⁻ + 2 I⁻ + 4 H⁺ → I₂ + 2 NO↑ + 2 H₂O",note:"Liberated I₂ turns Starch deep blue-black."},{cat:"JEE Salt Analysis",name:"Nickel(II) Hydroxide Apple-Green",eq:"NiSO₄ + 2 NaOH → Ni(OH)₂↓ (Apple Green)",note:"Group IV Ni²⁺ test."},{cat:"JEE Salt Analysis",name:"Nickel(II) Hexammine Violet-Blue",eq:"NiSO₄ + 6 NH₃ → [Ni(NH₃)₆]²⁺ (Violet-Blue)",note:"Complexation of Ni²⁺ with excess ammonia."},{cat:"JEE Salt Analysis",name:"Manganese(II) Hydroxide Buff-Brown",eq:"MnSO₄ + 2 NaOH → Mn(OH)₂↓ (Buff → Brown)",note:"Group IV Mn²⁺ precipitates."},{cat:"JEE Salt Analysis",name:"Zinc Hydroxide Amphoteric Dissolve",eq:"ZnSO₄ + 2 NaOH → Zn(OH)₂↓ (White) → [Zn(OH)₄]²⁻",note:"Soluble in excess NaOH."},{cat:"JEE Salt Analysis",name:"Aluminium Hydroxide Gelatinous White",eq:"AlCl₃ + 3 NH₄OH → Al(OH)₃↓ (Gelatinous White)",note:"Group III Al³⁺ confirmatory test."},{cat:"JEE Salt Analysis",name:"Iron(III) Hydroxide Reddish-Brown",eq:"FeCl₃ + 3 NaOH → Fe(OH)₃↓ (Red-Brown)",note:"Group III Fe³⁺ rust precipitate."},{cat:"JEE Salt Analysis",name:"Iron(II) Hydroxide Dirty-Green",eq:"FeSO₄ + 2 NaOH → Fe(OH)₂↓ (Dirty Green)",note:"Slowly oxidizes on air contact."},{cat:"JEE Salt Analysis",name:"Cobalt(II) Chloride Equilibrium Shift",eq:"[Co(H₂O)₆]²⁺ (Pink) + 4 Cl⁻ ⇌ [CoCl₄]²⁻ (Blue)",note:"Add HCl for blue; dilute with H₂O for pink!"},{cat:"Titrations & Redox",name:"Acid–Base Neutralization (Exothermic)",eq:"H⁺ + OH⁻ → H₂O  [ΔH = -57.3 kJ/mol]",note:"Sharp pH jump + heat release."},{cat:"Titrations & Redox",name:"Phenolphthalein Magenta Endpoint",eq:"HIn (Colorless, pH < 8.2) ↔ In⁻ (Magenta, pH ≥ 8.2)",note:"Standard +1/+2 titration indicator."},{cat:"Titrations & Redox",name:"Methyl Orange Acid-Base Shift",eq:"pH < 3.1 (Red) ↔ 3.1–4.4 (Orange) ↔ >4.4 (Yellow)",note:"Used for strong acid vs weak base (Na₂CO₃)."},{cat:"Titrations & Redox",name:"Universal Indicator Full pH Rainbow",eq:"pH 1 Red → 4 Orange → 7 Green → 10 Blue → 13 Violet",note:"Visual pH across 0–14 scale."},{cat:"Titrations & Redox",name:"KMnO₄ vs FeSO₄ Self-Titration",eq:"MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O",note:"JEE classic redox titration."},{cat:"Titrations & Redox",name:"KMnO₄ vs Oxalic Acid (Warm >55 °C)",eq:"2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ —[Δ]→ 2 Mn²⁺ + 10 CO₂↑",note:"Autocatalyzed by Mn²⁺ when warmed!"},{cat:"Titrations & Redox",name:"Chromate–Dichromate pH Equilibrium",eq:"2 CrO₄²⁻ (Yellow) + 2 H⁺ ⇌ Cr₂O₇²⁻ (Orange) + H₂O",note:"Reversible with acid/base (JEE Inorganic)."},{cat:"Titrations & Redox",name:"Chromium Pentoxide Butterfly Blue (CrO₅)",eq:"Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → 2 CrO₅ (Deep Blue) + 5 H₂O",note:"Famous JEE Advanced peroxide complex!"},{cat:"Titrations & Redox",name:"Chemical Chameleon (KMnO₄ + NaOH + Glucose)",eq:"MnO₄⁻ (Purple) → MnO₄²⁻ (Green) → MnO₂ (Gold-Brown)",note:"Watch manganese step through 3 oxidation states!"},{cat:"Titrations & Redox",name:"Blue Bottle (Glucose + NaOH + Methylene Blue)",eq:"MB (Blue) + Glucose → Colorless  |  Swirl [T] + O₂ → Blue",note:"Shake/swirl [T] to re-oxidize back to deep blue!"},{cat:"Titrations & Redox",name:"Iodine–Thiosulfate Iodometric Bleaching",eq:"I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻",note:"Foundation of iodometric titrations."},{cat:"Titrations & Redox",name:"Dichromate + KI Iodine Liberation",eq:"Cr₂O₇²⁻ + 6 I⁻ + 14 H⁺ → 2 Cr³⁺ + 3 I₂ + 7 H₂O",note:"Liberates brown I₂."},{cat:"Organic Tests",name:"Tollens Silver Mirror (Aldehyde)",eq:"C₆H₁₂O₆ + 2[Ag(NH₃)₂]⁺ + 3 OH⁻ —[Δ]→ 2 Ag(s)↓",note:"Heat >42 °C to deposit reflective silver mirror!"},{cat:"Organic Tests",name:"Fehling Brick-Red Cu₂O Test",eq:"R-CHO + 2 Cu²⁺ + 5 OH⁻ —[Δ]→ R-COO⁻ + Cu₂O↓ (Red)",note:"Distinguishes aldehydes/reducing sugars."},{cat:"Organic Tests",name:"Iodoform Yellow Crystals (Methyl Ketone)",eq:"CH₃COCH₃ / C₂H₅OH + I₂ + NaOH → CHI₃↓ (Yellow)",note:"Confirms CH₃-CO- or CH₃-CH(OH)- group."},{cat:"Organic Tests",name:"Bromine Water + Phenol Tribromophenol",eq:"C₆H₅OH + 3 Br₂(aq) → 2,4,6-Tribromophenol↓ (White)",note:"Instant decolorization + white precipitate."},{cat:"Organic Tests",name:"Neutral FeCl₃ + Phenol Violet Complex",eq:"6 C₆H₅OH + FeCl₃ → [Fe(OC₆H₅)₆]³⁻ (Deep Violet)",note:"Classic +2 organic phenol test."},{cat:"Organic Tests",name:"Ethanol Oxidation by Acidified Dichromate",eq:"3 C₂H₅OH + Cr₂O₇²⁻ + 8 H⁺ → 3 CH₃CHO + 2 Cr³⁺ (Green)",note:"Orange Cr(VI) reduces to emerald Cr(III)."},{cat:"Organic Tests",name:"Iodine–Starch Helix Complex",eq:"I₂ + Amylose Starch → Deep Blue-Black Complex",note:"Sensitive indicator for trace iodine."},{cat:"Energetic & Metals",name:"Lithium + Water Crimson Fizz",eq:"2 Li + 2 H₂O → 2 LiOH + H₂↑ + Crimson Spark",note:"Group 1 reactivity series (#1)."},{cat:"Energetic & Metals",name:"Sodium + Water Golden Burst",eq:"2 Na + 2 H₂O → 2 NaOH + H₂↑ + Golden Flash",note:"Group 1 reactivity series (#2)."},{cat:"Energetic & Metals",name:"Potassium + Water Lilac Ignition",eq:"2 K + 2 H₂O → 2 KOH + H₂↑ + Lilac Explosion",note:"Most vigorous Group 1 metal demo!"},{cat:"Energetic & Metals",name:"Thermite (Fe₂O₃ + Al + Mg Fuse) >80 °C",eq:"Fe₂O₃ + 2 Al —[Δ]→ 2 Fe(l) + Al₂O₃ + 3000K Spark Shower",note:"Place in Crucible & heat on Bunsen Burner!"},{cat:"Energetic & Metals",name:"KMnO₄ + Glycerol Spontaneous Flame",eq:"14 KMnO₄(s) + 4 C₃H₅(OH)₃ → Fire + Steam + Mn₂O₃",note:"Self-igniting hypergolic oxidation!"},{cat:"Energetic & Metals",name:"KClO₃ + Sucrose Oxidation Plume",eq:"8 KClO₃ + C₁₂H₂₂O₁₁ —[Δ]→ 8 KCl + 12 CO₂↑ + Lilac Plume",note:"Heat >68 °C on Bunsen Burner."},{cat:"Energetic & Metals",name:"Saltpeter Sugar Smoke Bomb (KNO₃ + Sucrose)",eq:"KNO₃(s) + Sucrose —[Δ]→ Dense White Smoke Plume",note:"Heat on Bunsen/Hotplate >75 °C."},{cat:"Energetic & Metals",name:"Aluminium + Iodine Vapor Eruption",eq:"2 Al + 3 I₂ —[H₂O]→ 2 AlI₃ + Dense Violet I₂ Vapor",note:"Water triggers instant purple vapor + sparks."},{cat:"Energetic & Metals",name:"Ammonium Dichromate Volcano",eq:"(NH₄)₂Cr₂O₇ —[Δ]→ Cr₂O₃ (Green Ash) + N₂↑ + Sparks",note:"Heat >82 °C for orange sparks & green ash."},{cat:"Energetic & Metals",name:"Catalytic Elephant Toothpaste (H₂O₂ + KI/MnO₂)",eq:"2 H₂O₂(30%) → 2 H₂O + O₂↑ + Hot Foam Column",note:"Vigorous oxygen foam eruption."},{cat:"Energetic & Metals",name:"Calcium Carbide Acetylene Burst",eq:"CaC₂ + 2 H₂O → C₂H₂(g)↑ + Ca(OH)₂↓ + Flash",note:"Miners carbide lamp chemistry."},{cat:"Energetic & Metals",name:"Copper + Conc. Nitric Acid NO₂ Plume",eq:"Cu + 4 HNO₃ → Cu(NO₃)₂ (Green-Blue) + 2 NO₂↑ (Brown)",note:"Run inside Walk-In Fume Hood!"},{cat:"Energetic & Metals",name:"Mg / Zn + Acid Hydrogen Effervescence",eq:"Mg / Zn + 2 HCl → MCl₂ + H₂↑ + Heat",note:"Exothermic hydrogen evolution."},{cat:"Energetic & Metals",name:"Aluminium Amphoteric NaOH Reaction",eq:"2 Al + 2 NaOH + 6 H₂O → 2 Na[Al(OH)₄] + 3 H₂↑",note:"Proves Al is amphoteric (JEE classic)."},{cat:"Titrations & Redox",name:"Iodine Clock Reaction",eq:"H₂O₂ + 2 I⁻ + 2 H⁺ → I₂ + 2 H₂O  |  S₂O₃²⁻ Delay → Blue-Black",note:"Wait ~3 s while colorless S₂O₃²⁻ depletes, then snaps jet-black with Starch!"},{cat:"Titrations & Redox",name:"Copper–Silver Nitrate Displacement Tree",eq:"Cu(s) + 2 AgNO₃ → Cu(NO₃)₂(Blue) + 2 Ag(s)↓",note:"Classic electrochemical series single-displacement metal crystals."},{cat:"Organic Tests",name:"Fischer Esterification (Ethyl Acetate)",eq:"CH₃COOH + C₂H₅OH —[H₂SO₄, Δ]→ CH₃COOC₂H₅ + H₂O",note:"Heat >58 °C with acid catalyst for sweet fruity ester synthesis."},{cat:"Energetic & Metals",name:"Ghost Ammonium Chloride Smoke",eq:"HCl(aq) + NH₃(aq) → NH₄Cl(s) (Dense White Aerosol)",note:"Produces instant billowing white ammonium chloride vapor cloud!"},{cat:"Energetic & Metals",name:"Emerald / Crimson Fire Beaker",eq:"C₂H₅OH + CuCl₂ / SrCl₂ —[Δ]→ Spectral Fire Torch",note:"Heat Ethanol + Metal Salt on Bunsen/Hotplate >62 °C for colored fire!"},{cat:"JEE Salt Analysis",name:"Artificial Blood Vanishing Mask",eq:"[Fe(SCN)]²⁺ (Red) + 3 C₂O₄²⁻ → [Fe(C₂O₄)₃]³⁻ (Clear)",note:"Oxalate ligand displaces SCN⁻, instantly bleaching red Fe(SCN)²⁺ colorless."},{cat:"Energetic & Metals",name:"Zinc + Sulfur Rocket Propellant Flash",eq:"Zn(s) + S(s) —[Δ >68 °C]→ ZnS(s) + Green-Blue Rocket Flash",note:"Amateur rocketry solid propellant reaction inside Crucible."},{cat:"Energetic & Metals",name:"Magnesium + Superheated Steam Ignition",eq:"Mg(s) + H₂O(g) —[Δ >88 °C]→ MgO(s) + H₂↑ + UV Flash",note:"Burning Mg reduces water directly to magnesium oxide & hydrogen gas!"},{cat:"Titrations & Redox",name:"KMnO₄ + FeSO₄ Redox Permanganometry",eq:"MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ (Colorless) + 5 Fe³⁺ + 4 H₂O",note:"Self-indicating volumetric titration (+2 CBSE / JEE practical)."},{cat:"JEE Salt Analysis",name:"Nitrate Brown Ring Test (NO₃⁻)",eq:"[Fe(H₂O)₆]²⁺ + NO → [Fe(H₂O)₅(NO)]²⁺ (Brown Ring Junction)",note:"Add freshly prepared FeSO₄ + Nitrate salt + H₂SO₄ for classic brown ring!"}],Ro=[{category:"JEE Qualitative Analysis",items:[{id:"fe_kscn",title:"Fe³⁺ Blood-Red Thiocyanate Test",equation:"FeCl₃(aq) + 3 KSCN(aq) → [Fe(SCN)(H₂O)₅]²⁺ + 3 KCl",steps:"Dispense Iron(III) Chloride into a beaker or test tube, then add Potassium Thiocyanate (KSCN). An instant deep blood-red complex confirms Fe³⁺.",arSteps:[{text:"Dispense Iron(III) Chloride (FeCl₃) into a beaker",targetReagent:"FeCl3"},{text:"Add Potassium Thiocyanate (KSCN) to confirm Fe³⁺",targetReagent:"KSCN"}]},{id:"cr_butterfly",title:"Chromium Pentoxide Blue Butterfly (CrO₅)",equation:"Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → 2 CrO₅ (Deep Blue) + 5 H₂O",steps:"Mix Potassium Dichromate + H₂SO₄ in a beaker, then add 30% Hydrogen Peroxide (H₂O₂) to form the vivid deep-blue CrO₅ peroxide complex!",arSteps:[{text:"Dispense Potassium Dichromate (K₂Cr₂O₇) into a beaker",targetReagent:"K2Cr2O7"},{text:"Acidify with Sulfuric Acid (H₂SO₄)",targetReagent:"H2SO4"},{text:"Add 30% Hydrogen Peroxide (H₂O₂) for blue CrO₅!",targetReagent:"H2O2"}]},{id:"ba_so4",title:"Sulfate (SO₄²⁻) Confirmation via BaCl₂",equation:"BaCl₂(aq) + CuSO₄(aq) → BaSO₄(s)↓ + CuCl₂(aq)",steps:"Dispense Copper(II) Sulfate into a beaker, then add Barium Chloride (BaCl₂). Dense white BaSO₄ crystals precipitate immediately.",arSteps:[{text:"Dispense Copper(II) Sulfate (CuSO₄) into a beaker",targetReagent:"CuSO4"},{text:"Add Barium Chloride (BaCl₂) for white BaSO₄↓",targetReagent:"BaCl2"}]},{id:"co_eq",title:"Cobalt(II) Chloride Equilibrium Shift",equation:"[Co(H₂O)₆]²⁺ (Pink) + 4 Cl⁻ ⇌ [CoCl₄]²⁻ (Blue) + 6 H₂O",steps:"Pour pink Cobalt(II) Chloride into a flask, then add Hydrochloric Acid (HCl) to drive equilibrium toward deep blue [CoCl₄]²⁻.",arSteps:[{text:"Pour Cobalt(II) Chloride (CoCl₂) into a flask",targetReagent:"CoCl2"},{text:"Add Hydrochloric Acid (HCl) to shift equilibrium blue",targetReagent:"HCl"}]},{id:"cu_nh3",title:"Copper(II) Tetraammine & UV-Vis Scan",equation:"[Cu(H₂O)₆]²⁺ + 4 NH₃(aq) → [Cu(NH₃)₄]²⁺ (Royal Sapphire)",steps:"Pour Copper(II) Sulfate into a beaker, add Aqueous Ammonia (NH₄OH) for sapphire-blue [Cu(NH₃)₄]²⁺, then scan on the UV-Vis Spectrophotometer!",arSteps:[{text:"Dispense Copper(II) Sulfate (CuSO₄) into a beaker",targetReagent:"CuSO4"},{text:"Add Aqueous Ammonia (NH₄OH) for sapphire complex",targetReagent:"NH3"},{text:"Place vessel on UV-Vis Spectrophotometer & scan [E]",targetEquip:"spectro"}]},{id:"flame_test",title:"Atomic Emission Flame Spectroscopy",equation:"Li⁺ Crimson | Sr²⁺ Red | Na⁺ Gold | Ba²⁺ Green | Cu²⁺ Emerald | K⁺ Lilac",steps:"Pick up the Platinum Flame Loop [E], coat it with SrCl₂ / CuSO₄ / BaCl₂ [F], ignite the Bunsen Burner [E], and hold the loop in the flame [F]!",arSteps:[{text:"Pick up the Platinum Flame Test Loop [E]",targetKind:"flameloop"},{text:"Aim at Strontium Chloride (SrCl₂) & press [F]",targetReagent:"SrCl2"},{text:"Ignite Bunsen Burner [E] & press [F] to see crimson flame",targetEquip:"bunsen"}]},{id:"brown_ring",title:"Nitrate Brown Ring Test (NO₃⁻)",equation:"NO₃⁻ + 3 Fe²⁺ + 4 H⁺ + [Fe(H₂O)₆]²⁺ → [Fe(H₂O)₅(NO)]²⁺ (Brown Ring)",steps:"Combine Lead(II) Nitrate or KNO₃ with Iron(II) Sulfate (FeSO₄) in a test tube, then add Sulfuric Acid (H₂SO₄) to form the signature deep brown ring!",arSteps:[{text:"Dispense Lead(II) Nitrate Pb(NO₃)₂ into a vessel",targetReagent:"PbNO3"},{text:"Add Iron(II) Sulfate (FeSO₄)",targetReagent:"FeSO4"},{text:"Carefully pour Sulfuric Acid (H₂SO₄) to form Brown Ring!",targetReagent:"H2SO4"}]}]},{category:"+1 / +2 Practicals & Titrations",items:[{id:"hcl_naoh",title:"Acid–Base Titration (Phenolphthalein)",equation:"HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)   [ΔH = -57.3 kJ/mol]",steps:"Add HCl + Phenolphthalein to a Titration Flask. Place it under the NaOH Burette and drip NaOH [E] until the vivid magenta endpoint appears at pH > 8.2.",arSteps:[{text:"Dispense Hydrochloric Acid (HCl) into a flask",targetReagent:"HCl"},{text:"Add Phenolphthalein indicator into the same flask",targetReagent:"Phenolphthalein"},{text:"Place flask under NaOH Burette & drip [E] to pink endpoint",targetEquip:"burette"}]},{id:"golden_rain",title:"Golden Rain Crystallization (PbI₂)",equation:"Pb(NO₃)₂(aq) + 2 KI(aq) → PbI₂(s)↓ + 2 KNO₃(aq)",steps:"Mix Lead(II) Nitrate with Potassium Iodide in a beaker. Shimmering golden PbI₂ crystals swirl and settle! Spin in the Centrifuge or heat >70 °C!",arSteps:[{text:"Dispense Lead(II) Nitrate Pb(NO₃)₂ into a beaker",targetReagent:"PbNO3"},{text:"Add Potassium Iodide (KI) to form Golden Rain PbI₂↓",targetReagent:"KI"},{text:"Place on Centrifuge & press [E] to separate crystals",targetEquip:"centrifuge"}]},{id:"kmno4_oxalic",title:"JEE KMnO₄ vs Oxalic Acid Titration",equation:"2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ —[Δ]→ 2 Mn²⁺ + 10 CO₂↑ + 8 H₂O",steps:"Pour Oxalic Acid (H₂C₂O₄) + H₂SO₄ into a flask, warm on the Hotplate (>50 °C), and titrate with purple KMnO₄ until self-indicator decolorization!",arSteps:[{text:"Pour Oxalic Acid (H₂C₂O₄) into a flask",targetReagent:"H2C2O4"},{text:"Acidify with Sulfuric Acid (H₂SO₄)",targetReagent:"H2SO4"},{text:"Warm flask on Hotplate (>50 °C) & titrate with KMnO₄",targetEquip:"hotplate"}]},{id:"chameleon",title:"Chemical Chameleon (Mn Oxidation States)",equation:"MnO₄⁻ (Purple) → MnO₄²⁻ (Green) → MnO₂ (Gold-Brown)",steps:"Mix D-Glucose + NaOH in a beaker, then add KMnO₄. Watch manganese step rapidly through violet, emerald green, and golden amber!",arSteps:[{text:"Dispense D-Glucose into a beaker",targetReagent:"Glucose"},{text:"Add Sodium Hydroxide (NaOH)",targetReagent:"NaOH"},{text:"Add Potassium Permanganate (KMnO₄) to trigger color shift",targetReagent:"KMnO4"}]},{id:"rainbow_ph",title:"Universal Indicator Full pH Rainbow",equation:"pH 1 Red ↔ pH 4 Orange ↔ pH 7 Green ↔ pH 10 Blue ↔ pH 13 Violet",steps:"Add Universal Indicator + HCl to a 500 mL beaker, then slowly titrate or pour NaOH step-by-step to watch every color of the pH rainbow!",arSteps:[{text:"Dispense Hydrochloric Acid (HCl) into a beaker",targetReagent:"HCl"},{text:"Add Universal pH Indicator (vivid crimson red)",targetReagent:"UniversalInd"},{text:"Gradually add NaOH [F] or use Burette to sweep rainbow!",targetReagent:"NaOH"}]},{id:"cryo_gold",title:"Cryo-Chilled Golden Rain Crystal Snow",equation:"PbI₂(aq, Hot >70 °C) —[Cryo -2 °C]→ PbI₂(s)↓ Shimmering Flakes",steps:"Mix Pb(NO₃)₂ + KI in a beaker, place on the Peltier Cryo Chiller (-2 °C) [E] to trigger sparkling golden crystal precipitation!",arSteps:[{text:"Dispense Lead(II) Nitrate Pb(NO₃)₂ into a beaker",targetReagent:"PbNO3"},{text:"Add Potassium Iodide (KI)",targetReagent:"KI"},{text:"Cool on Peltier Cryo Chiller (-2 °C) [E] for crystal snow!",targetEquip:"chiller"}]},{id:"blood_magic",title:"Fake Blood & Oxalate Vanishing Trick",equation:"Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺ (Red) —[C₂O₄²⁻]→ [Fe(C₂O₄)₃]³⁻ (Clear)",steps:"Synthesize deep artificial blood with FeCl₃ + KSCN, then add Oxalic Acid (H₂C₂O₄) to snap the red complex completely clear!",arSteps:[{text:"Dispense Iron(III) Chloride (FeCl₃) into a beaker",targetReagent:"FeCl3"},{text:"Add Potassium Thiocyanate (KSCN) for fake blood",targetReagent:"KSCN"},{text:"Add Oxalic Acid (H₂C₂O₄) to vanish the blood red!",targetReagent:"H2C2O4"}]}]},{category:"Organic & Analytical Chemistry",items:[{id:"tollens",title:"Tollens Silver Mirror Test (Aldehyde)",equation:"C₆H₁₂O₆ + 2[Ag(NH₃)₂]⁺ + 3 OH⁻ —[Δ]→ 2 Ag(s)↓ + NH₃",steps:"Mix D-Glucose with Tollens Reagent in a beaker, then heat on the Hotplate or Bunsen Burner (>42 °C) to coat the vessel with metallic silver!",arSteps:[{text:"Dispense D-Glucose into a beaker",targetReagent:"Glucose"},{text:"Add Tollens Reagent [Ag(NH₃)₂]⁺",targetReagent:"Tollens"},{text:"Warm beaker on Hotplate or Bunsen Burner (>42 °C)",targetEquip:"hotplate"}]},{id:"phenol_fecl3",title:"Phenol Identification (Neutral FeCl₃ & Br₂)",equation:"6 C₆H₅OH + FeCl₃ → Violet Complex  |  C₆H₅OH + 3 Br₂ → White ↓",steps:"Test Phenol Solution with Iron(III) Chloride for a vivid violet complex, or with Bromine Water for white 2,4,6-tribromophenol precipitate!",arSteps:[{text:"Dispense Phenol Solution into a test tube/beaker",targetReagent:"Phenol"},{text:"Add Iron(III) Chloride (FeCl₃) for violet complex",targetReagent:"FeCl3"}]},{id:"blue_bottle",title:'Oscillating "Blue Bottle" Redox Clock',equation:"MB (Blue) + Glucose/OH⁻ → Colorless  |  Swirl [T] + O₂ → Blue",steps:"Mix Glucose + NaOH + Methylene Blue in a flask. It turns colorless on standing; press [T] to swirl/oxygenate and snap it back to deep sapphire blue!",arSteps:[{text:"Pour D-Glucose into a flask",targetReagent:"Glucose"},{text:"Add Sodium Hydroxide (NaOH)",targetReagent:"NaOH"},{text:"Add Methylene Blue Indicator & swirl [T]!",targetReagent:"MethyleneBlue"}]},{id:"fehling",title:"Fehling Reducing Sugar Test (Brick-Red Cu₂O)",equation:"R-CHO + 2 Cu²⁺ + 5 OH⁻ —[Δ]→ R-COO⁻ + Cu₂O(s)↓ + 3 H₂O",steps:"Mix D-Glucose with Fehling Solution A+B and warm >45 °C on the Hotplate or Bunsen Burner to precipitate brick-red Cu₂O!",arSteps:[{text:"Dispense D-Glucose into a beaker",targetReagent:"Glucose"},{text:"Add Fehling Solution A+B",targetReagent:"FehlingA"},{text:"Heat on Hotplate or Bunsen Burner (>45 °C)",targetEquip:"hotplate"}]}]},{category:"Energetic & Dramatic Demos (Fume Hood)",items:[{id:"thermite",title:"Thermite Crucible Ignition (Fe₂O₃ + Al + Mg)",equation:"Fe₂O₃(s) + 2 Al(s) —[Mg Fuse, Δ]→ 2 Fe(l) + Al₂O₃ + Spark Shower",steps:"Add Iron(III) Oxide (Fe₂O₃) + Aluminium Powder + Magnesium Ribbon into a Porcelain Crucible, place on the Bunsen Ring Stand, and ignite [E] for an incandescent spark shower!",arSteps:[{text:"Pick up a Porcelain Crucible or Hood beaker",targetKind:"vessel"},{text:"Add Iron(III) Oxide (Fe₂O₃)",targetReagent:"Fe2O3"},{text:"Add Aluminium Powder (Al) & Magnesium Ribbon (Mg)",targetReagent:"AlPowder"},{text:"Place on Bunsen Ring Stand & ignite [E]!",targetEquip:"bunsen"}]},{id:"alkali_k",title:"Potassium Metal + Water Lilac Explosion",equation:"2 K(s) + 2 H₂O(l) → 2 KOH(aq) + H₂(g)↑ + Lilac Fireball",steps:"Engage Fume Hood fan [E]! Fill a 500 mL beaker with DI Water + Phenolphthalein, then drop Potassium Metal (K) for an instant lilac spark burst and magenta KOH!",arSteps:[{text:"Turn ON a Fume Hood exhaust fan [E]",targetEquip:"fumehood"},{text:"Pour Deionized Water (H₂O) into a Hood beaker",targetReagent:"H2O"},{text:"Drop Potassium Metal (K) for lilac ignition!",targetReagent:"KMetal"}]},{id:"kmno4_glycerin",title:"KMnO₄ + Glycerol Spontaneous Flame",equation:"14 KMnO₄(s) + 4 C₃H₅(OH)₃ → 7 K₂CO₃ + 7 Mn₂O₃ + Steam + Fire",steps:"Place solid KMnO₄ Crystals in a Fume Hood crucible/beaker and pour Glycerol to trigger spontaneous roaring flames & steam!",arSteps:[{text:"Add KMnO₄ Solid Crystals into a crucible or beaker",targetReagent:"KMnO4Solid"},{text:"Pour Glycerol onto the crystals!",targetReagent:"Glycerin"}]},{id:"al_iodine",title:"Aluminium + Iodine Violet Vapor Eruption",equation:"2 Al(s) + 3 I₂(s) —[H₂O cat.]→ 2 AlI₃ + Purple I₂ Plume + Sparks",steps:"Combine Aluminium Powder + Iodine Crystals in a Hood beaker, then add DI Water as catalyst to unleash billowing purple iodine vapor and sparks!",arSteps:[{text:"Add Aluminium Powder (Al) into a Hood beaker",targetReagent:"AlPowder"},{text:"Add Iodine Crystals (I₂)",targetReagent:"IodineSolid"},{text:"Add Deionized Water (H₂O) to trigger purple vapor!",targetReagent:"H2O"}]},{id:"smoke_bomb",title:"Saltpeter + Sugar Smoke Plume (KNO₃)",equation:"KNO₃(s) + C₁₂H₂₂O₁₁(s) —[Δ]→ K₂CO₃ + N₂↑ + Dense White Smoke",steps:"Combine Potassium Nitrate (KNO₃) + Sucrose in a crucible/beaker and heat on the Bunsen Burner (>75 °C) for a massive billowing white smoke cloud!",arSteps:[{text:"Add Potassium Nitrate KNO₃(s) to a vessel",targetReagent:"KNO3Solid"},{text:"Add Sucrose Crystals",targetReagent:"Sucrose"},{text:"Heat on Bunsen Ring Stand [E]!",targetEquip:"bunsen"}]},{id:"elephant_toothpaste",title:'Catalytic Oxygen Foam ("Elephant Toothpaste")',equation:"2 H₂O₂(30%) —[I⁻ / MnO₂]→ 2 H₂O + O₂(g)↑ + Overflowing Foam",steps:"Pour 30% Hydrogen Peroxide into a 500 mL beaker or tall cylinder and add MnO₂ or KI catalyst for an overflowing oxygen foam column!",arSteps:[{text:"Pour 30% Hydrogen Peroxide (H₂O₂) into a large vessel",targetReagent:"H2O2"},{text:"Add MnO₂ or KI catalyst for foam eruption!",targetReagent:"MnO2"}]},{id:"volcano",title:"Ammonium Dichromate Chemical Volcano",equation:"(NH₄)₂Cr₂O₇(s) —[Δ]→ Cr₂O₃(s) (Green Ash) + N₂↑ + Sparks",steps:"Put Ammonium Dichromate in a vessel on the Bunsen Ring Stand and ignite [E] to erupt incandescent sparks and green Cr₂O₃ ash!",arSteps:[{text:"Add Ammonium Dichromate (NH₄)₂Cr₂O₇ to a vessel",targetReagent:"NH4Cr2O7"},{text:"Heat on Bunsen Ring Stand [E]!",targetEquip:"bunsen"}]},{id:"black_powder",title:"Classic Black Powder Deflagration",equation:"2 KNO₃ + S + 3 C —[Δ]→ K₂S + N₂↑ + 3 CO₂↑ + Flash & Smoke",steps:"Mix Potassium Nitrate (KNO₃) + Sulfur Powder + Charcoal inside a Fume Hood Crucible, place on the Bunsen Ring Stand, and ignite [E]!",arSteps:[{text:"Add Potassium Nitrate KNO₃(s) into a Crucible",targetReagent:"KNO3Solid"},{text:"Add Charcoal (C) & Sulfur Powder (S₈)",targetReagent:"Charcoal"},{text:"Place Crucible on Bunsen Ring Stand & ignite [E]!",targetEquip:"bunsen"}]},{id:"luminol_glow",title:"Luminol Electric-Blue Chemiluminescence",equation:"Luminol + H₂O₂ —[Cu²⁺ / Fe³⁺]→ 3-APA* → hν (425 nm Blue Glow)",steps:"Mix Luminol Reagent + 30% Hydrogen Peroxide (H₂O₂) + a splash of CuSO₄ or FeCl₃ catalyst to watch the solution emit brilliant cold blue chemiluminescence!",arSteps:[{text:"Dispense Luminol Reagent into a flask",targetReagent:"Luminol"},{text:"Add 30% Hydrogen Peroxide (H₂O₂)",targetReagent:"H2O2"},{text:"Add Copper(II) Sulfate (CuSO₄) catalyst for blue glow!",targetReagent:"CuSO4"}]},{id:"carbon_snake",title:"Dehydration Carbon Serpent (Sucrose + H₂SO₄)",equation:"C₁₂H₂₂O₁₁(s) + H₂SO₄ → 12 C(s) (Expanding Column) + 11 H₂O(g)↑",steps:"Add Sucrose Crystals to a beaker in the Fume Hood and pour Sulfuric Acid (H₂SO₄) to grow a steaming black carbon foam column!",arSteps:[{text:"Add Sucrose Crystals to a Hood beaker",targetReagent:"Sucrose"},{text:"Pour Sulfuric Acid (H₂SO₄) to erupt carbon foam!",targetReagent:"H2SO4"}]},{id:"iodine_clock",title:"Delayed Iodine Clock Oscillation Snap",equation:"H₂O₂ + 2 I⁻ + 2 H⁺ —[S₂O₃²⁻ + Starch]→ Sudden I₃⁻–Starch Blue-Black",steps:"Combine H₂SO₄ + KI + Na₂S₂O₃ + Starch + H₂O₂ in a beaker. Watch the clear solution hold steady for 3 seconds before snapping jet-black!",arSteps:[{text:"Dispense Potassium Iodide (KI) into a beaker",targetReagent:"KI"},{text:"Add Sodium Thiosulfate (Na₂S₂O₃) & Starch",targetReagent:"Na2S2O3"},{text:"Add Sulfuric Acid (H₂SO₄) & 30% H₂O₂ to start clock!",targetReagent:"H2O2"}]},{id:"nh4cl_smoke",title:"Ghost Smoke Cloud (HCl + NH₄OH)",equation:"HCl(aq) + NH₃(aq) → NH₄Cl(s) Dense White Aerosol Cloud",steps:"Pour Hydrochloric Acid (HCl) into a 500 mL beaker, then add Aqueous Ammonia (NH₄OH) to unleash thick white ammonium chloride fog!",arSteps:[{text:"Dispense Hydrochloric Acid (HCl) into a beaker",targetReagent:"HCl"},{text:"Add Aqueous Ammonia (NH₄OH) for white cloud!",targetReagent:"NH3"}]},{id:"green_fire",title:"Emerald Copper-Alcohol Fire Beaker",equation:"C₂H₅OH + CuCl₂ + O₂ —[Δ >62 °C]→ Emerald Green Spectral Flame",steps:"Mix Absolute Ethanol + Copper(II) Chloride (CuCl₂) in a beaker or crucible and heat on the Bunsen Burner or Hotplate for an intense green fire!",arSteps:[{text:"Pour Absolute Ethanol (C₂H₅OH) into a vessel",targetReagent:"Ethanol"},{text:"Add Copper(II) Chloride (CuCl₂) for copper ions",targetReagent:"CuCl2"},{text:"Heat on Bunsen Burner or Hotplate [E] to ignite!",targetEquip:"bunsen"}]},{id:"crimson_fire",title:"Strontium Crimson Fire Beaker",equation:"C₂H₅OH + SrCl₂ + O₂ —[Δ >62 °C]→ Deep Ruby Crimson Flame",steps:"Mix Absolute Ethanol + Strontium Chloride (SrCl₂) in a vessel and heat on the Bunsen Burner to burn with dazzling scarlet fireworks color!",arSteps:[{text:"Pour Absolute Ethanol (C₂H₅OH) into a vessel",targetReagent:"Ethanol"},{text:"Add Strontium Chloride (SrCl₂)",targetReagent:"SrCl2"},{text:"Heat on Bunsen Burner [E] to ignite crimson fire!",targetEquip:"bunsen"}]},{id:"zn_sulfur",title:"Zinc–Sulfur Rocket Propellant Flash",equation:"Zn(s) + S(s) —[Δ >68 °C]→ ZnS(s) + Green-Blue Rocket Flare",steps:"Add Zinc Granules + Sulfur Powder to the Porcelain Crucible inside the Fume Hood, then ignite on the Bunsen Burner!",arSteps:[{text:"Add Zinc Metal Granules (Zn) into the Crucible",targetReagent:"ZnGranules"},{text:"Add Sulfur Powder (S₈) into the same Crucible",targetReagent:"Sulfur"},{text:"Heat on Bunsen Burner [E] to trigger rocket flash!",targetEquip:"bunsen"}]},{id:"mg_steam",title:"Magnesium + Superheated Steam Ignition",equation:"Mg(s) + H₂O(g) —[Δ >88 °C]→ MgO(s) + H₂↑ + UV White Flash",steps:"Place Magnesium Ribbon + Deionized Water in a beaker and heat above 88 °C on the Bunsen Burner or Hotplate for an intense white flash!",arSteps:[{text:"Pour Deionized Water (H₂O) into a beaker",targetReagent:"H2O"},{text:"Add Magnesium Ribbon (Mg)",targetReagent:"MgRibbon"},{text:"Heat >88 °C on Bunsen Burner [E] to ignite!",targetEquip:"bunsen"}]}]}],Ta=[{id:"ms_fecl3",label:"Mystery Sample α",reagentId:"FeCl3",cation:"Fe³⁺",anion:"Cl⁻",hint:"Test with KSCN (Blood-Red), K₄[Fe(CN)₆] (Prussian Blue), and AgNO₃ (White AgCl↓)."},{id:"ms_cuso4",label:"Mystery Sample β",reagentId:"CuSO4",cation:"Cu²⁺",anion:"SO₄²⁻",hint:"Test with NH₄OH (Sapphire Complex), BaCl₂ (White BaSO₄↓), and Bunsen Flame (Emerald Green)."},{id:"ms_pbno3",label:"Mystery Sample γ",reagentId:"PbNO3",cation:"Pb²⁺",anion:"NO₃⁻",hint:"Test with KI (Golden Rain PbI₂↓), K₂CrO₄ (Chrome Yellow), and Na₂S (Black PbS↓)."},{id:"ms_baCl2",label:"Mystery Sample δ",reagentId:"BaCl2",cation:"Ba²⁺",anion:"Cl⁻",hint:"Test with CuSO₄/H₂SO₄ (White BaSO₄↓), AgNO₃ (AgCl↓), and Flame Loop (Apple Green)."},{id:"ms_cocl2",label:"Mystery Sample ε",reagentId:"CoCl2",cation:"Co²⁺",anion:"Cl⁻",hint:"Add conc. HCl to shift Pink → Deep Blue [CoCl₄]²⁻, and test Cl⁻ with AgNO₃."},{id:"ms_na2co3",label:"Mystery Sample ζ",reagentId:"Na2CO3",cation:"Na⁺",anion:"CO₃²⁻",hint:"Test with HCl (CO₂↑ effervescence), Limewater (Milky CaCO₃↓), and Flame Loop (Golden Yellow)."}],Rl=[{id:"ar_visor",title:"Augmented Chemist",desc:"Equip the Northwind AI Smart Glasses",xp:50},{id:"first_flame",title:"Ignition Sequence",desc:"Ignite a Bunsen Burner",xp:40},{id:"precision_mass",title:"Milligram Precision",desc:"Weigh a vessel on the Analytical Balance",xp:50},{id:"titration_pro",title:"Endpoint Maestro",desc:"Reach the Phenolphthalein magenta endpoint",xp:100},{id:"golden_rain",title:"Alchemist’s Gold",desc:"Precipitate Golden Rain PbI₂ crystals",xp:90},{id:"jee_fe3",title:"JEE Analyst",desc:"Confirm Fe³⁺ with blood-red [Fe(SCN)]²⁺",xp:80},{id:"cr_butterfly",title:"Blue Butterfly",desc:"Synthesize deep-blue Chromium Pentoxide CrO₅",xp:110},{id:"chameleon_master",title:"Chameleon Chemist",desc:"Observe KMnO₄ step through multiple colors",xp:100},{id:"flame_spec",title:"Spectrum Hunter",desc:"Perform an atomic emission Flame Test",xp:75},{id:"silver_mirror",title:"Silver Mirror Artisan",desc:"Reduce Tollens Reagent to metallic Ag↓",xp:110},{id:"spectro_scan",title:"Beer–Lambert Explorer",desc:"Scan a sample on the UV-Vis Spectrophotometer",xp:80},{id:"centrifuge_spin",title:"6,000 RPM",desc:"Separate a precipitate in the Centrifuge",xp:70},{id:"thermite_forge",title:"Thermite Forge",desc:"Ignite a high-temperature Thermite reaction",xp:150},{id:"energetic_blast",title:"Thermochemical Daredevil",desc:"Trigger an energetic flash or smoke plume",xp:120},{id:"mystery_solver",title:"Unknown Salt Detective",desc:"Correctly identify a Mystery JEE Salt",xp:140},{id:"journal_author",title:"Lab Chronicler",desc:"Save an observation in your Lab Journal",xp:60}];function Fs(s,{tintHex:e=2502717,strength:t=.2,roughBoost:n=.14,scale:i=2.8,sharpness:o=2.4}={}){const a=new Ie(e),r=`slope_mask_${e.toString(16)}_${t.toFixed(2)}_${n.toFixed(2)}_${i.toFixed(1)}`;return s.customProgramCacheKey=()=>r,s.onBeforeCompile=l=>{l.uniforms.uSlopeTint={value:a},l.uniforms.uSlopeStrength={value:t},l.uniforms.uSlopeRoughBoost={value:n},l.uniforms.uSlopeScale={value:i},l.uniforms.uSlopeSharpness={value:o},l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
         roughnessFactor = clamp(roughnessFactor + _upR * uSlopeRoughBoost * (0.55 + 0.45 * _rN), 0.08, 0.98);`)},s.needsUpdate=!0,s}function mv(s){const e=new $d;e.background=new Ie(725015);const t=new Me({color:1449256,side:on}),n=new w(new oe(20,8,16),t);n.position.set(0,2.5,0),e.add(n);const i=new w(new Qe(20,16),new Me({color:1119775}));i.rotation.x=-Math.PI/2,i.position.y=-1.49,e.add(i);const o=new Me({color:new Ie(1.05,.98,.88)});for(const u of[-6,-2,2,6])for(const f of[-4,2.5]){const x=new w(new Qe(1.8,.55),o);x.rotation.x=Math.PI/2,x.position.set(u,6.45,f),e.add(x)}const a=new Me({color:new Ie(.32,.62,.88)}),r=new w(new Qe(9,2.2),a);r.rotation.y=Math.PI/2,r.position.set(-9.92,2.6,0),e.add(r);const l=new w(new Qe(8,1.8),new Me({color:new Ie(.28,.31,.36)}));l.rotation.y=-Math.PI/2,l.position.set(9.92,2.6,0),e.add(l);const c=new w(new Qe(6,1.6),new Me({color:new Ie(.22,.38,.48)}));c.position.set(-1.5,2.7,-7.92),e.add(c);const h=new Ml(s);h.compileEquirectangularShader();const d=h.fromScene(e,.04);return h.dispose(),d.texture}function gv(s){const e=new $e,t=[],n=`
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
  `,o=(c,h,d)=>{const u={uColor:{value:new Ie(c)},uIntensity:{value:h},uTime:{value:0},uSeed:{value:d}};return t.push(u),new Wt({uniforms:u,vertexShader:n,fragmentShader:i,transparent:!0,depthWrite:!1,blending:Ln,side:At})},a=new Q(.55,2.05,3.6,20,1,!0);let r=.7;for(const[c,h]of[[-3,0],[3,0],[-3,6],[3,6],[0,-6]]){const d=new w(a,o(15853266,.032,r));d.position.set(c,2.38,h),d.renderOrder=6,e.add(d),r+=1.9}const l=new Q(.85,2.35,6.2,20,1,!0);for(const c of[-3.2,0,3.2]){const h=new w(l,o(5417192,.048,r));h.position.set(-10.35,1.85,c),h.rotation.z=-1.16,h.renderOrder=6,e.add(h),r+=2.3}return s.add(e),{group:e,update:c=>{for(const h of t)h.uTime.value=c},setVisible:c=>{e.visible=c}}}function xv(s=.038,e=.145,t=3718648){const n=new Q(s,s,e,12,1,!1),i={uTime:{value:0},uColor:{value:new Ie(t)},uCoreColor:{value:new Ie(14742270)},uIntensity:{value:1},uRadius:{value:s},uHeight:{value:e}},o=new Wt({uniforms:i,vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:Ln,side:on}),a=new w(n,o);return a.renderOrder=8,{mesh:a,uniforms:i,setColor:r=>{i.uColor.value.setHex(r),i.uCoreColor.value.setHex(r===3718648?14742270:16775149)},update:r=>{i.uTime.value=r}}}function vv(s=.095){const e=new sn(s,24,24),t={uTime:{value:0},uColorA:{value:new Ie(959977)},uColorB:{value:new Ie(8246268)},uRadius:{value:s}},n=new Wt({uniforms:t,vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:Ln}),i=new w(e,n);return i.renderOrder=7,{mesh:i,update:o=>{t.uTime.value=o}}}class Lt{constructor(e,t,{castShadow:n=!1,receiveShadow:i=!1}={}){this.geometry=e,this.material=t,this.castShadow=n,this.receiveShadow=i,this.items=[]}add(e,t=null,n=null,i=null){this.items.push({pos:e,rot:t,scale:n,colorHex:i})}build(e){if(this.items.length===0)return null;const t=new Kd(this.geometry,this.material,this.items.length);t.castShadow=this.castShadow,t.receiveShadow=this.receiveShadow;const n=new kt,i=new Ie;for(let o=0;o<this.items.length;o++){const a=this.items[o];n.position.set(a.pos[0],a.pos[1],a.pos[2]),a.rot?n.rotation.set(a.rot[0],a.rot[1],a.rot[2]):n.rotation.set(0,0,0),a.scale?n.scale.set(a.scale[0],a.scale[1],a.scale[2]):n.scale.set(1,1,1),n.updateMatrix(),t.setMatrixAt(o,n.matrix),a.colorHex!=null&&(i.setHex(a.colorHex),t.setColorAt(o,i))}return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.computeBoundingSphere(),e.add(t),t}}function yv(s,e,t){const n=new oe(24.8,.045,.045),i=new oe(.028,.36,.028),o=new Lt(n,t),a=new Lt(i,e);for(const h of[-7.6,-2.5,2.5,7.6]){o.add([0,4.06,h]),o.add([0,3.82,h]);for(let d=-11.2;d<=11.2;d+=1.4)a.add([d,3.94,h],[0,0,d%2.8<1.4?.56:-.56])}o.build(s),a.build(s);const r=(h,d,u=.022)=>{const f=new Zs(h.map(m=>new E(m[0],m[1],m[2]))),x=new Bi(f,28,u,8,!1),v=new ee({color:d,roughness:.38,metalness:.65}),p=new w(x,v);return s.add(p),p};r([[-10.4,1.55,-9.45],[-10.4,3.74,-9.45],[-4,3.74,-9.45],[3.6,3.74,-9.45],[10.2,3.74,-9.45]],3359061,.024),r([[-10.85,1.55,-9.45],[-10.85,3.68,-9.45],[-6,3.68,-9.45],[0,3.68,-5.2],[0,3.68,.1]],1467700,.022),r([[-11.3,1.55,-9.45],[-11.3,3.62,-9.45],[6.9,3.62,-9.45]],10033947,.02),r([[0,3.86,-8.8],[0,3.86,.1],[0,3.86,4.4]],223649,.02);const l=new Ct(.032,.006,6,12),c=new Lt(l,new ee({color:11569990,roughness:.34,metalness:.8}));for(let h=-10;h<=10;h+=2.5)c.add([h,3.74,-9.45],[0,Math.PI/2,0]);c.build(s)}function Dt(s,e){const t=document.createElement("canvas");return t.width=s,t.height=e,t}function _v(){const e=Dt(512,512),t=Dt(512,512),n=Dt(512,512),i=e.getContext("2d"),o=t.getContext("2d"),a=n.getContext("2d");i.fillStyle="#242b36",i.fillRect(0,0,512,512),o.fillStyle="#b4b4b4",o.fillRect(0,0,512,512),a.fillStyle="#888888",a.fillRect(0,0,512,512);for(let h=0;h<4800;h++){const d=Math.random()*512,u=Math.random()*512,f=.8+Math.random()*2.2,x=30+Math.floor(Math.random()*30);i.fillStyle=`rgb(${x},${x+5},${x+11})`,i.fillRect(d,u,f,f);const v=152+Math.floor(Math.random()*58);o.fillStyle=`rgb(${v},${v},${v})`,o.fillRect(d,u,f,f);const p=115+Math.floor(Math.random()*28);a.fillStyle=`rgb(${p},${p},${p})`,a.fillRect(d,u,f,f)}i.strokeStyle="rgba(12, 16, 22, 0.72)",i.lineWidth=3,o.strokeStyle="#d0d0d0",o.lineWidth=4,a.strokeStyle="#282828",a.lineWidth=5;for(const h of[0,512/2])for(const d of[i,o,a])d.beginPath(),d.moveTo(h,0),d.lineTo(h,512),d.moveTo(0,h),d.lineTo(512,h),d.stroke();const r=new Rt(e);r.wrapS=r.wrapT=Zt,r.repeat.set(13,10),r.colorSpace=Mt,r.anisotropy=4;const l=new Rt(t);l.wrapS=l.wrapT=Zt,l.repeat.set(13,10);const c=new Rt(n);return c.wrapS=c.wrapT=Zt,c.repeat.set(13,10),{map:r,roughnessMap:l,bumpMap:c}}function Sv(){const e=Dt(512,512),t=Dt(512,512),n=Dt(512,512),i=e.getContext("2d"),o=t.getContext("2d"),a=n.getContext("2d");i.fillStyle="#151b24",i.fillRect(0,0,512,512),o.fillStyle="#bdbdbd",o.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);for(let h=0;h<4800;h++){const d=Math.random()*512,u=Math.random()*512,f=1+Math.random()*2.2,x=17+Math.floor(Math.random()*19);i.fillStyle=`rgb(${x},${x+5},${x+12})`,i.fillRect(d,u,f,f);const v=166+Math.floor(Math.random()*52);o.fillStyle=`rgb(${v},${v},${v})`,o.fillRect(d,u,f,f);const p=114+Math.floor(Math.random()*26);a.fillStyle=`rgb(${p},${p},${p})`,a.fillRect(d,u,f,f)}i.strokeStyle="rgba(7, 10, 14, 0.7)",i.lineWidth=2,i.strokeRect(1,1,510,510);const r=new Rt(e);r.wrapS=r.wrapT=Zt,r.repeat.set(5,2),r.colorSpace=Mt;const l=new Rt(t);l.wrapS=l.wrapT=Zt,l.repeat.set(5,2);const c=new Rt(n);return c.wrapS=c.wrapT=Zt,c.repeat.set(5,2),{map:r,roughnessMap:l,bumpMap:c}}function Mv(){const e=Dt(256,256),t=Dt(256,256),n=e.getContext("2d"),i=t.getContext("2d");n.fillStyle="#1b222c",n.fillRect(0,0,256,256),i.fillStyle="#808080",i.fillRect(0,0,256,256);for(let r=0;r<256;r++){const l=Math.sin(r*.25)*3+Math.random()*5,c=24+l,h=31+l*1.1,d=42+l*1.25;n.fillStyle=`rgb(${c},${h},${d})`,n.fillRect(0,r,256,1);const u=124+l*1.4;i.fillStyle=`rgb(${u},${u},${u})`,i.fillRect(0,r,256,1)}n.strokeStyle="rgba(56, 189, 248, 0.16)",n.lineWidth=3,n.strokeRect(4,4,248,248);const o=new Rt(e);o.wrapS=o.wrapT=Zt,o.colorSpace=Mt;const a=new Rt(t);return a.wrapS=a.wrapT=Zt,{map:o,bumpMap:a}}function bv(){const e=Dt(512,512),t=Dt(512,512),n=e.getContext("2d"),i=t.getContext("2d");n.fillStyle="#37404c",n.fillRect(0,0,512,512),i.fillStyle="#828282",i.fillRect(0,0,512,512);for(let r=0;r<4200;r++){const l=Math.random()*512,c=Math.random()*512,h=48+Math.floor(Math.random()*20);n.fillStyle=`rgb(${h},${h+6},${h+14})`,n.fillRect(l,c,2,2);const d=114+Math.floor(Math.random()*28);i.fillStyle=`rgb(${d},${d},${d})`,i.fillRect(l,c,2,2)}n.strokeStyle="rgba(20, 25, 32, 0.72)",n.lineWidth=4,i.strokeStyle="#303030",i.lineWidth=5;for(const r of[n,i])r.strokeRect(2,2,508,508),r.beginPath(),r.moveTo(512/2,0),r.lineTo(512/2,512),r.stroke();const o=new Rt(e);o.wrapS=o.wrapT=Zt,o.repeat.set(8,2),o.colorSpace=Mt;const a=new Rt(t);return a.wrapS=a.wrapT=Zt,a.repeat.set(8,2),{map:o,bumpMap:a}}function wv(){const e=Dt(512,512),t=Dt(512,512),n=e.getContext("2d"),i=t.getContext("2d");n.fillStyle="#202630",n.fillRect(0,0,512,512),i.fillStyle="#b4b4b4",i.fillRect(0,0,512,512);const o=128,a=64;for(let c=0;c<512;c+=a){const h=c/a%2*(o/2);for(let d=-o;d<512+o;d+=o){const u=34+Math.floor(Math.random()*10);n.fillStyle=`rgb(${u},${u+6},${u+14})`,n.fillRect(d+h+3,c+3,o-6,a-6)}}n.strokeStyle="#141920",n.lineWidth=3,i.strokeStyle="#303030",i.lineWidth=5;for(let c=0;c<512;c+=a){for(const d of[n,i])d.beginPath(),d.moveTo(0,c),d.lineTo(512,c),d.stroke();const h=c/a%2*(o/2);for(let d=h;d<=512;d+=o)for(const u of[n,i])u.beginPath(),u.moveTo(d,c),u.lineTo(d,c+a),u.stroke()}const r=new Rt(e);r.wrapS=r.wrapT=Zt,r.repeat.set(11,2.5),r.colorSpace=Mt;const l=new Rt(t);return l.wrapS=l.wrapT=Zt,l.repeat.set(11,2.5),{map:r,bumpMap:l}}function Ev(){const e=Dt(256,256),t=e.getContext("2d");t.fillStyle="#222833",t.fillRect(0,0,256,256),t.strokeStyle="#161b23",t.lineWidth=4,t.strokeRect(2,2,252,252);for(let i=0;i<600;i++)t.fillStyle="rgba(255,255,255,0.03)",t.fillRect(Math.random()*256,Math.random()*256,2,2);const n=new Rt(e);return n.wrapS=n.wrapT=Zt,n.repeat.set(14,11),n.colorSpace=Mt,n}function Cv(){const e=Dt(256,256),t=e.getContext("2d");t.fillStyle="#9aa6b5",t.fillRect(0,0,256,256);for(let i=0;i<256;i++){const o=138+Math.floor(Math.random()*26);t.fillStyle=`rgb(${o},${o+5},${o+10})`,t.fillRect(0,i,256,1)}const n=new Rt(e);return n.wrapS=n.wrapT=Zt,n.colorSpace=Mt,n}function Tv(){const s=Dt(1024,580),e=s.getContext("2d");e.fillStyle="#0e131b",e.fillRect(0,0,s.width,s.height),e.strokeStyle="#38bdf8",e.lineWidth=3,e.strokeRect(10,10,s.width-20,s.height-20),e.fillStyle="#e2e8f0",e.font="bold 30px Segoe UI, sans-serif",e.fillText("PERIODIC TABLE OF THE ELEMENTS",32,54),e.fillStyle="#94a3b8",e.font="15px Segoe UI, sans-serif",e.fillText("NORTHWIND STUDIO • ALCHEMIA IUPAC REFERENCE",34,78);const t=[[1,1,"H","#38bdf8"],[18,1,"He","#a78bfa"],[1,2,"Li","#ef4444"],[2,2,"Be","#f97316"],[13,2,"B","#eab308"],[14,2,"C","#22c55e"],[15,2,"N","#22c55e"],[16,2,"O","#22c55e"],[17,2,"F","#14b8a6"],[18,2,"Ne","#a78bfa"],[1,3,"Na","#ef4444"],[2,3,"Mg","#f97316"],[13,3,"Al","#06b6d4"],[14,3,"Si","#eab308"],[15,3,"P","#22c55e"],[16,3,"S","#22c55e"],[17,3,"Cl","#14b8a6"],[18,3,"Ar","#a78bfa"],[1,4,"K","#ef4444"],[2,4,"Ca","#f97316"],[3,4,"Sc","#3b82f6"],[4,4,"Ti","#3b82f6"],[5,4,"V","#3b82f6"],[6,4,"Cr","#3b82f6"],[7,4,"Mn","#3b82f6"],[8,4,"Fe","#3b82f6"],[9,4,"Co","#3b82f6"],[10,4,"Ni","#3b82f6"],[11,4,"Cu","#3b82f6"],[12,4,"Zn","#3b82f6"],[13,4,"Ga","#06b6d4"],[14,4,"Ge","#eab308"],[15,4,"As","#eab308"],[16,4,"Se","#22c55e"],[17,4,"Br","#14b8a6"],[18,4,"Kr","#a78bfa"],[1,5,"Rb","#ef4444"],[2,5,"Sr","#f97316"],[3,5,"Y","#3b82f6"],[4,5,"Zr","#3b82f6"],[5,5,"Nb","#3b82f6"],[6,5,"Mo","#3b82f6"],[7,5,"Tc","#3b82f6"],[8,5,"Ru","#3b82f6"],[9,5,"Rh","#3b82f6"],[10,5,"Pd","#3b82f6"],[11,5,"Ag","#3b82f6"],[12,5,"Cd","#3b82f6"],[13,5,"In","#06b6d4"],[14,5,"Sn","#06b6d4"],[15,5,"Sb","#eab308"],[16,5,"Te","#eab308"],[17,5,"I","#14b8a6"],[18,5,"Xe","#a78bfa"],[1,6,"Cs","#ef4444"],[2,6,"Ba","#f97316"],[3,6,"La","#60a5fa"],[4,6,"Hf","#3b82f6"],[5,6,"Ta","#3b82f6"],[6,6,"W","#3b82f6"],[7,6,"Re","#3b82f6"],[8,6,"Os","#3b82f6"],[9,6,"Ir","#3b82f6"],[10,6,"Pt","#3b82f6"],[11,6,"Au","#3b82f6"],[12,6,"Hg","#3b82f6"],[13,6,"Tl","#06b6d4"],[14,6,"Pb","#06b6d4"],[15,6,"Bi","#06b6d4"],[16,6,"Po","#eab308"],[17,6,"At","#14b8a6"],[18,6,"Rn","#a78bfa"],[1,7,"Fr","#ef4444"],[2,7,"Ra","#f97316"],[3,7,"Ac","#818cf8"],[4,7,"Rf","#3b82f6"],[5,7,"Db","#3b82f6"],[6,7,"Sg","#3b82f6"],[7,7,"Bh","#3b82f6"],[8,7,"Hs","#3b82f6"],[9,7,"Mt","#3b82f6"],[10,7,"Ds","#3b82f6"],[11,7,"Rg","#3b82f6"],[12,7,"Cn","#3b82f6"],[13,7,"Nh","#06b6d4"],[14,7,"Fl","#06b6d4"],[15,7,"Mc","#06b6d4"],[16,7,"Lv","#06b6d4"],[17,7,"Ts","#14b8a6"],[18,7,"Og","#a78bfa"]],n=50,i=56,o=38,a=104;let r=1;for(const[c,h,d,u]of t){const f=o+(c-1)*(n+3),x=a+(h-1)*(i+3);e.fillStyle="#18202c",e.fillRect(f,x,n,i),e.strokeStyle=u,e.lineWidth=2,e.strokeRect(f,x,n,i),e.fillStyle="#94a3b8",e.font="10px Consolas, monospace",e.fillText(String(r++),f+4,x+13),e.fillStyle="#f8fafc",e.font="bold 20px Segoe UI, sans-serif",e.fillText(d,f+10,x+38)}const l=new Rt(s);return l.colorSpace=Mt,l}function Av(){const s=Dt(960,560),e=s.getContext("2d");e.fillStyle="#0e131b",e.fillRect(0,0,s.width,s.height),e.strokeStyle="#10b981",e.lineWidth=3,e.strokeRect(10,10,s.width-20,s.height-20),e.fillStyle="#34d399",e.font="bold 26px Segoe UI, sans-serif",e.fillText("JEE / +1 / +2 QUALITATIVE SALT ANALYSIS & FLAME CHART",30,52);const t=[["Cation / Anion","Confirmatory Reagent","Observation","#38bdf8"],["Fe³⁺ (Group III)","KSCN  or  K₄[Fe(CN)₆]","Blood-Red [Fe(SCN)]²⁺  |  Prussian Blue","#f87171"],["Cu²⁺ (Group II)","Excess NH₄OH (NH₃)","Deep Sapphire [Cu(NH₃)₄]²⁺ Complex","#60a5fa"],["Pb²⁺ (Group I/II)","KI (aq)","Golden Yellow PbI₂↓ (Dissolves >70 °C)","#facc15"],["SO₄²⁻ (Anion)","BaCl₂ (aq)","Dense White BaSO₄↓ (Insoluble in HCl)","#f1f5f9"],["CO₃²⁻ (Anion)","Dil. HCl + Limewater","Brisk CO₂↑ + Milky CaCO₃↓","#cbd5e1"],["Cl⁻ / I⁻ (Halides)","AgNO₃ (aq)","White AgCl↓  |  Yellow AgI↓","#fde047"],["Aldehyde / Sugar","Tollens / Fehling + Δ","Silver Mirror Ag↓  |  Brick-Red Cu₂O↓","#fb923c"],["Ethanol (R-OH)","K₂Cr₂O₇ + H₂SO₄","Orange Cr(VI) → Emerald Cr³⁺","#34d399"],["Flame Tests","Pt Wire Loop / Bunsen","Li⁺ Crimson • Na⁺ Gold • Ba²⁺ Green • Cu²⁺ Emerald","#fbbf24"]];let n=96;for(let o=0;o<t.length;o++){const[a,r,l,c]=t[o];e.fillStyle=o===0?"rgba(56, 189, 248, 0.14)":o%2===0?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.22)",e.fillRect(28,n,s.width-56,42),e.fillStyle=c,e.font=o===0?"bold 17px Segoe UI, sans-serif":"bold 16px Consolas, monospace",e.fillText(a,40,n+27),e.fillStyle="#e2e8f0",e.fillText(r,275,n+27),e.fillStyle="#a7f3d0",e.fillText(l,535,n+27),n+=45}const i=new Rt(s);return i.colorSpace=Mt,i}const Sr=new Map;function Rv(s){if(Sr.has(s.id))return Sr.get(s.id);const e=Dt(512,256),t=e.getContext("2d");t.fillStyle="#c4cdd6",t.fillRect(0,0,512,256);const n=s.kind==="acid"?"#b91c1c":s.kind==="base"?"#1d4ed8":s.kind==="oxidizer"?"#b45309":s.kind==="indicator"?"#0f766e":s.kind==="organic"?"#0369a1":"#047857";t.fillStyle=n,t.fillRect(0,0,512,34),t.fillStyle="#ffffff",t.font="bold 17px Segoe UI, sans-serif",t.fillText("ALCHEMIA ANALYTICAL GRADE",16,23),t.fillStyle="#0f172a",t.font="bold 40px Segoe UI, sans-serif",t.fillText(s.formula,18,90),t.fillStyle="#334155",t.font="bold 21px Segoe UI, sans-serif",t.fillText(s.name,18,126),t.fillStyle="#475569",t.font="18px Consolas, monospace",t.fillText(`Molarity: ${s.molarity} M  |  ρ: ${s.density} g/mL`,18,165),t.fillText(`Nominal pH: ${s.pH.toFixed(1)}`,18,196);const[i,o,a]=(s.hazard||"0-0-0").split("-"),r=438,l=148,c=28,h=(u,f,x,v)=>{t.save(),t.translate(r+u,l+f),t.rotate(Math.PI/4),t.fillStyle=x,t.fillRect(-c/2,-c/2,c,c),t.strokeStyle="#0f172a",t.lineWidth=2,t.strokeRect(-c/2,-c/2,c,c),t.restore(),t.fillStyle=x==="#facc15"?"#0f172a":"#ffffff",t.font="bold 18px Consolas, monospace",t.textAlign="center",t.fillText(v,r+u,l+f+6),t.textAlign="left"};h(-21,0,"#2563eb",i),h(0,-21,"#dc2626",o),h(21,0,"#facc15",a),h(0,21,"#ffffff",""),t.strokeStyle="#94a3b8",t.lineWidth=4,t.strokeRect(2,2,508,252);const d=new Rt(e);return d.colorSpace=Mt,Sr.set(s.id,d),d}let mo=null;function Pv(){if(mo)return mo;const s=Dt(256,256),e=s.getContext("2d");e.clearRect(0,0,256,256),e.strokeStyle="rgba(255, 255, 255, 0.9)",e.fillStyle="rgba(255, 255, 255, 0.92)",e.font="bold 14px Consolas, monospace",e.lineWidth=2;for(let t=0;t<10;t++){const n=215-t*19,i=t%2===0;e.beginPath(),e.moveTo(86,n),e.lineTo(i?132:112,n),e.stroke(),i&&e.fillText(`${(t/2+1)*50}`,138,n+5)}return e.font="bold 12px Segoe UI, sans-serif",e.fillText("PYREX BORO 3.3",82,238),e.fillStyle="rgba(255, 255, 255, 0.34)",e.fillRect(190,92,52,80),e.strokeStyle="rgba(255, 255, 255, 0.65)",e.lineWidth=1.5,e.strokeRect(190,92,52,80),mo=new Rt(s),mo.colorSpace=Mt,mo}let go=null;function Iv(){if(go)return go;const s=Dt(256,256),e=s.getContext("2d");e.fillStyle="#3f4752",e.fillRect(0,0,256,256),e.strokeStyle="#94a3b8",e.lineWidth=2;for(let n=0;n<256;n+=10)e.beginPath(),e.moveTo(n,0),e.lineTo(n,256),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(256,n),e.stroke();const t=e.createRadialGradient(128,128,10,128,128,66);return t.addColorStop(0,"#f8fafc"),t.addColorStop(.85,"#cbd5e1"),t.addColorStop(1,"rgba(203,213,225,0)"),e.fillStyle=t,e.beginPath(),e.arc(128,128,66,0,Math.PI*2),e.fill(),go=new Rt(s),go.colorSpace=Mt,go}function gn(s=320,e=140){const t=Dt(s,e),n=t.getContext("2d"),i=new Rt(t);return i.colorSpace=Mt,{canvas:t,ctx:n,texture:i,update(o){o(n,s,e),i.needsUpdate=!0}}}let xo=null;function Lo(){if(xo)return xo;const s=Dt(256,128),e=s.getContext("2d");e.fillStyle="#1e293b",e.fillRect(0,0,256,128);for(let t=14;t<118;t+=12)e.fillStyle="#090d14",e.fillRect(16,t,224,6),e.fillStyle="#475569",e.fillRect(16,t+6,224,1);return xo=new Rt(s),xo.colorSpace=Mt,xo}const Mr=new Map;function jn(s,e,t="#38bdf8",n=["START","ZERO","MODE"]){const i=`${s}|${e}|${t}|${n.join(",")}`;if(Mr.has(i))return Mr.get(i);const o=Dt(512,160),a=o.getContext("2d");a.fillStyle="#0b1220",a.fillRect(0,0,512,160),a.strokeStyle="#334155",a.lineWidth=4,a.strokeRect(2,2,508,156),a.fillStyle=t,a.fillRect(14,14,484,5),a.fillStyle="#f8fafc",a.font="bold 20px Segoe UI, sans-serif",a.fillText(s,18,44),a.fillStyle="#94a3b8",a.font="bold 13px Consolas, monospace",a.fillText(e,18,66),n.forEach((l,c)=>{const h=18+c*118;a.fillStyle=c===0?t:"#1e293b",a.fillRect(h,94,104,44),a.strokeStyle="#475569",a.lineWidth=2,a.strokeRect(h,94,104,44),a.fillStyle=c===0?"#040914":"#e2e8f0",a.font="bold 15px Consolas, monospace",a.fillText(l,h+14,122)}),a.fillStyle="#22c55e",a.beginPath(),a.arc(478,116,8,0,Math.PI*2),a.fill();const r=new Rt(o);return r.colorSpace=Mt,Mr.set(i,r),r}let vo=null;function Ov(){if(vo)return vo;const s=Dt(128,128),e=s.getContext("2d"),t=e.createRadialGradient(64,64,6,64,64,62);return t.addColorStop(0,"rgba(0, 0, 0, 0.72)"),t.addColorStop(.48,"rgba(0, 0, 0, 0.36)"),t.addColorStop(.82,"rgba(0, 0, 0, 0.09)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128),vo=new Rt(s),vo.colorSpace=Mt,vo}function Lv(s,e){s.environment=mv(e),s.environmentIntensity=.58,s.background=new Ie(988446),s.fog=new Xl(1120290,.011);const t=[],n=[],i=[],o=[],a=(te,ce,Ce,ge)=>t.push({minX:te,maxX:ce,minZ:Ce,maxZ:ge}),r=(te,ce,Ce,ge,Ye,vt)=>n.push({name:te,minX:ce,maxX:Ce,minZ:ge,maxZ:Ye,y:vt}),l=new Qx(13161699,2765892,1.08);s.add(l);const c=new nv(16183268,1.24);c.position.set(4.5,8.2,5.2),c.castShadow=!0,c.shadow.mapSize.set(2048,2048),c.shadow.camera.near=.5,c.shadow.camera.far=28,c.shadow.camera.left=-12.5,c.shadow.camera.right=12.5,c.shadow.camera.top=11.5,c.shadow.camera.bottom=-11.5,c.shadow.bias=-3e-4,c.shadow.normalBias=.025,s.add(c);for(const[te,ce,Ce,ge]of[[-6.5,3.95,-3.5,4.6],[6.5,3.95,-3.5,4.6],[0,3.95,4.8,4.4],[10.2,3.65,-.5,3.4],[-3.4,3.45,-7.8,3.6]]){const Ye=new Ea(15788511,ge,28,1);Ye.position.set(te,ce,Ce),s.add(Ye)}const h=_v(),d=Fs(new ee({map:h.map,roughnessMap:h.roughnessMap,bumpMap:h.bumpMap,bumpScale:.012,roughness:.86,metalness:.06}),{tintHex:1778220,strength:.14,roughBoost:.12,scale:.85,sharpness:2}),u=Sv(),f=Fs(new ee({map:u.map,roughnessMap:u.roughnessMap,bumpMap:u.bumpMap,bumpScale:.006,roughness:.92,metalness:.06}),{tintHex:2107443,strength:.18,roughBoost:.12,scale:2.4,sharpness:2.2}),x=Mv(),v=new ee({map:x.map,bumpMap:x.bumpMap,bumpScale:.006,roughness:.68,metalness:.08}),p=bv(),m=Fs(new ee({map:p.map,bumpMap:p.bumpMap,bumpScale:.01,roughness:.86,metalness:.04}),{tintHex:2831168,strength:.12,roughBoost:.08,scale:1.5,sharpness:2}),g=wv(),y=new ee({map:g.map,bumpMap:g.bumpMap,bumpScale:.014,roughness:.48,metalness:.06}),_=new ee({map:Ev(),roughness:.92,metalness:.02}),R=new ee({color:1975600,roughness:.64,metalness:.22}),A=Cv(),C=new ee({map:A,color:11187650,roughness:.36,metalness:.82}),I=new ee({color:12095302,roughness:.32,metalness:.85}),M=new ee({color:1317154,roughness:.48,metalness:.68}),S=new Mn({color:9289704,transparent:!0,opacity:.18,roughness:.06,metalness:.05,clearcoat:.9,reflectivity:.9,envMapIntensity:1,side:At,depthWrite:!1}),L=new w(new Qe(26.2,20.2),d);L.rotation.x=-Math.PI/2,L.receiveShadow=!0,s.add(L);const k=new w(new Qe(26.2,20.2),_);k.rotation.x=Math.PI/2,k.position.y=4.2,s.add(k);for(const te of[-5.2,3.8]){const ce=new w(new oe(23.5,.28,.52),C);ce.position.set(0,4.02,te),s.add(ce)}const B=new ee({color:9379615,roughness:.48,metalness:.52}),W=new w(new Q(.035,.035,24,10),B);W.rotation.z=Math.PI/2,W.position.set(0,3.92,-.8),s.add(W),yv(s,C,M);const X=new ee({color:15129284,emissive:15390901,emissiveIntensity:.56,roughness:.72}),q=new Lt(new oe(1.78,.05,.73),M),ie=new Lt(new oe(1.68,.04,.64),X);for(const te of[-9,-3,3,9])for(const ce of[-6,0,6])q.add([te,4.185,ce]),ie.add([te,4.172,ce]);q.build(s),ie.build(s);const $=(te,ce,Ce,ge,Ye,vt=0)=>{const Pt=new $e;Pt.position.set(Ce,ge,Ye),Pt.rotation.y=vt;const Vt=new w(new oe(te,ce-1.5,.18),m);Vt.position.y=1.5+(ce-1.5)/2,Vt.receiveShadow=!0,Pt.add(Vt);const dn=new w(new oe(te,1.5,.2),y);dn.position.y=.75,dn.receiveShadow=!0,Pt.add(dn);const un=new w(new oe(te,.06,.23),C);un.position.y=1.5,Pt.add(un);const si=new w(new oe(te,.11,.24),M);si.position.y=.055,Pt.add(si),s.add(Pt)};$(26.2,4.2,0,0,-10.05,0),$(26.2,4.2,0,0,10.05,Math.PI),$(20.2,4.2,13.05,0,0,-Math.PI/2);const ue=new $e;ue.position.set(-13.05,0,0),ue.rotation.y=Math.PI/2;const xe=new w(new oe(20.2,1.4,.2),y);xe.position.y=.7,ue.add(xe);const Ae=new w(new oe(20.2,1.1,.2),m);Ae.position.y=3.65,ue.add(Ae);const qe=new w(new oe(5.1,1.7,.2),m);qe.position.set(-7.55,2.25,0),ue.add(qe);const lt=new w(new oe(5.1,1.7,.2),m);lt.position.set(7.55,2.25,0),ue.add(lt);const Z=new w(new oe(10,1.7,.04),S);Z.position.set(0,2.25,0),ue.add(Z);for(const te of[-5,-1.66,1.66,5]){const ce=new w(new oe(.07,1.72,.14),M);ce.position.set(te,2.25,0),ue.add(ce)}s.add(ue);const he=new w(new Qe(20.2,4.2),new ee({color:397342,emissive:664898,emissiveIntensity:.55}));he.rotation.y=Math.PI/2,he.position.set(-15.8,2.1,0),s.add(he);const ve=new Me({color:3718648}),z=new ee({color:12240079,roughness:.85,metalness:.08}),le=new Lt(new Q(.34,.36,.14,20),M),Le=new Lt(new Q(.28,.28,2.35,20),C),ze=new Lt(new sn(.28,20,10,0,Math.PI*2,0,Math.PI/2),z),ke=new Lt(new Ct(.29,.022,8,20),M),Y=new Lt(new Ct(.295,.008,6,20),ve),de=new Lt(new Q(.055,.065,.28,10),I),O=new Lt(new oe(.04,3.6,.08),ve);for(const te of[-6.2,-2.1,2.1,6.2])le.add([-14.6,.07,te]),Le.add([-14.6,1.32,te]),ze.add([-14.6,2.49,te]),ke.add([-14.6,2.18,te],[Math.PI/2,0,0]),Y.add([-14.6,1.95,te],[Math.PI/2,0,0]),de.add([-14.6,2.86,te]),O.add([-15.6,2.1,te]);[le,Le,ze,ke,Y,de,O].forEach(te=>te.build(s));const De=Tv(),ae=new w(new Qe(3,1.7),new ee({map:De,emissive:16777215,emissiveMap:De,emissiveIntensity:.34,roughness:.65}));ae.position.set(-5.8,2.6,-9.92),s.add(ae);const Te=new w(new oe(3.08,1.78,.04),M);Te.position.set(-5.8,2.6,-9.94),s.add(Te);const me=Av(),Ke=new w(new Qe(3,1.7),new ee({map:me,emissive:16777215,emissiveMap:me,emissiveIntensity:.34,roughness:.65}));Ke.position.set(-2,2.6,-9.92),s.add(Ke);const Re=new w(new oe(3.08,1.78,.04),M);Re.position.set(-2,2.6,-9.94),s.add(Re);const P=new Me({color:959977}),b=new ee({color:1579035,roughness:.56,metalness:.16}),U=new Lt(new oe(.18,.014,.032),C),J=new Lt(new oe(.014,.14,.032),C),se=new Lt(new oe(1,.48,.025),v),j=new Lt(new oe(1,.17,.025),v),Fe=new Lt(new Q(.18,.17,.055,16),b),ye=new Lt(new Q(.024,.028,.46,10),C),Pe=new Lt(new Ct(.14,.008,6,16),C),at=new Lt(new oe(.22,.022,.022),C),re=(te,ce,Ce,ge,Ye)=>{const vt=new $e;vt.position.set(ce,0,Ce);const Pt=new w(new oe(ge-.16,.09,Ye-.16),M);Pt.position.y=.045,vt.add(Pt);const Vt=new w(new oe(ge-.12,.014,Ye-.12),P);Vt.position.y=.082,vt.add(Vt);const dn=new w(new oe(ge-.08,.79,Ye-.08),R);dn.position.y=.485,dn.castShadow=!0,dn.receiveShadow=!0,vt.add(dn);const un=new w(new oe(ge,.055,Ye),f);un.position.y=.905,un.castShadow=!0,un.receiveShadow=!0,vt.add(un);const si=new w(new oe(ge+.014,.016,Ye+.014),C);si.position.y=.876,vt.add(si);const so=Math.max(2,Math.floor(ge/.95)),Si=(ge-.18)/so;for(let Fn=0;Fn<so;Fn++){const An=ce-ge/2+.09+Si*(Fn+.5);for(const xn of[-1,1]){const Hn=Ce+xn*((Ye-.065)/2);se.add([An,.36,Hn],null,[Si-.06,1,1]),j.add([An,.735,Hn],null,[Si-.06,1,1]),U.add([An,.735,Hn+xn*.016]),J.add([An+Si*.28,.48,Hn+xn*.016])}}if(ge>=6&&Ye>=1.4)for(const[Fn,An]of[[ce-ge*.28,Ce+Ye*.5+.34],[ce+ge*.26,Ce-Ye*.5-.34]]){Fe.add([Fn,.58,An]),ye.add([Fn,.34,An]),Pe.add([Fn,.22,An],[Math.PI/2,0,0]);for(let xn=0;xn<5;xn++){const Hn=xn/5*Math.PI*2;at.add([Fn+Math.cos(Hn)*.1,.04,An-Math.sin(Hn)*.1],[0,Hn,0])}}return s.add(vt),o.push({name:te,x:ce,z:Ce,w:ge,d:Ye,kind:"bench"}),a(ce-ge/2,ce+ge/2,Ce-Ye/2,Ce+Ye/2),r(te,ce-ge/2+.08,ce+ge/2-.08,Ce-Ye/2+.08,Ce+Ye/2-.08,.933),vt},Oe=(te,ce,Ce,ge)=>{for(const Pt of[-ge*.45,-ge*.15,ge*.15,ge*.45]){const Vt=new w(new oe(.05,.52,.08),M);Vt.position.set(ce+Pt,1.18,Ce),s.add(Vt)}const Ye=new w(new oe(ge,.032,.38),f);Ye.position.set(ce,1.44,Ce),Ye.castShadow=!0,Ye.receiveShadow=!0,s.add(Ye);for(const Pt of[-.18,.18]){const Vt=new w(new Q(.005,.005,ge,8),C);Vt.rotation.z=Math.PI/2,Vt.position.set(ce,1.505,Ce+Pt),s.add(Vt)}const vt=new w(new oe(ge-.2,.01,.04),new Me({color:3718648}));vt.position.set(ce,1.422,Ce),s.add(vt);for(const Pt of[ce-ge/2-.18,ce+ge/2+.18]){const Vt=new w(new Q(.02,.028,.14,12),C);Vt.position.set(Pt,1,Ce),s.add(Vt);const dn=new w(new oe(.045,.014,.014),I);dn.position.set(Pt,1.08,Ce),s.add(dn);const un=new w(new Q(.007,.01,.05,8),I);un.rotation.z=Pt<ce?Math.PI/3:-Math.PI/3,un.position.set(Pt+(Pt<ce?.025:-.025),1.04,Ce),s.add(un)}r(te,ce-ge/2+.06,ce+ge/2-.06,Ce-.16,Ce+.16,1.455)};re("Synthesis & Titration Island",0,.1,7.6,1.65),Oe("Central Reagent Riser",0,.1,6.6),re("Organic & Salt Analysis Island",0,4.4,7.6,1.55),Oe("Salts & Organic Riser",0,4.4,6.6),re("Analytical Instrumentation Bench",-3.4,-9.35,10.6,1.15),re("Prep & Glassware Bench",-12.35,-.5,1.15,10.5),re("Wet Sink Station",12.35,-.5,1.15,7.2),[se,j,U,J,Fe,ye,Pe,at].forEach(te=>te.build(s));const Ge=new $e;Ge.position.set(12.3,.933,-.5);const Xe=C,Ne=new ee({color:6583435,roughness:.24,metalness:.88}),rt=new w(new oe(.055,.125,.98),Xe);rt.position.set(-.315,.0625,0),Ge.add(rt);const nt=new w(new oe(.16,.125,.98),Xe);nt.position.set(.32,.0625,0),Ge.add(nt);const _t=new w(new oe(.58,.125,.06),Xe);_t.position.set(0,.0625,-.46),Ge.add(_t);const D=new w(new oe(.58,.125,.06),Xe);D.position.set(0,.0625,.46),Ge.add(D);const _e=new w(new oe(.58,.014,.86),new Mn({color:3359061,roughness:.12,metalness:.85,clearcoat:.75}));_e.position.set(-.02,.015,0),Ge.add(_e);const K=new w(new oe(.56,.004,.84),Ne);K.position.set(-.02,.023,0),Ge.add(K);const ne=new w(new Q(.048,.048,.008,18),C);ne.position.set(.08,.027,0),Ge.add(ne);const Ee=new w(new Q(.018,.018,.01,14),M);Ee.position.set(.08,.029,0),Ge.add(Ee),s.add(Ge);const be=new w(new oe(.032,.76,.96),M);be.position.set(12.94,1.72,-.5),s.add(be);const et=new w(new oe(.025,.7,.9),C);et.position.set(12.922,1.72,-.5),s.add(et);const Tt=new w(new oe(.09,.025,.92),C);Tt.position.set(12.89,1.35,-.5),s.add(Tt);const Gt=new Lt(new Q(.006,.009,.13,8),M);for(let te=0;te<3;te++)for(let ce=0;ce<4;ce++){const Ce=1.5+te*.2,ge=-.82+ce*.21;if(Gt.add([12.86,Ce,ge],[0,0,Math.PI/3.2]),te===1&&(ce===1||ce===2)||te===2&&ce===0){const Ye=new w(new di(.044,.11,16),S);Ye.rotation.z=-Math.PI*.72,Ye.position.set(12.82,Ce+.02,ge),s.add(Ye)}}Gt.build(s);const Ze=new $e;Ze.position.set(12.64,1.058,-.5);const ln=new w(new oe(.07,.016,.28),C);ln.position.set(0,.008,0),Ze.add(ln);const bn=new w(new Q(.018,.024,.28,14),C);bn.position.y=.14,Ze.add(bn);const to=new w(new Ct(.115,.015,10,20,Math.PI),C);to.position.set(-.115,.28,0),Ze.add(to);const no=new w(new Q(.013,.016,.05,12),C);no.position.set(-.23,.255,0),Ze.add(no);const $n=new w(new Q(.016,.015,.022,12),I);$n.position.set(-.23,.224,0),Ze.add($n);for(const[te,ce]of[[-.095,2450411],[.095,14427686]]){const Ce=new w(new Q(.014,.016,.055,10),C);Ce.position.set(0,.036,te),Ze.add(Ce);const ge=new w(new oe(.075,.01,.014),C);ge.position.set(-.028,.064,te),Ze.add(ge);const Ye=new w(new Q(.008,.008,.012,8),new Me({color:ce}));Ye.position.set(0,.066,te),Ze.add(Ye)}const vi=document.createElement("canvas");vi.width=64,vi.height=128;const Ui=vi.getContext("2d");Ui.fillStyle="rgba(186, 230, 253, 0.35)",Ui.fillRect(0,0,64,128);for(let te=0;te<18;te++)Ui.fillStyle=te%2===0?"rgba(255, 255, 255, 0.55)":"rgba(125, 211, 252, 0.42)",Ui.fillRect(te*11%60,te*19%100,3,28);const ei=new Rt(vi);ei.wrapS=ei.wrapT=Zt,ei.repeat.set(2,2);const ls=new Mn({color:14480639,map:ei,transparent:!0,opacity:.72,roughness:.04,metalness:.05,clearcoat:1,depthWrite:!1}),ti=new w(new Q(.011,.019,.325,14,6,!0),ls);ti.position.set(-.23,.058,0),ti.visible=!1,Ze.add(ti);const Kn=new w(new Q(.005,.009,.325,10),new Me({color:14743551,map:ei,transparent:!0,opacity:.85,depthWrite:!1}));Kn.position.set(-.23,.058,0),Kn.visible=!1,Ze.add(Kn);const cs=[],Do=new sn(.0055,6,6),Ha=new Me({color:14743551,transparent:!0,opacity:.88});for(let te=0;te<6;te++){const ce=new w(Do,Ha);ce.visible=!1,Ze.add(ce),cs.push({mesh:ce,phase:te/6,ox:(Math.random()-.5)*.012,oz:(Math.random()-.5)*.012})}const ni=new w(new qn(.025,.052,22),new Me({color:12248829,transparent:!0,opacity:.5,side:At,depthWrite:!1}));ni.rotation.x=-Math.PI/2,ni.position.set(-.23,-.098,0),ni.visible=!1,Ze.add(ni),s.add(Ze);const Bt={type:"faucet",name:"Deionized Water Wash Faucet",badge:"WATER SUPPLY",isOpen:!1,_splashTimer:0,_splashPos:new E(12.41,.962,-.5),mesh:Ze,getDetails:()=>`Status: ${Bt.isOpen?"RUNNING (2.4 L/min DI Water)":"CLOSED"}
Aim while holding a vessel and press [E] or [Q] to rinse clean.`,getActions:()=>["[E] Toggle Water / Rinse Vessel","[Q] Rinse Held Vessel"],interact:te=>{if(te.heldItem&&te.heldItem.mixture){te.heldItem.mixture.clear(),te.heldItem.updateVisuals(),We.playPour(),te.notify("Rinsed vessel clean with deionized water at the sink.");return}Bt.isOpen=!Bt.isOpen,ti.visible=Bt.isOpen,Kn.visible=Bt.isOpen,ni.visible=Bt.isOpen;for(const ce of cs)ce.mesh.visible=Bt.isOpen;We.setWaterRunning(Bt.isOpen,1),te.notify(`Sink water ${Bt.isOpen?"turned ON":"turned OFF"}.`)},update:(te,ce,Ce,ge)=>{if(!Bt.isOpen)return;ei.offset.y+=te*4.2;const Ye=.9+Math.sin(ce*38)*.12+Math.cos(ce*57)*.08;ti.scale.set(Ye,1,2-Ye),ti.rotation.y+=te*14,Kn.scale.set(.85+Math.cos(ce*44)*.18,1,.85+Math.sin(ce*44)*.18),ni.scale.setScalar(1+ce*2.4%1*2.1),ni.material.opacity=.58*(1-ce*2.4%1);for(const vt of cs)vt.phase=(vt.phase+te*3.8)%1,vt.mesh.position.set(-.23+vt.ox,.215-vt.phase*.31,vt.oz),vt.mesh.scale.set(.8,1.5+vt.phase*.8,.8);Bt._splashTimer+=te,ge&&Bt._splashTimer>=.07&&(Bt._splashTimer=0,ge.trigger("splash",Bt._splashPos,12248829,4),Math.random()<.4&&ge.trigger("ripple",Bt._splashPos,14742270,1))}};Ze.traverse(te=>{te.userData.entity=Bt}),i.push(Bt);const T=[],F=(te,ce,Ce)=>{const ge=new $e;ge.position.set(ce,0,Ce);const Ye=new w(new oe(2.6,.9,1.2),R);Ye.position.y=.45,Ye.castShadow=!0,ge.add(Ye);const vt=new w(new oe(2.54,.055,1.15),f);vt.position.y=.925,vt.receiveShadow=!0,ge.add(vt);const Pt=new ee({color:3884114,roughness:.55,metalness:.2}),Vt=new w(new oe(.1,2,1.15),Pt);Vt.position.set(-1.25,1.95,0),ge.add(Vt);const dn=new w(new oe(.1,2,1.15),Pt);dn.position.set(1.25,2/2+.95,0),ge.add(dn);const un=new w(new oe(2.5,2,.1),Pt);un.position.set(0,1.95,-.52),ge.add(un);const si=new w(new Q(.02,.02,2.4,10),C);si.rotation.z=Math.PI/2,si.position.set(0,.96,.56),ge.add(si);for(const ki of[1.22,1.95,2.6]){const Mi=new w(new oe(2.2,.045,.04),M);Mi.position.set(0,ki,-.46),ge.add(Mi)}const so=new w(new oe(.42,.03,.02),new Me({color:3718648}));so.position.set(0,2.98,.59),ge.add(so);const Si=new w(new oe(.11,.11,.012),new Me({color:16436245}));Si.rotation.z=Math.PI/4,Si.position.set(-1.12,2.68,.59),ge.add(Si);const Fn=new w(new oe(2.6,.6,1.2),R);Fn.position.set(0,3.22,0),ge.add(Fn);const An=new w(new Q(.24,.24,.72,14),C);An.position.set(0,3.8,-.15),ge.add(An);const xn=new w(new oe(2.38,.9,.03),S);xn.position.set(0,2.08,.55),ge.add(xn);const Hn=new w(new oe(2.36,.04,.05),M);Hn.position.set(0,-.45,0),xn.add(Hn);const Fc=new Ea(16773590,2.2,3.8);Fc.position.set(0,2.68,0),ge.add(Fc);const oo=new w(new oe(.17,.25,.07),M);oo.position.set(1.3,1.5,.54),ge.add(oo);const Ho=new w(new sn(.025,10,10),new ee({color:15680580,emissive:15680580,emissiveIntensity:1.4}));Ho.position.set(0,.05,.04),oo.add(Ho),s.add(ge),o.push({name:te,x:ce,z:Ce,w:2.6,d:1.2,kind:"hood"}),a(ce-1.32,ce+1.32,Ce-.62,Ce+.62),r(te,ce-1.12,ce+1.12,Ce-.44,Ce+.44,.955);const fn={type:"fumehood",equipKind:"fumehood",name:te,badge:"VENTILATION",fanOn:!1,sashOpen:!0,mesh:oo,getDetails:()=>`Exhaust Fan: ${fn.fanOn?"ACTIVE (120 FPM)":"STANDBY"}
Sash Position: ${fn.sashOpen?"RAISED":"LOWERED"}`,getActions:()=>["[E] Toggle Exhaust Fan & Sash"],interact:ki=>{fn.fanOn=!fn.fanOn,fn.sashOpen=!fn.fanOn,Ho.material.color.setHex(fn.fanOn?1096065:15680580),Ho.material.emissive.setHex(fn.fanOn?1096065:15680580);const Mi=document.getElementById("hud-hood-status");if(Mi){const Bo=T.some(bu=>bu.fanOn);Mi.textContent=Bo?"Hood: ACTIVE":"Hood: OFF",Mi.style.color=Bo?"#34d399":"#cbd5e1"}We.setHumLoop("hood",T.some(Bo=>Bo.fanOn),165,"lowpass",.035),ki.notify(`${te} exhaust ${fn.fanOn?"engaged & sash lowered":"turned off & sash raised"}.`)},update:ki=>{const Mi=fn.sashOpen?2.08:1.56;xn.position.y+=(Mi-xn.position.y)*Math.min(1,ki*6)}};return oo.traverse(ki=>{ki.userData.entity=fn}),i.push(fn),T.push(fn),fn},V=F("Chemical Fume Hood A",3.6,-9.35);F("Energetic Reactions Hood B",6.9,-9.35),F("Containment Fume Hood C",10.2,-9.35);const G=new w(new Qe(9.6,.065),new Me({color:16436245,side:At}));G.rotation.x=-Math.PI/2,G.position.set(6.9,.004,-8.52),s.add(G);const N=new $e;N.position.set(12,0,6.8);const fe=new ee({color:1409085,roughness:.35,metalness:.4}),we=new w(new Q(.032,.035,2.65,12),fe);we.position.y=1.325,N.add(we);const He=new w(new Q(.025,.025,.55,10),fe);He.rotation.z=Math.PI/2,He.position.set(-.27,2.55,0),N.add(He);const Ue=new w(new di(.14,.12,14),C);Ue.position.set(-.52,2.47,0),N.add(Ue);const Je=new w(new Q(.18,.12,.12,14),C);Je.position.set(-.22,1.02,0),N.add(Je);const tt=new w(new Ct(.06,.008,8,16),new ee({color:16436245,roughness:.3}));tt.position.set(-.48,2.05,0),N.add(tt);const Be=new w(new qn(.42,.52,28),new Me({color:16436245,side:At}));Be.rotation.x=-Math.PI/2,Be.position.set(-.42,.005,0),N.add(Be),s.add(N),a(11.65,12.35,6.5,7.1);const je={type:"equipment",equipKind:"shower",name:"Emergency Deluge Shower & Eyewash",badge:"SAFETY DELUGE",active:!1,_timer:0,_sprayPos:new E(11.48,2.38,6.8),mesh:N,getDetails:()=>`Status: ${je.active?"DELUGE ACTIVE":"STANDBY — Pull Ring to Test"}`,getActions:()=>["[E] Pull Emergency Shower Ring"],interact:te=>{je.active=!je.active,We.setWaterRunning(je.active,1.2),te.notify(`Emergency Safety Shower ${je.active?"ACTIVATED!":"shut off."}`,je.active?"warn":"info")},update:(te,ce,Ce,ge)=>{!je.active||!ge||(je._timer+=te,je._timer>=.06&&(je._timer=0,ge.trigger("splash",je._sprayPos,12248829,6)))}};N.traverse(te=>{te.userData.entity=je}),i.push(je);const xt=new $e;xt.position.set(2.05,0,-9.35);const bt=new w(new Q(.16,.16,.44,16),new ee({color:12766164,transparent:!0,opacity:.78,roughness:.62}));bt.position.y=.22,xt.add(bt);const jt=new w(new Q(.162,.162,.11,16),new Me({color:14427686}));jt.position.y=.24,xt.add(jt);const ut=new w(new di(.08,.1,14,1,!0),new ee({color:14427686,side:At}));ut.rotation.x=Math.PI,ut.position.y=.5,xt.add(ut),s.add(xt);const Ve=[{x:-10.4,color:1976635,label:"N2"},{x:-10.85,color:1467700,label:"O2"},{x:-11.3,color:10033947,label:"H2"}];for(const te of Ve){const ce=new $e;ce.position.set(te.x,0,-9.45);const Ce=new w(new Q(.14,.14,1.35,16),new ee({color:te.color,roughness:.35,metalness:.45}));Ce.position.y=.675,Ce.castShadow=!0,ce.add(Ce);const ge=new w(new sn(.14,14,10,0,Math.PI*2,0,Math.PI/2),new ee({color:te.color,roughness:.35,metalness:.45}));ge.position.y=1.35,ce.add(ge);const Ye=new w(new Q(.025,.028,.14,10),I);Ye.position.y=1.52,ce.add(Ye);const vt=new w(new Q(.04,.04,.025,12),C);vt.rotation.x=Math.PI/2,vt.position.set(.05,1.55,.03),ce.add(vt),s.add(ce)}a(-11.55,-10.15,-9.75,-9.15);const wn=gn(768,300),mt=(te="READY • PERFORM A REACTION TO VIEW TELEMETRY",ce="74 Reagents • 69+ Encyclopedia Reactions • JEE / +1 / +2 Suite")=>{wn.update((Ce,ge,Ye)=>{Ce.fillStyle="#09090b",Ce.fillRect(0,0,ge,Ye),Ce.strokeStyle="#dc2626",Ce.lineWidth=4,Ce.strokeRect(5,5,ge-10,Ye-10),Ce.fillStyle="#ef4444",Ce.font="bold 21px Consolas, monospace",Ce.fillText("NORTHWIND ALCHEMIA // LIVE REACTION TELEMETRY",24,42),Ce.fillStyle="#ffffff",Ce.font="bold 26px Segoe UI, sans-serif",Ce.fillText(te.slice(0,44),24,130),te.length>44&&Ce.fillText(te.slice(44,88),24,168),Ce.fillStyle="#a1a1aa",Ce.font="19px Consolas, monospace",Ce.fillText(ce.slice(0,62),24,248)})};mt();const cn=new w(new Qe(2.1,.86),new Me({map:wn.texture}));cn.position.set(1,2.65,-9.91),s.add(cn);const ii=new w(new oe(2.18,.94,.05),M);ii.position.set(1,2.65,-9.94),s.add(ii);const Ot=new $e;Ot.position.set(-3.45,.933,.58);const yi=new w(new oe(.24,.016,.12),M);yi.position.y=.008,Ot.add(yi);for(const te of[-.1,.1]){const ce=new w(new Q(.007,.007,.23,10),C);ce.position.set(te,.125,-.02),Ot.add(ce)}const wt=new w(new oe(.23,.014,.026),C);wt.position.set(0,.24,-.02),Ot.add(wt);const En=[165063,3718648,14427686,16053493];for(let te=0;te<4;te++){const ce=-.075+te*.05,Ce=new w(new Q(.009,.006,.14,10),new ee({color:En[te],roughness:.3}));Ce.position.set(ce,.19,0),Ot.add(Ce);const ge=new w(new di(.0045,.055,8),S);ge.rotation.x=Math.PI,ge.position.set(ce,.095,0),Ot.add(ge);const Ye=new w(new Q(.005,.005,.028,8),M);Ye.position.set(ce,.27,0),Ot.add(Ye)}const _i=new w(new oe(.11,.048,.075),new ee({color:165063,roughness:.25}));_i.position.set(0,.024,.12),Ot.add(_i),s.add(Ot);const hn=new Me({color:3718648}),Cn=new Lt(new oe(.3,4.2,.14),M),Tn=new Lt(new oe(.025,3.8,.015),hn);for(const te of[-9,-3,3,9])Cn.add([te,2.1,-10.04]),Tn.add([te,2.1,-9.965]),Cn.add([te,2.1,10.04]),Tn.add([te,2.1,9.965]);Cn.build(s),Tn.build(s);const io=new w(new oe(2.3,2.45,.14),M);io.position.set(0,1.225,9.96),s.add(io);const Su=new ee({color:2502976,roughness:.42,metalness:.3});for(const te of[-.54,.54]){const ce=new w(new oe(1.04,2.34,.08),Su);ce.position.set(te,1.18,9.91),s.add(ce);const Ce=new w(new oe(.28,.65,.095),S);Ce.position.set(te,1.56,9.91),s.add(Ce);const ge=new w(new oe(.75,.045,.06),C);ge.position.set(te,1.02,9.86),s.add(ge)}for(const[te,ce]of[[-2.5,.1],[2.4,.1],[-2.5,4.4],[2.4,4.4]]){const Ce=new w(new Q(.06,.06,1.5,10),M);Ce.position.set(te,3.42,ce),s.add(Ce);const ge=new w(new di(.22,.22,14,1,!0),C);ge.position.set(te,2.6,ce),s.add(ge)}const Fo=new $e;Fo.position.set(12.82,.85,5.4);const Mu=new w(new Q(.08,.08,.48,14),new ee({color:12131356,roughness:.3,metalness:.45}));Fo.add(Mu);const Pc=new w(new Q(.025,.03,.08,10),M);Pc.position.y=.27,Fo.add(Pc),s.add(Fo);const Ic=new w(new oe(.14,.44,.36),new ee({color:12766164,roughness:.65}));Ic.position.set(12.88,1.52,5.4),s.add(Ic);const Oc=new w(new oe(.15,.05,.16),new Me({color:14427686}));Oc.position.set(12.88,1.52,5.4),s.add(Oc);const Lc=new w(new oe(.15,.16,.05),new Me({color:14427686}));Lc.position.set(12.88,1.52,5.4),s.add(Lc);const Nc=gv(s),Dc=new w(new Q(.07,.088,.045,20),M);Dc.position.set(-.45,.956,-9.2),s.add(Dc);const Ba=new w(new Ct(.072,.005,6,20),new Me({color:3718648}));Ba.rotation.x=Math.PI/2,Ba.position.set(-.45,.978,-9.2),s.add(Ba);const Ua=vv(.095);return Ua.mesh.position.set(-.45,1.078,-9.2),s.add(Ua.mesh),{colliders:t,placeSurfaces:n,interactables:i,benchRects:o,keyLight:c,fumeHoodState:V,hoodStates:T,isAnyHoodActive:()=>T.some(te=>te.fanOn),faucetState:Bt,updateWallBoard:mt,setVolumetricVisible:te=>Nc.setVisible(te),update:(te,ce)=>{Nc.update(ce),Ua.update(ce)}}}class Yh{constructor(e,t,{blending:n,renderOrder:i=5,modeDefault:o=0}){this.capacity=t,this.cursor=0,this.modeDefault=o;const a=new zt;this.positions=new Float32Array(t*3),this.velocities=new Float32Array(t*3),this.colors=new Float32Array(t*3),this.meta=new Float32Array(t*4),this.extra=new Float32Array(t*4);for(let c=0;c<t;c++)this.meta[c*4]=-1e3,this.meta[c*4+1]=.001;this.posAttr=new nn(this.positions,3).setUsage(Ps),this.velAttr=new nn(this.velocities,3).setUsage(Ps),this.colAttr=new nn(this.colors,3).setUsage(Ps),this.metaAttr=new nn(this.meta,4).setUsage(Ps),this.extraAttr=new nn(this.extra,4).setUsage(Ps),a.setAttribute("position",this.posAttr),a.setAttribute("aVel",this.velAttr),a.setAttribute("aColor",this.colAttr),a.setAttribute("aMeta",this.metaAttr),a.setAttribute("aExtra",this.extraAttr),a.boundingSphere=new rs(new E(0,2,0),40),this.uniforms={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,1.35)}};const r=n===Ln,l=new Wt({uniforms:this.uniforms,vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:n});this.points=new Sx(a,l),this.points.frustumCulled=!1,this.points.renderOrder=i,e.add(this.points),this._tmpColor=new Ie,this._dirty=!1}spawn({x:e,y:t,z:n,vx:i,vy:o,vz:a,colorHex:r,life:l,size:c,mode:h,gravity:d=0,drag:u=.4,floorY:f=0}){const x=this.cursor;this.cursor=(this.cursor+1)%this.capacity;const v=x*3,p=x*4;this.positions[v]=e,this.positions[v+1]=t,this.positions[v+2]=n,this.velocities[v]=i,this.velocities[v+1]=o,this.velocities[v+2]=a,this._tmpColor.setHex(r),this.colors[v]=this._tmpColor.r,this.colors[v+1]=this._tmpColor.g,this.colors[v+2]=this._tmpColor.b,this.meta[p]=this.uniforms.uTime.value,this.meta[p+1]=l,this.meta[p+2]=c,this.meta[p+3]=h??this.modeDefault,this.extra[p]=d,this.extra[p+1]=u,this.extra[p+2]=f,this.extra[p+3]=Math.random(),this._dirty=!0}update(e){this.uniforms.uTime.value+=e,this._dirty&&(this.posAttr.needsUpdate=!0,this.velAttr.needsUpdate=!0,this.colAttr.needsUpdate=!0,this.metaAttr.needsUpdate=!0,this.extraAttr.needsUpdate=!0,this._dirty=!1)}setPixelRatio(e){this.uniforms.uPixelRatio.value=e}}class Nv{constructor(e){this.additive=new Yh(e,1400,{blending:Ln,renderOrder:7,modeDefault:0}),this.alpha=new Yh(e,1e3,{blending:ns,renderOrder:6,modeDefault:1})}spawnAdditive(e){this.additive.spawn(e)}spawnAlpha(e){this.alpha.spawn(e)}update(e){this.additive.update(e),this.alpha.update(e)}setPixelRatio(e){this.additive.setPixelRatio(e),this.alpha.setPixelRatio(e)}get capacity(){return this.additive.capacity+this.alpha.capacity}}class Dv{constructor(e){this.scene=e,this.particles=[],this.shockwaves=[],this.spills=[],this.emitters=[],this.shakeIntensity=0,this.gpu=new Nv(e),this.lightPool=[];for(let t=0;t<2;t++){const n=new Ea(16755200,0,4.8,1.5);n.position.set(0,2,0),this.scene.add(n),this.lightPool.push({light:n,age:0,maxAge:1,peak:0})}this.ringGeo=new qn(.036,.048,36),this.rippleGeo=new qn(.014,.022,24),this.spillGeo=new ss(.075,18)}_activateLight(e,t,n=5.5,i=2){let o=this.lightPool.find(a=>a.peak<=.01)||this.lightPool[0];o.light.position.set(e.x,e.y+.16,e.z),o.light.color.setHex(t),o.light.intensity=n,o.peak=n,o.age=0,o.maxAge=i}trigger(e,t,n=16755200,i=18){if(e==="thermite"||e==="explosion"||e==="volcano"||e==="vaporPlume"||e==="luminol"||e==="foamColumn"||e==="goldenRain"||e==="coloredFire"){const a=e==="thermite"?5:e==="volcano"?5.2:e==="luminol"||e==="goldenRain"?6:e==="coloredFire"?5.5:e==="vaporPlume"?4.6:4;this.emitters.push({kind:e,pos:t.clone(),color:n,age:0,duration:a,accum:0,smokeAccum:0,sparkAccum:0}),e==="thermite"||e==="explosion"?(this._activateLight(t,n,e==="thermite"?4.2:3.8,2.4),this.trigger("shockwave",t,n,1)):e==="luminol"||e==="coloredFire"?this._activateLight(t,n,2.8,4.5):e==="volcano"&&this._activateLight(t,n,3.2,3.6);return}if(e==="shockwave"){for(let a=0;a<2;a++){const r=new Me({color:a===0?16777215:n,transparent:!0,opacity:a===0?.55:.35,side:At,blending:Ln,depthWrite:!1}),l=new w(this.ringGeo,r);l.rotation.x=-Math.PI/2,l.position.set(t.x,t.y+.025+a*.02,t.z),this.scene.add(l),this.shockwaves.push({mesh:l,age:-a*.09,maxAge:.72,maxScale:a===0?4.8:7.2})}this.trigger("fireball",t,16777215,4),this.trigger("sparks",t,n,12),this.trigger("smoke",t,14870768,4),this.shakeIntensity=Math.min(.032,this.shakeIntensity+.016);return}if(e==="ripple"){const a=new Me({color:n,transparent:!0,opacity:.58,side:At,depthWrite:!1}),r=new w(this.rippleGeo,a);r.rotation.x=-Math.PI/2,r.position.set(t.x,t.y+.004,t.z),this.scene.add(r),this.shockwaves.push({mesh:r,age:0,maxAge:.7,maxScale:6.5});return}if(e==="spill"){if(this.spills.length>=10){const c=this.spills.shift();this.scene.remove(c.mesh),c.mesh.material.dispose()}const a=new Mn({color:n,transparent:!0,opacity:.62,roughness:.06,clearcoat:1,depthWrite:!1}),r=.055+Math.random()*.04,l=new w(new ss(r,18),a);l.rotation.x=-Math.PI/2,l.position.set(t.x+(Math.random()-.5)*.05,t.y+.0025,t.z+(Math.random()-.5)*.05),this.scene.add(l),this.spills.push({mesh:l,age:0,maxAge:18});return}const o=Math.min(i,26);for(let a=0;a<o;a++)if(e==="fireball")this.gpu.spawnAdditive({x:t.x+(Math.random()-.5)*.04,y:t.y+.09+Math.random()*.025,z:t.z+(Math.random()-.5)*.04,vx:(Math.random()-.5)*.12,vy:.24+Math.random()*.34,vz:(Math.random()-.5)*.12,colorHex:n,life:.85+Math.random()*.65,size:.08+Math.random()*.06,mode:0,gravity:-.05,drag:.45});else if(e==="sparks"){const r=Math.random()*Math.PI*2,l=.55+Math.random()*1.65;this.gpu.spawnAdditive({x:t.x+(Math.random()-.5)*.035,y:t.y+.12,z:t.z+(Math.random()-.5)*.035,vx:Math.cos(r)*l,vy:1.25+Math.random()*1.9,vz:Math.sin(r)*l,colorHex:a%4===0?16775388:n,life:.9+Math.random()*.85,size:.048+Math.random()*.03,mode:2,gravity:5,drag:.55,floorY:t.y+.012})}else if(e==="smoke")this.gpu.spawnAlpha({x:t.x+(Math.random()-.5)*.055,y:t.y+.13+Math.random()*.04,z:t.z+(Math.random()-.5)*.055,vx:(Math.random()-.5)*.1,vy:.18+Math.random()*.2,vz:(Math.random()-.5)*.1,colorHex:n,life:3+Math.random()*2.2,size:.095+Math.random()*.075,mode:1,gravity:-.02,drag:.25});else if(e==="plasma")this.gpu.spawnAdditive({x:t.x+(Math.random()-.5)*.055,y:t.y+.04+Math.random()*.09,z:t.z+(Math.random()-.5)*.055,vx:(Math.random()-.5)*.06,vy:.06+Math.random()*.11,vz:(Math.random()-.5)*.06,colorHex:n,life:1.9+Math.random()*1.3,size:.065+Math.random()*.055,mode:3,gravity:0,drag:.3});else if(e==="splash"){const r=Math.random()*Math.PI*2,l=.14+Math.random()*.32;this.gpu.spawnAlpha({x:t.x+(Math.random()-.5)*.024,y:t.y+.015,z:t.z+(Math.random()-.5)*.024,vx:Math.cos(r)*l,vy:.25+Math.random()*.38,vz:Math.sin(r)*l,colorHex:n,life:.36+Math.random()*.22,size:.026+Math.random()*.018,mode:5,gravity:4.5,drag:.2,floorY:t.y+.004})}else if(e==="crystals")this.gpu.spawnAdditive({x:t.x+(Math.random()-.5)*.03,y:t.y+.06+Math.random()*.06,z:t.z+(Math.random()-.5)*.03,vx:0,vy:-.016-Math.random()*.014,vz:0,colorHex:n,life:3.4+Math.random()*1.8,size:.032+Math.random()*.02,mode:4,gravity:0,drag:.05,floorY:t.y+.009});else if(e==="foam"){const r=Math.random()*Math.PI*2;this.gpu.spawnAlpha({x:t.x+(Math.random()-.5)*.04,y:t.y+.13,z:t.z+(Math.random()-.5)*.04,vx:Math.cos(r)*(.06+Math.random()*.14),vy:.18+Math.random()*.28,vz:Math.sin(r)*(.06+Math.random()*.14),colorHex:n,life:3+Math.random()*1.8,size:.052+Math.random()*.028,mode:6,gravity:.55,drag:.35,floorY:t.y+.018})}}_stepEmitters(e){for(let t=this.emitters.length-1;t>=0;t--){const n=this.emitters[t];if(n.age+=e,n.age>=n.duration){this.emitters.splice(t,1);continue}const i=n.age/n.duration,o=i<.15?i/.15:1-Math.pow((i-.15)/.85,1.3);n.accum+=e*o,n.smokeAccum+=e,n.sparkAccum+=e*o,n.kind==="thermite"?(n.sparkAccum>=.045&&(n.sparkAccum=0,this.trigger("sparks",n.pos,i<.55?16707722:16347926,6)),n.accum>=.065&&i<.75&&(n.accum=0,this.trigger("fireball",n.pos,i<.35?16777215:16498468,3),this.trigger("plasma",n.pos,16096779,2)),n.smokeAccum>=.11&&(n.smokeAccum=0,this.trigger("smoke",n.pos,14870768,2))):n.kind==="explosion"?(n.accum>=.06&&i<.52&&(n.accum=0,this.trigger("fireball",n.pos,i<.25?16777215:n.color,4)),n.sparkAccum>=.055&&i<.68&&(n.sparkAccum=0,this.trigger("sparks",n.pos,n.color,6)),n.smokeAccum>=.1&&(n.smokeAccum=0,this.trigger("smoke",n.pos,13948120,3))):n.kind==="coloredFire"?(n.accum>=.075&&(n.accum=0,this.trigger("fireball",n.pos,n.color,3)),n.smokeAccum>=.22&&(n.smokeAccum=0,this.trigger("smoke",n.pos,14870768,1))):n.kind==="volcano"?(n.sparkAccum>=.065&&(n.sparkAccum=0,this.trigger("sparks",n.pos,16347926,4)),n.accum>=.09&&i<.8&&(n.accum=0,this.trigger("fireball",n.pos,16486972,2)),n.smokeAccum>=.16&&(n.smokeAccum=0,this.trigger("smoke",n.pos,11006928,1))):n.kind==="vaporPlume"?n.smokeAccum>=.11&&(n.smokeAccum=0,this.trigger("smoke",n.pos,n.color,2)):n.kind==="luminol"?n.accum>=.15&&(n.accum=0,this.trigger("plasma",n.pos,n.color,3)):n.kind==="goldenRain"?n.accum>=.18&&(n.accum=0,this.trigger("crystals",n.pos,n.color,3)):n.kind==="foamColumn"&&n.accum>=.12&&(n.accum=0,this.trigger("foam",n.pos,n.color,3),this.trigger("smoke",n.pos,15857145,1))}}update(e,t=null){this._stepEmitters(e),this.gpu.update(e),this.shakeIntensity=Math.max(0,this.shakeIntensity-e*.045);for(const n of this.lightPool){if(n.peak<=.01){n.light.intensity=0;continue}n.age+=e;const i=n.age/n.maxAge;if(i>=1)n.light.intensity=0,n.peak=0;else{const o=.86+Math.sin(n.age*26)*.14;n.light.intensity=n.peak*Math.pow(1-i,1.3)*o}}for(let n=this.shockwaves.length-1;n>=0;n--){const i=this.shockwaves[n];if(i.age+=e,i.age<0)continue;const o=i.age/i.maxAge;o>=1?(this.scene.remove(i.mesh),i.mesh.material.dispose(),this.shockwaves.splice(n,1)):(i.mesh.scale.setScalar(1+o*i.maxScale),i.mesh.material.opacity=.72*Math.pow(1-o,1.6))}for(let n=this.spills.length-1;n>=0;n--){const i=this.spills[n];i.age+=e,i.age>=i.maxAge?(this.scene.remove(i.mesh),i.mesh.material.dispose(),this.spills.splice(n,1)):i.age>i.maxAge*.75&&(i.mesh.material.opacity=.62*(1-(i.age-i.maxAge*.75)/(i.maxAge*.25)))}}}function Fv(){const s=new Oa;s.moveTo(-.014,-.008),s.lineTo(.016,-.011),s.lineTo(.009,.014),s.lineTo(-.006,.011),s.closePath();const e=new Oo(s,{depth:.0028,bevelEnabled:!0,bevelThickness:8e-4,bevelSize:7e-4,bevelSegments:1});return e.center(),e}function Hv(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(128/2,128/2,4,128/2,128/2,128*.48);n.addColorStop(0,"rgba(12,12,14,0.88)"),n.addColorStop(.45,"rgba(32,26,20,0.52)"),n.addColorStop(.75,"rgba(55,45,35,0.18)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);const i=new Rt(e);return i.colorSpace=Mt,i}class Bv{constructor(e,t=[]){this.scene=e,this.placeSurfaces=t,this.maxShards=180,this.shards=[],this.brokenVessels=[],this.scorches=[];const n=Fv(),i=new Mn({color:13363706,roughness:.08,metalness:.1,transparent:!0,opacity:.84,clearcoat:1,envMapIntensity:1.25});this.instanced=new Kd(n,i,this.maxShards),this.instanced.instanceMatrix.setUsage(Ps),this.instanced.frustumCulled=!1;const o=new yt().makeScale(0,0,0);for(let a=0;a<this.maxShards;a++)this.instanced.setMatrixAt(a,o),this.shards.push({active:!1,pos:new E,vel:new E,rot:new Nn,angVel:new E,scale:new E(1,1,1),age:0,maxAge:10,restY:.935});this.instanced.instanceMatrix.needsUpdate=!0,this.scene.add(this.instanced),this.scorchGeo=new ss(.22,24),this.scorchTex=Hv(),this._dummy=new kt,this._color=new Ie,this._cursor=0}_findFloorY(e,t,n=0){for(const i of this.placeSurfaces)if(e>=i.minX-.15&&e<=i.maxX+.15&&t>=i.minZ-.15&&t<=i.maxZ+.15)return i.y+.004;return n+.004}shatterVessel(e,t=1,n=13363706,i=null){var h,d,u;if(!e||e._shattered||!((h=e.mesh)!=null&&h.visible))return!1;const o=e.mesh.getWorldPosition(new E),a=this._findFloorY(o.x,o.z,0);e._shattered=!0,e.mesh.visible=!1,e.mixture.clear(),e.updateVisuals(),this.brokenVessels.push({vessel:e,respawnIn:16});const r=24;for(let f=0;f<r;f++){const x=this._cursor;this._cursor=(this._cursor+1)%this.maxShards;const v=this.shards[x],p=f/r*Math.PI*2+(Math.random()-.5)*.4,m=(.75+Math.random()*1.9)*t;v.active=!0,v.pos.set(o.x+(Math.random()-.5)*.06,o.y+.05+Math.random()*.08,o.z+(Math.random()-.5)*.06),v.vel.set(Math.cos(p)*m,(1.1+Math.random()*2.1)*t,Math.sin(p)*m),v.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),v.angVel.set((Math.random()-.5)*18,(Math.random()-.5)*18,(Math.random()-.5)*18);const g=.65+Math.random()*1.35,y=.55+Math.random()*1.25;v.scale.set(g,y,.8+Math.random()*.8),v.age=0,v.maxAge=9.5+Math.random()*4.5,v.restY=a,this._color.setHex(f%4===0?14742270:n),(u=(d=this.instanced).setColorAt)==null||u.call(d,x,this._color)}this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0);const l=new Me({map:this.scorchTex,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),c=new w(this.scorchGeo,l);if(c.rotation.x=-Math.PI/2,c.position.set(o.x,a+.001,o.z),c.scale.setScalar(.85+Math.random()*.45),this.scene.add(c),this.scorches.push({mesh:c,age:0,maxAge:18}),this.scorches.length>6){const f=this.scorches.shift();this.scene.remove(f.mesh),f.mesh.material.dispose()}return i&&(i.trigger("smoke",o,13948120,8),i.trigger("sparks",o,16707722,14),i.trigger("shockwave",o,16347926,1),i.shakeIntensity=Math.max(i.shakeIntensity,.032)),!0}restoreAll(){for(const t of this.brokenVessels)t.vessel._shattered=!1,t.vessel.mesh.visible=!0;this.brokenVessels=[];for(const t of this.shards)t.active=!1;const e=new yt().makeScale(0,0,0);for(let t=0;t<this.maxShards;t++)this.instanced.setMatrixAt(t,e);this.instanced.instanceMatrix.needsUpdate=!0;for(const t of this.scorches)this.scene.remove(t.mesh),t.mesh.material.dispose();this.scorches=[]}update(e){for(let n=this.brokenVessels.length-1;n>=0;n--){const i=this.brokenVessels[n];i.respawnIn-=e,i.respawnIn<=0&&(i.vessel._shattered=!1,i.vessel.mesh.visible=!0,this.brokenVessels.splice(n,1))}let t=!1;for(let n=0;n<this.maxShards;n++){const i=this.shards[n];if(!i.active)continue;if(t=!0,i.age+=e,i.age>=i.maxAge){i.active=!1,this._dummy.position.set(0,-50,0),this._dummy.scale.set(0,0,0),this._dummy.updateMatrix(),this.instanced.setMatrixAt(n,this._dummy.matrix);continue}i.vel.y-=9.8*e,i.pos.addScaledVector(i.vel,e),i.rot.x+=i.angVel.x*e,i.rot.y+=i.angVel.y*e,i.rot.z+=i.angVel.z*e;const o=this._findFloorY(i.pos.x,i.pos.z,0);i.pos.y<o&&(i.pos.y=o,i.vel.y=Math.abs(i.vel.y)*.28,i.vel.x*=.62,i.vel.z*=.62,i.angVel.multiplyScalar(.56),Math.abs(i.vel.y)<.08&&(i.vel.y=0));const a=i.age>i.maxAge*.78?1-(i.age-i.maxAge*.78)/(i.maxAge*.22):1;this._dummy.position.copy(i.pos),this._dummy.rotation.copy(i.rot),this._dummy.scale.copy(i.scale).multiplyScalar(Math.max(.001,a)),this._dummy.updateMatrix(),this.instanced.setMatrixAt(n,this._dummy.matrix)}t&&(this.instanced.instanceMatrix.needsUpdate=!0);for(let n=this.scorches.length-1;n>=0;n--){const i=this.scorches[n];i.age+=e,i.age>=i.maxAge?(this.scene.remove(i.mesh),i.mesh.material.dispose(),this.scorches.splice(n,1)):i.age>i.maxAge*.7&&(i.mesh.material.opacity=.72*(1-(i.age-i.maxAge*.7)/(i.maxAge*.3)))}}}class Uv{constructor(e=112.4,t=250){this.tareMass=e,this.capacityMl=t,this.components={},this.solidGrams={},this.precipitates=[],this.temperature=22,this.ambientTemp=22,this.pH=7,this.bubbleRate=0,this.steamRate=0,this.fumeColor=16777215,this.fumeRate=0,this.foamLevel=0,this.flashTimer=0,this.flashColor=16753920,this.silverMirror=0,this.chameleonTimer=0,this.blueBottleTimer=0,this.iodineClockTimer=0,this.stirSpeed=0,this.centrifuged=!1,this.color=new Ie(13363703),this.displayColor=new Ie(13363703),this.opacity=.22,this.lastReactionLog="",this.lastEquation="",this.pendingVfx=[],this.mysteryTag=null}get totalVolumeMl(){let e=0;for(const t of Object.values(this.components))e+=t;return e}get totalMassGrams(){let e=this.tareMass;for(const[t,n]of Object.entries(this.components)){const i=ct[t];i&&(e+=n*i.density)}for(const t of Object.values(this.solidGrams))e+=t;for(const t of this.precipitates)e+=t.grams;return e}clear(){this.components={},this.solidGrams={},this.precipitates=[],this.temperature=this.ambientTemp,this.pH=7,this.bubbleRate=0,this.steamRate=0,this.fumeRate=0,this.foamLevel=0,this.flashTimer=0,this.silverMirror=0,this.chameleonTimer=0,this.blueBottleTimer=0,this.iodineClockTimer=0,this.centrifuged=!1,this.lastReactionLog="",this.lastEquation="",this.mysteryTag=null,this.pendingVfx=[],this.color.setHex(13363703),this.displayColor.setHex(13363703),this.opacity=.22}emitVfx(e,t=16755200,n=16){this.pendingVfx.push({kind:e,color:t,count:n})}addReagent(e,t=20,n=22,i=null){const o=ct[e];if(!o)return 0;if(o.state==="solid"){const d=Math.max(0,this.capacityMl-this.totalVolumeMl);if(d<1)return 0;const u=Math.min(t*.4,8);return this.solidGrams[e]=(this.solidGrams[e]||0)+u,this.components[e]=(this.components[e]||0)+Math.min(u/o.density,d),this.centrifuged=!1,this.evaluateReactions(i),this.recomputeVisuals(),u}const a=Math.max(0,this.capacityMl-this.totalVolumeMl),r=Math.min(t,a);if(r<=.02)return 0;const l=this.totalVolumeMl,c=this.temperature;this.components[e]=(this.components[e]||0)+r;const h=this.totalVolumeMl;return h>0&&(this.temperature=(c*l+n*r)/h),this.centrifuged=!1,e==="MethyleneBlue"&&(this.blueBottleTimer=6),this.evaluateReactions(i),this.recomputeVisuals(),r}pourInto(e,t=25,n=null){const i=this.totalVolumeMl;if(i<=.1)return 0;const o=Math.max(0,e.capacityMl-e.totalVolumeMl),a=Math.min(t,i,o);if(a<=.05)return 0;const r=a/i,l=e.totalVolumeMl;for(const[h,d]of Object.entries(this.components)){const u=d*r;u>.001&&(e.components[h]=(e.components[h]||0)+u,this.components[h]-=u,this.components[h]<.01&&delete this.components[h])}for(const[h,d]of Object.entries(this.solidGrams)){const u=d*r;u>.01&&(e.solidGrams[h]=(e.solidGrams[h]||0)+u,this.solidGrams[h]-=u,this.solidGrams[h]<.01&&delete this.solidGrams[h])}for(const h of this.precipitates){const d=h.grams*r;if(d>.01){const u=e.precipitates.find(f=>f.formula===h.formula);u?u.grams+=d:e.precipitates.push({...h,grams:d}),h.grams-=d}}this.precipitates=this.precipitates.filter(h=>h.grams>.02);const c=e.totalVolumeMl;return c>0&&(e.temperature=(e.temperature*l+this.temperature*a)/c),e.centrifuged=!1,this.mysteryTag&&!e.mysteryTag&&(e.mysteryTag=this.mysteryTag),this.recomputeVisuals(),e.evaluateReactions(n),e.recomputeVisuals(),a}has(e,t=.5){return(this.components[e]||0)>=t||(this.solidGrams[e]||0)>=t*.1}hasAny(e,t=.5){return e.find(n=>this.has(n,t))||null}consume(e,t){this.components[e]&&(this.components[e]=Math.max(0,this.components[e]-t),this.components[e]<.01&&delete this.components[e])}addPrecipitate(e,t,n,i){const o=this.precipitates.find(a=>a.formula===t);o?(o.grams+=i,o.settledRatio=.08):this.precipitates.push({name:e,formula:t,color:n,grams:i,settledRatio:.08}),this.emitVfx("crystals",n,18)}evaluateReactions(e=null){const t=(g,y="rxn",_=null,R="")=>{R?this.lastEquation=R:this.lastEquation=g,e&&g!==this.lastReactionLog&&(this.lastReactionLog=g,e(g,y,_,this.lastEquation))},n=["HCl","H2SO4","HNO3","CH3COOH","H2C2O4"],i=["NaOH","KOH","NH3","CaOH2"],o=["HCl","NaCl","BaCl2","CaCl2","SrCl2","LiCl","FeCl3","CoCl2","CuCl2","AlCl3"],a=["CuSO4","FeSO4","NiSO4","MnSO4","ZnSO4","H2SO4"],r=this.has("Na2CO3",2)?"Na2CO3":this.has("NaHCO3",2)?"NaHCO3":null,l=this.hasAny(n,2);if(r&&l){const g=Math.min(this.components[r],this.components[l])*.7;this.consume(r,g),this.consume(l,g),this.components.H2O=(this.components.H2O||0)+g*1.3,this.components.NaCl=(this.components.NaCl||0)+g*.6,this.bubbleRate=Math.max(this.bubbleRate,.98),this.foamLevel=Math.max(this.foamLevel,.72),this.emitVfx("foam",16317180,12),t(`CO₃²⁻ / HCO₃⁻ + ${ct[l].formula} → CO₂↑ Foam Eruption!`,"rxn",null,`${ct[r].formula} + ${ct[l].formula} → Salt + H₂O + CO₂(g)↑`)}if(this.has("Na2CO3",2)&&this.has("CaOH2",2)){const g=Math.min(this.components.Na2CO3,this.components.CaOH2)*.75;this.consume("Na2CO3",g),this.consume("CaOH2",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Calcium Carbonate","CaCO₃",16317180,g*.14),t("Limewater Test: CO₃²⁻ + Ca(OH)₂ → CaCO₃↓ (Milky white solid)")}const c=this.hasAny(["HCl","H2SO4"],2);if(this.has("Na2S",2)&&c){const g=Math.min(this.components.Na2S,this.components[c])*.7;this.consume("Na2S",g),this.consume(c,g),this.components.H2O=(this.components.H2O||0)+g*1.4,this.bubbleRate=.85,this.fumeRate=.55,this.fumeColor=14870768,t("S²⁻ Anion: Na₂S + 2 HCl → 2 NaCl + H₂S(g)↑ (Sulfurous gas)")}const h=this.hasAny(["HCl","H2SO4","CH3COOH"],2);if(this.has("NaNO2",2)&&h){const g=Math.min(this.components.NaNO2,this.components[h])*.7;this.consume("NaNO2",g),this.consume(h,g),this.components.H2O=(this.components.H2O||0)+g*1.5,this.bubbleRate=.82,this.fumeRate=.92,this.fumeColor=11817737,t("NO₂⁻ Anion Confirmed: Dilute acid releases brown NO₂↑ fumes!","warn")}if(this.has("NaNO2",1.5)&&this.has("KI",1.5)&&this.hasAny(n,1.5)){const g=Math.min(this.components.NaNO2,this.components.KI)*.65;this.consume("NaNO2",g),this.consume("KI",g),this.components.Iodine=(this.components.Iodine||0)+g*1.4,t("NO₂⁻ + I⁻ Redox: Brown I₂ liberated (Add Starch for blue-black!)")}if(this.has("Na2SO3",2)&&this.hasAny(["HCl","H2SO4"],2)){const g=Math.min(this.components.Na2SO3,8)*.5;this.consume("Na2SO3",g),this.bubbleRate=.78,t("SO₃²⁻ Anion: SO₃²⁻ + 2 H⁺ → SO₂(g)↑ + H₂O")}if(this.has("Na2SO3",2)&&this.has("KMnO4",1)){const g=Math.min(this.components.KMnO4,this.components.Na2SO3*.5);this.consume("KMnO4",g),this.consume("Na2SO3",g*1.8),this.components.H2O=(this.components.H2O||0)+g*2,t("SO₃²⁻ Confirmed: Bleached purple KMnO₄ colorless!")}for(const g of n)for(const y of i)if(this.has(g,1.5)&&this.has(y,1.5)){const _=this.components[g]/1e3*ct[g].molarity*(ct[g].strength||1),R=this.components[y]/1e3*ct[y].molarity*(ct[y].strength||1),A=Math.min(_,R)*.72;if(A>.001){const C=Math.min(this.components[g],A/(ct[g].molarity*(ct[g].strength||1))*1e3),I=Math.min(this.components[y],A/(ct[y].molarity*(ct[y].strength||1))*1e3);this.consume(g,C),this.consume(y,I),this.components.H2O=(this.components.H2O||0)+(C+I)*.7,this.components.NaCl=(this.components.NaCl||0)+(C+I)*.3,this.temperature=Math.min(96,this.temperature+A*240),g==="HCl"&&y==="NH3"?(this.fumeRate=1,this.fumeColor=16317180,this.emitVfx("vaporPlume",16317180,1),this.addPrecipitate("Ammonium Chloride Mist","NH₄Cl",16317180,.45),t("GHOST SMOKE CLOUD: HCl(aq) + NH₃(aq) → NH₄Cl(s) Dense White Aerosol!","rxn","energetic_blast")):t(`Neutralization: ${ct[g].formula} + ${ct[y].formula} → Salt + H₂O`)}}if(this.has("FeCl3",1)&&this.has("KSCN",1)){const g=Math.min(this.components.FeCl3,this.components.KSCN)*.8;this.consume("FeCl3",g),this.consume("KSCN",g*.8),this.components.FeSCNComplex=(this.components.FeSCNComplex||0)+g*1.7,t("JEE Cation Confirmed (Fe³⁺): [Fe(SCN)]²⁺ Blood-Red Complex!","rxn","jee_fe3")}if(this.has("FeSCNComplex",2)&&this.has("H2C2O4",2)){const g=this.components.FeSCNComplex;delete this.components.FeSCNComplex,this.consume("H2C2O4",4),this.components.H2O=(this.components.H2O||0)+g,t("Ligand Masking Trick: [Fe(SCN)]²⁺ (Blood Red) + 3 C₂O₄²⁻ → [Fe(C₂O₄)₃]³⁻ (Colorless)!")}if(this.has("FeCl3",1.5)&&this.has("Phenol",1.5)){const g=Math.min(this.components.FeCl3,this.components.Phenol)*.75;this.consume("FeCl3",g),this.consume("Phenol",g),this.components.PhenolFeViolet=(this.components.PhenolFeViolet||0)+g*1.8,t("Phenol Test Positive: [Fe(OC₆H₅)₆]³⁻ Deep Violet Complex!")}if(this.has("FeCl3",2)&&this.has("K4FeCN6",2)){const g=Math.min(this.components.FeCl3,this.components.K4FeCN6)*.75;this.consume("FeCl3",g),this.consume("K4FeCN6",g),this.components.PrussianComplex=(this.components.PrussianComplex||0)+g*1.5,this.addPrecipitate("Prussian Blue","Fe₄[Fe(CN)₆]₃",993643,g*.15),t("Prussian Blue Pigment: Fe₄[Fe(CN)₆]₃ synthesized!")}if(this.has("FeCl3",2)&&this.hasAny(["NaOH","KOH","NH3"],2)){const g=this.hasAny(["NaOH","KOH","NH3"],2),y=Math.min(this.components.FeCl3,this.components[g])*.7;this.consume("FeCl3",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.5,this.addPrecipitate("Iron(III) Hydroxide","Fe(OH)₃",10105874,y*.14),t("Group III Fe³⁺: Reddish-Brown Fe(OH)₃↓ rust precipitate!")}if(this.has("FeSO4",2)&&this.has("K4FeCN6",2)){const g=Math.min(this.components.FeSO4,this.components.K4FeCN6)*.7;this.consume("FeSO4",g),this.consume("K4FeCN6",g),this.components.H2O=(this.components.H2O||0)+g*1.5,this.addPrecipitate("Turnbull Ferrocyanide","Fe₂[Fe(CN)₆]",6333946,g*.14),t("Fe²⁺ Confirmed: Light-blue / bluish-white Ferrocyanide precipitate!")}if(this.has("FeSO4",2)&&this.hasAny(["NaOH","KOH","NH3"],2)){const g=this.hasAny(["NaOH","KOH","NH3"],2),y=Math.min(this.components.FeSO4,this.components[g])*.7;this.consume("FeSO4",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.5,this.addPrecipitate("Iron(II) Hydroxide","Fe(OH)₂",1409085,y*.14),t("Fe²⁺ Hydroxide: Dirty-green Fe(OH)₂↓ precipitate!")}if((this.has("KNO3Solid",1)?"KNO3Solid":this.has("HNO3",1.5)?"HNO3":this.has("PbNO3",1.5)?"PbNO3":this.has("AgNO3",1.5)?"AgNO3":null)&&this.has("FeSO4",2)&&this.has("H2SO4",2)){const g=Math.min(this.components.FeSO4,this.components.H2SO4)*.65;this.consume("FeSO4",g),this.consume("H2SO4",g*.7),this.solidGrams.KNO3Solid&&(delete this.solidGrams.KNO3Solid,delete this.components.KNO3Solid),this.components.BrownRingComplex=(this.components.BrownRingComplex||0)+g*1.9,this.temperature=Math.min(72,this.temperature+12),t("NITRATE BROWN RING (NO₃⁻): [Fe(H₂O)₅(NO)]²⁺ deep brown junction formed!","rxn","jee_fe3","NO₃⁻ + 3 Fe²⁺ + 4 H⁺ → NO + 3 Fe³⁺ + 2 H₂O  |  [Fe(H₂O)₆]²⁺ + NO → [Fe(H₂O)₅(NO)]²⁺")}const u=this.has("CuSO4",2)?"CuSO4":this.has("CuCl2",2)?"CuCl2":null;if(u&&this.has("NH3",2)){const g=Math.min(this.components[u],this.components.NH3)*.8;this.consume(u,g),this.consume("NH3",g*.8),this.components.CuNH3Complex=(this.components.CuNH3Complex||0)+g*1.6,t("Ligand Exchange: [Cu(H₂O)₆]²⁺ + 4 NH₃ → [Cu(NH₃)₄]²⁺ (Royal Sapphire)")}if(u&&this.has("K4FeCN6",2)){const g=Math.min(this.components[u],this.components.K4FeCN6)*.72;this.consume(u,g),this.consume("K4FeCN6",g),this.components.H2O=(this.components.H2O||0)+g*1.5,this.addPrecipitate("Copper(II) Ferrocyanide","Cu₂[Fe(CN)₆]",7877903,g*.15),t("Cu²⁺ Confirmed: Chocolate-brown Cu₂[Fe(CN)₆]↓ precipitate!")}if(u&&this.hasAny(["NaOH","KOH"],2)){const g=this.hasAny(["NaOH","KOH"],2),y=Math.min(this.components[u],this.components[g])*.72;this.consume(u,y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.5,this.addPrecipitate("Copper(II) Hydroxide","Cu(OH)₂",3718648,y*.14),t("Cu(OH)₂↓ Sky-blue gelatinous precipitate formed!")}if(u&&this.has("Na2S",2)){const g=Math.min(this.components[u],this.components.Na2S)*.72;this.consume(u,g),this.consume("Na2S",g),this.components.H2O=(this.components.H2O||0)+g*1.5,this.addPrecipitate("Copper(II) Sulfide","CuS",988970,g*.15),t("Group II Cu²⁺: Black CuS↓ sulfide precipitate!")}const f=this.hasAny(a,2);if(this.has("BaCl2",2)&&f){const g=Math.min(this.components.BaCl2,this.components[f])*.72;this.consume("BaCl2",g),this.consume(f,g*.75),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Barium Sulfate","BaSO₄",16777215,g*.16),t(`SO₄²⁻ Confirmed: BaCl₂ + ${ct[f].formula} → BaSO₄↓ (Dense white solid)`)}if(this.has("BaCl2",2)&&this.has("K2CrO4",2)){const g=Math.min(this.components.BaCl2,this.components.K2CrO4)*.72;this.consume("BaCl2",g),this.consume("K2CrO4",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Barium Chromate","BaCrO₄",16707722,g*.15),t("Group V Ba²⁺ Confirmed: Pale-yellow BaCrO₄↓ precipitate!")}if(this.has("PbNO3",2)&&this.has("KI",2)){const g=Math.min(this.components.PbNO3,this.components.KI)*.72;this.consume("PbNO3",g),this.consume("KI",g),this.components.H2O=(this.components.H2O||0)+g*1.8,this.addPrecipitate("Lead(II) Iodide","PbI₂",16436245,g*.16),this.emitVfx("goldenRain",16436245,1),t("Golden Rain: Pb(NO₃)₂ + 2 KI → PbI₂↓ (Shimmery yellow crystals)","rxn","golden_rain")}if(this.has("PbNO3",2)&&this.has("K2CrO4",2)){const g=Math.min(this.components.PbNO3,this.components.K2CrO4)*.72;this.consume("PbNO3",g),this.consume("K2CrO4",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Lead(II) Chromate","PbCrO₄",16096779,g*.15),t("Pb²⁺ Confirmed: Chrome-yellow PbCrO₄↓ pigment precipitate!")}if(this.has("PbNO3",2)&&this.has("Na2S",2)){const g=Math.min(this.components.PbNO3,this.components.Na2S)*.72;this.consume("PbNO3",g),this.consume("Na2S",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Lead(II) Sulfide","PbS",592139,g*.15),t("Pb²⁺ + S²⁻ → Black PbS↓ precipitate!")}if(this.has("AgNO3",2)&&this.has("K2CrO4",2)){const g=Math.min(this.components.AgNO3,this.components.K2CrO4)*.72;this.consume("AgNO3",g),this.consume("K2CrO4",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Silver Chromate","Ag₂CrO₄",12131356,g*.15),t("Mohr Endpoint: 2 AgNO₃ + K₂CrO₄ → Brick-Red Ag₂CrO₄↓!")}if(this.has("AgNO3",2)&&this.has("KI",2)){const g=Math.min(this.components.AgNO3,this.components.KI)*.72;this.consume("AgNO3",g),this.consume("KI",g),this.components.H2O=(this.components.H2O||0)+g*1.7,this.addPrecipitate("Silver Iodide","AgI",16707722,g*.14),t("I⁻ Halide Confirmed: AgNO₃ + KI → Bright yellow AgI↓")}if(this.has("AgNO3",2)&&this.has("KBr",2)){const g=Math.min(this.components.AgNO3,this.components.KBr)*.72;this.consume("AgNO3",g),this.consume("KBr",g),this.components.H2O=(this.components.H2O||0)+g*1.7,this.addPrecipitate("Silver Bromide","AgBr",16710083,g*.14),t("Br⁻ Halide Confirmed: AgNO₃ + KBr → Pale-yellow AgBr↓")}const x=this.hasAny(o,2);if(this.has("AgNO3",2)&&x){const g=Math.min(this.components.AgNO3,this.components[x])*.72;this.consume("AgNO3",g),this.consume(x,g),this.components.H2O=(this.components.H2O||0)+g*1.7,this.addPrecipitate("Silver Chloride","AgCl",15857145,g*.13),t("Cl⁻ Halide Confirmed: AgNO₃ + Cl⁻ → Curdy white AgCl↓")}if(this.has("CoCl2",2)&&this.has("HCl",8)){const g=Math.min(this.components.CoCl2,this.components.HCl*.4);this.consume("CoCl2",g),this.components.CoCl4Complex=(this.components.CoCl4Complex||0)+g*1.2,t("Le Chatelier Shift: [Co(H₂O)₆]²⁺ + 4 Cl⁻ → [CoCl₄]²⁻ (Deep Blue)")}if(this.has("NiSO4",2)&&this.has("NH3",2)){const g=Math.min(this.components.NiSO4,this.components.NH3)*.75;this.consume("NiSO4",g),this.consume("NH3",g*.8),this.components.NiNH3Complex=(this.components.NiNH3Complex||0)+g*1.6,t("Group IV Ni²⁺: [Ni(NH₃)₆]²⁺ Violet-Blue Complex!")}if(this.has("NiSO4",2)&&this.hasAny(["NaOH","KOH"],2)){const g=this.hasAny(["NaOH","KOH"],2),y=Math.min(this.components.NiSO4,this.components[g])*.7;this.consume("NiSO4",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.4,this.addPrecipitate("Nickel(II) Hydroxide","Ni(OH)₂",4906624,y*.14),t("Ni²⁺ + 2 OH⁻ → Apple-green Ni(OH)₂↓ precipitate!")}if(this.has("AlCl3",2)&&this.hasAny(["NH3","NaOH"],2)){const g=this.hasAny(["NH3","NaOH"],2),y=Math.min(this.components.AlCl3,this.components[g])*.7;this.consume("AlCl3",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.4,this.addPrecipitate("Aluminium Hydroxide","Al(OH)₃",16317180,y*.14),t("Group III Al³⁺: Gelatinous white Al(OH)₃↓ precipitate!")}if(this.has("MnSO4",2)&&this.hasAny(["NaOH","KOH"],2)){const g=this.hasAny(["NaOH","KOH"],2),y=Math.min(this.components.MnSO4,this.components[g])*.7;this.consume("MnSO4",y),this.consume(g,y),this.components.H2O=(this.components.H2O||0)+y*1.4,this.addPrecipitate("Manganese Hydroxide","Mn(OH)₂",14070930,y*.14),t("Group IV Mn²⁺: Buff-brown Mn(OH)₂↓ precipitate!")}if(this.has("K2CrO4",2)&&this.hasAny(["HCl","H2SO4"],2)){const g=Math.min(this.components.K2CrO4,15)*.8;this.consume("K2CrO4",g),this.components.K2Cr2O7=(this.components.K2Cr2O7||0)+g,t("Chromate–Dichromate Shift: 2 CrO₄²⁻ (Yellow) + 2 H⁺ → Cr₂O₇²⁻ (Orange)")}if(this.has("K2Cr2O7",2)&&this.hasAny(["NaOH","KOH"],2)){const g=Math.min(this.components.K2Cr2O7,15)*.8;this.consume("K2Cr2O7",g),this.components.K2CrO4=(this.components.K2CrO4||0)+g,t("Chromate Shift: Cr₂O₇²⁻ (Orange) + 2 OH⁻ → 2 CrO₄²⁻ (Canary Yellow)")}if(this.has("K2Cr2O7",2)&&this.has("H2O2",2)&&this.hasAny(["H2SO4","HCl"],2)){const g=Math.min(this.components.K2Cr2O7,this.components.H2O2)*.75;this.consume("K2Cr2O7",g),this.consume("H2O2",g),this.components.CrO5Blue=(this.components.CrO5Blue||0)+g*1.8,this.bubbleRate=Math.max(this.bubbleRate,.5),t("JEE Chromium Test: Cr₂O₇²⁻ + 4 H₂O₂ + 2 H⁺ → CrO₅ (Deep Butterfly Blue)!","rxn","cr_butterfly")}if(this.has("KMnO4",1.5)&&this.has("Glucose",2)&&this.hasAny(["NaOH","KOH"],2)&&(this.chameleonTimer=7.5,this.consume("KMnO4",this.components.KMnO4*.5),this.components.ChameleonState=10,t("Chemical Chameleon: MnO₄⁻ (Purple) → MnO₄²⁻ (Green) → MnO₂ (Gold-Brown)!","rxn","chameleon_master")),this.has("KMnO4",1)&&this.has("FeSO4",3)){const g=Math.min(this.components.KMnO4,this.components.FeSO4*.35);this.consume("KMnO4",g),this.consume("FeSO4",g*2.5),this.components.H2O=(this.components.H2O||0)+g*2.2,t("Permanganate Redox: MnO₄⁻ reduced by Fe²⁺ → Mn²⁺ (Colorless!)")}if(this.has("Iodine",1)&&this.has("Na2S2O3",2)){const g=Math.min(this.components.Iodine,this.components.Na2S2O3*.6);this.consume("Iodine",g),this.consume("Na2S2O3",g*1.5),this.components.H2O=(this.components.H2O||0)+g*2,t("Redox Titration: I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻ (Bleached colorless!)")}if(this.has("K2Cr2O7",2)&&this.has("KI",2)&&this.hasAny(["H2SO4","HCl"],2)){const g=Math.min(this.components.K2Cr2O7,this.components.KI)*.7;this.consume("K2Cr2O7",g),this.consume("KI",g),this.components.Iodine=(this.components.Iodine||0)+g*1.5,t("Redox: Cr₂O₇²⁻ oxidized I⁻ → Brown I₂ (Add Starch for blue-black!)")}if(this.has("H2O2",2)&&this.has("KI",2)&&this.has("Na2S2O3",1)&&this.has("Starch",.4)&&this.hasAny(n,1)&&this.iodineClockTimer<=0&&!this.has("Iodine",1)&&(this.iodineClockTimer=3.2,t("Iodine Clock Initiated: Thiosulfate buffering I₃⁻... wait 3s for sudden snap!")),(this.solidGrams.CuTurnings||0)>.15&&this.has("AgNO3",3)){const g=Math.min(this.components.AgNO3,14);this.consume("AgNO3",g*.75),this.solidGrams.CuTurnings=Math.max(0,this.solidGrams.CuTurnings-.5),this.solidGrams.CuTurnings<.05&&(delete this.solidGrams.CuTurnings,delete this.components.CuTurnings),this.components.CuSO4=(this.components.CuSO4||0)+g*.7,this.addPrecipitate("Silver Metal Crystals","Ag(s)",14870768,g*.16),t("Displacement: Cu(s) + 2 AgNO₃ → Cu(NO₃)₂(Blue) + 2 Ag↓ (Silver Tree!)")}if(this.hasAny(["Acetone","Ethanol"],2)&&this.has("Iodine",2)&&this.has("NaOH",2)){const g=this.has("Acetone",2)?"Acetone":"Ethanol",y=Math.min(this.components[g],this.components.Iodine)*.7;this.consume(g,y),this.consume("Iodine",y),this.consume("NaOH",y*.5),this.components.H2O=(this.components.H2O||0)+y*1.5,this.addPrecipitate("Iodoform","CHI₃",16707722,y*.14),t("Iodoform Test Positive: Pale yellow CHI₃↓ crystals!")}if(this.has("Phenol",2)&&this.has("BromineWater",2)){const g=Math.min(this.components.Phenol,this.components.BromineWater)*.75;this.consume("Phenol",g),this.consume("BromineWater",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("2,4,6-Tribromophenol","C₆H₂Br₃OH",16317180,g*.15),t("Phenol + Bromine Water: Decolorized → White 2,4,6-Tribromophenol↓!")}if(this.has("Ethanol",2)&&this.has("K2Cr2O7",2)&&this.hasAny(["H2SO4","HCl"],2)){const g=Math.min(this.components.Ethanol,this.components.K2Cr2O7)*.75;this.consume("Ethanol",g),this.consume("K2Cr2O7",g),this.components.Cr3Green=(this.components.Cr3Green||0)+g*1.8,this.temperature=Math.min(82,this.temperature+14),t("Alcohol Oxidation: Cr₂O₇²⁻ (Orange) → Cr³⁺ (Emerald Green)")}if(this.has("Tollens",2)&&this.has("Glucose",2)&&this.temperature>=42){const g=Math.min(this.components.Tollens,this.components.Glucose)*.7;this.consume("Tollens",g),this.consume("Glucose",g),this.components.H2O=(this.components.H2O||0)+g*1.8,this.silverMirror=Math.min(1,this.silverMirror+.85),this.addPrecipitate("Metallic Silver","Ag(s)",13751771,g*.14),t("Tollens Silver Mirror: [Ag(NH₃)₂]⁺ reduced → Reflective Ag(s) Mirror!","rxn","silver_mirror")}if(this.has("FehlingA",2)&&this.has("Glucose",2)&&this.temperature>=45){const g=Math.min(this.components.FehlingA,this.components.Glucose)*.75;this.consume("FehlingA",g),this.consume("Glucose",g),this.components.H2O=(this.components.H2O||0)+g*1.6,this.addPrecipitate("Copper(I) Oxide","Cu₂O",12730636,g*.15),t("Fehling Test Positive: Brick-red Cu₂O↓ precipitate formed!")}if(this.has("KMnO4",1)&&this.has("H2C2O4",2)&&this.hasAny(["H2SO4","HCl"],1.5)&&this.temperature>=48){const g=Math.min(this.components.KMnO4,this.components.H2C2O4*.5);this.consume("KMnO4",g),this.consume("H2C2O4",g*1.6),this.components.H2O=(this.components.H2O||0)+g*2,this.bubbleRate=.7,t("JEE Redox Titration: MnO₄⁻ + C₂O₄²⁻ → Mn²⁺ (Colorless) + CO₂↑!")}if((this.solidGrams.CuTurnings||0)>.2&&this.has("HNO3",4)){const g=Math.min(this.components.HNO3,14);this.consume("HNO3",g*.45),this.solidGrams.CuTurnings=Math.max(0,this.solidGrams.CuTurnings-g*.08),this.solidGrams.CuTurnings<.05&&(delete this.solidGrams.CuTurnings,delete this.components.CuTurnings),this.components.CuNO3=(this.components.CuNO3||0)+g*.65,this.temperature=Math.min(92,this.temperature+18),this.bubbleRate=.92,this.fumeRate=1,this.fumeColor=11817737,this.emitVfx("smoke",11817737,14),t("Redox: Cu + 4 HNO₃ → Cu(NO₃)₂ + 2 NO₂↑ (Dense brown NO₂ — Fume Hood!)","warn")}const v=this.hasAny(["HCl","H2SO4"],3),p=(this.solidGrams.MgRibbon||0)>.2?"MgRibbon":(this.solidGrams.ZnGranules||0)>.2?"ZnGranules":null;if(p&&v){const g=Math.min(this.components[v],14);this.consume(v,g*.4),this.solidGrams[p]=Math.max(0,this.solidGrams[p]-g*.09),this.solidGrams[p]<.05&&(delete this.solidGrams[p],delete this.components[p]),this.components.H2O=(this.components.H2O||0)+g*.45,this.temperature=Math.min(94,this.temperature+(p==="MgRibbon"?28:14)),this.bubbleRate=1,this.steamRate=.5,t(`${p==="MgRibbon"?"Mg":"Zn"} + Acid → H₂(g)↑ + Heat`)}(this.solidGrams.AlPowder||0)>.2&&this.hasAny(["NaOH","KOH"],4)&&(this.solidGrams.AlPowder=Math.max(0,this.solidGrams.AlPowder-1.2),this.solidGrams.AlPowder<.05&&(delete this.solidGrams.AlPowder,delete this.components.AlPowder),this.temperature=Math.min(95,this.temperature+26),this.bubbleRate=1,this.steamRate=.7,t("Amphoteric Al: 2 Al + 2 NaOH + 6 H₂O → 2 Na[Al(OH)₄] + 3 H₂(g)↑")),(this.solidGrams.AlPowder||0)>.15&&(this.solidGrams.IodineSolid||0)>.15&&this.has("H2O",1)&&(delete this.solidGrams.AlPowder,delete this.components.AlPowder,delete this.solidGrams.IodineSolid,delete this.components.IodineSolid,this.temperature=101,this.steamRate=1,this.fumeRate=1,this.fumeColor=9647082,this.flashTimer=4.2,this.flashColor=15235577,this.emitVfx("explosion",16498468,1),this.emitVfx("vaporPlume",9647082,1),t("EXOTHERMIC VAPOR: 2 Al + 3 I₂ —[H₂O]→ 2 AlI₃ + Violet I₂ Plume & Sparks!","warn","energetic_blast"));const m=this.totalVolumeMl>6&&!this.has("Ethanol",this.totalVolumeMl*.75);if((this.solidGrams.LiMetal||0)>.1&&m&&(delete this.solidGrams.LiMetal,delete this.components.LiMetal,this.components.NaOH=(this.components.NaOH||0)+14,this.temperature=Math.min(92,this.temperature+28),this.bubbleRate=.95,this.steamRate=.75,this.flashTimer=2.6,this.flashColor=16007006,this.emitVfx("explosion",16007006,1),t("ALKALI SERIES: 2 Li + 2 H₂O → 2 LiOH + H₂↑ (Crimson Fizz!)","warn","energetic_blast")),(this.solidGrams.NaMetal||0)>.1&&m){const g=this.solidGrams.NaMetal;delete this.solidGrams.NaMetal,delete this.components.NaMetal,this.components.NaOH=(this.components.NaOH||0)+g*12,this.temperature=Math.min(99,this.temperature+46),this.bubbleRate=1,this.steamRate=1,this.fumeRate=.85,this.fumeColor=16317180,this.flashTimer=3.8,this.flashColor=16498468,this.emitVfx("explosion",16498468,1),t("EXOTHERMIC BURST: 2 Na + 2 H₂O → 2 NaOH + H₂↑ + Golden Sparks!","warn","energetic_blast")}if((this.solidGrams.KMetal||0)>.1&&m&&(delete this.solidGrams.KMetal,delete this.components.KMetal,this.components.KOH=(this.components.KOH||0)+22,this.temperature=101.5,this.bubbleRate=1,this.steamRate=1,this.fumeRate=1,this.fumeColor=15324671,this.flashTimer=4.4,this.flashColor=14239471,this.emitVfx("explosion",15235577,1),this.emitVfx("vaporPlume",15984895,1),t("ALKALI IGNITION: 2 K + 2 H₂O → 2 KOH + H₂↑ + Lilac Fireball!","warn","energetic_blast")),(this.solidGrams.CaC2||0)>.15&&this.has("H2O",3)&&(delete this.solidGrams.CaC2,delete this.components.CaC2,this.components.CaOH2=(this.components.CaOH2||0)+18,this.temperature=Math.min(94,this.temperature+30),this.bubbleRate=1,this.steamRate=.75,this.emitVfx("explosion",16498468,1),this.addPrecipitate("Calcium Hydroxide","Ca(OH)₂",15857145,1.2),t("Acetylene Generation: CaC₂ + 2 H₂O → C₂H₂(g)↑ + Ca(OH)₂!","warn","energetic_blast")),(this.solidGrams.KMnO4Solid||0)>.2&&this.has("Glycerin",3)&&(delete this.solidGrams.KMnO4Solid,delete this.components.KMnO4Solid,this.consume("Glycerin",6),this.temperature=101,this.steamRate=1,this.fumeRate=.95,this.fumeColor=15984895,this.flashTimer=4.8,this.flashColor=16096779,this.emitVfx("explosion",16347926,1),this.emitVfx("vaporPlume",15984895,1),this.addPrecipitate("Manganese(III) Oxide","Mn₂O₃",3359061,1.4),t("HYPERGOLIC IGNITION: KMnO₄(s) + Glycerol → Flame & Steam!","warn","energetic_blast")),(this.solidGrams.CaMetal||0)>.1&&m&&(delete this.solidGrams.CaMetal,delete this.components.CaMetal,this.components.CaOH2=(this.components.CaOH2||0)+18,this.temperature=Math.min(84,this.temperature+22),this.bubbleRate=1,this.steamRate=.55,this.emitVfx("vaporPlume",14870768,1),this.addPrecipitate("Calcium Hydroxide","Ca(OH)₂",16317180,1.1),t("ALKALINE EARTH: Ca(s) + 2 H₂O → Ca(OH)₂↓ + H₂(g)↑")),this.has("Luminol",1.5)&&this.has("H2O2",2)&&this.hasAny(["CuSO4","CuCl2","FeCl3","K4FeCN6"],.8)&&!this.has("LuminolGlow",8)&&(this.consume("Luminol",4),this.consume("H2O2",3),this.flashTimer=6.5,this.flashColor=3718648,this.components.LuminolGlow=(this.components.LuminolGlow||0)+18,this.bubbleRate=Math.max(this.bubbleRate,.35),this.emitVfx("luminol",3718648,1),t("CHEMILUMINESCENCE: Luminol + H₂O₂ → 425 nm Electric Blue Glow!","rxn","energetic_blast")),this.has("KMnO4",1)&&this.has("FeSO4",2)&&this.hasAny(["H2SO4","HCl"],1)){const g=Math.min(this.components.KMnO4,this.components.FeSO4*.4);this.consume("KMnO4",g),this.consume("FeSO4",g*2.2),this.components.H2O=(this.components.H2O||0)+g*2,this.temperature=Math.min(58,this.temperature+5),t("Permanganometry Redox: MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ (Colorless) + 5 Fe³⁺")}if((this.solidGrams.Sucrose||0)>.2&&this.has("H2SO4",3)&&(delete this.solidGrams.Sucrose,delete this.components.Sucrose,this.consume("H2SO4",6),this.temperature=99,this.foamLevel=1,this.steamRate=1,this.fumeRate=.85,this.fumeColor=2565930,this.emitVfx("foamColumn",1579035,1),this.addPrecipitate("Carbon Foam Column","C(s)",592139,3.2),t("CARBON SERPENT: C₁₂H₂₂O₁₁ + H₂SO₄ → 12 C(s) Foam + Steam!","warn","energetic_blast")),this.has("H2O2",4)&&(this.has("KI",1)||(this.solidGrams.MnO2||0)>.1)){const g=Math.min(this.components.H2O2,28);this.consume("H2O2",g*.78),this.components.H2O=(this.components.H2O||0)+g*.78,this.temperature=Math.min(98,this.temperature+38),this.bubbleRate=1,this.foamLevel=1,this.steamRate=.95,this.fumeColor=16317180,this.fumeRate=.75,this.emitVfx("foamColumn",16317180,1),t("Catalytic Oxygen Eruption: 2 H₂O₂ → 2 H₂O + O₂↑ + Foam Column!","rxn","energetic_blast")}this.has("Phenolphthalein",.5)&&this.pH>=8.2&&this.has("NaCl",2)&&t("Titration Endpoint Reached (pH > 8.2 — Phenolphthalein Magenta)!","rxn","titration_pro")}recomputeVisuals(){const e=this.totalVolumeMl;if(e<=.05){this.pH=7,this.color.setHex(13363703),this.opacity=.22;return}let t=0,n=0;for(const[h,d]of Object.entries(this.components)){const u=ct[h];if(!u)continue;const f=d/1e3*u.molarity;u.kind==="acid"&&(t+=f*(u.strength||1)),u.kind==="base"&&(n+=f*(u.strength||1))}const i=Math.max(.001,e/1e3),o=(t-n)/i;o>1e-6?this.pH=Math.max(.1,Math.min(6.9,-Math.log10(o))):o<-1e-6?this.pH=Math.min(13.9,Math.max(7.1,14+Math.log10(-o))):this.pH=7;const a=new Ie(0,0,0);let r=0,l=0;const c={CuNH3Complex:{color:1920728,opacity:.9},CuNO3:{color:366185,opacity:.8},PrussianComplex:{color:1516884,opacity:.95},FeSCNComplex:{color:10033947,opacity:.92},PhenolFeViolet:{color:7153881,opacity:.88},CoCl4Complex:{color:1981066,opacity:.84},NiNH3Complex:{color:4405450,opacity:.84},Cr3Green:{color:292951,opacity:.84},CrO5Blue:{color:1920728,opacity:.92},BrownRingComplex:{color:4528643,opacity:.94},LuminolGlow:{color:3718648,opacity:.92}};for(const[h,d]of Object.entries(this.components)){const u=ct[h],f=u||c[h];if(!f||u&&u.state==="solid")continue;const x=d*(f.opacity>.45?4:1),v=new Ie(f.color);a.r+=v.r*x,a.g+=v.g*x,a.b+=v.b*x,r+=x,l+=f.opacity*d}if(r>0&&(a.multiplyScalar(1/r),this.color.copy(a),this.opacity=Math.min(.95,Math.max(.22,l/e))),this.chameleonTimer>0&&(this.chameleonTimer>5?this.color.setHex(8266446):this.chameleonTimer>2.5?this.color.setHex(366185):this.color.setHex(11817737),this.opacity=.88),this.has("MethyleneBlue",.4)&&this.has("Glucose",2)&&this.hasAny(["NaOH","KOH"],2)&&(this.blueBottleTimer>.4?(this.color.lerp(new Ie(1920728),.9),this.opacity=.88):(this.color.lerp(new Ie(15660799),.92),this.opacity=.24)),this.has("Starch",.5)&&this.has("Iodine",.5)&&(this.color.lerp(new Ie(1120322),.92),this.opacity=.94),this.has("Phenolphthalein",.5)&&this.pH>=8.2){const h=Math.min(1,(this.pH-8)/2.2);this.color.lerp(new Ie(14753140),.78*h+.16),this.opacity=Math.max(this.opacity,.74)}if(this.has("MethylOrange",.5)){const h=this.pH<3.2?15680580:this.pH<4.5?16347926:16436245;this.color.lerp(new Ie(h),.85),this.opacity=Math.max(this.opacity,.78)}if(this.has("UniversalInd",.5)){let h=1096065;this.pH<3?h=15680580:this.pH<5.5?h=16347926:this.pH<6.5?h=15381256:this.pH<7.8?h=1096065:this.pH<9.5?h=440020:this.pH<11.5?h=3900150:h=1920728,this.color.lerp(new Ie(h),.88),this.opacity=Math.max(this.opacity,.8)}if(this.precipitates.length>0&&!this.centrifuged){const h=this.precipitates[0],d=Math.max(0,1-h.settledRatio);d>.1&&(this.color.lerp(new Ie(h.color),.48*d),this.opacity=Math.min(.96,this.opacity+.35*d))}}getFlameColorHex(){var e,t;for(const n of Object.keys(this.components))if((e=ct[n])!=null&&e.flameColor)return ct[n].flameColor;for(const n of Object.keys(this.solidGrams))if((t=ct[n])!=null&&t.flameColor)return ct[n].flameColor;return null}step(e,t=0,n=0,i=null){if(this.stirSpeed=n,this.flashTimer>0&&(this.flashTimer=Math.max(0,this.flashTimer-e)),this.displayColor.lerp(this.color,Math.min(1,e*2.1)),this.chameleonTimer>0&&(this.chameleonTimer=Math.max(0,this.chameleonTimer-e),this.recomputeVisuals()),this.iodineClockTimer>0&&(this.iodineClockTimer-=e,this.iodineClockTimer<=0&&(this.iodineClockTimer=0,this.has("KI",1)&&this.has("Starch",.3)&&(delete this.components.Na2S2O3,this.components.Iodine=(this.components.Iodine||0)+12,this.emitVfx("plasma",3223169,20),this.lastEquation="H₂O₂ + 2 I⁻ + 2 H⁺ + Starch → I₃⁻–Starch (Instant Snap)",this.recomputeVisuals(),i&&i("IODINE CLOCK SNAP: Instant Blue-Black Starch Complex!","rxn",null,this.lastEquation)))),this.blueBottleTimer>0?(this.blueBottleTimer=Math.max(0,this.blueBottleTimer-e),n>80&&(this.blueBottleTimer=6),this.recomputeVisuals()):n>80&&this.has("MethyleneBlue",.4)&&this.has("Glucose",2)&&(this.blueBottleTimer=6,this.recomputeVisuals()),this.totalVolumeMl>.1||Object.keys(this.solidGrams).length>0){const o=Math.max(15,this.totalVolumeMl);if(t>0){const r=t/(o*4.18)*e*1.6;if(this.temperature=Math.min(102,this.temperature+r),this.temperature>42&&this.has("Tollens",2)&&this.has("Glucose",2)&&(this.evaluateReactions(i),this.recomputeVisuals()),this.temperature>45&&this.has("FehlingA",2)&&this.has("Glucose",2)&&(this.evaluateReactions(i),this.recomputeVisuals()),this.temperature>48&&this.has("KMnO4",1)&&this.has("H2C2O4",2)&&(this.evaluateReactions(i),this.recomputeVisuals()),this.temperature>58&&this.has("Ethanol",2)&&this.has("CH3COOH",2)&&this.has("H2SO4",1)){const l=Math.min(this.components.Ethanol,this.components.CH3COOH)*.6;this.consume("Ethanol",l),this.consume("CH3COOH",l),this.components.H2O=(this.components.H2O||0)+l*1.4,this.steamRate=Math.max(this.steamRate,.4),this.lastEquation="CH₃COOH + C₂H₅OH —[H₂SO₄, Δ]→ CH₃COOC₂H₅ (Sweet Fruity Ester) + H₂O",this.recomputeVisuals(),i&&i("Fischer Esterification: Sweet-smelling Ethyl Acetate synthesized!","rxn",null,this.lastEquation)}if(this.temperature>62&&this.has("Ethanol",4)&&!this.has("CH3COOH",1)){const l=this.getFlameColorHex()||3718648;this.consume("Ethanol",Math.min(this.components.Ethanol,12)),this.flashTimer=5.4,this.flashColor=l,this.steamRate=.7,this.emitVfx("coloredFire",l,1);const c=l===2293657||l===3003583?"EMERALD COPPER":l===15680580||l===16007006?"CRIMSON STRONTIUM":"COBALT ALCOHOL";this.lastEquation=`C₂H₅OH + O₂ —[${c} ION]→ Colored Spectral Fire`,this.recomputeVisuals(),i&&i(`${c} FIRE TORCH: Ethanol ignites with spectral emission!`,"warn","energetic_blast",this.lastEquation)}if(this.temperature>70&&this.precipitates.some(l=>l.formula==="Cu(OH)₂")){const l=this.precipitates.find(c=>c.formula==="Cu(OH)₂");l.name="Copper(II) Oxide",l.formula="CuO",l.color=1120295,i&&i("Thermal Dehydration: Cu(OH)₂(Blue) —[Δ]→ CuO(Black) + H₂O","rxn",null)}this.temperature>56&&this.temperature<=80&&(this.solidGrams.Fe2O3&&this.solidGrams.AlPowder||this.solidGrams.NH4Cr2O7||this.solidGrams.KNO3Solid&&this.solidGrams.Charcoal)&&(this.steamRate=Math.max(this.steamRate,.32),Math.random()<e*3.5&&this.emitVfx("sparks",16347926,2)),this.temperature>80&&(this.solidGrams.Fe2O3||0)>.2&&(this.solidGrams.AlPowder||0)>.2&&(delete this.solidGrams.Fe2O3,delete this.components.Fe2O3,delete this.solidGrams.AlPowder,delete this.components.AlPowder,delete this.solidGrams.MgRibbon,delete this.components.MgRibbon,this.flashTimer=5.4,this.flashColor=16777215,this.steamRate=1,this.fumeRate=1,this.fumeColor=16708551,this.emitVfx("thermite",16707722,1),this.addPrecipitate("Molten Iron Slag","Fe(l)",16347926,2.8),this.lastEquation="Fe₂O₃ + 2 Al → 2 Fe(l) + Al₂O₃ + 3000K Spark Shower",this.recomputeVisuals(),i&&i("THERMITE IGNITION: Fe₂O₃ + 2 Al → 2 Fe(l) + Al₂O₃ + 3000K Spark Shower!","warn","thermite_forge",this.lastEquation)),this.temperature>72&&(this.solidGrams.KNO3Solid||0)>.2&&(this.solidGrams.Charcoal||0)>.2&&(delete this.solidGrams.KNO3Solid,delete this.components.KNO3Solid,delete this.solidGrams.Charcoal,delete this.components.Charcoal,delete this.solidGrams.Sulfur,delete this.components.Sulfur,this.flashTimer=4.6,this.flashColor=16498468,this.steamRate=1,this.fumeRate=1,this.fumeColor=15000807,this.emitVfx("explosion",16347926,1),this.emitVfx("vaporPlume",13948120,1),this.addPrecipitate("Potassium Sulfide Ash","K₂S/K₂CO₃",2565930,1.9),this.lastEquation="2 KNO₃ + S + 3 C → K₂S + N₂↑ + 3 CO₂↑",this.recomputeVisuals(),i&&i("BLACK POWDER DEFLAGRATION: 2 KNO₃ + S + 3 C → Flash, Sparks & Smoke!","warn","energetic_blast",this.lastEquation)),this.temperature>74&&(this.solidGrams.KNO3Solid||0)>.2&&(this.solidGrams.Sucrose||0)>.2&&(delete this.solidGrams.KNO3Solid,delete this.components.KNO3Solid,delete this.solidGrams.Sucrose,delete this.components.Sucrose,this.flashTimer=4,this.flashColor=16347926,this.steamRate=1,this.fumeRate=1,this.fumeColor=16317180,this.emitVfx("vaporPlume",16317180,1),this.emitVfx("explosion",16498468,1),this.addPrecipitate("Potassium Carbonate Ash","K₂CO₃",3359061,1.8),this.lastEquation="KNO₃ + Sucrose → N₂ + CO₂ + H₂O Dense Plume",this.recomputeVisuals(),i&&i("SMOKE PLUME: KNO₃ + Sucrose → Dense White N₂/CO₂/Steam Cloud!","warn","energetic_blast",this.lastEquation)),this.temperature>68&&(this.solidGrams.KClO3||0)>.2&&(this.solidGrams.Sucrose||0)>.2&&(delete this.solidGrams.KClO3,delete this.components.KClO3,delete this.solidGrams.Sucrose,delete this.components.Sucrose,this.flashTimer=4.4,this.flashColor=15235577,this.steamRate=1,this.fumeRate=1,this.fumeColor=16317180,this.emitVfx("explosion",15235577,1),this.emitVfx("vaporPlume",15984895,1),this.addPrecipitate("Carbon Char","C(s)",1976635,2),this.lastEquation="8 KClO₃ + C₁₂H₂₂O₁₁ → 8 KCl + 12 CO₂↑ + Lilac Fire",this.recomputeVisuals(),i&&i("SCREAMING OXIDATION: 8 KClO₃ + Sucrose → Lilac Fire Plume!","warn","energetic_blast",this.lastEquation)),this.temperature>82&&(this.solidGrams.NH4Cr2O7||0)>.2&&(delete this.solidGrams.NH4Cr2O7,delete this.components.NH4Cr2O7,this.flashTimer=5.6,this.flashColor=16739072,this.steamRate=1,this.fumeRate=.95,this.fumeColor=11006928,this.emitVfx("volcano",16347926,1),this.addPrecipitate("Chromium(III) Oxide","Cr₂O₃",1409085,2.4),this.lastEquation="(NH₄)₂Cr₂O₇ → Cr₂O₃(s) + N₂↑ + 4 H₂O↑",this.recomputeVisuals(),i&&i("CHEMICAL VOLCANO: (NH₄)₂Cr₂O₇ → Cr₂O₃ (Green Ash) + Sparks!","warn","energetic_blast",this.lastEquation)),this.temperature>68&&(this.solidGrams.ZnGranules||0)>.2&&(this.solidGrams.Sulfur||0)>.2&&(delete this.solidGrams.ZnGranules,delete this.components.ZnGranules,delete this.solidGrams.Sulfur,delete this.components.Sulfur,this.flashTimer=4.8,this.flashColor=3462041,this.steamRate=1,this.fumeRate=1,this.fumeColor=14870768,this.emitVfx("coloredFire",3462041,1),this.emitVfx("vaporPlume",14870768,1),this.addPrecipitate("Zinc Sulfide","ZnS",15857145,2.2),this.lastEquation="Zn(s) + S(s) —[Δ]→ ZnS(s) + Green-Blue Rocket Flash",this.recomputeVisuals(),i&&i("ROCKET PROPELLANT FLASH: Zn + S → ZnS + Emerald-Blue Flare!","warn","energetic_blast",this.lastEquation)),this.temperature>88&&(this.solidGrams.MgRibbon||0)>.2&&this.has("H2O",5)&&(delete this.solidGrams.MgRibbon,delete this.components.MgRibbon,this.consume("H2O",Math.min(this.components.H2O,8)),this.flashTimer=4.2,this.flashColor=16777215,this.steamRate=1,this.bubbleRate=1,this.emitVfx("explosion",16777215,1),this.addPrecipitate("Magnesium Oxide","MgO",16317180,1.5),this.lastEquation="Mg(s) + H₂O(g) —[Δ]→ MgO(s) + H₂↑ + Brilliant White UV Flash",this.recomputeVisuals(),i&&i("STEAM IGNITION: Mg + H₂O(g) → MgO + H₂↑ + White Flare!","warn","energetic_blast",this.lastEquation))}else if(t<0){const r=t/(o*4.18)*e*1.8;this.temperature=Math.max(-2,this.temperature+r),this.precipitates.find(c=>c.formula==="PbI₂")&&this.temperature<35&&Math.random()<e*2.5&&this.emitVfx("crystals",16436245,8)}else this.temperature+=(this.ambientTemp-this.temperature)*.08*e;if(this.totalVolumeMl>1&&this.temperature>=96){const r=Math.min(1,(this.temperature-95)/5);this.bubbleRate=Math.max(this.bubbleRate,r),this.steamRate=Math.max(this.steamRate,r*.92)}else this.totalVolumeMl>1&&this.temperature>65?this.steamRate=Math.max(this.steamRate*.98,(this.temperature-65)/35*.35):this.steamRate=Math.max(0,this.steamRate-e*.25);const a=this.precipitates.find(r=>r.formula==="PbI₂");a&&this.temperature>72&&(a.settledRatio=Math.min(1,a.settledRatio+e*.16))}else this.temperature+=(this.ambientTemp-this.temperature)*.2*e,this.bubbleRate=0,this.steamRate=0;this.bubbleRate=Math.max(0,this.bubbleRate-e*.036),this.fumeRate=Math.max(0,this.fumeRate-e*.028),this.foamLevel=Math.max(0,this.foamLevel-e*.024);for(const o of this.precipitates)n>40?(o.settledRatio=Math.max(.05,o.settledRatio-e*.45),this.centrifuged=!1):o.settledRatio<1&&(o.settledRatio=Math.min(1,o.settledRatio+e*.035))}getSummaryLines(){var o,a,r;const e=this.totalVolumeMl,t=Object.values(this.solidGrams).some(l=>l>.05);if(this.mysteryTag&&e>1)return[`UNKNOWN SAMPLE [?] • ${e.toFixed(1)} mL • ${this.temperature.toFixed(1)} °C`,"Test with reagents, pH meter & Flame Loop to identify!"];if(e<=.1&&!t&&this.precipitates.length===0)return[`Empty • Capacity ${this.capacityMl} mL`,`Tare: ${this.tareMass.toFixed(2)} g • Temp: ${this.temperature.toFixed(1)} °C`];const n=[];for(const[l,c]of Object.entries(this.components))c>.4&&((o=ct[l])==null?void 0:o.state)!=="solid"&&n.push(`${((a=ct[l])==null?void 0:a.formula)||l}(${c.toFixed(0)}mL)`);for(const[l,c]of Object.entries(this.solidGrams))c>.05&&n.push(`${((r=ct[l])==null?void 0:r.formula)||l}(${c.toFixed(1)}g)`);for(const l of this.precipitates)n.push(`${l.formula}↓(${l.grams.toFixed(1)}g)`);const i=[`${e.toFixed(1)}/${this.capacityMl} mL • pH ${this.pH.toFixed(2)} • ${this.temperature.toFixed(1)} °C`,`Mass: ${this.totalMassGrams.toFixed(2)} g`];return n.length>0&&i.push(n.slice(0,4).join(" + ")),i}predictMix(e){if(!e)return null;const t=r=>this.has(r,.5),n=["HCl","H2SO4","HNO3","CH3COOH","H2C2O4"],i=["NaOH","KOH","NH3","CaOH2"],o=["CuSO4","FeSO4","NiSO4","MnSO4","ZnSO4","H2SO4"],a=["HCl","NaCl","BaCl2","CaCl2","SrCl2","LiCl","FeCl3","CoCl2","CuCl2","AlCl3"];return e==="KSCN"&&t("FeCl3")||e==="FeCl3"&&t("KSCN")?"Blood-Red [Fe(SCN)]²⁺ complex (Fe³⁺ confirmed)":e==="Phenol"&&t("FeCl3")||e==="FeCl3"&&t("Phenol")?"Deep Violet Phenol–Fe(III) complex":e==="BromineWater"&&t("Phenol")||e==="Phenol"&&t("BromineWater")?"White 2,4,6-Tribromophenol↓ + Br₂ decolorizes":e==="KI"&&t("PbNO3")||e==="PbNO3"&&t("KI")?"Golden Rain PbI₂↓ shimmering yellow crystals":e==="K2CrO4"&&t("PbNO3")||e==="PbNO3"&&t("K2CrO4")?"Chrome-Yellow PbCrO₄↓ precipitate":e==="K4FeCN6"&&t("FeCl3")||e==="FeCl3"&&t("K4FeCN6")?"Royal Prussian Blue Fe₄[Fe(CN)₆]₃↓ pigment":e==="BaCl2"&&o.some(t)||o.includes(e)&&t("BaCl2")?"Dense white BaSO₄↓ precipitate (SO₄²⁻ test)":e==="AgNO3"&&a.some(t)||a.includes(e)&&t("AgNO3")?"Curdy white AgCl↓ precipitate (Cl⁻ test)":e==="NH3"&&(t("CuSO4")||t("CuCl2"))||(e==="CuSO4"||e==="CuCl2")&&t("NH3")?"Deep sapphire [Cu(NH₃)₄]²⁺ complex":e==="HCl"&&t("CoCl2")||e==="CoCl2"&&t("HCl")?"Pink → Blue [CoCl₄]²⁻ equilibrium shift":e==="H2O2"&&t("K2Cr2O7")&&t("H2SO4")?"Deep Blue Chromium Pentoxide (CrO₅) Butterfly!":e==="KMetal"&&this.totalVolumeMl>5||e==="H2O"&&t("KMetal")?"CAUTION: Explosive Lilac K + H₂O Fireball!":e==="NaMetal"&&this.totalVolumeMl>5||e==="H2O"&&t("NaMetal")?"CAUTION: Vigorous Na + H₂O golden spark burst!":e==="Glycerin"&&t("KMnO4Solid")||e==="KMnO4Solid"&&t("Glycerin")?"CAUTION: Spontaneous KMnO₄ + Glycerol ignition!":e==="HNO3"&&t("CuTurnings")||e==="CuTurnings"&&t("HNO3")?"CAUTION: Toxic brown NO₂↑ gas evolution (Use Hood)":e==="H2O2"&&(t("KI")||t("MnO2"))||(e==="KI"||e==="MnO2")&&t("H2O2")?"Rapid catalytic O₂↑ Elephant Toothpaste foam!":e==="Tollens"&&t("Glucose")||e==="Glucose"&&t("Tollens")?"Heat >42 °C for Reflective Silver Mirror Ag↓":e==="FehlingA"&&t("Glucose")||e==="Glucose"&&t("FehlingA")?"Heat >45 °C for Brick-Red Cu₂O↓":e==="Na2CO3"&&n.some(t)||n.includes(e)&&t("Na2CO3")?"Brisk CO₂↑ gas effervescence":n.includes(e)&&i.some(t)||i.includes(e)&&n.some(t)?"Exothermic Acid–Base Neutralization":null}}function It(s,e){s.traverse(t=>{t.userData.entity=e})}let br=null;function Kt(s,e,t=e,n=.62){br||(br=new Qe(2,2));const i=new Me({map:Ov(),transparent:!0,opacity:n,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),o=new w(br,i);return o.rotation.x=-Math.PI/2,o.scale.set(e,t,1),o.position.y=.0012,s.add(o),o}let wr=null,Er=null,Cr=null,Tr=null,Ar=null,Rr=null,Jh=null;const Pr=new Map,Ir=new Map;function gt(s,e,t,n=.012){const i=`${s.toFixed(3)}_${e.toFixed(3)}_${t.toFixed(3)}_${n.toFixed(3)}`;if(Ir.has(i))return Ir.get(i);const o=s/2-n,a=t/2-n,r=new Oa;r.moveTo(-o,-a-n),r.lineTo(o,-a-n),r.quadraticCurveTo(o+n,-a-n,o+n,-a),r.lineTo(o+n,a),r.quadraticCurveTo(o+n,a+n,o,a+n),r.lineTo(-o,a+n),r.quadraticCurveTo(-o-n,a+n,-o-n,a),r.lineTo(-o-n,-a),r.quadraticCurveTo(-o-n,-a-n,-o,-a-n);const l=Math.min(.008,n*.45),c=new Oo(r,{depth:Math.max(.01,e-l*2),bevelEnabled:!0,bevelThickness:l,bevelSize:l,bevelSegments:2,curveSegments:6});return c.rotateX(Math.PI/2),c.center(),Ir.set(i,c),c}function xi(){return wr||(wr=new Mn({color:15464703,transparent:!0,opacity:.28,roughness:.04,metalness:.06,clearcoat:1,clearcoatRoughness:.02,reflectivity:1,envMapIntensity:2.1,side:At,depthWrite:!1})),wr}function Li(){return Er||(Er=new Mn({color:14217471,transparent:!0,opacity:.54,roughness:.05,metalness:.08,clearcoat:1,envMapIntensity:1.9})),Er}function su(s){return s==="amber"||s==="dropper"?(Tr||(Tr=new ee({color:8138002,transparent:!0,opacity:.76,roughness:.1,metalness:.08,envMapIntensity:1.4})),Tr):(Cr||(Cr=new ee({color:15135999,transparent:!0,opacity:.36,roughness:.08,metalness:.1,envMapIntensity:1.5})),Cr)}function ou(){return Ar||(Ar=Fs(new ee({color:12766164,roughness:.74,metalness:.04}),{tintHex:11187391,strength:.14,roughBoost:.1,scale:6,sharpness:2.2})),Ar}function pt(s=13358561,e=.24){return new ee({color:s,roughness:e,metalness:.88})}function Qs(s,e,t=null){const n={beaker250:{name:"250 mL Borosilicate Beaker",cap:250,tare:112.4,rBottom:.048,rTop:.049,h:.125},beaker500:{name:"500 mL Borosilicate Beaker",cap:500,tare:176.2,rBottom:.062,rTop:.064,h:.155},flask250:{name:"250 mL Erlenmeyer Flask",cap:250,tare:124.8,rBottom:.056,rTop:.02,h:.165},volumetric250:{name:"250 mL Volumetric Flask",cap:250,tare:138,rBottom:.052,rTop:.014,h:.21},roundbottom500:{name:"500 mL Round-Bottom Flask",cap:500,tare:162.5,rBottom:.06,rTop:.019,h:.185},crucible:{name:"50 mL Porcelain Crucible",cap:50,tare:42.5,rBottom:.024,rTop:.036,h:.055},cylinder100:{name:"100 mL Graduated Cylinder",cap:100,tare:96.5,rBottom:.024,rTop:.024,h:.24},testtube:{name:"25 mL Glass Test Tube",cap:25,tare:24.1,rBottom:.014,rTop:.014,h:.14}},i=n[s]||n.beaker250,o=new Uv(i.tare,i.cap),a=new $e;a.position.copy(e);const r=s==="crucible",l=r?ou():xi();let c,h;if(s==="flask250"){const z=[new H(.001,.002),new H(i.rBottom,.004),new H(i.rBottom,.024),new H(.02,.115),new H(.02,.162),new H(.025,.166)];c=new tn(z,28);const le=[new H(.001,.005),new H(i.rBottom-.004,.007),new H(i.rBottom-.004,.022),new H(.021,.108),new H(.001,.108)];h=new tn(le,24)}else if(s==="volumetric250"){const z=[new H(.001,.002),new H(.044,.004),new H(.052,.036),new H(.038,.082),new H(.014,.11),new H(.014,.205),new H(.018,.21)];c=new tn(z,28);const le=[new H(.001,.005),new H(.041,.006),new H(.049,.036),new H(.034,.08),new H(.012,.108),new H(.001,.108)];h=new tn(le,22)}else if(s==="roundbottom500"){const z=[new H(.001,.004),new H(.045,.018),new H(.06,.062),new H(.048,.108),new H(.019,.132),new H(.019,.18),new H(.024,.185)];c=new tn(z,28);const le=[new H(.001,.007),new H(.042,.02),new H(.056,.062),new H(.042,.104),new H(.001,.104)];h=new tn(le,22)}else if(s==="crucible"){const z=[new H(.001,.001),new H(i.rBottom,.002),new H(i.rTop,i.h),new H(i.rTop+.003,i.h)];c=new tn(z,24),h=new Q(i.rTop*.8,i.rBottom*.88,i.h*.72,20),h.translate(0,i.h*.72/2+.004,0)}else if(s==="testtube"){const z=[new H(.001,.002),new H(.011,.006),new H(i.rBottom,.018),new H(i.rTop,i.h),new H(i.rTop+.0025,i.h+.002)];c=new tn(z,20),h=new Q(i.rBottom-.002,i.rBottom-.002,i.h*.78,16),h.translate(0,i.h*.78/2+.005,0)}else{const z=[new H(.001,.002),new H(i.rBottom,.003),new H(i.rTop,i.h),new H(i.rTop+.0035,i.h+.003)];c=new tn(z,28),h=new Q(i.rBottom-.003,i.rBottom-.003,i.h*.84,24),h.translate(0,i.h*.84/2+.005,0)}const d=new w(c,l);if(d.castShadow=!1,d.renderOrder=4,a.add(d),s==="roundbottom500"){const z=new w(new Ct(.036,.008,8,22),new ee({color:8738874,roughness:.88}));z.rotation.x=Math.PI/2,z.position.y=.008,a.add(z)}if(!r&&s!=="testtube"){const z=new w(new Q(i.rBottom*.99,i.rBottom*1.01,.006,26),Li());z.position.y=.003,a.add(z);const le=new w(new Ct(i.rTop+.0014,.0024,8,26),Li());if(le.rotation.x=Math.PI/2,le.position.y=i.h+.0015,a.add(le),s==="beaker250"||s==="beaker500"||s==="cylinder100"){const Le=new w(new di(.0065,.013,8,1,!0),Li());Le.rotation.z=-Math.PI/2.6,Le.position.set(i.rTop+.003,i.h+.0015,0),a.add(Le)}}if(s==="volumetric250"){const z=new w(new Ct(.0145,9e-4,6,20),new Me({color:3718648}));z.rotation.x=Math.PI/2,z.position.y=.165,a.add(z)}if(s==="beaker250"||s==="beaker500"||s==="cylinder100"){const z=new w(new Q(i.rTop+6e-4,i.rBottom+6e-4,i.h*.72,24,1,!0,0,Math.PI*.75),new Me({map:Pv(),transparent:!0,opacity:.9,side:At,depthWrite:!1}));z.position.y=i.h*.46,z.renderOrder=5,a.add(z)}if(s==="cylinder100"){const z=new w(new Q(.04,.042,.01,6),new ee({color:1976635,roughness:.4}));z.position.y=.005,a.add(z)}const u=new Mn({color:13363703,transparent:!0,opacity:.36,roughness:.04,metalness:.04,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.8,depthWrite:!1}),f=new w(h,u);f.visible=!1,f.renderOrder=2,a.add(f);const x=new Mn({color:16708551,transparent:!0,opacity:.44,roughness:.04,clearcoat:1,depthWrite:!1}),v=new w(new Q(i.rBottom*.9,i.rBottom*.9,i.h*.16,20),x);v.visible=!1,v.renderOrder=3,a.add(v);const p=new ee({color:15857145,metalness:.98,roughness:.06,transparent:!0,opacity:0,side:At}),m=new w(new Q(i.rBottom*.92,i.rBottom*.92,i.h*.58,22,1,!0),p);m.position.y=i.h*.31,m.visible=!1,a.add(m);const g=new w(new qn(i.rBottom*.65,i.rBottom*.92,20),new Me({color:16777215,transparent:!0,opacity:.25,side:At,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.visible=!1,a.add(g);const y=new E;let _=0;const R=new w(new Q(i.rBottom*.85,i.rBottom*.88,.012,20),new ee({color:16436245,roughness:.65}));R.position.y=.01,R.visible=!1,R.renderOrder=1,a.add(R);const A=new $e,C=new $e,I=new jl(.0052,0),M=new ee({color:9741240,metalness:.85,roughness:.3});for(let z=0;z<6;z++){const le=new w(I,M),Le=z/6*Math.PI*2;le.position.set(Math.cos(Le)*i.rBottom*.4,.009,Math.sin(Le)*i.rBottom*.4),C.add(le)}A.add(C);const S=new ee({color:16436245,roughness:.94,metalness:.05}),L=new w(new di(i.rBottom*.68,i.h*.16,18),S);L.position.y=i.h*.08+.004,L.visible=!1,A.add(L),A.visible=!1,a.add(A);const k=Kt(a,i.rBottom*1.48,i.rBottom*1.48,.56),B=new w(new Ds(.0034,.015,4,8),new ee({color:16317180,roughness:.2}));B.rotation.z=Math.PI/2,B.position.y=.009,B.visible=s!=="testtube"&&s!=="cylinder100"&&s!=="crucible",a.add(B);const W=new ee({color:16436245,transparent:!0,opacity:0,roughness:.75,depthWrite:!1}),X=new w(new Q(i.rBottom*.82,i.rBottom*.84,i.h*.55,16),W);X.position.y=i.h*.3,X.visible=!1,a.add(X);const q=new $e,ie=new ee({color:16317180,roughness:.88}),$=new Ql(i.rTop*.44,1),ue=[];for(let z=0;z<12;z++){const le=new w($,ie),Le=z/11,ze=z*1.45;le.position.set(Math.cos(ze)*i.rTop*.22*(1-Le*.3),i.h*.22+Le*i.h*1.35,Math.sin(ze)*i.rTop*.22*(1-Le*.3));const ke=.72+Math.sin(Le*Math.PI)*.55;le.userData.baseS=ke,le.userData.thresh=Le*.75,q.add(le),ue.push(le)}q.visible=!1,a.add(q);let xe=0;const Ae=new Me({color:3718648,transparent:!0,opacity:0,blending:Ln,depthWrite:!1}),qe=new w(new Ct(i.rBottom*.42,i.rBottom*.14,8,20),Ae);qe.rotation.x=Math.PI/2,qe.position.y=i.h*.25,qe.visible=!1,a.add(qe),Rr||(Rr=new sn(.0021,5,5)),Jh||(Jh=new sn(.018,6,6));const lt=[],Z=new Me({color:16777215,transparent:!0,opacity:.68}),he=new $e;for(let z=0;z<18;z++){const le=new w(Rr,Z);le.visible=!1,he.add(le),lt.push({mesh:le,phase:Math.random(),r:Math.random()*i.rBottom*.66,ang:Math.random()*Math.PI*2})}a.add(he);const ve={type:"vessel",kind:s,name:t||i.name,badge:r?"CERAMIC":"BOROSILICATE",mesh:a,mixture:o,spec:i,placedSlot:null,heatReceivedWatts:0,stirRpmReceived:0,moveTiltX:0,moveTiltZ:0,contactShadow:k,stirBar:B,updateVisuals(){const z=o.totalVolumeMl,le=Math.min(1,z/i.cap);if(le>.005){f.visible=!0,f.scale.y=Math.max(.05,le),u.color.copy(o.displayColor),u.opacity=Math.max(.28,o.opacity),(s==="beaker250"||s==="beaker500"||s==="cylinder100")&&(g.visible=!0,g.position.y=.005+le*i.h*.84);const ke=(o.components.BromineWater||0)+(o.components.Glycerin||0)+(o.components.Acetone||0),Y=(o.components.H2O||0)+(o.components.H2SO4||0)+(o.components.NaCl||0);ke>=2&&Y>=5&&le>.08&&!r?(v.visible=!0,v.position.y=Math.max(.015,le*i.h*.84-i.h*.075),x.color.setHex(o.components.BromineWater?12730636:o.components.Glycerin?16317180:14412542)):v.visible=!1}else f.visible=!1,v.visible=!1,g.visible=!1;if(o.silverMirror>.05?(m.visible=!0,p.opacity=Math.min(.88,o.silverMirror)):m.visible=!1,o.precipitates.length>0){const ke=o.precipitates[0];R.visible=ke.settledRatio>.1||o.centrifuged,R.material.color.setHex(ke.color),R.scale.y=Math.min(2.4,.5+ke.grams*.25);const Y=Math.max(0,1-ke.settledRatio);Y>.08&&!o.centrifuged&&le>.05?(X.visible=!0,W.color.setHex(ke.color),W.opacity=Math.min(.55,Y*.62),X.scale.y=Math.max(.15,le),X.position.y=le*i.h*.55*.52):X.visible=!1}else R.visible=!1,X.visible=!1;const Le=Object.values(o.solidGrams).some(ke=>ke>.05);if(A.visible=Le,Le){const ke=(o.solidGrams.AlPowder||0)>.05||(o.solidGrams.Sulfur||0)>.05||(o.solidGrams.Fe2O3||0)>.05||(o.solidGrams.Sucrose||0)>.05||(o.solidGrams.KNO3Solid||0)>.05||(o.solidGrams.KClO3||0)>.05||(o.solidGrams.NH4Cr2O7||0)>.05||(o.solidGrams.MnO2||0)>.05||(o.solidGrams.Charcoal||0)>.05||(o.solidGrams.KMnO4Solid||0)>.05,Y=o.solidGrams.CuTurnings?14251845:o.solidGrams.NH4Cr2O7?16347926:o.solidGrams.Fe2O3?10033947:o.solidGrams.KMnO4Solid?8591427:o.solidGrams.IodineSolid?3223169:o.solidGrams.Sulfur?16436245:o.solidGrams.Charcoal?1579035:o.solidGrams.MnO2||o.solidGrams.CaC2?1976635:14870768;C.visible=!ke,L.visible=ke,M.color.setHex(Y),S.color.setHex(Y)}if(o.has("LuminolGlow",2)?(u.emissive.setHex(165063),u.emissiveIntensity=.95):o.flashTimer>0?(u.emissive.setHex(o.flashColor),u.emissiveIntensity=.65):u.emissiveIntensity=0,(o.foamLevel>.1?o.foamLevel:0)>.05){q.visible=!0,ie.color.setHex(o.precipitates.some(ke=>ke.formula==="C(s)")?1579035:13358559);for(const ke of ue){const Y=Math.max(0,Math.min(1,(xe-ke.userData.thresh)/.28));ke.visible=Y>.02,ke.scale.setScalar(ke.userData.baseS*Y)}}else q.visible=!1},update(z,le,Le,ze){if(o.step(z,ve.heatReceivedWatts,ve.stirRpmReceived,Le),ve.heatReceivedWatts=0,ve.stirRpmReceived=0,o.foamLevel>.12?xe=Math.min(1,xe+z*.36):xe=Math.max(0,xe-z*.45),ve.updateVisuals(),ze&&o.pendingVfx.length>0)for(a.getWorldPosition(y);o.pendingVfx.length>0;){const O=o.pendingVfx.shift();ze.trigger(O.kind,y,O.color,O.count)}const ke=Math.max(o.steamRate,o.fumeRate);if(ze&&ke>.22&&(_+=z,_>=.14)){_=0,a.getWorldPosition(y),y.y+=i.h*.42;const O=o.fumeRate>o.steamRate?o.fumeColor:14870768;ze.trigger("smoke",y,O,1)}if(f.visible){const O=o.stirSpeed>10?Math.cos(le*18)*.025:0,De=o.stirSpeed>10?Math.sin(le*18)*.025:0,ae=Math.max(-.14,Math.min(.14,O+ve.moveTiltX)),Te=Math.max(-.14,Math.min(.14,De+ve.moveTiltZ));f.rotation.x+=(ae-f.rotation.x)*Math.min(1,z*12),f.rotation.z+=(Te-f.rotation.z)*Math.min(1,z*12),g.visible&&(g.rotation.x=Math.PI/2+f.rotation.x,g.rotation.y=f.rotation.z),ve.moveTiltX*=Math.exp(-8*z),ve.moveTiltZ*=Math.exp(-8*z)}if(f.visible&&(o.bubbleRate>.12||o.flashTimer>0||o.chameleonTimer>0)){if(qe.visible=!0,Ae.color.copy(o.flashTimer>0?new Ie(o.flashColor):o.displayColor),Ae.opacity=Math.min(.42,.14+o.bubbleRate*.25+(o.flashTimer>0?.22:0)),qe.rotation.z+=z*4.5,qe.position.y=Math.max(.014,Math.min(1,o.totalVolumeMl/i.cap)*i.h*.45),g.visible){const O=1+Math.sin(le*22)*.03*Math.min(1,o.bubbleRate+.3);g.scale.setScalar(O)}}else qe.visible=!1,g.scale.setScalar(1);B.visible&&o.stirSpeed>10&&(B.rotation.y+=z*(o.stirSpeed*.06));const Y=o.bubbleRate,de=Math.max(.02,Math.min(1,o.totalVolumeMl/i.cap)*i.h*.82);for(const O of lt)Y>.06&&o.totalVolumeMl>2?(O.mesh.visible=!0,O.phase=(O.phase+z*(.55+Y*1.35))%1,O.mesh.position.set(Math.cos(O.ang+le*1.4)*O.r,.008+O.phase*de,Math.sin(O.ang+le*1.4)*O.r)):O.mesh.visible=!1},getDetails:()=>o.getSummaryLines().join(`
`),getActions:z=>{if(z.heldItem&&z.heldItem!==ve){if(z.heldItem.type==="bottle")return[`[F] Dispense ${z.heldItem.reagent.formula} (${z.pourVolume} mL)`,"[E] Place / Swap"];if(z.heldItem.type==="vessel")return[`[F] Pour (${z.pourVolume} mL)`,"[E] Pick up"];if(z.heldItem.type==="flameloop")return["[G] / [F] Dip Pt Wire in sample"]}return["[E] Pick up","[T] Swirl / Stir","[Q] Rinse clean"]}};return It(a,ve),ve}function ic(s,e){const t=ct[s],n=new $e;n.position.copy(e);const i=t.bottleType==="dropper",o=t.bottleType==="jar",a=i?.022:o?.036:.038,r=i?.095:o?.115:.155,l=`${t.bottleType}_${a}_${r}`;if(!Pr.has(l)){const y=[new H(.001,0),new H(a,.003),new H(a,r*.68),new H(a*.48,r*.84),new H(a*.48,r),new H(a*.54,r)];Pr.set(l,{body:new tn(y,18),fill:new Q(a*.88,a*.88,r*.56,14),cap:new Q(a*.56,a*.56,.026,14),collar:new Ct(a*.5,.0025,6,14),label:new Q(a+8e-4,a+8e-4,r*.44,18,1,!0,-Math.PI*.55,Math.PI*1.1)})}const c=Pr.get(l),h=new w(c.body,su(t.bottleType));n.add(h);const d=new w(c.collar,pt(9741240,.4));d.rotation.x=Math.PI/2,d.position.y=r*.85,n.add(d);const u=new w(c.fill,new ee({color:t.color,transparent:!0,opacity:Math.max(.48,t.opacity),roughness:.16}));u.position.y=r*.31,n.add(u);const f=t.kind==="acid"?14427686:t.kind==="base"?2450411:t.kind==="oxidizer"?14251782:t.kind==="indicator"?1013358:t.kind==="organic"?223649:1579035,x=new w(c.cap,new ee({color:f,roughness:.35}));if(x.position.y=r+.01,n.add(x),i){const y=new w(new sn(.011,8,8),new ee({color:1579035,roughness:.6}));y.position.y=r+.03,n.add(y)}const v=Rv(t),p=new w(c.label,new ee({map:v,roughness:.45,side:At}));p.position.y=r*.38,n.add(p);const m=Kt(n,a*1.52,a*1.52,.58),g={type:"bottle",reagentId:s,reagent:t,name:t.name,badge:t.formula,mesh:n,capMesh:x,capHomeY:r+.01,contactShadow:m,placedSlot:null,getDetails:()=>`${t.formula} • ${t.molarity} M • ρ = ${t.density} g/mL
Nominal pH: ${t.pH.toFixed(1)} • NFPA: ${t.hazard}`,getActions:y=>y.heldItem===g?[`[F] Dispense (${y.pourVolume} mL)`,"[E] Place back"]:["[E] Pick up reagent bottle"]};return It(n,g),g}function kv(s){const e=new $e;e.position.copy(s);const t=new w(new Q(.006,.007,.14,12),new ee({color:165063,roughness:.35}));t.rotation.z=Math.PI/2,t.position.y=.008,e.add(t);const n=new w(new Q(.0012,.0012,.12,8),pt(14870768,.15));n.rotation.z=Math.PI/2,n.position.set(.12,.008,0),e.add(n);const i=new w(new Ct(.006,.0012,6,14),pt(16317180,.1));i.position.set(.184,.008,0),e.add(i);const o={type:"flameloop",name:"Platinum Flame Test Loop",badge:"FLAME TEST",mesh:e,dippedSalt:null,dippedColor:null,placedSlot:null,getDetails:()=>o.dippedSalt?`Sample on Loop: ${o.dippedSalt}
Aim at lit Bunsen Burner & press [F] or [G] for atomic emission!`:"Pick up [E], aim at a salt bottle/vessel & press [F] to coat loop, then test in Bunsen flame!",getActions:()=>["[E] Pick up / Place Platinum Loop","[F] Coat loop / Test in Flame"]};return It(e,o),o}function au(s){const e=new $e;e.position.copy(s);const t=new ee({color:1976635,roughness:.65,metalness:.55}),n=pt(),i=pt(13936719,.22),o=new w(new oe(.24,.018,.32),t);o.position.y=.009,o.castShadow=!0,e.add(o);const a=new w(new Q(.008,.008,.52,12),n);a.position.set(0,.26,-.11),e.add(a);const r=.22,l=new w(new Ct(.078,.006,8,22),n);l.rotation.x=Math.PI/2,l.position.set(0,r,.01),e.add(l);const c=new w(new Q(.005,.005,.12,8),n);c.rotation.x=Math.PI/2,c.position.set(0,r,-.055),e.add(c);const h=new w(new oe(.024,.026,.028),t);h.position.set(0,r,-.11),e.add(h);const d=new w(new oe(.15,.004,.15),new ee({map:Iv(),roughness:.65,metalness:.45}));d.position.set(0,r+.006,.01),e.add(d);const u=new Me({color:16347926,transparent:!0,opacity:0,blending:Ln,depthWrite:!1}),f=new w(new ss(.042,18),u);f.rotation.x=-Math.PI/2,f.position.set(0,r+.009,.01),e.add(f);const x=new w(new Q(.042,.052,.018,16),t);x.position.set(0,.026,.01),e.add(x);const v=new w(new Q(.009,.011,.12,14),i);v.position.set(0,.09,.01),e.add(v);const p=new w(new Q(.0125,.0125,.024,12),n);p.position.set(0,.048,.01),e.add(p);const m=new Zs([new E(-.04,.032,.01),new E(-.12,.016,-.04),new E(-.18,.012,-.14)]),g=new w(new Bi(m,12,.006,8,!1),new ee({color:1579035,roughness:.85}));e.add(g);const y=new w(new Q(.012,.012,.02,12),new ee({color:14427686,roughness:.35}));y.rotation.z=Math.PI/2,y.position.set(.035,.035,.01),e.add(y);const _=xv(.036,.145,3718648);_.mesh.position.set(0,.215,.01),_.mesh.visible=!1,e.add(_.mesh);const R=new w(new sn(.04,10,10),new Me({color:3718648,transparent:!0,opacity:.14,blending:Ln,depthWrite:!1}));R.position.set(0,.185,.01),R.visible=!1,e.add(R),Kt(e,.18,.22,.65);const A=new Ea(3718648,0,2.2);A.position.set(0,.21,.01),e.add(A);const C={owner:null,worldPos:new E(s.x,s.y+r+.008,s.z+.01),occupant:null},I={type:"equipment",equipKind:"bunsen",name:"Bunsen Burner & Ring Stand",badge:"HEATING",mesh:e,isLit:!1,loopFlameTimer:0,loopFlameColor:3718648,slot:C,getDetails:()=>{const M=C.occupant?`${C.occupant.name} (${C.occupant.mixture.temperature.toFixed(1)} °C)`:"No vessel on gauze";return`Gas Valve: ${I.isLit?"OPEN — FLAME ACTIVE (950 °C)":"CLOSED"}
Mounted: ${M}`},getActions:M=>{var S,L;return((S=M.heldItem)==null?void 0:S.type)==="flameloop"?["[F] Test Platinum Loop in Flame","[E] Toggle Gas Valve"]:((L=M.heldItem)==null?void 0:L.type)==="vessel"&&!C.occupant?["[E] Place vessel on ring stand"]:[`[E] ${I.isLit?"Extinguish":"Ignite"} Bunsen Burner`]},interact:M=>{var S,L;if(((S=M.heldItem)==null?void 0:S.type)==="vessel"&&!C.occupant){M.placeHeldInSlot(C);return}I.isLit=!I.isLit,_.mesh.visible=I.isLit,R.visible=I.isLit,A.intensity=I.isLit?1.55:0,y.rotation.x+=Math.PI/2,I.isLit?(We.playIgnite(),We.setHumLoop("bunsen",!0,320,"bandpass",.024),(L=M.unlockAchievement)==null||L.call(M,"first_flame")):(We.setHumLoop("bunsen",!1),We.playBeep(640)),M.notify(`Bunsen Burner ${I.isLit?"ignited":"extinguished"}.`)},update:(M,S)=>{if(I.loopFlameTimer>0&&(I.loopFlameTimer-=M),I.isLit){const L=.93+Math.sin(S*28)*.07+Math.cos(S*43)*.04;_.update(S);let k=3718648;if(I.loopFlameTimer>0)k=I.loopFlameColor;else if(C.occupant){C.occupant.heatReceivedWatts=520;const B=C.occupant.mixture.getFlameColorHex();B&&(k=B)}_.setColor(k),R.material.color.setHex(k),A.color.setHex(k),A.intensity=1.55*L,u.opacity=.36*L}else u.opacity*=.92}};return C.owner=I,It(e,I),{entity:I,slot:C}}function ru(s){const e=new $e;e.position.copy(s),Kt(e,.16,.18,.62);const t=new w(gt(.24,.075,.28,.014),new ee({color:1976635,roughness:.36,metalness:.45}));t.position.y=.042,t.castShadow=!0,e.add(t);const n=new w(new Qe(.18,.045),new ee({map:Lo(),roughness:.5}));n.rotation.y=Math.PI/2,n.position.set(.121,.042,0),e.add(n);const i=new ee({color:592139,roughness:.9});for(const[p,m]of[[-.1,-.11],[.1,-.11],[-.1,.11],[.1,.11]]){const g=new w(new Q(.012,.014,.008,8),i);g.position.set(p,.004,m),e.add(g)}const o=new ee({color:14427686,roughness:.3,metalness:.3}),a=[];for(const p of[-.095,.095]){const m=new w(new Q(.014,.015,.018,12),o);m.rotation.x=Math.PI/2,m.position.set(p,.044,.145);const g=new w(new oe(.003,.02,.01),new Me({color:16777215}));g.position.set(0,.006,-.008),m.add(g),e.add(m),a.push(m)}const r=Fs(new ee({color:12371665,emissive:16726784,emissiveIntensity:0,roughness:.72,metalness:.04}),{tintHex:10661304,strength:.14,roughBoost:.1,scale:6.5}),l=new w(new oe(.19,.014,.19),r);l.position.set(0,.086,-.025),e.add(l);const c=new Me({color:16729344,transparent:!0,opacity:0}),h=new w(new qn(.045,.068,24),c);h.rotation.x=-Math.PI/2,h.position.set(0,.094,-.025),e.add(h);const d=gn(300,110),u=new w(new Qe(.14,.048),new Me({map:d.texture}));u.position.set(0,.046,.141),e.add(u);const f={owner:null,worldPos:new E(s.x,s.y+.089,s.z-.025),occupant:null},x=[{label:"STANDBY",rpm:0,watts:0,targetC:22},{label:"STIR 500 RPM",rpm:500,watts:0,targetC:22},{label:"STIR + HEAT (85°C)",rpm:650,watts:280,targetC:85},{label:"MAX BOIL (220°C)",rpm:800,watts:560,targetC:120}],v={type:"equipment",equipKind:"hotplate",name:"Magnetic Stirrer / Hotplate",badge:"STIR & HEAT",mesh:e,modeIdx:0,slot:f,getDetails:()=>{const p=x[v.modeIdx],m=f.occupant?`${f.occupant.name} (${f.occupant.mixture.temperature.toFixed(1)} °C)`:"Plate Empty";return`Mode: ${p.label}
On Plate: ${m}`},getActions:p=>{var m;return((m=p.heldItem)==null?void 0:m.type)==="vessel"&&!f.occupant?["[E] Place vessel on hotplate"]:["[E] Cycle Stir / Heat Mode"]},interact:p=>{var m;if(((m=p.heldItem)==null?void 0:m.type)==="vessel"&&!f.occupant){p.placeHeldInSlot(f);return}v.modeIdx=(v.modeIdx+1)%x.length,a.forEach((g,y)=>{g.rotation.y=(y===0?1:-1)*v.modeIdx*.65}),We.playBeep(980+v.modeIdx*120),p.notify(`Hotplate set to: ${x[v.modeIdx].label}`)},update:(p,m)=>{const g=x[v.modeIdx],y=g.watts>0?.25+g.watts/560*.55:0;if(r.emissiveIntensity+=(y-r.emissiveIntensity)*Math.min(1,p*3),c.opacity+=((g.watts>0?.65:0)-c.opacity)*Math.min(1,p*3),f.occupant&&(f.occupant.heatReceivedWatts=g.watts,f.occupant.stirRpmReceived=g.rpm),Math.floor(m*6)!==Math.floor((m-p)*6)){const _=f.occupant?f.occupant.mixture.temperature:g.targetC;d.update((R,A,C)=>{R.fillStyle="#071324",R.fillRect(0,0,A,C),R.fillStyle=g.watts>0?"#fb7185":"#38bdf8",R.font="bold 26px Consolas, monospace",R.fillText(`TEMP: ${_.toFixed(1)} C`,14,42),R.fillStyle="#34d399",R.fillText(`STIR: ${g.rpm} RPM`,14,86)})}}};return f.owner=v,It(e,v),{entity:v,slot:f}}function zv(s){const e=new $e;e.position.copy(s),Kt(e,.18,.22,.64);const t=new w(gt(.28,.08,.34,.016),new ee({color:12240078,roughness:.64,metalness:.14}));t.position.y=.04,t.castShadow=!0,e.add(t);for(const[p,m]of[[-.12,-.15],[.12,-.15],[-.12,.15],[.12,.15]]){const g=new w(new Q(.011,.014,.012,8),pt(1976635));g.position.set(p,.006,m),e.add(g)}const n=new w(gt(.26,.058,.06,.009),new ee({color:988970,roughness:.3,metalness:.4}));n.position.set(0,.036,.175),n.rotation.x=-.45,e.add(n);const i=xi(),o=new w(new oe(.008,.2,.22),i);o.position.set(-.11,.18,-.02),e.add(o);const a=new w(new oe(.008,.2,.22),i);a.position.set(.11,.18,-.02),e.add(a);const r=new w(new oe(.22,.2,.008),i);r.position.set(0,.18,-.13),e.add(r);const l=new w(new oe(.22,.008,.22),i);l.position.set(0,.28,-.02),e.add(l);const c=pt(6583435,.35);for(const[p,m]of[[-.11,-.13],[.11,-.13],[-.11,.09],[.11,.09]]){const g=new w(new oe(.012,.205,.012),c);g.position.set(p,.18,m),e.add(g)}const h=new w(new Ct(.074,.004,6,22),pt(1976635));h.rotation.x=Math.PI/2,h.position.set(0,.084,-.02),e.add(h);const d=new w(new Q(.068,.068,.008,22),pt());d.position.set(0,.086,-.02),e.add(d);const u=gn(320,110),f=new w(new Qe(.19,.048),new Me({map:u.texture}));f.position.set(0,.052,.2),f.rotation.x=-.45,e.add(f);const x={owner:null,worldPos:new E(s.x,s.y+.09,s.z-.02),occupant:null},v={type:"equipment",equipKind:"balance",name:"Digital Analytical Balance (0.001 g)",badge:"MASS",mesh:e,tareOffset:0,slot:x,getDetails:()=>{const p=x.occupant?x.occupant.mixture.totalMassGrams:0;return`Reading: ${Math.max(0,p-v.tareOffset).toFixed(3)} g
Sample: ${x.occupant?x.occupant.name:"Pan Empty"}`},getActions:p=>{var m;return((m=p.heldItem)==null?void 0:m.type)==="vessel"&&!x.occupant?["[E] Place on weighing pan"]:["[E] Zero / Tare Balance"]},interact:p=>{var m,g;if(((m=p.heldItem)==null?void 0:m.type)==="vessel"&&!x.occupant){p.placeHeldInSlot(x),(g=p.unlockAchievement)==null||g.call(p,"precision_mass");return}v.tareOffset=x.occupant?x.occupant.mixture.totalMassGrams:0,We.playBeep(1450),p.notify("Analytical Balance tared to 0.000 g.")},update:(p,m)=>{if(Math.floor(m*6)!==Math.floor((m-p)*6)){const g=x.occupant?x.occupant.mixture.totalMassGrams:0,y=Math.max(0,g-v.tareOffset);u.update((_,R,A)=>{_.fillStyle="#071c16",_.fillRect(0,0,R,A),_.fillStyle="#4ade80",_.font="bold 42px Consolas, monospace",_.fillText(`${y.toFixed(3)} g`,18,62),_.font="16px Segoe UI, sans-serif",_.fillStyle="#86efac",_.fillText(x.occupant?"STABLE • ANALYTICAL":"READY • PLACE SAMPLE",18,94)})}}};return x.owner=v,It(e,v),{entity:v,slot:x}}function Gv(s){const e=new $e;e.position.copy(s),Kt(e,.15,.15,.6);const t=new w(new oe(.18,.11,.18),new ee({color:988970,roughness:.35}));t.position.set(-.08,.055,0),t.castShadow=!0,e.add(t);const n=gn(280,140),i=new w(new Qe(.15,.075),new Me({map:n.texture}));i.position.set(-.08,.065,.091),e.add(i);const o=new w(new Q(.065,.065,.014,20),pt(4674921));o.position.set(.11,.007,0),e.add(o);const a=new w(new Q(.007,.007,.32,10),pt());a.position.set(.04,.16,-.05),e.add(a);const r=new $e;r.position.set(.04,.28,-.05);const l=new w(new oe(.09,.012,.014),pt());l.position.set(.04,0,.025),r.add(l);const c=new w(new Q(.006,.006,.17,10),new ee({color:3718648,roughness:.25}));c.position.set(.07,-.08,.05),r.add(c);const h=new w(new sn(.007,8,8),Li());h.position.set(.07,-.168,.05),r.add(h),e.add(r);const d=new Zs([new E(-.08,.07,-.08),new E(-.02,.22,-.12),new E(.11,.29,0)]),u=new w(new Bi(d,12,.0035,6,!1),new ee({color:592139,roughness:.8}));e.add(u);const f={owner:null,worldPos:new E(s.x+.11,s.y+.014,s.z),occupant:null},x={type:"equipment",equipKind:"phmeter",name:"Digital pH / mV Meter",badge:"ELECTRODE",mesh:e,probeDipped:!1,slot:f,getDetails:()=>{if(!f.occupant)return"Place a beaker/flask on the pH stage to measure.";const v=f.occupant.mixture.pH,p=(7-v)*59.16;return`Live pH: ${v.toFixed(2)}  (${p>=0?"+":""}${p.toFixed(1)} mV)
Temp: ${f.occupant.mixture.temperature.toFixed(1)} °C`},getActions:v=>{var p;return((p=v.heldItem)==null?void 0:p.type)==="vessel"&&!f.occupant?["[E] Place vessel on pH stage"]:["[E] Dip / Raise Glass Electrode"]},interact:v=>{var p;if(((p=v.heldItem)==null?void 0:p.type)==="vessel"&&!f.occupant){v.placeHeldInSlot(f),x.probeDipped=!0;return}x.probeDipped=!x.probeDipped,We.playBeep(1180),x.probeDipped&&f.occupant&&v.notify(`pH Probe reading: pH ${f.occupant.mixture.pH.toFixed(2)}`)},update:(v,p)=>{const m=x.probeDipped&&f.occupant?.21:.285;if(r.position.y+=(m-r.position.y)*Math.min(1,v*8),Math.floor(p*6)!==Math.floor((p-v)*6)){const g=f.occupant&&f.occupant.mixture.totalVolumeMl>1,y=g?f.occupant.mixture.pH:7,_=g?(7-y)*59.16:0;n.update((R,A,C)=>{R.fillStyle="#08182b",R.fillRect(0,0,A,C),R.fillStyle=y<6.5?"#fb7185":y>7.5?"#60a5fa":"#34d399",R.font="bold 46px Consolas, monospace",R.fillText(g?`pH ${y.toFixed(2)}`:"pH --.--",16,62),R.fillStyle="#cbd5e1",R.font="20px Consolas, monospace",R.fillText(`${_>=0?"+":""}${_.toFixed(1)} mV`,18,108)})}}};return f.owner=x,It(e,x),{entity:x,slot:f}}function Vv(s){const e=new $e;e.position.copy(s),Kt(e,.19,.14,.6);const t=new w(gt(.2,.1,.18,.014),new ee({color:988970,roughness:.32,metalness:.35}));t.position.set(-.07,.05,0),t.castShadow=!0,e.add(t);const n=gn(280,140),i=new w(new Qe(.16,.075),new Me({map:n.texture}));i.position.set(-.07,.062,.091),e.add(i);const o=new w(new Q(.065,.068,.014,22),pt(4674921));o.position.set(.12,.007,0),e.add(o);const a=new w(new Q(.007,.007,.32,10),pt());a.position.set(.05,.16,-.05),e.add(a);const r=new $e;r.position.set(.05,.275,-.05);const l=new w(new oe(.09,.012,.014),pt());l.position.set(.04,0,.025),r.add(l);const c=new w(new Q(.008,.007,.16,10),new ee({color:165063,roughness:.25}));c.position.set(.07,-.08,.05),r.add(c);const h=new w(new Q(.006,.006,.02,10),pt(14870768));h.position.set(.07,-.165,.05),r.add(h),e.add(r);const d=new w(new Bi(new Zs([new E(-.07,.07,-.08),new E(-.01,.21,-.12),new E(.12,.285,0)]),10,.0035,6,!1),new ee({color:592139,roughness:.85}));e.add(d);const u={owner:null,worldPos:new E(s.x+.12,s.y+.014,s.z),occupant:null};function f(v){if(!v||v.totalVolumeMl<1)return 0;let p=0;for(const[m,g]of Object.entries(v.components)){const y=ct[m];if(!y){p+=g*.45;continue}y.kind==="acid"||y.kind==="base"?p+=g*y.molarity*(y.strength||1)*.35:y.kind==="salt"&&(p+=g*y.molarity*.42)}return Math.min(240,p/v.totalVolumeMl*85)}const x={type:"equipment",equipKind:"conductivity",name:"Digital Conductivity / TDS Meter",badge:"ELECTROLYTE",mesh:e,slot:u,getDetails:()=>{if(!u.occupant)return"Place a solution to measure ionic conductivity (mS/cm).";const v=f(u.occupant.mixture);return`Conductivity: ${v.toFixed(2)} mS/cm
TDS: ${(v*640).toFixed(0)} ppm`},getActions:v=>{var p;return((p=v.heldItem)==null?void 0:p.type)==="vessel"&&!u.occupant?["[E] Place sample on conductivity stage"]:["[E] Measure Conductivity"]},interact:v=>{var p;if(((p=v.heldItem)==null?void 0:p.type)==="vessel"&&!u.occupant){v.placeHeldInSlot(u);return}if(u.occupant){const m=f(u.occupant.mixture);We.playBeep(1360),v.notify(`Conductivity: ${m.toFixed(2)} mS/cm (${m>20?"Strong Electrolyte":m>2?"Weak Electrolyte":"Non-Electrolyte"})`)}},update:(v,p)=>{if(Math.floor(p*5)!==Math.floor((p-v)*5)){const m=u.occupant?f(u.occupant.mixture):0;n.update((g,y,_)=>{g.fillStyle="#091526",g.fillRect(0,0,y,_),g.fillStyle="#38bdf8",g.font="bold 34px Consolas, monospace",g.fillText(`${m.toFixed(2)} mS/cm`,16,62),g.fillStyle="#93c5fd",g.font="18px Consolas, monospace",g.fillText(`TDS: ${(m*640).toFixed(0)} ppm`,16,108)})}}};return u.owner=x,It(e,x),{entity:x,slot:u}}function Wv(s){const e=new $e;e.position.copy(s),Kt(e,.24,.22,.66);const t=new w(gt(.46,.15,.34,.022),new ee({color:12108492,roughness:.64,metalness:.14}));t.position.y=.075,t.castShadow=!0,e.add(t);const n=new w(new Qe(.38,.065),new ee({map:jn("ALCHEMIA UV-1900i","DUAL-BEAM SPECTROPHOTOMETER","#38bdf8",["SCAN","ZERO","LAMP"])}));n.position.set(0,.058,.171),e.add(n);const i=new w(gt(.21,.042,.26,.014),new ee({color:1976635,roughness:.3,metalness:.5}));i.position.set(-.09,.165,-.02),e.add(i);const o=new w(gt(.14,.015,.14,.008),new ee({color:592139,roughness:.55}));o.position.set(-.09,.186,0),e.add(o);const a=new w(new Ct(.052,.004,8,22),new Me({color:3718648}));a.rotation.x=Math.PI/2,a.position.set(-.09,.195,0),e.add(a);const r=new w(gt(.22,.125,.024,.01),new ee({color:988970,roughness:.3}));r.position.set(.1,.175,.04),r.rotation.x=-Math.PI/3.2,e.add(r);const l=gn(360,200);l.update((u,f,x)=>{u.fillStyle="#040b16",u.fillRect(0,0,f,x);const v=u.createLinearGradient(25,0,f-20,0);v.addColorStop(0,"#6366f1"),v.addColorStop(.28,"#38bdf8"),v.addColorStop(.52,"#22c55e"),v.addColorStop(.75,"#eab308"),v.addColorStop(1,"#ef4444"),u.fillStyle=v,u.fillRect(25,x-22,f-45,8),u.strokeStyle="#38bdf8",u.lineWidth=2.5,u.beginPath();for(let p=25;p<=f-20;p+=5){const m=x-36-Math.exp(-Math.pow((p-190)/48,2))*80;p===25?u.moveTo(p,m):u.lineTo(p,m)}u.stroke(),u.fillStyle="#e0f2fe",u.font="bold 16px Consolas, monospace",u.fillText("UV-VIS READY • LOAD SAMPLE [E]",22,26)});const c=new w(new Qe(.19,.105),new Me({map:l.texture}));c.position.set(.1,.189,.049),c.rotation.x=-Math.PI/3.2,e.add(c);const h={owner:null,worldPos:new E(s.x-.09,s.y+.194,s.z),occupant:null},d={type:"equipment",equipKind:"spectro",name:"UV-Vis Spectrophotometer",badge:"OPTICS 380–750nm",mesh:e,lastScanPeak:null,slot:h,getDetails:()=>h.occupant?`Sample: ${h.occupant.name}
${d.lastScanPeak?`Peak λ_max: ${d.lastScanPeak} nm`:"Press [E] to run wavelength scan"}`:"Place a filled sample vessel on the optical bay and press [E] to scan.",getActions:u=>{var f;return((f=u.heldItem)==null?void 0:f.type)==="vessel"&&!h.occupant?["[E] Load sample onto optical bay"]:["[E] Run UV-Vis Absorbance Scan"]},interact:u=>{var g,y;if(((g=u.heldItem)==null?void 0:g.type)==="vessel"&&!h.occupant){u.placeHeldInSlot(h);return}if(!h.occupant||h.occupant.mixture.totalVolumeMl<1){u.notify("Place a filled sample vessel on the Spectrophotometer first.","warn");return}const f=h.occupant.mixture,x=f.components||{},v=[];if((x.KMnO4||0)>.2&&v.push([525,1.35,22],[546,1.25,24]),(x.FeSCNComplex||0)>.2&&v.push([462,1.45,36]),(x.CuNH3Complex||0)>.2&&v.push([612,1.38,44]),((x.CuSO4||0)>.5||(x.CuCl2||0)>.5)&&v.push([710,.95,58]),(x.CrO5Blue||0)>.2&&v.push([582,1.42,34]),(x.CoCl2||0)>.2&&v.push([512,.92,30]),(x.CoCl4Complex||0)>.2&&v.push([665,1.36,36]),(x.BrownRingComplex||0)>.2&&v.push([452,1.4,42]),(x.LuminolGlow||0)>.2&&v.push([425,1.5,28]),(x.NiSO4||0)>.4&&v.push([395,.85,32],[655,.65,42]),v.length===0){const _=f.color,R=1-_.r,A=1-_.g,C=1-_.b,I=R>=A&&R>=C?635:A>=R&&A>=C?530:435;v.push([I,Math.min(1.6,.35+f.opacity*1.2),46])}let p=v[0][0],m=0;for(const[_,R]of v)R>m&&(m=R,p=_);d.lastScanPeak=p,l.update((_,R,A)=>{_.fillStyle="#040b16",_.fillRect(0,0,R,A),_.strokeStyle="#1e3a5f",_.lineWidth=1;for(let I=30;I<R;I+=50)_.beginPath(),_.moveTo(I,16),_.lineTo(I,A-28),_.stroke();const C=_.createLinearGradient(25,0,R-15,0);C.addColorStop(0,"#6366f1"),C.addColorStop(.28,"#38bdf8"),C.addColorStop(.52,"#22c55e"),C.addColorStop(.75,"#eab308"),C.addColorStop(1,"#ef4444"),_.fillStyle=C,_.fillRect(25,A-22,R-40,7),_.strokeStyle="#38bdf8",_.lineWidth=3,_.beginPath();for(let I=25;I<=R-15;I+=4){const M=380+(I-25)/(R-40)*370;let S=0;for(const[k,B,W]of v){const X=(M-k)/W;S+=Math.exp(-X*X)*B}S=Math.min(1.85,S);const L=A-32-S*74;I===25?_.moveTo(I,L):_.lineTo(I,L)}_.stroke(),_.fillStyle="#e2e8f0",_.font="bold 16px Consolas, monospace",_.fillText(`λ_max=${p}nm | A=${m.toFixed(2)} | BEER-LAMBERT`,18,22)}),We.playBeep(1560),(y=u.unlockAchievement)==null||y.call(u,"spectro_scan"),u.notify(`UV-Vis Scan Complete: Peak absorbance at λ = ${p} nm`)},update:()=>{}};return h.owner=d,It(e,d),{entity:d,slot:h}}function qv(s){const e=new $e;e.position.copy(s),Kt(e,.19,.19,.64);const t=new w(new Q(.145,.16,.17,22),new ee({color:11976907,roughness:.68,metalness:.14}));t.position.y=.085,t.castShadow=!0,e.add(t);const n=new w(new Q(.1,.11,.03,12),pt(3359061));n.position.y=.175;for(let x=0;x<6;x++){const v=x/6*Math.PI*2,p=new w(new Q(.015,.015,.034,8),new ee({color:592139,roughness:.6}));p.position.set(Math.cos(v)*.068,.004,Math.sin(v)*.068),n.add(p);const m=new w(new Q(.01,.006,.04,8),Li());m.position.set(Math.cos(v)*.068,.022,Math.sin(v)*.068),n.add(m);const g=new w(new Q(.011,.011,.006,8),new ee({color:165063,roughness:.35}));g.position.set(Math.cos(v)*.068,.044,Math.sin(v)*.068),n.add(g)}e.add(n);const i=new w(gt(.18,.068,.04,.008),new ee({color:988970,roughness:.3}));i.position.set(0,.06,.145),i.rotation.x=-.35,e.add(i);const o=gn(240,84);o.update((x,v,p)=>{x.fillStyle="#041224",x.fillRect(0,0,v,p),x.fillStyle="#38bdf8",x.font="bold 24px Consolas, monospace",x.fillText("6000 RPM",14,38),x.fillStyle="#bae6fd",x.font="14px Consolas, monospace",x.fillText("ROTOR LOCKED • READY",14,66)});const a=new w(new Qe(.14,.048),new Me({map:o.texture}));a.position.set(0,.064,.166),a.rotation.x=-.35,e.add(a);const r=new Me({color:3718648}),l=new w(new Ct(.146,.003,6,28),r);l.rotation.x=Math.PI/2,l.position.y=.172,e.add(l);const c=new $e;c.position.set(0,.175,-.14);const h=[new H(.142,0),new H(.142,.08),new H(.11,.145),new H(.03,.165),new H(.001,.168)],d=new w(new tn(h,24),xi());d.position.set(0,0,.14),c.add(d),c.rotation.x=-Math.PI*.48,e.add(c);const u={owner:null,worldPos:new E(s.x,s.y+.185,s.z),occupant:null},f={type:"equipment",equipKind:"centrifuge",name:"Benchtop Centrifuge (6,000 RPM)",badge:"SEPARATION",mesh:e,spinning:!1,spinTimer:0,slot:u,getDetails:()=>`Status: ${f.spinning?`SPINNING 6,000 RPM (${f.spinTimer.toFixed(1)}s)`:"IDLE"}
Sample: ${u.occupant?u.occupant.name:"Rotor Empty"}`,getActions:x=>{var v;return((v=x.heldItem)==null?void 0:v.type)==="vessel"&&!u.occupant?["[E] Load tube/vessel into rotor"]:["[E] Start / Stop Centrifuge"]},interact:x=>{var v,p;if(((v=x.heldItem)==null?void 0:v.type)==="vessel"&&!u.occupant){x.placeHeldInSlot(u);return}if(!u.occupant){x.notify("Load a sample vessel into the centrifuge first.","warn");return}f.spinning=!f.spinning,f.spinTimer=f.spinning?4:0,We.playBeep(f.spinning?1320:720),f.spinning&&((p=x.unlockAchievement)==null||p.call(x,"centrifuge_spin"),x.notify("Centrifuge spinning up to 6,000 RPM..."))},update:x=>{const v=f.spinning?0:-Math.PI*.45;if(c.rotation.x+=(v-c.rotation.x)*Math.min(1,x*10),f.spinning&&(n.rotation.y+=x*32,u.occupant&&(u.occupant.mesh.rotation.y+=x*32),f.spinTimer-=x,f.spinTimer<=0)){if(f.spinning=!1,u.occupant){u.occupant.mixture.centrifuged=!0;for(const p of u.occupant.mixture.precipitates)p.settledRatio=1;u.occupant.mixture.recomputeVisuals(),u.occupant.updateVisuals()}We.playBeep(1640)}}};return u.owner=f,It(e,f),{entity:f,slot:u}}function $v(s){const e=new $e;e.position.copy(s),Kt(e,.12,.12,.58);const t=new w(new Q(.075,.095,.11,20),new ee({color:988970,roughness:.38,metalness:.35}));t.position.y=.055,t.castShadow=!0,e.add(t);const n=new w(new Q(.042,.032,.025,18),new ee({color:165063,roughness:.55}));n.position.y=.12,e.add(n);const i={owner:null,worldPos:new E(s.x,s.y+.128,s.z),occupant:null},o={type:"equipment",equipKind:"vortex",name:"Vortex Orbital Mixer (2,800 RPM)",badge:"MIXING",mesh:e,active:!1,slot:i,getDetails:()=>`Status: ${o.active?"MIXING 2,800 RPM":"STANDBY"}
Sample: ${i.occupant?i.occupant.name:"Empty"}`,getActions:a=>{var r;return((r=a.heldItem)==null?void 0:r.type)==="vessel"&&!i.occupant?["[E] Place tube/vessel on cup"]:["[E] Toggle Vortex Mixing"]},interact:a=>{var r;if(((r=a.heldItem)==null?void 0:r.type)==="vessel"&&!i.occupant){a.placeHeldInSlot(i),o.active=!0;return}o.active=!o.active,We.playBeep(o.active?1420:680),a.notify(`Vortex Mixer ${o.active?"started (2,800 RPM)":"stopped"}.`)},update:(a,r)=>{o.active?(n.position.x=Math.cos(r*55)*.005,n.position.z=Math.sin(r*55)*.005,i.occupant&&(i.occupant.stirRpmReceived=1800,i.occupant.mesh.position.x=i.worldPos.x+n.position.x,i.occupant.mesh.position.z=i.worldPos.z+n.position.z)):(n.position.x=0,n.position.z=0,i.occupant&&(i.occupant.mesh.position.x=i.worldPos.x,i.occupant.mesh.position.z=i.worldPos.z))}};return i.owner=o,It(e,o),{entity:o,slot:i}}function lu(s,e="NaOH",t=null){const n=new $e;n.position.copy(s);const i=ct[e]||ct.NaOH,o=new w(gt(.24,.02,.28,.012),Fs(new ee({color:11976907,roughness:.72,metalness:.08}),{tintHex:10135218,strength:.15,roughBoost:.1,scale:5.5}));o.position.y=.01,o.castShadow=!0,n.add(o);const a=new w(gt(.16,.006,.16,.008),new ee({color:12963543,roughness:.68,metalness:.02}));a.position.set(0,.022,.01),n.add(a);const r=new w(new Q(.008,.008,.68,10),pt());r.position.set(0,.35,-.1),n.add(r);const l=new w(new oe(.055,.018,.11),pt(4674921));l.position.set(0,.48,-.045),n.add(l);for(const g of[-.016,.016]){const y=new w(new oe(.008,.022,.026),pt(9741240));y.position.set(g,.48,.01),n.add(y)}const c=new w(new Q(.01,.01,.46,14),xi());c.position.set(0,.44,.01),n.add(c);const h=new w(new Q(.017,.01,.024,14,1,!0),xi());h.position.set(0,.68,.01),n.add(h);const d=new $e;d.position.set(0,.235,.01);const u=new w(new Q(.0075,.0075,.4,12),new ee({color:i.color,transparent:!0,opacity:Math.max(.55,i.opacity)}));u.position.y=.2,d.add(u),n.add(d);const f=new w(new oe(.038,.012,.012),new ee({color:e==="KMnO4"?8266446:165063,roughness:.3}));f.position.set(0,.22,.01),n.add(f);const x=new w(new Q(.005,.0022,.032,10),Li());x.position.set(0,.195,.01),n.add(x);const v=new w(new sn(.0048,8,8),new Me({color:i.color}));v.position.set(0,.17,.01),v.visible=!1,n.add(v),Kt(n,.16,.19,.62);const p={owner:null,worldPos:new E(s.x,s.y+.022,s.z+.01),occupant:null},m={type:"equipment",equipKind:"burette",name:`Titration Burette (${i.formula})`,badge:"TITRATION",mesh:n,remainingMl:50,dispensedMl:0,curvePoints:[],dropAnim:0,slot:p,getDetails:()=>{const g=m.curvePoints.length?`
Curve (${m.curvePoints.length} pts): ${m.curvePoints.slice(-4).map(y=>`${y.vol.toFixed(1)}mL→pH ${y.ph.toFixed(1)}`).join(" | ")}`:"";return`Titrant: ${i.name} (${m.remainingMl.toFixed(2)} mL left • ΔV = ${m.dispensedMl.toFixed(2)} mL)
Flask Below: ${p.occupant?`${p.occupant.name} (pH ${p.occupant.mixture.pH.toFixed(2)})`:"Place flask on white tile"}${g}`},getActions:g=>{var y;return((y=g.heldItem)==null?void 0:y.type)==="vessel"&&!p.occupant?["[E] Place flask under burette"]:[`[E] Drip 2.0 mL ${i.formula}`,"[F] Micro-Drip 0.25 mL","[R] Refill Burette"]},_doDrip:(g,y)=>{if(m.remainingMl<y){m.remainingMl=50,m.dispensedMl=0,m.curvePoints=[],g.notify(`Refilled 50.0 mL Burette with ${i.formula}.`);return}m.remainingMl-=y,m.dispensedMl+=y,m.dropAnim=.25,f.rotation.y+=Math.PI/2,We.playPour(),p.occupant?(p.occupant.mixture.addReagent(e,y,22,t),p.occupant.updateVisuals(),m.curvePoints.push({vol:m.dispensedMl,ph:p.occupant.mixture.pH}),m.curvePoints.length>36&&m.curvePoints.shift(),g.notify(`+${y.toFixed(2)} mL ${i.formula} (Total ${m.dispensedMl.toFixed(2)} mL) → pH ${p.occupant.mixture.pH.toFixed(2)}`)):g.notify(`Dripped ${y.toFixed(2)} mL ${i.formula} onto titration plate.`,"warn")},interact:g=>{var y;if(((y=g.heldItem)==null?void 0:y.type)==="vessel"&&!p.occupant){g.placeHeldInSlot(p);return}m._doDrip(g,2)},dripPrecision:g=>{m._doDrip(g,.25)},update:(g,y,_,R)=>{if(d.scale.y=Math.max(.02,m.remainingMl/50),m.dropAnim>0){const A=m.dropAnim;m.dropAnim-=g,v.visible=!0;const C=1-m.dropAnim/.25;v.position.y=.18-C*.11,A>.04&&m.dropAnim<=.04&&R&&p.occupant&&R.trigger("splash",p.worldPos.clone().add(new E(0,.06,0)),i.color,4)}else v.visible=!1}};return p.owner=m,It(n,m),{entity:m,slot:p}}function Kv(s){const e=new $e;e.position.copy(s);const t=new ee({color:988970,roughness:.22,metalness:.85}),n=pt(3718648,.2),i=new Mn({color:3718648,emissive:165063,emissiveIntensity:.35,transparent:!0,opacity:.42,roughness:.04,clearcoat:1,envMapIntensity:2}),o=new w(new Q(.068,.068,.032,20,1,!0,-Math.PI*.34,Math.PI*.68),i);o.position.set(0,.024,-.014),e.add(o);const a=new w(new Q(.07,.07,.008,20,1,!0,-Math.PI*.36,Math.PI*.72),t);a.position.set(0,.042,-.014),e.add(a);for(const c of[-1,1]){const h=new w(new oe(.012,.014,.032),n);h.position.set(c*.068,.032,.01),e.add(h);const d=new w(new oe(.006,.009,.125),t);d.position.set(c*.068,.032,-.055),e.add(d)}const r=new w(new sn(.0045,8,8),new Me({color:3718648}));r.position.set(.071,.035,.024),e.add(r);const l={type:"smartglasses",name:"Northwind AI Smart Glasses",badge:"AR VISOR",mesh:e,getDetails:()=>`Wearable Sci-Fi AR Lab Assistant Glasses
Projects live 3D holographic waypoints, telemetry, reaction previews & step guidance.`,getActions:()=>["[E] Put On AI Smart Glasses"],interact:c=>{c.wearSmartGlasses(l)}};return It(e,l),l}function Xv(s){const e=new $e;e.position.copy(s);const t=new w(gt(.24,.12,.24,.012),new ee({color:1975600,roughness:.38,metalness:.38}));t.position.y=.06,t.castShadow=!0,e.add(t);const n=new w(new Qe(.18,.036),new Me({map:jn("MELT-PT // 400°C","CAPILLARY OPTICAL BLOCK","#f97316",["RAMP","HOLD","READ"])}));n.position.set(0,.022,.121),e.add(n);const i=new w(new Q(.055,.06,.022,24),pt(4674921));i.position.set(0,.128,-.02),e.add(i);const o=new w(new Ct(.048,.004,8,24),new Me({color:16347926}));o.rotation.x=Math.PI/2,o.position.set(0,.139,-.02),e.add(o);const a=gn(300,120),r=new w(new Qe(.16,.055),new Me({map:a.texture}));r.position.set(0,.075,.121),e.add(r);const l={owner:null,worldPos:new E(s.x,s.y+.14,s.z-.02),occupant:null},c={type:"equipment",equipKind:"melting",name:"Digital Thermal / Boiling Analyzer",badge:"THERMAL",mesh:e,heating:!1,slot:l,getDetails:()=>`Heating Ramp: ${c.heating?"ACTIVE (150 W)":"STANDBY"}
Sample: ${l.occupant?`${l.occupant.name} (${l.occupant.mixture.temperature.toFixed(1)} °C)`:"Empty"}`,getActions:h=>{var d;return((d=h.heldItem)==null?void 0:d.type)==="vessel"&&!l.occupant?["[E] Place sample on thermal block"]:["[E] Toggle Thermal Ramp"]},interact:h=>{var d;if(((d=h.heldItem)==null?void 0:d.type)==="vessel"&&!l.occupant){h.placeHeldInSlot(l);return}c.heating=!c.heating,We.playBeep(c.heating?1240:660),h.notify(`Thermal Analyzer ${c.heating?"ramping temperature":"stopped"}.`)},update:(h,d)=>{if(c.heating&&l.occupant&&(l.occupant.heatReceivedWatts=340),Math.floor(d*5)!==Math.floor((d-h)*5)){const u=l.occupant?l.occupant.mixture.temperature:22;a.update((f,x,v)=>{f.fillStyle="#091018",f.fillRect(0,0,x,v),f.fillStyle=c.heating?"#f59e0b":"#38bdf8",f.font="bold 34px Consolas, monospace",f.fillText(`${u.toFixed(1)} °C`,20,56),f.fillStyle="#94a3b8",f.font="16px Segoe UI, sans-serif",f.fillText(c.heating?"RAMPING • THERMAL":"IDLE • READY",20,96)})}}};return l.owner=c,It(e,c),{entity:c,slot:l}}function Yv(s,e){const t=new $e;t.position.copy(s),Kt(t,.18,.16,.62);const n=new w(gt(.28,.14,.24,.014),new ee({color:1315864,roughness:.32,metalness:.52}));n.position.y=.07,n.castShadow=!0,t.add(n);const i=new w(gt(.284,.016,.244,.004),new ee({color:14427686,roughness:.28}));i.position.y=.142,t.add(i);const o=new w(new Qe(.22,.042),new Me({map:jn("UNKNOWN-ID // QUAL","SALT & ANION ASSAY","#ef4444",["SAMPLE","VERIFY","HINT"])}));o.position.set(0,.098,.121),t.add(o);const a=gn(300,120);a.update((c,h,d)=>{c.fillStyle="#09090b",c.fillRect(0,0,h,d),c.fillStyle="#ef4444",c.font="bold 24px Consolas, monospace",c.fillText("JEE UNKNOWN [?]",20,46),c.fillStyle="#f4f4f5",c.font="16px Segoe UI, sans-serif",c.fillText("PRESS [E] TO DISPENSE",20,88)});const r=new w(new Qe(.2,.08),new Me({map:a.texture}));r.position.set(0,.075,.122),t.add(r);const l={type:"equipment",equipKind:"mystery",name:"JEE Unknown Salt Generator [?]",badge:"CHALLENGE",mesh:t,getDetails:()=>`Generates a blind Unknown Salt sample in a clean beaker.
Test it with reagents, Flame Loop & pH meter, then submit your answer in Lab Book [L]!`,getActions:()=>["[E] Generate Blind Mystery Salt Beaker"],interact:c=>{We.playBeep(1520),e&&e(c)},update:()=>{}};return It(t,l),l}function cu(s,e=3){const t=new $e;t.position.copy(s),Kt(t,.14,.06,.52);const n=new ee({color:1975600,roughness:.35,metalness:.65}),i=pt(13358561,.25),o=new ee({color:959977,roughness:.5}),a=e===3?.07:.08,r=Math.max(.18,e*a+.05),l=new w(gt(r,.012,.07,.008),n);l.position.y=.006,t.add(l);for(const u of[-.025,.025]){const f=new w(gt(r,.008,.016,.004),n);f.position.set(0,.095,u),t.add(f)}const c=[],h=-((e-1)*a)/2;for(let u=0;u<e;u++){const f=h+u*a,x=new w(new Ct(.018,.0032,8,20),i);x.rotation.x=Math.PI/2,x.position.set(f,.095,0),t.add(x);const v=new w(new Ct(.014,.0028,6,16),o);v.rotation.x=Math.PI/2,v.position.set(f,.013,0),t.add(v),c.push({owner:null,worldPos:new E(s.x+f,s.y+.012,s.z),occupant:null})}for(const u of[-r/2+.012,r/2-.012]){const f=new w(new Q(.0055,.0055,.092,10),i);f.position.set(u,.052,0),t.add(f)}const d={type:"equipment",equipKind:"rack",name:`Test Tube Holder Rack (${e}-Slot)`,badge:"GLASSWARE RACK",mesh:t,slots:c,getDetails:()=>`Capacity: ${c.filter(u=>u.occupant).length} / ${e} test tubes seated cleanly.
Hold a Test Tube & press [E] to rack it safely!`,getActions:u=>{var f;return((f=u.heldItem)==null?void 0:f.kind)==="testtube"?["[E] Snap Test Tube into Rack Ring"]:["Hold a Test Tube & press [E] to store"]},interact:u=>{var x;const f=c.find(v=>!v.occupant);((x=u.heldItem)==null?void 0:x.kind)==="testtube"&&f?u.placeHeldInSlot(f):u.notify(f?"Hold a Test Tube to snap it into an open rack ring.":"Test Tube Rack is currently full.","warn")}};return c.forEach(u=>{u.owner=d}),It(t,d),t.userData.rackEntity=d,t}function Jv(s){const e=new $e;e.position.copy(s),Kt(e,.17,.18,.62);const t=new w(gt(.26,.09,.28,.012),new ee({color:988970,roughness:.32,metalness:.55}));t.position.y=.045,t.castShadow=!0,e.add(t);const n=new w(new Qe(.2,.055),new ee({map:Lo(),roughness:.5,metalness:.4}));n.rotation.y=Math.PI/2,n.position.set(.131,.045,0),e.add(n);const i=new w(new Qe(.18,.042),new Me({map:jn("CRYO-BATH // -20°C","PELTIER CHILLER","#38bdf8",["COOL","SET"])}));i.position.set(0,.045,.141),e.add(i);const o=new ee({color:12248829,emissive:165063,emissiveIntensity:.15,roughness:.18,metalness:.4}),a=new w(new Q(.088,.092,.018,22),o);a.position.set(0,.096,-.02),e.add(a);const r=new w(new Ct(.092,.006,8,24),new ee({color:14742270,roughness:.85}));r.rotation.x=Math.PI/2,r.position.set(0,.095,-.02),e.add(r);const l=gn(280,110),c=new w(new Qe(.16,.052),new Me({map:l.texture}));c.position.set(0,.048,.141),e.add(c);const h={owner:null,worldPos:new E(s.x,s.y+.105,s.z-.02),occupant:null},d={type:"equipment",equipKind:"chiller",name:"Peltier Cryo Ice-Bath Chiller (-2 °C)",badge:"CRYOGENIC",mesh:e,active:!1,slot:h,getDetails:()=>`Cryo Stage: ${d.active?"COOLING (-2 °C Active)":"STANDBY"}
Vessel: ${h.occupant?`${h.occupant.name} (${h.occupant.mixture.temperature.toFixed(1)} °C)`:"Empty"}`,getActions:u=>{var f;return((f=u.heldItem)==null?void 0:f.type)==="vessel"&&!h.occupant?["[E] Place vessel on cryo stage"]:[`[E] ${d.active?"Disable":"Activate"} Cryo Chiller (-2 °C)`]},interact:u=>{var f;if(((f=u.heldItem)==null?void 0:f.type)==="vessel"&&!h.occupant){u.placeHeldInSlot(h),d.active=!0;return}d.active=!d.active,We.playBeep(d.active?1080:620),u.notify(`Peltier Cryo Chiller ${d.active?"cooling to -2 °C":"on standby"}.`)},update:(u,f)=>{if(o.emissiveIntensity+=((d.active?.55:.05)-o.emissiveIntensity)*Math.min(1,u*4),d.active&&h.occupant&&(h.occupant.heatReceivedWatts=-460),Math.floor(f*5)!==Math.floor((f-u)*5)){const x=h.occupant?h.occupant.mixture.temperature:22;l.update((v,p,m)=>{v.fillStyle="#041322",v.fillRect(0,0,p,m),v.fillStyle=d.active?"#38bdf8":"#94a3b8",v.font="bold 34px Consolas, monospace",v.fillText(`${x.toFixed(1)} °C`,18,54),v.font="15px Segoe UI, sans-serif",v.fillText(d.active?"CRYO ACTIVE • -2.0 °C":"STANDBY • CHILLER",18,92)})}}};return h.owner=d,It(e,d),{entity:d,slot:h}}function Zv(s){const e=new $e;e.position.copy(s),Kt(e,.14,.14,.58);const t=new w(gt(.22,.02,.22,.012),new ee({color:1975600,roughness:.45,metalness:.4}));t.position.y=.01,e.add(t);const n=[new H(.001,.02),new H(.058,.022),new H(.058,.04),new H(.022,.135),new H(.022,.175)],i=new w(new tn(n,24),xi());e.add(i);const o=new w(new Q(.006,.006,.04,8),xi());o.rotation.z=Math.PI/2,o.position.set(.04,.145,0),e.add(o);const a=new Zs([new E(.06,.145,0),new E(.11,.09,-.04),new E(.12,.02,-.08)]),r=new w(new Bi(a,10,.0055,8,!1),new ee({color:592139,roughness:.85}));e.add(r);const l=new w(new Q(.042,.014,.055,20),ou());l.position.set(0,.205,0),e.add(l);const c=new w(new Q(.038,.038,.003,18),new ee({color:12766164,roughness:.92}));c.position.set(0,.233,0),e.add(c);const h={type:"equipment",equipKind:"filter",name:"Büchner Vacuum Filtration Unit",badge:"FILTRATION",mesh:e,getDetails:()=>`Separates insoluble crystals & precipitates from aqueous filtrate.
Aim while holding a vessel containing precipitate and press [E] to filter!`,getActions:d=>{var u;return((u=d.heldItem)==null?void 0:u.type)==="vessel"?["[E] Vacuum Filter Held Suspension"]:["Hold a vessel with precipitate & press [E]"]},interact:d=>{var x;if(((x=d.heldItem)==null?void 0:x.type)!=="vessel"){d.notify("Hold a beaker/flask with precipitate and press [E] to vacuum-filter.","warn");return}const u=d.heldItem.mixture;if(u.precipitates.length===0){d.notify("No precipitate present in vessel to filter.","warn");return}const f=u.precipitates.map(v=>`${v.formula} (${v.grams.toFixed(2)} g)`).join(", ");c.material.color.setHex(u.precipitates[0].color),u.precipitates=[],u.recomputeVisuals(),d.heldItem.updateVisuals(),d.updateHeldHud(),We.playPour(),d.notify(`Vacuum filtered clear! Collected solid cake on filter: ${f}`,"rxn")},update:()=>{}};return It(e,h),h}function jv(s){const e=new $e;e.position.copy(s),Kt(e,.14,.18,.62);const t=new ee({color:12240078,roughness:.62,metalness:.12}),n=new ee({color:988970,roughness:.32,metalness:.45}),i=pt(13358561,.18),o=new w(gt(.19,.038,.25,.014),t);o.position.y=.019,o.castShadow=!0,e.add(o);const a=new w(new oe(.16,.008,.22),n);a.position.y=.004,e.add(a);const r=new w(gt(.056,.26,.075,.012),t);r.position.set(0,.15,-.08),r.castShadow=!0,e.add(r);const l=new w(gt(.058,.055,.14,.01),t);l.position.set(0,.27,-.03),e.add(l);for(const R of[-.04,.04]){const A=new w(new Q(.022,.022,.018,18),n);A.rotation.z=Math.PI/2,A.position.set(R,.11,-.07),e.add(A);const C=new w(new Q(.012,.012,.026,16),i);C.rotation.z=Math.PI/2,C.position.set(R*1.15,.11,-.07),e.add(C)}const c=new w(new Q(.028,.032,.018,20),n);c.position.set(0,.235,.02),e.add(c);const h=new w(new Qe(.14,.028),new Me({map:jn("OPTICS // 1000X","TRINOCULAR LAB","#38bdf8",["LED","SCAN"])}));h.position.set(0,.02,.126),e.add(h);const d=new w(new oe(.075,.06,.13),t);d.position.set(0,.275,-.02),e.add(d);for(const R of[-.018,.018]){const A=new w(new Q(.011,.012,.085,10),n);A.rotation.x=Math.PI/3.8,A.position.set(R,.315,.06),e.add(A)}const u=new w(new Q(.026,.026,.018,14),i);u.position.set(0,.238,.01),e.add(u);for(let R=0;R<3;R++){const A=R/3*Math.PI*2,C=new w(new Q(.007,.005,.042,8),i);C.position.set(Math.cos(A)*.015,.212,.01+Math.sin(A)*.015),e.add(C)}const f=new w(new oe(.14,.012,.13),n);f.position.set(0,.128,.005),e.add(f);const x=new w(new Q(.016,.016,.006,14),new Me({color:3718648}));x.position.set(0,.038,.005),e.add(x);for(const R of[-.036,.036]){const A=new w(new Q(.02,.02,.014,12),n);A.rotation.z=Math.PI/2,A.position.set(R,.095,-.08),e.add(A)}const v=new w(new oe(.04,.16,.04),n);v.position.set(.22,.08,-.04),e.add(v);const p=new w(new oe(.24,.16,.018),n);p.position.set(.22,.19,-.03),e.add(p);const m=gn(300,200),g=new w(new Qe(.215,.14),new Me({map:m.texture}));g.position.set(.22,.19,-.019),e.add(g);const y=(R="OPTICAL IDLE • 400×",A="#38bdf8",C=12)=>{m.update((I,M,S)=>{I.fillStyle="#030c18",I.fillRect(0,0,M,S),I.strokeStyle="rgba(56,189,248,0.22)",I.beginPath(),I.arc(M/2,S/2+8,68,0,Math.PI*2),I.stroke();for(let L=0;L<C;L++){const k=75+L*53%150,B=50+L*37%100;I.fillStyle=A,I.fillRect(k,B,8,18)}I.fillStyle="#e0f2fe",I.font="bold 14px Consolas, monospace",I.fillText(R,12,20)})};y();const _={type:"equipment",equipKind:"microscope",name:"Digital Trinocular Microscope (1000×)",badge:"MICROSCOPY",mesh:e,lastSample:"Ready (No slide)",getDetails:()=>`Magnification: 1000× Oil Immersion
Last Scan: ${_.lastSample}
Hold a vessel with crystals/precipitate & press [E] to image!`,getActions:R=>{var A;return((A=R.heldItem)==null?void 0:A.type)==="vessel"?["[E] Image Held Sample Crystal Morphology"]:["[E] Scan Stage Calibration Slide"]},interact:R=>{var A;if(We.playScanLock(),((A=R.heldItem)==null?void 0:A.type)==="vessel"){const C=R.heldItem.mixture.precipitates[0],I=C?`#${C.color.toString(16).padStart(6,"0")}`:"#38bdf8";_.lastSample=C?`${C.formula} Crystals (${C.grams.toFixed(2)}g)`:`${R.heldItem.name} Solution`,y(`LIVE 1000×: ${C?C.formula:"AQUEOUS"}`,I,C?24:6),R.notify(`Microscope 1000× Imaging: ${_.lastSample}`,"rxn")}else _.lastSample="Grid Micrometer Calibrated",y("CALIBRATED • 10 µm/DIV","#34d399",16),R.notify("Digital Microscope calibrated (1000× Plan Apochromat).")},update:()=>{}};return It(e,_),_}function Qv(s){const e=new $e;e.position.copy(s),Kt(e,.25,.22,.68);const t=new ee({color:12240078,roughness:.64,metalness:.12}),n=new ee({color:1976635,roughness:.32,metalness:.48}),i=[["PUMP-A // BINARY","240 BAR • 1.2 mL/min"],["AUTOSAMPLER","96-VIAL CAROUSEL"],["COLUMN OVEN","40.0 °C • C18 RP"],["UV-PDA + MS","254 nm / TIC SCAN"]];for(let d=0;d<4;d++){const u=new w(gt(.42,.1,.36,.012),t);u.position.y=.052+d*.106,u.castShadow=!0,e.add(u);const f=new w(gt(.386,.082,.016,.005),n);f.position.set(0,.052+d*.106,.18),e.add(f);const x=new w(new Qe(.17,.056),new Me({map:jn(i[d][0],i[d][1],"#38bdf8",["RUN","PURGE"])}));x.position.set(-.095,.052+d*.106,.189),e.add(x);const v=new w(new Qe(.28,.068),new ee({map:Lo(),roughness:.5,metalness:.4}));v.rotation.y=Math.PI/2,v.position.set(.211,.052+d*.106,0),e.add(v)}const o=new w(new Q(.0045,.0045,.44,10),pt(14870768,.15));o.position.set(-.18,.25,.186),e.add(o);const a=new w(gt(.4,.022,.32,.006),n);a.position.y=.435,e.add(a);for(let d=0;d<3;d++){const u=new w(new Q(.036,.036,.12,16),su(d===1?"amber":"clear"));u.position.set(-.11+d*.11,.505,0),e.add(u);const f=new w(new Q(.016,.016,.018,12),new ee({color:d===0?165063:14427686,roughness:.3}));f.position.set(-.11+d*.11,.574,0),e.add(f)}const r=gn(340,140),l=new w(new Qe(.18,.072),new Me({map:r.texture}));l.position.set(.095,.265,.192),e.add(l);const c=(d="HPLC READY • 1.2 mL/min",u=[.4,.2])=>{r.update((f,x,v)=>{f.fillStyle="#040d18",f.fillRect(0,0,x,v),f.strokeStyle="#38bdf8",f.lineWidth=2.5,f.beginPath();for(let p=14;p<x-14;p+=3){let m=v-22;u.forEach((g,y)=>{const _=70+y*72,R=(p-_)/14;m-=Math.exp(-R*R)*(g*85)}),p===14?f.moveTo(p,m):f.lineTo(p,m)}f.stroke(),f.fillStyle="#e2e8f0",f.font="bold 15px Consolas, monospace",f.fillText(d,12,22)})};c();const h={type:"equipment",equipKind:"hplc",name:"HPLC–MS Analytical Chromatograph Stack",badge:"CHROMATOGRAPHY",mesh:e,getDetails:()=>`Dual-Pump High-Performance Liquid Chromatograph
Hold a sample vessel and press [E] to run a multi-component separation!`,getActions:d=>{var u;return((u=d.heldItem)==null?void 0:u.type)==="vessel"?["[E] Inject Sample into HPLC–MS"]:["[E] Run Baseline Purge"]},interact:d=>{var u;if(We.playBeep(1480),((u=d.heldItem)==null?void 0:u.type)==="vessel"){const f=Object.keys(d.heldItem.mixture.components),x=f.slice(0,4).map((v,p)=>.35+p*37%55/100);c(`INJECT: ${f.length} SPECIES`,x.length?x:[.25]),d.notify(`HPLC Chromatogram: Resolved ${f.length} chemical components (${f.join(", ")||"Blank"}).`,"rxn")}else c("PURGE OK • 240 BAR",[.15]),d.notify("HPLC Pump Pressure 240 bar — Column equilibrated.")},update:()=>{}};return It(e,h),h}function ey(s){const e=new $e;e.position.copy(s);const t=new ee({color:12108492,roughness:.62,metalness:.28}),n=new ee({color:988970,roughness:.35}),i=new w(gt(.46,.56,.04,.01),t);i.position.set(0,.28,-.18),e.add(i);for(const v of[-.22,.22]){const p=new w(gt(.03,.56,.4,.01),t);p.position.set(v,.28,0),e.add(p)}const o=new w(new Qe(.32,.36),new ee({map:Lo(),roughness:.48,metalness:.45}));o.rotation.y=Math.PI/2,o.position.set(.236,.28,0),e.add(o);const a=new w(gt(.46,.1,.4,.012),n);a.position.set(0,.52,0),e.add(a);const r=new w(gt(.46,.04,.4,.01),t);r.position.set(0,.02,0),e.add(r);const l=new w(new Qe(.18,.065),new Me({map:jn("CO2 INCUBATOR","HEPA / WATER-JACKET","#38bdf8",["TEMP","CO2"])}));l.position.set(-.115,.52,.202),e.add(l);const c=new w(new Qe(.38,.42),new Me({color:805486,transparent:!0,opacity:.72}));c.position.set(0,.25,-.15),e.add(c);for(const v of[.14,.26,.38]){const p=new w(new oe(.38,.008,.32),pt());p.position.set(0,v,0),e.add(p);const m=new w(new Q(.038,.038,.014,16),Li());m.position.set(-.08+v*1.4%.16,v+.012,.02),e.add(m)}const h=new w(new oe(.4,.42,.015),xi());h.position.set(0,.25,.19),e.add(h);const d=new w(new Q(.008,.008,.22,12),pt(14870768,.12));d.position.set(.175,.25,.212),e.add(d);const u=gn(280,90),f=new w(new Qe(.21,.065),new Me({map:u.texture}));f.position.set(.105,.52,.205),e.add(f);const x={type:"equipment",equipKind:"incubator",name:"CO₂ Thermal Incubator (37 °C)",badge:"INCUBATOR",mesh:e,highTemp:!1,updateLcd(){u.update((v,p,m)=>{v.fillStyle="#041222",v.fillRect(0,0,p,m),v.fillStyle="#38bdf8",v.font="bold 28px Consolas, monospace",v.fillText(x.highTemp?"55.0 °C • KINETIC":"37.0 °C • 5% CO₂",14,54)})},getDetails:()=>`Chamber: ${x.highTemp?"55.0 °C Kinetics Mode":"37.0 °C / 5.0% CO₂"}
Maintains precision uniform thermal environment.`,getActions:()=>["[E] Toggle 37 °C / 55 °C Incubation"],interact:v=>{x.highTemp=!x.highTemp,x.updateLcd(),We.playBeep(1120),v.notify(`CO₂ Incubator set to ${x.highTemp?"55.0 °C Kinetic Mode":"37.0 °C Standard Mode"}.`)},update:()=>{}};return x.updateLcd(),It(e,x),x}function ty(s){const e=new $e;e.position.copy(s),Kt(e,.28,.26,.7);const t=pt(13751771,.24),n=new ee({color:988970,roughness:.35}),i=new w(gt(.48,.56,.45,.018),t);i.position.y=.28,i.castShadow=!0,e.add(i);const o=new w(gt(.45,.1,.02,.006),n);o.position.set(0,.48,.222),e.add(o);const a=new w(new Qe(.26,.072),new Me({map:jn("AUTOCLAVE // 121°C","15 PSI SATURATED STEAM","#38bdf8",["STERILIZE","EXHAUST","DRY"])}));a.position.set(-.075,.48,.233),e.add(a);const r=new w(new Qe(.32,.34),new ee({map:Lo(),roughness:.5,metalness:.45}));r.rotation.y=Math.PI/2,r.position.set(.241,.27,0),e.add(r);const l=new w(new Q(.024,.028,.045,16),pt(9741240));l.position.set(-.14,.58,-.06),e.add(l);const c=new w(new Ct(.165,.016,12,32),n);c.position.set(0,.24,.222),e.add(c);const h=new $e;h.position.set(-.2,.24,.23);const d=new w(new Q(.16,.16,.036,28),pt(9741240,.18));d.rotation.x=Math.PI/2,d.position.set(.2,0,0),h.add(d);const u=new w(new Q(.125,.125,.04,24),t);u.rotation.x=Math.PI/2,u.position.set(.2,0,.004),h.add(u);const f=new w(new Ct(.065,.009,10,22),n);f.position.set(.2,0,.034),h.add(f);for(let m=0;m<3;m++){const g=new w(new oe(.12,.01,.01),pt(14870768));g.rotation.z=m*Math.PI/3,g.position.set(.2,0,.034),h.add(g)}e.add(h);const x=new w(new Q(.038,.038,.022,18),pt(14870768));x.rotation.x=Math.PI/2,x.position.set(.14,.48,.228),e.add(x);const v=new w(new ss(.032,18),new Me({map:jn("15 PSI","OK","#22c55e",[])}));v.position.set(.14,.48,.241),e.add(v);const p={type:"equipment",equipKind:"autoclave",name:"Steam Sterilization Autoclave (121 °C)",badge:"STERILIZER",mesh:e,running:!1,timer:0,getDetails:()=>`Chamber: ${p.running?`121 °C • 15 PSI (${p.timer.toFixed(1)}s)`:"STANDBY — Ready"}
Press [E] to sterilize held vessel or purge steam!`,getActions:()=>["[E] Run 121 °C Steam Sterilization"],interact:m=>{var g;p.running=!0,p.timer=3.2,We.playIgnite(),(g=m.heldItem)!=null&&g.mixture&&(m.heldItem.mixture.temperature=98,m.heldItem.updateVisuals()),m.notify("Autoclave sealed: Injecting 121 °C saturated steam at 15 PSI...","rxn")},update:(m,g,y,_)=>{const R=p.running?0:-Math.PI*.32;if(h.rotation.y+=(R-h.rotation.y)*Math.min(1,m*8),p.running&&(p.timer-=m,p.timer<=0&&(p.running=!1,We.playFizz(),_))){const A=new E;e.getWorldPosition(A),A.y+=.36,_.trigger("vaporPlume",A,16317180,1)}}};return It(e,p),p}function ny(s,e=null){const t=new $e;t.position.copy(s),Kt(t,.25,.16,.65);const n=new ee({color:988970,roughness:.34,metalness:.45}),i=pt(),o=new w(gt(.2,.11,.2,.016),n);o.position.set(-.14,.055,0),o.castShadow=!0,t.add(o);const a=new w(new Qe(.16,.044),new Me({map:jn("DISTILL // 78.3°C","LIEBIG CONDENSER RIG","#f97316",["REFLUX","DISTILL"])}));a.position.set(-.14,.055,.101),t.add(a);const r=new Me({color:16347926,transparent:!0,opacity:.12}),l=new w(new Q(.068,.05,.03,20),r);l.position.set(-.14,.12,0),t.add(l);const c=[new H(.001,0),new H(.058,.038),new H(.064,.088),new H(.022,.13),new H(.022,.21)],h=new w(new tn(c,24),xi());h.position.set(-.14,.12,0),t.add(h);const d=new ee({color:12248829,transparent:!0,opacity:.55,roughness:.15}),u=new w(new sn(.054,18,12,0,Math.PI*2,Math.PI*.35,Math.PI*.65),d);u.position.set(-.14,.185,0),t.add(u);const f=new w(new Q(.007,.007,.44,10),i);f.position.set(.04,.22,-.07),t.add(f);const x=new $e;x.position.set(-.01,.275,0),x.rotation.z=-Math.PI/6.5;const v=new w(new Q(.008,.008,.29,12),Li());v.rotation.z=Math.PI/2,x.add(v);const p=new w(new Q(.02,.02,.22,16),new Mn({color:8246268,transparent:!0,opacity:.38,roughness:.05,clearcoat:1}));p.rotation.z=Math.PI/2,x.add(p);for(const R of[-.085,.085]){const A=new w(new Q(.005,.005,.024,8),i);A.position.set(R,.024,0),x.add(A)}t.add(x);const m=new w(gt(.14,.016,.14,.01),n);m.position.set(.16,.008,0),t.add(m);const g=new w(new sn(.005,8,8),new Me({color:14742270}));g.position.set(.14,.19,0),g.visible=!1,t.add(g);const y={owner:null,worldPos:new E(s.x+.16,s.y+.018,s.z),occupant:null},_={type:"equipment",equipKind:"distill",name:"Liebig Reflux & Fractional Distillation Rig",badge:"DISTILLATION",mesh:t,running:!1,timer:0,slot:y,getDetails:()=>`Condenser Coolant: FLOWING (14 °C) | Status: ${_.running?`DISTILLING (${_.timer.toFixed(1)}s left)`:"STANDBY"}
Load an Ethanol/Acetic Acid mixture or place a receiving flask [E].`,getActions:R=>{var A;return((A=R.heldItem)==null?void 0:A.type)==="vessel"&&!y.occupant?["[E] Place Receiving Flask under Condenser"]:[`[E] ${_.running?"Stop":"Run"} 78 °C Reflux / Distillation Cycle`]},interact:R=>{var A;if(((A=R.heldItem)==null?void 0:A.type)==="vessel"&&!y.occupant){R.placeHeldInSlot(y);return}_.running=!_.running,_.running?(_.timer=4.5,We.playIgnite(),R.notify("Heating Mantle Active (78.3 °C): Vapor condensing down Liebig jacket...","rxn")):We.playBeep(640)},update:(R,A,C,I)=>{if(r.opacity+=((_.running?.72:.08)-r.opacity)*Math.min(1,R*6),_.running){if(_.timer-=R,g.visible=!0,g.position.y=.21-A*2.4%1*.12,_.timer<=0){if(_.running=!1,g.visible=!1,We.playPour(),y.occupant){const M=y.occupant.mixture,S=M.has("Ethanol",1)||M.has("CH3COOH",1);M.addReagent("Ethanol",18,52,e),M.lastEquation=S?"CH₃COOH + C₂H₅OH —[Liebig Reflux, 78°C]→ CH₃COOC₂H₅ (Pure Distillate) + H₂O":"Ethanol Fractional Distillation (78.3 °C Azeotrope Collected)",y.occupant.updateVisuals(),e&&e(`Distillate Collected: ${M.lastEquation}`,"rxn",null,M.lastEquation)}if(I){const M=new E;t.getWorldPosition(M),M.y+=.28,I.trigger("vaporPlume",M,14742270,1)}}}else g.visible=!1}};return y.owner=_,It(t,_),{entity:_,slot:y}}function iy(s){const e=new $e;e.position.copy(s);const t=new w(gt(.03,.022,.11,.006),new ee({color:1976635,roughness:.42}));t.position.set(0,.011,0),e.add(t);const n=gn(200,90);n.update((r,l,c)=>{r.fillStyle="#041222",r.fillRect(0,0,l,c),r.fillStyle="#38bdf8",r.font="bold 34px Consolas, monospace",r.fillText("22.0 °C",18,56)});const i=new w(new Qe(.024,.045),new Me({map:n.texture}));i.rotation.x=-Math.PI/2,i.position.set(0,.023,-.015),e.add(i);const o=new w(new Q(.0018,.0012,.14,8),pt(14870768,.12));o.rotation.x=Math.PI/2,o.position.set(0,.011,-.12),e.add(o);const a={type:"thermocouple",name:"K-Type Digital Thermocouple & Stir Probe",badge:"TEMP PROBE",mesh:e,lastTemp:22,placedSlot:null,measureVessel(r,l){const c=r.mixture.temperature;a.lastTemp=c,r.stirRpmReceived=550,r.mixture.evaluateReactions(l.onReaction),r.mixture.recomputeVisuals(),r.updateVisuals(),n.update((h,d,u)=>{h.fillStyle="#041222",h.fillRect(0,0,d,u),h.fillStyle=c>65?"#f97316":c<10?"#38bdf8":"#34d399",h.font="bold 34px Consolas, monospace",h.fillText(`${c.toFixed(1)} °C`,16,56)}),We.playBeep(1340),l.notify(`Thermocouple Probe Stir & Read (${r.name}): ${c.toFixed(1)} °C • pH ${r.mixture.pH.toFixed(2)}`)},getDetails:()=>`Range: -50 °C to +1200 °C (±0.1 °C)
Last Reading: ${a.lastTemp.toFixed(1)} °C
Pick up [E], then aim at any vessel & press [F] to stir & measure temperature!`,getActions:()=>["[E] Pick up / Place Thermocouple","[F] Stir & Measure Vessel Temp"]};return It(e,a),a}const Or=[1,2.5,5,10,25,50];class sy{constructor(e,t,n,i,o,a){this.camera=e,this.scene=t,this.domElement=n,this.colliders=i.colliders,this.placeSurfaces=i.placeSurfaces,this.benchRects=i.benchRects||[],this.entities=o,this.onReaction=a,this.camera.position.set(0,1.66,2.25),this.yaw=0,this.pitch=-.14,this.targetYaw=0,this.targetPitch=-.14,this.camera.rotation.order="YXZ",this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch,this.velocity=new E,this.walkPhase=0,this.keys=new Set,this.isLocked=!1,this.hasEntered=!1,this.notebookOpen=!1,this.mapOpen=!1,this.detailOpen=!1,this.heldItem=null,this.aimedEntity=null,this.aimedPoint=null,this.aimedSurface=null,this.pourTilt=0,this.swirlAnim=0,this.pourStepIdx=4,this.vfxSystem=null,this.cutsceneEl=document.getElementById("cutscene-bars"),this.cutsceneCapEl=document.getElementById("cutscene-caption"),this.detailEl=document.getElementById("ar-detail-modal"),this.arLookBar=document.getElementById("ar-look-bar"),this.arLookName=document.getElementById("ar-look-name"),this.glassesOwned=!1,this.visorOn=!1,this.activeExperiment=null,this.activeStepIdx=0,this.manualGpsTarget=null,this.lastReactionSummary="",this.unlockedAch=new Set(JSON.parse(localStorage.getItem("alchemia_ach")||"[]")),this.xp=Number(localStorage.getItem("alchemia_xp")||"0"),this.onAchievementChange=null,this.raycaster=new iv,this.raycaster.far=3.8,this.placeRing=new w(new qn(.045,.062,24),new Me({color:16777215,side:At,transparent:!0,opacity:.85})),this.placeRing.rotation.x=-Math.PI/2,this.placeRing.visible=!1,this.scene.add(this.placeRing),this.aimHalo=new w(new qn(.055,.068,24),new Me({color:15680580,side:At,transparent:!0,opacity:.9})),this.aimHalo.rotation.x=-Math.PI/2,this.aimHalo.visible=!1,this.scene.add(this.aimHalo),this.pourStreamMat=new Mn({color:14870768,transparent:!0,opacity:.82,roughness:.05,clearcoat:1,depthWrite:!1}),this.pourStream=new w(new zt,this.pourStreamMat),this.pourStream.visible=!1,this.scene.add(this.pourStream),this.pourTargetVessel=null,this.pourSplashColor=14870768,this.pourSplashAccum=0,this.pourTimer=0,this.gloveGroup=new $e;const r=new Mn({color:165063,roughness:.44,metalness:.06,clearcoat:.25}),l=new Oa;l.moveTo(-.028,-.022),l.quadraticCurveTo(-.034,.018,-.024,.044),l.quadraticCurveTo(0,.052,.026,.044),l.quadraticCurveTo(.034,.016,.028,-.022),l.closePath();const c=new Oo(l,{depth:.028,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:3});c.center();const h=new w(c,r);h.rotation.y=Math.PI/2.2,h.position.set(.022,-.018,.046),this.gloveGroup.add(h);for(let v=0;v<4;v++){const p=new $e,m=new w(new Ds(.0068,.026,5,10),r);m.rotation.z=Math.PI/2.15,m.position.set(-.012,0,0),p.add(m);const g=new w(new Ds(.0058,.02,5,10),r);g.rotation.z=Math.PI/1.55,g.position.set(-.034,-.006,0),p.add(g),p.position.set(-.006,-.024+v*.014,.012+(v===0||v===3?.006:0)),p.rotation.y=-.18,this.gloveGroup.add(p)}const d=new w(new Ds(.0078,.026,5,10),r);d.rotation.set(.55,.35,.72),d.position.set(-.006,.02,.048),this.gloveGroup.add(d);const u=new ee({color:15857145,roughness:.78}),f=new w(new Ct(.031,.005,8,18),r);f.position.set(.032,-.03,.088),this.gloveGroup.add(f);const x=new w(new Q(.032,.039,.16,16),u);x.rotation.x=Math.PI/2.1,x.rotation.z=-.12,x.position.set(.038,-.044,.165),this.gloveGroup.add(x),this.gloveGroup.visible=!1,this.scene.add(this.gloveGroup),this.arBeacon=new w(new ec(.052,0),new Me({color:3718648,wireframe:!0})),this.arBeacon.visible=!1,this.scene.add(this.arBeacon),this.arBeaconRing=new w(new qn(.06,.075,24),new Me({color:3718648,transparent:!0,opacity:.72,side:At})),this.arBeaconRing.rotation.x=-Math.PI/2,this.arBeaconRing.visible=!1,this.scene.add(this.arBeaconRing),this.arTargetEntity=null,this.arContextHint="",this.zoomFov=18,this._lastScanEnt=null,this.cutscene={active:!1,returning:!1,timer:0,duration:.9,fov:38,yaw:0,pitch:0,targetPos:new E,orbitBaseAngle:0,orbitRad:.65,orbitHeight:1.24,camPos:new E,savedPos:new E,savedYaw:0,savedPitch:-.14},this.hudEl=document.getElementById("hud"),this.overlayEl=document.getElementById("overlay-screen"),this.notebookEl=document.getElementById("notebook-modal"),this.mapEl=document.getElementById("map-modal"),this.visorEl=document.getElementById("ar-visor"),this.visorBtn=document.getElementById("btn-visor-hud"),this.pinnedEl=document.getElementById("pinned-book"),this.crosshairEl=document.getElementById("crosshair"),this.inspectCard=document.getElementById("inspect-card"),this.inspectName=document.getElementById("inspect-name"),this.inspectBadge=document.getElementById("inspect-badge"),this.inspectDetails=document.getElementById("inspect-details"),this.inspectActions=document.getElementById("inspect-actions"),this.heldCard=document.getElementById("held-card"),this.heldName=document.getElementById("held-name"),this.heldContents=document.getElementById("held-contents"),this.zoneEl=document.getElementById("hud-zone"),this.pourHudEl=document.getElementById("hud-pour"),this.fpsHudEl=document.getElementById("hud-fps"),this.xpEl=document.getElementById("hud-xp"),this.rankEl=document.getElementById("hud-rank"),this.worldMarkerEl=document.getElementById("ar-world-marker"),this.markerNameEl=document.getElementById("ar-marker-name"),this.markerDistEl=document.getElementById("ar-marker-dist"),this.markerHintEl=document.getElementById("ar-marker-hint"),this.edgeArrowEl=document.getElementById("ar-edge-arrow"),this.edgeGlyphEl=document.getElementById("ar-edge-glyph"),this.edgeLabelEl=document.getElementById("ar-edge-label"),this.arContextEl=document.getElementById("ar-context-action"),this.arPredictEl=document.getElementById("ar-predict"),this.arRadarTargetEl=document.getElementById("ar-radar-target"),this.radarCanvas=document.getElementById("ar-radar"),this.radarCtx=this.radarCanvas?this.radarCanvas.getContext("2d"):null,this._hudTimer=0,this._radarTimer=0,this._fpsFrames=0,this._fpsTimer=0,this._lastInspectKey="",this._tmpVec=new E,this._tmpVec2=new E,this._tmpProj=new E,this._tmpFwd=new E,this._tmpRight=new E,this._tmpIn=new E,this.arTeleEl=document.getElementById("ar-telemetry"),this.arTelePhEl=document.getElementById("ar-tele-ph"),this.arTeleTempEl=document.getElementById("ar-tele-temp"),this.arTeleHazEl=document.getElementById("ar-tele-haz"),this.arPhFillEl=document.getElementById("ar-ph-fill"),this.arLastRxnEl=document.getElementById("ar-last-rxn"),this.arBearingEl=document.getElementById("ar-bearing"),this.arCompassDirEl=document.getElementById("ar-compass-dir"),this._bindEvents(),this._updatePourHud(),this._updateRankHud()}get pourVolume(){return Or[this.pourStepIdx]}_updatePourHud(){this.pourHudEl&&(this.pourHudEl.textContent=`${this.pourVolume} mL`)}_updateRankHud(){this.xpEl&&(this.xpEl.textContent=`${this.xp} XP`);const e=this.xp>=600?"ALCHEMIA MASTER":this.xp>=380?"PRINCIPAL INVESTIGATOR":this.xp>=200?"SENIOR CHEMIST":this.xp>=90?"JEE ANALYST":"LAB APPRENTICE";this.rankEl&&(this.rankEl.textContent=e)}unlockAchievement(e){if(!e||this.unlockedAch.has(e))return;const t=Rl.find(n=>n.id===e);t&&(this.unlockedAch.add(e),this.xp+=t.xp,localStorage.setItem("alchemia_ach",JSON.stringify([...this.unlockedAch])),localStorage.setItem("alchemia_xp",String(this.xp)),this._updateRankHud(),We.playBeep(1760),this.notify(`Achievement Unlocked: ${t.title} (+${t.xp} XP)`,"ach"),this.onAchievementChange&&this.onAchievementChange())}_cyclePour(e){this.pourStepIdx=Math.max(0,Math.min(Or.length-1,this.pourStepIdx+e)),this._updatePourHud(),We.playBeep(880+this.pourStepIdx*90)}_bindEvents(){document.addEventListener("pointerlockchange",()=>{var e,t,n;this.isLocked=document.pointerLockElement===this.domElement,this.isLocked?(this.hasEntered=!0,this.overlayEl.classList.remove("visible"),this.hudEl.classList.remove("hidden")):!this.notebookOpen&&!this.mapOpen&&!this.detailOpen&&(this.hasEntered&&((e=document.getElementById("btn-enter-lab"))==null||e.classList.add("hidden"),(t=document.getElementById("btn-resume-lab"))==null||t.classList.remove("hidden"),(n=document.getElementById("btn-reset-lab"))==null||n.classList.remove("hidden")),this.overlayEl.classList.add("visible"),this.hudEl.classList.add("hidden"))}),document.addEventListener("mousemove",e=>{if(!this.isLocked||this.cutscene.active)return;const n=.00175*(this.keys.has("KeyC")?this.zoomFov/64*.75:1);this.targetYaw-=e.movementX*n,this.targetPitch=Math.max(-Math.PI/2.2,Math.min(Math.PI/2.2,this.targetPitch-e.movementY*n))}),window.addEventListener("wheel",e=>{this.isLocked&&(this.keys.has("KeyC")?this.zoomFov=Math.max(12,Math.min(50,this.zoomFov+(e.deltaY>0?4:-4))):this._cyclePour(e.deltaY<0?1:-1))},{passive:!0}),window.addEventListener("keydown",e=>{var i,o,a,r;const t=(i=document.activeElement)==null?void 0:i.tagName;if(t==="TEXTAREA"||t==="INPUT"){e.code==="Escape"&&document.activeElement.blur();return}const n=e.code;if(this.keys.add(n),n==="F11"){e.preventDefault(),(o=window.alchemiaDesktop)==null||o.toggleFullscreen();return}if(n==="KeyK"){const l=We.toggleMute(),c=document.getElementById("btn-audio-hud");c&&(c.textContent=l?"SOUND: OFF [K]":"SOUND: ON [K]"),this.notify(l?"Lab Audio Muted [K]":"Lab Audio Enabled [K]");return}if(n==="KeyL"){this.toggleNotebook();return}if(n==="KeyM"){this.toggleMap();return}if(n==="KeyV"){this.toggleSmartGlasses();return}if(n==="KeyI"){this.toggleInspectDetail();return}if(n==="KeyN"&&this.visorOn&&((a=this.activeExperiment)!=null&&a.arSteps)){this.activeStepIdx=Math.min(this.activeExperiment.arSteps.length,this.activeStepIdx+1),this._renderArSteps(),this._resolveArTarget(),We.playBeep(1420);return}if(n==="KeyB"&&this.visorOn&&((r=this.activeExperiment)!=null&&r.arSteps)){this.activeStepIdx=Math.max(0,this.activeStepIdx-1),this._renderArSteps(),this._resolveArTarget(),We.playBeep(980);return}if(n==="KeyX"&&this.visorOn&&this.arTargetEntity){this.teleportNearTarget(this.arTargetEntity);return}if(n==="Space"&&this.cutscene.active){e.preventDefault(),this.endCutscene();return}if(n==="Tab"){e.preventDefault(),this.notebookOpen?this.pinBookAndPlay():this.pinnedEl.classList.contains("hidden")?this.activeExperiment&&this.pinnedEl.classList.remove("hidden"):this.pinnedEl.classList.add("hidden");return}if(n==="Escape"){this.detailOpen?this.toggleInspectDetail(!1):this.notebookOpen?this.toggleNotebook(!1):this.mapOpen&&this.toggleMap(!1);return}if(this.isLocked){if(n==="KeyE")this.handleInteract();else if(n==="KeyF"||n==="KeyG")this.handlePour();else if(n==="KeyQ")this.handleRinse();else if(n==="KeyR")this.handleDropOrReset();else if(n==="KeyT")this.handleSwirl();else if(n==="BracketLeft")this._cyclePour(-1);else if(n==="BracketRight")this._cyclePour(1);else if(/^Digit[1-6]$/.test(n)){const l=Number(n.slice(5))-1;l>=0&&l<Or.length&&(this.pourStepIdx=l,this._updatePourHud(),We.playBeep(880+l*90))}}}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),this.domElement.addEventListener("mousedown",e=>{!this.isLocked&&!this.notebookOpen&&!this.mapOpen&&!this.overlayEl.classList.contains("visible")?this.lock():this.isLocked&&(e.button===0?this.handleInteract():e.button===2&&this.handlePour())}),this.domElement.addEventListener("contextmenu",e=>e.preventDefault())}lock(){var e;this.notebookOpen=!1,this.mapOpen=!1,this.detailOpen=!1,this.notebookEl.classList.add("hidden"),this.mapEl.classList.add("hidden"),(e=this.detailEl)==null||e.classList.add("hidden"),this.domElement.requestPointerLock()}triggerCutscene(e,t,n=.9,i=38){if(this.cutscenesEnabled===!1||!e||!this.isLocked)return;!this.cutscene.active&&!this.cutscene.returning&&(this.cutscene.savedPos.copy(this.camera.position),this.cutscene.savedYaw=this.yaw,this.cutscene.savedPitch=this.pitch);const o=this.cutscene.savedPos.clone().sub(e);o.y=0;const a=o.length();a>.05?o.divideScalar(a):o.set(0,0,1);const r=new E(-o.z,0,o.x).multiplyScalar(.16),l=e.clone().addScaledVector(o,Math.min(.62,Math.max(.42,a*.55))).add(r);l.y=Math.max(1.12,e.y+.28);const c=e.x-l.x,h=e.z-l.z,d=e.y+.07-l.y,u=Math.max(.01,Math.hypot(c,h));this.cutscene.active=!0,this.cutscene.returning=!1,this.cutscene.timer=n,this.cutscene.duration=n,this.cutscene.fov=i,this.cutscene.targetPos.copy(e),this.cutscene.orbitRad=Math.min(.72,Math.max(.48,a*.6)),this.cutscene.orbitBaseAngle=Math.atan2(l.x-e.x,l.z-e.z),this.cutscene.orbitHeight=l.y,this.cutscene.camPos.copy(l),this.cutscene.yaw=Math.atan2(-c,-h),this.cutscene.pitch=Math.max(-1,Math.min(.6,Math.atan2(d,u))),this.hudEl.classList.add("hidden"),this.cutsceneEl&&this.cutsceneEl.classList.remove("hidden"),this.cutsceneCapEl&&(this.cutsceneCapEl.textContent=t)}endCutscene(e=!1){var t,n;if(!(!this.cutscene.active&&!this.cutscene.returning)){if(e){this.cutscene.active=!1,this.cutscene.returning=!1,this.camera.position.copy(this.cutscene.savedPos),(t=this.cutsceneEl)==null||t.classList.add("hidden"),this.isLocked&&!this.notebookOpen&&!this.mapOpen&&!this.detailOpen&&this.hudEl.classList.remove("hidden");return}this.cutscene.active=!1,this.cutscene.returning=!0,this.cutscene.timer=.34,(n=this.cutsceneEl)==null||n.classList.add("hidden")}}toggleInspectDetail(e=null){var i,o;const t=this.aimedEntity||this.heldItem,n=e!==null?e:!this.detailOpen;if(n&&!t){this.notify("Aim at or hold a reagent, vessel, or equipment to inspect [I].","warn");return}this.detailOpen=n,this.notebookOpen=!1,this.mapOpen=!1,this.notebookEl.classList.add("hidden"),this.mapEl.classList.add("hidden"),n?(document.pointerLockElement&&document.exitPointerLock(),this.overlayEl.classList.remove("visible"),(i=this.detailEl)==null||i.classList.remove("hidden"),this._renderInspectDetail(t)):((o=this.detailEl)==null||o.classList.add("hidden"),this.lock())}_renderInspectDetail(e){var o;const t=document.getElementById("detail-badge"),n=document.getElementById("detail-title"),i=document.getElementById("detail-body");if(!(!t||!n||!i))if(t.textContent=`SMART GLASSES SCAN // ${e.badge||e.type.toUpperCase()}`,n.textContent=e.name,e.type==="bottle"){const a=e.reagent,[r,l,c]=(a.hazard||"0-0-0").split("-"),h=Ca.filter(d=>d.eq.includes(a.formula)||d.name.includes(a.formula)||d.note.includes(a.formula)).slice(0,6);i.innerHTML=`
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
      `}}toggleNotebook(e=null){const t=e!==null?e:!this.notebookOpen;this.notebookOpen=t,this.mapOpen=!1,this.mapEl.classList.add("hidden"),t?(document.pointerLockElement&&document.exitPointerLock(),this.overlayEl.classList.remove("visible"),this.notebookEl.classList.remove("hidden"),this.hudEl.classList.remove("hidden")):(this.notebookEl.classList.add("hidden"),this.lock())}pinBookAndPlay(){if(!this.activeExperiment){this.notify("Select an experiment in the Lab Book first to pin it.","warn");return}document.getElementById("pinned-title").textContent=this.activeExperiment.title,document.getElementById("pinned-eq").textContent=this.activeExperiment.equation,this._renderPinnedChecklist(),this.pinnedEl.classList.remove("hidden"),this.toggleNotebook(!1)}_renderPinnedChecklist(){const e=document.getElementById("pinned-steps"),t=document.getElementById("pinned-prog-fill");if(!e||!this.activeExperiment)return;const n=this.activeExperiment.arSteps||[];if(t&&n.length>0&&(t.style.width=`${Math.min(100,Math.round(this.activeStepIdx/n.length*100))}%`),n.length===0){e.textContent=this.activeExperiment.steps;return}e.innerHTML=n.map((i,o)=>{const a=o<this.activeStepIdx?"done":o===this.activeStepIdx?"current":"",r=o<this.activeStepIdx?"✓":o===this.activeStepIdx?"▸":`${o+1}.`;return`<div class="pinned-step-row ${a}"><span>${r}</span><span>${i.text}</span></div>`}).join("")}teleportNearTarget(e){if(!(e!=null&&e.mesh))return;const t=new E;e.mesh.getWorldPosition(t);const n=[[t.x,t.z+1.05],[t.x,t.z-1.05],[t.x+1.05,t.z],[t.x-1.05,t.z],[t.x+.85,t.z+.85],[t.x-.85,t.z+.85]];let i=t.x,o=t.z+1.1;for(const[r,l]of n)if(!this._collides(r,l)){i=r,o=l;break}const a=Math.atan2(i-t.x,o-t.z);this.camera.position.set(i,1.66,o),this.velocity.set(0,0,0),this.yaw=a,this.targetYaw=a,this.pitch=-.22,this.targetPitch=-.22,this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch,this.updateZoneLabel(),We.playScanLock(),this.notify(`Moved to ${e.name}.`)}toggleMap(e=null){const t=e!==null?e:!this.mapOpen;this.mapOpen=t,this.notebookOpen=!1,this.notebookEl.classList.add("hidden"),t?(document.pointerLockElement&&document.exitPointerLock(),this.overlayEl.classList.remove("visible"),this.mapEl.classList.remove("hidden"),this.hudEl.classList.add("hidden")):(this.mapEl.classList.add("hidden"),this.lock())}wearSmartGlasses(e){var t;e&&(e.mesh.visible=!1),this.glassesOwned=!0,this.visorOn=!0,this.visorEl.classList.remove("hidden"),(t=this.visorBtn)==null||t.classList.add("active"),this._playVisorBoot(),this.unlockAchievement("ar_visor"),this._resolveArTarget(),this.notify("Northwind AI Smart Glasses equipped! Radar & 3D AR Navigation online.")}toggleSmartGlasses(){var e;this.glassesOwned=!0,this.visorOn=!this.visorOn,this.visorEl.classList.toggle("hidden",!this.visorOn),(e=this.visorBtn)==null||e.classList.toggle("active",this.visorOn),this.visorOn&&(this._playVisorBoot(),this.unlockAchievement("ar_visor"),this._resolveArTarget()),We.playBeep(this.visorOn?1480:740)}_playVisorBoot(){const e=document.getElementById("ar-boot-seq");We.playVisorBoot(),e&&(e.classList.remove("hidden"),clearTimeout(this._bootSeqTimer),this._bootSeqTimer=setTimeout(()=>e.classList.add("hidden"),650))}setGpsWaypoint(e){this.manualGpsTarget=e,this.activeExperiment=null,this.visorOn||this.toggleSmartGlasses(),this._renderArSteps(),this._resolveArTarget(),this.toggleMap(!1),this.notify(`Smart Glasses GPS locked onto: ${e.name}`)}startGuidedExperiment(e){this.manualGpsTarget=null,this.activeExperiment=e,this.activeStepIdx=0,this.visorOn||this.toggleSmartGlasses(),this._renderArSteps(),this._resolveArTarget(),this.notify(`Smart Glasses Tracking: ${e.title}`)}_renderArSteps(){const e=document.getElementById("ar-exp-name"),t=document.getElementById("ar-step-list");if(this.manualGpsTarget){e.textContent=`GPS: ${this.manualGpsTarget.name}`,t.innerHTML=`<div class="ar-step current"><span>▸</span><span>Follow the Blue AR Marker &amp; Radar vector to ${this.manualGpsTarget.name}.</span></div>`;return}if(!this.activeExperiment){e.textContent="FREE EXPLORATION",t.innerHTML='<div class="ar-step">Choose a protocol in Lab Book [L] or lock a target in GPS [M].</div>';return}e.textContent=this.activeExperiment.title;const n=this.activeExperiment.arSteps||[];t.innerHTML=n.map((i,o)=>{const a=o<this.activeStepIdx?"done":o===this.activeStepIdx?"current":"",r=o<this.activeStepIdx?"✓":o===this.activeStepIdx?"▸":"○";return`<div class="ar-step ${a}"><span>${r}</span><span>${i.text}</span></div>`}).join(""),this._renderPinnedChecklist()}_describeLocation(e){if(!(e!=null&&e.mesh))return"Lab";const t=e.mesh.position;return t.z<-7.5?t.x>2?"Fume Hoods":"Analytical Bench":t.z>2.5?"Salt & Organic Island":t.x<-8?"Prep Bench":t.x>8?"Wet Sink Bench":"Central Island"}_findNearestEntity(e){let t=null,n=1/0;for(const i of this.entities)if(!(!i.mesh||!i.mesh.visible||i===this.heldItem)&&e(i)){const o=this.camera.position.distanceTo(i.mesh.position);o<n&&(n=o,t=i)}return t}_resolveArTarget(){var i,o,a;if(this.manualGpsTarget){this.arTargetEntity=this.manualGpsTarget,this.arContextHint=`Walk to ${this.manualGpsTarget.name} & press [E]`,this.arContextEl&&(this.arContextEl.textContent=this.arContextHint),this.arRadarTargetEl&&(this.arRadarTargetEl.textContent=this.manualGpsTarget.badge||"GPS");return}if(!this.activeExperiment||!this.activeExperiment.arSteps){this.arTargetEntity=null,this.arBeacon.visible=!1,this.arContextHint="Open Lab Book [L] or GPS [M] to set a Smart Glasses target.",this.arContextEl&&(this.arContextEl.textContent=this.arContextHint),this.arRadarTargetEl&&(this.arRadarTargetEl.textContent="IDLE");return}const e=this.activeExperiment.arSteps[this.activeStepIdx];if(!e){this.arTargetEntity=null,this.arBeacon.visible=!1,this.arContextHint="Protocol Complete! Record notes in Lab Journal [L].",this.arContextEl&&(this.arContextEl.textContent=this.arContextHint),this.arRadarTargetEl&&(this.arRadarTargetEl.textContent="DONE");return}let t=null,n=e.text;e.targetReagent?((i=this.heldItem)==null?void 0:i.type)==="bottle"&&this.heldItem.reagentId===e.targetReagent?(t=this._findNearestEntity(r=>r.type==="vessel"),n=`Aim at this vessel & press [F] to dispense ${this.heldItem.reagent.formula}`):(t=this._findNearestEntity(r=>r.type==="bottle"&&r.reagentId===e.targetReagent),n=t?`Pick up ${t.name} (${this._describeLocation(t)}) [E] or [X] Go`:e.text):e.targetEquip?(t=this._findNearestEntity(r=>r.equipKind===e.targetEquip),((o=this.heldItem)==null?void 0:o.type)==="vessel"&&t&&!((a=t.slot)!=null&&a.occupant)?n=`Place vessel onto ${t.name} (${this._describeLocation(t)}) [E]`:t&&(n=`Use ${t.name} (${this._describeLocation(t)}) [E / F] or [X] Go`)):e.targetKind&&(t=this._findNearestEntity(r=>r.type===e.targetKind),n=t?`Pick up ${t.name} (${this._describeLocation(t)}) [E] or [X] Go`:e.text),this.arTargetEntity=t,this.arContextHint=n,this.arContextEl&&(this.arContextEl.textContent=n),this.arRadarTargetEl&&(this.arRadarTargetEl.textContent=t?t.badge||"LOCK":"SCAN")}checkArProgress({reagentId:e=null,equipKind:t=null,kind:n=null}){var a;if(this.manualGpsTarget&&this.aimedEntity===this.manualGpsTarget){this.manualGpsTarget=null,this._renderArSteps(),this._resolveArTarget();return}if(!((a=this.activeExperiment)!=null&&a.arSteps))return;const i=this.activeExperiment.arSteps[this.activeStepIdx];if(!i)return;(i.targetReagent&&e===i.targetReagent||i.targetEquip&&t===i.targetEquip||i.targetKind&&n===i.targetKind)&&(this.activeStepIdx++,We.playBeep(1640),this.activeStepIdx>=this.activeExperiment.arSteps.length&&(this.xp+=35,localStorage.setItem("alchemia_xp",String(this.xp)),this._updateRankHud(),this.notify(`Guided Protocol Complete: ${this.activeExperiment.title} (+35 XP)!`,"ach")),this._renderArSteps()),this._resolveArTarget()}teleportTo(e,t,n=0){this.camera.position.set(e,1.66,t),this.velocity.set(0,0,0),this.yaw=n,this.targetYaw=n,this.pitch=-.14,this.targetPitch=-.14,this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch,this.toggleMap(!1),this.updateZoneLabel()}notify(e,t="info"){(t==="rxn"||t==="warn")&&(this.lastReactionSummary=e);const n=document.getElementById("reaction-feed");if(!n)return;const i=document.createElement("div");for(i.className=`reaction-toast ${t}`,i.textContent=e,n.prepend(i);n.children.length>4;)n.removeChild(n.lastChild);setTimeout(()=>{i.style.opacity="0",i.style.transition="opacity 0.4s",setTimeout(()=>i.remove(),400)},5200)}pickUp(e){this.heldItem||(e.placedSlot&&(e.placedSlot.occupant=null,e.placedSlot=null),e.mesh.rotation.set(0,0,0),e.contactShadow&&(e.contactShadow.visible=!1),this.heldItem=e,We.playGlassClink(1.1),this.updateHeldHud(),this.checkArProgress({kind:e.type}),this._resolveArTarget())}placeHeldInSlot(e){if(!this.heldItem||e.occupant)return;const t=this.heldItem;this.heldItem=null,t.placedSlot=e,e.occupant=t,t.mesh.position.copy(e.worldPos),t.mesh.rotation.set(0,0,0),t.contactShadow&&(t.contactShadow.visible=!0),We.playGlassClink(.92),this.updateHeldHud(),this.notify(`Placed ${t.name} onto ${e.owner.name}.`),this.checkArProgress({equipKind:e.owner.equipKind}),this._resolveArTarget()}placeHeldAt(e){if(!this.heldItem)return;const t=this.heldItem;this.heldItem=null,t.placedSlot=null,t.mesh.position.copy(e),t.mesh.rotation.set(0,0,0),t.contactShadow&&(t.contactShadow.visible=!0),t.capMesh&&t.capMesh.position.set(0,t.capHomeY,0),We.playGlassClink(.95),this.updateHeldHud(),this._resolveArTarget()}handleInteract(){const e=this.aimedEntity;if(e){if(e.type==="smartglasses"){e.interact(this);return}if(e.type==="equipment"||e.type==="fumehood"||e.type==="faucet"){e.interact(this),this.updateHeldHud(),this.checkArProgress({equipKind:e.equipKind});return}if(e.type==="vessel"||e.type==="bottle"||e.type==="flameloop"||e.type==="thermocouple"){if(!this.heldItem){this.pickUp(e);return}if(this.aimedSurface&&this.aimedPoint){this.placeHeldAt(this.aimedPoint);return}}}this.heldItem&&this.aimedSurface&&this.aimedPoint&&this.placeHeldAt(this.aimedPoint)}handlePour(){const e=this.aimedEntity;if(!this.heldItem){(e==null?void 0:e.equipKind)==="burette"&&e.dripPrecision&&e.dripPrecision(this);return}if(this.heldItem.type==="thermocouple"){if((e==null?void 0:e.type)==="vessel"){this.heldItem.measureVessel(e,this),this.pourTilt=.65;return}this.notify("Aim at a beaker, flask, or test tube & press [F] to measure temperature!","warn");return}if(this.heldItem.type==="flameloop"){if((e==null?void 0:e.type)==="bottle"){const t=e.reagent;this.heldItem.dippedSalt=t.formula,this.heldItem.dippedColor=t.flameColor||3718648,We.playGlassClink(1.4),this.notify(`Coated Pt loop with ${t.formula}.`),this.updateHeldHud(),this.checkArProgress({reagentId:t.id});return}if((e==null?void 0:e.type)==="vessel"){const t=e.mixture.getFlameColorHex();this.heldItem.dippedSalt=e.name,this.heldItem.dippedColor=t||3718648,We.playGlassClink(1.3),this.notify(`Dipped Pt loop into ${e.name}.`),this.updateHeldHud();return}if((e==null?void 0:e.equipKind)==="bunsen"){if(!e.isLit){this.notify("Ignite the Bunsen Burner [E] before testing the loop!","warn");return}if(!this.heldItem.dippedSalt){this.notify("Dip the loop into a salt bottle or solution first!","warn");return}e.loopFlameColor=this.heldItem.dippedColor||3718648,e.loopFlameTimer=2.8,We.playIgnite(),this.unlockAchievement("flame_spec"),this.checkArProgress({equipKind:"bunsen"});const t=new E;e.mesh.getWorldPosition(t),this.triggerCutscene(t,`FLAME EMISSION TEST // ${this.heldItem.dippedSalt}`,1.25,38),this.notify(`Flame Emission (${this.heldItem.dippedSalt}): Atomic spectrum visible!`);return}return}if(!e||e.type!=="vessel"||e===this.heldItem){this.notify("Aim at a beaker, flask, crucible, cylinder, or test tube.","warn");return}if(this.heldItem.type==="bottle"){const t=this.heldItem.reagent,n=t.state==="solid"?Math.min(6,Math.max(.5,this.pourVolume*.15)):t.bottleType==="dropper"?Math.min(2.5,Math.max(.25,this.pourVolume*.12)):this.pourVolume,i=e.mixture.addReagent(t.id,n,22,this.onReaction);if(i>0){e.updateVisuals(),this.pourTilt=1,this.triggerPourStream(e,t.color),t.state==="solid"?We.playGlassClink(1.4):We.playPour();const o=t.state==="solid"?`${i.toFixed(1)} g`:t.bottleType==="dropper"?`${Math.max(1,Math.round(i*10))} drops (${i.toFixed(2)} mL)`:`${i.toFixed(1)} mL`;this.notify(`Dispensed ${o} ${t.formula} → ${e.name}`),this.checkArProgress({reagentId:t.id})}else this.notify(`${e.name} is full!`,"warn");return}if(this.heldItem.type==="vessel"){const t=this.heldItem.mixture.pourInto(e.mixture,this.pourVolume,this.onReaction);t>0?(this.heldItem.updateVisuals(),e.updateVisuals(),this.pourTilt=1,this.triggerPourStream(e,this.heldItem.mixture.color.getHex()),We.playPour(),this.updateHeldHud(),this.notify(`Poured ${t.toFixed(1)} mL → ${e.name}`)):this.notify("Nothing to pour or target vessel is full.","warn")}}handleSwirl(){var t,n;const e=((t=this.heldItem)==null?void 0:t.type)==="vessel"?this.heldItem:((n=this.aimedEntity)==null?void 0:n.type)==="vessel"?this.aimedEntity:null;e&&(this.swirlAnim=1,e.stirRpmReceived=650,e.mixture.evaluateReactions(this.onReaction),e.mixture.recomputeVisuals(),e.updateVisuals(),We.playPour(),this.notify(`Swirled ${e.name} to mix contents.`))}triggerPourStream(e,t){this.pourTargetVessel=e,this.pourSplashColor=t,this.pourSplashAccum=.08,this.pourStreamMat.color.setHex(t),this.pourStream.visible=!0,this.pourTimer=.42,this._updatePourArcGeometry()}_updatePourArcGeometry(){var c;if(!this.heldItem||!this.pourTargetVessel)return;const e=this.pourTargetVessel.mesh.getWorldPosition(this._tmpVec),t=this.heldItem.mesh.getWorldPosition(this._tmpVec2),n=e.y+(((c=this.pourTargetVessel.spec)==null?void 0:c.h)||.14)*.88,i=new E(t.x,t.y+.08,t.z),o=new E(e.x,n,e.z),a=i.clone().lerp(o,.45);a.y+=.04;const r=new Zl(i,a,o),l=this.pourStream.geometry;this.pourStream.geometry=new Bi(r,12,.0052,7,!1),l.dispose()}handleRinse(){var t,n;const e=((t=this.heldItem)==null?void 0:t.type)==="vessel"?this.heldItem:((n=this.aimedEntity)==null?void 0:n.type)==="vessel"?this.aimedEntity:null;e&&(e.mixture.clear(),e.updateVisuals(),We.playPour(),this.updateHeldHud(),this.notify(`Emptied & rinsed ${e.name} clean.`))}handleDropOrReset(){var e;if(((e=this.aimedEntity)==null?void 0:e.equipKind)==="burette"&&!this.heldItem){this.aimedEntity.remainingMl=50,this.notify("Refilled Titration Burette to 50.0 mL.");return}if(this.heldItem)if(this.aimedSurface&&this.aimedPoint)this.placeHeldAt(this.aimedPoint);else{const t=new E(0,0,-.7).applyEuler(new Nn(0,this.yaw,0)),n=this.camera.position.clone().add(t),i=this.placeSurfaces.find(o=>n.x>=o.minX&&n.x<=o.maxX&&n.z>=o.minZ&&n.z<=o.maxZ);n.y=i?i.y:0,this.placeHeldAt(n)}}updateHeldHud(){if(!this.heldItem){this.heldCard.classList.add("hidden");return}this.heldCard.classList.remove("hidden"),this.heldName.textContent=this.heldItem.name,this.heldItem.type==="vessel"?this.heldContents.textContent=this.heldItem.mixture.getSummaryLines().join(" • "):this.heldItem.type==="flameloop"?this.heldContents.textContent=this.heldItem.dippedSalt?`Coated: ${this.heldItem.dippedSalt}`:"Clean Platinum Loop":this.heldItem.type==="thermocouple"?this.heldContents.textContent=`Last Probe: ${this.heldItem.lastTemp.toFixed(1)} °C ([F] Measure Vessel)`:this.heldContents.textContent=`${this.heldItem.reagent.formula} (${this.heldItem.reagent.molarity} M)`}_collides(e,t){if(e<-12.5||e>12.5||t<-9.5||t>9.5)return!0;for(const i of this.colliders)if(e+.34>i.minX&&e-.34<i.maxX&&t+.34>i.minZ&&t-.34<i.maxZ)return!0;return!1}updateZoneLabel(){const e=this.camera.position;let t="SYNTHESIS ISLAND";e.z<-5&&e.x>2?t="WALK-IN FUME HOODS":e.z<-5?t="ANALYTICAL SUITE":e.z>2.4?t="ORGANIC & SALT ISLAND":e.x>7.5?t="WET SINK STATION":e.x<-7.5&&(t="GLASSWARE VAULT"),this.zoneEl.textContent=t}_findAimedEntity(){this.raycaster.setFromCamera(new H(0,0),this.camera);const e=[];for(const a of this.entities)a!==this.heldItem&&a.mesh&&a.mesh.visible&&e.push(a.mesh);const t=this.raycaster.intersectObjects(e,!0);for(const a of t){let r=a.object;for(;r&&!r.userData.entity;)r=r.parent;if(r!=null&&r.userData.entity&&r.userData.entity!==this.heldItem)return r.userData.entity}const n=new E(0,0,-1).applyQuaternion(this.camera.quaternion);let i=null,o=.9991;for(const a of this.entities){if(a===this.heldItem||!a.mesh||!a.mesh.visible||a.type==="fumehood"||a.type==="faucet")continue;const r=this._tmpVec;a.mesh.getWorldPosition(r),r.y+=.06;const l=r.sub(this.camera.position),c=l.length();if(c>3.1||c<.25)continue;const h=l.divideScalar(c).dot(n);h>o&&(o=h,i=a)}return i}_updateSmartGlassesProjection(){var d,u;if(!this.visorOn||!this.arTargetEntity||!this.arTargetEntity.mesh.visible){(d=this.worldMarkerEl)==null||d.classList.add("hidden"),(u=this.edgeArrowEl)==null||u.classList.add("hidden"),this.arBeacon.visible=!1,this.arBeaconRing.visible=!1;return}const e=this._tmpVec;this.arTargetEntity.mesh.getWorldPosition(e);const t=this.camera.position.distanceTo(e);this.arBeacon.visible=!0,this.arBeacon.position.set(e.x,e.y+.3,e.z),this.arBeaconRing.visible=!0,this.arBeaconRing.position.set(e.x,e.y+.012,e.z);const n=e.clone();n.y+=.14,n.project(this.camera);const i=window.innerWidth,o=window.innerHeight,a=n.z<1,r=(n.x*.5+.5)*i,l=(-n.y*.5+.5)*o,c=a&&r>=60&&r<=i-60&&l>=60&&l<=o-60,h=this.arTargetEntity.badge||this.arTargetEntity.name;if(c)this.worldMarkerEl.classList.remove("hidden"),this.edgeArrowEl.classList.add("hidden"),this.worldMarkerEl.style.left=`${r}px`,this.worldMarkerEl.style.top=`${l}px`,this.markerNameEl.textContent=h,this.markerDistEl.textContent=`${t.toFixed(1)}m`,this.markerHintEl.textContent=this.arContextHint||"[E] Interact";else{this.worldMarkerEl.classList.add("hidden"),this.edgeArrowEl.classList.remove("hidden");let f=r,x=l;a||(f=i-r,x=o-70);const v=72;f=Math.max(v,Math.min(i-v,f)),x=Math.max(v+20,Math.min(o-v,x)),this.edgeArrowEl.style.left=`${f}px`,this.edgeArrowEl.style.top=`${x}px`;let p="▲";f<=v+2?p="◀":f>=i-v-2?p="▶":x>=o-v-2&&(p="▼"),this.edgeGlyphEl.textContent=p,this.edgeLabelEl.textContent=`${h} • ${t.toFixed(1)}m`}}_drawRadar(){const e=this.radarCtx;if(!e||!this.visorOn)return;const t=this.radarCanvas.width,n=this.radarCanvas.height,i=d=>(d+13)/26*t,o=d=>(d+10)/20*n;e.fillStyle="#040d1a",e.fillRect(0,0,t,n),e.strokeStyle="rgba(56, 189, 248, 0.1)",e.lineWidth=1;for(let d=0;d<t;d+=26)e.beginPath(),e.moveTo(d,0),e.lineTo(d,n),e.stroke();for(let d=0;d<n;d+=26)e.beginPath(),e.moveTo(0,d),e.lineTo(t,d),e.stroke();for(const d of this.benchRects){const u=i(d.x-d.w/2),f=o(d.z-d.d/2),x=d.w/26*t,v=d.d/20*n;e.fillStyle=d.kind==="hood"?"rgba(239, 68, 68, 0.22)":"rgba(56, 189, 248, 0.16)",e.fillRect(u,f,x,v),e.strokeStyle=d.kind==="hood"?"rgba(239, 68, 68, 0.65)":"rgba(56, 189, 248, 0.42)",e.strokeRect(u,f,x,v)}const a=i(this.camera.position.x),r=o(this.camera.position.z);if(this.arTargetEntity&&this.arTargetEntity.mesh.visible){this.arTargetEntity.mesh.getWorldPosition(this._tmpVec2);const d=i(this._tmpVec2.x),u=o(this._tmpVec2.z);e.setLineDash([4,3]),e.strokeStyle="#38bdf8",e.lineWidth=1.6,e.beginPath(),e.moveTo(a,r),e.lineTo(d,u),e.stroke(),e.setLineDash([]),e.fillStyle="#38bdf8",e.beginPath(),e.arc(d,u,4.5,0,Math.PI*2),e.fill(),e.strokeStyle="#ffffff",e.lineWidth=1.2,e.stroke()}const l=-Math.sin(this.yaw),c=-Math.cos(this.yaw),h=Math.atan2(c,l);e.fillStyle="rgba(56, 189, 248, 0.22)",e.beginPath(),e.moveTo(a,r),e.arc(a,r,24,h-.5,h+.5),e.closePath(),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(a,r,3.5,0,Math.PI*2),e.fill()}update(e,t){var r,l,c,h,d,u,f,x,v;if(this._fpsFrames++,this._fpsTimer+=e,this._fpsTimer>=.5&&(this.fpsHudEl&&(this.fpsHudEl.textContent=`${Math.round(this._fpsFrames/this._fpsTimer)} FPS`),this._fpsFrames=0,this._fpsTimer=0),this.cutscene.active){this.cutscene.timer-=e;const p=Math.max(0,this.cutscene.duration-this.cutscene.timer),m=this.cutscene.orbitBaseAngle+p*.24,g=this.cutscene.targetPos;this.cutscene.camPos.set(g.x+Math.sin(m)*this.cutscene.orbitRad,this.cutscene.orbitHeight,g.z+Math.cos(m)*this.cutscene.orbitRad);const y=g.x-this.cutscene.camPos.x,_=g.z-this.cutscene.camPos.z,R=g.y+.08-this.cutscene.camPos.y;this.cutscene.yaw=Math.atan2(-y,-_),this.cutscene.pitch=Math.max(-1,Math.min(.6,Math.atan2(R,Math.max(.01,Math.hypot(y,_)))));const A=1-Math.exp(-13.5*e);this.camera.position.lerp(this.cutscene.camPos,A);let C=this.cutscene.yaw-this.yaw;for(;C>Math.PI;)C-=Math.PI*2;for(;C<-Math.PI;)C+=Math.PI*2;this.yaw+=C*A,this.pitch+=(this.cutscene.pitch-this.pitch)*A,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.cutscene.timer<=0&&this.endCutscene(!1)}else if(this.cutscene.returning){this.cutscene.timer-=e;const p=1-Math.exp(-10*e);this.camera.position.lerp(this.cutscene.savedPos,p),this.yaw+=(this.cutscene.savedYaw-this.yaw)*p,this.pitch+=(this.cutscene.savedPitch-this.pitch)*p,this.targetYaw=this.yaw,this.targetPitch=this.pitch,(this.cutscene.timer<=0||this.camera.position.distanceTo(this.cutscene.savedPos)<.015)&&(this.cutscene.returning=!1,this.camera.position.copy(this.cutscene.savedPos),this.isLocked&&!this.notebookOpen&&!this.mapOpen&&!this.detailOpen&&this.hudEl.classList.remove("hidden"))}else{const p=1-Math.exp(-30*e);this.yaw+=(this.targetYaw-this.yaw)*p,this.pitch+=(this.targetPitch-this.pitch)*p}const n=this.vfxSystem?this.vfxSystem.shakeIntensity:0,i=n>0?(Math.random()-.5)*n:0,o=n>0?(Math.random()-.5)*n:0;this.camera.rotation.y=this.yaw+i,this.camera.rotation.x=this.pitch+o;const a=this.cutscene.active?this.cutscene.fov:this.keys.has("KeyC")&&this.isLocked?this.zoomFov:64;if(Math.abs(this.camera.fov-a)>.08&&(this.camera.fov+=(a-this.camera.fov)*(1-Math.exp(-12*e)),this.camera.updateProjectionMatrix()),!this.cutscene.active&&!this.cutscene.returning){const p=this._tmpFwd.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),m=this._tmpRight.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),g=this._tmpIn.set(0,0,0);this.isLocked&&((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&g.add(p),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&g.sub(p),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&g.add(m),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&g.sub(m));const y=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?6:3.3,_=1-Math.exp(-16*e);if(g.lengthSq()>0)g.normalize().multiplyScalar(y),this.velocity.x+=(g.x-this.velocity.x)*_,this.velocity.z+=(g.z-this.velocity.z)*_,this.walkPhase+=e*(y*2.2);else{const R=Math.exp(-14*e);this.velocity.x*=R,this.velocity.z*=R}if(this.velocity.lengthSq()>4e-4){const R=this.camera.position.x+this.velocity.x*e,A=this.camera.position.z+this.velocity.z*e;this._collides(R,this.camera.position.z)?this.velocity.x=0:this.camera.position.x=R,this._collides(this.camera.position.x,A)?this.velocity.z=0:this.camera.position.z=A,this.camera.position.y=1.66+Math.sin(this.walkPhase)*.009*Math.min(1,this.velocity.length()/3),this.updateZoneLabel()}else this.camera.position.y+=(1.66-this.camera.position.y)*Math.min(1,e*8)}if(this.heldItem){this.pourTilt=Math.max(0,this.pourTilt-e*2.4),this.swirlAnim=Math.max(0,this.swirlAnim-e*2);const p=this.swirlAnim>0?Math.cos(t*22)*.03*this.swirlAnim:0,m=this.swirlAnim>0?Math.sin(t*22)*.03*this.swirlAnim:0,g=Math.sin(this.pourTilt*Math.PI)*.14,y=new E(.26-g*.65+p,-.22+g*.55,-.48-g*1.15+m);y.applyQuaternion(this.camera.quaternion);const _=this.camera.position.clone().add(y);if(this.heldItem.mesh.position.lerp(_,Math.min(1,e*26)),this.heldItem.mesh.quaternion.copy(this.camera.quaternion),this.heldItem.mesh.rotateZ(this.pourTilt*.92),this.heldItem.mesh.rotateX(-this.pourTilt*.48),this.gloveGroup.visible=!0,this.gloveGroup.position.copy(this.heldItem.mesh.position),this.gloveGroup.quaternion.copy(this.heldItem.mesh.quaternion),this.heldItem.type==="vessel"&&(this.heldItem.moveTiltX=-this.velocity.z*.028,this.heldItem.moveTiltZ=this.velocity.x*.028),this.heldItem.type==="bottle"&&this.heldItem.capMesh){const R=this.pourTilt>.05?.032:0;this.heldItem.capMesh.position.y=this.heldItem.capHomeY+R,this.heldItem.capMesh.position.x=R*.8}}else this.gloveGroup.visible=!1;if(this.pourTimer>0){if(this.pourTimer-=e,this._updatePourArcGeometry(),this.pourSplashAccum+=e,this.vfxSystem&&this.pourTargetVessel&&this.pourSplashAccum>=.085){this.pourSplashAccum=0;const p=this._tmpVec;this.pourTargetVessel.mesh.getWorldPosition(p),p.y+=(((r=this.pourTargetVessel.spec)==null?void 0:r.h)||.14)*.45,this.vfxSystem.trigger("splash",p,this.pourSplashColor,4)}this.pourTimer<=0&&(this.pourStream.visible=!1,this.pourTargetVessel=null)}if(this.aimedEntity=this._findAimedEntity(),this.aimedEntity&&(this.aimedEntity.type==="vessel"||this.aimedEntity.type==="bottle"||this.aimedEntity.type==="flameloop"||this.aimedEntity.type==="thermocouple"||this.aimedEntity.type==="smartglasses")){const p=new E;this.aimedEntity.mesh.getWorldPosition(p),this.aimHalo.position.set(p.x,p.y+.004,p.z),this.aimHalo.visible=!0}else this.aimHalo.visible=!1;if(this.aimedSurface=null,this.aimedPoint=null,this.placeRing.visible=!1,this.heldItem){const p=this.raycaster.ray.origin,m=this.raycaster.ray.direction;if(m.y<-.05)for(const g of this.placeSurfaces){const y=(g.y-p.y)/m.y;if(y>.3&&y<3){const _=p.x+m.x*y,R=p.z+m.z*y;_>=g.minX&&_<=g.maxX&&R>=g.minZ&&R<=g.maxZ&&(!this.aimedPoint||y<p.distanceTo(this.aimedPoint))&&(this.aimedSurface=g,this.aimedPoint=new E(_,g.y,R))}}this.aimedPoint&&(!this.aimedEntity||this.aimedEntity.type==="fumehood")&&(this.placeRing.position.set(this.aimedPoint.x,this.aimedPoint.y+.004,this.aimedPoint.z),this.placeRing.visible=!0)}if(this._updateSmartGlassesProjection(),this.arBeacon.visible){this.arBeacon.rotation.y+=e*2.4;const p=1+Math.sin(t*4.5)*.22;this.arBeaconRing.scale.setScalar(p)}if(this.visorOn&&this.arBearingEl){const p=Math.round((-this.yaw*180/Math.PI%360+360)%360);if(this.arBearingEl.textContent=`${String(p).padStart(3,"0")}°`,this.arCompassDirEl){const m=["N","NE","E","SE","S","SW","W","NW"];this.arCompassDirEl.textContent=m[Math.round(p/45)%8]}}if(this._radarTimer+=e,this._radarTimer>=.066&&(this._radarTimer=0,this._drawRadar()),this._hudTimer+=e,this._hudTimer>=.1){if(this._hudTimer=0,this.visorOn&&((l=this.heldItem)==null?void 0:l.type)==="bottle"&&((c=this.aimedEntity)==null?void 0:c.type)==="vessel"){const p=this.aimedEntity.mixture.predictMix(this.heldItem.reagentId);p?(this.arPredictEl.classList.remove("hidden"),this.arPredictEl.textContent=`PREDICTED: ${p}`):this.arPredictEl.classList.add("hidden")}else(h=this.arPredictEl)==null||h.classList.add("hidden");if(this.aimedEntity){if(this.visorOn&&this._lastScanEnt!==this.aimedEntity&&(this._lastScanEnt=this.aimedEntity,We.playScanLock()),this.visorOn&&this.arLookBar&&(this.arLookBar.classList.remove("hidden"),this.arLookName.textContent=`SCAN: ${this.aimedEntity.name}`),this.visorOn&&this.arTeleEl&&(this.aimedEntity.type==="vessel"||this.aimedEntity.type==="bottle")){this.arTeleEl.classList.remove("hidden");const y=this.aimedEntity.type==="vessel"?this.aimedEntity.mixture.pH:this.aimedEntity.reagent.pH,_=this.aimedEntity.type==="vessel"?this.aimedEntity.mixture.temperature:22,R=this.aimedEntity.type==="bottle"?`NFPA ${this.aimedEntity.reagent.hazard}`:`${this.aimedEntity.mixture.totalVolumeMl.toFixed(0)} mL`;this.arTelePhEl.textContent=`pH ${y.toFixed(2)}`,this.arTeleTempEl.textContent=`${_.toFixed(1)} °C`,this.arTeleHazEl.textContent=R,this.arPhFillEl.style.left=`${Math.max(4,Math.min(96,y/14*100))}%`}else(d=this.arTeleEl)==null||d.classList.add("hidden");if(this.visorOn&&this.arLastRxnEl){const y=this.aimedEntity.type==="vessel"?this.aimedEntity.mixture.lastEquation:"";y?(this.arLastRxnEl.classList.remove("hidden"),this.arLastRxnEl.textContent=`EQ: ${y}`):this.arLastRxnEl.classList.add("hidden")}this.crosshairEl.classList.add("active"),this.inspectCard.classList.remove("hidden");const p=this.aimedEntity.getDetails?this.aimedEntity.getDetails():"",m=this.aimedEntity.getActions?this.aimedEntity.getActions(this):[],g=`${this.aimedEntity.name}|${p}|${m.join(",")}`;g!==this._lastInspectKey&&(this._lastInspectKey=g,this.inspectName.textContent=this.aimedEntity.name,this.inspectBadge.textContent=this.aimedEntity.badge||"LAB",this.inspectDetails.innerText=p,this.inspectActions.innerHTML=m.map(y=>`<span class="action-pill">${y}</span>`).join(""))}else if(this.aimedPoint&&this.heldItem){this.crosshairEl.classList.add("active"),this.inspectCard.classList.remove("hidden");const p=`surf|${this.aimedSurface.name}|${this.heldItem.name}`;p!==this._lastInspectKey&&(this._lastInspectKey=p,this.inspectName.textContent=this.aimedSurface.name,this.inspectBadge.textContent="WORKSURFACE",this.inspectDetails.innerText=`Place ${this.heldItem.name} on benchtop`,this.inspectActions.innerHTML='<span class="action-pill">[E] Place Here</span>')}else this._lastScanEnt=null,(u=this.arLookBar)==null||u.classList.add("hidden"),(f=this.arTeleEl)==null||f.classList.add("hidden"),(x=this.arLastRxnEl)==null||x.classList.add("hidden"),this._lastInspectKey="",this.crosshairEl.classList.remove("active"),this.inspectCard.classList.add("hidden");((v=this.heldItem)==null?void 0:v.type)==="vessel"&&this.updateHeldHud()}}}const hu=document.getElementById("lab-canvas"),Ht=new xx({canvas:hu,antialias:!0,powerPreference:"high-performance"});Ht.setSize(window.innerWidth,window.innerHeight);Ht.setPixelRatio(Math.min(window.devicePixelRatio,1.35));Ht.shadowMap.enabled=!0;Ht.shadowMap.type=ud;Ht.toneMapping=Dl;Ht.toneMappingExposure=1.04;const it=new $d,Di=new _n(64,window.innerWidth/window.innerHeight,.05,65),eo=new cv(Ht);eo.addPass(new hv(it,Di));const oy=new H(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),sc=new qs(oy,.16,.25,1.85);eo.addPass(sc);eo.addPass(new fv);let Sa=!0;const oc=cu(new E(1.38,.933,-.35),3),ac=cu(new E(2.45,.933,3.92),2);it.add(oc);it.add(ac);const Yt=Lv(it,Ht),Fi=new Dv(it),Na=new Bv(it,Yt.placeSurfaces),ht=[...Yt.interactables,oc.userData.rackEntity,ac.userData.rackEntity],Ft=[...Yt.interactables],Dn=[],Ii=[];let Ji=100,pe=null;const No=(s,e="rxn",t=null,n="")=>{var o,a,r,l;if(Yt.updateWallBoard(n||s,s),Ii.unshift({time:new Date().toLocaleTimeString(),text:n||s}),Ii.length>20&&Ii.pop(),(e==="warn"||s.includes("NO₂")||s.includes("H₂S")||s.includes("THERMITE")||s.includes("BLACK POWDER"))&&pe){const c=Yt.isAnyHoodActive(),h=pe.camera.position.z<-6.2,d=document.getElementById("hud-safety"),u=document.getElementById("hazard-vignette");c&&h?(Ji=Math.min(100,Ji+5),d&&(d.textContent=`SAFE: ${Ji}%`,d.style.color="#34d399")):c||(Ji=Math.max(20,Ji-10),d&&(d.textContent=`SAFE: ${Ji}%`,d.style.color="#f87171"),u&&(u.classList.remove("hidden"),setTimeout(()=>u.classList.add("hidden"),1800)),pe.notify("SAFETY ALERT: Hazardous fumes detected! Switch ON Fume Hood Exhaust Fan [E]!","warn"))}if(t==="energetic_blast"||t==="thermite_forge"?We.playExplosion(1):e==="warn"&&We.playFizz(),e==="warn"||t==="energetic_blast"){const c=((o=pe==null?void 0:pe.aimedEntity)==null?void 0:o.type)==="vessel"?pe.aimedEntity:Dn.find(h=>h.mixture.flashTimer>.1);if(c!=null&&c.mesh){const h=c.mesh.position.clone();Fi.trigger("spill",h,c.mixture.flashColor||3718648,1),t==="energetic_blast"&&!Yt.isAnyHoodActive()&&(pe==null?void 0:pe.heldItem)!==c&&(Na.shatterVessel(c,1,c.mixture.flashColor||13363706,Fi),pe==null||pe.notify("Vessel shattered from blast shockwave! Press Reset Lab or wait for replacement.","warn"))}}if(pe&&(pe.notify(s,e),t&&pe.unlockAchievement(t),t||e==="warn")){const c=new E,h=((a=pe.aimedEntity)==null?void 0:a.type)==="vessel"?pe.aimedEntity:(l=(r=pe.aimedEntity)==null?void 0:r.slot)!=null&&l.occupant?pe.aimedEntity.slot.occupant:Dn.find(d=>d.mixture.flashTimer>.2)||pe.heldItem;if(h!=null&&h.mesh){h.mesh.getWorldPosition(c);const d=t==="thermite_forge"||t==="energetic_blast"?2.85:2.1;pe.triggerCutscene(c,n||s,d,38)}}},rc=au(new E(-2.6,.933,.58));it.add(rc.entity.mesh);ht.push(rc.entity);Ft.push(rc.entity);const lc=ru(new E(-1.55,.933,.58));it.add(lc.entity.mesh);ht.push(lc.entity);Ft.push(lc.entity);const cc=lu(new E(-.55,.933,.58),"NaOH",No);it.add(cc.entity.mesh);ht.push(cc.entity);Ft.push(cc.entity);const hc=lu(new E(.45,.933,.58),"KMnO4",No);it.add(hc.entity.mesh);ht.push(hc.entity);Ft.push(hc.entity);const du=Kv(new E(0,.933,.68));it.add(du.mesh);ht.push(du);const uu=kv(new E(-3.05,.933,.58));it.add(uu.mesh);ht.push(uu);const fu=iy(new E(-2.15,.933,.35));it.add(fu.mesh);ht.push(fu);const pu=Zv(new E(2.95,.933,-.35));it.add(pu.mesh);ht.push(pu);const ay=[["beaker250",new E(-2.05,.933,.64),"250 mL Synthesis Beaker A"],["beaker250",new E(-1.05,.933,.64),"250 mL Synthesis Beaker B"],["beaker500",new E(1.15,.933,.6),"500 mL Reaction Beaker"],["flask250",new E(1.65,.933,.6),"250 mL Titration Flask A"],["flask250",new E(2.1,.933,.6),"250 mL Titration Flask B"],["volumetric250",new E(2.55,.933,.6),"250 mL Volumetric Flask"],["cylinder100",new E(3,.933,.6),"100 mL Graduated Cylinder"],["testtube",new E(1.31,.945,-.35),"Test Tube 1"],["testtube",new E(1.38,.945,-.35),"Test Tube 2"],["testtube",new E(1.45,.945,-.35),"Test Tube 3"]];for(const[s,e,t]of ay){const n=Qs(s,e,t);it.add(n.mesh),ht.push(n),Ft.push(n),Dn.push(n)}const Hi=Qs("beaker250",new E(-1.55,.933,-.35),"DI Water Supply Beaker");Hi.mixture.addReagent("H2O",140);Hi.updateVisuals();it.add(Hi.mesh);ht.push(Hi);Ft.push(Hi);Dn.push(Hi);const dc=au(new E(-2.6,.933,3.92));it.add(dc.entity.mesh);ht.push(dc.entity);Ft.push(dc.entity);const uc=ru(new E(-1.55,.933,3.92));it.add(uc.entity.mesh);ht.push(uc.entity);Ft.push(uc.entity);const fc=$v(new E(-.55,.933,3.92));it.add(fc.entity.mesh);ht.push(fc.entity);Ft.push(fc.entity);const pc=Jv(new E(-3.3,.933,3.92));it.add(pc.entity.mesh);ht.push(pc.entity);Ft.push(pc.entity);const Da=ny(new E(-2.7,.933,4.92),No);Da.entity.mesh.rotation.y=Math.PI;it.add(Da.entity.mesh);ht.push(Da.entity);Ft.push(Da.entity);const ry=[["beaker250",new E(.35,.933,3.92),"Salt Analysis Beaker 1"],["beaker250",new E(.85,.933,3.92),"Salt Analysis Beaker 2"],["roundbottom500",new E(1.38,.933,3.92),"500 mL Round-Bottom Flask"],["crucible",new E(1.92,.933,3.92),"Porcelain Crucible A"],["testtube",new E(2.41,.945,3.92),"Salt Test Tube A"],["testtube",new E(2.49,.945,3.92),"Salt Test Tube B"],["flask250",new E(2.95,.933,3.92),"Organic Reaction Flask"]];for(const[s,e,t]of ry){const n=Qs(s,e,t);it.add(n.mesh),ht.push(n),Ft.push(n),Dn.push(n)}for(const s of[oc.userData.rackEntity,ac.userData.rackEntity])for(const e of s.slots){const t=Dn.find(n=>n.kind==="testtube"&&n.mesh.position.distanceTo(e.worldPos)<.05);t&&(e.occupant=t,t.placedSlot=e)}const mc=[],gc=[],xc=[];for(const s of Object.values(ct))s.shelf==="island"?mc.push(s.id):s.shelf==="hood"?xc.push(s.id):gc.push(s.id);const Pl=Math.max(1,Math.ceil(mc.length/2)),Zh=Pl>1?Math.min(.62,6/(Pl-1)):0;mc.forEach((s,e)=>{const t=e%2,n=Math.floor(e/2),i=-((Pl-1)*Zh)/2+n*Zh,o=t===0?.01:.19,a=ic(s,new E(i,1.455,o));it.add(a.mesh),ht.push(a)});const Il=Math.max(1,Math.ceil(gc.length/2)),jh=Il>1?Math.min(.41,6.15/(Il-1)):0;gc.forEach((s,e)=>{const t=e%2,n=Math.floor(e/2),i=-((Il-1)*jh)/2+n*jh,o=t===0?4.3:4.5,a=ic(s,new E(i,1.455,o));a.mesh.rotation.y=Math.PI,it.add(a.mesh),ht.push(a)});const vc=zv(new E(-7.4,.933,-9.3));it.add(vc.entity.mesh);ht.push(vc.entity);Ft.push(vc.entity);const mu=Qv(new E(-8.32,.933,-9.35));it.add(mu.mesh);ht.push(mu);const yc=jv(new E(-12.35,.933,3.45));yc.mesh.rotation.y=Math.PI/2;it.add(yc.mesh);ht.push(yc);const _c=ey(new E(12.35,.933,-2.5));_c.mesh.rotation.y=-Math.PI/2;it.add(_c.mesh);ht.push(_c);const Fa=ty(new E(12.35,.933,1.4));Fa.mesh.rotation.y=-Math.PI/2;it.add(Fa.mesh);ht.push(Fa);Ft.push(Fa);const Sc=Gv(new E(-6.1,.933,-9.3));it.add(Sc.entity.mesh);ht.push(Sc.entity);Ft.push(Sc.entity);const Mc=Vv(new E(-4.5,.933,-9.3));it.add(Mc.entity.mesh);ht.push(Mc.entity);Ft.push(Mc.entity);const bc=Wv(new E(-2.75,.933,-9.3));it.add(bc.entity.mesh);ht.push(bc.entity);Ft.push(bc.entity);const wc=qv(new E(-1.1,.933,-9.3));it.add(wc.entity.mesh);ht.push(wc.entity);Ft.push(wc.entity);const Ec=Xv(new E(.2,.933,-9.3));it.add(Ec.entity.mesh);ht.push(Ec.entity);Ft.push(Ec.entity);let ts=Ta[0];const mn=Qs("beaker250",new E(1.15,.933,-9.3),"Mystery JEE Sample [?]");it.add(mn.mesh);ht.push(mn);Ft.push(mn);Dn.push(mn);function Ol(s){ts=Ta[Math.floor(Math.random()*Ta.length)],mn.mixture.clear(),mn.mixture.addReagent(ts.reagentId,80),mn.mixture.mysteryTag=ts.id,mn.updateVisuals(),s.notify(`${ts.label} dispensed into Mystery Beaker! Test it and answer in Lab Book [L].`,"rxn")}const gu=Yv(new E(1.5,.933,-9.3),Ol);it.add(gu.mesh);ht.push(gu);const ly=[["flask250",new E(2.95,.955,-9.15),"Hood A Reaction Flask"],["beaker500",new E(3.55,.955,-9.15),"Hood A 500 mL Beaker"],["crucible",new E(6.25,.955,-9.15),"Hood B Thermite Crucible"],["beaker500",new E(6.85,.955,-9.15),"Hood B Heavy Beaker"],["crucible",new E(9.55,.955,-9.15),"Hood C Containment Crucible"],["beaker500",new E(10.15,.955,-9.15),"Hood C Containment Beaker"]];for(const[s,e,t]of ly){const n=Qs(s,e,t);it.add(n.mesh),ht.push(n),Ft.push(n),Dn.push(n)}const cy=[3.6,6.9,10.2],Qh=Math.ceil(xc.length/3);xc.forEach((s,e)=>{const t=Math.min(2,Math.floor(e/Qh)),n=e-t*Qh,i=Math.floor(n/4),o=n%4,a=cy[t]-.54+o*.36,r=i===0?-9.62:-9.42,l=ic(s,new E(a,.955,r));it.add(l.mesh),ht.push(l)});const hy=[["beaker250",new E(-12.3,.933,-4),"Reserve 250 mL Beaker"],["beaker500",new E(-12.3,.933,-3.1),"Reserve 500 mL Beaker"],["flask250",new E(-12.3,.933,-2.2),"Reserve Erlenmeyer Flask"],["volumetric250",new E(-12.3,.933,-1.3),"Reserve Volumetric Flask"],["roundbottom500",new E(-12.3,.933,-.4),"Reserve Round-Bottom Flask"],["crucible",new E(-12.3,.933,.5),"Reserve Porcelain Crucible"],["cylinder100",new E(-12.3,.933,1.4),"Reserve 100 mL Cylinder"],["testtube",new E(-12.3,.933,2.3),"Reserve Test Tube"]];for(const[s,e,t]of hy){const n=Qs(s,e,t);it.add(n.mesh),ht.push(n),Ft.push(n),Dn.push(n)}pe=new sy(Di,it,hu,Yt,ht,No);pe.vfxSystem=Fi;const Cc=document.getElementById("notebook-tabs"),Ri=document.getElementById("book-left-content"),Es=document.getElementById("book-right-content"),Cs=document.getElementById("book-left-folio"),Ts=document.getElementById("book-right-folio");let Xn=0,Pn=Ro[0].items[0],Lr="",Nr="",As=Ca[0],Ki=JSON.parse(localStorage.getItem("alchemia_journal")||"[]"),In=!1,ua=0;function On(){var a,r;if(Cc.querySelectorAll(".nb-tab").forEach(l=>{l.classList.toggle("active",l.dataset.tab===String(Xn))}),Xn==="catalog"){Cs.textContent=`REACTION ENCYCLOPEDIA (${Ca.length} REACTIONS)`,Ts.textContent="REACTION MECHANISM & NOTES",Ri.innerHTML=`<input id="cat-search" class="book-search" placeholder="Filter reactions (e.g. Fe3+, Tollens, Thermite, CrO5, AgNO3)..." value="${Nr.replace(/"/g,"&quot;")}" />`;const l=document.createElement("div"),c=Nr.trim().toLowerCase(),h=Ca.filter(d=>!c||`${d.cat} ${d.name} ${d.eq} ${d.note}`.toLowerCase().includes(c));for(const d of h){const u=document.createElement("div");u.className=`book-item ${d===As?"selected":""}`,u.innerHTML=`<div class="book-item-title">${d.name}</div><div class="book-item-eq">${d.eq}</div>`,u.addEventListener("click",()=>{As=d,On()}),l.appendChild(u)}Ri.appendChild(l),document.getElementById("cat-search").addEventListener("input",d=>{Nr=d.target.value,On();const u=document.getElementById("cat-search");u&&(u.focus(),u.setSelectionRange(u.value.length,u.value.length))}),Es.innerHTML=`
      <div class="proto-title">${As.name}</div>
      <div class="proto-eq">${As.eq}</div>
      <div class="proto-desc"><b>Category:</b> ${As.cat}<br/><br/><b>Mechanism &amp; Lab Note:</b><br/>${As.note}</div>
    `;return}if(Xn==="mystery"){Cs.textContent=In?"JEE PRACTICAL EXAM MODE (TIMED)":"JEE UNKNOWN SALT CHALLENGE",Ts.textContent="SUBMIT IDENTIFICATION & VIVA";const l=In?Math.floor((Date.now()-ua)/1e3):0;Ri.innerHTML=`
      <div class="proto-title">${In?`Timed Practical Exam (${l}s elapsed)`:"Unknown Sample Analyzer"}</div>
      <div class="proto-desc">
        Walk to the <b>JEE Unknown Salt Generator [?]</b> in the Analytical Suite (or dispense right here) to fill the Mystery Beaker with an unlabeled salt.<br/><br/>
        Use reagents (KSCN, BaCl₂, AgNO₃, NH₄OH, KI, HCl), the <b>pH Meter</b>, and the <b>Platinum Flame Test Loop</b> to identify both Cation and Anion!
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button id="btn-dispense-mystery" class="btn-ar-guide">Dispense Mystery Salt [?]</button>
        <button id="btn-toggle-exam" class="j-btn">${In?"Switch to Practice Hints":"Start Timed Exam Mode (No Hints)"}</button>
      </div>
    `,document.getElementById("btn-dispense-mystery").addEventListener("click",()=>{Ol(pe),In&&(ua=Date.now()),On()}),document.getElementById("btn-toggle-exam").addEventListener("click",()=>{In=!In,ua=Date.now(),In&&!mn.mixture.mysteryTag&&Ol(pe),On()});const c=[["Why add dilute HCl/Fe²⁺ + H₂SO₄ in Brown Ring Test?","Reduces NO₃⁻ to NO forming [Fe(H₂O)₅(NO)]²⁺",!0],["Why must Na/K + H₂O run inside an active Fume Hood?","Generates explosive H₂↑ gas and caustic alkali mist",!0]],h=c[ts.id.length%c.length];Es.innerHTML=`
      <div class="proto-title">${mn.mixture.mysteryTag?ts.label:"No Active Sample Yet"}</div>
      <div class="proto-eq">${mn.mixture.mysteryTag?In?"EXAM MODE: Hints Locked! Test physically with reagents.":`Hint: ${ts.hint}`:'Click "Dispense Mystery Salt" on the left page to begin!'}</div>
      <div class="proto-desc">1. Select the matching Salt Identity:</div>
      <div class="quiz-grid" id="quiz-grid"></div>
      <div class="calc-card" style="margin-top:12px;">
        <div class="calc-title">CBSE / JEE Viva Oral Check (+25 Bonus XP)</div>
        <div style="font-size:12px;color:#27272a;margin-bottom:6px;"><b>Q:</b> ${h[0]}</div>
        <button id="btn-viva-ans" class="j-btn primary">${h[1]}</button>
      </div>
    `,(a=document.getElementById("btn-viva-ans"))==null||a.addEventListener("click",()=>{pe.xp+=25,localStorage.setItem("alchemia_xp",String(pe.xp)),pe._updateRankHud(),pe.notify("Viva Check Passed (+25 XP)!","ach")});const d=document.getElementById("quiz-grid");Ta.forEach(u=>{const f=document.createElement("button");f.className="quiz-btn",f.textContent=`${ct[u.reagentId].formula} (${u.cation} / ${u.anion})`,f.addEventListener("click",()=>{if(!mn.mixture.mysteryTag){pe.notify("Dispense a Mystery Salt first!","warn");return}if(u.id===mn.mixture.mysteryTag){const x=In?Math.max(1,Math.floor((Date.now()-ua)/1e3)):0,v=In?80:45;mn.mixture.mysteryTag=null,pe.unlockAchievement("mystery_solver"),pe.xp+=v,localStorage.setItem("alchemia_xp",String(pe.xp)),pe._updateRankHud(),pe.notify(In?`EXAM PASSED (Grade A+ in ${x}s): Identified ${ct[u.reagentId].name} (+${v} XP)!`:`CORRECT! Identified ${ct[u.reagentId].name} (+45 XP)!`,"ach"),On()}else pe.notify(`Not ${ct[u.reagentId].formula} — run another confirmatory test!`,"warn")}),d.appendChild(f)});return}if(Xn==="journal"){Cs.textContent="SAVED LAB LOGS",Ts.textContent="PERSONAL RESEARCH JOURNAL",Ri.innerHTML=Ki.length===0?'<div class="proto-desc">No saved observations yet. Write your titration volumes, flame colors, or reaction logs on the right page!</div>':Ki.map(l=>`<div class="journal-entry"><div class="journal-date">${l.date}</div><div class="journal-text">${l.text.replace(/</g,"&lt;")}</div></div>`).join(""),Es.innerHTML=`
      <div class="proto-title">Record Lab Observation</div>
      <textarea id="journal-input" class="journal-area" placeholder="Record molarities, observed colors, precipitates, temperature changes, or JEE test confirmations..."></textarea>
      <div class="journal-btns">
        <button id="btn-insert-rxn" class="j-btn">Insert Last Reaction</button>
        <button id="btn-save-journal" class="j-btn primary">Save Entry (+XP)</button>
        <button id="btn-export-report" class="j-btn">Export Report (.md)</button>
      </div>
      ${Ii.length?`<div class="calc-card" style="margin-top:12px;"><div class="calc-title">Auto-Captured Session Reactions (Click Save to record)</div><div style="font-family:var(--mono);font-size:11px;color:#3f3f46;line-height:1.5;">${Ii.slice(0,6).map(l=>`• [${l.time}] ${l.text.replace(/</g,"&lt;")}`).join("<br/>")}</div></div>`:""}
    `,(r=document.getElementById("btn-export-report"))==null||r.addEventListener("click",()=>{var d;const l=["# Alchemia Laboratory Report",`**Researcher Rank:** ${((d=document.getElementById("hud-rank"))==null?void 0:d.textContent)||"Chem"} | **XP:** ${pe.xp} | **Safety Score:** ${Ji}%`,"",`## Auto-Captured Reactions (${Ii.length})`,...Ii.length?Ii.map(u=>`- [${u.time}] ${u.text}`):["- None yet"],"",`## Saved Lab Journal Notes (${Ki.length})`,...Ki.length?Ki.map(u=>`### ${u.date}
${u.text}
`):["No manual notes recorded."]].join(`
`),c=new Blob([l],{type:"text/markdown;charset=utf-8"}),h=document.createElement("a");h.href=URL.createObjectURL(c),h.download=`Alchemia_Lab_Report_${new Date().toISOString().slice(0,10)}.md`,h.click(),URL.revokeObjectURL(h.href),pe.notify("Exported Markdown Lab Report (.md)!","ach")}),document.getElementById("btn-insert-rxn").addEventListener("click",()=>{const l=document.getElementById("journal-input");pe.lastReactionSummary?l.value=(l.value?l.value+`
`:"")+`[Observed] ${pe.lastReactionSummary}`:pe.notify("Perform a reaction first to insert its live data.","warn")}),document.getElementById("btn-save-journal").addEventListener("click",()=>{const c=document.getElementById("journal-input").value.trim();c&&(Ki.unshift({date:new Date().toLocaleString(),text:c}),localStorage.setItem("alchemia_journal",JSON.stringify(Ki.slice(0,40))),pe.unlockAchievement("journal_author"),On())});return}if(Xn==="ach"){Cs.textContent="MILESTONES & BADGES",Ts.textContent="CAREER PROFILE",Ri.innerHTML=Rl.map(l=>{const c=pe.unlockedAch.has(l.id);return`
        <div class="ach-card ${c?"unlocked":""}">
          <div class="ach-title"><span>${c?"★ ":"☆ "}${l.title}</span><span class="ach-xp">+${l.xp} XP</span></div>
          <div class="ach-desc">${l.desc}</div>
        </div>
      `}).join(""),Es.innerHTML=`
      <div class="proto-title">Researcher Profile</div>
      <div class="proto-eq">Rank: ${document.getElementById("hud-rank").textContent}  |  Total XP: ${pe.xp}</div>
      <div class="proto-desc">
        Unlocked Milestones: <b>${pe.unlockedAch.size} / ${Rl.length}</b><br/><br/>
        Complete JEE qualitative salt tests, +1/+2 volumetric titrations, organic tests, Mystery Salt challenges, and high-energy demonstrations to earn XP!
      </div>
    `;return}if(Xn==="calc"){Cs.textContent="STOICHIOMETRY & TITRATION SOLVER",Ts.textContent="pH / pOH & INDICATOR LAB CALCULATOR",Ri.innerHTML=`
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
    `,Es.innerHTML=`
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
    `;const l=()=>{const c=parseFloat(document.getElementById("c-m1").value)||0,h=parseFloat(document.getElementById("c-v1").value)||0,d=parseFloat(document.getElementById("c-m2").value)||1e-4,u=c*h/1e3,f=c*h/d;document.getElementById("calc-dil-out").textContent=`V₂ Needed = ${f.toFixed(2)} mL  |  Moles n = ${u.toFixed(4)} mol`;const x=parseFloat(document.getElementById("c-sm").value)||0,v=parseFloat(document.getElementById("c-sv").value)||0,p=parseFloat(document.getElementById("c-smm").value)||0,m=x*(v/1e3)*p;document.getElementById("calc-mass-out").textContent=`Weigh ${m.toFixed(3)} g solid solute on Analytical Balance`;const g=Math.max(0,Math.min(14,parseFloat(document.getElementById("c-ph").value)||0)),y=14-g,_=Math.pow(10,-g),R=g<3?"#ef4444":g<5.5?"#f97316":g<6.5?"#eab308":g<7.8?"#22c55e":g<10?"#06b6d4":"#7c3aed",A=g>=8.2?"Magenta Pink":"Colorless",C=g<3.2?"Crimson Red":g<4.5?"Orange":"Golden Yellow";document.getElementById("calc-ph-out").innerHTML=`pOH = ${y.toFixed(2)} | [H⁺] = ${_.toExponential(2)} M<br/><span class="ph-swatch" style="background:${R}"></span>Universal Ind | Phenolphthalein: <b>${A}</b> | Methyl Orange: <b>${C}</b>`};["c-m1","c-v1","c-m2","c-sm","c-sv","c-smm","c-ph","c-temp"].forEach(c=>{var h;(h=document.getElementById(c))==null||h.addEventListener("input",l)}),l();return}const s=Ro[Number(Xn)]||Ro[0];Cs.textContent=`${s.category.toUpperCase()} (${s.items.length} PROTOCOLS)`,Ts.textContent="STEP-BY-STEP EXPERIMENT PROTOCOL";const e=Lr.trim().toLowerCase(),t=s.items.filter(l=>!e||`${l.title} ${l.equation} ${l.steps}`.toLowerCase().includes(e));!t.includes(Pn)&&t.length>0&&(Pn=t[0]),Ri.innerHTML=`<input id="proto-search" class="book-search" placeholder="Search experiments in ${s.category}..." value="${Lr.replace(/"/g,"&quot;")}" />`;for(const l of t){const c=document.createElement("div");c.className=`book-item ${l===Pn?"selected":""}`,c.innerHTML=`<div class="book-item-title">${l.title}</div><div class="book-item-eq">${l.equation}</div>`,c.addEventListener("click",()=>{Pn=l,On()}),Ri.appendChild(c)}document.getElementById("proto-search").addEventListener("input",l=>{Lr=l.target.value,On();const c=document.getElementById("proto-search");c&&(c.focus(),c.setSelectionRange(c.value.length,c.value.length))});const n={island:"Central Island",salt:"Salt Island",organic:"Salt/Organic Island",hood:"Fume Hood"},i=(Pn.arSteps||[]).map(l=>{if(l.targetReagent&&ct[l.targetReagent]){const c=ct[l.targetReagent];return`<span class="need-pill">${c.formula} <span>(${n[c.shelf]||"Lab"})</span></span>`}return l.targetEquip?`<span class="need-pill">${l.targetEquip.toUpperCase()} <span>(Apparatus)</span></span>`:l.targetKind?`<span class="need-pill">${l.targetKind.toUpperCase()}</span>`:""}).filter(Boolean).join(""),o=(Pn.arSteps||[]).map((l,c)=>`<div style="margin-bottom:5px;"><b>${c+1}.</b> ${l.text}</div>`).join("");Es.innerHTML=`
    <div class="proto-title">${Pn.title}</div>
    <div class="proto-eq">${Pn.equation}</div>
    ${i?`<div class="proto-needs">${i}</div>`:""}
    <div class="proto-desc">${o||Pn.steps}<br/><span style="color:#52525b;font-size:12px;">${Pn.steps}</span></div>
    <div class="proto-actions">
      <button id="btn-track-ar" class="btn-ar-guide">GUIDE ME WITH AI SMART GLASSES</button>
      <button id="btn-jump-ar" class="btn-ar-jump">TELEPORT TO FIRST REAGENT &amp; START</button>
    </div>
  `,document.getElementById("btn-track-ar").addEventListener("click",()=>{pe.startGuidedExperiment(Pn),pe.pinBookAndPlay()}),document.getElementById("btn-jump-ar").addEventListener("click",()=>{pe.startGuidedExperiment(Pn),pe.pinBookAndPlay(),pe.teleportNearTarget(pe.arTargetEntity)})}Ro.forEach((s,e)=>{const t=document.createElement("button");t.className=`nb-tab ${e===0?"active":""}`,t.dataset.tab=String(e),t.textContent=e===0?"JEE Salt":e===1?"+1 / +2":e===2?"Organic":"Energetic",t.addEventListener("click",()=>{Xn=e,On()}),Cc.appendChild(t)});[["catalog","All Reactions"],["calc","Chem Calc"],["mystery","Mystery [?]"],["journal","Journal"],["ach","Badges"]].forEach(([s,e])=>{const t=document.createElement("button");t.className="nb-tab",t.dataset.tab=s,t.textContent=e,t.addEventListener("click",()=>{Xn=s,On()}),Cc.appendChild(t)});pe.onAchievementChange=()=>{pe.notebookOpen&&Xn==="ach"&&On()};On();const dy=[{name:"Synthesis & Titration Island",x:0,z:2.25,yaw:0},{name:"Organic & JEE Salt Island",x:0,z:2.45,yaw:Math.PI},{name:"Analytical & Mystery Suite",x:-2,z:-7.2,yaw:0},{name:"Triple Walk-In Fume Hoods",x:6.8,z:-7.2,yaw:0},{name:"Prep & Glassware Vault",x:-10.2,z:-.5,yaw:Math.PI/2},{name:"Wet Sink & Safety Wash",x:10.2,z:-.5,yaw:-Math.PI/2}],uy=document.getElementById("zone-buttons");dy.forEach(s=>{const e=document.createElement("button");e.className="zone-btn",e.textContent=s.name,e.addEventListener("click",()=>pe.teleportTo(s.x,s.z,s.yaw)),uy.appendChild(e)});const Dr=document.getElementById("gps-search"),ed=document.getElementById("gps-results"),fy=ht.filter(s=>s.type==="bottle"||s.type==="equipment"||s.type==="fumehood"||s.type==="faucet"||s.type==="flameloop");function xu(s=""){const e=s.trim().toLowerCase(),t=fy.filter(n=>{var o,a;return e?`${n.name} ${n.badge||""} ${((o=n.reagent)==null?void 0:o.formula)||""} ${((a=n.reagent)==null?void 0:a.kind)||""}`.toLowerCase().includes(e):!0}).slice(0,24);ed.innerHTML="";for(const n of t){const i=document.createElement("button");i.className="gps-item",i.innerHTML=`<div class="gps-item-name">${n.name}</div><div class="gps-item-sub">${n.badge||n.type.toUpperCase()}</div>`,i.addEventListener("click",()=>pe.setGpsWaypoint(n)),ed.appendChild(i)}}Dr==null||Dr.addEventListener("input",s=>xu(s.target.value));xu("");document.querySelectorAll(".q-btn").forEach(s=>{s.addEventListener("click",()=>{var t,n;document.querySelectorAll(".q-btn").forEach(i=>i.classList.remove("active")),s.classList.add("active");const e=s.dataset.q;e==="low"?(Ht.shadowMap.enabled=!1,Ht.setPixelRatio(1),Sa=!1,Yt.setVolumetricVisible(!1)):e==="med"?(Ht.shadowMap.enabled=!0,Yt.keyLight.shadow.mapSize.set(1024,1024),(t=Yt.keyLight.shadow.map)==null||t.dispose(),Yt.keyLight.shadow.map=null,Ht.setPixelRatio(Math.min(window.devicePixelRatio,1.1)),Sa=!0,Yt.setVolumetricVisible(!0)):(Ht.shadowMap.enabled=!0,Yt.keyLight.shadow.mapSize.set(2048,2048),(n=Yt.keyLight.shadow.map)==null||n.dispose(),Yt.keyLight.shadow.map=null,Ht.setPixelRatio(Math.min(window.devicePixelRatio,1.35)),Sa=!0,Yt.setVolumetricVisible(!0)),Ht.setSize(window.innerWidth,window.innerHeight),eo.setSize(window.innerWidth,window.innerHeight),sc.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),Fi.gpu.setPixelRatio(Ht.getPixelRatio()),pe.notify(`Graphics preset: ${e.toUpperCase()}`)})});let Ll="free";const Aa=Ro.flatMap(s=>s.items),py=[["qs-free","free"],["qs-thermite","thermite"],["qs-titration","hcl_naoh"],["qs-luminol","luminol_glow"]];py.forEach(([s,e])=>{const t=document.getElementById(s);t==null||t.addEventListener("click",()=>{document.querySelectorAll(".qs-btn").forEach(n=>n.classList.remove("active")),t.classList.add("active"),Ll=e})});document.getElementById("btn-enter-lab").addEventListener("click",()=>{if(Ll!=="free"){const s=Aa.find(e=>e.id===Ll);s&&(pe.startGuidedExperiment(s),pe.teleportNearTarget(pe.arTargetEntity))}pe.lock()});document.getElementById("btn-resume-lab").addEventListener("click",()=>pe.lock());document.getElementById("btn-reset-lab").addEventListener("click",()=>{Na.restoreAll();for(const s of Dn)s.mixture.clear(),s.updateVisuals();Hi.mixture.addReagent("H2O",140),Hi.updateVisuals(),pe.notify("All glassware replaced, rinsed and reset to clean laboratory state."),pe.lock()});document.getElementById("btn-open-guide-start").addEventListener("click",()=>pe.toggleNotebook(!0));document.getElementById("btn-fullscreen").addEventListener("click",()=>{var s;return(s=window.alchemiaDesktop)==null?void 0:s.toggleFullscreen()});document.getElementById("btn-notebook-hud").addEventListener("click",()=>pe.toggleNotebook(!0));document.getElementById("btn-close-notebook").addEventListener("click",()=>pe.toggleNotebook(!1));document.getElementById("btn-pin-book").addEventListener("click",()=>pe.pinBookAndPlay());document.getElementById("btn-unpin-book").addEventListener("click",()=>document.getElementById("pinned-book").classList.add("hidden"));document.getElementById("btn-visor-hud").addEventListener("click",()=>pe.toggleSmartGlasses());var id;(id=document.getElementById("btn-cinema-hud"))==null||id.addEventListener("click",()=>{pe.cutscenesEnabled=!pe.cutscenesEnabled;const s=document.getElementById("btn-cinema-hud");s.textContent=pe.cutscenesEnabled?"CINEMA: ON":"CINEMA: OFF",s.classList.toggle("active",pe.cutscenesEnabled),pe.notify(pe.cutscenesEnabled?"Reaction Close-Up Cutscenes: ON":"Reaction Close-Up Cutscenes: OFF (Fast Lab Mode)")});var sd;(sd=document.getElementById("btn-audio-hud"))==null||sd.addEventListener("click",()=>{const s=We.toggleMute();document.getElementById("btn-audio-hud").textContent=s?"SOUND: OFF [K]":"SOUND: ON [K]"});document.getElementById("btn-map-hud").addEventListener("click",()=>pe.toggleMap(!0));document.getElementById("btn-close-map").addEventListener("click",()=>pe.toggleMap(!1));document.getElementById("btn-close-detail").addEventListener("click",()=>pe.toggleInspectDetail(!1));window.addEventListener("resize",()=>{Di.aspect=window.innerWidth/window.innerHeight,Di.updateProjectionMatrix(),Ht.setSize(window.innerWidth,window.innerHeight),eo.setSize(window.innerWidth,window.innerHeight),sc.setSize(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),Fi.gpu.setPixelRatio(Ht.getPixelRatio())});const my=document.getElementById("boot-bar-fill"),gy=document.getElementById("boot-status"),xy=document.getElementById("boot-loader"),vy=document.getElementById("controls-panel");Ht.compile(it,Di);let td=0;const nd=[[35,"Compiling Sci-Fi Cleanroom PBR Textures, Borosilicate Glass & Volumetric VFX..."],[70,"Stocking 74 Reagents, Salts, Metals & Analytical Instruments..."],[100,"Calibrating Northwind AI Smart Glasses & Telemetry Wallboard..."]],yy=setInterval(()=>{if(td<nd.length){const[s,e]=nd[td++];my.style.width=`${s}%`,gy.textContent=e}else clearInterval(yy),xy.classList.add("hidden"),vy.classList.remove("hidden"),localStorage.getItem("alchemia_onboarded")||vu(0)},220),Hs=document.getElementById("onboarding-modal");let zn=0,Tc="fe_kscn";function Ac(){var e,t,n;for(let i=0;i<3;i++)(e=document.getElementById(`ob-step-${i}`))==null||e.classList.toggle("hidden",i!==zn);document.querySelectorAll(".ob-dot").forEach(i=>{i.classList.toggle("active",Number(i.dataset.step)===zn)}),(t=document.getElementById("btn-ob-back"))==null||t.classList.toggle("hidden",zn===0),(n=document.getElementById("btn-ob-free"))==null||n.classList.toggle("hidden",zn!==2);const s=document.getElementById("btn-ob-next");if(s&&(s.textContent=zn===2?"START GUIDED EXPERIMENT →":"NEXT STEP →"),zn===2){const i=Aa.find(a=>a.id===Tc)||Aa[0],o=document.getElementById("ob-summary-box");o&&i&&(o.innerHTML=`<b>Selected Protocol:</b> ${i.title}<br/><span style="font-family:var(--mono);color:#38bdf8;">${i.equation}</span><br/><br/>${i.steps}`)}}function vu(s=0){zn=s,Ac(),Hs==null||Hs.classList.remove("hidden")}function Rc(s=!0){s&&localStorage.setItem("alchemia_onboarded","1"),Hs==null||Hs.classList.add("hidden")}document.querySelectorAll(".ob-track").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll(".ob-track").forEach(e=>e.classList.remove("active")),s.classList.add("active"),Tc=s.dataset.exp||"fe_kscn"})});var od;(od=document.getElementById("btn-ob-back"))==null||od.addEventListener("click",()=>{zn=Math.max(0,zn-1),Ac()});var ad;(ad=document.getElementById("btn-ob-skip"))==null||ad.addEventListener("click",()=>Rc(!0));var rd;(rd=document.getElementById("btn-ob-free"))==null||rd.addEventListener("click",()=>{Rc(!0),pe.lock()});var ld;(ld=document.getElementById("btn-ob-next"))==null||ld.addEventListener("click",()=>{if(zn<2)zn++,Ac();else{Rc(!0);const s=Aa.find(e=>e.id===Tc);s&&(pe.startGuidedExperiment(s),pe.teleportNearTarget(pe.arTargetEntity)),pe.lock()}});var cd;(cd=document.getElementById("btn-replay-tour"))==null||cd.addEventListener("click",()=>vu(0));const Rs=document.getElementById("update-text"),Bs=document.getElementById("btn-update-action");let yu=!1;var pa,hd;(hd=(pa=window.alchemiaDesktop)==null?void 0:pa.onUpdateStatus)==null||hd.call(pa,s=>{!Rs||!Bs||(s.state==="checking"?Rs.textContent=`Desktop v${s.version} • Checking GitHub Releases for updates...`:s.state==="available"?Rs.textContent=`Downloading update v${s.nextVersion}...`:s.state==="progress"?Rs.textContent=`Downloading update: ${s.percent||0}%`:s.state==="downloaded"?(yu=!0,Rs.textContent=`Update v${s.nextVersion} ready to install!`,Bs.textContent="Restart & Update",Bs.classList.add("ready")):s.state==="latest"&&(Rs.textContent=`Desktop v${s.version} • Up to date (Auto-Updater Ready)`))});Bs==null||Bs.addEventListener("click",()=>{var s,e,t,n;yu?(e=(s=window.alchemiaDesktop)==null?void 0:s.installUpdate)==null||e.call(s):(n=(t=window.alchemiaDesktop)==null?void 0:t.checkForUpdates)==null||n.call(t)});const _y=new nu;let fa=0,Fr=0;function _u(){requestAnimationFrame(_u);const s=Math.min(.05,_y.getDelta());fa+=s,pe.update(s,fa),Yt.update(s,fa),Fi.update(s,Di),Na.update(s);for(const e of Ft)e.update&&e.update(s,fa,No,Fi);if(Fr+=s,Fr>=.4){Fr=0;const e=Dn.some(t=>t.mixture.totalVolumeMl>2&&t.mixture.temperature>=92);We.setHumLoop("boil",e,1850,"bandpass",.022)}Sa?eo.render():Ht.render(it,Di)}window.__alchemia={scene:it,camera:Di,renderer:Ht,player:pe,vessels:Dn,entities:ht,vfxSystem:Fi,destruction:Na,envData:Yt};_u();
