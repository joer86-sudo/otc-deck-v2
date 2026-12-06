(()=>{var pa="170";var U1=0,qa=1,N1=2;var Ko=1,ma=2,cn=3,Rn=0,Ee=1,hn=2,Tn=0,_i=1,Ya=2,Za=3,Ja=4,F1=5,Vn=100,O1=101,B1=102,z1=103,k1=104,V1=200,H1=201,G1=202,W1=203,Ws=204,Xs=205,X1=206,q1=207,Y1=208,Z1=209,J1=210,$1=211,K1=212,Q1=213,j1=214,qs=0,Ys=1,Zs=2,Mi=3,Js=4,$s=5,Ks=6,Qs=7,Qo=0,tc=1,ec=2,An=0,nc=1,ic=2,sc=3,ga=4,rc=5,ac=6,oc=7;var jo=300,Si=301,bi=302,js=303,tr=304,es=306,er=1e3,Wn=1001,nr=1002,Ve=1003,cc=1004;var e0=1005;var Ye=1006,hs=1007;var Xn=1008;var pn=1009,t1=1010,e1=1011,Gi=1012,_a=1013,qn=1014,un=1015,Ji=1016,xa=1017,va=1018,Ei=1020,n1=35902,i1=1021,s1=1022,ke=1023,r1=1024,a1=1025,xi=1026,wi=1027,o1=1028,ya=1029,c1=1030,Ma=1031;var Sa=1033,E0=33776,w0=33777,T0=33778,A0=33779,ir=35840,sr=35841,rr=35842,ar=35843,or=36196,cr=37492,lr=37496,hr=37808,ur=37809,dr=37810,fr=37811,pr=37812,mr=37813,gr=37814,_r=37815,xr=37816,vr=37817,yr=37818,Mr=37819,Sr=37820,br=37821,R0=36492,Er=36494,wr=36495,l1=36283,Tr=36284,Ar=36285,Rr=36286;var C0=2300,Cr=2301,us=2302,$a=2400,Ka=2401,Qa=2402;var lc=3200,hc=3201;var h1=0,uc=1,wn="",xe="srgb",Ri="srgb-linear",ns="linear",qt="srgb";var ni=7680;var ja=519,dc=512,fc=513,pc=514,u1=515,mc=516,gc=517,_c=518,xc=519,to=35044;var eo="300 es",dn=2e3,I0=2001,Cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ds=Math.PI/180,Ir=180/Math.PI;function $i(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(me[i&255]+me[i>>8&255]+me[i>>16&255]+me[i>>24&255]+"-"+me[t&255]+me[t>>8&255]+"-"+me[t>>16&15|64]+me[t>>24&255]+"-"+me[e&63|128]+me[e>>8&255]+"-"+me[e>>16&255]+me[e>>24&255]+me[n&255]+me[n>>8&255]+me[n>>16&255]+me[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function vc(i,t){return(i%t+t)%t}function fs(i,t,e){return(1-e)*i+e*t}function Di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],u=s[6],E=s[1],w=s[4],M=s[7],N=s[2],T=s[5],A=s[8];return r[0]=a*x+o*E+c*N,r[3]=a*m+o*w+c*T,r[6]=a*u+o*M+c*A,r[1]=l*x+h*E+d*N,r[4]=l*m+h*w+d*T,r[7]=l*u+h*M+d*A,r[2]=f*x+p*E+g*N,r[5]=f*m+p*w+g*T,r[8]=f*u+p*M+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,p=l*r-a*c,g=e*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ps.makeScale(t,e)),this}rotate(t){return this.premultiply(ps.makeRotation(-t)),this}translate(t,e){return this.premultiply(ps.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ps=new It;function d1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function P0(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yc(){let i=P0("canvas");return i.style.display="block",i}var no={};function Bi(i){i in no||(no[i]=!0,console.warn(i))}function Mc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Sc(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bc(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Vt={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===qt&&(i.r=fn(i.r),i.g=fn(i.g),i.b=fn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===qt&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wn?ns:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var io=[.64,.33,.3,.6,.15,.06],so=[.2126,.7152,.0722],ro=[.3127,.329],ao=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oo=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Vt.define({[Ri]:{primaries:io,whitePoint:ro,transfer:ns,toXYZ:ao,fromXYZ:oo,luminanceCoefficients:so,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:io,whitePoint:ro,transfer:qt,toXYZ:ao,fromXYZ:oo,luminanceCoefficients:so,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}});var ii,Pr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ii===void 0&&(ii=P0("canvas")),ii.width=t.width,ii.height=t.height;let n=ii.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ii}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=P0("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fn(e[n]/255)*255):e[n]=fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ec=0,L0=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ec++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ms(s[a].image)):r.push(ms(s[a]))}else r=ms(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ms(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wc=0,Re=class i extends Cn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=Ye,a=Xn,o=ke,c=pn,l=i.DEFAULT_ANISOTROPY,h=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wc++}),this.uuid=$i(),this.name="",this.source=new L0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case nr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case nr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=jo;Re.DEFAULT_ANISOTROPY=1;var ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,M=(p+1)/2,N=(u+1)/2,T=(h+f)/4,A=(d+x)/4,D=(g+m)/4;return w>M&&w>N?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=A/n):M>N?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=D/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=A/r,s=D/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-x)/E,this.z=(f-h)/E,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lr=class extends Cn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Re(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new L0(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Lr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},D0=class extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dr=class extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==f||l!==p||h!==g){let m=1-o,u=c*f+l*p+h*g+d*x,E=u>=0?1:-1,w=1-u*u;if(w>Number.EPSILON){let N=Math.sqrt(w),T=Math.atan2(N,u*E);m=Math.sin(m*T)/N,o=Math.sin(o*T)/N}let M=o*E;if(c=c*m+f*M,l=l*m+p*M,h=h*m+g*M,d=d*m+x*M,m===1-o){let N=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=N,l*=N,h*=N,d*=N}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*p-l*f,t[e+1]=c*g+h*f+l*d-o*p,t[e+2]=l*g+h*p+o*f-c*d,t[e+3]=h*g-o*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"YZX":this._x=f*h*d+l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d-f*p*g;break;case"XZY":this._x=f*h*d-l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(co.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(co.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gs.copy(this).projectOnVector(t),this.sub(gs)}reflect(t){return this.sub(gs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gs=new I,co=new In,Yn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Oe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Oe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Oe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Oe):Oe.fromBufferAttribute(r,a),Oe.applyMatrix4(t.matrixWorld),this.expandByPoint(Oe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),n0.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),n0.copy(n.boundingBox)),n0.applyMatrix4(t.matrixWorld),this.union(n0)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oe),Oe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ui),i0.subVectors(this.max,Ui),si.subVectors(t.a,Ui),ri.subVectors(t.b,Ui),ai.subVectors(t.c,Ui),vn.subVectors(ri,si),yn.subVectors(ai,ri),Un.subVectors(si,ai);let e=[0,-vn.z,vn.y,0,-yn.z,yn.y,0,-Un.z,Un.y,vn.z,0,-vn.x,yn.z,0,-yn.x,Un.z,0,-Un.x,-vn.y,vn.x,0,-yn.y,yn.x,0,-Un.y,Un.x,0];return!_s(e,si,ri,ai,i0)||(e=[1,0,0,0,1,0,0,0,1],!_s(e,si,ri,ai,i0))?!1:(s0.crossVectors(vn,yn),e=[s0.x,s0.y,s0.z],_s(e,si,ri,ai,i0))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},nn=[new I,new I,new I,new I,new I,new I,new I,new I],Oe=new I,n0=new Yn,si=new I,ri=new I,ai=new I,vn=new I,yn=new I,Un=new I,Ui=new I,i0=new I,s0=new I,Nn=new I;function _s(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Nn.fromArray(i,r);let o=s.x*Math.abs(Nn.x)+s.y*Math.abs(Nn.y)+s.z*Math.abs(Nn.z),c=t.dot(Nn),l=e.dot(Nn),h=n.dot(Nn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Tc=new Yn,Ni=new I,xs=new I,Wi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tc.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ni.subVectors(t,this.center);let e=Ni.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ni,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ni.copy(t.center).add(xs)),this.expandByPoint(Ni.copy(t.center).sub(xs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},sn=new I,vs=new I,r0=new I,Mn=new I,ys=new I,a0=new I,Ms=new I,Ur=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(sn.copy(this.origin).addScaledVector(this.direction,e),sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vs.copy(t).add(e).multiplyScalar(.5),r0.copy(e).sub(t).normalize(),Mn.copy(this.origin).sub(vs);let r=t.distanceTo(e)*.5,a=-this.direction.dot(r0),o=Mn.dot(this.direction),c=-Mn.dot(r0),l=Mn.lengthSq(),h=Math.abs(1-a*a),d,f,p,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,p=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vs).addScaledVector(r0,f),p}intersectSphere(t,e){sn.subVectors(t.center,this.origin);let n=sn.dot(this.direction),s=sn.dot(sn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,sn)!==null}intersectTriangle(t,e,n,s,r){ys.subVectors(e,t),a0.subVectors(n,t),Ms.crossVectors(ys,a0);let a=this.direction.dot(Ms),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mn.subVectors(this.origin,t);let c=o*this.direction.dot(a0.crossVectors(Mn,a0));if(c<0)return null;let l=o*this.direction.dot(ys.cross(Mn));if(l<0||c+l>a)return null;let h=-o*Mn.dot(Ms);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,f,p,g,x,m)}set(t,e,n,s,r,a,o,c,l,h,d,f,p,g,x,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/oi.setFromMatrixColumn(t,0).length(),r=1/oi.setFromMatrixColumn(t,1).length(),a=1/oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,p=c*d,g=l*h,x=l*d;e[0]=f+x*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,p=c*d,g=l*h,x=l*d;e[0]=f-x*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,p=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+x,e[1]=c*d,e[5]=x*l+f,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-f*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*d+g,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+x,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ac,t,Rc)}lookAt(t,e,n){let s=this.elements;return Te.subVectors(t,e),Te.lengthSq()===0&&(Te.z=1),Te.normalize(),Sn.crossVectors(n,Te),Sn.lengthSq()===0&&(Math.abs(n.z)===1?Te.x+=1e-4:Te.z+=1e-4,Te.normalize(),Sn.crossVectors(n,Te)),Sn.normalize(),o0.crossVectors(Te,Sn),s[0]=Sn.x,s[4]=o0.x,s[8]=Te.x,s[1]=Sn.y,s[5]=o0.y,s[9]=Te.y,s[2]=Sn.z,s[6]=o0.z,s[10]=Te.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],u=n[14],E=n[3],w=n[7],M=n[11],N=n[15],T=s[0],A=s[4],D=s[8],S=s[12],y=s[1],R=s[5],k=s[9],O=s[13],V=s[2],J=s[6],W=s[10],Q=s[14],G=s[3],it=s[7],lt=s[11],yt=s[15];return r[0]=a*T+o*y+c*V+l*G,r[4]=a*A+o*R+c*J+l*it,r[8]=a*D+o*k+c*W+l*lt,r[12]=a*S+o*O+c*Q+l*yt,r[1]=h*T+d*y+f*V+p*G,r[5]=h*A+d*R+f*J+p*it,r[9]=h*D+d*k+f*W+p*lt,r[13]=h*S+d*O+f*Q+p*yt,r[2]=g*T+x*y+m*V+u*G,r[6]=g*A+x*R+m*J+u*it,r[10]=g*D+x*k+m*W+u*lt,r[14]=g*S+x*O+m*Q+u*yt,r[3]=E*T+w*y+M*V+N*G,r[7]=E*A+w*R+M*J+N*it,r[11]=E*D+w*k+M*W+N*lt,r[15]=E*S+w*O+M*Q+N*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],u=t[15];return g*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*p-n*c*p)+x*(+e*c*p-e*l*f+r*a*f-s*a*p+s*l*h-r*c*h)+m*(+e*l*d-e*o*p-r*a*d+n*a*p+r*o*h-n*l*h)+u*(-s*o*h-e*c*d+e*o*f+s*a*d-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],u=t[15],E=d*m*l-x*f*l+x*c*p-o*m*p-d*c*u+o*f*u,w=g*f*l-h*m*l-g*c*p+a*m*p+h*c*u-a*f*u,M=h*x*l-g*d*l+g*o*p-a*x*p-h*o*u+a*d*u,N=g*d*c-h*x*c-g*o*f+a*x*f+h*o*m-a*d*m,T=e*E+n*w+s*M+r*N;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=E*A,t[1]=(x*f*r-d*m*r-x*s*p+n*m*p+d*s*u-n*f*u)*A,t[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*u+n*c*u)*A,t[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*p-n*c*p)*A,t[4]=w*A,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*u+e*f*u)*A,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*u-e*c*u)*A,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*p+e*c*p)*A,t[8]=M*A,t[9]=(g*d*r-h*x*r-g*n*p+e*x*p+h*n*u-e*d*u)*A,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*u+e*o*u)*A,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*p-e*o*p)*A,t[12]=N*A,t[13]=(h*x*s-g*d*s+g*n*f-e*x*f-h*n*m+e*d*m)*A,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*m-e*o*m)*A,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*f+e*o*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,p=r*h,g=r*d,x=a*h,m=a*d,u=o*d,E=c*l,w=c*h,M=c*d,N=n.x,T=n.y,A=n.z;return s[0]=(1-(x+u))*N,s[1]=(p+M)*N,s[2]=(g-w)*N,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(f+u))*T,s[6]=(m+E)*T,s[7]=0,s[8]=(g+w)*A,s[9]=(m-E)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=oi.set(s[0],s[1],s[2]).length(),a=oi.set(s[4],s[5],s[6]).length(),o=oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Be.copy(this);let l=1/r,h=1/a,d=1/o;return Be.elements[0]*=l,Be.elements[1]*=l,Be.elements[2]*=l,Be.elements[4]*=h,Be.elements[5]*=h,Be.elements[6]*=h,Be.elements[8]*=d,Be.elements[9]*=d,Be.elements[10]*=d,e.setFromRotationMatrix(Be),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=dn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(o===dn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===I0)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=dn){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),f=(e+t)*l,p=(n+s)*h,g,x;if(o===dn)g=(a+r)*d,x=-2*d;else if(o===I0)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},oi=new I,Be=new se,Ac=new I(0,0,0),Rc=new I(1,1,1),Sn=new I,o0=new I,Te=new I,lo=new se,ho=new In,Ze=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ho.setFromEuler(this),this.setFromQuaternion(ho,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var U0=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cc=0,uo=new I,ci=new In,rn=new se,c0=new I,Fi=new I,Ic=new I,Pc=new In,fo=new I(1,0,0),po=new I(0,1,0),mo=new I(0,0,1),go={type:"added"},Lc={type:"removed"},li={type:"childadded",child:null},Ss={type:"childremoved",child:null},ye=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cc++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Ze,n=new In,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new It}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new U0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.multiply(ci),this}rotateOnWorldAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.premultiply(ci),this}rotateX(t){return this.rotateOnAxis(fo,t)}rotateY(t){return this.rotateOnAxis(po,t)}rotateZ(t){return this.rotateOnAxis(mo,t)}translateOnAxis(t,e){return uo.copy(t).applyQuaternion(this.quaternion),this.position.add(uo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fo,t)}translateY(t){return this.translateOnAxis(po,t)}translateZ(t){return this.translateOnAxis(mo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?c0.copy(t):c0.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(Fi,c0,this.up):rn.lookAt(c0,Fi,this.up),this.quaternion.setFromRotationMatrix(rn),s&&(rn.extractRotation(s.matrixWorld),ci.setFromRotationMatrix(rn),this.quaternion.premultiply(ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(go),li.child=t,this.dispatchEvent(li),li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lc),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(go),li.child=t,this.dispatchEvent(li),li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,t,Ic),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,Pc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ye.DEFAULT_UP=new I(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ze=new I,an=new I,bs=new I,on=new I,hi=new I,ui=new I,_o=new I,Es=new I,ws=new I,Ts=new I,As=new ie,Rs=new ie,Cs=new ie,Hn=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ze.subVectors(t,e),s.cross(ze);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ze.subVectors(s,e),an.subVectors(n,e),bs.subVectors(t,e);let a=ze.dot(ze),o=ze.dot(an),c=ze.dot(bs),l=an.dot(an),h=an.dot(bs),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,on)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,on.x),c.addScaledVector(a,on.y),c.addScaledVector(o,on.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return As.setScalar(0),Rs.setScalar(0),Cs.setScalar(0),As.fromBufferAttribute(t,e),Rs.fromBufferAttribute(t,n),Cs.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(As,r.x),a.addScaledVector(Rs,r.y),a.addScaledVector(Cs,r.z),a}static isFrontFacing(t,e,n,s){return ze.subVectors(n,e),an.subVectors(t,e),ze.cross(an).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ze.subVectors(this.c,this.b),an.subVectors(this.a,this.b),ze.cross(an).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;hi.subVectors(s,n),ui.subVectors(r,n),Es.subVectors(t,n);let c=hi.dot(Es),l=ui.dot(Es);if(c<=0&&l<=0)return e.copy(n);ws.subVectors(t,s);let h=hi.dot(ws),d=ui.dot(ws);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(hi,a);Ts.subVectors(t,r);let p=hi.dot(Ts),g=ui.dot(Ts);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ui,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return _o.subVectors(r,s),o=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(_o,o);let u=1/(m+x+f);return a=x*u,o=f*u,e.copy(n).addScaledVector(hi,a).addScaledVector(ui,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},f1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},l0={h:0,s:0,l:0};function Is(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Vt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Vt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Vt.workingColorSpace){if(t=vc(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Is(a,r,t+1/3),this.g=Is(a,r,t),this.b=Is(a,r,t-1/3)}return Vt.toWorkingColorSpace(this,s),this}setStyle(t,e=xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let n=f1[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fn(t.r),this.g=fn(t.g),this.b=fn(t.b),this}copyLinearToSRGB(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return Vt.fromWorkingColorSpace(ge.copy(this),t),Math.round(fe(ge.r*255,0,255))*65536+Math.round(fe(ge.g*255,0,255))*256+Math.round(fe(ge.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vt.workingColorSpace){Vt.fromWorkingColorSpace(ge.copy(this),e);let n=ge.r,s=ge.g,r=ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Vt.workingColorSpace){return Vt.fromWorkingColorSpace(ge.copy(this),e),t.r=ge.r,t.g=ge.g,t.b=ge.b,t}getStyle(t=xe){Vt.fromWorkingColorSpace(ge.copy(this),t);let e=ge.r,n=ge.g,s=ge.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bn),this.setHSL(bn.h+t,bn.s+e,bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bn),t.getHSL(l0);let n=fs(bn.h,l0.h,e),s=fs(bn.s,l0.s,e),r=fs(bn.l,l0.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ge=new Nt;Nt.NAMES=f1;var Dc=0,Zn=class extends Cn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dc++}),this.uuid=$i(),this.name="",this.blending=_i,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ws,this.blendDst=Xs,this.blendEquation=Vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ja,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ni,this.stencilZFail=ni,this.stencilZPass=ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ws&&(n.blendSrc=this.blendSrc),this.blendDst!==Xs&&(n.blendDst=this.blendDst),this.blendEquation!==Vn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ja&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Je=class extends Zn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var oe=new I,h0=new ft,De=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=to,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)h0.fromBufferAttribute(this,e),h0.applyMatrix3(t),this.setXY(e,h0.x,h0.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix3(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix4(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyNormalMatrix(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.transformDirection(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Di(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Di(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Di(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==to&&(t.usage=this.usage),t}};var N0=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var F0=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},Uc=0,Pe=new se,Ps=new ye,di=new I,Ae=new Yn,Oi=new Yn,ue=new I,He=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uc++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(d1(t)?F0:N0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new It().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pe.makeRotationFromQuaternion(t),this.applyMatrix4(Pe),this}rotateX(t){return Pe.makeRotationX(t),this.applyMatrix4(Pe),this}rotateY(t){return Pe.makeRotationY(t),this.applyMatrix4(Pe),this}rotateZ(t){return Pe.makeRotationZ(t),this.applyMatrix4(Pe),this}translate(t,e,n){return Pe.makeTranslation(t,e,n),this.applyMatrix4(Pe),this}scale(t,e,n){return Pe.makeScale(t,e,n),this.applyMatrix4(Pe),this}lookAt(t){return Ps.lookAt(t),Ps.updateMatrix(),this.applyMatrix4(Ps.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ae.setFromBufferAttribute(r),this.morphTargetsRelative?(ue.addVectors(this.boundingBox.min,Ae.min),this.boundingBox.expandByPoint(ue),ue.addVectors(this.boundingBox.max,Ae.max),this.boundingBox.expandByPoint(ue)):(this.boundingBox.expandByPoint(Ae.min),this.boundingBox.expandByPoint(Ae.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Ae.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Oi.setFromBufferAttribute(o),this.morphTargetsRelative?(ue.addVectors(Ae.min,Oi.min),Ae.expandByPoint(ue),ue.addVectors(Ae.max,Oi.max),Ae.expandByPoint(ue)):(Ae.expandByPoint(Oi.min),Ae.expandByPoint(Oi.max))}Ae.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ue.fromBufferAttribute(o,l),c&&(di.fromBufferAttribute(t,l),ue.add(di)),s=Math.max(s,n.distanceToSquared(ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new I,c[D]=new I;let l=new I,h=new I,d=new I,f=new ft,p=new ft,g=new ft,x=new I,m=new I;function u(D,S,y){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[D].add(x),o[S].add(x),o[y].add(x),c[D].add(m),c[S].add(m),c[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,S=E.length;D<S;++D){let y=E[D],R=y.start,k=y.count;for(let O=R,V=R+k;O<V;O+=3)u(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new I,M=new I,N=new I,T=new I;function A(D){N.fromBufferAttribute(s,D),T.copy(N);let S=o[D];w.copy(S),w.sub(N.multiplyScalar(N.dot(S))).normalize(),M.crossVectors(T,S);let R=M.dot(c[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,R)}for(let D=0,S=E.length;D<S;++D){let y=E[D],R=y.start,k=y.count;for(let O=R,V=R+k;O<V;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,d=new I;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ue.fromBufferAttribute(t,e),ue.normalize(),t.setXYZ(e,ue.x,ue.y,ue.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let u=0;u<h;u++)f[g++]=l[p++]}return new De(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xo=new se,Fn=new Ur,u0=new Wi,vo=new I,d0=new I,f0=new I,p0=new I,Ls=new I,m0=new I,yo=new I,g0=new I,de=class extends ye{constructor(t=new He,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){m0.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Ls.fromBufferAttribute(d,t),a?m0.addScaledVector(Ls,h):m0.addScaledVector(Ls.sub(e),h))}e.add(m0)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),u0.copy(n.boundingSphere),u0.applyMatrix4(r),Fn.copy(t.ray).recast(t.near),!(u0.containsPoint(Fn.origin)===!1&&(Fn.intersectSphere(u0,vo)===null||Fn.origin.distanceToSquared(vo)>(t.far-t.near)**2))&&(xo.copy(r).invert(),Fn.copy(t.ray).applyMatrix4(xo),!(n.boundingBox!==null&&Fn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=a[m.materialIndex],E=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,N=w;M<N;M+=3){let T=o.getX(M),A=o.getX(M+1),D=o.getX(M+2);s=_0(this,u,t,n,l,h,d,T,A,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let E=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);s=_0(this,a,t,n,l,h,d,E,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],u=a[m.materialIndex],E=Math.max(m.start,p.start),w=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=E,N=w;M<N;M+=3){let T=M,A=M+1,D=M+2;s=_0(this,u,t,n,l,h,d,T,A,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let E=m,w=m+1,M=m+2;s=_0(this,a,t,n,l,h,d,E,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Nc(i,t,e,n,s,r,a,o){let c;if(t.side===Ee?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Rn,o),c===null)return null;g0.copy(o),g0.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(g0);return l<e.near||l>e.far?null:{distance:l,point:g0.clone(),object:i}}function _0(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,d0),i.getVertexPosition(c,f0),i.getVertexPosition(l,p0);let h=Nc(i,t,e,n,d0,f0,p0,yo);if(h){let d=new I;Hn.getBarycoord(yo,d0,f0,p0,d),s&&(h.uv=Hn.getInterpolatedAttribute(s,o,c,l,d,new ft)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,o,c,l,d,new ft)),a&&(h.normal=Hn.getInterpolatedAttribute(a,o,c,l,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new I,materialIndex:0};Hn.getNormal(d0,f0,p0,f.normal),h.face=f,h.barycoord=d}return h}var ce=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2));function g(x,m,u,E,w,M,N,T,A,D,S){let y=M/A,R=N/D,k=M/2,O=N/2,V=T/2,J=A+1,W=D+1,Q=0,G=0,it=new I;for(let lt=0;lt<W;lt++){let yt=lt*R-O;for(let Dt=0;Dt<J;Dt++){let Yt=Dt*y-k;it[x]=Yt*E,it[m]=yt*w,it[u]=V,l.push(it.x,it.y,it.z),it[x]=0,it[m]=0,it[u]=T>0?1:-1,h.push(it.x,it.y,it.z),d.push(Dt/A),d.push(1-lt/D),Q+=1}}for(let lt=0;lt<D;lt++)for(let yt=0;yt<A;yt++){let Dt=f+yt+J*lt,Yt=f+yt+J*(lt+1),q=f+(yt+1)+J*(lt+1),tt=f+(yt+1)+J*lt;c.push(Dt,Yt,tt),c.push(Yt,q,tt),G+=6}o.addGroup(p,G,S),p+=G,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ti(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function _e(i){let t={};for(let e=0;e<i.length;e++){let n=Ti(i[e]);for(let s in n)t[s]=n[s]}return t}function Fc(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function p1(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}var Oc={clone:Ti,merge:_e},Bc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Zn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bc,this.fragmentShader=zc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ti(t.uniforms),this.uniformsGroups=Fc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},O0=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},En=new I,Mo=new ft,So=new ft,ve=class extends O0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(En.x,En.y).multiplyScalar(-t/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(En.x,En.y).multiplyScalar(-t/En.z)}getViewSize(t,e){return this.getViewBounds(t,Mo,So),e.subVectors(So,Mo)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ds*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fi=-90,pi=1,Nr=class extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ve(fi,pi,t,e);s.layers=this.layers,this.add(s);let r=new ve(fi,pi,t,e);r.layers=this.layers,this.add(r);let a=new ve(fi,pi,t,e);a.layers=this.layers,this.add(a);let o=new ve(fi,pi,t,e);o.layers=this.layers,this.add(o);let c=new ve(fi,pi,t,e);c.layers=this.layers,this.add(c);let l=new ve(fi,pi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===I0)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},B0=class extends Re{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Si,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fr=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new B0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ce(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ee,blending:Tn});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=Ye),new Nr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ds=new I,kc=new I,Vc=new It,ln=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ds.subVectors(n,e).cross(kc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ds),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vc.getNormalMatrix(t),s=this.coplanarPoint(Ds).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},On=new Wi,x0=new I,Xi=class{constructor(t=new ln,e=new ln,n=new ln,s=new ln,r=new ln,a=new ln){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=dn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],u=s[12],E=s[13],w=s[14],M=s[15];if(n[0].setComponents(c-r,f-l,m-p,M-u).normalize(),n[1].setComponents(c+r,f+l,m+p,M+u).normalize(),n[2].setComponents(c+a,f+h,m+g,M+E).normalize(),n[3].setComponents(c-a,f-h,m-g,M-E).normalize(),n[4].setComponents(c-o,f-d,m-x,M-w).normalize(),e===dn)n[5].setComponents(c+o,f+d,m+x,M+w).normalize();else if(e===I0)n[5].setComponents(o,d,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),On.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),On.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(On)}intersectsSprite(t){return On.center.set(0,0,0),On.radius=.7071067811865476,On.applyMatrix4(t.matrixWorld),this.intersectsSphere(On)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(x0.x=s.normal.x>0?t.max.x:t.min.x,x0.y=s.normal.y>0?t.max.y:t.min.y,x0.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(x0)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function m1(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hc(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Jn=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,f=e/c,p=[],g=[],x=[],m=[];for(let u=0;u<h;u++){let E=u*f-a;for(let w=0;w<l;w++){let M=w*d-r;g.push(M,-E,0),x.push(0,0,1),m.push(w/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let E=0;E<o;E++){let w=E+l*u,M=E+l*(u+1),N=E+1+l*(u+1),T=E+1+l*u;p.push(w,M,T),p.push(M,N,T)}this.setIndex(p),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Gc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wc=`#ifdef USE_ALPHAHASH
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
#endif`,Xc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jc=`#ifdef USE_AOMAP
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
#endif`,$c=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kc=`#ifdef USE_BATCHING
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
#endif`,Qc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,el=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nl=`#ifdef USE_IRIDESCENCE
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
#endif`,il=`#ifdef USE_BUMPMAP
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
#endif`,sl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,al=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ol=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ll=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ul=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dl=`#define PI 3.141592653589793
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
} // validated`,fl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pl=`vec3 transformedNormal = objectNormal;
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
#endif`,ml=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_l=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vl="gl_FragColor = linearToOutputTexel( gl_FragColor );",yl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ml=`#ifdef USE_ENVMAP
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
#endif`,Sl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bl=`#ifdef USE_ENVMAP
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
#endif`,El=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wl=`#ifdef USE_ENVMAP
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
#endif`,Tl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Al=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Il=`#ifdef USE_GRADIENTMAP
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
}`,Pl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ll=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ul=`uniform bool receiveShadow;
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
#endif`,Nl=`#ifdef USE_ENVMAP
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
#endif`,Fl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ol=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kl=`PhysicalMaterial material;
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
#endif`,Vl=`struct PhysicalMaterial {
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
}`,Hl=`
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
#endif`,Gl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ql=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yl=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$l=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ql=`#if defined( USE_POINTS_UV )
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
#endif`,jl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,th=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ih=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sh=`#ifdef USE_MORPHTARGETS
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
#endif`,rh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ah=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ch=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uh=`#ifdef USE_NORMALMAP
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
#endif`,dh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ph=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_h=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Th=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ah=`float getShadowMask() {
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
}`,Rh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ch=`#ifdef USE_SKINNING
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
#endif`,Ih=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ph=`#ifdef USE_SKINNING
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
#endif`,Lh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fh=`#ifdef USE_TRANSMISSION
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
#endif`,Oh=`#ifdef USE_TRANSMISSION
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
#endif`,Bh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gh=`uniform sampler2D t2D;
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
}`,Wh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zh=`#include <common>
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
}`,Jh=`#if DEPTH_PACKING == 3200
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
}`,$h=`#define DISTANCE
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
}`,Kh=`#define DISTANCE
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
}`,Qh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tu=`uniform float scale;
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
}`,eu=`uniform vec3 diffuse;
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
}`,nu=`#include <common>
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
}`,iu=`uniform vec3 diffuse;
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
}`,su=`#define LAMBERT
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
}`,ru=`#define LAMBERT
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
}`,au=`#define MATCAP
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
}`,ou=`#define MATCAP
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
}`,cu=`#define NORMAL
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
}`,lu=`#define NORMAL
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
}`,hu=`#define PHONG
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
}`,uu=`#define PHONG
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
}`,du=`#define STANDARD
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
}`,fu=`#define STANDARD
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
}`,pu=`#define TOON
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
}`,mu=`#define TOON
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
}`,gu=`uniform float size;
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
}`,_u=`uniform vec3 diffuse;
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
}`,xu=`#include <common>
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
}`,vu=`uniform vec3 color;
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
}`,yu=`uniform float rotation;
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
}`,Mu=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:Gc,alphahash_pars_fragment:Wc,alphamap_fragment:Xc,alphamap_pars_fragment:qc,alphatest_fragment:Yc,alphatest_pars_fragment:Zc,aomap_fragment:Jc,aomap_pars_fragment:$c,batching_pars_vertex:Kc,batching_vertex:Qc,begin_vertex:jc,beginnormal_vertex:tl,bsdfs:el,iridescence_fragment:nl,bumpmap_pars_fragment:il,clipping_planes_fragment:sl,clipping_planes_pars_fragment:rl,clipping_planes_pars_vertex:al,clipping_planes_vertex:ol,color_fragment:cl,color_pars_fragment:ll,color_pars_vertex:hl,color_vertex:ul,common:dl,cube_uv_reflection_fragment:fl,defaultnormal_vertex:pl,displacementmap_pars_vertex:ml,displacementmap_vertex:gl,emissivemap_fragment:_l,emissivemap_pars_fragment:xl,colorspace_fragment:vl,colorspace_pars_fragment:yl,envmap_fragment:Ml,envmap_common_pars_fragment:Sl,envmap_pars_fragment:bl,envmap_pars_vertex:El,envmap_physical_pars_fragment:Nl,envmap_vertex:wl,fog_vertex:Tl,fog_pars_vertex:Al,fog_fragment:Rl,fog_pars_fragment:Cl,gradientmap_pars_fragment:Il,lightmap_pars_fragment:Pl,lights_lambert_fragment:Ll,lights_lambert_pars_fragment:Dl,lights_pars_begin:Ul,lights_toon_fragment:Fl,lights_toon_pars_fragment:Ol,lights_phong_fragment:Bl,lights_phong_pars_fragment:zl,lights_physical_fragment:kl,lights_physical_pars_fragment:Vl,lights_fragment_begin:Hl,lights_fragment_maps:Gl,lights_fragment_end:Wl,logdepthbuf_fragment:Xl,logdepthbuf_pars_fragment:ql,logdepthbuf_pars_vertex:Yl,logdepthbuf_vertex:Zl,map_fragment:Jl,map_pars_fragment:$l,map_particle_fragment:Kl,map_particle_pars_fragment:Ql,metalnessmap_fragment:jl,metalnessmap_pars_fragment:th,morphinstance_vertex:eh,morphcolor_vertex:nh,morphnormal_vertex:ih,morphtarget_pars_vertex:sh,morphtarget_vertex:rh,normal_fragment_begin:ah,normal_fragment_maps:oh,normal_pars_fragment:ch,normal_pars_vertex:lh,normal_vertex:hh,normalmap_pars_fragment:uh,clearcoat_normal_fragment_begin:dh,clearcoat_normal_fragment_maps:fh,clearcoat_pars_fragment:ph,iridescence_pars_fragment:mh,opaque_fragment:gh,packing:_h,premultiplied_alpha_fragment:xh,project_vertex:vh,dithering_fragment:yh,dithering_pars_fragment:Mh,roughnessmap_fragment:Sh,roughnessmap_pars_fragment:bh,shadowmap_pars_fragment:Eh,shadowmap_pars_vertex:wh,shadowmap_vertex:Th,shadowmask_pars_fragment:Ah,skinbase_vertex:Rh,skinning_pars_vertex:Ch,skinning_vertex:Ih,skinnormal_vertex:Ph,specularmap_fragment:Lh,specularmap_pars_fragment:Dh,tonemapping_fragment:Uh,tonemapping_pars_fragment:Nh,transmission_fragment:Fh,transmission_pars_fragment:Oh,uv_pars_fragment:Bh,uv_pars_vertex:zh,uv_vertex:kh,worldpos_vertex:Vh,background_vert:Hh,background_frag:Gh,backgroundCube_vert:Wh,backgroundCube_frag:Xh,cube_vert:qh,cube_frag:Yh,depth_vert:Zh,depth_frag:Jh,distanceRGBA_vert:$h,distanceRGBA_frag:Kh,equirect_vert:Qh,equirect_frag:jh,linedashed_vert:tu,linedashed_frag:eu,meshbasic_vert:nu,meshbasic_frag:iu,meshlambert_vert:su,meshlambert_frag:ru,meshmatcap_vert:au,meshmatcap_frag:ou,meshnormal_vert:cu,meshnormal_frag:lu,meshphong_vert:hu,meshphong_frag:uu,meshphysical_vert:du,meshphysical_frag:fu,meshtoon_vert:pu,meshtoon_frag:mu,points_vert:gu,points_frag:_u,shadow_vert:xu,shadow_frag:vu,sprite_vert:yu,sprite_frag:Mu},et={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},qe={basic:{uniforms:_e([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:_e([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:_e([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:_e([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:_e([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:_e([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:_e([et.points,et.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:_e([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:_e([et.common,et.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:_e([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:_e([et.sprite,et.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:_e([et.common,et.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:_e([et.lights,et.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};qe.physical={uniforms:_e([qe.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var v0={r:0,b:0,g:0},Bn=new Ze,Su=new se;function bu(i,t,e,n,s,r,a){let o=new Nt(0),c=r===!0?0:1,l,h,d=null,f=0,p=null;function g(E){let w=E.isScene===!0?E.background:null;return w&&w.isTexture&&(w=(E.backgroundBlurriness>0?e:t).get(w)),w}function x(E){let w=!1,M=g(E);M===null?u(o,c):M&&M.isColor&&(u(M,1),w=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,w){let M=g(w);M&&(M.isCubeTexture||M.mapping===es)?(h===void 0&&(h=new de(new ce(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Ti(qe.backgroundCube.uniforms),vertexShader:qe.backgroundCube.vertexShader,fragmentShader:qe.backgroundCube.fragmentShader,side:Ee,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bn.copy(w.backgroundRotation),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Su.makeRotationFromEuler(Bn)),h.material.toneMapped=Vt.getTransfer(M.colorSpace)!==qt,(d!==M||f!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,f=M.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new de(new Jn(2,2),new $e({name:"BackgroundMaterial",uniforms:Ti(qe.background.uniforms),vertexShader:qe.background.vertexShader,fragmentShader:qe.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(M.colorSpace)!==qt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,f=M.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function u(E,w){E.getRGB(v0,p1(i)),n.buffers.color.setClear(v0.r,v0.g,v0.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),c=w,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,u(o,c)},render:x,addToRenderList:m}}function Eu(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,R,k,O,V){let J=!1,W=d(O,k,R);r!==W&&(r=W,l(r.object)),J=p(y,O,k,V),J&&g(y,O,k,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(y,R,k,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,R,k){let O=k.wireframe===!0,V=n[y.id];V===void 0&&(V={},n[y.id]=V);let J=V[R.id];J===void 0&&(J={},V[R.id]=J);let W=J[O];return W===void 0&&(W=f(c()),J[O]=W),W}function f(y){let R=[],k=[],O=[];for(let V=0;V<e;V++)R[V]=0,k[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:O,object:y,attributes:{},index:null}}function p(y,R,k,O){let V=r.attributes,J=R.attributes,W=0,Q=k.getAttributes();for(let G in Q)if(Q[G].location>=0){let lt=V[G],yt=J[G];if(yt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),lt===void 0||lt.attribute!==yt||yt&&lt.data!==yt.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function g(y,R,k,O){let V={},J=R.attributes,W=0,Q=k.getAttributes();for(let G in Q)if(Q[G].location>=0){let lt=J[G];lt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor));let yt={};yt.attribute=lt,lt&&lt.data&&(yt.data=lt.data),V[G]=yt,W++}r.attributes=V,r.attributesNum=W,r.index=O}function x(){let y=r.newAttributes;for(let R=0,k=y.length;R<k;R++)y[R]=0}function m(y){u(y,0)}function u(y,R){let k=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;k[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),V[y]!==R&&(i.vertexAttribDivisor(y,R),V[y]=R)}function E(){let y=r.newAttributes,R=r.enabledAttributes;for(let k=0,O=R.length;k<O;k++)R[k]!==y[k]&&(i.disableVertexAttribArray(k),R[k]=0)}function w(y,R,k,O,V,J,W){W===!0?i.vertexAttribIPointer(y,R,k,V,J):i.vertexAttribPointer(y,R,k,O,V,J)}function M(y,R,k,O){x();let V=O.attributes,J=k.getAttributes(),W=R.defaultAttributeValues;for(let Q in J){let G=J[Q];if(G.location>=0){let it=V[Q];if(it===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),it!==void 0){let lt=it.normalized,yt=it.itemSize,Dt=t.get(it);if(Dt===void 0)continue;let Yt=Dt.buffer,q=Dt.type,tt=Dt.bytesPerElement,_t=q===i.INT||q===i.UNSIGNED_INT||it.gpuType===_a;if(it.isInterleavedBufferAttribute){let st=it.data,Et=st.stride,At=it.offset;if(st.isInstancedInterleavedBuffer){for(let Ut=0;Ut<G.locationSize;Ut++)u(G.location+Ut,st.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ut=0;Ut<G.locationSize;Ut++)m(G.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Ut=0;Ut<G.locationSize;Ut++)w(G.location+Ut,yt/G.locationSize,q,lt,Et*tt,(At+yt/G.locationSize*Ut)*tt,_t)}else{if(it.isInstancedBufferAttribute){for(let st=0;st<G.locationSize;st++)u(G.location+st,it.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let st=0;st<G.locationSize;st++)m(G.location+st);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let st=0;st<G.locationSize;st++)w(G.location+st,yt/G.locationSize,q,lt,yt*tt,yt/G.locationSize*st*tt,_t)}}else if(W!==void 0){let lt=W[Q];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(G.location,lt);break;case 3:i.vertexAttrib3fv(G.location,lt);break;case 4:i.vertexAttrib4fv(G.location,lt);break;default:i.vertexAttrib1fv(G.location,lt)}}}}E()}function N(){D();for(let y in n){let R=n[y];for(let k in R){let O=R[k];for(let V in O)h(O[V].object),delete O[V];delete R[k]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let k in R){let O=R[k];for(let V in O)h(O[V].object),delete O[V];delete R[k]}delete n[y.id]}function A(y){for(let R in n){let k=n[R];if(k[y.id]===void 0)continue;let O=k[y.id];for(let V in O)h(O[V].object),delete O[V];delete k[y.id]}}function D(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:N,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function wu(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function c(l,h,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Tu(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==ke&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let D=A===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==un&&!D)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:N,maxSamples:T}}function Au(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ln,o=new It,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,w=E*4,M=u.clippingState||null;c.value=M,M=h(g,f,w,p);for(let N=0;N!==w;++N)M[N]=e[N];u.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let u=p+x*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<u)&&(m=new Float32Array(u));for(let w=0,M=p;w!==x;++w,M+=4)a.copy(d[w]).applyMatrix4(E,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Ru(i){let t=new WeakMap;function e(a,o){return o===js?a.mapping=Si:o===tr&&(a.mapping=bi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===js||o===tr)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Fr(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var z0=class extends O0{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gi=4,bo=[.125,.215,.35,.446,.526,.582],Gn=20,Us=new z0,Eo=new Nt,Ns=null,Fs=0,Os=0,Bs=!1,kn=(1+Math.sqrt(5))/2,mi=1/kn,wo=[new I(-kn,mi,0),new I(kn,mi,0),new I(-mi,0,kn),new I(mi,0,kn),new I(0,kn,-mi),new I(0,kn,mi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],k0=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ns=this._renderer.getRenderTarget(),Fs=this._renderer.getActiveCubeFace(),Os=this._renderer.getActiveMipmapLevel(),Bs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ro(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ao(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ns,Fs,Os),this._renderer.xr.enabled=Bs,t.scissorTest=!1,y0(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Si||t.mapping===bi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ns=this._renderer.getRenderTarget(),Fs=this._renderer.getActiveCubeFace(),Os=this._renderer.getActiveMipmapLevel(),Bs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:Ji,format:ke,colorSpace:Ri,depthBuffer:!1},s=To(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=To(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cu(r)),this._blurMaterial=Iu(r,t,e)}return s}_compileMaterial(t){let e=new de(this._lodPlanes[0],t);this._renderer.compile(e,Us)}_sceneToCubeUV(t,e,n,s){let o=new ve(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Eo),h.toneMapping=An,h.autoClear=!1;let p=new Je({name:"PMREM.Background",side:Ee,depthWrite:!1,depthTest:!1}),g=new de(new ce,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Eo),x=!0);for(let u=0;u<6;u++){let E=u%3;E===0?(o.up.set(0,c[u],0),o.lookAt(l[u],0,0)):E===1?(o.up.set(0,0,c[u]),o.lookAt(0,l[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,l[u]));let w=this._cubeSize;y0(s,E*w,u>2?w:0,w,w),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Si||t.mapping===bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ro()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ao());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new de(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;y0(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Us)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=wo[(s-r-1)%wo.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new de(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Gn-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Gn;m>Gn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gn}`);let u=[],E=0;for(let A=0;A<Gn;++A){let D=A/x,S=Math.exp(-D*D/2);u.push(S),A===0?E+=S:A<m&&(E+=2*S)}for(let A=0;A<u.length;A++)u[A]=u[A]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let M=this._sizeLods[s],N=3*M*(s>w-gi?s-w+gi:0),T=4*(this._cubeSize-M);y0(e,N,T,3*M,2*M),c.setRenderTarget(e),c.render(d,Us)}};function Cu(i){let t=[],e=[],n=[],s=i,r=i-gi+1+bo.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-gi?c=bo[a-i+gi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,u=1,E=new Float32Array(x*g*p),w=new Float32Array(m*g*p),M=new Float32Array(u*g*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,D=T>2?0:-1,S=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];E.set(S,x*g*T),w.set(f,m*g*T);let y=[T,T,T,T,T,T];M.set(y,u*g*T)}let N=new He;N.setAttribute("position",new De(E,x)),N.setAttribute("uv",new De(w,m)),N.setAttribute("faceIndex",new De(M,u)),t.push(N),s>gi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function To(i,t,e){let n=new mn(i,t,e);return n.texture.mapping=es,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function y0(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Iu(i,t,e){let n=new Float32Array(Gn),s=new I(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:Gn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ba(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Ao(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ba(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Ro(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function ba(){return`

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
	`}function Pu(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===js||c===tr,h=c===Si||c===bi;if(l||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new k0(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new k0(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Lu(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Du(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,u=x.length;m<u;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let x=p[g];for(let m=0,u=x.length;m<u;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(d){let f=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let E=p.array;x=p.version;for(let w=0,M=E.length;w<M;w+=3){let N=E[w+0],T=E[w+1],A=E[w+2];f.push(N,T,T,A,A,N)}}else if(g!==void 0){let E=g.array;x=g.version;for(let w=0,M=E.length/3-1;w<M;w+=3){let N=w+0,T=w+1,A=w+2;f.push(N,T,T,A,A,N)}}else return;let m=new(d1(f)?F0:N0)(f,1);m.version=x;let u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Uu(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function d(f,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)l(f[u]/a,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let u=0;for(let E=0;E<g;E++)u+=p[E]*x[E];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Nu(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fu(i,t,e){let n=new WeakMap,s=new ie;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let M=o.attributes.position.count*w,N=1;M>t.maxTextureSize&&(N=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*N*4*d),A=new D0(T,M,N,d);A.type=un,A.needsUpdate=!0;let D=w*4;for(let y=0;y<d;y++){let R=m[y],k=u[y],O=E[y],V=M*N*4*y;for(let J=0;J<R.count;J++){let W=J*D;p===!0&&(s.fromBufferAttribute(R,J),T[V+W+0]=s.x,T[V+W+1]=s.y,T[V+W+2]=s.z,T[V+W+3]=0),g===!0&&(s.fromBufferAttribute(k,J),T[V+W+4]=s.x,T[V+W+5]=s.y,T[V+W+6]=s.z,T[V+W+7]=0),x===!0&&(s.fromBufferAttribute(O,J),T[V+W+8]=s.x,T[V+W+9]=s.y,T[V+W+10]=s.z,T[V+W+11]=O.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new ft(M,N)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ou(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var V0=class extends Re{constructor(t,e,n,s,r,a,o,c,l,h=xi){if(h!==xi&&h!==wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xi&&(n=qn),n===void 0&&h===wi&&(n=Ei),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ve,this.minFilter=c!==void 0?c:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},g1=new Re,Co=new V0(1,1),_1=new D0,x1=new Dr,v1=new B0,Io=[],Po=[],Lo=new Float32Array(16),Do=new Float32Array(9),Uo=new Float32Array(4);function Ci(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Io[s];if(r===void 0&&(r=new Float32Array(s),Io[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function he(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function is(i,t){let e=Po[t];e===void 0&&(e=new Int32Array(t),Po[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bu(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(le(e,t))return;i.uniform2fv(this.addr,t),he(e,t)}}function ku(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(le(e,t))return;i.uniform3fv(this.addr,t),he(e,t)}}function Vu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(le(e,t))return;i.uniform4fv(this.addr,t),he(e,t)}}function Hu(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),he(e,t)}else{if(le(e,n))return;Uo.set(n),i.uniformMatrix2fv(this.addr,!1,Uo),he(e,n)}}function Gu(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),he(e,t)}else{if(le(e,n))return;Do.set(n),i.uniformMatrix3fv(this.addr,!1,Do),he(e,n)}}function Wu(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),he(e,t)}else{if(le(e,n))return;Lo.set(n),i.uniformMatrix4fv(this.addr,!1,Lo),he(e,n)}}function Xu(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(le(e,t))return;i.uniform2iv(this.addr,t),he(e,t)}}function Yu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(le(e,t))return;i.uniform3iv(this.addr,t),he(e,t)}}function Zu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(le(e,t))return;i.uniform4iv(this.addr,t),he(e,t)}}function Ju(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $u(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(le(e,t))return;i.uniform2uiv(this.addr,t),he(e,t)}}function Ku(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(le(e,t))return;i.uniform3uiv(this.addr,t),he(e,t)}}function Qu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(le(e,t))return;i.uniform4uiv(this.addr,t),he(e,t)}}function ju(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Co.compareFunction=u1,r=Co):r=g1,e.setTexture2D(t||r,s)}function t2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||x1,s)}function e2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||v1,s)}function n2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_1,s)}function i2(i){switch(i){case 5126:return Bu;case 35664:return zu;case 35665:return ku;case 35666:return Vu;case 35674:return Hu;case 35675:return Gu;case 35676:return Wu;case 5124:case 35670:return Xu;case 35667:case 35671:return qu;case 35668:case 35672:return Yu;case 35669:case 35673:return Zu;case 5125:return Ju;case 36294:return $u;case 36295:return Ku;case 36296:return Qu;case 35678:case 36198:case 36298:case 36306:case 35682:return ju;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return e2;case 36289:case 36303:case 36311:case 36292:return n2}}function s2(i,t){i.uniform1fv(this.addr,t)}function r2(i,t){let e=Ci(t,this.size,2);i.uniform2fv(this.addr,e)}function a2(i,t){let e=Ci(t,this.size,3);i.uniform3fv(this.addr,e)}function o2(i,t){let e=Ci(t,this.size,4);i.uniform4fv(this.addr,e)}function c2(i,t){let e=Ci(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function l2(i,t){let e=Ci(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h2(i,t){let e=Ci(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function u2(i,t){i.uniform1iv(this.addr,t)}function d2(i,t){i.uniform2iv(this.addr,t)}function f2(i,t){i.uniform3iv(this.addr,t)}function p2(i,t){i.uniform4iv(this.addr,t)}function m2(i,t){i.uniform1uiv(this.addr,t)}function g2(i,t){i.uniform2uiv(this.addr,t)}function _2(i,t){i.uniform3uiv(this.addr,t)}function x2(i,t){i.uniform4uiv(this.addr,t)}function v2(i,t,e){let n=this.cache,s=t.length,r=is(e,s);le(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||g1,r[a])}function y2(i,t,e){let n=this.cache,s=t.length,r=is(e,s);le(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||x1,r[a])}function M2(i,t,e){let n=this.cache,s=t.length,r=is(e,s);le(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||v1,r[a])}function S2(i,t,e){let n=this.cache,s=t.length,r=is(e,s);le(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_1,r[a])}function b2(i){switch(i){case 5126:return s2;case 35664:return r2;case 35665:return a2;case 35666:return o2;case 35674:return c2;case 35675:return l2;case 35676:return h2;case 5124:case 35670:return u2;case 35667:case 35671:return d2;case 35668:case 35672:return f2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return _2;case 36296:return x2;case 35678:case 36198:case 36298:case 36306:case 35682:return v2;case 35679:case 36299:case 36307:return y2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return S2}}var Or=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i2(e.type)}},Br=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b2(e.type)}},zr=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},zs=/(\w+)(\])?(\[|\.)?/g;function No(i,t){i.seq.push(t),i.map[t.id]=t}function E2(i,t,e){let n=i.name,s=n.length;for(zs.lastIndex=0;;){let r=zs.exec(n),a=zs.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){No(e,l===void 0?new Or(o,i,t):new Br(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new zr(o),No(e,d)),e=d}}}var yi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);E2(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Fo(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var w2=37297,T2=0;function A2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Oo=new It;function R2(i){Vt._getMatrix(Oo,Vt.workingColorSpace,i);let t=`mat3( ${Oo.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(i)){case ns:return[t,"LinearTransferOETF"];case qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bo(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+A2(i.getShaderSource(t),a)}else return s}function C2(i,t){let e=R2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I2(i,t){let e;switch(t){case nc:e="Linear";break;case ic:e="Reinhard";break;case sc:e="Cineon";break;case ga:e="ACESFilmic";break;case ac:e="AgX";break;case oc:e="Neutral";break;case rc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var M0=new I;function P2(){Vt.getLuminanceCoefficients(M0);let i=M0.x.toFixed(4),t=M0.y.toFixed(4),e=M0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zi).join(`
`)}function D2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function zi(i){return i!==""}function zo(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ko(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N2=/^[ \t]*#include +<([\w\d./]+)>/gm;function kr(i){return i.replace(N2,O2)}var F2=new Map;function O2(i,t){let e=Lt[t];if(e===void 0){let n=F2.get(t);if(n!==void 0)e=Lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kr(e)}var B2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vo(i){return i.replace(B2,z2)}function z2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ho(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function k2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ko?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ma?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cn&&(t="SHADOWMAP_TYPE_VSM"),t}function V2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Si:case bi:t="ENVMAP_TYPE_CUBE";break;case es:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case bi:t="ENVMAP_MODE_REFRACTION";break}return t}function G2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qo:t="ENVMAP_BLENDING_MULTIPLY";break;case tc:t="ENVMAP_BLENDING_MIX";break;case ec:t="ENVMAP_BLENDING_ADD";break}return t}function W2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function X2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=k2(e),l=V2(e),h=H2(e),d=G2(e),f=W2(e),p=L2(e),g=D2(r),x=s.createProgram(),m,u,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zi).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zi).join(`
`),u.length>0&&(u+=`
`)):(m=[Ho(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zi).join(`
`),u=[Ho(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?Lt.tonemapping_pars_fragment:"",e.toneMapping!==An?I2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,C2("linearToOutputTexel",e.outputColorSpace),P2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zi).join(`
`)),a=kr(a),a=zo(a,e),a=ko(a,e),o=kr(o),o=zo(o,e),o=ko(o,e),a=Vo(a),o=Vo(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===eo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let w=E+m+a,M=E+u+o,N=Fo(s,s.VERTEX_SHADER,w),T=Fo(s,s.FRAGMENT_SHADER,M);s.attachShader(x,N),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(R){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(N).trim(),V=s.getShaderInfoLog(T).trim(),J=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,N,T);else{let Q=Bo(s,N,"vertex"),G=Bo(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+Q+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||V==="")&&(W=!1);W&&(R.diagnostics={runnable:J,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:u}})}s.deleteShader(N),s.deleteShader(T),D=new yi(s,x),S=U2(s,x)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,w2)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=T,this}var q2=0,Vr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hr(t),e.set(t,n)),n}},Hr=class{constructor(t){this.id=q2++,this.code=t,this.usedTimes=0}};function Y2(i,t,e,n,s,r,a){let o=new U0,c=new Vr,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,R,k,O){let V=k.fog,J=O.geometry,W=S.isMeshStandardMaterial?k.environment:null,Q=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),G=Q&&Q.mapping===es?Q.image.height:null,it=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let lt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,yt=lt!==void 0?lt.length:0,Dt=0;J.morphAttributes.position!==void 0&&(Dt=1),J.morphAttributes.normal!==void 0&&(Dt=2),J.morphAttributes.color!==void 0&&(Dt=3);let Yt,q,tt,_t;if(it){let Xt=qe[it];Yt=Xt.vertexShader,q=Xt.fragmentShader}else Yt=S.vertexShader,q=S.fragmentShader,c.update(S),tt=c.getVertexShaderID(S),_t=c.getFragmentShaderID(S);let st=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),At=O.isInstancedMesh===!0,Ut=O.isBatchedMesh===!0,ee=!!S.map,zt=!!S.matcap,re=!!Q,U=!!S.aoMap,Ce=!!S.lightMap,Ft=!!S.bumpMap,Ot=!!S.normalMap,St=!!S.displacementMap,$t=!!S.emissiveMap,Mt=!!S.metalnessMap,b=!!S.roughnessMap,_=S.anisotropy>0,F=S.clearcoat>0,Y=S.dispersion>0,$=S.iridescence>0,X=S.sheen>0,xt=S.transmission>0,rt=_&&!!S.anisotropyMap,ht=F&&!!S.clearcoatMap,kt=F&&!!S.clearcoatNormalMap,K=F&&!!S.clearcoatRoughnessMap,ut=$&&!!S.iridescenceMap,bt=$&&!!S.iridescenceThicknessMap,wt=X&&!!S.sheenColorMap,dt=X&&!!S.sheenRoughnessMap,Bt=!!S.specularMap,Pt=!!S.specularColorMap,Zt=!!S.specularIntensityMap,C=xt&&!!S.transmissionMap,nt=xt&&!!S.thicknessMap,H=!!S.gradientMap,Z=!!S.alphaMap,ct=S.alphaTest>0,at=!!S.alphaHash,Rt=!!S.extensions,ne=An;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ne=i.toneMapping);let pe={shaderID:it,shaderType:S.type,shaderName:S.name,vertexShader:Yt,fragmentShader:q,defines:S.defines,customVertexShaderID:tt,customFragmentShaderID:_t,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ut,batchingColor:Ut&&O._colorsTexture!==null,instancing:At,instancingColor:At&&O.instanceColor!==null,instancingMorph:At&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ri,alphaToCoverage:!!S.alphaToCoverage,map:ee,matcap:zt,envMap:re,envMapMode:re&&Q.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:Ce,bumpMap:Ft,normalMap:Ot,displacementMap:f&&St,emissiveMap:$t,normalMapObjectSpace:Ot&&S.normalMapType===uc,normalMapTangentSpace:Ot&&S.normalMapType===h1,metalnessMap:Mt,roughnessMap:b,anisotropy:_,anisotropyMap:rt,clearcoat:F,clearcoatMap:ht,clearcoatNormalMap:kt,clearcoatRoughnessMap:K,dispersion:Y,iridescence:$,iridescenceMap:ut,iridescenceThicknessMap:bt,sheen:X,sheenColorMap:wt,sheenRoughnessMap:dt,specularMap:Bt,specularColorMap:Pt,specularIntensityMap:Zt,transmission:xt,transmissionMap:C,thicknessMap:nt,gradientMap:H,opaque:S.transparent===!1&&S.blending===_i&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:ct,alphaHash:at,combine:S.combine,mapUv:ee&&x(S.map.channel),aoMapUv:U&&x(S.aoMap.channel),lightMapUv:Ce&&x(S.lightMap.channel),bumpMapUv:Ft&&x(S.bumpMap.channel),normalMapUv:Ot&&x(S.normalMap.channel),displacementMapUv:St&&x(S.displacementMap.channel),emissiveMapUv:$t&&x(S.emissiveMap.channel),metalnessMapUv:Mt&&x(S.metalnessMap.channel),roughnessMapUv:b&&x(S.roughnessMap.channel),anisotropyMapUv:rt&&x(S.anisotropyMap.channel),clearcoatMapUv:ht&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:kt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:dt&&x(S.sheenRoughnessMap.channel),specularMapUv:Bt&&x(S.specularMap.channel),specularColorMapUv:Pt&&x(S.specularColorMap.channel),specularIntensityMapUv:Zt&&x(S.specularIntensityMap.channel),transmissionMapUv:C&&x(S.transmissionMap.channel),thicknessMapUv:nt&&x(S.thicknessMap.channel),alphaMapUv:Z&&x(S.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Ot||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!J.attributes.uv&&(ee||Z),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Et,skinning:O.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Dt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:ee&&S.map.isVideoTexture===!0&&Vt.getTransfer(S.map.colorSpace)===qt,decodeVideoTextureEmissive:$t&&S.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(S.emissiveMap.colorSpace)===qt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===hn,flipSided:S.side===Ee,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Rt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&S.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function u(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)y.push(R),y.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(E(y,S),w(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function E(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function w(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){let y=g[S.type],R;if(y){let k=qe[y];R=Oc.clone(k.uniforms)}else R=S.uniforms;return R}function N(S,y){let R;for(let k=0,O=h.length;k<O;k++){let V=h[k];if(V.cacheKey===y){R=V,++R.usedTimes;break}}return R===void 0&&(R=new X2(i,y,S,r),h.push(R)),R}function T(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:M,acquireProgram:N,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:D}}function Z2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function J2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Go(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wo(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,p,g,x,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=x,u.group=m),t++,u}function o(d,f,p,g,x,m){let u=a(d,f,p,g,x,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function c(d,f,p,g,x,m){let u=a(d,f,p,g,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||J2),n.length>1&&n.sort(f||Go),s.length>1&&s.sort(f||Go)}function h(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function $2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Wo,i.set(n,[a])):s>=r.length?(a=new Wo,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function K2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Nt};break;case"SpotLight":e={position:new I,direction:new I,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Q2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var j2=0;function td(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ed(i){let t=new K2,e=Q2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new se,a=new se;function o(l){let h=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,u=0,E=0,w=0,M=0,N=0,T=0,A=0;l.sort(td);for(let S=0,y=l.length;S<y;S++){let R=l[S],k=R.color,O=R.intensity,V=R.distance,J=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=k.r*O,d+=k.g*O,f+=k.b*O;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],O);A++}else if(R.isDirectionalLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=R.shadow.matrix,E++}n.directional[p]=W,p++}else if(R.isSpotLight){let W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(k).multiplyScalar(O),W.distance=V,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[x]=W;let Q=R.shadow;if(R.map&&(n.spotLightMap[N]=R.map,N++,Q.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=Q.matrix,R.castShadow){let G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=J,M++}x++}else if(R.isRectAreaLight){let W=t.get(R);W.color.copy(k).multiplyScalar(O),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=W,m++}else if(R.isPointLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let Q=R.shadow,G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=R.shadow.matrix,w++}n.point[g]=W,g++}else if(R.isHemisphereLight){let W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(O),W.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[u]=W,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==u||D.numDirectionalShadows!==E||D.numPointShadows!==w||D.numSpotShadows!==M||D.numSpotMaps!==N||D.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+N-T,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,D.directionalLength=p,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=u,D.numDirectionalShadows=E,D.numPointShadows=w,D.numSpotShadows=M,D.numSpotMaps=N,D.numLightProbes=A,n.version=j2++)}function c(l,h){let d=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let u=0,E=l.length;u<E;u++){let w=l[u];if(w.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(w.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Xo(i){let t=new ed(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function nd(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Xo(i),t.set(s,[o])):r>=a.length?(o=new Xo(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gr=class extends Zn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wr=class extends Zn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},id=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sd=`uniform sampler2D shadow_pass;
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
}`;function rd(i,t,e){let n=new Xi,s=new ft,r=new ft,a=new ie,o=new Gr({depthPacking:hc}),c=new Wr,l={},h=e.maxTextureSize,d={[Rn]:Ee,[Ee]:Rn,[hn]:hn},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:id,fragmentShader:sd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new He;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ko;let u=this.type;this.render=function(T,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Tn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=u!==cn&&this.type===cn,V=u===cn&&this.type!==cn;for(let J=0,W=T.length;J<W;J++){let Q=T[J],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let it=G.getFrameExtents();if(s.multiply(it),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,G.mapSize.y=r.y)),G.map===null||O===!0||V===!0){let yt=this.type!==cn?{minFilter:Ve,magFilter:Ve}:{};G.map!==null&&G.map.dispose(),G.map=new mn(s.x,s.y,yt),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let lt=G.getViewportCount();for(let yt=0;yt<lt;yt++){let Dt=G.getViewport(yt);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),k.viewport(a),G.updateMatrices(Q,yt),n=G.getFrustum(),M(A,D,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===cn&&E(G,D),G.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,R)};function E(T,A){let D=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new mn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,D,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,D,p,x,null)}function w(T,A,D,S){let y=null,R=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=D.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=y.uuid,O=A.uuid,V=l[k];V===void 0&&(V={},l[k]=V);let J=V[O];J===void 0&&(J=y.clone(),V[O]=J,A.addEventListener("dispose",N)),y=J}if(y.visible=A.visible,y.wireframe=A.wireframe,S===cn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:d[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=i.properties.get(y);k.light=D}return y}function M(T,A,D,S,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===cn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let O=t.update(T),V=T.material;if(Array.isArray(V)){let J=O.groups;for(let W=0,Q=J.length;W<Q;W++){let G=J[W],it=V[G.materialIndex];if(it&&it.visible){let lt=w(T,it,S,y);T.onBeforeShadow(i,T,A,D,O,lt,G),i.renderBufferDirect(D,null,O,lt,T,G),T.onAfterShadow(i,T,A,D,O,lt,G)}}}else if(V.visible){let J=w(T,V,S,y);T.onBeforeShadow(i,T,A,D,O,J,null),i.renderBufferDirect(D,null,O,J,T,null),T.onAfterShadow(i,T,A,D,O,J,null)}}let k=T.children;for(let O=0,V=k.length;O<V;O++)M(k[O],A,D,S,y)}function N(T){T.target.removeEventListener("dispose",N);for(let D in l){let S=l[D],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var ad={[qs]:Ys,[Zs]:Ks,[Js]:Qs,[Mi]:$s,[Ys]:qs,[Ks]:Zs,[Qs]:Js,[$s]:Mi};function od(i,t){function e(){let C=!1,nt=new ie,H=null,Z=new ie(0,0,0,0);return{setMask:function(ct){H!==ct&&!C&&(i.colorMask(ct,ct,ct,ct),H=ct)},setLocked:function(ct){C=ct},setClear:function(ct,at,Rt,ne,pe){pe===!0&&(ct*=ne,at*=ne,Rt*=ne),nt.set(ct,at,Rt,ne),Z.equals(nt)===!1&&(i.clearColor(ct,at,Rt,ne),Z.copy(nt))},reset:function(){C=!1,H=null,Z.set(-1,0,0,0)}}}function n(){let C=!1,nt=!1,H=null,Z=null,ct=null;return{setReversed:function(at){if(nt!==at){let Rt=t.get("EXT_clip_control");nt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT);let ne=ct;ct=null,this.setClear(ne)}nt=at},getReversed:function(){return nt},setTest:function(at){at?st(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(at){H!==at&&!C&&(i.depthMask(at),H=at)},setFunc:function(at){if(nt&&(at=ad[at]),Z!==at){switch(at){case qs:i.depthFunc(i.NEVER);break;case Ys:i.depthFunc(i.ALWAYS);break;case Zs:i.depthFunc(i.LESS);break;case Mi:i.depthFunc(i.LEQUAL);break;case Js:i.depthFunc(i.EQUAL);break;case $s:i.depthFunc(i.GEQUAL);break;case Ks:i.depthFunc(i.GREATER);break;case Qs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=at}},setLocked:function(at){C=at},setClear:function(at){ct!==at&&(nt&&(at=1-at),i.clearDepth(at),ct=at)},reset:function(){C=!1,H=null,Z=null,ct=null,nt=!1}}}function s(){let C=!1,nt=null,H=null,Z=null,ct=null,at=null,Rt=null,ne=null,pe=null;return{setTest:function(Xt){C||(Xt?st(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Xt){nt!==Xt&&!C&&(i.stencilMask(Xt),nt=Xt)},setFunc:function(Xt,Ne,tn){(H!==Xt||Z!==Ne||ct!==tn)&&(i.stencilFunc(Xt,Ne,tn),H=Xt,Z=Ne,ct=tn)},setOp:function(Xt,Ne,tn){(at!==Xt||Rt!==Ne||ne!==tn)&&(i.stencilOp(Xt,Ne,tn),at=Xt,Rt=Ne,ne=tn)},setLocked:function(Xt){C=Xt},setClear:function(Xt){pe!==Xt&&(i.clearStencil(Xt),pe=Xt)},reset:function(){C=!1,nt=null,H=null,Z=null,ct=null,at=null,Rt=null,ne=null,pe=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,u=null,E=null,w=null,M=null,N=null,T=null,A=new Nt(0,0,0),D=0,S=!1,y=null,R=null,k=null,O=null,V=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=Q>=2);let it=null,lt={},yt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),Yt=new ie().fromArray(yt),q=new ie().fromArray(Dt);function tt(C,nt,H,Z){let ct=new Uint8Array(4),at=i.createTexture();i.bindTexture(C,at),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<H;Rt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(nt+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return at}let _t={};_t[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Mi),Ft(!1),Ot(qa),st(i.CULL_FACE),U(Tn);function st(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Et(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function At(C,nt){return d[C]!==nt?(i.bindFramebuffer(C,nt),d[C]=nt,C===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=nt),C===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Ut(C,nt){let H=p,Z=!1;if(C){H=f.get(nt),H===void 0&&(H=[],f.set(nt,H));let ct=C.textures;if(H.length!==ct.length||H[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Rt=ct.length;at<Rt;at++)H[at]=i.COLOR_ATTACHMENT0+at;H.length=ct.length,Z=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,Z=!0);Z&&i.drawBuffers(H)}function ee(C){return g!==C?(i.useProgram(C),g=C,!0):!1}let zt={[Vn]:i.FUNC_ADD,[O1]:i.FUNC_SUBTRACT,[B1]:i.FUNC_REVERSE_SUBTRACT};zt[z1]=i.MIN,zt[k1]=i.MAX;let re={[V1]:i.ZERO,[H1]:i.ONE,[G1]:i.SRC_COLOR,[Ws]:i.SRC_ALPHA,[J1]:i.SRC_ALPHA_SATURATE,[Y1]:i.DST_COLOR,[X1]:i.DST_ALPHA,[W1]:i.ONE_MINUS_SRC_COLOR,[Xs]:i.ONE_MINUS_SRC_ALPHA,[Z1]:i.ONE_MINUS_DST_COLOR,[q1]:i.ONE_MINUS_DST_ALPHA,[$1]:i.CONSTANT_COLOR,[K1]:i.ONE_MINUS_CONSTANT_COLOR,[Q1]:i.CONSTANT_ALPHA,[j1]:i.ONE_MINUS_CONSTANT_ALPHA};function U(C,nt,H,Z,ct,at,Rt,ne,pe,Xt){if(C===Tn){x===!0&&(Et(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),C!==F1){if(C!==m||Xt!==S){if((u!==Vn||M!==Vn)&&(i.blendEquation(i.FUNC_ADD),u=Vn,M=Vn),Xt)switch(C){case _i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ya:i.blendFunc(i.ONE,i.ONE);break;case Za:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ja:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ya:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Za:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ja:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}E=null,w=null,N=null,T=null,A.set(0,0,0),D=0,m=C,S=Xt}return}ct=ct||nt,at=at||H,Rt=Rt||Z,(nt!==u||ct!==M)&&(i.blendEquationSeparate(zt[nt],zt[ct]),u=nt,M=ct),(H!==E||Z!==w||at!==N||Rt!==T)&&(i.blendFuncSeparate(re[H],re[Z],re[at],re[Rt]),E=H,w=Z,N=at,T=Rt),(ne.equals(A)===!1||pe!==D)&&(i.blendColor(ne.r,ne.g,ne.b,pe),A.copy(ne),D=pe),m=C,S=!1}function Ce(C,nt){C.side===hn?Et(i.CULL_FACE):st(i.CULL_FACE);let H=C.side===Ee;nt&&(H=!H),Ft(H),C.blending===_i&&C.transparent===!1?U(Tn):U(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let Z=C.stencilWrite;o.setTest(Z),Z&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),$t(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(C){y!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),y=C)}function Ot(C){C!==U1?(st(i.CULL_FACE),C!==R&&(C===qa?i.cullFace(i.BACK):C===N1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),R=C}function St(C){C!==k&&(W&&i.lineWidth(C),k=C)}function $t(C,nt,H){C?(st(i.POLYGON_OFFSET_FILL),(O!==nt||V!==H)&&(i.polygonOffset(nt,H),O=nt,V=H)):Et(i.POLYGON_OFFSET_FILL)}function Mt(C){C?st(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function b(C){C===void 0&&(C=i.TEXTURE0+J-1),it!==C&&(i.activeTexture(C),it=C)}function _(C,nt,H){H===void 0&&(it===null?H=i.TEXTURE0+J-1:H=it);let Z=lt[H];Z===void 0&&(Z={type:void 0,texture:void 0},lt[H]=Z),(Z.type!==C||Z.texture!==nt)&&(it!==H&&(i.activeTexture(H),it=H),i.bindTexture(C,nt||_t[C]),Z.type=C,Z.texture=nt)}function F(){let C=lt[it];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function xt(){try{i.texSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function kt(){try{i.texStorage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function K(){try{i.texStorage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ut(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function bt(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function wt(C){Yt.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Yt.copy(C))}function dt(C){q.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),q.copy(C))}function Bt(C,nt){let H=l.get(nt);H===void 0&&(H=new WeakMap,l.set(nt,H));let Z=H.get(C);Z===void 0&&(Z=i.getUniformBlockIndex(nt,C.name),H.set(C,Z))}function Pt(C,nt){let Z=l.get(nt).get(C);c.get(nt)!==Z&&(i.uniformBlockBinding(nt,Z,C.__bindingPointIndex),c.set(nt,Z))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,lt={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,u=null,E=null,w=null,M=null,N=null,T=null,A=new Nt(0,0,0),D=0,S=!1,y=null,R=null,k=null,O=null,V=null,Yt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Et,bindFramebuffer:At,drawBuffers:Ut,useProgram:ee,setBlending:U,setMaterial:Ce,setFlipSided:Ft,setCullFace:Ot,setLineWidth:St,setPolygonOffset:$t,setScissorTest:Mt,activeTexture:b,bindTexture:_,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:$,texImage2D:ut,texImage3D:bt,updateUBOMapping:Bt,uniformBlockBinding:Pt,texStorage2D:kt,texStorage3D:K,texSubImage2D:X,texSubImage3D:xt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:wt,viewport:dt,reset:Zt}}function qo(i,t,e,n){let s=cd(n);switch(e){case i1:return i*t;case r1:return i*t;case a1:return i*t*2;case o1:return i*t/s.components*s.byteLength;case ya:return i*t/s.components*s.byteLength;case c1:return i*t*2/s.components*s.byteLength;case Ma:return i*t*2/s.components*s.byteLength;case s1:return i*t*3/s.components*s.byteLength;case ke:return i*t*4/s.components*s.byteLength;case Sa:return i*t*4/s.components*s.byteLength;case E0:case w0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case T0:case A0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sr:case ar:return Math.max(i,16)*Math.max(t,8)/4;case ir:case rr:return Math.max(i,8)*Math.max(t,8)/2;case or:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ur:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _r:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Mr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case br:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case R0:case Er:case wr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case l1:case Tr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ar:case Rr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cd(i){switch(i){case pn:case t1:return{byteLength:1,components:1};case Gi:case e1:case Ji:return{byteLength:2,components:1};case xa:case va:return{byteLength:2,components:4};case qn:case _a:case un:return{byteLength:4,components:1};case n1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ld(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return p?new OffscreenCanvas(b,_):P0("canvas")}function x(b,_,F){let Y=1,$=Mt(b);if(($.width>F||$.height>F)&&(Y=F/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let X=Math.floor(Y*$.width),xt=Math.floor(Y*$.height);d===void 0&&(d=g(X,xt));let rt=_?g(X,xt):d;return rt.width=X,rt.height=xt,rt.getContext("2d").drawImage(b,0,0,X,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+X+"x"+xt+")."),rt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),b;return b}function m(b){return b.generateMipmaps}function u(b){i.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(b,_,F,Y,$=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let X=_;if(_===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),_===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),_===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),_===i.RGBA){let xt=$?ns:Vt.getTransfer(Y);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=xt===qt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function M(b,_){let F;return b?_===null||_===qn||_===Ei?F=i.DEPTH24_STENCIL8:_===un?F=i.DEPTH32F_STENCIL8:_===Gi&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===qn||_===Ei?F=i.DEPTH_COMPONENT24:_===un?F=i.DEPTH_COMPONENT32F:_===Gi&&(F=i.DEPTH_COMPONENT16),F}function N(b,_){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ve&&b.minFilter!==Ye?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function T(b){let _=b.target;_.removeEventListener("dispose",T),D(_),_.isVideoTexture&&h.delete(_)}function A(b){let _=b.target;_.removeEventListener("dispose",A),y(_)}function D(b){let _=n.get(b);if(_.__webglInit===void 0)return;let F=b.source,Y=f.get(F);if(Y){let $=Y[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(b),Object.keys(Y).length===0&&f.delete(F)}n.remove(b)}function S(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let F=b.source,Y=f.get(F);delete Y[_.__cacheKey],a.memory.textures--}function y(b){let _=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let $=0;$<_.__webglFramebuffer[Y].length;$++)i.deleteFramebuffer(_.__webglFramebuffer[Y][$]);else i.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)i.deleteFramebuffer(_.__webglFramebuffer[Y]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=b.textures;for(let Y=0,$=F.length;Y<$;Y++){let X=n.get(F[Y]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(F[Y])}n.remove(b)}let R=0;function k(){R=0}function O(){let b=R;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),R+=1,b}function V(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function J(b,_){let F=n.get(b);if(b.isVideoTexture&&St(b),b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){let Y=b.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,b,_);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function W(b,_){let F=n.get(b);if(b.version>0&&F.__version!==b.version){q(F,b,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function Q(b,_){let F=n.get(b);if(b.version>0&&F.__version!==b.version){q(F,b,_);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function G(b,_){let F=n.get(b);if(b.version>0&&F.__version!==b.version){tt(F,b,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let it={[er]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[nr]:i.MIRRORED_REPEAT},lt={[Ve]:i.NEAREST,[cc]:i.NEAREST_MIPMAP_NEAREST,[e0]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[hs]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},yt={[dc]:i.NEVER,[xc]:i.ALWAYS,[fc]:i.LESS,[u1]:i.LEQUAL,[pc]:i.EQUAL,[_c]:i.GEQUAL,[mc]:i.GREATER,[gc]:i.NOTEQUAL};function Dt(b,_){if(_.type===un&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Ye||_.magFilter===hs||_.magFilter===e0||_.magFilter===Xn||_.minFilter===Ye||_.minFilter===hs||_.minFilter===e0||_.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,it[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,it[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,it[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,lt[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,lt[_.minFilter]),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,yt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ve||_.minFilter!==e0&&_.minFilter!==Xn||_.type===un&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Yt(b,_){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",T));let Y=_.source,$=f.get(Y);$===void 0&&($={},f.set(Y,$));let X=V(_);if(X!==b.__cacheKey){$[X]===void 0&&($[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),$[X].usedTimes++;let xt=$[b.__cacheKey];xt!==void 0&&($[b.__cacheKey].usedTimes--,xt.usedTimes===0&&S(_)),b.__cacheKey=X,b.__webglTexture=$[X].texture}return F}function q(b,_,F){let Y=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Y=i.TEXTURE_3D);let $=Yt(b,_),X=_.source;e.bindTexture(Y,b.__webglTexture,i.TEXTURE0+F);let xt=n.get(X);if(X.version!==xt.__version||$===!0){e.activeTexture(i.TEXTURE0+F);let rt=Vt.getPrimaries(Vt.workingColorSpace),ht=_.colorSpace===wn?null:Vt.getPrimaries(_.colorSpace),kt=_.colorSpace===wn||rt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let K=x(_.image,!1,s.maxTextureSize);K=$t(_,K);let ut=r.convert(_.format,_.colorSpace),bt=r.convert(_.type),wt=w(_.internalFormat,ut,bt,_.colorSpace,_.isVideoTexture);Dt(Y,_);let dt,Bt=_.mipmaps,Pt=_.isVideoTexture!==!0,Zt=xt.__version===void 0||$===!0,C=X.dataReady,nt=N(_,K);if(_.isDepthTexture)wt=M(_.format===wi,_.type),Zt&&(Pt?e.texStorage2D(i.TEXTURE_2D,1,wt,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,wt,K.width,K.height,0,ut,bt,null));else if(_.isDataTexture)if(Bt.length>0){Pt&&Zt&&e.texStorage2D(i.TEXTURE_2D,nt,wt,Bt[0].width,Bt[0].height);for(let H=0,Z=Bt.length;H<Z;H++)dt=Bt[H],Pt?C&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,dt.width,dt.height,ut,bt,dt.data):e.texImage2D(i.TEXTURE_2D,H,wt,dt.width,dt.height,0,ut,bt,dt.data);_.generateMipmaps=!1}else Pt?(Zt&&e.texStorage2D(i.TEXTURE_2D,nt,wt,K.width,K.height),C&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,K.width,K.height,ut,bt,K.data)):e.texImage2D(i.TEXTURE_2D,0,wt,K.width,K.height,0,ut,bt,K.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Pt&&Zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,wt,Bt[0].width,Bt[0].height,K.depth);for(let H=0,Z=Bt.length;H<Z;H++)if(dt=Bt[H],_.format!==ke)if(ut!==null)if(Pt){if(C)if(_.layerUpdates.size>0){let ct=qo(dt.width,dt.height,_.format,_.type);for(let at of _.layerUpdates){let Rt=dt.data.subarray(at*ct/dt.data.BYTES_PER_ELEMENT,(at+1)*ct/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,at,dt.width,dt.height,1,ut,Rt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,dt.width,dt.height,K.depth,ut,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,wt,dt.width,dt.height,K.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?C&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,dt.width,dt.height,K.depth,ut,bt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,H,wt,dt.width,dt.height,K.depth,0,ut,bt,dt.data)}else{Pt&&Zt&&e.texStorage2D(i.TEXTURE_2D,nt,wt,Bt[0].width,Bt[0].height);for(let H=0,Z=Bt.length;H<Z;H++)dt=Bt[H],_.format!==ke?ut!==null?Pt?C&&e.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,dt.width,dt.height,ut,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,H,wt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?C&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,dt.width,dt.height,ut,bt,dt.data):e.texImage2D(i.TEXTURE_2D,H,wt,dt.width,dt.height,0,ut,bt,dt.data)}else if(_.isDataArrayTexture)if(Pt){if(Zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,wt,K.width,K.height,K.depth),C)if(_.layerUpdates.size>0){let H=qo(K.width,K.height,_.format,_.type);for(let Z of _.layerUpdates){let ct=K.data.subarray(Z*H/K.data.BYTES_PER_ELEMENT,(Z+1)*H/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,K.width,K.height,1,ut,bt,ct)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ut,bt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,K.width,K.height,K.depth,0,ut,bt,K.data);else if(_.isData3DTexture)Pt?(Zt&&e.texStorage3D(i.TEXTURE_3D,nt,wt,K.width,K.height,K.depth),C&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ut,bt,K.data)):e.texImage3D(i.TEXTURE_3D,0,wt,K.width,K.height,K.depth,0,ut,bt,K.data);else if(_.isFramebufferTexture){if(Zt)if(Pt)e.texStorage2D(i.TEXTURE_2D,nt,wt,K.width,K.height);else{let H=K.width,Z=K.height;for(let ct=0;ct<nt;ct++)e.texImage2D(i.TEXTURE_2D,ct,wt,H,Z,0,ut,bt,null),H>>=1,Z>>=1}}else if(Bt.length>0){if(Pt&&Zt){let H=Mt(Bt[0]);e.texStorage2D(i.TEXTURE_2D,nt,wt,H.width,H.height)}for(let H=0,Z=Bt.length;H<Z;H++)dt=Bt[H],Pt?C&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,ut,bt,dt):e.texImage2D(i.TEXTURE_2D,H,wt,ut,bt,dt);_.generateMipmaps=!1}else if(Pt){if(Zt){let H=Mt(K);e.texStorage2D(i.TEXTURE_2D,nt,wt,H.width,H.height)}C&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,bt,K)}else e.texImage2D(i.TEXTURE_2D,0,wt,ut,bt,K);m(_)&&u(Y),xt.__version=X.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function tt(b,_,F){if(_.image.length!==6)return;let Y=Yt(b,_),$=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+F);let X=n.get($);if($.version!==X.__version||Y===!0){e.activeTexture(i.TEXTURE0+F);let xt=Vt.getPrimaries(Vt.workingColorSpace),rt=_.colorSpace===wn?null:Vt.getPrimaries(_.colorSpace),ht=_.colorSpace===wn||xt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let kt=_.isCompressedTexture||_.image[0].isCompressedTexture,K=_.image[0]&&_.image[0].isDataTexture,ut=[];for(let Z=0;Z<6;Z++)!kt&&!K?ut[Z]=x(_.image[Z],!0,s.maxCubemapSize):ut[Z]=K?_.image[Z].image:_.image[Z],ut[Z]=$t(_,ut[Z]);let bt=ut[0],wt=r.convert(_.format,_.colorSpace),dt=r.convert(_.type),Bt=w(_.internalFormat,wt,dt,_.colorSpace),Pt=_.isVideoTexture!==!0,Zt=X.__version===void 0||Y===!0,C=$.dataReady,nt=N(_,bt);Dt(i.TEXTURE_CUBE_MAP,_);let H;if(kt){Pt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Bt,bt.width,bt.height);for(let Z=0;Z<6;Z++){H=ut[Z].mipmaps;for(let ct=0;ct<H.length;ct++){let at=H[ct];_.format!==ke?wt!==null?Pt?C&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,at.width,at.height,wt,at.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,Bt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,at.width,at.height,wt,dt,at.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,Bt,at.width,at.height,0,wt,dt,at.data)}}}else{if(H=_.mipmaps,Pt&&Zt){H.length>0&&nt++;let Z=Mt(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Bt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(K){Pt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ut[Z].width,ut[Z].height,wt,dt,ut[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Bt,ut[Z].width,ut[Z].height,0,wt,dt,ut[Z].data);for(let ct=0;ct<H.length;ct++){let Rt=H[ct].image[Z].image;Pt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,Rt.width,Rt.height,wt,dt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,Bt,Rt.width,Rt.height,0,wt,dt,Rt.data)}}else{Pt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,wt,dt,ut[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Bt,wt,dt,ut[Z]);for(let ct=0;ct<H.length;ct++){let at=H[ct];Pt?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,wt,dt,at.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,Bt,wt,dt,at.image[Z])}}}m(_)&&u(i.TEXTURE_CUBE_MAP),X.__version=$.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function _t(b,_,F,Y,$,X){let xt=r.convert(F.format,F.colorSpace),rt=r.convert(F.type),ht=w(F.internalFormat,xt,rt,F.colorSpace),kt=n.get(_),K=n.get(F);if(K.__renderTarget=_,!kt.__hasExternalTextures){let ut=Math.max(1,_.width>>X),bt=Math.max(1,_.height>>X);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,X,ht,ut,bt,_.depth,0,xt,rt,null):e.texImage2D($,X,ht,ut,bt,0,xt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),Ot(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,$,K.__webglTexture,0,Ft(_)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,$,K.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(b,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer){let Y=_.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,X=M(_.stencilBuffer,$),xt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=Ft(_);Ot(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,X,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,X,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,X,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,b)}else{let Y=_.textures;for(let $=0;$<Y.length;$++){let X=Y[$],xt=r.convert(X.format,X.colorSpace),rt=r.convert(X.type),ht=w(X.internalFormat,xt,rt,X.colorSpace),kt=Ft(_);F&&Ot(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,ht,_.width,_.height):Ot(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,ht,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ht,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(_.depthTexture);Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),J(_.depthTexture,0);let $=Y.__webglTexture,X=Ft(_);if(_.depthTexture.format===xi)Ot(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(_.depthTexture.format===wi)Ot(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function At(b){let _=n.get(b),F=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let Y=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Y){let $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=Y}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Et(_.__webglFramebuffer,b)}else if(F){_.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Y]),_.__webglDepthbuffer[Y]===void 0)_.__webglDepthbuffer[Y]=i.createRenderbuffer(),st(_.__webglDepthbuffer[Y],b,!1);else{let $=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),st(_.__webglDepthbuffer,b,!1);else{let Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,$)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(b,_,F){let Y=n.get(b);_!==void 0&&_t(Y.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&At(b)}function ee(b){let _=b.texture,F=n.get(b),Y=n.get(_);b.addEventListener("dispose",A);let $=b.textures,X=b.isWebGLCubeRenderTarget===!0,xt=$.length>1;if(xt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=_.version,a.memory.textures++),X){F.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[rt]=[];for(let ht=0;ht<_.mipmaps.length;ht++)F.__webglFramebuffer[rt][ht]=i.createFramebuffer()}else F.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let rt=0;rt<_.mipmaps.length;rt++)F.__webglFramebuffer[rt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(xt)for(let rt=0,ht=$.length;rt<ht;rt++){let kt=n.get($[rt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&Ot(b)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let rt=0;rt<$.length;rt++){let ht=$[rt];F.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[rt]);let kt=r.convert(ht.format,ht.colorSpace),K=r.convert(ht.type),ut=w(ht.internalFormat,kt,K,ht.colorSpace,b.isXRRenderTarget===!0),bt=Ft(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,ut,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,F.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),st(F.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,_);for(let rt=0;rt<6;rt++)if(_.mipmaps&&_.mipmaps.length>0)for(let ht=0;ht<_.mipmaps.length;ht++)_t(F.__webglFramebuffer[rt][ht],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else _t(F.__webglFramebuffer[rt],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(_)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let rt=0,ht=$.length;rt<ht;rt++){let kt=$[rt],K=n.get(kt);e.bindTexture(i.TEXTURE_2D,K.__webglTexture),Dt(i.TEXTURE_2D,kt),_t(F.__webglFramebuffer,b,kt,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,0),m(kt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(rt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Dt(rt,_),_.mipmaps&&_.mipmaps.length>0)for(let ht=0;ht<_.mipmaps.length;ht++)_t(F.__webglFramebuffer[ht],b,_,i.COLOR_ATTACHMENT0,rt,ht);else _t(F.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,rt,0);m(_)&&u(rt),e.unbindTexture()}b.depthBuffer&&At(b)}function zt(b){let _=b.textures;for(let F=0,Y=_.length;F<Y;F++){let $=_[F];if(m($)){let X=E(b),xt=n.get($).__webglTexture;e.bindTexture(X,xt),u(X),e.unbindTexture()}}}let re=[],U=[];function Ce(b){if(b.samples>0){if(Ot(b)===!1){let _=b.textures,F=b.width,Y=b.height,$=i.COLOR_BUFFER_BIT,X=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(b),rt=_.length>1;if(rt)for(let ht=0;ht<_.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ht=0;ht<_.length;ht++){if(b.resolveDepthBuffer&&(b.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[ht]);let kt=n.get(_[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,F,Y,0,0,F,Y,$,i.NEAREST),c===!0&&(re.length=0,U.length=0,re.push(i.COLOR_ATTACHMENT0+ht),b.depthBuffer&&b.resolveDepthBuffer===!1&&(re.push(X),U.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<_.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,xt.__webglColorRenderbuffer[ht]);let kt=n.get(_[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let _=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ft(b){return Math.min(s.maxSamples,b.samples)}function Ot(b){let _=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function St(b){let _=a.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function $t(b,_){let F=b.colorSpace,Y=b.format,$=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==Ri&&F!==wn&&(Vt.getTransfer(F)===qt?(Y!==ke||$!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function Mt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=J,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Ut,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Ot}function hd(i,t){function e(n,s=wn){let r,a=Vt.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===n1)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===t1)return i.BYTE;if(n===e1)return i.SHORT;if(n===Gi)return i.UNSIGNED_SHORT;if(n===_a)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===Ji)return i.HALF_FLOAT;if(n===i1)return i.ALPHA;if(n===s1)return i.RGB;if(n===ke)return i.RGBA;if(n===r1)return i.LUMINANCE;if(n===a1)return i.LUMINANCE_ALPHA;if(n===xi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===o1)return i.RED;if(n===ya)return i.RED_INTEGER;if(n===c1)return i.RG;if(n===Ma)return i.RG_INTEGER;if(n===Sa)return i.RGBA_INTEGER;if(n===E0||n===w0||n===T0||n===A0)if(a===qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===E0)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===w0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===T0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===A0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===E0)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===w0)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===T0)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===A0)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ir||n===sr||n===rr||n===ar)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ar)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===or||n===cr||n===lr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===or||n===cr)return a===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hr||n===ur||n===dr||n===fr||n===pr||n===mr||n===gr||n===_r||n===xr||n===vr||n===yr||n===Mr||n===Sr||n===br)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ur)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_r)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===br)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===R0||n===Er||n===wr)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===R0)return a===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Er)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===l1||n===Tr||n===Ar||n===Rr)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===R0)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ei?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xr=class extends ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Le=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},ud={type:"move"},ki=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),u=this._getHandJoint(l,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ud)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},dd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fd=`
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

}`,qr=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Re,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:dd,fragmentShader:fd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yr=class extends Cn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,p=null,g=null,x=new qr,m=e.getContextAttributes(),u=null,E=null,w=[],M=[],N=new ft,T=null,A=new ve;A.viewport=new ie;let D=new ve;D.viewport=new ie;let S=[A,D],y=new Xr,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=w[q];return tt===void 0&&(tt=new ki,w[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=w[q];return tt===void 0&&(tt=new ki,w[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=w[q];return tt===void 0&&(tt=new ki,w[q]=tt),tt.getHandSpace()};function O(q){let tt=M.indexOf(q.inputSource);if(tt===-1)return;let _t=w[tt];_t!==void 0&&(_t.update(q.inputSource,q.frame,l||a),_t.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let q=0;q<w.length;q++){let tt=M[q];tt!==null&&(M[q]=null,w[q].disconnect(tt))}R=null,k=null,x.reset(),t.setRenderTarget(u),p=null,f=null,d=null,s=null,E=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new mn(p.framebufferWidth,p.framebufferHeight,{format:ke,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,_t=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?wi:xi,_t=m.stencil?Ei:qn);let Et={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Et),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new mn(f.textureWidth,f.textureHeight,{format:ke,type:pn,depthTexture:new V0(f.textureWidth,f.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(q){for(let tt=0;tt<q.removed.length;tt++){let _t=q.removed[tt],st=M.indexOf(_t);st>=0&&(M[st]=null,w[st].disconnect(_t))}for(let tt=0;tt<q.added.length;tt++){let _t=q.added[tt],st=M.indexOf(_t);if(st===-1){for(let At=0;At<w.length;At++)if(At>=M.length){M.push(_t),st=At;break}else if(M[At]===null){M[At]=_t,st=At;break}if(st===-1)break}let Et=w[st];Et&&Et.connect(_t)}}let W=new I,Q=new I;function G(q,tt,_t){W.setFromMatrixPosition(tt.matrixWorld),Q.setFromMatrixPosition(_t.matrixWorld);let st=W.distanceTo(Q),Et=tt.projectionMatrix.elements,At=_t.projectionMatrix.elements,Ut=Et[14]/(Et[10]-1),ee=Et[14]/(Et[10]+1),zt=(Et[9]+1)/Et[5],re=(Et[9]-1)/Et[5],U=(Et[8]-1)/Et[0],Ce=(At[8]+1)/At[0],Ft=Ut*U,Ot=Ut*Ce,St=st/(-U+Ce),$t=St*-U;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX($t),q.translateZ(St),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Et[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Mt=Ut+St,b=ee+St,_=Ft-$t,F=Ot+(st-$t),Y=zt*ee/b*Mt,$=re*ee/b*Mt;q.projectionMatrix.makePerspective(_,F,Y,$,Mt,b),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function it(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let tt=q.near,_t=q.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(_t=x.depthFar)),y.near=D.near=A.near=tt,y.far=D.far=A.far=_t,(R!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,k=y.far),A.layers.mask=q.layers.mask|2,D.layers.mask=q.layers.mask|4,y.layers.mask=A.layers.mask|D.layers.mask;let st=q.parent,Et=y.cameras;it(y,st);for(let At=0;At<Et.length;At++)it(Et[At],st);Et.length===2?G(y,A,D):y.projectionMatrix.copy(A.projectionMatrix),lt(q,y,st)};function lt(q,tt,_t){_t===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(_t.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ir*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let yt=null;function Dt(q,tt){if(h=tt.getViewerPose(l||a),g=tt,h!==null){let _t=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let st=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let At=0;At<_t.length;At++){let Ut=_t[At],ee=null;if(p!==null)ee=p.getViewport(Ut);else{let re=d.getViewSubImage(f,Ut);ee=re.viewport,At===0&&(t.setRenderTargetTextures(E,re.colorTexture,f.ignoreDepthValues?void 0:re.depthStencilTexture),t.setRenderTarget(E))}let zt=S[At];zt===void 0&&(zt=new ve,zt.layers.enable(At),zt.viewport=new ie,S[At]=zt),zt.matrix.fromArray(Ut.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Ut.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(ee.x,ee.y,ee.width,ee.height),At===0&&(y.matrix.copy(zt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(zt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let At=d.getDepthInformation(_t[0]);At&&At.isValid&&At.texture&&x.init(t,At,s.renderState)}}for(let _t=0;_t<w.length;_t++){let st=M[_t],Et=w[_t];st!==null&&Et!==void 0&&Et.update(st,tt,l||a)}yt&&yt(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Yt=new m1;Yt.setAnimationLoop(Dt),this.setAnimationLoop=function(q){yt=q},this.dispose=function(){}}},zn=new Ze,pd=new se;function md(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,p1(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,E,w,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,M)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,E,w):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ee&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ee&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let E=t.get(u),w=E.envMap,M=E.envMapRotation;w&&(m.envMap.value=w,zn.copy(M),zn.x*=-1,zn.y*=-1,zn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),m.envMapRotation.value.setFromMatrix4(pd.makeRotationFromEuler(zn)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,E,w){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*E,m.scale.value=w*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,E){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ee&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let E=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gd(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,w){let M=w.program;n.uniformBlockBinding(E,M)}function l(E,w){let M=s[E.id];M===void 0&&(g(E),M=h(E),s[E.id]=M,E.addEventListener("dispose",m));let N=w.program;n.updateUBOMapping(E,N);let T=t.render.frame;r[E.id]!==T&&(f(E),r[E.id]=T)}function h(E){let w=d();E.__bindingPointIndex=w;let M=i.createBuffer(),N=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,N,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let w=s[E.id],M=E.uniforms,N=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,A=M.length;T<A;T++){let D=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,y=D.length;S<y;S++){let R=D[S];if(p(R,T,S,N)===!0){let k=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],V=0;for(let J=0;J<O.length;J++){let W=O[J],Q=x(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,k+V,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,w,M,N){let T=E.value,A=w+"_"+M;if(N[A]===void 0)return typeof T=="number"||typeof T=="boolean"?N[A]=T:N[A]=T.clone(),!0;{let D=N[A];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return N[A]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(E){let w=E.uniforms,M=0,N=16;for(let A=0,D=w.length;A<D;A++){let S=Array.isArray(w[A])?w[A]:[w[A]];for(let y=0,R=S.length;y<R;y++){let k=S[y],O=Array.isArray(k.value)?k.value:[k.value];for(let V=0,J=O.length;V<J;V++){let W=O[V],Q=x(W),G=M%N,it=G%Q.boundary,lt=G+it;M+=it,lt!==0&&N-lt<Q.storage&&(M+=N-lt),k.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=Q.storage}}}let T=M%N;return T>0&&(M+=N-T),E.__size=M,E.__cache={},this}function x(E){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function m(E){let w=E.target;w.removeEventListener("dispose",m);let M=a.indexOf(w.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function u(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}var H0=class{constructor(t={}){let{canvas:e=yc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,E=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xe,this.toneMapping=An,this.toneMappingExposure=1;let M=this,N=!1,T=0,A=0,D=null,S=-1,y=null,R=new ie,k=new ie,O=null,V=new Nt(0),J=0,W=e.width,Q=e.height,G=1,it=null,lt=null,yt=new ie(0,0,W,Q),Dt=new ie(0,0,W,Q),Yt=!1,q=new Xi,tt=!1,_t=!1,st=new se,Et=new se,At=new I,Ut=new ie,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function re(){return D===null?G:1}let U=n;function Ce(v,P){return e.getContext(v,P)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pa}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",at,!1),U===null){let P="webgl2";if(U=Ce(P,v),U===null)throw Ce(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Ft,Ot,St,$t,Mt,b,_,F,Y,$,X,xt,rt,ht,kt,K,ut,bt,wt,dt,Bt,Pt,Zt,C;function nt(){Ft=new Lu(U),Ft.init(),Pt=new hd(U,Ft),Ot=new Tu(U,Ft,t,Pt),St=new od(U,Ft),Ot.reverseDepthBuffer&&f&&St.buffers.depth.setReversed(!0),$t=new Nu(U),Mt=new Z2,b=new ld(U,Ft,St,Mt,Ot,Pt,$t),_=new Ru(M),F=new Pu(M),Y=new Hc(U),Zt=new Eu(U,Y),$=new Du(U,Y,$t,Zt),X=new Ou(U,$,Y,$t),wt=new Fu(U,Ot,b),K=new Au(Mt),xt=new Y2(M,_,F,Ft,Ot,Zt,K),rt=new md(M,Mt),ht=new $2,kt=new nd(Ft),bt=new bu(M,_,F,St,X,p,c),ut=new rd(M,X,Ot),C=new gd(U,$t,Ot,St),dt=new wu(U,Ft,$t),Bt=new Uu(U,Ft,$t),$t.programs=xt.programs,M.capabilities=Ot,M.extensions=Ft,M.properties=Mt,M.renderLists=ht,M.shadowMap=ut,M.state=St,M.info=$t}nt();let H=new Yr(M,U);this.xr=H,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let v=Ft.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ft.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(v){v!==void 0&&(G=v,this.setSize(W,Q,!1))},this.getSize=function(v){return v.set(W,Q)},this.setSize=function(v,P,B=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=v,Q=P,e.width=Math.floor(v*G),e.height=Math.floor(P*G),B===!0&&(e.style.width=v+"px",e.style.height=P+"px"),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(W*G,Q*G).floor()},this.setDrawingBufferSize=function(v,P,B){W=v,Q=P,G=B,e.width=Math.floor(v*B),e.height=Math.floor(P*B),this.setViewport(0,0,v,P)},this.getCurrentViewport=function(v){return v.copy(R)},this.getViewport=function(v){return v.copy(yt)},this.setViewport=function(v,P,B,z){v.isVector4?yt.set(v.x,v.y,v.z,v.w):yt.set(v,P,B,z),St.viewport(R.copy(yt).multiplyScalar(G).round())},this.getScissor=function(v){return v.copy(Dt)},this.setScissor=function(v,P,B,z){v.isVector4?Dt.set(v.x,v.y,v.z,v.w):Dt.set(v,P,B,z),St.scissor(k.copy(Dt).multiplyScalar(G).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(v){St.setScissorTest(Yt=v)},this.setOpaqueSort=function(v){it=v},this.setTransparentSort=function(v){lt=v},this.getClearColor=function(v){return v.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(v=!0,P=!0,B=!0){let z=0;if(v){let L=!1;if(D!==null){let j=D.texture.format;L=j===Sa||j===Ma||j===ya}if(L){let j=D.texture.type,ot=j===pn||j===qn||j===Gi||j===Ei||j===xa||j===va,pt=bt.getClearColor(),mt=bt.getClearAlpha(),Tt=pt.r,Ct=pt.g,gt=pt.b;ot?(g[0]=Tt,g[1]=Ct,g[2]=gt,g[3]=mt,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Tt,x[1]=Ct,x[2]=gt,x[3]=mt,U.clearBufferiv(U.COLOR,0,x))}else z|=U.COLOR_BUFFER_BIT}P&&(z|=U.DEPTH_BUFFER_BIT),B&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ht.dispose(),kt.dispose(),Mt.dispose(),_.dispose(),F.dispose(),X.dispose(),Zt.dispose(),C.dispose(),xt.dispose(),H.dispose(),H.removeEventListener("sessionstart",Ba),H.removeEventListener("sessionend",za),Dn.stop()};function Z(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let v=$t.autoReset,P=ut.enabled,B=ut.autoUpdate,z=ut.needsUpdate,L=ut.type;nt(),$t.autoReset=v,ut.enabled=P,ut.autoUpdate=B,ut.needsUpdate=z,ut.type=L}function at(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Rt(v){let P=v.target;P.removeEventListener("dispose",Rt),ne(P)}function ne(v){pe(v),Mt.remove(v)}function pe(v){let P=Mt.get(v).programs;P!==void 0&&(P.forEach(function(B){xt.releaseProgram(B)}),v.isShaderMaterial&&xt.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,B,z,L,j){P===null&&(P=ee);let ot=L.isMesh&&L.matrixWorld.determinant()<0,pt=P1(v,P,B,z,L);St.setMaterial(z,ot);let mt=B.index,Tt=1;if(z.wireframe===!0){if(mt=$.getWireframeAttribute(B),mt===void 0)return;Tt=2}let Ct=B.drawRange,gt=B.attributes.position,Ht=Ct.start*Tt,Jt=(Ct.start+Ct.count)*Tt;j!==null&&(Ht=Math.max(Ht,j.start*Tt),Jt=Math.min(Jt,(j.start+j.count)*Tt)),mt!==null?(Ht=Math.max(Ht,0),Jt=Math.min(Jt,mt.count)):gt!=null&&(Ht=Math.max(Ht,0),Jt=Math.min(Jt,gt.count));let Kt=Jt-Ht;if(Kt<0||Kt===1/0)return;Zt.setup(L,z,pt,B,mt);let Se,Gt=dt;if(mt!==null&&(Se=Y.get(mt),Gt=Bt,Gt.setIndex(Se)),L.isMesh)z.wireframe===!0?(St.setLineWidth(z.wireframeLinewidth*re()),Gt.setMode(U.LINES)):Gt.setMode(U.TRIANGLES);else if(L.isLine){let vt=z.linewidth;vt===void 0&&(vt=1),St.setLineWidth(vt*re()),L.isLineSegments?Gt.setMode(U.LINES):L.isLineLoop?Gt.setMode(U.LINE_LOOP):Gt.setMode(U.LINE_STRIP)}else L.isPoints?Gt.setMode(U.POINTS):L.isSprite&&Gt.setMode(U.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Gt.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))Gt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let vt=L._multiDrawStarts,en=L._multiDrawCounts,Wt=L._multiDrawCount,Fe=mt?Y.get(mt).bytesPerElement:1,ei=Mt.get(z).currentProgram.getUniforms();for(let we=0;we<Wt;we++)ei.setValue(U,"_gl_DrawID",we),Gt.render(vt[we]/Fe,en[we])}else if(L.isInstancedMesh)Gt.renderInstances(Ht,Kt,L.count);else if(B.isInstancedBufferGeometry){let vt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,en=Math.min(B.instanceCount,vt);Gt.renderInstances(Ht,Kt,en)}else Gt.render(Ht,Kt)};function Xt(v,P,B){v.transparent===!0&&v.side===hn&&v.forceSinglePass===!1?(v.side=Ee,v.needsUpdate=!0,t0(v,P,B),v.side=Rn,v.needsUpdate=!0,t0(v,P,B),v.side=hn):t0(v,P,B)}this.compile=function(v,P,B=null){B===null&&(B=v),u=kt.get(B),u.init(P),w.push(u),B.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),v!==B&&v.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),u.setupLights();let z=new Set;return v.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let j=L.material;if(j)if(Array.isArray(j))for(let ot=0;ot<j.length;ot++){let pt=j[ot];Xt(pt,B,L),z.add(pt)}else Xt(j,B,L),z.add(j)}),w.pop(),u=null,z},this.compileAsync=function(v,P,B=null){let z=this.compile(v,P,B);return new Promise(L=>{function j(){if(z.forEach(function(ot){Mt.get(ot).currentProgram.isReady()&&z.delete(ot)}),z.size===0){L(v);return}setTimeout(j,10)}Ft.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let Ne=null;function tn(v){Ne&&Ne(v)}function Ba(){Dn.stop()}function za(){Dn.start()}let Dn=new m1;Dn.setAnimationLoop(tn),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(v){Ne=v,H.setAnimationLoop(v),v===null?Dn.stop():Dn.start()},H.addEventListener("sessionstart",Ba),H.addEventListener("sessionend",za),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(P),P=H.getCamera()),v.isScene===!0&&v.onBeforeRender(M,v,P,D),u=kt.get(v,w.length),u.init(P),w.push(u),Et.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),q.setFromProjectionMatrix(Et),_t=this.localClippingEnabled,tt=K.init(this.clippingPlanes,_t),m=ht.get(v,E.length),m.init(),E.push(m),H.enabled===!0&&H.isPresenting===!0){let j=M.xr.getDepthSensingMesh();j!==null&&ls(j,P,-1/0,M.sortObjects)}ls(v,P,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(it,lt),zt=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,zt&&bt.addToRenderList(m,v),this.info.render.frame++,tt===!0&&K.beginShadows();let B=u.state.shadowsArray;ut.render(B,v,P),tt===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,L=m.transmissive;if(u.setupLights(),P.isArrayCamera){let j=P.cameras;if(L.length>0)for(let ot=0,pt=j.length;ot<pt;ot++){let mt=j[ot];Va(z,L,v,mt)}zt&&bt.render(v);for(let ot=0,pt=j.length;ot<pt;ot++){let mt=j[ot];ka(m,v,mt,mt.viewport)}}else L.length>0&&Va(z,L,v,P),zt&&bt.render(v),ka(m,v,P);D!==null&&(b.updateMultisampleRenderTarget(D),b.updateRenderTargetMipmap(D)),v.isScene===!0&&v.onAfterRender(M,v,P),Zt.resetDefaultState(),S=-1,y=null,w.pop(),w.length>0?(u=w[w.length-1],tt===!0&&K.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function ls(v,P,B,z){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)B=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)u.pushLight(v),v.castShadow&&u.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||q.intersectsSprite(v)){z&&Ut.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Et);let ot=X.update(v),pt=v.material;pt.visible&&m.push(v,ot,pt,B,Ut.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||q.intersectsObject(v))){let ot=X.update(v),pt=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ut.copy(v.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Ut.copy(ot.boundingSphere.center)),Ut.applyMatrix4(v.matrixWorld).applyMatrix4(Et)),Array.isArray(pt)){let mt=ot.groups;for(let Tt=0,Ct=mt.length;Tt<Ct;Tt++){let gt=mt[Tt],Ht=pt[gt.materialIndex];Ht&&Ht.visible&&m.push(v,ot,Ht,B,Ut.z,gt)}}else pt.visible&&m.push(v,ot,pt,B,Ut.z,null)}}let j=v.children;for(let ot=0,pt=j.length;ot<pt;ot++)ls(j[ot],P,B,z)}function ka(v,P,B,z){let L=v.opaque,j=v.transmissive,ot=v.transparent;u.setupLightsView(B),tt===!0&&K.setGlobalState(M.clippingPlanes,B),z&&St.viewport(R.copy(z)),L.length>0&&ji(L,P,B),j.length>0&&ji(j,P,B),ot.length>0&&ji(ot,P,B),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Va(v,P,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[z.id]===void 0&&(u.state.transmissionRenderTarget[z.id]=new mn(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?Ji:pn,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));let j=u.state.transmissionRenderTarget[z.id],ot=z.viewport||R;j.setSize(ot.z,ot.w);let pt=M.getRenderTarget();M.setRenderTarget(j),M.getClearColor(V),J=M.getClearAlpha(),J<1&&M.setClearColor(16777215,.5),M.clear(),zt&&bt.render(B);let mt=M.toneMapping;M.toneMapping=An;let Tt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),u.setupLightsView(z),tt===!0&&K.setGlobalState(M.clippingPlanes,z),ji(v,B,z),b.updateMultisampleRenderTarget(j),b.updateRenderTargetMipmap(j),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let gt=0,Ht=P.length;gt<Ht;gt++){let Jt=P[gt],Kt=Jt.object,Se=Jt.geometry,Gt=Jt.material,vt=Jt.group;if(Gt.side===hn&&Kt.layers.test(z.layers)){let en=Gt.side;Gt.side=Ee,Gt.needsUpdate=!0,Ha(Kt,B,z,Se,Gt,vt),Gt.side=en,Gt.needsUpdate=!0,Ct=!0}}Ct===!0&&(b.updateMultisampleRenderTarget(j),b.updateRenderTargetMipmap(j))}M.setRenderTarget(pt),M.setClearColor(V,J),Tt!==void 0&&(z.viewport=Tt),M.toneMapping=mt}function ji(v,P,B){let z=P.isScene===!0?P.overrideMaterial:null;for(let L=0,j=v.length;L<j;L++){let ot=v[L],pt=ot.object,mt=ot.geometry,Tt=z===null?ot.material:z,Ct=ot.group;pt.layers.test(B.layers)&&Ha(pt,P,B,mt,Tt,Ct)}}function Ha(v,P,B,z,L,j){v.onBeforeRender(M,P,B,z,L,j),v.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),L.onBeforeRender(M,P,B,z,v,j),L.transparent===!0&&L.side===hn&&L.forceSinglePass===!1?(L.side=Ee,L.needsUpdate=!0,M.renderBufferDirect(B,P,z,L,v,j),L.side=Rn,L.needsUpdate=!0,M.renderBufferDirect(B,P,z,L,v,j),L.side=hn):M.renderBufferDirect(B,P,z,L,v,j),v.onAfterRender(M,P,B,z,L,j)}function t0(v,P,B){P.isScene!==!0&&(P=ee);let z=Mt.get(v),L=u.state.lights,j=u.state.shadowsArray,ot=L.state.version,pt=xt.getParameters(v,L.state,j,P,B),mt=xt.getProgramCacheKey(pt),Tt=z.programs;z.environment=v.isMeshStandardMaterial?P.environment:null,z.fog=P.fog,z.envMap=(v.isMeshStandardMaterial?F:_).get(v.envMap||z.environment),z.envMapRotation=z.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Tt===void 0&&(v.addEventListener("dispose",Rt),Tt=new Map,z.programs=Tt);let Ct=Tt.get(mt);if(Ct!==void 0){if(z.currentProgram===Ct&&z.lightsStateVersion===ot)return Wa(v,pt),Ct}else pt.uniforms=xt.getUniforms(v),v.onBeforeCompile(pt,M),Ct=xt.acquireProgram(pt,mt),Tt.set(mt,Ct),z.uniforms=pt.uniforms;let gt=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(gt.clippingPlanes=K.uniform),Wa(v,pt),z.needsLights=D1(v),z.lightsStateVersion=ot,z.needsLights&&(gt.ambientLightColor.value=L.state.ambient,gt.lightProbe.value=L.state.probe,gt.directionalLights.value=L.state.directional,gt.directionalLightShadows.value=L.state.directionalShadow,gt.spotLights.value=L.state.spot,gt.spotLightShadows.value=L.state.spotShadow,gt.rectAreaLights.value=L.state.rectArea,gt.ltc_1.value=L.state.rectAreaLTC1,gt.ltc_2.value=L.state.rectAreaLTC2,gt.pointLights.value=L.state.point,gt.pointLightShadows.value=L.state.pointShadow,gt.hemisphereLights.value=L.state.hemi,gt.directionalShadowMap.value=L.state.directionalShadowMap,gt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,gt.spotShadowMap.value=L.state.spotShadowMap,gt.spotLightMatrix.value=L.state.spotLightMatrix,gt.spotLightMap.value=L.state.spotLightMap,gt.pointShadowMap.value=L.state.pointShadowMap,gt.pointShadowMatrix.value=L.state.pointShadowMatrix),z.currentProgram=Ct,z.uniformsList=null,Ct}function Ga(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=yi.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function Wa(v,P){let B=Mt.get(v);B.outputColorSpace=P.outputColorSpace,B.batching=P.batching,B.batchingColor=P.batchingColor,B.instancing=P.instancing,B.instancingColor=P.instancingColor,B.instancingMorph=P.instancingMorph,B.skinning=P.skinning,B.morphTargets=P.morphTargets,B.morphNormals=P.morphNormals,B.morphColors=P.morphColors,B.morphTargetsCount=P.morphTargetsCount,B.numClippingPlanes=P.numClippingPlanes,B.numIntersection=P.numClipIntersection,B.vertexAlphas=P.vertexAlphas,B.vertexTangents=P.vertexTangents,B.toneMapping=P.toneMapping}function P1(v,P,B,z,L){P.isScene!==!0&&(P=ee),b.resetTextureUnits();let j=P.fog,ot=z.isMeshStandardMaterial?P.environment:null,pt=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ri,mt=(z.isMeshStandardMaterial?F:_).get(z.envMap||ot),Tt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ct=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),gt=!!B.morphAttributes.position,Ht=!!B.morphAttributes.normal,Jt=!!B.morphAttributes.color,Kt=An;z.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Kt=M.toneMapping);let Se=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Gt=Se!==void 0?Se.length:0,vt=Mt.get(z),en=u.state.lights;if(tt===!0&&(_t===!0||v!==y)){let Ie=v===y&&z.id===S;K.setState(z,v,Ie)}let Wt=!1;z.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==en.state.version||vt.outputColorSpace!==pt||L.isBatchedMesh&&vt.batching===!1||!L.isBatchedMesh&&vt.batching===!0||L.isBatchedMesh&&vt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&vt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&vt.instancing===!1||!L.isInstancedMesh&&vt.instancing===!0||L.isSkinnedMesh&&vt.skinning===!1||!L.isSkinnedMesh&&vt.skinning===!0||L.isInstancedMesh&&vt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&vt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&vt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&vt.instancingMorph===!1&&L.morphTexture!==null||vt.envMap!==mt||z.fog===!0&&vt.fog!==j||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==K.numPlanes||vt.numIntersection!==K.numIntersection)||vt.vertexAlphas!==Tt||vt.vertexTangents!==Ct||vt.morphTargets!==gt||vt.morphNormals!==Ht||vt.morphColors!==Jt||vt.toneMapping!==Kt||vt.morphTargetsCount!==Gt)&&(Wt=!0):(Wt=!0,vt.__version=z.version);let Fe=vt.currentProgram;Wt===!0&&(Fe=t0(z,P,L));let ei=!1,we=!1,Pi=!1,Qt=Fe.getUniforms(),Xe=vt.uniforms;if(St.useProgram(Fe.program)&&(ei=!0,we=!0,Pi=!0),z.id!==S&&(S=z.id,we=!0),ei||y!==v){St.buffers.depth.getReversed()?(st.copy(v.projectionMatrix),Sc(st),bc(st),Qt.setValue(U,"projectionMatrix",st)):Qt.setValue(U,"projectionMatrix",v.projectionMatrix),Qt.setValue(U,"viewMatrix",v.matrixWorldInverse);let _n=Qt.map.cameraPosition;_n!==void 0&&_n.setValue(U,At.setFromMatrixPosition(v.matrixWorld)),Ot.logarithmicDepthBuffer&&Qt.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Qt.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),y!==v&&(y=v,we=!0,Pi=!0)}if(L.isSkinnedMesh){Qt.setOptional(U,L,"bindMatrix"),Qt.setOptional(U,L,"bindMatrixInverse");let Ie=L.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),Qt.setValue(U,"boneTexture",Ie.boneTexture,b))}L.isBatchedMesh&&(Qt.setOptional(U,L,"batchingTexture"),Qt.setValue(U,"batchingTexture",L._matricesTexture,b),Qt.setOptional(U,L,"batchingIdTexture"),Qt.setValue(U,"batchingIdTexture",L._indirectTexture,b),Qt.setOptional(U,L,"batchingColorTexture"),L._colorsTexture!==null&&Qt.setValue(U,"batchingColorTexture",L._colorsTexture,b));let Li=B.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&wt.update(L,B,Fe),(we||vt.receiveShadow!==L.receiveShadow)&&(vt.receiveShadow=L.receiveShadow,Qt.setValue(U,"receiveShadow",L.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Xe.envMap.value=mt,Xe.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&P.environment!==null&&(Xe.envMapIntensity.value=P.environmentIntensity),we&&(Qt.setValue(U,"toneMappingExposure",M.toneMappingExposure),vt.needsLights&&L1(Xe,Pi),j&&z.fog===!0&&rt.refreshFogUniforms(Xe,j),rt.refreshMaterialUniforms(Xe,z,G,Q,u.state.transmissionRenderTarget[v.id]),yi.upload(U,Ga(vt),Xe,b)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(yi.upload(U,Ga(vt),Xe,b),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Qt.setValue(U,"center",L.center),Qt.setValue(U,"modelViewMatrix",L.modelViewMatrix),Qt.setValue(U,"normalMatrix",L.normalMatrix),Qt.setValue(U,"modelMatrix",L.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Ie=z.uniformsGroups;for(let _n=0,xn=Ie.length;_n<xn;_n++){let Xa=Ie[_n];C.update(Xa,Fe),C.bind(Xa,Fe)}}return Fe}function L1(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function D1(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(v,P,B){Mt.get(v.texture).__webglTexture=P,Mt.get(v.depthTexture).__webglTexture=B;let z=Mt.get(v);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,P){let B=Mt.get(v);B.__webglFramebuffer=P,B.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,B=0){D=v,T=P,A=B;let z=!0,L=null,j=!1,ot=!1;if(v){let mt=Mt.get(v);if(mt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(U.FRAMEBUFFER,null),z=!1;else if(mt.__webglFramebuffer===void 0)b.setupRenderTarget(v);else if(mt.__hasExternalTextures)b.rebindTextures(v,Mt.get(v.texture).__webglTexture,Mt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let gt=v.depthTexture;if(mt.__boundDepthTexture!==gt){if(gt!==null&&Mt.has(gt)&&(v.width!==gt.image.width||v.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(v)}}let Tt=v.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(ot=!0);let Ct=Mt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ct[P])?L=Ct[P][B]:L=Ct[P],j=!0):v.samples>0&&b.useMultisampledRTT(v)===!1?L=Mt.get(v).__webglMultisampledFramebuffer:Array.isArray(Ct)?L=Ct[B]:L=Ct,R.copy(v.viewport),k.copy(v.scissor),O=v.scissorTest}else R.copy(yt).multiplyScalar(G).floor(),k.copy(Dt).multiplyScalar(G).floor(),O=Yt;if(St.bindFramebuffer(U.FRAMEBUFFER,L)&&z&&St.drawBuffers(v,L),St.viewport(R),St.scissor(k),St.setScissorTest(O),j){let mt=Mt.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+P,mt.__webglTexture,B)}else if(ot){let mt=Mt.get(v.texture),Tt=P||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.__webglTexture,B||0,Tt)}S=-1},this.readRenderTargetPixels=function(v,P,B,z,L,j,ot){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Mt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ot!==void 0&&(pt=pt[ot]),pt){St.bindFramebuffer(U.FRAMEBUFFER,pt);try{let mt=v.texture,Tt=mt.format,Ct=mt.type;if(!Ot.textureFormatReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-z&&B>=0&&B<=v.height-L&&U.readPixels(P,B,z,L,Pt.convert(Tt),Pt.convert(Ct),j)}finally{let mt=D!==null?Mt.get(D).__webglFramebuffer:null;St.bindFramebuffer(U.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(v,P,B,z,L,j,ot){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Mt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ot!==void 0&&(pt=pt[ot]),pt){let mt=v.texture,Tt=mt.format,Ct=mt.type;if(!Ot.textureFormatReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=v.width-z&&B>=0&&B<=v.height-L){St.bindFramebuffer(U.FRAMEBUFFER,pt);let gt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,gt),U.bufferData(U.PIXEL_PACK_BUFFER,j.byteLength,U.STREAM_READ),U.readPixels(P,B,z,L,Pt.convert(Tt),Pt.convert(Ct),0);let Ht=D!==null?Mt.get(D).__webglFramebuffer:null;St.bindFramebuffer(U.FRAMEBUFFER,Ht);let Jt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Mc(U,Jt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,gt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,j),U.deleteBuffer(gt),U.deleteSync(Jt),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,P=null,B=0){v.isTexture!==!0&&(Bi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,v=arguments[1]);let z=Math.pow(2,-B),L=Math.floor(v.image.width*z),j=Math.floor(v.image.height*z),ot=P!==null?P.x:0,pt=P!==null?P.y:0;b.setTexture2D(v,0),U.copyTexSubImage2D(U.TEXTURE_2D,B,0,0,ot,pt,L,j),St.unbindTexture()},this.copyTextureToTexture=function(v,P,B=null,z=null,L=0){v.isTexture!==!0&&(Bi("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,v=arguments[1],P=arguments[2],L=arguments[3]||0,B=null);let j,ot,pt,mt,Tt,Ct,gt,Ht,Jt,Kt=v.isCompressedTexture?v.mipmaps[L]:v.image;B!==null?(j=B.max.x-B.min.x,ot=B.max.y-B.min.y,pt=B.isBox3?B.max.z-B.min.z:1,mt=B.min.x,Tt=B.min.y,Ct=B.isBox3?B.min.z:0):(j=Kt.width,ot=Kt.height,pt=Kt.depth||1,mt=0,Tt=0,Ct=0),z!==null?(gt=z.x,Ht=z.y,Jt=z.z):(gt=0,Ht=0,Jt=0);let Se=Pt.convert(P.format),Gt=Pt.convert(P.type),vt;P.isData3DTexture?(b.setTexture3D(P,0),vt=U.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(b.setTexture2DArray(P,0),vt=U.TEXTURE_2D_ARRAY):(b.setTexture2D(P,0),vt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,P.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,P.unpackAlignment);let en=U.getParameter(U.UNPACK_ROW_LENGTH),Wt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Fe=U.getParameter(U.UNPACK_SKIP_PIXELS),ei=U.getParameter(U.UNPACK_SKIP_ROWS),we=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Kt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Kt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,mt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Tt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ct);let Pi=v.isDataArrayTexture||v.isData3DTexture,Qt=P.isDataArrayTexture||P.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let Xe=Mt.get(v),Li=Mt.get(P),Ie=Mt.get(Xe.__renderTarget),_n=Mt.get(Li.__renderTarget);St.bindFramebuffer(U.READ_FRAMEBUFFER,Ie.__webglFramebuffer),St.bindFramebuffer(U.DRAW_FRAMEBUFFER,_n.__webglFramebuffer);for(let xn=0;xn<pt;xn++)Pi&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(v).__webglTexture,L,Ct+xn),v.isDepthTexture?(Qt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(P).__webglTexture,L,Jt+xn),U.blitFramebuffer(mt,Tt,j,ot,gt,Ht,j,ot,U.DEPTH_BUFFER_BIT,U.NEAREST)):Qt?U.copyTexSubImage3D(vt,L,gt,Ht,Jt+xn,mt,Tt,j,ot):U.copyTexSubImage2D(vt,L,gt,Ht,Jt+xn,mt,Tt,j,ot);St.bindFramebuffer(U.READ_FRAMEBUFFER,null),St.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Qt?v.isDataTexture||v.isData3DTexture?U.texSubImage3D(vt,L,gt,Ht,Jt,j,ot,pt,Se,Gt,Kt.data):P.isCompressedArrayTexture?U.compressedTexSubImage3D(vt,L,gt,Ht,Jt,j,ot,pt,Se,Kt.data):U.texSubImage3D(vt,L,gt,Ht,Jt,j,ot,pt,Se,Gt,Kt):v.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,L,gt,Ht,j,ot,Se,Gt,Kt.data):v.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,L,gt,Ht,Kt.width,Kt.height,Se,Kt.data):U.texSubImage2D(U.TEXTURE_2D,L,gt,Ht,j,ot,Se,Gt,Kt);U.pixelStorei(U.UNPACK_ROW_LENGTH,en),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Wt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Fe),U.pixelStorei(U.UNPACK_SKIP_ROWS,ei),U.pixelStorei(U.UNPACK_SKIP_IMAGES,we),L===0&&P.generateMipmaps&&U.generateMipmap(vt),St.unbindTexture()},this.copyTextureToTexture3D=function(v,P,B=null,z=null,L=0){return v.isTexture!==!0&&(Bi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,v=arguments[2],P=arguments[3],L=arguments[4]||0),Bi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,P,B,z,L)},this.initRenderTarget=function(v){Mt.get(v).__webglFramebuffer===void 0&&b.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?b.setTextureCube(v,0):v.isData3DTexture?b.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?b.setTexture2DArray(v,0):b.setTexture2D(v,0),St.unbindTexture()},this.resetState=function(){T=0,A=0,D=null,St.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Vt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Vt._getUnpackColorSpace()}};var G0=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},W0=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var X0=class extends Re{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ue=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ft:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],a=[],o=new I,c=new se;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(fe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(fe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qi=class extends Ue{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*d+this.aX,l=f*d+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zr=class extends qi{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ea(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var S0=new I,ks=new Ea,Vs=new Ea,Hs=new Ea,Jr=class extends Ue{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(S0.subVectors(s[0],s[1]).add(s[0]),l=S0);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(S0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=S0),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ks.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,x,m),Vs.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,x,m),Hs.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ks.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),Vs.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),Hs.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(ks.calc(c),Vs.calc(c),Hs.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yo(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function _d(i,t){let e=1-i;return e*e*t}function xd(i,t){return 2*(1-i)*i*t}function vd(i,t){return i*i*t}function Vi(i,t,e,n){return _d(i,t)+xd(i,e)+vd(i,n)}function yd(i,t){let e=1-i;return e*e*e*t}function Md(i,t){let e=1-i;return 3*e*e*i*t}function Sd(i,t){return 3*(1-i)*i*i*t}function bd(i,t){return i*i*i*t}function Hi(i,t,e,n,s){return yd(i,t)+Md(i,e)+Sd(i,n)+bd(i,s)}var q0=class extends Ue{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hi(t,s.x,r.x,a.x,o.x),Hi(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$r=class extends Ue{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hi(t,s.x,r.x,a.x,o.x),Hi(t,s.y,r.y,a.y,o.y),Hi(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Y0=class extends Ue{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends Ue{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Z0=class extends Ue{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Vi(t,s.x,r.x,a.x),Vi(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends Ue{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Vi(t,s.x,r.x,a.x),Vi(t,s.y,r.y,a.y),Vi(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},J0=class extends Ue{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Yo(o,c.x,l.x,h.x,d.x),Yo(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Zo=Object.freeze({__proto__:null,ArcCurve:Zr,CatmullRomCurve3:Jr,CubicBezierCurve:q0,CubicBezierCurve3:$r,EllipseCurve:qi,LineCurve:Y0,LineCurve3:Kr,QuadraticBezierCurve:Z0,QuadraticBezierCurve3:Qr,SplineCurve:J0}),jr=class extends Ue{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zo[s.type]().fromJSON(s))}return this}},ta=class extends jr{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Y0(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Z0(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new q0(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new J0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new qi(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ea=class i extends He{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,d=new I,f=new ft,p=new I,g=new I,x=new I,m=0,u=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,u=t[E+1].y-t[E].y,p.x=u*1,p.y=-m,p.z=u*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[E+1].x-t[E].x,u=t[E+1].y-t[E].y,p.x=u*1,p.y=-m,p.z=u*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let E=0;E<=e;E++){let w=n+E*h*s,M=Math.sin(w),N=Math.cos(w);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*M,d.y=t[T].y,d.z=t[T].x*N,a.push(d.x,d.y,d.z),f.x=E/e,f.y=T/(t.length-1),o.push(f.x,f.y);let A=c[3*T+0]*M,D=c[3*T+1],S=c[3*T+0]*N;l.push(A,D,S)}}for(let E=0;E<e;E++)for(let w=0;w<t.length-1;w++){let M=w+E*t.length,N=M,T=M+t.length,A=M+t.length+1,D=M+1;r.push(N,T,D),r.push(A,D,T)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},$0=class i extends ea{constructor(t=1,e=1,n=4,s=8){let r=new ta;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var Ke=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,x=[],m=n/2,u=0;E(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(p,2));function E(){let M=new I,N=new I,T=0,A=(e-t)/n;for(let D=0;D<=r;D++){let S=[],y=D/r,R=y*(e-t)+t;for(let k=0;k<=s;k++){let O=k/s,V=O*c+o,J=Math.sin(V),W=Math.cos(V);N.x=R*J,N.y=-y*n+m,N.z=R*W,d.push(N.x,N.y,N.z),M.set(J,A,W).normalize(),f.push(M.x,M.y,M.z),p.push(O,1-y),S.push(g++)}x.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){let y=x[S][D],R=x[S+1][D],k=x[S+1][D+1],O=x[S][D+1];(t>0||S!==0)&&(h.push(y,R,O),T+=3),(e>0||S!==r-1)&&(h.push(R,k,O),T+=3)}l.addGroup(u,T,0),u+=T}function w(M){let N=g,T=new ft,A=new I,D=0,S=M===!0?t:e,y=M===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let R=g;for(let k=0;k<=s;k++){let V=k/s*c+o,J=Math.cos(V),W=Math.sin(V);A.x=S*W,A.y=m*y,A.z=S*J,d.push(A.x,A.y,A.z),f.push(0,y,0),T.x=J*.5+.5,T.y=W*.5*y+.5,p.push(T.x,T.y),g++}for(let k=0;k<s;k++){let O=N+k,V=R+k;M===!0?h.push(V,V+1,O):h.push(V+1,V,O),D+=3}l.addGroup(u,D,M===!0?1:2),u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yi=class i extends He{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=t,f=(e-t)/s,p=new I,g=new ft;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let u=r+m/n*a;p.x=d*Math.cos(u),p.y=d*Math.sin(u),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let u=0;u<n;u++){let E=u+m,w=E,M=E+n+1,N=E+n+2,T=E+1;o.push(w,M,T),o.push(M,N,T)}}this.setIndex(o),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var $n=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new I,f=new I,p=[],g=[],x=[],m=[];for(let u=0;u<=n;u++){let E=[],w=u/n,M=0;u===0&&a===0?M=.5/e:u===n&&c===Math.PI&&(M=-.5/e);for(let N=0;N<=e;N++){let T=N/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+w*o),d.y=t*Math.cos(a+w*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+w*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(T+M,1-w),E.push(l++)}h.push(E)}for(let u=0;u<n;u++)for(let E=0;E<e;E++){let w=h[u][E+1],M=h[u][E],N=h[u+1][E],T=h[u+1][E+1];(u!==0||a>0)&&p.push(w,M,T),(u!==n-1||c<Math.PI)&&p.push(M,N,T)}this.setIndex(p),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zi=class extends Zn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=h1,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function b0(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ed(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},na=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$a,endingEnd:$a}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ka:r=t,o=2*e-n;break;case Qa:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ka:a=t,c=2*n-e;break;case Qa:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,u=-f*m+2*f*x-f*g,E=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,w=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let N=0;N!==o;++N)r[N]=u*a[h+N]+E*a[l+N]+w*a[c+N]+M*a[d+N];return r}},ia=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},sa=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ge=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=b0(e,this.TimeBufferType),this.values=b0(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:b0(t.times,Array),values:b0(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new na(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case C0:e=this.InterpolantFactoryMethodDiscrete;break;case Cr:e=this.InterpolantFactoryMethodLinear;break;case us:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return C0;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return us}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Ed(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===us,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[f+g]||x!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ge.prototype.TimeBufferType=Float32Array;Ge.prototype.ValueBufferType=Float32Array;Ge.prototype.DefaultInterpolation=Cr;var Kn=class extends Ge{constructor(t,e,n){super(t,e,n)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=C0;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Ge{};ra.prototype.ValueTypeName="color";var aa=class extends Ge{};aa.prototype.ValueTypeName="number";var oa=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)In.slerpFlat(r,0,a,l-o,a,l,c);return r}},K0=class extends Ge{InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}};K0.prototype.ValueTypeName="quaternion";K0.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Ge{constructor(t,e,n){super(t,e,n)}};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=C0;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends Ge{};ca.prototype.ValueTypeName="vector";var la=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},wd=new la,ha=class{constructor(t){this.manager=t!==void 0?t:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var Q0=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},j0=class extends Q0{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gs=new se,Jo=new I,$o=new I,ua=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Jo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jo),$o.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($o),e.updateMatrixWorld(),Gs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gs),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gs)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var da=class extends ua{constructor(){super(new z0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends Q0{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new da}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wa="\\[\\]\\.:\\/",Td=new RegExp("["+wa+"]","g"),Ta="[^"+wa+"]",Ad="[^"+wa.replace("\\.","")+"]",Rd=/((?:WC+[\/:])*)/.source.replace("WC",Ta),Cd=/(WCOD+)?/.source.replace("WCOD",Ad),Id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ta),Pd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ta),Ld=new RegExp("^"+Rd+Cd+Id+Pd+"$"),Dd=["material","materials","bones","map"],fa=class{constructor(t,e,n){let s=n||te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Td,"")}static parseTrackName(t){let e=Ld.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};te.Composite=fa;te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};te.prototype.GetterByBindingType=[te.prototype._getValue_direct,te.prototype._getValue_array,te.prototype._getValue_arrayElement,te.prototype._getValue_toArray];te.prototype.SetterByBindingTypeAndVersioning=[[te.prototype._setValue_direct,te.prototype._setValue_direct_setNeedsUpdate,te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[te.prototype._setValue_array,te.prototype._setValue_array_setNeedsUpdate,te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[te.prototype._setValue_arrayElement,te.prototype._setValue_arrayElement_setNeedsUpdate,te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[te.prototype._setValue_fromArray,te.prototype._setValue_fromArray_setNeedsUpdate,te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zd=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pa);var y1={label:"Map of India",viewBox:"0 0 612 696",locations:[{name:"Andaman and Nicobar Islands",id:"an",path:"m 537.188,685.44148 -0.041,0.4695 0.768,0.30627 0.104,2.47542 1.258,1.84675 -0.71,-0.0232 0.661,0.93295 -0.574,0.18739 -0.437,0.94503 0.103,1.88201 -0.409,0.42617 -0.663,-0.49065 -0.502,1.30269 -0.461,-0.2156 0.224,-1.08911 -0.606,-0.31434 -0.121,-1.2503 -0.813,-0.73346 0.069,-0.77879 -1.076,-1.12336 -0.646,0.17933 -0.121,-1.96159 0.365,-0.27304 -0.4,-0.27001 0.64,-1.36616 0.994,0.0584 0.564,-0.57427 0.878,0.27505 0.092,-0.68006 0.86,-0.14307 z m -2.826,-4.29496 0.895,1.77017 -2.249,2.47845 -0.57,-1.39035 0.238,-1.31478 1.704,-0.4695 -0.018,-1.07399 z m -6.972,-12.28743 0.62,0.37378 0.054,0.95511 0.372,-0.12392 0.733,0.79995 -0.07,1.22108 -0.819,-0.73849 -1.384,0.38789 -0.288,-0.63372 0.323,-0.48259 -0.855,0.17027 0.198,-1.45785 1.116,-0.47151 z m 3.502,-0.0695 0.743,0.76973 -0.11,1.34098 -1.472,-1.19389 0.529,-0.85234 0.383,0.60853 -0.073,-0.67301 z m 0.656,-2.05731 0.291,1.85178 -0.652,-1.69864 0.361,-0.15314 z m -1.091,-2.2447 0.394,0.70928 -0.884,1.04981 0.947,1.26743 0.041,1.10422 -0.412,-0.27001 -0.465,0.31837 -0.158,0.77476 -0.325,-0.99943 0.426,0.0796 0.114,-0.58536 0.146,0.45237 0.247,-0.67099 -0.938,0.56621 0.092,-0.83824 -0.627,-0.64883 -0.116,-1.08809 1.518,-1.22109 z m -6.096,-0.7264 0.087,0.94704 -0.404,-0.51281 0.317,-0.43423 z m -2.282,-1.91123 0.359,0.19848 -0.356,1.48404 1.639,1.28758 -0.11,0.45942 -1.593,-0.57024 -0.756,-1.02865 0.157,-1.47599 0.66,-0.35464 z m -1.725,-2.48851 0.285,0.72439 -0.466,-0.2005 0.181,-0.52389 z m 11.976,-2.12381 0.554,2.22556 -0.33,0.0282 -0.08,0.96619 -0.144,-3.21996 z m -17.337,-14.22082 0.765,1.02563 0.632,-0.27504 -0.606,0.35464 0.105,1.13444 -0.86,0.46244 -1.209,-0.15818 -0.228,-1.89409 0.96,-0.0353 0.151,-0.86645 0.29,0.25187 z m -5.693,-35.18985 0.303,0.69114 0.034,-0.42113 0.553,0.46244 0.043,1.32486 0.571,0.30426 0.19,2.31624 -1.188,1.3984 0.616,0.72339 -1.181,1.43165 -1.64,-0.7798 -1.035,0.34255 0.738,-1.75809 -0.843,-1.12537 -0.088,-2.43411 0.448,0.45035 1.244,-2.15202 0.892,-0.62565 0.231,0.45942 0.112,-0.60853 z m 2.629,-13.08436 0.929,1.5727 -0.763,0.62868 0.924,0.42415 -0.055,0.36472 -1.862,0.51684 -0.434,-0.43927 0.123,-0.72237 0.751,-0.10478 -0.195,-1.47195 0.582,-0.76872 z m -0.926,-0.67402 -0.284,0.15415 0.186,-0.91783 0.098,0.76368 z m -7.918,-1.08407 1.085,0.17632 -0.019,1.31679 -1.158,-0.1481 0.092,-1.34501 z m 6.716,-0.23474 0.622,0.3093 -0.822,0.74252 0.2,-1.05182 z m 10.071,-5.13723 1.075,0.16624 -0.465,0.49972 -0.716,-0.34457 0.106,-0.32139 z m -1.074,-4.07532 0.271,-0.21158 0.564,0.52793 0.933,2.47844 -0.237,0.44733 -0.886,-1.45482 -0.543,0.0383 -1.023,-1.01455 0.826,-1.1556 0.095,0.34457 z m 0.412,-1.48405 0.074,1.27046 -0.647,-0.61256 -0.046,-0.72641 0.619,0.0685 z m 0.807,-1.15963 0.371,2.3918 -0.807,-0.65185 0.006,-0.67401 -1.081,-0.74958 0.615,-0.12695 0.421,0.57831 0.475,-0.76772 z m 0.855,-1.16466 0.553,1.47598 -0.427,1.26038 -0.784,-1.06593 0.658,-1.67043 z m -7.699,-0.52088 0.06,1.5052 0.968,-0.15717 -0.584,2.06436 1.288,0.63271 -0.452,0.56521 -0.476,-0.43625 -0.055,0.53498 0.673,0.36169 -1.042,0.80298 0.111,2.37769 0.468,-1.74801 0.792,-0.0836 0.084,0.74555 -0.687,4.25768 -0.257,-0.22467 -0.058,0.48561 -0.813,-0.3637 0.133,0.79189 -0.88,0.34759 0.156,0.61356 0.294,-0.32945 0.144,0.38285 0.739,-0.78081 -0.176,-0.57931 0.734,0.44632 -0.947,4.02394 -0.272,-0.63674 -1.076,-0.31937 0.008,-1.07601 -0.615,0.20452 -0.202,-1.21806 0.583,0.0897 0.174,-0.4433 -0.264,-0.31233 -0.496,0.35061 -0.418,-1.78427 -0.55,0.50173 -0.324,-3.01141 -0.489,0.20553 -0.198,-0.48058 1.023,-2.1097 0.51,1.2624 0.312,-0.20553 0.053,0.83421 0.144,-0.28009 0.264,-4.95991 1.616,-2.84819 z m 0.75,0.37277 0.37,-0.0131 -0.121,0.73346 -0.526,-0.0897 0.277,-0.6307 z m 3.455,-0.807 0.246,0.70021 -0.456,-0.22971 -0.099,0.44733 -0.164,-0.60853 0.473,-0.3093 z m 3.685,-0.13097 0.187,0.52994 0.404,-0.49267 -0.109,1.20698 -0.783,-0.54102 0.301,-0.70323 z m -2.854,-0.40401 -0.404,1.06996 -0.432,-1.22915 0.529,0.16423 0.161,-0.64379 0.146,0.63875 z m -3.45,-0.63271 1.278,0.37076 0.601,-0.27102 0.48,0.85134 -0.638,0.43221 0.453,1.08709 -0.71,-0.0554 0.088,0.85738 -0.591,-0.16523 -0.426,0.74152 0.215,0.5108 -1.001,0.93596 -0.534,-0.67401 0.644,-3.04566 -0.578,-0.18639 0.169,-0.60651 0.297,0.21459 0.359,-0.45639 -0.106,-0.54103 z m 22.254,-0.22568 0.744,0.70223 0.114,1.10321 -1.131,-0.17632 -0.248,-0.86644 0.521,-0.76268 z m -18.511,-2.01398 -0.482,1.18481 -0.272,-0.10982 0.235,-1.08406 0.519,0.009 z m -5.117,-8.89721 0.142,2.36661 -0.486,-1.68957 0.344,-0.67704 z m 3.934,-1.86588 0.482,0.0766 -0.353,0.58737 0.48,0.0252 0.547,1.64928 -0.418,0.71431 0.97,1.37624 -0.47,1.44375 0.217,3.1313 -0.76,0.34254 -0.021,0.31938 0.562,-0.0403 -0.893,0.51483 -0.017,0.81204 -1.764,-0.46949 1.351,2.31019 -1.306,0.3758 -1.274,-0.36774 -0.351,0.51584 -0.719,-0.0997 -0.439,-0.60551 0.168,-5.76087 -0.481,-0.23978 0.412,0.0141 1.029,-1.36013 -0.528,-0.48057 0.377,-0.63069 -0.465,-2.24672 0.291,0.36068 1.548,-1.94044 0.653,0.52189 0,0 0.628,-0.14911 0,0 0.544,-0.70021 z m -4.254,-1.63618 0.507,0.29217 0.034,1.9344 -0.425,1.01455 -0.541,0.11385 0.285,0.41105 -0.437,0.73447 -0.419,-1.68957 0.448,-2.16209 0.548,-0.64883 z m 6.511,-0.1078 -0.569,0.64379 0.07,0.69819 -0.646,-0.12996 0.163,-1.03974 0.261,0.42416 0.721,-0.59644 z m 0.475,-12.41236 0.326,1.0357 -0.216,1.94044 0.222,0.67603 0.337,-0.37076 0.198,0.32341 -0.326,0.51483 0.739,0.99642 -0.519,0.70726 -0.691,-0.90876 -0.617,-0.1743 -0.355,0.52692 -0.337,-0.67502 -0.412,0.35161 1.233,0.51483 0.063,0.93395 0.704,-0.11384 -0.007,0.49065 0.437,-0.28714 -0.721,2.016 0.056,2.10668 -0.648,1.12739 -0.797,-0.13904 0.185,0.47655 -0.837,-1.03369 -0.385,0.14709 -0.306,0.69517 0.771,1.08609 -0.548,0.53195 -0.113,-0.82715 -0.517,0.0494 -0.583,1.18884 0.388,0.95007 0,0 -0.628,0.14911 0,0 -1.021,-0.81909 -10e-4,-1.5314 0.505,-0.0242 0.143,-0.55815 -0.769,-0.1209 0.174,-1.53039 0.535,-0.14911 -0.256,-0.65689 0.785,-0.26396 -0.791,-0.29923 0.378,-1.79838 0.559,-0.44229 -0.669,-0.43121 0.413,-0.53196 -0.431,-0.16825 0.372,-1.40042 0.576,-0.23172 -0.5,-0.35867 0.518,0 0.343,-0.59241 -0.262,-0.89869 1.21,-0.65286 -0.25,-0.74756 0.989,-0.1743 0.506,0.35867 -0.023,-0.97626 0.467,0.67099 0.404,-0.67804 z m -0.285,-2.21549 0.251,1.06089 -1.069,-0.6055 0.818,-0.45539 z m 13.096,-26.52437 -0.617,1.4518 0.021,-0.82615 0.596,-0.62565 z"},{name:"Andhra Pradesh",id:"ap",path:"m 295.438,482.23741 -0.002,0.007 0,0 0.002,-0.007 z m 0.652,-0.0393 -0.389,2.49054 -0.753,-1.07903 -0.016,-0.80298 1.158,-0.60853 z m -0.652,0.0393 -0.122,-0.62767 -0.272,0.4433 -1.262,0.0977 -0.058,-0.73144 -0.901,0.58133 1.737,0.7667 0,0 -0.023,1.03873 0.454,0.14004 0.663,1.50017 -7.647,3.77106 -4.692,1.85681 -3.756,-1.06895 -3.105,0.36975 -2.669,1.33493 -2.599,5.73367 0.099,0.96921 -2.908,3.10007 -0.273,0.46546 0.384,0.87048 -0.948,0.83521 -3.03,0.41106 -0.866,-1.47094 0.261,-0.7788 0.373,0.006 -0.117,-0.58032 -2.482,-0.87249 -3.128,0.60651 -2.228,1.07097 -1.913,1.26945 -1.459,1.6402 -1.448,4.49646 -2.123,3.3872 -1.075,5.04353 1.396,7.50586 1.762,3.11215 -1.448,10.08303 2.407,6.52153 -0.174,3.87786 1.651,4.44205 -3.018,-5.51604 -0.564,-0.25692 -0.116,1.91022 -0.617,-0.62263 0.355,-0.61659 -0.401,-0.0776 -1.169,1.85077 2.315,2.12481 1.569,0.0363 1.581,1.4105 0,0 0.001,1.1425 -0.756,-0.42516 -0.956,-1.89007 -1.638,-0.0433 -1.73,-1.26642 -1.577,0.17228 -0.083,0.42113 0.891,0.17833 0.069,0.37378 -0.631,-0.0705 -0.22,0.60953 -0.702,0.17631 0.029,0.71936 -0.644,0.29217 0.441,0.65084 -0.587,0.82111 -1.556,0.70021 -1.065,-0.0191 -0.429,0.47957 -0.538,-0.44632 -0.687,0.65789 1.332,1.04982 -0.848,0.61457 -0.451,-0.57931 -0.714,0.31131 0.153,-0.57024 -0.476,0.0957 -0.1,-1.1294 -1.848,0.78685 -0.66,-0.46848 -0.271,-0.94604 -2.238,-0.27001 -1.136,0.44229 1.056,0.46748 -0.297,1.49009 0.529,-0.38084 0.197,0.28109 -0.5,0.17732 0.045,0.45338 -1.591,0.5249 0.142,0.71633 -0.976,0.70626 -0.849,-0.95309 -1.027,0.1219 -10e-4,0.68107 -0.615,0.41509 -0.758,1.66338 -1.751,-0.1471 -1.873,-1.34097 -1.365,0.1884 -0.438,0.70222 0.653,0.35464 -0.895,-0.0232 -0.123,-1.42964 -2.722,0.87753 -0.912,-0.23072 -0.182,1.11329 -0.893,-0.29117 -0.784,0.83925 0.691,1.28657 -0.439,-0.004 -0.916,3.18974 -0.762,0.57729 0.044,1.25333 -0.487,0.12694 -0.176,-0.51281 0,0 0,0 0,0 -0.114,0.0373 -0.358,-0.0363 -0.102,0.86242 -0.647,0.0222 0.041,0.96316 -1.911,0.1199 -1.63,-0.88257 -0.545,-0.83622 -1.561,0.22668 0.782,-0.72741 -0.137,-0.80398 0,0 0.428,-2.03716 1.298,0.005 0.886,-1.73995 0.689,0.70726 1.203,-0.11788 -0.275,-1.46087 0.738,0.11486 -0.133,-1.46792 1.11,-0.4564 -0.056,-0.62163 0.545,-0.33751 -0.402,-0.47957 1.263,-0.7939 -0.589,-0.66092 0.581,-0.36572 0.184,-1.24426 -0.457,-0.80499 -0.729,0.94402 -1.027,-1.12638 -0.749,0.20553 -0.241,-0.44632 -0.695,0.33147 -0.508,-0.35263 0.636,-0.26497 -0.884,-0.48964 0.746,-4.80576 -3.414,-0.19546 -0.93,0.66394 0.224,-1.28859 -0.7,-0.15616 -0.1,-0.54505 -1.57,0.28814 -0.469,-0.68308 0.12,-0.45741 0.865,0.0816 0.084,-0.55715 -0.512,-0.50173 0.697,-0.93798 -0.098,-1.37926 -1.516,-0.98936 -0.07,0.73144 -1.102,-0.18941 -0.406,0.89566 -0.444,0.005 -0.044,-1.30168 0.745,-0.28311 -0.243,-1.23519 -1.148,1.15157 -0.515,-0.73346 -1.438,-0.0796 -0.25,0.56722 0.447,1.03671 -1.082,0.53297 0.051,0.49669 -1.374,0.48259 -0.086,1.24527 -0.276,-0.6186 -0.666,0.19747 0.136,-0.54506 -0.442,0.0363 -0.809,0.44028 0.55,0.43624 -0.324,0.16926 -0.537,-0.3496 -0.828,0.58536 -0.762,-0.5914 -0.154,1.25534 -0.522,-0.45539 -0.092,0.58435 -0.695,0.0846 0.161,-2.61647 -1.021,-0.0473 0.332,-0.77477 -1.362,-0.22769 -0.826,0.4302 -0.274,-0.68006 -1.182,0.38385 -0.348,-1.1969 -0.467,0.72338 -0.138,-0.42617 -0.547,0.46042 -0.037,-1.24325 -0.441,0.37983 0.137,0.92488 -0.809,0.16422 0.803,0.61861 0.091,1.4246 -1.493,-0.134 -0.737,0.47554 -0.706,-0.70323 -0.313,0.83521 -0.395,-0.21157 -0.506,-1.54953 1.023,-1.70469 0.502,-0.0876 -0.114,-0.60853 -2.193,-2.09761 0.919,-0.91883 -1.005,-1.33897 -0.907,-0.0826 0.162,-0.6045 0.954,-0.14911 0.098,-0.50576 1.637,0.35766 -0.241,1.613 0.322,0.96921 2.039,0.23979 0.549,1.09212 3.478,-0.71733 0.843,0.91682 -0.114,1.85278 0.881,-0.0242 0.03,0.38487 0.744,-0.63372 -0.413,-0.58032 0.48,-0.70524 -1.151,-0.008 0.162,-0.82514 -1.197,-0.33651 1.45,-1.73994 -0.12,-0.32643 -0.946,0.48662 0.067,-0.61155 0.606,-0.11284 0.272,-0.77175 2.317,0.30931 -0.087,-2.61144 -0.87,-0.009 -0.259,-0.81305 -1.187,-0.32744 -0.223,0.64278 0.852,1.8004 -0.668,0.43524 -0.594,-0.82615 0.081,-0.84932 -1.667,-0.14709 0.033,-1.19086 -1.03,0.43423 -1.67,-0.5773 -0.842,1.08709 -0.143,1.60595 -0.623,0.0846 -0.538,-0.65286 -2.34,-0.0121 -0.271,-0.69316 0.528,-0.47251 -1.486,-1.13344 0.084,-0.94805 0.627,-0.50375 0.596,0.30326 0.046,-0.98634 0.62,-0.71835 -2.16,0.21258 -0.893,-1.1828 -0.583,-0.10075 -0.828,-1.60897 0.793,-2.87338 -0.371,-0.96821 1.432,-0.53598 0.329,-3.46982 -0.765,0.2821 -1.342,-0.40905 0.435,-1.01455 -0.216,-1.18784 0.475,-0.42113 1.67,1.34803 2.2,0.39796 0.395,-0.4171 0.967,0.008 -0.123,0.51584 0.792,0.11787 1.574,-2.61647 -0.459,-0.48158 0.536,-0.13601 0.01,-0.97425 -0.78,-0.59543 0.906,-0.82212 -0.34,-0.57729 -0.68,-0.0907 -0.12,-0.81406 -1.007,0.11788 -0.715,-2.46333 -1.193,-1.21202 0.032,-0.3355 1.145,0.13803 0.056,-2.91166 1.092,-0.41409 0.728,0.6045 0.184,-0.73849 -1.711,-1.64222 0.433,-1.93137 -0.871,-0.18841 0.915,-1.47195 1.622,-0.9007 2.208,-0.37378 5.454,0.80499 0,0 2.029,0.19847 1.101,0.76772 1.197,-0.21964 1.739,0.46345 1.853,-0.66696 2.39,0.79995 0.72,-0.93395 0.573,1.25333 0.961,0.37882 0.34,-0.47453 0.813,-0.001 0.321,-1.12135 1.213,-0.62364 0.391,-2.22858 1.247,0.0474 1.873,-1.13041 3.212,0.53599 1.212,-0.92791 2.023,1.57573 1.285,0.0655 1.287,-1.39136 0.028,-1.51326 0.525,0.0796 0.204,0.93697 0.792,0.1078 -0.105,-1.67345 0.42,-0.44532 2.207,-0.94704 3.049,0.62464 0.881,-0.49065 0.138,-5.86766 0.854,-1.16467 3.359,-0.45941 1.478,-1.04982 3.158,-0.69013 2.655,-1.478 0.74,0.85537 1.08,-0.16926 0.842,1.32183 1.174,-0.0927 1.879,-2.25578 0.456,-1.49815 -0.766,-0.85134 -0.867,-0.23575 0.375,-0.96417 0.76,-1.27247 1.842,-0.43927 1.01,-1.30673 0.4,0.69719 1.275,0.0554 0.82,1.19893 0.374,1.86084 0.825,0.35162 0.3,0.96014 0.56,-0.84629 1.107,0.7536 0.08,0.55413 2.228,0.59442 0.864,-0.54506 -1.037,-0.81103 0.218,-0.96921 0.456,-0.1068 -0.054,-1.15257 -1.944,-0.47554 -0.073,0.67401 -2.712,-1.16567 0.638,-0.95108 -0.455,-0.93193 0.588,-0.46043 0.533,1.1556 0.538,0.17127 0.753,-0.72942 0.291,-1.2634 1.341,-0.66092 2.02,1.10321 -0.357,0.71532 1.803,-0.20754 2.234,0.85335 0.552,-0.55211 0.24,-2.09358 0.9,0.008 -0.167,-1.21303 1.798,0.47353 1.157,-0.74857 2.434,-0.41106 0.393,-1.96865 1.792,0.0494 1.204,-1.55053 0.986,0.73446 0.917,-0.0977 1.628,-1.91526 0.167,-1.99081 0.466,-0.66696 -0.435,-0.44229 1.428,-2.15605 0.114,-0.84126 4.307,-2.33034 0.218,-0.45337 -0.722,-0.8997 0,0 0.895,-0.94201 3.155,-1.23418 1.526,-1.44979 2.84,0.31535 0.357,0.72842 1.346,0.68006 0.535,-0.1471 -0.006,-1.36415 0.648,-0.30225 0.16,0.53297 0.508,-0.0584 0.075,-2.24874 0.507,0.38184 0.159,-0.32139 -1.236,-1.23519 0.559,-0.4433 0.085,-1.11328 0.732,-0.1743 0.443,-0.71431 -1.227,-0.23576 1.047,-1.14754 -0.485,-0.90171 2.36,-2.80588 0.526,0.77678 0.502,-0.0484 0.147,1.53845 0.494,-0.0736 -0.389,1.06291 1.368,0.46043 0.226,0.49065 -0.729,0.87552 0.09,0.81103 0.966,0.91279 0.668,-1.2775 2.266,-0.98332 0.549,-1.40949 -0.357,-0.54707 0.48,-0.43524 0.958,0.65387 0.831,-0.0655 0.151,1.01354 0.854,0.34255 1.769,-0.73144 0.759,0.20251 0.102,-1.18784 -0.436,0.22366 -0.462,-0.56319 1.548,-2.06738 -1.19,-0.22065 -0.117,-0.44229 0.567,-0.41005 -0.962,-0.0433 0.074,-1.11933 0.825,-0.33449 1.716,-2.61848 1.439,0.66897 0.07,0.58335 0.3,-1.10523 0.978,0.19445 0.281,-0.72238 1.606,-0.23172 0.055,-0.70626 0.783,0.0282 0.314,-0.63472 -1.354,-1.49613 0.703,0.0796 -0.722,-0.74857 -0.351,0.88962 -0.496,-1.613 0.859,-0.44733 1.309,0.30426 0.977,1.12034 -0.146,-1.19691 0.546,-0.0151 0.07,-0.46345 -0.389,-1.075 0.29,-0.17933 0.427,0.54707 0.246,-0.25893 0.173,0.8866 -0.421,-0.0443 0.039,0.34859 0.752,0.12594 0.315,-1.5183 0.677,0.53297 0.537,-0.85134 -0.212,-0.7133 0.607,-0.7385 1.544,3.04264 0.548,0.10277 -0.365,0.5914 0.838,1.48605 0.717,0.23072 -0.848,-1.56666 0.994,-0.66394 1.74,4.20932 1.457,0.4836 1.827,-0.12392 1.146,1.27348 0.862,-0.0786 0.594,-0.60853 3.787,-0.35967 0.079,-1.65532 0.552,0.34759 0.191,-0.35766 -0.421,-0.35464 0.758,0.1219 -0.468,-0.41105 0.681,0.22467 0.661,-0.61055 -0.289,-0.54001 0.524,-0.63977 -0.534,-1.04074 1.184,0.72439 0.372,-0.88055 1.605,-0.97828 0.451,1.15459 0.524,-0.9279 0.875,0.0564 -0.007,-0.63775 -0.72,0.10075 -0.586,-1.05082 1.452,0.0443 0.08,-0.77376 0.776,0.12392 -0.173,0.70122 0.527,0.52491 0,0 0.878,0.54405 -3.728,4.32417 -0.604,1.85279 -1.844,1.75808 -2.297,3.46075 -4.825,4.53576 -0.023,0.93294 -8.484,4.31511 -3.07,2.10768 -0.901,1.5183 -2.5,2.32631 0,0.73447 -1.373,1.87595 -2.744,2.95298 -12.682,6.47518 -5.007,3.89498 -1.482,1.88201 -0.541,2.01499 -0.477,0.23072 0.151,0.96115 1.163,1.01657 0.89,-0.24886 -0.238,2.48751 -0.903,0.51383 z"},{name:"Arunachal Pradesh",id:"ar",path:"m 585.539,192.70394 0.586,0.92992 -0.057,0.84731 1.267,1.78327 1.034,-0.0161 1.469,-1.19893 0.621,0.70122 -0.973,2.05429 -1.803,0.26094 -1.561,1.57472 -1.49,0.40803 0.751,0.58737 0.722,1.56062 -0.829,1.21403 0.445,0.75663 1.713,-0.88458 2.06,-2.14496 1.865,-0.12795 1.871,-1.00045 -1,2.04522 0.212,0.68812 0.654,-0.135 0.39,2.08249 1.644,2.52781 -0.628,1.36315 -2.37,0.79894 0.447,1.1959 -1.382,1.22008 -0.568,-0.17128 0.119,0.72339 -1.089,0.0826 -0.606,0.63472 0.991,1.12135 -2.287,1.75808 1.174,0.64984 1.07,-0.19445 0.596,1.18683 0.491,-0.15415 0.742,-1.62811 1.087,0.0222 1.452,-1.06794 1.779,-0.0645 1.81,1.05082 0.488,1.13746 1.63,0.13601 0.971,-0.41912 0.571,0.97526 1.478,0.68611 2.011,-1.27449 1.703,1.68353 2.264,0.54304 2.48,1.80443 -0.774,0.0957 -0.687,0.79693 0.172,1.03369 -0.653,1.00951 1.376,0.16322 0.074,0.74051 0.798,0.35665 -0.776,0.90171 0.229,2.13187 -1.421,0.16321 -0.261,-0.96014 -1.092,0.4846 -3.224,2.75551 -0.127,1.03067 -1.421,0.0191 -1.053,1.83062 -0.752,0.10478 -0.936,1.10422 0.839,2.14798 -0.541,1.59386 5.44,7.69325 -0.53,0.80096 -0.792,-0.43423 -0.775,0.28512 -1.819,-1.3571 -2.282,-0.63271 -0.257,-0.6055 0.558,-0.4161 -0.103,-0.73346 -0.489,-0.1078 -1.243,-1.9344 -1.88,-0.62061 -0.282,0.35867 -1.812,-0.0907 -1.888,1.78025 -1.08,-0.43625 -4.949,0.65185 -4.142,2.0956 -2.098,3.37108 -1.236,0.7657 -1.45,0.001 -1.615,3.12928 -1.202,-0.53397 -1.294,2.09257 -1.649,-0.23475 -2.175,3.08194 -2.644,1.03369 -1.359,-0.7113 0,0 -0.449,-1.15156 0.601,-1.2221 -0.623,-0.25892 -0.136,-1.23016 -0.505,-0.33247 1.033,-0.61155 -0.803,-3.58065 0,0 1.104,0.29923 2.101,-1.75506 2.285,-0.72842 0.041,-1.83365 1.182,-1.30269 1.547,0.92287 4.526,-1.46792 1.134,-0.0584 0.701,0.73547 0.261,-0.68006 2.344,-1.79536 -0.85,-1.59789 -0.204,0.269 -0.38,-0.49468 -0.692,0.0443 -0.498,0.87753 -0.092,-0.89868 -0.445,0.63673 -0.377,-0.31131 0.842,-1.79435 -0.173,-1.11329 -0.868,-0.31635 -0.328,-0.86141 -0.776,-0.4836 0.3,-0.60551 -0.482,-0.55311 0.377,-0.37278 -0.801,-1.01958 0.62,-0.25893 -0.153,-0.38386 0.893,-1.21 2.18,-1.85077 1.05,-1.92936 -3.173,-0.21057 -4.587,0.46547 -1.901,1.80443 -2.755,0.94402 -1.42,-0.69114 -5.971,2.28601 -3.568,0.83622 -0.449,0.85234 -0.922,0.12896 -0.825,0.74756 -1.393,-0.0151 -0.144,0.4161 -4.663,2.17518 -0.602,-1.07399 -1.329,0.62364 -1.455,-0.65185 -0.46,0.25893 -0.498,-1.12638 -0.86,0.7123 0.949,1.26441 0.054,0.82413 -2.132,1.05283 -2.016,2.70614 -2.185,1.62509 -3.313,3.71767 0.569,0.42012 0.2,1.04478 -1.31,0.29922 -2.023,2.14799 -3.903,0.7657 -2.96,-0.58133 -6.879,1.09213 -2.126,-1.1153 -0.023,-0.48058 -0.926,-0.54203 -4.469,-0.72641 -0.416,0.4705 0.133,0.73145 -1.26,0.60248 -2.63,-0.0333 -1.253,0.87149 -0.977,-0.21863 -1.605,0.7788 -3.528,0.2025 0,0 -0.095,-2.67994 -1.456,-1.34501 -0.218,-2.2981 0.97,-1.44576 -0.63,-1.01555 1.299,-0.0584 0.397,-0.43524 -1.294,-0.93596 -0.091,-1.72181 -0.748,-1.88201 -1.661,0.45237 -1.599,-0.50778 -2.993,0.27706 -0.627,-0.7657 -0.893,0.42617 -1.688,-2.1369 0.196,-0.78786 -0.385,-0.59442 1.382,-1.71879 0.332,-1.40345 -0.24,-0.84529 -0.614,-0.47453 -0.698,0.13098 -0.451,-0.9541 2.47,-0.0645 0.997,1.06694 2.4,0.0695 0.761,1.74095 1.218,0.51785 1.363,-1.30168 1.498,0.25792 3.244,-2.36863 1.123,0.0252 1.088,1.89006 1.336,-0.39796 0.566,-0.64177 1.006,0.44632 0.972,-0.90675 1.243,0.48561 0.928,-1.34098 1.343,-0.53598 1.471,-2.12078 -1.602,-1.74398 0.503,-1.49815 2.358,-1.81954 0.561,0.71935 1.441,-0.77577 1.45,-1.36213 0.75,0.73849 0.699,-0.76973 -0.212,-0.9551 4.089,-0.72742 0.263,-1.59688 -1.023,-0.93697 1.953,-1.54752 0.614,-1.46691 -0.113,-0.79593 0.582,-0.20955 0.193,-0.76167 2.276,-0.85738 0.598,0.53599 0.354,-0.7254 0.895,0.60047 1.805,0.0272 2.334,-0.75462 0.913,0.4967 1.441,-0.93093 1.719,0.85234 1.576,-2.48247 -0.338,-0.54505 0.202,-1.03067 3.354,-2.71823 1.247,-3.10309 1.528,-1.53845 1.448,-0.10679 0.322,-0.90373 1.233,-0.88055 2.652,-0.0504 1.472,-2.87943 1.735,1.06593 1.388,1.52031 0.432,1.83869 1.545,-0.47252 3.161,1.2896 -0.529,-1.01858 2.111,0.70222 0.489,0.66092 2.7,0.15415 0.33,1.25332 3.007,0.56521 0.925,-0.0685 0.6,-0.8201 0.279,-1.66137 1.057,0.28009 -0.191,-2.05127 1.007,-0.0957 0.271,-1.05485 0.823,0.28915 2.922,-2.56408 0.394,0.4826 1.766,-1.32688 1.597,0.21158 2.584,-1.94347 z"},{name:"Assam",id:"as",path:"m 453.917,283.49453 0.206,1.29161 -0.521,0.29318 0,0 0.315,-1.58479 z m 46.843,-31.55783 3.527,-0.20351 1.605,-0.7788 0.977,0.21863 1.253,-0.87149 2.63,0.0343 1.261,-0.60248 -0.133,-0.73145 0.415,-0.4705 4.47,0.72641 0.926,0.54203 0.023,0.48058 2.126,1.1153 6.879,-1.09213 2.96,0.58133 3.902,-0.7657 2.023,-2.14799 1.31,-0.29922 -0.199,-1.04478 -0.569,-0.42012 3.313,-3.71767 2.186,-1.62408 2.016,-2.70614 2.132,-1.05384 -0.054,-0.82413 -0.949,-1.26441 0.86,-0.7123 0.498,1.12638 0.46,-0.25893 1.455,0.65185 1.329,-0.62364 0.602,1.07399 4.663,-2.17518 0.145,-0.41711 1.393,0.0161 0.825,-0.74756 0.922,-0.12896 0.449,-0.85133 3.567,-0.83723 5.972,-2.28601 1.42,0.69114 2.755,-0.94402 1.9,-1.80443 4.588,-0.46547 3.173,0.21057 -1.05,1.92936 -2.181,1.85077 -0.893,1.21101 0.152,0.38285 -0.619,0.25893 0.801,1.01958 -0.377,0.37278 0.481,0.55311 -0.3,0.60652 0.776,0.48259 0.328,0.86141 0.867,0.31635 0.174,1.11329 -0.843,1.79334 0.377,0.31132 0.445,-0.63674 0.092,0.89869 0.498,-0.87753 0.692,-0.0443 0.38,0.49468 0.204,-0.269 0.85,1.59789 -2.344,1.79536 -0.261,0.68106 -0.701,-0.73547 -1.134,0.0584 -4.526,1.46893 -1.547,-0.92287 -1.182,1.30269 -0.041,1.83365 -2.285,0.72842 -2.102,1.75506 -1.104,-0.29923 0,0 -1.789,1.79032 -1.856,0.97727 -0.747,0.16826 -1.204,-0.79693 -0.878,0.46244 -1.759,2.97211 -2.42,1.72585 -1.22,0.32844 -0.506,-0.48461 -0.617,1.13344 -0.62,-0.46647 -1.614,0.96518 -0.114,0.807 -1.143,0.49569 -0.177,1.92432 -1.012,0.55513 -0.725,1.07097 -0.474,-0.41811 -0.086,-1.95454 -0.273,0.12392 -1.888,2.30515 -0.23,2.72327 -1.413,0.4171 -2.16,3.58165 -0.287,2.35049 -0.759,1.52434 0.514,2.04522 -1.33,0.74656 -0.694,0.97324 -0.846,-0.3899 -0.974,1.12537 -0.334,-0.74454 0.388,-1.478 -0.53,-1.31377 -0.443,0.69215 -1.344,0.62868 0.373,1.41755 -2.768,2.04622 -1.536,2.42706 -1.515,0.58334 -2.005,1.96865 1.343,1.9213 1.381,0.68409 0.342,1.27247 -0.551,0.82816 0.463,0.81003 0,0 -1.785,1.46994 -1.108,3.47788 -0.652,1.10824 -0.763,-0.0393 -0.405,0.71431 0.284,1.56062 -0.47,0.28915 0.278,0.46244 -0.506,0.96014 -0.668,0.48159 0.004,1.04477 -0.93,0.4967 -0.634,-0.69417 -0.27,0.23273 -0.054,1.56767 -0.656,0.72842 0.604,0.80801 -0.613,1.8266 0.661,0.29217 -0.961,0.2015 0.242,0.31635 -0.772,1.478 0.071,1.97772 -0.81,0.18235 0,0 -1.356,0.17833 -0.506,-0.39998 -0.133,0.42517 -0.886,-0.11586 -0.71,0.50072 -1.334,-3.29653 -1.561,3.82547 -1.391,0.50979 -0.266,1.82559 -1.275,0.17127 -0.4,1.57472 -0.956,0.3496 -0.104,0.47957 -0.927,-0.25389 -0.298,-2.31624 -2.632,0.0312 0,0 -1.754,0.0564 1.249,-2.99328 -0.867,-1.86689 -0.002,-1.0075 0,0 0.417,-3.52825 0.991,-1.83365 -1.209,-3.75796 1.212,-0.48259 1.948,1.62006 0.855,-0.0504 0.353,-0.58133 0.893,0.0746 0.271,-0.70122 -0.323,-1.1556 -0.432,0.27505 -0.348,-0.25389 0.453,-0.0846 -0.275,-0.44128 -0.672,0.0826 -0.054,-1.3712 0,0 0.782,-0.12292 0.44,-1.64222 1.228,0.19546 -0.383,-0.93597 2.03,0.51685 0.947,-1.37523 2.879,-0.9803 -0.832,-0.69517 0.576,-0.83119 -0.163,-1.09817 -0.499,-0.0635 -0.492,-1.06795 -0.396,0.14609 -0.929,-0.97828 -0.286,0.15717 -0.122,-0.58032 -0.945,0.43625 -0.229,-1.28053 -0.643,0.0977 1.617,-1.6261 0.184,-1.27348 -1.065,0.80902 -0.629,-0.0705 -0.312,-1.19893 -1.171,-0.25389 -0.759,-1.3853 -0.697,-0.19848 0.021,-0.94201 -1.007,-0.51483 -1.078,0.65991 -2.189,0.20956 -1.429,1.03168 -0.159,-3.28041 0.56,-1.33897 0.955,-0.85939 -1.294,-0.11083 -0.153,-0.76973 2.951,-3.13533 -1.176,0.38688 -1.316,-0.39594 -0.945,0.78484 -1.681,0.30527 -1.293,-0.19143 -1.443,0.96922 -1.088,-1.22915 0.118,-1.06392 -1.183,-0.49065 -1.843,1.39035 -0.231,2.45426 -1.065,1.13545 -1.218,-0.80499 0.562,-0.58133 -0.122,-1.34299 -1.179,-0.24986 -1.553,2.62252 0.622,-0.0685 -1.185,1.2231 0.691,0.0876 0.459,-0.51785 -0.09,0.3909 -1.696,0.74253 -0.534,-0.31938 -1.786,0.37076 -1.213,2.14093 -1.083,0.54707 -0.668,-0.14306 -0.253,-1.0891 0.347,-1.92735 -2.788,0.90071 -0.28,-0.19848 0.6,-0.55312 -0.616,0.0887 -1.012,0.61861 0.596,-1.53341 -1.293,0.0201 -0.518,-1.40849 -0.562,0.10277 0.067,0.69618 -0.756,-0.89667 -0.968,0.31635 -0.563,-0.32542 -0.666,1.02362 -0.785,-0.1612 0.144,-0.98231 -1.284,0.15213 -1.282,1.21101 -0.383,-0.31232 0.471,-0.58737 -0.975,-0.52189 -1.463,1.48203 0.458,-1.44173 -1.196,-1.33493 -1.019,0.61155 -0.673,-0.58636 -0.66,0.0897 -0.851,0.83925 -2.969,0.69819 -1.337,-0.39191 -2.385,1.92633 0.36,0.30628 -0.285,0.43625 -1.334,0.52087 0.223,1.16568 -0.455,0.69618 -0.855,0.22265 2.61,3.09101 -3.081,1.34803 0,0 0.316,-1.99082 -1.059,-2.03917 0.187,-1.1828 -0.608,-1.13444 1.588,-2.87439 -0.814,-0.14508 -0.209,-0.40804 0.71,-0.28411 -0.75,-0.80096 0.004,0.68711 -0.352,-0.0907 -0.396,-1.27147 -0.547,0.0574 0.534,-0.4836 -0.124,-0.66595 -0.805,-0.53498 0.242,-0.4302 -0.414,-0.6579 -0.673,-0.24381 0,0 0.322,-0.20956 -0.823,-0.32946 0.778,-0.54304 -0.728,-0.11586 0.659,-0.49065 -0.501,-0.74051 0.427,0.269 0.257,-0.2962 -0.411,-0.81003 0.854,0.38285 -0.17,-0.7526 0.635,-0.22064 0.024,-0.5239 1.576,-0.73044 -0.219,-0.42818 -0.409,0.14709 0.907,-1.48505 -0.376,-0.65386 0.195,-2.11273 0.325,-0.1491 -0.429,-0.91884 0.404,-0.61256 -0.406,-1.27448 0,0 0.113,-0.77981 1.997,0.32442 3.941,-0.74555 0.893,-0.36874 -0.098,-0.91985 0.645,-1.03369 1.814,0.12896 1.121,-1.12638 1.144,-0.13601 3.145,2.37164 3.189,0.78585 7.153,-0.27908 0.893,-0.94704 3.469,0.34758 1.549,0.59543 1.508,-1.31377 1.768,1.076 2.742,-0.74151 1.329,0.38083 2.4,-1.10422 1.169,-1.45784 0.826,-0.0494 1.849,1.36113 1.255,0.25187 0.909,-0.31635 0.403,-0.77477 z"},{name:"Bihar",id:"br",path:"m 416.975,260.26064 0.017,0.0796 0,0 -0.017,-0.0796 z m -83.434,-22.94171 0.695,-0.0735 -0.041,0.73144 1.192,0.38487 0.057,0.63976 0.955,-0.22568 0.83,1.60091 6.826,1.08608 1.487,2.91268 -0.348,2.81293 -0.661,1.13545 2.388,1.05082 0.332,-0.35061 0.438,0.51785 0.757,-0.55916 1.293,1.17071 1.482,0.21964 0.336,0.47654 -0.225,0.56521 1.939,0.68913 -0.796,0.73547 3.627,-0.26296 -0.389,1.28557 0.694,1.2503 2.597,0.40602 1.534,-1.16869 0.964,0.21661 3.789,-2.11574 2.095,1.79334 -0.044,3.3187 1.783,1.21504 0.701,-0.16423 -0.025,0.96418 2.057,-1.05082 0.256,-0.88761 1.427,-0.36068 2.304,0.88559 -0.049,0.52692 1.174,-0.19243 0.525,0.6176 0.731,-0.67301 1.564,-0.0584 4.5,1.90417 0.598,0.96619 3.364,1.75405 0.716,-0.85335 1.425,0.46244 1.27,-0.53901 -0.049,-0.56419 0.799,-0.0826 0.06,-0.63774 1.729,-0.35867 0.619,-1.29363 0.564,0.0353 0.411,3.17563 1.489,1.08205 1.961,-0.16522 0.202,0.87249 0.975,0.0584 0.597,0.55211 0.584,-1.41049 2.046,-0.75664 2.918,1.39237 0.961,-0.2952 0.542,-0.9813 1.171,0.64681 0.685,-0.1078 0.488,-1.33091 1.234,0.76671 0.826,-1.17676 0.81,1.60394 1.357,0.60248 0.13,0.64379 0.674,0.002 0.097,-0.63473 1.261,-1.07097 0.183,-2.30011 0,0 0.822,0.57729 0.479,-0.6186 1.318,-0.34255 0.045,0.46043 -1.138,0.97929 0.309,0.43523 0.68,-0.0997 0.058,0.68208 0.814,0.59442 -0.784,0.65084 0.15,0.43524 0.627,-0.13601 0.509,0.63775 -1.625,1.69058 -1.461,0.67502 -1.563,1.80241 -0.678,-0.0463 -0.51,0.8604 -1.026,-0.25994 0.085,1.65028 -0.633,-0.0725 -0.142,0.3617 -0.381,-0.51483 -1.482,1.08608 -0.255,2.54393 -0.548,0.54405 0.399,0.94805 1.843,0.45942 -0.576,0.54002 0.568,0.32139 -0.252,1.04981 0.71,-0.0363 0.599,1.08709 1.834,0.79391 -0.272,1.25131 0.392,0.0927 -0.696,1.06794 0.308,1.16769 0.776,0.76268 -0.051,0.54405 -0.896,-0.13098 -0.42,-0.56319 -0.068,0.37983 -0.368,-0.19949 -0.013,-0.51583 -1.256,-0.26498 -0.566,0.74152 -0.414,-0.27202 -0.33,1.17575 -0.62,0.0191 -0.526,0.70625 -0.572,-0.2428 -0.466,0.91984 0.139,0.62868 0.484,0.13299 -0.102,0.92387 1.518,1.26844 -0.705,1.0075 0.29,0.81305 -1.027,-0.49267 0,0 -0.09,-0.59543 -1.581,-0.23676 -0.495,-1.24627 -1.616,-0.0292 -0.562,-0.85839 -0.684,0.40502 -0.161,1.14451 -1.219,-0.31434 0.297,0.75865 -0.482,0.50073 -0.011,1.07096 -1.682,-0.76166 -0.459,0.52087 -0.972,-0.41811 -0.678,3.10108 -0.849,-0.38386 -0.82,0.3768 -1.352,1.51125 0.237,3.20787 -0.149,0.62868 -0.765,0.0665 -0.752,0.76973 0.379,0.48058 -0.967,4.49545 -2.52,-0.83219 -0.67,1.29866 0.273,1.10422 -0.728,-0.65991 -0.456,0.38889 -0.368,-0.41005 -0.769,0.0846 0.115,-0.69014 -0.601,-0.58334 -0.55,0.0413 -0.403,0.97324 -1.323,0.35061 -1.37,-1.02563 -1.177,1.61602 -0.858,0.39897 -0.358,2.1369 -0.477,0.0715 -0.285,1.22612 -0.767,-0.24281 -1.357,-1.48606 -1.499,-0.42214 0.697,-1.07097 -0.176,-1.14754 0.394,-0.59543 -1.229,0.18941 -0.979,-0.82816 -0.469,0.61357 -1.291,-0.42416 -0.186,-2.34545 -0.793,-0.94906 -0.994,0.11485 0.241,-0.88357 -2.099,1.09615 -1.519,-1.57472 -2.104,0.0312 -0.848,-0.54808 -0.84,2.52277 -0.986,0.60853 0.317,2.42605 -1.845,-0.48662 -0.173,0.87249 -0.659,-10e-4 -0.388,0.93898 -0.666,-0.6045 -4.27,0.55413 -0.012,0.67905 -2.748,0.79189 0.392,0.76973 -1.674,1.15761 -0.502,-0.17429 0.224,-1.22411 -0.479,0.57024 -1.316,0.0665 -0.458,0.83521 -1.476,0.0887 -0.374,-2.08955 -0.958,0.23677 -0.037,-1.35912 -0.781,-0.41408 -2.437,1.68554 -0.433,1.44274 -1.796,-0.4292 -0.141,0.65387 -0.925,0.17732 0.083,0.8473 -0.669,1.20598 -0.817,-1.18784 -0.776,0.16724 0.106,-0.63976 -0.844,-0.70323 -0.97,-0.14105 -0.436,-0.63674 0.321,-0.17832 -0.779,-0.45237 0.021,-0.69014 0.674,-0.50677 -0.699,-1.45784 -0.497,0.0403 0.228,0.28411 -0.48,0.48763 -0.464,-0.51685 -0.366,0.41509 -0.611,-0.46546 -0.323,0.18941 0.134,0.84629 -0.695,-0.68912 -0.126,0.81808 -0.633,0.54002 -1.319,-3.01745 -1.142,-0.59442 -1.334,2.07846 -1.266,0.34658 -3.168,0.64379 -4.574,-0.50878 0,0 0.904,-2.28702 -0.918,-0.58838 0.339,-0.68107 -0.69,-0.56722 -0.019,-0.7395 -0.56,0.10478 -1.389,-1.17575 0.075,-1.12941 -0.762,-0.86745 -0.212,-3.23507 -0.538,-0.15818 0.82,-2.47542 -0.461,-1.32486 0.299,-0.40703 0.809,-0.18739 0.44,-0.9803 1.068,-0.0625 1.657,-1.52334 0.517,0.22064 1.219,-0.49568 0.583,-0.89265 0.812,-0.0776 -0.288,-0.16523 0.405,-0.41106 0.197,0.23072 0.596,-0.56723 0.616,0.52693 0.784,-0.53599 -0.104,-0.47957 0.921,-0.12292 -0.589,-0.67401 0.856,-0.18135 1.38,-1.97066 3.338,-1.83869 -0.144,-1.35105 0.519,-0.5773 1.126,-0.24683 0.965,0.64177 0.18,0.78585 1.731,0.18941 -0.042,-0.36371 0.732,0.1209 0.267,-1.69058 1.019,-0.0957 0.458,1.14552 0.982,-0.3496 0.829,0.85235 0.758,-0.15113 0.236,-0.9813 -0.094,0.78383 0.438,0.20452 0.069,-1.21907 1.569,0.1884 -0.629,-0.7526 0.412,-0.77879 -1.334,-1.01153 -0.618,0.0746 0.035,-1.01153 -2.205,-0.34255 -0.314,-0.90775 -1.191,-0.65286 -1.152,0.28814 -1.979,-1.2503 -0.745,0.21157 0.021,-0.7929 -1.595,-1.65934 -0.879,-0.0736 -0.647,-1.0619 -0.139,-2.23362 1.42,0.45538 0.704,-0.95208 0.97,0.37479 0.469,-1.66439 -0.217,-1.33291 -2.079,-0.24583 -1.278,-1.49916 -0.607,0.32441 -1.667,-0.36672 -0.002,-1.58983 1.263,0.22265 0.243,-0.54707 1.541,-0.27102 0.728,-1.31679 -0.016,-1.01455 3.986,1.02059 2.977,-0.65185 -0.255,-1.03369 -1.603,-0.30628 -0.578,-1.62006 -1.061,0.5632 -0.28,-0.2408 -0.196,-0.41307 0.579,-1.21303 -0.234,-1.2634 -0.667,-0.2015 -0.844,0.85738 -0.78,-0.4977 0.192,-0.75059 -0.842,-0.31131 -0.222,0.55714 -0.796,-0.34255 -0.091,-0.94402 -0.477,-0.2559 0.455,-0.45237 -0.122,-1.9485 -1.048,-0.56319 0.627,-0.63271 -1.702,0.0584 0.824,-2.53285 -0.509,-0.81708 -1.183,-0.57528 0.58,-1.05586 -0.188,-0.49972 -1.299,0.33348 -0.538,-0.27303 0.619,-0.66595 0,0 1.045,-0.78686 -0.694,-0.18034 -0.104,-0.86443 1.318,-0.49368 2.013,0.37278 1.427,-1.31982 0.048,-0.64682 0.423,0.0826 z"},{name:"Chandigarh",id:"ch",path:"m 180.729,161.12496 -0.533,0.403 -1.425,-0.64883 -0.746,-1.56565 1.438,-0.95209 0.208,0.53801 0.562,-0.21359 -0.063,0.46949 0.734,0.0665 0,0 z"},{name:"Chhattisgarh",id:"ct",path:"m 316.874,316.83966 2.131,0.404 0.466,0.94806 1.238,0.32743 0.755,2.9832 0.698,0.31736 -0.313,0.49166 2.81,0.97022 0.711,1.51024 -0.307,1.65431 1.259,1.90115 3.357,0.8342 0.055,-1.35911 1.447,-0.22669 0.328,2.015 -1.113,2.03212 -0.077,1.69562 0.852,0.64882 0.772,-0.4846 0.562,1.00649 -0.765,4.37153 2.004,1.29765 0.388,2.67994 0.878,-1.36314 0.569,1.07702 1.137,-0.28311 0.15,0.62868 1.925,-0.31434 0.387,0.82715 -0.401,1.69058 -0.845,0.11284 -0.926,2.18728 -0.65,0.009 -0.603,0.6327 -0.1,1.50621 -1.481,0.78383 -1.455,-0.0484 -1.577,1.52132 -0.053,1.10624 0,0 -0.469,-0.0272 -0.084,0.45035 1.371,0.86444 -0.782,2.18727 -2.997,0.54204 -2.266,2.28802 -1.252,-0.0605 -0.989,0.47353 -1.813,2.73434 0.862,0.86746 -1.297,0.22971 -0.068,2.07746 0.381,0.70827 0.987,0.48259 -0.606,0.88055 0.272,0.63774 -1.116,0.26397 0.112,0.85839 -0.954,-0.46547 -0.498,0.71835 0.355,0.92992 -1.348,1.50218 1.357,1.11429 -0.666,0.45942 -0.241,-0.9944 -1.267,0.82413 -0.965,2.64266 0.327,1.16165 0.911,1.00346 0.186,1.14855 -0.583,0.19143 -2.193,-0.78988 -0.333,1.41049 0.428,0.60148 -1.177,0.57327 -0.591,2.80285 -1.471,0.77477 -1.659,-0.40099 -1.77,-1.27247 -1.607,0.59443 -1.398,-0.21359 -0.495,0.43322 -0.765,-0.46042 -2.435,0.23273 0.19,1.06895 -0.747,0.68913 0.271,0.77678 -1.452,2.1369 -1.408,0.85234 -0.558,1.7873 -0.911,-0.0594 -0.295,-0.807 -1.148,-0.48058 -0.24,2.81192 0.693,3.01343 -0.925,1.5727 1.182,0.98533 0.159,1.28255 0.46,-0.46446 0.4,1.06291 -0.741,2.01902 0.742,1.17474 -0.505,0.43423 0.178,1.36919 -0.726,1.28859 0.25,1.89712 4.343,1.65028 0.7,-0.32139 1.585,0.21862 -0.146,2.16209 0.356,0.50174 -0.31,0.88659 -1.193,0.12594 -1.27,1.21101 -0.289,-1.14451 0.466,-0.93899 -3.164,-0.85839 -1.121,0.47352 -1.033,1.1546 -2.278,-3.74789 -1.092,0.44632 -2.524,-1.60293 -0.701,0.88962 -1.739,-2.05832 -1.566,1.478 -0.612,1.91828 0.258,0.93697 2.318,1.18784 0.414,1.31478 1.668,0.2821 -0.466,1.76312 0.179,3.68039 -0.496,0.81808 1.458,-0.17832 0.571,1.91122 1.334,0.14004 -0.35,1.14754 -0.534,0.0897 0.886,0.93798 -0.658,1.20396 0.566,2.36761 -0.398,0.71835 0.837,0.19948 0.259,0.59745 -0.377,0.67301 0.649,1.01253 0.302,2.30818 -1.398,0.33549 -0.243,2.3112 -0.671,0.73749 -0.998,0.0403 -0.059,0.9682 -0.939,-0.14911 -1.383,0.62465 -0.424,1.36717 -1.299,-0.47654 0.063,0.64983 1.385,0.75865 -0.16,0.60954 -0.801,-0.11284 -0.247,0.79189 -0.814,0.33952 -2.006,2.24874 -0.36,1.45684 -1.818,0.134 0.013,0.62263 -1.367,0.21661 -1.37,0.93093 -0.485,1.66237 0.373,0.58435 -0.292,1.43165 -0.728,1.40848 0.072,1.2896 -0.839,2.07242 -0.908,-0.20251 -0.186,1.72987 0,0 -2.741,-0.1219 -1.977,-0.89164 -1.8,1.46087 -0.861,-0.0756 -1.852,-6.41876 0.622,-1.9213 -2.338,0.78182 -0.289,-1.43266 0.404,-0.21259 -0.794,-0.5924 -0.663,1.49714 -1.326,-0.1199 -0.027,-1.03973 1.148,-0.77779 -0.911,-1.06291 -0.593,-1.78226 0.215,-0.57629 -0.744,-0.2287 0.165,-0.36875 -1.007,-0.80096 -0.379,-1.02966 -3.124,-2.41598 -2.964,0.92186 -1.556,-2.91065 0,0 -0.531,-0.92489 0.72,-0.11284 1.506,-1.30873 -1.692,-2.32329 0.001,-1.29766 1.139,-1.94145 0.057,-1.47799 1.294,-1.05385 -0.07,-1.11328 1.124,-0.48662 0.808,-1.64424 1.931,-1.46288 0.885,2.0825 1.293,-0.4292 0.349,0.95511 1.27,-0.0725 2.005,-1.64625 -1.194,-1.46289 2.179,-0.86745 -0.272,-1.18683 -0.705,-0.22467 -0.372,-0.74454 -1.281,-0.12594 -0.951,-0.89164 -1.343,-0.0866 0.188,-1.78025 -2.641,-1.83465 0.058,-0.99541 -1.534,-0.11989 0.187,1.16467 -0.537,-0.4564 -1.209,-0.0373 0.06,-0.4836 0.714,0.13299 1.378,-1.3037 -0.31,-0.672 -1.57,-0.15616 -0.029,-0.59241 0.783,-0.45035 0.77,0.55513 0.835,-0.0685 0.527,-1.25635 0.013,-1.75203 -0.121,-0.98534 -0.887,-0.64882 -2.181,-0.11486 -0.164,-0.41912 0.586,-0.61256 -0.65,-1.15056 2.677,-0.62364 0.654,-0.83219 1.585,-0.59946 -0.665,-1.38531 0.76,-4.66169 -1.151,-0.19142 -1.16,0.61155 -0.635,-0.71633 0.545,-0.84126 1.518,-0.64984 -0.724,-1.83263 -0.077,-3.78013 -1.806,0.0403 -0.667,-1.73995 0.495,-0.60853 -0.294,-1.3581 0.502,-1.70267 3.726,-1.73894 0.788,-1.08205 -0.343,-0.73145 0,0 1.542,-3.18167 -0.439,-2.58625 0.194,-2.82099 0.512,-1.04175 1.428,0.23676 0.429,-1.29463 0.102,-2.956 -0.379,-0.47856 0.572,-0.0927 1.362,-3.57964 0.831,0.13904 0.27,1.2372 0.747,-0.0715 0.096,-0.80096 -0.688,-0.40199 0.941,-0.40904 0.076,-2.18526 1.366,-0.39696 0.61,-1.08003 -0.08,-3.32575 1.467,-1.11329 0.802,0.8735 1.195,-1.08507 0.596,0.40199 0.397,-0.96619 1.169,0.43121 0.373,1.45281 0.583,-0.86141 0.494,0.27001 -0.209,-0.60349 0.875,0.0151 0.821,-1.05988 2.025,0.0222 0.163,-0.57427 0.526,-0.10579 0.164,-1.43165 1.057,-0.40099 0.333,-0.60349 0.368,0.63976 0.465,-0.35363 -0.338,-1.42964 0.789,-0.91279 -0.49,-1.53945 0.178,-0.89164 1.821,-0.39595 0.076,-0.54908 1.68,-0.95914 -0.456,-1.91021 0.411,-0.83925 1.8,-0.0524 0.901,-0.83723 1.021,0.29721 0.736,-0.86644 -0.18,-1.95959 0.984,-1.29866 -0.075,-0.93294 -1.006,-0.83219 -0.564,0.13702 -0.259,-0.95511 -1.105,0.45237 -0.653,-0.22971 0.031,-0.81205 -0.835,0.23677 -1.251,-2.72025 -1.867,0.47453 -0.472,-0.78887 -1.436,-0.49468 -0.899,1.00851 -0.807,-0.1884 -0.551,0.94301 -0.443,-0.37781 -0.028,-0.99742 -0.599,-0.10176 -0.154,-0.77073 0.69,-0.26094 0.221,-1.39539 0.625,0.0151 0.925,-1.3984 -0.277,-0.74656 -0.72,-0.39292 -0.191,-1.36818 -0.672,-0.52491 0.253,-1.22209 1.069,-0.42718 1.285,1.52837 -0.082,0.42517 1.331,0.65487 1.471,-0.28512 1.33,-1.11631 0.717,0.46144 1.047,-0.23576 0.935,0.97627 2.449,0.0141 0.869,-0.75764 -0.097,0.48259 0.563,0.57428 0.61,-0.34356 1.527,0.41811 2.758,-0.17732 1.177,0.62264 0.592,-0.2277 -0.359,-0.6861 1.227,0.0282 1.383,-0.77175 0.094,-1.17776 1.917,-0.33046 1.249,-0.93596 0,0 2.743,1.99988 3.095,-0.0524 2.154,-0.98533 0.555,-1.56666 1.256,-0.77779 0.272,-1.14049 z"},{name:"Dadra and Nagar Haveli",id:"dn",path:"m 105.295,406.93205 -0.637,1.54248 -0.97,-0.70122 -1.651,-0.33046 -0.164,0.70122 -0.892,-0.9541 0.152,-0.54808 -0.591,0.48561 -0.336,-0.39191 0.282,-0.90474 -0.34,-0.91682 0,0 -0.959,-1.48303 0.447,-0.32946 0.798,0.48562 0.133,-0.4564 0.629,0.0262 -0.014,-0.5914 0.51,0.58737 0.132,-0.7123 0.846,-0.0856 0.345,-0.75764 0.115,1.24628 1.016,-0.27304 0.365,0.68611 -0.432,-0.0897 -1,1.30471 -0.703,0.0514 0.117,1.63618 0.231,-0.38688 0.658,0.38486 0.527,-0.36068 -0.091,-0.76268 1.343,0.2146 0.385,0.38486 -0.677,0.89768 z"},{name:"Daman and Diu",id:"dd",path:"m 52.071,392.57824 0.11,-1.80846 1.311,-3.27739 0.615,0.65387 1.569,-0.2156 0.858,0.56822 0.278,1.33494 -1.744,0.77476 1.659,0.59241 -0.049,0.67603 -0.554,-0.008 -0.002,0.68208 -0.47,0.0121 0.915,1.21907 0,0 -0.379,-0.20049 0.07,0.31635 -1.076,0.30426 -3.111,-1.62408 z"},{name:"Delhi",id:"dl",path:"m 188.413,205.10421 0.637,0.75563 -0.427,0.95813 0.581,0.18336 1.261,1.79838 0.807,-0.0816 -0.257,1.70468 0.523,0.85436 -0.887,1.00649 0.919,1.37926 0,0 -1.99,0.58233 -0.354,0.49166 0.312,0.83824 -1.567,0.48662 -0.994,-0.81003 -0.222,-1.22814 -0.737,-0.63069 -0.496,0.1209 -0.894,-0.65789 -0.011,0.67703 -0.776,-0.31333 -1.865,0.44129 -0.874,-1.14452 -0.055,-0.82212 0.415,-0.0222 0.484,-1.08206 1.171,-0.001 -0.343,-0.46849 0.776,-1.15056 -0.257,-2.76054 1.868,-0.38487 0.927,-1.14451 1.104,0.45841 0.223,0.56823 z"},{name:"Goa",id:"ga",path:"m 115.005,503.84721 3.2,-0.29117 0.68,-1.30068 0.355,1.0478 1.317,0.17128 0.5,2.11675 0.616,0.72237 0.611,0.14307 2.054,-0.9944 0,0 0.993,-0.0383 0.35,-0.62968 0.483,0.69517 0.384,-0.38083 0.496,0.26799 0.278,0.97123 -0.298,0.95107 0.69,0.86645 -0.647,0.79391 0.548,1.00951 0.003,1.18482 0.957,0.46445 0.278,1.61603 -1.761,0.7667 1.029,0.74857 0.318,0.85033 -0.676,0.88761 -0.235,1.02664 0.502,1.21604 -0.851,1.06594 0.176,0.52289 -1.22,0.98231 -0.831,-0.64279 0.068,0.9128 -0.754,-0.24986 -0.879,0.538 0,0 -1.14,-0.49468 0.221,-0.86141 -1.814,-2.3384 -1.151,-0.39192 0.768,-1.34501 -1.122,-4.03704 -0.448,-0.8332 -0.681,0.21158 -1.221,-1.08608 1.971,0.2962 0.418,-0.39393 -1,-0.80902 -1.285,-0.20553 0.372,-0.7254 -0.854,0.006 -0.599,-2.60438 -1.169,-2.39986 z"},{name:"Gujarat",id:"gj",path:"m 30.172,354.32358 0.616,0.71129 -0.43,0.49065 -1.012,-0.69215 0.826,-0.50979 z m -10.275,-0.41106 0.209,0.32744 -1.297,0.95813 0.18,-0.91985 0.908,-0.36572 z m 18.259,-2.62352 0.378,0.57427 -1.448,0.4161 0.151,-0.64379 0.919,-0.34658 z m -30.371,-16.4091 1.128,0.39292 0.058,0.57125 -0.89,0.24079 0.035,0.36069 -0.75,-0.59644 0.622,-0.2287 -0.203,-0.74051 z m 0.645,-1.3843 0.605,0.46344 -0.012,0.60349 -0.832,-0.5652 -0.204,-0.4564 0.443,-0.0453 z m -2.432,-2.42404 0.461,0.55916 -0.233,1.21302 -0.535,-0.34355 0.076,-0.81305 -0.843,0.76267 -0.186,-0.27303 1.26,-1.10522 z m 0.194,-2.66282 -0.018,0.81406 -1.064,1.22612 0.105,-1.13141 0.977,-0.90877 z m -0.542,-0.64177 0.215,0.54606 -0.546,0.33046 -0.122,-0.68006 0.453,-0.19646 z m -2.046,-4.12873 0.826,0.46446 0.593,-0.22971 -0.75,3.21895 -1.582,1.62812 -0.849,-0.19646 0.384,-0.19042 -0.407,-0.39494 -0.651,0.2549 0.169,0.35665 -0.60400002,0.0192 0.099,-0.38789 L 0.244,328.4158 0,327.77906 l 0.384,-0.53297 1.36,-0.0453 1.256,-1.69864 0.604,-1.86387 z m -0.816,0.14307 0.101,1.47901 -0.926,0.66595 -0.006,-1.94951 0.831,-0.19545 z m 3.706,-0.73547 0.425,1.75002 -1.663,0.3496 0.401,-0.79491 -0.181,-0.74454 1.018,-0.56017 z m -2.33,-0.72641 0.573,0.0151 0.292,1.1818 -1.24,-0.0836 -0.146,-0.52491 0.521,-0.58838 z m 1.187,-1.66438 0.003,1.48605 -1.355,-0.14105 -0.57,0.70122 0.06,-1.13645 1.862,-0.90977 z m 1.897,-0.0554 0.468,0.47655 0.559,0.13803 -1.35,1.24526 -0.547,-0.22366 0.057,-0.49871 0.92,-0.68006 -0.107,-0.45741 z m -1.056,-1.2634 0.762,1.56767 -1.57,1.74095 0.531,-1.89913 -0.271,-0.37781 -0.58,0.22467 0.413,-0.98735 0.715,-0.269 z m -1.088,-0.0635 -0.419,1.38934 -1.367,0.77174 -0.15,1.87898 -0.349,0.28009 -0.36,-0.40099 -0.797,0.72641 0.023,2.31623 -0.593,0.24886 -0.959,-1.14654 0.873,-1.00447 -0.448,-1.36919 0.454,-0.0312 0.889,-1.80946 1.204,-0.0635 0.529,-1.37624 0.756,0.28009 0.714,-0.69014 z m 56.039,-15.77438 3.99,1.68554 1.115,-1.05182 0.671,0.72741 2.203,-1.20396 2.686,0.0736 0.941,0.86342 2.877,-0.8604 0.268,1.12336 0.976,0.40703 0.379,-1.63819 0.913,0.18034 0.504,0.93697 2.267,-1.82457 0.686,0.2025 -0.007,1.02261 1.685,0.88257 0.947,0.0443 0.405,-0.46849 1.781,0.55413 0.811,-0.21359 -0.582,0.72136 -0.979,-0.30325 -0.592,0.4574 0.924,0.96216 1.315,-0.32441 0,0 0.594,1.19791 1.176,-0.0866 0,0 -0.122,1.0085 0.586,1.23015 0.901,-0.0635 -0.15,-0.93093 0.922,-1.3037 0.919,0.7919 2.276,0.35262 -0.079,0.87451 0.818,1.33594 2.838,-0.10478 1.168,0.90876 1.414,-0.86645 -0.588998,-0.45438 0.774998,-2.00189 0.261,-0.27203 0.801,0.39595 0.907,-0.68006 0.292,1.57673 -0.489,0.73447 1.78,1.0085 0.858,-0.56924 0.429,0.24684 -0.427,0.70122 -0.379,-0.21561 -0.258,0.96821 -0.747,-0.1471 -1.304,2.82704 0.659,1.06593 2.295,0.92791 -0.521,1.07399 0.982,0.93596 0.946,-0.38284 0.868,-1.06392 0.056,-0.95108 0.802,-0.30023 -0.081,0.92286 0.924,0.84832 -0.182,1.39034 0.411,1.36415 -1.31,1.58681 0.012,1.7067 0.277,0.47655 0.933,-0.29016 1.231,1.61199 0.612,0.12896 0.104,1.98175 1.335,-0.88257 1.748,0.74253 -0.495,1.71274 0.446,1.00448 -0.537,1.1828 0.428,0.27303 1.067,-0.3496 0.459,0.98634 0.808,-1.04981 0.384,0.54807 1.027,-0.27706 1.301,2.50363 0.934,-0.0987 0.176,-0.73346 0.497,-0.0826 0.414,0.90271 0.876,0.1209 0.248,0.82816 1.197,0.007 0.672,0.60147 -0.141,2.06739 1.172,0.60752 0.513,-0.90776 0.806,0.0867 0.882,1.5858 -0.118,0.54002 0.842,0.73648 0,0 1.005,1.88301 -0.61,0.3496 0.427,0.72036 0.803,0.76771 1.069,-0.56117 0.574,1.48908 -1.587,2.90965 -0.396,1.98174 -2.487,-0.0282 -2.346,2.89253 -1.812,-0.75965 -0.672,0.96518 0.173,0.39897 0.886,-0.40099 -0.15,0.97324 0.528,-0.0504 0.412,1.06694 0.445,-0.81406 0.353,0.55715 0.536,-0.27203 0.087,-0.76569 0.289,0.92387 1.034,0.0917 0.841,0.87552 -0.758,-0.12594 -0.648,0.94201 -0.424,-0.20654 -0.329,1.03571 -1.189,-0.23475 -0.467,-0.89163 -0.837,0.25893 -0.269,1.68856 0.679,0.95309 -0.331,0.49267 0.984,0.20351 0.157,2.60841 0.511,-0.17631 0.545,0.42819 -1.738,1.60897 1.175,0.65689 -0.164,0.73245 0,0 -7.023,2.95398 0.721,0.73749 -0.288,0.62767 1.364,1.41251 -0.225,1.24526 -2.052,0.45136 0.772,0.60349 0.76,2.3112 4.375,-1.43669 2.44,-0.002 0.459,0.63875 0.624,-0.42416 0.67,0.32643 0.745,-0.66696 0.479,0.54203 -0.019,1.02362 -1.634,0.74051 -0.432,-0.37681 -0.135,0.46345 -1.961,-0.10175 -0.417,0.3496 -0.875,-0.76368 -0.39,1.40646 -1.671,0.61659 -0.332,-0.23173 -0.091,2.36057 -1.183,0.78988 -1.253,-0.11284 -0.201,2.14899 -1.694,0.1078 -0.104,0.64883 -1.159,-0.31232 -0.94,0.43826 -0.486,-0.97627 -0.521,0.18437 1.5,1.33796 1.939,-0.12795 -0.218,1.31579 0.684,1.01253 0.688,-0.27303 0.182,0.59644 1.885,0.28915 -0.239,0.96619 1.048,2.2447 0.093,2.19433 -0.6,0.42114 -0.739,-0.13702 -0.46,0.79088 -0.857,0.0111 0.475,0.59946 -0.148,1.15057 -1.886,1.08406 -0.988,-0.24683 -0.634,0.35867 -0.71,-0.37882 -0.617,-1.27852 -1.442,-0.84126 -0.836,0.45741 -0.331,-1.42863 -0.605,0.15112 -0.288,1.0216 -0.779,0.49871 0.788,1.06392 0.847,0.25792 0.021,0.90272 0.396,0.0685 -1.486,2.81696 -0.804,0.54102 0.672,0.85235 0.136,3.26026 -1.164,0.30325 -0.141,-0.46244 -0.309,0.33248 -0.873,-0.19445 -0.462,1.28758 -1.523,0.61457 0,0 -0.426,-0.39997 0.677,-0.89768 -0.385,-0.38587 -1.343,-0.2146 0.091,0.76267 -0.526,0.36069 -0.659,-0.38487 -0.231,0.38688 -0.117,-1.63617 0.704,-0.0514 1,-1.30471 0.433,0.0897 -0.366,-0.6861 -1.016,0.27303 -0.115,-1.24627 -0.345,0.75763 -0.846,0.0866 -0.132,0.71129 -0.509,-0.58636 0.014,0.5914 -0.629,-0.0262 -0.133,0.4564 -0.797,-0.48561 -0.448,0.32945 0.959,1.48303 0,0 -2.008,-0.30124 -0.835,0.89466 0.015,0.91884 -0.697,-0.0856 -0.004,0.52491 -1.344,-0.25792 0,0 0.378,-3.47587 1.378,-1.76513 1.325,-2.89454 0.268,-1.94044 -2.21,-6.93762 0.035,-1.09112 -0.454,0.21862 -1.023,-2.55199 0.988,-0.39897 -1.366,-0.1622 0.326,-1.55457 -1.123,-0.27404 -0.168,1.51628 -0.663,0.27505 -0.186,-3.30358 -0.64,-1.54248 0.786,-2.03313 1.494,-1.87092 -1.082,0.69416 0.604,-1.95252 0.646,-0.26296 -0.454,-0.24382 -1.204,1.13948 -0.593,-1.35307 0.646,-1.45281 1.523,-0.78282 1.809,0.14407 1,-0.51281 -1.158,0.10578 -0.913,-0.59543 -4.158,0.56924 -0.634,-0.8332 0.692,-0.77678 0.616,-1.99485 -1.087,-0.7526 -0.325,-2.20944 0.948,-4.42492 0.715,-1.13243 1.373,-0.37076 2.233,0.99339 1.145,-1.64826 1.448,0.50274 0.512,-0.23878 0.256,-0.98735 -0.384,0.7123 -0.616,0.0867 -0.483,-0.8997 -1.919,1.16366 -1.343,-0.17026 -1.122,-1.04377 -1.948,0.93798 -0.082,-0.69215 -1.076,1.72987 0.14,-0.9007 -0.459,-0.0373 -0.745,-1.42057 -0.879,-0.41005 0.403,-0.8876 -0.692,-0.61055 -0.384,0.31535 0.698,0.48259 -0.443,0.85335 0.85,0.33953 0.058,1.59184 -0.354,0.62969 -0.908,-1.62308 0.122,1.49714 0.611,0.83723 -0.32,0.41408 -0.426,-0.75562 -0.254,1.32284 -0.413,-0.11989 -0.948,4.48034 -0.773,-2.65879 0.936,-0.5521 0.238,0.24482 0.035,-1.03067 -1.355,1.20698 -0.041,0.85436 -0.273,1.57068 0.68,1.09918 0.261,3.59475 0.867,2.5258 -1.732,4.27682 -2.035,2.42102 -0.355,1.08809 -0.686,-0.4443 0.442,0.60047 -0.32,0.68106 0.664,1.10624 -2,0.94906 -0.221,0.48763 0.064,-1.19893 -0.71,1.46088 -3.285,1.09817 -0.482,0.33751 0.209,0.43121 -1.919,0.39292 -3.129,1.58479 -1.063,0.0373 0.023,0.58032 -1.582,1.17776 -1.308,-0.0947 0.14,0.38083 -3.675,1.23419 -1.117,0.52994 -0.128,0.46647 -1.221,0 -0.285,0.46748 -2.442,-0.0937 -1.517,0.70021 0,0 -0.714,-0.98634 0,0 0,0 0,0 -0.2,-0.23273 0.47,-0.0121 0.002,-0.68207 0.554,0.008 0.049,-0.67603 -1.659,-0.59241 1.744,-0.77477 -0.278,-1.33493 -0.858,-0.56823 -1.569,0.2156 -0.615,-0.65386 -1.311,3.27739 -0.11,1.80845 0,0 -1.239,-0.14407 -3.675,-1.85782 -7.105,-5.65609 -8.095,-9.55309 1.07,-1.11429 -0.552,-1.62308 -0.273,0.40703 -1.023,-0.14407 0.872,0.82615 -0.459,0.20654 0.599,0.48863 -0.396,0.72741 -9.902,-9.1118 -5.751,-6.67567 -0.448,-1.68756 1.018,-2.31825 1.732,-1.49311 0.373,0.18941 -0.866,0.8876 0.523,0.8322 2.623,-0.6307 0.215,0.49771 -0.971,2.016 1.564,1.24627 1.826,-0.75562 0.291,-0.87451 1.791,0.32038 1.378,-0.45941 0.809,-1.16568 -0.535,-1.09515 1.094,0.6982 0.238,1.11429 1.942,-0.0756 0.198,-0.78686 0.732,-0.0443 -0.023,-1.07097 -0.546,-0.17631 1.18,-0.5239 0.343,0.97728 0.314,-0.24583 0.796,0.94503 0.808,-1.22814 0.71,0.17027 1.275,-1.40748 0.55,0.29822 -0.098,-0.77678 1.807,-0.75562 0.547,0.36572 2.047,-0.10679 1.675,-2.52378 0.209,-1.61099 1.052,-0.54909 1.059,-2.57214 1.454,-1.40445 1.472,-3.25321 -1.175,0.29117 -0.75,0.72238 -0.308,1.87797 -0.82,0.40501 -2.303,-1.12033 -0.366,0.51987 -1.221,0.3224 -0.808,-0.41106 0.186,0.82211 -6.984,1.68252 -0.959,0.70122 -0.977,1.80644 -1.314,-0.57427 -0.884,0.15113 -0.971,-0.75865 -1.722,0.4302 -2.453,-1.25736 -3.303,-0.22164 -8.013,-5.21279 -1.157,-0.29722 -3.512,-3.04667 -0.146,-0.4312 1.826,-0.84429 -0.651,0.0766 -0.082,-1.83364 -0.646,-0.7798 -0.983,-0.12695 0.029,-0.74857 -0.517,-0.0443 -0.698,-1.02865 -0.285,-3.79927 0.244,-0.56017 0.419,0.0574 0.087,-0.82614 2.262,-1.54651 0.703,-1.15761 1.483,-0.80902 -0.424,-0.31837 -2.343,0.44531 -1.646,1.85279 -0.233,-1.54651 0.657,-0.24885 0.547,-1.03168 1.8959997,-0.85436 -0.8879997,0.0887 -0.52,-0.63674 -0.157,0.44633 -0.623,-0.0383 -0.45,-0.53599 0.197,-0.3627 4.238,0.0262 0.49,-7.63179 1.125,-0.32845 0.447,2.30113 0.833,0.28814 1.25,-1.85883 1.116,1.16769 1.934,-0.99339 2.236,0.77879 2.313,-0.9541 3.996,0.49871 2.083,-0.5249 2.594,2.36359 5.779,0.19948 1.228,-0.60752 1.25,-2.25176 9.542,-2.9842 0.774,0.45539 -0.832,1.2906 0.321,0.79089 -0.275,1.32989 1.696,0.62666 3.15,0.0554 1.85,-0.79089 -0.188,-0.77476 1.562,-1.27751 0.81,-0.32945 1.021,0.30527 1.771,-1.25433 -0.269,-0.67402 -2.325,-0.25187 0.156,-1.86287 -0.357,-0.42717 0.465,-2.05731 1.813,-1.15661 z"},{name:"Haryana",id:"hr",path:"m 179.683,155.73686 0.844,-0.58636 0.117,0.84025 0.768,0.61961 1.04,-0.64882 1.081,2.10264 0.531,0.30326 0.394,-0.37882 -0.196,0.90977 0.513,0.85133 0.431,-0.3234 0.903,0.26094 1.569,1.32385 0.119,2.21851 -0.962,0.78685 0.409,0.62868 1.137,0.37983 0.361,1.11026 1.029,-0.0997 1.234,0.74957 0.74,-0.20149 1.142,1.04981 1.045,-1.13041 0.059,0.60449 -0.773,0.77779 1.474,-0.10176 0.481,-0.88156 0.692,1.25535 0.67,0.3103 0,0 0.359,0.33147 -0.454,1.44979 -0.912,0.70323 -1.12,2.27594 -1.041,0.48863 -0.535,1.20699 0.344,0.28209 -3.015,1.42461 -0.152,1.12033 -1.736,2.32329 -0.582,2.73132 -0.74,0.54204 0.55,1.56867 -1.208,2.5399 0.504,1.15358 -0.519,0.46748 1.141,2.20541 -0.284,0.75865 0.439,0.50274 -0.626,0.31535 0.065,0.64681 0.71,0.34356 -0.512,1.50822 0.305,0.70928 -0.394,0.4443 0.309,1.02866 -0.376,1.83263 1.929,2.39583 -0.503,1.20698 0.65,1.23519 -0.825,0.34255 0.107,0.5511 0,0 -0.998,0.60249 -0.223,-0.56823 -1.104,-0.45841 -0.927,1.14451 -1.868,0.38487 0.257,2.76054 -0.776,1.15056 0.343,0.46849 -1.171,0.001 -0.484,1.08206 -0.415,0.0222 0.055,0.82212 0.874,1.14452 1.865,-0.44129 0.776,0.31333 0.011,-0.67703 0.894,0.65789 0.496,-0.1209 0.737,0.63069 0.222,1.22814 0.994,0.81003 1.567,-0.48662 -0.312,-0.83824 0.354,-0.49166 1.99,-0.58233 0,0 2.865,2.27896 0.412,1.3168 -0.638,0.4836 0.671,0.73849 -0.064,0.62868 -0.533,0.25993 1.547,0.5239 -0.536,0.42819 0.073,0.66595 -0.627,-0.2428 0.063,0.63976 1.051,0.0826 -0.962,0.51786 -0.085,1.47195 -0.295,-0.23676 -0.196,0.52188 0.214,0.99541 1.175,1.20698 -0.516,0.59744 0.56,0.24785 -0.38,0.61558 -1.056,-0.0252 -0.215,1.13041 -0.967,-0.25792 0.002,0.88056 -1.529,-0.0121 -1.33,1.25735 0,0 -0.278,-0.22568 -0.644,0.71835 -0.794,-0.85738 -0.526,0.87854 0.251,-0.56319 -0.629,-0.16423 0.017,0.56319 -0.522,0.36472 -1.847,-1.03369 -0.369,0.9944 0.977,0.34053 0.249,0.60047 -1.794,-0.0776 -0.482,2.00391 -0.76,-0.42516 -0.661,0.39191 -0.454,-0.96719 0.704,-0.0343 -0.638,-0.71331 0.412,-2.41295 0.479,-0.0373 0.255,-2.01298 -0.413,-0.13802 -0.01,-1.72887 0.903,-3.47989 -2.329,-1.96764 -1.029,0.35866 -0.206,1.29363 -2.936,1.43871 0.185,1.84775 -1.279,0.21862 -1.272,0.93395 0.006,-1.62912 -1.774,-0.25087 0.919,-0.35867 -1.027,-0.67603 0.258,-0.44531 0.772,0.12594 -0.562,-1.14553 -1.972,0.39696 -0.855,-0.93496 -1.19,-0.0332 1.602,1.19691 -1.218,0.65185 1.197,0.63875 -0.279,0.90675 -0.923,0.23978 -0.318,-0.78383 -0.646,-0.28512 -1.545,0.27706 0.765,0.65588 -1.233,0.77678 0.513,0.62163 -0.273,1.37221 0.674,0.38083 -0.116,0.8332 0.632,0.54506 -1.054,0.7939 -1.776,-1.44676 -0.804,0.48864 -1.813,-0.39998 0.3,-1.05787 -1.016,-0.17833 -0.11,-0.38688 0.312,-0.42818 0.516,0.3365 0.497,-1.13343 -0.638,-0.3889 0.714,-0.21762 -0.43,-0.49367 0.839,-0.13702 -0.099,-0.42315 0.634,-0.46244 -0.418,-0.35363 -0.651,0.90574 -0.052,-0.70021 -0.962,-0.31636 1.918,-1.88502 0.808,0.11787 -0.027,0.55413 0.583,-0.2549 -1.001,-1.13545 0.166,-0.50778 -0.876,-0.4171 0.158,-0.93395 -1.341,-0.89466 -0.676,-1.20093 -0.694,-0.5904 -2.489,-0.33348 0.166,-1.19288 -3.122,-2.10969 -0.231,-1.343 -1.305,-0.2962 -0.561,-3.24515 -0.636,-0.89466 0.31,-1.17172 -0.969,-2.14798 1.035,-1.17877 -0.113,-0.84932 -1.599,-0.13803 -0.093,-1.1566 -1.039,-0.134 0.326,-1.39538 -0.734,-0.34054 0.827,-1.11228 -0.104,-1.75606 -0.789,0.17631 -0.266,0.68409 -0.635,-0.23575 0.09,-1.38229 -2.005,1.40647 -0.911,-0.81003 -1.502,1.0075 -0.631,-0.13702 -0.799,-1.3158 -1.023,0.37076 -0.794,-0.24482 -0.543,-1.99081 -1.801,-0.94906 -1.769,1.15761 -2.228,-0.39393 -0.175,0.99037 -0.964,0.0695 0.02,-0.81506 -0.815,-1.36012 -0.555,-0.15314 -0.046,-0.5914 0.287,-0.41005 0.756,0.19142 0.743,-1.65129 -1.002,-0.87753 0.814,-4.57302 -0.393,-0.37782 -1.273,0.65689 -1.127,-0.0645 -0.141,-1.05283 1.848,-1.88906 -0.416,-0.89466 -0.599,-0.12392 0.293,-0.86242 0,0 2.678,0.93698 -0.149,-0.43121 1.066,-1.13344 0.695,0.17934 1.616,-0.74454 1.014,0.81103 0.667,-0.22366 0.079,0.70928 0.638,-0.24382 1.553,2.2437 1.582,-0.54707 0.404,-0.87249 0.407,1.01454 -0.481,0.57629 0.541,0.55312 -0.354,0.47957 1.337,0.62062 0.028,-0.93798 0.564,-0.4564 1.018,2.09459 -0.78,0.64882 0.033,0.90474 -0.784,0.60449 0.324,0.78887 1.003,0.56723 0.047,1.45684 1.52,-0.52894 0.176,-0.49166 -0.501,-0.52188 0.778,-1.46289 0.685,0.27606 -0.316,-0.83522 0.909,-0.42214 1.371,-2.33336 1.412,1.1556 0.935,-0.14005 0.259,0.56118 0.931,-0.0917 0.254,-0.64782 1.509,0.43524 0.177,-1.29161 1.375,-0.40502 0.512,0.44128 0.69,-0.12593 1.052,1.57774 1.792,0.37982 1.104,-0.59643 0.378,0.22668 0.879,-1.42863 0.811,0.22669 2.629,-1.75708 -1.201,-0.47352 -0.384,-0.96921 0.787,-0.37479 -0.271,-1.75103 0.513,-0.25993 -0.357,-0.26195 1.185,-1.61603 -1.348,-0.73749 0.447,-0.002 -0.169,-0.57931 0.99,0.9682 1.502,0.26195 0.545,-0.47151 -0.483,-0.52389 1.342,0.52692 0.244,-0.73245 -0.432,-0.61961 0.611,-0.46245 0.877,2.46535 0.811,0.0866 0.215,0.49771 1.126,-0.537 0.458,0.57327 0.508,-0.12393 0.537,-0.61658 0.256,-2.43412 -0.725,-0.22366 0.162,-0.38386 -0.587,-0.62061 -1.077,0.7133 0.316,-0.91783 1.302,-0.13802 1.356,-1.34501 0.849,-0.16926 0.489,-0.64984 -0.569,-0.13399 -0.234,-0.69215 1.208,-1.1012 1.059,0.65689 0.502,-0.53599 1.001,1.15963 0,0.64581 0.985,-0.70424 -0.806,-1.2765 0.002,-1.05888 0.658,-0.81507 -0.739,-0.54505 0.595,-1.44576 -1.148,-0.99742 0.076,-0.94302 -0.574,0.57326 -0.314,-0.73345 0,0 0.175,-1.90316 0,0 0.39,-0.70122 -0.399,-0.97828 -1.229,-1.075 z"},{name:"Himachal Pradesh",id:"hp",path:"m 160.899,114.5252 1.069,-1.68252 -0.566,-1.18079 0.333,-1.64826 -0.81,-1.41251 -1.656,-1.4115 0.278,-1.49009 1.238,-0.0101 1.647,1.12638 2.856,-2.09156 0.24,-0.90171 3.007,-0.69517 0.789,-1.78831 2.442,-2.073428 1.62,0.170267 1.642,-0.743533 0.72,0.0665 0.944,1.113284 2.154,-0.424156 0.533,-1.758082 0.48,-0.156162 0.513,0.477553 0.535,-0.243814 -0.521,2.275941 0.858,1.08709 0.686,-0.0484 0.844,2.01802 1.694,1.10421 0.772,-0.25288 0.829,0.6579 1.287,-0.17732 0.205,1.66237 0.579,-0.42819 1.139,0.88861 0.222,0.76066 0.407,-0.28008 0.981,0.55815 0.475,0.85335 0.599,-0.135 0.649,-1.50621 1.418,0.59543 0.614,-0.61961 0.733,-0.0212 1.347,-1.41049 1.453,-0.39091 0.249,-0.66596 0.989,0.35565 1.627,1.66035 -0.602,1.01455 1.804,0.90977 0.697,1.32385 0.716,0.23374 -0.248,1.81954 1.66,2.65676 1.114,-0.135 -0.039,-1.0881 0.658,0.28311 0.587,-0.94403 0.588,0.49267 0.65,-0.91379 1.265,0.24482 1.733,-1.0881 -0.169,-0.62364 1.752,-0.59946 -0.172,2.24168 0.537,1.21504 -1.929,1.13948 0.053,1.20195 -0.433,0.53095 0.668,0.79693 1.508,-1.33796 0.593,0.44632 0,0 0.717,0.34457 -0.145,1.03268 1.689,0.94201 -1.145,1.64726 0.043,1.6936 -0.564,0.93294 2.098,-0.0877 1.12,0.77678 -0.39,1.48908 0.483,0.90675 1.057,0.36975 1.749,2.46333 0.829,0.19445 -1.668,5.10398 0.698,0.72741 -0.279,0.55815 0.482,1.21605 0.948,0.0534 1.077,1.83868 -2.605,2.38575 0.208,0.82414 0.676,-0.14105 0.975,0.93193 -0.398,1.26743 1.063,0.49065 0.037,1.25534 1.631,1.74398 0,0 0.183,0.83522 1.235,1.15459 0.459,1.53945 -2.621,0.19647 -1.102,-0.97728 -0.496,-1.41956 -3.085,0.2549 -0.277,-0.66797 -0.818,-0.35565 -1.22,0.72842 -1.402,0.0725 -0.544,-0.99339 -0.516,-0.38386 -0.459,0.29621 -0.863,-1.05789 -1.213,0.0655 -0.104,0.54405 -0.51,-0.12997 -0.763,0.89164 -1.775,0.0846 -1.257,1.00044 -1.21,0.13501 -0.329,0.74454 -1.245,-0.58435 -1.408,0.59039 -0.935,1.79939 -0.884,0.4705 0.517,1.32184 -0.605,0.93798 0.434,0.39695 -1.115,-0.57326 -0.613,0.42717 0.231,0.91179 1.047,-0.0373 -0.131,1.59588 -0.939,-0.55312 -0.002,1.25534 -1.175,1.49412 1.105,1.41654 -0.161,0.60551 0.956,0.53901 0.062,1.08306 -1.099,0.51181 0.677,0.86241 0.867,-0.0191 0.154,0.74555 -0.239,0.53095 -2.515,1.45281 -2.051,0.52188 -0.378,0.62767 0,0 0.248,0.48662 0,0 -0.67,-0.3103 -0.692,-1.25535 -0.481,0.88156 -1.474,0.10176 0.773,-0.77779 -0.059,-0.60449 -1.045,1.13041 -1.142,-1.04981 -0.74,0.20149 -1.234,-0.74957 -1.029,0.0997 -0.361,-1.11026 -1.137,-0.37983 -0.409,-0.62868 0.962,-0.78685 -0.119,-2.21851 -1.569,-1.32385 -0.903,-0.26094 -0.431,0.3234 -0.513,-0.85133 0.196,-0.90977 -0.394,0.37882 -0.531,-0.30326 -1.081,-2.10264 -1.04,0.64882 -0.768,-0.61961 -0.117,-0.84025 -0.844,0.58636 0,0 -1.199,-1.39538 -2.146,-0.99843 -0.232,-1.20799 0.56,-1.38934 -0.763,-0.42818 0.023,-1.35206 0.943,-0.73951 -0.198,-0.34658 -0.95,0.26397 0.44,-0.84831 -0.651,-0.71734 -0.744,0.60853 0.046,-0.70223 -0.399,0.53095 -0.08,-0.50979 -0.538,0.23777 -0.457,-0.90373 -0.746,0.672 0.359,-0.56923 -1.445,-2.09257 -0.337,-1.23419 -0.083,0.63271 -0.907,0.32542 0.436,1.21405 -0.852,0.26497 0.002,0.5652 -2.58,0.30627 -0.137,-0.85233 -0.654,-0.49972 0.387,-1.28456 -3.156,-5.72561 -1.694,-4.21033 1.039,0.0655 -1.611,-3.34389 -2.308,-1.1022 -1.977,-1.66237 -0.847,-0.38787 -1.064,0.27605 -0.414,-0.38789 1.739,-2.05731 -0.871,-0.50777 0.049,-1.22814 2.383,-0.97022 2.25,-2.62151 1.849,-0.93193 -1.7,-2.26586 z"},{name:"Jammu and Kashmir",id:"jk",path:"m 139.801,1.2029514 1.195,1.4034432 2.388,-0.099742 1.692,-0.1007497 1.492,-1.2029513 1.592,-0.60147572 1.593,0.80196762 1.691,2.5066524 1.99,2.9076362 2.588,3.0073783 1.124,2.2457106 3.383,2.205411 3.284,1.603935 2.786,2.607402 3.284,1.102202 2.587,2.707144 1.593,1.403443 2.686,0.300234 2.289,2.506653 0.099,1.804427 -0.497,1.504193 0.697,1.905176 1.194,1.804427 2.686,0.801968 3.284,0 3.682,1.103209 2.189,2.004919 0.896,2.606395 0.995,1.804427 3.483,0.400984 4.002,-1.842712 3.461,-0.864433 2.786,0 2.02,-3.20787 2.289,-2.004919 2.687,-0.601476 2.189,-0.902717 1.99,-1.503185 3.483,-0.301242 2.886,0.902717 1.791,1.00246 1.194,-0.702226 0,-2.606394 1.094,-1.303701 1.792,-0.500726 2.487,2.004919 1.294,1.504193 1.592,0.400983 3.085,0.701218 2.388,0.702226 1.99,-0.902718 1.393,-0.500726 1.294,2.104662 1.194,2.005926 1.692,0.90171 2.089,1.504193 0.597,1.603935 -0.497,1.704685 0.298,1.804427 -0.099,1.302693 -0.895,1.704685 -0.1,1.202951 -0.995,1.403444 -0.199,1.504193 0.099,2.606394 -0.796,2.004919 -0.796,1.905177 -0.597,1.403443 -0.398,2.205411 -1.493,0.802975 -1.632,0.721368 -2.089,1.002459 0,2.004919 -0.796,1.303701 -1.891,-0.100749 -2.09,0.100749 -0.995,0.90171 0.199,1.103209 0.896,1.603935 0.51,2.101639 -0.871,3.758971 -2.052,2.255786 -1.244,0.500726 -1.99,-0.500726 -2.239,-0.751593 -1.369,0.626663 -1.99,0.375797 -1.181,0.375796 -0.498,1.190861 0.435,1.754053 0.747,1.566657 0.871,1.441728 1.368,2.254779 -0.373,1.379263 -1.058,0.939995 -1.492,0.625655 -0.249,1.379263 0.186,1.629123 -0.478,0.721368 3.089,2.860284 0.176,1.689572 2.313,0.93798 4.697,0.312324 0.118,0.779801 -1.268,2.93283 -0.051,1.29161 2.012,2.24571 0.474,2.15806 1.3,1.07298 0.648,2.22355 -0.396,1.57975 -2.038,0.52994 -2.843,2.46535 -1.127,-0.90373 -1.16,0.31233 -1.6,1.15761 -0.462,2.30213 -1.156,-0.28915 -1.508,1.00851 -1.308,-0.6045 -2.795,-2.69002 -0.366,-2.30314 0.348,-0.75965 -0.72,-2.43714 -1.916,1.16769 -0.601,1.05082 -1.691,-0.13097 -1.241,0.97425 -0.689,-0.15616 -0.847,0.58334 -0.031,1.10421 -0.593,-0.44632 -1.508,1.33796 -0.668,-0.79693 0.433,-0.53095 -0.053,-1.20195 1.929,-1.13948 -0.537,-1.21504 0.172,-2.24168 -1.752,0.59946 0.169,0.62364 -1.733,1.0881 -1.265,-0.24482 -0.65,0.9138 -0.588,-0.49267 -0.587,0.94403 -0.658,-0.28311 0.039,1.0881 -1.114,0.135 -1.66,-2.65677 0.248,-1.81954 -0.716,-0.23374 -0.697,-1.32385 -1.804,-0.90977 0.602,-1.01455 -1.627,-1.66035 -0.989,-0.35565 -0.249,0.66596 -1.453,0.39091 -1.347,1.41049 -0.733,0.0212 -0.614,0.61961 -1.418,-0.59543 -0.649,1.50621 -0.599,0.135 -0.475,-0.85335 -0.981,-0.55815 -0.407,0.28008 -0.222,-0.76066 -1.139,-0.88861 -0.579,0.42819 -0.205,-1.66237 -1.287,0.17732 -0.829,-0.6579 -0.772,0.25288 -1.694,-1.10421 -0.844,-2.01802 -0.686,0.0484 -0.858,-1.08709 0.521,-2.275936 -0.535,0.243814 -0.513,-0.477553 -0.48,0.156162 -0.533,1.758082 -2.154,0.424156 -0.944,-1.113284 -0.72,-0.0665 -1.642,0.743533 -1.62,-0.170267 -2.442,2.073433 -0.789,1.78831 -3.007,0.69517 -0.24,0.90171 -2.856,2.09156 -1.647,-1.12638 -1.238,0.0101 -0.278,1.49009 1.656,1.4115 0.81,1.41251 -0.333,1.64826 0.566,1.18079 -1.069,1.68252 -1.428,2.21952 -1.222,0.26598 -0.72,1.44676 -3.817,1.72181 -0.585,1.80947 -0.231,-0.84831 -0.471,-0.18236 0.094,-0.55916 -1.198,0.39191 -1.94,-0.32441 -2.655,-1.68856 -0.146,-0.47655 -1.027,0.24482 -1.19,-1.62711 -0.963,-0.29922 -1.199,1.10119 -3.014,-1.20497 -2.866,0.2811 -1.177,-3.14037 0.712,-1.16971 -0.546,-1.50721 0.982,-3.02854 -1.153,0.42013 -0.581,1.62711 -1.731,0.42415 -1.185,0.74051 -2.886,-0.30124 -1.393,-1.00246 -2.09,-1.00246 -1.592,-1.50419 -2.488,-0.90171 -2.089,-1.50419 -3.184,0 -0.697,-1.50319 -1.095,-1.00347 -1.393,-1.20295 0.597,-2.505646 -0.895,-1.805435 -0.299,-3.107121 1.095,-1.303701 -0.796,-3.20787 0.497,-1.203959 0.1,-1.503185 -1.493,-1.504193 0.1,-1.403443 0.995,-1.202952 -0.797,-3.108128 -1.492,-1.503185 0.099,-2.907637 -0.298,-2.34646 -0.995,-2.505645 0.398,-2.506652 0,-1.704685 1.293,-1.403443 2.19,-0.601476 1.691,-0.701218 0.1,-1.905177 1.293,-2.30616 1.393,-0.200492 3.384,-0.09974 1.194,-0.902717 0.796,-3.007379 0.896,-1.905177 0,-2.004919 -1.792,-1.804427 -2.487,-1.103209 -1.991,-0.601475 -1.194,-0.902718 -0.696,-1.503185 0.398,-1.603935 1.393,-0.902718 0.597,-1.202951 -0.995,-2.205411 -2.09,0.09974 -2.388,-0.300234 -1.99,-0.601475 -3.483,-0.301242 -1.891,-1.743977 -0.895,-1.804427 -0.697,-2.606395 -2.686,-1.303701 -3.085,-0.702225 -1.991,1.303701 -2.188,0.09974 -0.797,-1.202951 -0.099,-2.205411 0.498,-1.103209 -0.498,-1.603935 0.398,-1.603936 0.995,-2.30616 2.388,-1.703677 2.488,-2.105669 2.289,-2.506652 2.189,-2.806887 0.896,-2.8068862 1.989,-1.3026936 3.085,0.3002341 3.881,0.4009838 4.379,0.2004919 2.089,-0.5017335 -1.89,-2.1046611 -1.668,-0.9268972 0.829,-1.1989214 2.033,-0.2810916 1.791,1.6049426 2.587,0.6004682 1.293,-1.6029277 1.792,-0.4009837 1.691,-0.8029751 1.393,-0.7012179 2.19,-1.1032091 1.493,-1.20295141 L 135.523,0 l 1.691,0.30124159 z"},{name:"Jharkhand",id:"jh",path:"m 320.53,307.04276 4.574,0.50878 3.168,-0.64379 1.266,-0.34658 1.334,-2.07846 1.141,0.59442 1.32,3.01745 0.632,-0.54002 0.126,-0.81808 0.696,0.68912 -0.134,-0.84629 0.323,-0.18841 0.612,0.46446 0.366,-0.41509 0.464,0.51685 0.48,-0.48763 -0.227,-0.28512 0.497,-0.0403 0.699,1.45885 -0.674,0.50677 -0.021,0.68913 0.78,0.45237 -0.322,0.17833 0.436,0.63673 0.97,0.14105 0.844,0.70324 -0.107,0.63976 0.776,-0.16725 0.818,1.18683 0.669,-1.20597 -0.083,-0.84731 0.925,-0.17731 0.14,-0.65387 1.796,0.42919 0.433,-1.44273 2.436,-1.68554 0.781,0.41408 0.038,1.35911 0.958,-0.23676 0.374,2.08955 1.475,-0.0887 0.458,-0.83522 1.317,-0.0665 0.478,-0.57125 -0.224,1.22411 0.502,0.17429 1.674,-1.15862 -0.391,-0.76872 2.748,-0.79189 0.011,-0.67905 4.27,-0.55413 0.666,0.6045 0.388,-0.93899 0.659,10e-4 0.173,-0.87249 1.844,0.48662 -0.317,-2.42605 0.986,-0.60954 0.84,-2.52176 0.848,0.54707 2.104,-0.0312 1.519,1.57573 2.099,-1.09616 -0.242,0.88358 0.994,-0.11486 0.793,0.94907 0.186,2.34545 1.291,0.42415 0.469,-0.61356 0.978,0.82816 1.23,-0.19042 -0.394,0.59543 0.176,1.14754 -0.697,1.07097 1.499,0.42214 1.357,1.48606 0.767,0.24281 0.285,-1.22612 0.477,-0.0715 0.358,-2.1369 0.858,-0.39897 1.177,-1.61501 1.37,1.02462 1.323,-0.3496 0.404,-0.97324 0.55,-0.0413 0.6,0.58334 -0.115,0.69014 0.768,-0.0846 0.369,0.41005 0.456,-0.3889 0.727,0.65991 -0.273,-1.10321 0.67,-1.29866 2.519,0.83219 0.967,-4.49545 -0.379,-0.48057 0.752,-0.76872 0.765,-0.0675 0.149,-0.62867 -0.237,-3.20787 1.351,-1.51125 0.821,-0.3768 0.848,0.38385 0.678,-3.10107 0.972,0.41811 0.459,-0.51987 1.681,0.76167 0.011,-1.07198 0.483,-0.50073 -0.297,-0.75864 1.218,0.31434 0.162,-1.14452 0.683,-0.404 0.562,0.85838 1.616,0.0282 0.495,1.24728 1.581,0.23677 0.09,0.59543 0,0 -0.232,2.99528 2.103,1.46289 1.874,2.27795 0.144,0.76671 -1.767,1.00548 0.198,0.65789 -0.644,0.0353 0.188,0.67703 -0.463,0.67805 -0.403,0.0252 0.048,-0.56823 -0.407,0.50475 0.453,0.64178 1.278,0.38386 -0.297,1.09615 0.561,0.35766 -0.604,0.73749 0.357,0.32442 -0.605,0.0423 0.779,0.3899 -0.473,0.71835 -0.82,0.26799 -1.649,-0.70827 0.773,0.84428 -0.234,1.24729 0.241,-0.45136 0.34,0.37378 -0.799,1.84069 0.53,0.18236 -1.125,2.37064 -0.962,0.26598 -0.607,1.04981 -0.955,0.0907 0.041,0.71129 1.149,0.58435 -0.063,0.83521 -2.515,-0.13399 0.799,0.61356 -0.803,0.5108 0.145,0.49368 -1.728,-0.68913 -0.05,1.45281 0.404,0.28008 -0.582,0.60148 -1.023,0.12191 0.504,0.61759 -2.121,-0.63774 -0.601,0.30325 -0.262,-0.19344 0.356,-0.61155 -1.977,-0.23374 0.493,1.72383 0.635,0.23979 0.057,1.31075 -0.505,0.58737 -0.465,-0.78182 -0.115,1.8548 -0.505,-0.10578 -0.628,-0.23072 0.148,-0.30729 -1.355,-0.29217 0.743,1.08709 -0.37,0.57729 -0.515,-0.0151 -3.292,-1.61099 -0.638,0.46849 -0.867,-0.80398 -0.414,0.40199 -0.084,0.41811 -1.056,0.75361 -0.584,-0.46043 0.563,1.61099 -0.58,1.68856 -1.129,0.22367 -0.135,-0.37076 -0.792,-0.0171 -2.139,0.53599 -1.319,0.96619 -1.859,-0.0151 -0.005,0.46949 -1.228,0.56621 -0.481,0.94504 -0.089,1.06593 0.382,0.31535 -1.504,0.89062 0.296,0.35162 -0.299,0.18941 -0.45,-0.48259 -0.739,0.49266 -0.388,-0.36773 0.295,-0.77779 -0.372,0.31333 -1.579,-0.3899 -0.016,-2.16713 -2.05,-0.36773 -0.755,0.73648 0.763,1.32788 -2.163,0.89264 -1.63,-0.35766 -0.066,1.37725 0.687,0.89969 -0.616,0.13098 0.245,0.93898 -1.081,1.3843 0.11,1.55155 0.543,0.0181 1.203,1.47799 2.552,-0.32139 0.232,0.79693 1.854,0.58334 0.283,0.96216 1.306,1.11631 1.796,-0.48662 1.985,0.8876 0.485,-0.46748 1.698,0.11083 0.312,0.53901 0.587,-0.47755 -0.459,0.97727 -0.708,0.2287 -0.296,-0.34557 -0.787,0.59341 0.632,0.60954 -0.632,0.82312 -0.349,1.90921 1.893,1.7067 0.684,-0.43524 1.646,1.07399 0.708,2.21751 2.266,0.0766 0.81,1.67043 -0.197,0.55211 -0.918,-0.0272 0.353,1.14452 1.71,0.66192 -0.309,1.62107 1.194,0.69013 -0.011,0.95309 -1.451,0.0635 -0.094,-0.33147 -0.042,0.58737 -0.204,0.5511 -0.505,-0.003 -0.187,0.0554 -0.927,-0.0887 0,0 -1.5,-0.40703 -0.116,-0.63674 -1.144,-0.30527 -0.261,-0.52188 -0.965,-0.008 -0.679,-0.96921 -1.288,0.39796 -0.106,0.49468 -1.687,-0.9944 -1.527,-2.26989 -3.611,-0.89365 -1.441,-1.78629 -0.345,0.97727 -1.104,0.4705 -0.33,0.99541 1.157,0.71733 0.261,1.11732 -0.593,0.83622 0.576,0.19848 -0.251,0.44128 0.729,0.0856 -1.538,1.42359 1.192,1.3168 -0.55,1.72584 -1.211,2.03313 -0.636,0.32341 -0.143,0.86443 -3.028,-0.52289 0.569,-1.97872 0.896,0.005 -0.601,-0.7667 -2.523,1.40546 -0.772,-0.94 -1.121,0.35968 -1.078,-0.27606 -3.039,-1.63013 -0.652,0.0917 -0.107,0.79189 -0.735,-0.12191 -0.48,0.40502 -1.448,2.41597 -0.422,-0.97022 -0.802,-0.56621 -0.034,0.45237 -0.32,-0.50274 -0.767,0.0907 -0.491,-0.74756 -1.079,-0.2549 -0.871,0.69719 -0.47,-0.1078 0.918,-0.6176 0.98,-3.628 0.92,-0.41508 -0.009,-0.53801 -0.546,0.003 0.105,-0.61155 -0.396,-0.17026 -0.242,-2.94492 -2.258,0.89768 -0.153,-0.27706 -1.12,0.74958 -0.362,-0.57226 -0.92,0.38285 -0.519,-0.46446 -1.152,0.10982 -0.186,0.6176 -4.547,-0.1199 -1.046,0.31938 0.02,0.50576 -0.623,0.10378 -0.456,0.68711 -2.865,0.26094 -0.893,-0.82615 -1.098,0.0433 -0.872,-0.66092 -0.366,-1.58681 -2.773,-1.13343 0,0 0.053,-1.10624 1.577,-1.52132 1.455,0.0484 1.481,-0.78383 0.1,-1.50621 0.603,-0.6327 0.65,-0.009 0.926,-2.18728 0.845,-0.11284 0.401,-1.69058 -0.387,-0.82715 -1.925,0.31434 -0.15,-0.62868 -1.137,0.28311 -0.569,-1.07702 -0.878,1.36314 -0.388,-2.67994 -2.004,-1.29765 0.765,-4.37153 -0.562,-1.00649 -0.772,0.4846 -0.852,-0.64882 0.077,-1.69562 1.113,-2.03212 -0.328,-2.015 -1.447,0.22669 -0.055,1.35911 -3.357,-0.8342 -1.259,-1.90115 0.307,-1.65431 -0.711,-1.51024 -2.81,-0.97022 0.313,-0.49166 -0.698,-0.31736 -0.755,-2.9832 -1.238,-0.32743 -0.466,-0.94806 -2.131,-0.404 0,0 1.64,-3.78517 -0.544,-1.11832 1.58,-1.15459 -0.45,-0.8997 -0.623,-0.11183 -0.391,-1.08205 0.243,-1.04981 z"},{name:"Karnataka",id:"ka",path:"m 124.338,505.46021 -0.617,-0.44733 0.776,-0.16422 -0.063,-0.8604 1.544,-0.77275 0.48,-0.70223 0.476,0.96821 0.881,0.0413 1.521,-0.74857 0.512,-1.53442 -0.938,-0.17228 0.62,-0.86141 0.404,0.86745 0.379,-0.0181 -0.412,-1.05888 1.641,-3.03861 -0.711,-0.35364 -0.968,0.47151 -0.458,-0.38889 1.391,-1.25837 1.141,0.50879 -0.068,-1.30269 0.567,-0.8997 -0.205,-0.93495 -1.688,-0.57629 -0.027,-0.50476 -1.422,-0.24583 -0.407,0.51987 0.312,-0.51181 -0.538,-0.73446 0.051,-1.1828 0.369,-0.24886 0.389,0.56622 0.156,-0.64581 -0.554,-0.135 -0.079,-1.12941 -0.891,-0.14911 0.075,-0.95309 -0.652,0.58133 -0.327,-0.41207 0.683,-0.18639 -0.196,-0.9007 0.79,0.92891 0.32,-1.12336 0.758,-0.0786 -0.063,0.39998 0.572,0.23676 0.284,-1.11026 1.444,-0.57126 0.104,-1.2241 0.432,0.74655 1.118,-0.14407 0.474,1.77622 1.304,-0.51987 0.135,-0.67805 0.996,0.0504 -0.625,-0.72439 0.746,-0.8191 0.043,-0.88055 3.282,-1.21706 1.441,0.0192 -0.248,-1.88302 1.091,-0.48057 0.066,-0.60249 -0.842,-0.44329 0.238,-0.33752 1.924,-0.0121 0.034,0.3486 1.225,-0.50375 1.062,1.64625 1.016,0 -0.135,0.69014 0.684,0.0373 1.401,-0.74252 0.119,-1.76514 1.19,0.0494 1.035,-0.52289 0.759,0.28311 0.772,-0.47957 0.515,0.92992 1.629,-0.45438 0.114,-0.9672 0.706,0.10276 0.024,0.73447 0.719,0.40703 0.619,-0.20251 -0.049,-1.65431 -0.596,-0.0151 0.725,-0.57931 0.002,-0.68712 -1.057,-1.6664 0.714,-0.83722 -0.047,-1.16568 -1.129,-0.91884 0.15,-0.85738 -0.592,-0.16422 -0.131,-0.72741 0.78,-0.19646 0.414,-1.88201 0.878,0.4302 0.285,0.99642 0.96,-0.20352 1.367,1.13646 0.469,-1.15761 0.779,0.81405 0.529,-0.69215 0.134,1.39841 0.785,0.64883 2.583,-0.66294 0.506,0.53196 0.889,-0.79693 0.877,0.55916 0.264,0.96015 -0.072,-1.13243 1.508,-0.56823 0.659,0.96922 1.418,-0.42618 0.181,0.86343 0.616,-0.0262 0.552,-1.2634 -0.964,-0.12593 0.234,-1.3037 -0.827,0.0463 -0.06,-0.80197 0.926,-0.54304 -0.661,-0.0191 0.474,-0.61155 -0.546,-0.44733 -0.175,-1.14955 1.758,-0.20553 0.273,-0.88459 1.268,-0.35766 -0.062,-1.16265 0.781,-0.0373 0.001,-0.96115 1.038,-0.0242 -0.001,1.27348 0.863,-1.45483 1.02,1.77017 0.573,0.1743 0.159,-1.01455 0.617,-0.24079 -0.249,-0.98735 0.985,-0.11384 0.532,-0.86746 -1.061,-0.67301 0.067,-0.90271 1.3,0.65386 2.379,-1.03067 0.026,-2.60337 0.773,-0.14206 -0.16,-0.75159 0.445,-0.51584 -0.957,-0.41912 0.661,-1.51628 0.707,-0.0796 0.755,0.56923 0.186,-0.46546 0.52,0.69316 1.072,-0.008 -0.279,-0.93496 1.14,-0.47453 0.43,-1.41956 0.746,0.0645 -0.226,-0.76772 1.039,-1.27851 -0.101,-0.84126 1.616,-0.99742 0.517,0.51987 0.577,-0.38386 0.002,1.03772 0.845,0.269 -1.074,1.7198 1.624,0.0917 0.607,1.02866 0.938,-0.40804 -0.015,-0.62465 0.847,0.33953 0,0 1.11,0.2952 -0.81,1.70972 0.701,1.07298 0.059,1.15661 -1.148,1.00649 0.974,0.96115 1.129,0.37378 0.151,0.52592 -0.197,0.50576 -0.424,-0.25087 -0.15,1.209 -0.657,-0.11788 0.241,0.83219 -0.501,-0.0524 -0.482,1.20598 -0.497,-0.19243 -0.316,0.55916 -0.134,0.41509 1.287,0.40501 -0.083,0.37479 -2.338,1.22814 -0.218,2.41597 1.049,0.33349 0.243,0.55815 0.54,-0.71029 0.439,0.5229 0.867,-0.29319 0.04,0.66193 1.965,0.59442 -0.034,0.72036 -0.752,-0.18336 0.098,-0.48461 -0.258,0.59946 -0.617,0.134 -0.007,0.56521 -0.783,-0.21964 -0.013,0.54203 -1.307,0.0504 0.531,0.50879 -0.157,0.70222 -0.605,0.39595 -0.995,-0.35968 -0.368,1.80544 0.429,0.27202 -1.552,1.23318 0.386,0.24079 -0.812,1.03369 2.148,1.26239 0.77,2.12078 -0.963,2.15403 0.372,2.84517 -0.704,-0.0887 -0.296,1.50218 0.909,0.0564 -0.037,0.73648 -1.015,0.33852 0.343,0.5511 0.763,-0.2025 -0.109,1.3712 -1.522,0.41509 0.5,1.0357 -0.758,0.15516 -0.268,0.58132 -1.458,-0.16019 -0.097,0.3899 -1.189,0.12191 1.036,1.42158 1.22,0.50879 1.44,0.37176 1.732,-0.28613 2.033,0.83622 -0.027,1.10724 -0.53,-0.23676 -0.653,0.7657 -0.682,-0.11284 -0.286,0.39393 0.025,0.55614 0.46,0.0212 -0.568,1.41352 0.064,0.93395 0.476,0.26698 -0.391,1.59084 0.405,0.6186 -0.014,1.7742 0,0 -5.454,-0.80499 -2.208,0.37379 -1.622,0.9007 -0.915,1.47195 0.871,0.1884 -0.433,1.93137 1.711,1.64222 -0.184,0.7385 -0.728,-0.6045 -1.092,0.41408 -0.056,2.91167 -1.145,-0.13803 -0.032,0.3355 1.193,1.21202 0.715,2.46333 1.007,-0.11788 0.12,0.81406 0.68,0.0907 0.34,0.5773 -0.906,0.82212 0.78,0.59543 -0.01,0.97425 -0.536,0.13601 0.459,0.48158 -1.574,2.61647 -0.792,-0.11788 0.123,-0.51583 -0.967,-0.008 -0.395,0.4171 -2.2,-0.39796 -1.67,-1.34803 -0.475,0.42113 0.216,1.18784 -0.435,1.01455 1.342,0.40904 0.765,-0.2821 -0.329,3.46982 -1.432,0.53599 0.371,0.96821 -0.793,2.87338 0.828,1.60897 0.583,0.10075 0.893,1.1828 2.16,-0.21258 -0.62,0.71835 -0.046,0.98633 -0.596,-0.30325 -0.627,0.50375 -0.084,0.94805 1.486,1.13344 -0.528,0.47251 0.271,0.69316 2.34,0.0121 0.538,0.65286 0.623,-0.0846 0.143,-1.60595 0.842,-1.08709 1.67,0.57729 1.03,-0.43423 -0.033,1.19086 1.667,0.1471 -0.081,0.84932 0.594,0.82615 0.668,-0.43524 -0.852,-1.8004 0.223,-0.64278 1.187,0.32743 0.259,0.81305 0.87,0.009 0.087,2.61143 -2.317,-0.3093 -0.272,0.77174 -0.606,0.11284 -0.067,0.61155 0.946,-0.48662 0.12,0.32643 -1.45,1.73995 1.197,0.3365 -0.162,0.82514 1.151,0.008 -0.48,0.70525 0.413,0.58032 -0.744,0.63372 -0.03,-0.38487 -0.881,0.0242 0.114,-1.85279 -0.843,-0.91682 -3.478,0.71734 -0.549,-1.09213 -2.039,-0.23978 -0.322,-0.96921 0.241,-1.61301 -1.637,-0.35766 -0.098,0.50577 -0.954,0.14911 -0.162,0.60449 0.907,0.0826 1.005,1.33896 -0.919,0.91884 2.193,2.09761 0.114,0.60853 -0.502,0.0876 -1.023,1.70468 0.506,1.54953 0.395,0.21158 0.313,-0.83522 0.706,0.70324 0.737,-0.47554 1.493,0.134 -0.091,-1.42461 -0.803,-0.6186 0.809,-0.16422 -0.137,-0.92488 0.441,-0.37983 0.037,1.24325 0.547,-0.46042 0.138,0.42617 0.467,-0.72339 0.348,1.19691 1.182,-0.38386 0.274,0.68006 0.826,-0.4302 1.362,0.2277 -0.332,0.77476 1.021,0.0474 -0.161,2.61646 0.695,-0.0846 0.092,-0.58435 0.522,0.45539 0.154,-1.25535 0.762,0.59141 0.828,-0.58536 0.537,0.3496 0.324,-0.16926 -0.55,-0.43624 0.809,-0.44028 0.442,-0.0363 -0.136,0.54505 0.666,-0.19746 0.276,0.6186 0.086,-1.24527 1.374,-0.48259 -0.051,-0.49669 1.082,-0.53297 -0.447,-1.03671 0.25,-0.56723 1.438,0.0796 0.515,0.73345 1.148,-1.15156 0.243,1.23519 -0.745,0.2831 0.044,1.30169 0.444,-0.005 0.406,-0.89566 1.102,0.18941 0.07,-0.73145 1.516,0.98937 0.098,1.37926 -0.697,0.93798 0.512,0.50173 -0.084,0.55715 -0.865,-0.0816 -0.12,0.4574 0.469,0.68309 1.57,-0.28815 0.1,0.54506 0.7,0.15616 -0.224,1.28859 0.93,-0.66394 3.414,0.19545 -0.746,4.80576 0.884,0.48965 -0.636,0.26497 0.508,0.35262 0.695,-0.33146 0.241,0.44632 0.749,-0.20553 1.027,1.12638 0.729,-0.94402 0.457,0.80499 -0.184,1.24425 -0.581,0.36573 0.589,0.66091 -1.263,0.79391 0.402,0.47957 -0.545,0.33751 0.056,0.62163 -1.11,0.45639 0.133,1.46793 -0.738,-0.11486 0.275,1.46087 -1.203,0.11788 -0.689,-0.70726 -0.886,1.73994 -1.298,-0.005 -0.428,2.03715 0,0 -2.093,-0.37478 -1.548,-1.55457 -0.666,-0.0756 -0.281,1.08406 -0.42,-0.004 -0.75,-1.15459 -0.435,0.7657 -0.326,-0.17833 0.528,-0.73245 -0.35,-0.48057 -2.781,0.95812 0.306,1.00952 -1.425,2.63964 -0.578,-0.20956 -0.533,0.52994 -0.504,-0.54002 -1.339,0.35666 0.157,0.78484 -0.582,1.35407 0.177,1.09314 0.583,0.15515 -0.649,0.67402 1.043,-0.19042 -0.107,1.47699 -0.34,1.17273 -1.279,1.50318 -1.518,0.46849 -0.095,1.27851 5.457,0.74958 0.881,1.32285 -1.654,2.04924 -0.607,1.53744 -3.686,0.12292 -0.157,1.20799 -0.505,-0.269 0.073,1.05888 -0.775,1.89308 -1.251,-0.60147 -0.699,0.42415 -0.864,-0.84327 -0.902,-0.0877 -0.308,0.39997 -2.601,0.44129 0.136,1.076 -0.789,-0.26195 -0.316,-1.11429 -0.716,0.26598 0.195,-0.41106 -0.57,-0.40803 -0.663,0.0413 -0.276,0.76872 -1.254,-0.38788 -1.49,2.97816 0.469,0.90473 -0.285,0.58435 -0.435,-0.48562 -1.471,-0.28512 -3.897,0.009 -0.412,-1.29161 -0.758,-0.58939 -1.106,0.91783 -0.584,-0.0897 0,0 -0.566,-0.89365 0.471,-0.34255 -0.235,-0.77678 -1.521,0.48561 -1.318,-1.56061 -1.12,0.0746 -0.722,-1.36415 -1.59,0.27001 -0.003,-2.55803 -2.375,1.01354 -2.464,-0.37278 -1.096,-0.93294 -0.517,-1.86185 -1.73,0.19444 -0.323,-0.81909 -0.82,0.19545 -0.572,-1.09817 -1.219,-0.17933 -1.97,-2.90361 -1.331,-0.005 0.047,-1.72382 -1.168,-0.86343 0.021,-0.95712 1.17,-0.18034 -0.168,-0.78686 -1.542,0.8725 -0.125,-0.73447 -1.125,-0.59946 -0.09,-0.98634 1.068,-0.45136 -1.071,-0.56823 -1.126,1.05183 -0.449,-1.34098 -0.885,0.17329 -0.339,-0.3496 0.161,-0.92388 -1.351,-0.46042 -0.063,0.67401 -0.739,0.13602 0.039,-1.17374 -0.891,0.11788 0.106,-0.29318 -0.574,-0.15012 0.499,-0.65689 -0.342,-0.6448 -2.621,0.77376 0,0 -0.965,-2.10365 -2.634,-10.6573 -0.512,-6.16488 -1.337,-5.02237 -0.768,-1.72786 -0.809,-0.39594 -0.627,-1.24728 -0.64,-3.47486 -0.611,-0.87048 -1.843,-6.03994 0.826,-0.61357 -0.599,-0.48662 -0.181,0.68611 -0.971,0.0302 -0.313,-1.75002 -0.524,-0.54808 0.32,-0.28814 -0.384,-1.61905 -0.669,-0.71633 -0.622,0.65084 -2.291,-1.75103 0.587,-0.13299 0.157,-0.89768 -0.396,-0.0121 -0.308,-1.05989 0,0 0.879,-0.538 0.754,0.24986 -0.068,-0.91279 0.831,0.64278 1.22,-0.98231 -0.176,-0.52289 0.851,-1.06593 -0.502,-1.21605 0.235,-1.02664 0.676,-0.8876 -0.318,-0.85033 -1.029,-0.74857 1.761,-0.76671 -0.278,-1.61602 -0.957,-0.46446 -0.003,-1.18481 -0.548,-1.00952 0.647,-0.7939 -0.69,-0.86645 0.298,-0.95108 -0.278,-0.97123 -0.496,-0.26799 -0.384,0.38083 -0.483,-0.69517 -0.35,0.62969 -0.986,0.0383 z"},{name:"Kerala",id:"kl",path:"m 139.851,568.07111 2.621,-0.77376 0.342,0.6448 -0.499,0.65689 0.574,0.15012 -0.106,0.29318 0.891,-0.11788 -0.039,1.17373 0.739,-0.13601 0.063,-0.67401 1.351,0.46042 -0.161,0.92388 0.339,0.3496 0.885,-0.17329 0.449,1.34098 1.126,-1.05183 1.071,0.56823 -1.068,0.45136 0.09,0.98634 1.125,0.59946 0.125,0.73446 1.542,-0.87249 0.168,0.78686 -1.17,0.18034 -0.021,0.95712 1.168,0.86342 -0.047,1.72383 1.331,0.005 1.97,2.90361 1.219,0.17933 0.572,1.09817 0.82,-0.19545 0.323,0.81909 1.73,-0.19444 0.517,1.86185 1.096,0.93294 2.464,0.37278 2.375,-1.01355 0.003,2.55804 1.59,-0.27001 0.722,1.36415 1.12,-0.0746 1.318,1.56061 1.521,-0.48562 0.235,0.77678 -0.471,0.34255 0.566,0.89365 0,0 0.028,0.77175 -0.937,0.0191 -0.626,0.84932 -1.093,0.39393 -0.564,-0.61054 -0.946,0.60853 0.3,2.24067 0.794,-0.31837 0.897,0.63875 0.268,-0.30023 1.606,0.53699 0.795,1.1153 1.279,0.74253 0.601,-0.10579 0.042,1.26642 -1.963,1.32285 0.133,1.07399 0.73,-0.48259 2.834,0.36572 1.547,-0.97626 0.599,0.48057 -0.72,1.37423 0.996,0.49569 -0.034,1.57572 1.159,0.10881 -1.799,0.23475 -1.201,2.28802 3.525,1.33091 0.479,1.15459 1.002,0.16624 0.193,0.62061 -0.879,2.03616 0.358,0.97727 -1.416,0.0655 0.518,0.88056 -0.469,3.62598 0.67,1.17675 -0.412,1.37222 0.395,0.37478 0.539,-0.26497 -0.042,0.48965 0.904,0.9007 1.367,0.34355 1.418,-0.84125 0.279,-0.79492 2.326,-1.29463 1.239,0.12795 -0.16,0.73446 0.755,1.10926 -0.084,0.70525 0.71,0.28411 -0.433,1.87596 -1.507,0.56621 1.262,1.53845 0.229,1.42259 -0.509,0.22467 -0.745,1.63416 0.514,0.36068 -0.309,0.73346 0.524,0.55312 -0.506,0.18336 -0.033,1.23821 -0.383,0.13098 -0.796,2.32832 0.922,0.0393 1.237,0.8332 1.032,-0.59644 0.429,0.63371 0.337,-0.67703 0.202,1.46087 0.957,0.6317 -0.37,0.97324 -0.928,0.41811 -0.48,2.19131 -0.569,0.0101 -0.362,0.77577 0,1.74197 -0.632,0.62968 0.317,0.76771 -1.17,1.15762 -0.288,1.1022 -1.045,0.5239 1.005,1.37523 0.005,0.66293 0.508,-0.0353 0.801,1.23318 -0.593,1.77118 -0.798,0.86342 -0.444,-0.0544 2.299,4.24055 -0.369,0.76469 -1.278,0.16926 0.481,1.17877 -1.563,1.25333 0.52,1.39941 -0.79,-0.22165 -0.533,0.52692 0,0 -2.545,-1.84472 -7.182,-9.55913 -1.791,-1.40244 -0.576,-2.46232 -3.785,-8.43779 -2.105,-11.67991 0.332,-0.0887 0.889,1.69562 1.359,1.45281 0.002,2.57617 0.617,0.4302 -0.692,3.28948 0.546,0.39997 0,-0.41509 2.483,-0.11183 -1.797,-0.73749 0.296,-0.96216 -0.186,-0.83219 -0.39,0.0645 0.233,-1.05082 -0.652,-0.14206 -0.11,-3.43153 -0.779,-1.16366 -0.343,0.11183 0.245,0.6448 -0.349,-0.10176 -1.448,-3.00133 0.314,-1.05283 -1.233,-1.44274 0.791,3.53531 -0.407,0.0826 -2.611,-8.59193 -3.96,-8.7753 -1.099,-4.8249 -2.552,-7.15122 -1.111,-2.0301 -1.367,-0.6176 -1.57,-4.37959 -2.872,-3.3469 -1.041,-0.45841 -1.873,-3.13433 -0.738,-0.3899 -0.611,0.40099 -0.413,-1.92231 -4.361,-8.65742 -2.225,-5.48985 z"},{name:"Lakshadweep",id:"ld",path:"m 102.28,662.9068 -0.04,0.46949 -0.372,0.39998 -0.373,0.005 -0.268,-0.10477 -0.011,-0.12997 0.116,0.10579 0.36,-0.0292 0.308,-0.18236 0.28,-0.53397 z m 12.194,-38.13376 -0.076,0.91682 -0.128,0.0887 -0.134,-0.31938 0.116,0.0181 0.087,-0.13601 0.135,-0.56823 z m -27.707,-0.68409 0.081,0.24683 -0.122,-0.0413 0.041,-0.20553 z m 27.905,-0.41509 0.087,0.30225 -0.064,0.25288 -0.023,-0.55513 z m -21.329,-8.97579 0.151,0.11183 -0.006,0.21964 -0.704,0.44833 0.559,-0.7798 z m 21.695,-5.20775 -0.029,0.0836 0.534,0.0594 -0.622,0.21964 -0.227,-0.0826 -0.011,-0.19545 0.355,-0.0846 z m -31.522,0.0363 0.343,-0.62868 0.11,-0.4564 0.134,-0.1481 0.122,0.006 -0.709,1.22713 z m 2.483,-2.69103 -0.064,0.0474 0.058,0.1602 -0.14,0.0181 0.029,-0.2015 0.117,-0.0242 z m 0.738,-0.15414 -0.273,0.21258 0.029,-0.11183 0.244,-0.10075 z m 8.478,-3.90909 0.029,0.17832 -0.268,0.36774 -0.104,-0.13097 0.018,-0.17833 0.325,-0.23676 z m -13.159,-1.68454 0.029,0.0534 -0.087,-0.0353 0.058,-0.0181 z m 14.386,-0.9551 -0.25,0.90775 -0.354,0.79492 0.349,-1.29968 0.255,-0.40299 z m 4.39,-5.08887 0.192,0.22568 0.052,0.33852 -0.082,0.0836 -0.122,-0.5108 -0.105,-0.0836 0.065,-0.0534 z m -17.031,-2.20944 0.058,0.11284 -0.087,-0.0292 0.029,-0.0836 z m 11.048,-2.24672 0.053,0.30326 -0.245,0.24381 0.192,-0.54707 z"},{name:"Madhya Pradesh",id:"mp",path:"m 209.826,253.29481 1.069,0.35564 0.444,-1.01354 1.45,-0.2428 0.804,1.16365 0.756,-0.17429 0.521,0.80499 2.409,0.94906 1.951,-0.27202 1.179,-0.72742 0.159,0.49065 0.379,-0.31031 0.53,0.6579 0.943,-0.0222 1.12,1.42863 0.817,-0.20453 0.925,0.38991 -0.214,0.79995 1.157,-0.51383 0.261,1.73894 -0.545,0.85436 0.245,-0.19344 0.139,0.73548 0.473,-0.0161 0.845,1.13343 -0.261,1.10724 1.639,0.26396 -0.199,0.64782 -0.637,-0.0161 -0.21,1.29061 1.193,0.41509 -0.379,0.23071 0.229,0.44632 -0.686,0.0957 -0.215,0.92488 -0.342,-0.35565 -0.632,0.48259 0.419,0.79794 -0.767,-0.0322 -0.115,0.8604 -0.786,0.0464 0.488,0.94704 -1.215,0.36976 1.267,1.33997 -1.232,1.04679 -0.309,2.04421 -1.113,0.78585 0.132,1.05787 -0.755,0.22769 0.32,1.42964 -1.06,-0.72137 -0.26,0.27807 0.49,0.0695 -0.037,0.36874 -1.543,1.17172 1.351,1.73693 -0.128,1.16164 -2.683,0.70827 -0.595,0.66193 -0.837,-0.54506 -0.575,0.57629 -1.987,-0.41711 -0.65,0.70424 -0.542,-0.27706 -0.432,0.72036 0.252,1.28456 -0.907,0.67905 -0.624,-0.15011 -0.362,1.2503 -0.728,0.60853 0.749,0.88458 -0.487,0.59644 0.777,0.30225 0.197,1.20396 0.905,0.65588 -0.26,0.5239 1.279,0.6055 -0.589,0.36069 0.515,0.57225 -0.996,-0.0403 -1.415,0.9672 -0.005,2.06537 -3.394,2.72427 -0.033,0.57025 0.946,1.01757 0.238,1.5183 1.007,1.85278 -0.2,2.5127 -0.82,0.81607 1.044,1.07399 -0.057,0.66394 1.969,1.41856 -0.732,1.29262 1.123,1.24426 1.154,-0.50879 1.478,-2.21548 1.53,0.84932 1.898,2.57717 0.623,0.24382 0.698,-0.44532 0.286,0.33449 0.301,-0.44229 0.658,1.8004 0.457,-0.69114 1.368,-0.29419 0.605,-1.79839 1.237,-1.20597 0.367,-2.02003 -1.587,-0.58636 0.11,-0.78484 0.354,0.37579 0.746,-0.28713 -1.772,-3.29049 -2.195,1.075 -0.574,-0.27404 -0.197,-1.26945 0.677,-1.01958 -0.164,-2.09761 0.335,-0.46244 -0.337,-1.07198 -2.011,-0.94805 -0.308,-0.96821 -0.662,-0.47755 0.416,-2.23564 -0.937,-0.84226 -0.598,-3.72573 -1.505,-0.81809 -0.893,0.54002 -0.559,-0.41912 0.277,-0.35967 0.554,0.25892 0.526,-0.71532 0.169,0.4574 0.52,-0.0564 0.343,-0.46445 -0.342,-0.84529 1.069,0.25691 -0.316,-1.01656 0.57,0.0836 0.317,-0.57931 0.526,0.24583 0.505,-0.87149 0.692,-0.0876 0.327,0.43927 -0.676,0.58032 -0.264,-0.37681 0.029,0.74555 1.07,0.2146 0.097,0.59845 1.062,-0.12594 -0.445,-1.26138 1.461,-0.41106 -1.211,-0.0796 -0.636,-0.68409 0.149,-0.86847 0.518,0.57025 1.535,0.2428 0.332,0.26296 -0.667,0.18739 0.428,0.3214 0.479,-0.806 -0.604,-0.99541 0.998,-0.33247 -0.035,-0.75966 0.754,-0.0544 0.136,0.41912 0.291,-0.42819 0.233,0.66394 -0.534,0.2418 0.404,0.94604 -0.679,0.76973 0.542,0.43121 0.649,-0.24482 0.385,1.45986 -1.044,0.56218 -0.758,-0.54606 0.81,-0.0423 0.381,-0.53498 -1.561,0.29117 -0.775,0.82413 0.12,0.45942 -1.079,0.40703 -0.182,0.39897 0.595,-0.0514 -0.126,0.66998 0.756,0.96921 0.727,-2.6749 1.07,0.2962 0.528,-0.42214 0.36,1.50117 -0.615,0.52189 -0.671,-0.27102 -0.354,0.67099 -0.331,-0.23978 -0.084,2.08149 1.601,-1.25635 0.994,0.56218 -0.024,-0.87652 -0.492,-0.25893 0.708,-0.74353 0.149,0.66696 0.928,0.52189 -0.667,0.90775 -0.059,1.00548 0.446,0.11587 0.863,-1.26038 0.756,0.65789 -0.263,0.47453 0.447,0.76268 1.049,-0.16019 -0.262,-0.57125 0.378,-0.20352 0.451,0.86544 0.67,-0.0605 0.107,-0.5652 -0.62,-0.17531 0.46,-0.29217 0.488,0.17832 0.019,0.72238 0.903,-0.25993 0.237,-0.43021 -0.748,-1.05485 -0.109,-1.17574 1.235,1.09615 0.301,-0.31131 -0.374,-0.3627 0.23,-0.9944 -0.629,0.25187 -0.467,-0.65789 -0.593,0.43725 0.015,-0.9007 0.724,-0.69518 1.072,0.16624 -0.317,0.90473 0.464,0.66495 0.303,-0.67099 1.002,0.81406 0.881,-0.57226 0.691,0.31434 -0.653,0.0202 -0.673,1.02966 0.328,0.29016 -0.693,0.0876 -0.539,0.89264 0.32,1.31579 0.335,-0.59341 0.333,0.73144 0.781,-0.62364 -0.164,0.88257 0.614,0.31434 1.584,-2.19635 0.506,0.70122 0.274,-0.17228 -0.103,0.54002 3.093,-0.28815 2.309,1.05082 -0.173,-0.80801 0.511,-0.39192 -0.522,-2.0835 1.157,-0.38789 0.231,0.54506 0.61,-0.89264 1.134,0.0756 0.502,-1.72887 1.31,-0.29418 0.837,0.404 1.352,-1.04981 0.126,-0.75562 1.074,0.26195 0.223,-0.55312 1.149,0.96216 -0.14,2.284 1.548,1.19186 0.44,-0.12694 0.517,1.59588 -1.516,0.67804 -1.766,2.65476 1.04,0.62666 0.884,-0.52994 0.488,0.37781 -0.343,-1.11127 1.568,-0.56319 0.618,0.86544 0.502,-0.0141 0.121,-1.02462 -0.499,-0.29419 0.698,0.0282 0.71,0.77275 0.399,-0.5501 0.928,0.44532 -0.255,-1.92432 0.791,0.74051 -0.65,0.43725 1.151,0.69417 0.481,-0.17027 -0.12,0.63976 1.123,-0.40904 1.02,0.23475 0.001,-0.5229 -1.062,-0.31635 0.002,-0.5773 -0.539,-0.33045 2.093,-0.21561 0.589,0.83723 0.179,-1.90921 0.874,-0.0675 0.563,0.81809 -0.836,0.84932 0.119,1.21806 -0.921,0.73749 0.45,0.95007 -1.218,0.61054 0.255,0.63271 0.685,0.2287 1.045,-0.33146 0,0 0.319,0.21459 -0.057,-0.39594 0,0 0.827,-0.36472 0.385,1.08206 1.289,-0.15617 -0.152,-0.50576 1.4,0.0474 1.173,1.39236 0.607,-1.53643 0.786,0.54909 -0.305,0.12795 0.59,-0.12292 -0.228,-1.41553 1.254,-1.68353 -0.333,-0.85939 0.49,-1.44072 0.78,0.0403 0.173,1.15157 -0.035,-1.09515 0.355,-0.20654 1.283,1.14351 0.816,-0.24281 0.17,0.537 -0.784,0.0615 1.734,0.76066 0.5,-0.7385 -0.727,-0.70222 0.472,-0.35263 0.612,0.2015 -0.316,-1.00548 1.19,-0.2015 0.322,0.63674 0.779,0.19948 -0.562,0.53901 0.19,0.83824 0.325,-0.51987 0.318,0.44935 -0.798,0.54304 0.221,0.44128 1.137,-0.43927 0.486,0.83219 1.057,-0.11384 1.189,0.89264 0.841,-0.21359 1.188,0.61457 0.259,-0.38889 0.284,1.82055 -0.327,0.8876 1.313,1.43165 0.957,-0.46445 2.247,1.35105 0.988,0 0.765,-0.74555 -0.355,0.45942 0.638,0.53498 -0.421,-0.0191 -0.345,0.98735 0.856,0.25187 -0.299,-0.54002 0.488,0.007 -0.039,-0.35364 0.364,0.29218 0.111,-0.49367 -0.287,2.44922 0.484,0.0816 0.216,-0.46748 0.692,0.37882 -0.052,1.29866 0.75,-0.23172 1.662,0.59845 -0.158,-1.98477 0.643,-0.51785 0.346,0.65386 1.457,-0.0101 0.226,0.60953 2.694,-1.11832 0.795,0.57025 -0.016,0.72539 1.415,-0.0322 -0.056,1.05788 0.759,10e-4 0.093,1.08608 -1.146,0.25792 -0.701,-0.33952 0.065,0.98835 0.438,0.31233 -0.616,2.64065 1.118,0.27907 0.075,1.8548 -0.298,1.29564 -0.48,0.29621 -0.138,1.93742 -1.037,-0.44733 -0.282,0.54405 1.068,1.24123 1.211,0.0665 -0.508,1.29765 1.158,0.37278 0.219,0.96619 0,0 -1.249,0.93596 -1.917,0.33046 -0.094,1.17776 -1.383,0.77175 -1.227,-0.0282 0.359,0.6861 -0.592,0.2277 -1.177,-0.62264 -2.758,0.17732 -1.527,-0.41811 -0.61,0.34356 -0.563,-0.57428 0.097,-0.48259 -0.869,0.75764 -2.449,-0.0141 -0.935,-0.97627 -1.047,0.23576 -0.717,-0.46144 -1.33,1.11631 -1.471,0.28512 -1.331,-0.65487 0.082,-0.42517 -1.285,-1.52837 -1.069,0.42718 -0.253,1.22209 0.672,0.52491 0.191,1.36818 0.72,0.39292 0.277,0.74656 -0.925,1.3984 -0.625,-0.0151 -0.221,1.39539 -0.69,0.26094 0.154,0.77073 0.599,0.10176 0.028,0.99742 0.443,0.37781 0.551,-0.94301 0.807,0.1884 0.899,-1.00851 1.436,0.49468 0.472,0.78887 1.867,-0.47453 1.251,2.72025 0.835,-0.23677 -0.031,0.81205 0.653,0.22971 1.105,-0.45237 0.259,0.95511 0.564,-0.13702 1.006,0.83219 0.075,0.93294 -0.984,1.29866 0.18,1.95959 -0.736,0.86644 -1.021,-0.29721 -0.901,0.83723 -1.8,0.0524 -0.411,0.83925 0.456,1.91021 -1.68,0.95914 -0.076,0.54908 -1.821,0.39595 -0.178,0.89164 0.49,1.53945 -0.789,0.91279 0.338,1.42964 -0.465,0.35363 -0.368,-0.63976 -0.333,0.60349 -1.057,0.40099 -0.164,1.43165 -0.526,0.10579 -0.163,0.57427 -2.025,-0.0222 -0.821,1.05988 -0.875,-0.0151 0.209,0.60349 -0.494,-0.27001 -0.583,0.86141 -0.373,-1.45281 -1.169,-0.43121 -0.397,0.96619 -0.596,-0.40199 -1.195,1.08507 -0.802,-0.8735 -1.467,1.11329 0.08,3.32575 -0.61,1.08003 -1.366,0.39696 -0.076,2.18526 -0.941,0.40904 0.688,0.40199 -0.096,0.80096 -0.747,0.0715 -0.27,-1.2372 -0.831,-0.13904 -1.362,3.57964 -0.572,0.0927 0.379,0.47856 -0.102,2.956 -0.429,1.29463 -1.428,-0.23676 -0.512,1.04175 -0.194,2.82099 0.439,2.58625 -1.542,3.18167 0,0 -1.327,0.13501 -2.254,-1.64122 -0.778,-0.10578 -0.166,0.68107 -0.775,-0.0987 -0.3,-0.69618 0.466,-0.69316 -0.852,-1.86487 -2.31,-2.23766 -1.508,-0.31635 -1.534,0.61256 -1.075,1.1828 -1.466,0.44834 -1.197,-0.49871 -0.43,0.72942 -1.23,-0.14608 -2.605,-1.61401 -1.783,1.02361 -2.32,0.29218 -1.006,-2.93081 -1.524,-0.3899 -0.441,0.38083 -0.956,-0.0977 -2.519,-1.01656 -0.184,1.64927 -1.509,-0.21963 -1.25,1.3843 -1.645,-0.0524 -0.316,-0.3889 -1.7,0.59443 0.306,0.72338 -0.49,0.12292 0.758,0.9279 -0.184,0.59342 -0.755,-0.29722 -0.334,0.35162 -1.993,-0.0937 -0.26,0.49468 -0.539,-0.60147 -0.559,0.65789 -2.824,-0.50072 -0.383,-0.64984 -1.214,-0.28713 -1.643,0.60248 -0.157,-2.25982 -0.901,-0.3768 -0.389,0.91078 -0.506,-0.27706 -0.684,0.4312 -0.795,-0.51583 0.065,0.53296 -1.848,0.27001 -0.243,1.3571 -4.827,2.5137 -1.191,0.20755 -1.727,-0.7788 -0.124,0.48461 -0.911,0.11385 -0.336,0.47251 -0.599,0.12695 -0.296,-0.85537 -0.5,0.57629 -0.34,-0.49267 -1.035,-0.004 0.068,0.59745 -0.426,0.0564 -2.039,-0.29822 -0.371,-1.78327 -0.649,-0.36068 -0.447,-1.35509 0.849,-0.52994 2.292,0.6045 0.84,-0.29318 -0.756,-0.44834 0.007,-1.45281 -0.611,-1.66841 -1.396,-1.58984 -3.961,0.19647 -0.065,0.86947 -1.226,0.14306 -0.36,0.53901 -0.752,-0.75058 -0.287,0.31232 -1.788,-0.21359 -3.584,2.7545 -1.025,-0.32039 -0.39,0.49469 -0.8,-0.10075 -0.157,1.29362 -0.521,0.39494 0.604,0.7385 -0.159,0.52692 -3.342,2.95902 0.765,1.18582 -0.79,2.01902 -2.846,-0.0766 -0.726,1.82559 -1.598,0.84327 -1.981,0.0453 -0.411,-0.43423 -1.873,0.22467 -1.228,-1.79838 1.107,-0.13702 0.123,-0.39393 -0.593,-1.12135 0.31,-0.47251 -1.267,-2.58423 -0.969,0.47856 -1.751,-0.92992 -1.688,-0.12695 -4.494,0.43424 -1.351,-0.33046 -1.272,0.50677 -1.669,-0.48864 -1.465,0.25288 -0.775,-0.45639 -1.245,0.31434 -0.048,-0.59342 -1.67,0.1068 -2.192,-1.09717 -1.202,-2.37366 -3.262,-1.47296 -2.32,0.4433 -4.86,-1.612 -0.137,-0.8201 -0.861,-0.1884 -0.158,-1.81652 0.498,-2.29508 -0.713,-1.03369 -0.937,-0.3768 -0.055,-1.25232 -1.208,0.14407 -0.705,0.9269 -1.1,0.26497 -0.259,0.71633 -1.865,0.22971 -1.143,-0.64279 0,0 0.164,-0.73245 -1.175,-0.65688 1.738,-1.60898 -0.546,-0.42717 -0.511,0.1753 -0.156,-2.6074 -0.984,-0.20452 0.331,-0.49267 -0.679,-0.95309 0.268,-1.68857 0.837,-0.25892 0.467,0.89163 1.189,0.23475 0.329,-1.03571 0.424,0.20654 0.648,-0.941 0.758,0.12593 -0.841,-0.87652 -1.034,-0.0907 -0.289,-0.92388 -0.086,0.76469 -0.537,0.27203 -0.352,-0.55715 -0.445,0.81406 -0.412,-1.06694 -0.528,0.0504 0.15,-0.97324 -0.886,0.40199 -0.173,-0.39897 0.672,-0.96518 1.812,0.75965 2.345,-2.89252 2.488,0.0282 0.395,-1.98175 1.588,-2.90864 -0.575,-1.48908 -1.069,0.56117 -0.803,-0.76771 -0.427,-0.72036 0.611,-0.34859 -1.006,-1.88402 0,0 1.432,-1.12336 2.535,0.52894 0.7,-0.98735 1.305,-0.29016 1.279,-1.29161 0.971,0.15415 0.631,-0.39696 0.002,-0.4705 -1.062,0.22064 0.567,-0.4443 -0.439,-0.67704 -1.149,0.28411 -1.557,-0.93999 -0.386,0.42012 -0.736,-1.05585 1.098,-1.11933 0.068,-1.02362 0.825,-0.8876 0.865,-0.0695 0.962,-0.89869 0.69,0.0736 1.075,-1.0881 0.375,0.32039 0.89,-0.46043 1.269,-1.57371 0.705,-0.17027 -0.672,-1.20093 0.689,-1.19187 -0.73,-3.18672 0.328,-1.41855 1.5,-2.15705 -2.341,-4.22343 0.517,-0.46446 -0.242,-0.64379 -0.515,-0.43725 -2.447,-0.0453 0.646,-0.78584 0.07,-1.26139 1.489,-2.20541 -0.834,0.12392 -0.03,-0.67301 -0.793,0.17934 -1.403,-0.63473 0.938,-1.00649 -0.184,-0.97324 0.882,-0.3224 -0.139,-0.59946 0.704,-0.80599 -0.875,-0.37076 0.503,-2.49154 1.958,3.2391 1.047,-0.11687 0.404,-0.93294 0.789,-0.17631 -0.135,-1.02161 0.562,-0.001 -0.276,-1.00045 -1.886,0.20553 -1.223,-0.59845 -0.203,0.47151 0.147,-1.39942 -0.676,-1.74095 0.476,-1.05888 0.437,0.86342 0.366,-0.29519 0.592,0.49367 0.149,0.84529 2.581,0.75361 0.271,-0.52491 1.309,-0.16422 -0.066,-1.76513 1.019,-0.60853 -0.11,-1.24527 3.903,0.0615 0.125,0.40904 -0.682,0.43121 0.388,1.00448 -0.495,1.44978 -0.795,-1.76513 -0.2,0.34255 0.56,0.89667 -0.662,0.77376 1.043,0.46748 0.308,-0.40602 2.056,-0.13199 -0.149,0.66697 -2.331,1.16869 -0.561,-0.9279 -1.079,-0.13098 0.472,-0.84428 -0.555,0.13098 -0.319,-0.46144 -0.144,0.59443 1.059,1.0891 -0.952,0.62969 -0.438,0.96618 0.658,1.05485 1.053,-0.23777 3.865,0.91078 2.722,-0.67905 0.658,0.79088 3.063,-1.76312 1.656,0.806 -0.243,1.34703 0.453,0.42516 -0.432,0.91682 0.214,0.40804 0.525,-0.39796 1.129,0.95611 -0.226,0.44531 0.386,0.43222 -0.711,0.54808 0.434,0.39595 -0.059,0.83622 -1.292,0.85738 -1.175,-1.29564 -0.888,1.07802 0.137,0.43927 -0.594,0.0937 0.231,1.31983 0.569,0.85738 0.965,0.16623 0.328,1.31277 -1.117,0.58737 -0.628,1.8679 0.686,0.0141 0.279,0.67099 0.967,-0.0363 -0.042,0.82514 -1.134,0.30729 -0.368,1.47296 -1.29,0.66293 -0.654,-1.48001 -0.721,0.77375 -1.065,0.18236 -0.354,-0.70726 -1.101,-0.59745 -1.038,1.56162 -0.173,1.37524 2.179,1.39538 0.326,0.42315 -0.421,0.35665 0.554,0.58636 1.45,-0.0363 0.684,0.94705 0.062,-1.344 0.637,0.005 0.236,-0.89768 -0.649,-0.43423 0.088,-0.6176 0.993,0.32139 0.571,0.82917 0.359,-0.46949 1.391,-0.48763 0.376,0.25288 2.035,-1.10925 -0.327,-2.12179 1.816,-1.15459 1.837,-0.45136 -0.28,-2.32329 0.694,-1.0891 -0.24,-0.95612 0.889,-1.06391 0.434,0.47352 -0.242,0.60148 0.438,1.56464 1.406,0.0252 0.924,-0.8725 1.833,1.06291 0.192,-0.44934 0.62,0.23374 0.35,-0.3355 1.287,1.56263 1.011,-0.39695 -0.292,-0.46245 0.661,-0.66998 -0.195,-0.45136 0.543,0.17027 0.049,-0.47554 1.604,-0.51181 0.2,0.83421 -0.593,1.27347 0.564,0.50577 1.128,-0.0151 0.965,1.18884 1.149,-0.42718 0.92,0.18035 0.339,-1.32386 0.593,-0.404 -1.471,-1.49009 -0.712,-1.55658 0.233,-3.00335 -0.769,-1.50419 1.081,-0.34558 0.28,0.55514 0.697,-0.42114 0.037,1.28758 1.061,0.61861 0.757,-0.39293 0.638,-1.17272 0.384,0.0524 0.301,-1.00045 -0.11,-1.67345 -0.686,-1.57976 -1.145,-0.48057 -0.424,-0.77981 -0.886,0.43121 -1.3,-0.0826 -0.957,-1.60494 0.63,-0.47151 1.986,-0.22165 0.468,-0.53297 -0.734,-0.34758 0.147,-0.66697 -0.621,-0.0675 -0.771,-2.0966 2.917,-1.612 1.749,0.50879 0.779,-0.25792 1.154,-1.03369 1.94,-0.12795 0.849,0.81909 2.003,-0.68107 -0.163,-1.73491 0.571,-0.11284 -0.243,-0.77073 -1.188,-1.05485 0.464,-1.12437 -0.741,-0.12392 0.522,-2.0291 -1.174,-0.54405 -0.467,0.29822 -1.313,1.16366 -0.316,1.43972 -2.714,-0.65589 -1.074,0.89567 -1.37,0.0907 -0.354,0.50577 -1.018,-1.09112 -1.051,-0.1884 -1.526,0.42516 -0.07,-0.55715 -1.794,-0.2156 -1.644,-1.00951 -0.284,-0.98634 -0.516,-0.25389 -0.921,-2.03313 -0.199,-3.32474 -0.692,-0.51685 0.097,-0.53699 1.01,-0.36875 -0.027,-1.49109 1.327,-1.77622 0.709,0.0776 0.409,-0.88559 1.826,0.14709 0.608,-0.45538 -0.136,-0.45842 1.055,-0.26295 0.71,-1.36012 -0.206,-0.42718 1.201,-1.48807 2.057,-0.9128 1.02,-1.15761 1.192,-0.20956 0.677,-1.10119 1.655,0.0131 1.818,-1.36113 0.936,-1.44273 2.047,-0.18135 -0.099,-0.98231 1.992,-0.18739 3.032,-2.18829 0.968,0.0957 0.636,-0.96115 1.437,-0.22366 0.155,-1.05687 1.235,-0.47956 0.318,-0.98433 1.116,-0.0665 0.928,-0.88257 1.958,0.46042 0.071,-1.29362 0.564,-0.38789 -0.34,-0.99641 1.597,0.12996 -0.318,-0.83521 z"},{name:"Maharashtra",id:"mh",path:"m 124.757,365.77277 1.144,0.64279 1.865,-0.22971 0.258,-0.71633 1.101,-0.26598 0.705,-0.9269 1.208,-0.14407 0.055,1.25232 0.937,0.3768 0.713,1.03269 -0.499,2.29507 0.159,1.81652 0.861,0.18941 0.136,0.8191 4.861,1.613 2.319,-0.4433 3.263,1.47296 1.201,2.37366 2.193,1.09717 1.67,-0.1068 0.047,0.59443 1.245,-0.31535 0.775,0.4564 1.465,-0.25289 1.669,0.48864 1.272,-0.50677 1.35,0.32945 4.494,-0.43423 1.688,0.12694 1.751,0.92992 0.969,-0.47856 1.267,2.58322 -0.31,0.47353 0.592,1.12034 -0.123,0.39493 -1.107,0.13702 1.228,1.79839 1.874,-0.22568 0.411,0.43523 1.98,-0.0453 1.598,-0.84328 0.726,-1.82659 2.847,0.0766 0.79,-2.01902 -0.765,-1.18583 3.342,-2.96002 0.16,-0.52592 -0.604,-0.73849 0.521,-0.39494 0.157,-1.29363 0.8,0.10075 0.39,-0.49468 1.025,0.32039 3.584,-2.7545 1.789,0.2146 0.287,-0.31334 0.752,0.75059 0.36,-0.53901 1.226,-0.14307 0.064,-0.86947 3.961,-0.19646 1.396,1.58983 0.61,1.66842 -0.007,1.45281 0.756,0.44733 -0.84,0.29318 -2.292,-0.6045 -0.849,0.52894 0.447,1.35609 0.649,0.35967 0.371,1.78428 2.039,0.29822 0.426,-0.0564 -0.068,-0.59845 1.034,0.004 0.34,0.49266 0.5,-0.57629 0.296,0.85638 0.599,-0.12695 0.336,-0.47352 0.911,-0.11284 0.124,-0.48461 1.727,0.7788 1.191,-0.20755 4.827,-2.5137 0.243,-1.3571 1.849,-0.27102 -0.065,-0.53195 0.795,0.51583 0.684,-0.4312 0.506,0.27605 0.388,-0.91078 0.901,0.37681 0.157,2.25981 1.643,-0.60248 1.213,0.28713 0.384,0.64984 2.824,0.50073 0.559,-0.6579 0.539,0.60248 0.26,-0.49468 1.993,0.0937 0.333,-0.35162 0.755,0.29722 0.184,-0.59342 -0.758,-0.9279 0.49,-0.12292 -0.306,-0.72338 1.7,-0.59543 0.316,0.3899 1.644,0.0524 1.25,-1.3843 1.509,0.21963 0.184,-1.64927 2.519,1.01656 0.957,0.0977 0.441,-0.38083 1.523,0.39091 1.006,2.9298 2.32,-0.29218 1.782,-1.02361 2.605,1.61501 1.229,0.14609 0.431,-0.72943 1.196,0.49871 1.466,-0.44833 1.075,-1.1828 1.534,-0.61256 1.508,0.31635 2.311,2.23765 0.852,1.86488 -0.465,0.69316 0.299,0.69517 0.775,0.0997 0.166,-0.68107 0.779,0.10478 2.253,1.64122 1.327,-0.13501 0,0 0.344,0.73145 -0.788,1.08205 -3.726,1.73994 -0.502,1.70167 0.294,1.35911 -0.494,0.60853 0.666,1.73995 1.806,-0.0403 0.077,3.78113 0.724,1.83163 -1.518,0.65084 -0.544,0.84126 0.634,0.71633 1.16,-0.61155 1.151,0.19143 -0.76,4.66169 0.665,1.3853 -1.585,0.59947 -0.653,0.83219 -2.677,0.62364 0.649,1.15056 -0.585,0.61256 0.164,0.41912 2.181,0.11384 0.887,0.64984 0.121,0.98533 -0.013,1.75204 -0.527,1.25635 -0.835,0.0685 -0.77,-0.55513 -0.783,0.44934 0.029,0.59241 1.57,0.15616 0.311,0.672 -1.378,1.3037 -0.714,-0.13299 -0.06,0.48259 1.209,0.0373 0.537,0.4564 -0.187,-1.16467 1.534,0.11989 -0.058,0.99541 2.641,1.83465 -0.188,1.78025 1.342,0.0866 0.951,0.89164 1.281,0.12594 0.372,0.74454 0.705,0.22567 0.272,1.18684 -2.18,0.86644 1.194,1.46289 -2.005,1.64726 -1.27,0.0715 -0.349,-0.9541 -1.293,0.42919 -0.886,-2.08249 -1.931,1.46288 -0.808,1.64424 -1.124,0.48662 0.07,1.11227 -1.294,1.05385 -0.057,1.479 -1.139,1.94145 -0.001,1.29765 1.692,2.32329 -1.506,1.30874 -0.72,0.11284 0.531,0.92488 0,0 -1.374,0.45338 -0.271,0.4836 -0.646,-0.45036 -0.99,0.43827 -2.061,-2.00492 -1.682,-0.39091 -0.795,-1.02866 0.942,-0.62162 -0.094,-3.60785 -0.385,-0.56923 -1.183,0.28209 -0.032,-1.54147 1.783,-1.47497 -0.482,-1.23822 0.871,-1.57874 0.235,-2.29911 -0.687,-1.4115 -2.344,-1.612 -0.896,-1.25937 -0.944,-0.21258 -2.106,0.62565 -0.872,1.58379 -0.954,-0.36169 -0.206,-0.63271 -1.512,1.13545 -2.123,-1.64021 -1.146,0.12695 -0.198,-0.54808 -1.276,-0.49871 -0.151,1.90719 -0.624,0.78182 0.337,0.53095 -0.945,0.15717 -1.568,-1.49613 -1.769,-0.26598 -0.534,-0.49166 -0.802,0.22769 0.544,-0.7395 -0.243,-1.42762 -1.11,-0.41207 -1.196,0.25389 -0.276,-2.27191 -1.272,-0.45438 -1.432,0.26699 -2.361,-1.12941 -1.62,-0.0937 -0.677,0.63573 -0.371,-0.51786 -1.644,-0.44632 -0.283,-0.9541 -1.003,-0.0887 -0.35,-0.72036 -0.531,1.46994 0.939,0.23072 0.602,1.29564 -0.47,1.50218 -1.245,0.53196 -0.337,0.5914 0.864,1.31277 0.003,0.72136 -0.671,0.30225 0.624,2.26385 -2.653,0.99238 0.313,1.77823 -0.567,2.11978 -1.838,-0.40905 -0.651,0.28815 -0.113,-0.64581 -2.027,-1.56464 -1.843,0.86947 0.022,0.39998 0.917,0.37479 -0.803,0.26597 -0.436,1.29363 0.248,0.35968 -0.572,1.00044 0.357,1.01153 -0.952,-0.26397 -0.115,1.12336 -0.743,-0.23777 -0.09,0.74253 0.208,1.04578 1.042,-0.0212 -0.093,0.73044 0.859,-0.0635 -0.277,0.90775 0.86,0.0615 1.276,1.91021 -2.2,0.32845 -1.068,2.73031 -0.603,-0.50878 -0.519,0.68913 0.076,2.68094 -1.652,0.60954 -0.183,-0.56319 -1.079,0.11284 0.079,1.62106 -0.513,-0.21157 -0.635,0.45035 0.817,0.39695 -1.241,0.39897 0.613,0.21057 -0.748,1.51427 0.993,0.69215 -0.355,0.58737 0,0 -0.847,-0.33953 0.015,0.62465 -0.938,0.40804 -0.607,-1.02866 -1.624,-0.0917 1.074,-1.7198 -0.845,-0.269 -0.002,-1.03772 -0.577,0.38385 -0.517,-0.51986 -1.616,0.99742 0.101,0.84126 -1.039,1.27851 0.226,0.76771 -0.746,-0.0645 -0.43,1.41957 -1.14,0.47453 0.279,0.93496 -1.072,0.008 -0.52,-0.69316 -0.186,0.46546 -0.755,-0.56923 -0.707,0.0796 -0.661,1.51628 0.957,0.41912 -0.445,0.51584 0.16,0.75159 -0.773,0.14206 -0.026,2.60337 -2.379,1.03067 -1.3,-0.65387 -0.067,0.90272 1.061,0.67301 -0.532,0.86745 -0.985,0.11385 0.249,0.98735 -0.617,0.24079 -0.159,1.01455 -0.573,-0.1743 -1.02,-1.77017 -0.863,1.45483 0.001,-1.27348 -1.038,0.0242 -0.001,0.96115 -0.781,0.0373 0.062,1.16265 -1.268,0.35766 -0.273,0.88458 -1.758,0.20553 0.175,1.14956 0.546,0.44733 -0.474,0.61155 0.661,0.0191 -0.926,0.54304 0.06,0.80197 0.827,-0.0464 -0.234,1.3037 0.964,0.12594 -0.552,1.2634 -0.61,0.0333 -0.181,-0.86343 -1.418,0.42618 -0.659,-0.96922 -1.508,0.56823 0.072,1.13243 -0.264,-0.96015 -0.877,-0.55916 -0.889,0.79693 -0.506,-0.53196 -2.583,0.66294 -0.785,-0.64883 -0.134,-1.39841 -0.529,0.69215 -0.779,-0.81405 -0.469,1.15761 -1.367,-1.13646 -0.96,0.20352 -0.285,-0.99642 -0.878,-0.4302 -0.414,1.88201 -0.78,0.19646 0.131,0.72741 0.592,0.16422 -0.15,0.85738 1.129,0.91884 0.047,1.16568 -0.714,0.83722 1.057,1.6664 -0.002,0.68712 -0.725,0.57931 0.596,0.0151 0.049,1.65431 -0.619,0.20251 -0.719,-0.40703 -0.024,-0.73447 -0.706,-0.10276 -0.114,0.9672 -1.629,0.45438 -0.515,-0.92992 -0.772,0.47957 -0.759,-0.28311 -1.035,0.52289 -1.19,-0.0494 -0.119,1.76514 -1.401,0.74252 -0.684,-0.0373 0.135,-0.69014 -1.016,0 -1.062,-1.64625 -1.225,0.50375 -0.034,-0.3486 -1.924,0.0121 -0.238,0.33752 0.842,0.44329 -0.066,0.60249 -1.091,0.48057 0.248,1.88302 -1.441,-0.0192 -3.282,1.21706 -0.043,0.88055 -0.746,0.8191 0.625,0.72439 -0.996,-0.0504 -0.135,0.67805 -1.304,0.51987 -0.474,-1.77622 -1.118,0.14407 -0.432,-0.74655 -0.104,1.2241 -1.444,0.57126 -0.284,1.11026 -0.572,-0.23676 0.063,-0.39998 -0.758,0.0786 -0.32,1.12336 -0.79,-0.92891 0.196,0.9007 -0.683,0.18639 0.327,0.41207 0.652,-0.58133 -0.075,0.95309 0.891,0.14911 0.079,1.12941 0.554,0.135 -0.156,0.64581 -0.389,-0.56622 -0.369,0.24886 -0.051,1.1828 0.538,0.73446 -0.312,0.51181 0.407,-0.51987 1.422,0.24583 0.027,0.50476 1.688,0.57629 0.205,0.93495 -0.567,0.8997 0.068,1.30269 -1.141,-0.50879 -1.391,1.25837 0.458,0.38889 0.968,-0.47151 0.711,0.35364 -1.641,3.03861 0.412,1.05888 -0.379,0.0181 -0.404,-0.86745 -0.62,0.86141 0.938,0.17228 -0.512,1.53442 -1.521,0.74857 -0.881,-0.0413 -0.476,-0.96821 -0.48,0.70223 -1.544,0.77275 0.063,0.8604 -0.776,0.16422 0.617,0.44733 0,0 -2.054,0.9944 -0.611,-0.14306 -0.616,-0.72238 -0.5,-2.11675 -1.317,-0.17127 -0.355,-1.0478 -0.68,1.30068 -3.2,0.29116 0,0 -0.663,-0.46445 0.546,-0.18135 -1.762,-3.44967 -1.686,-0.54506 -0.558,-2.15 -0.582,-0.39896 0.256,-0.36976 -0.669,-2.78774 -0.983,-3.54941 -0.436,-0.0423 0.785,-0.90271 -0.831,0.16422 -0.018,-0.92287 -1.018,-1.61602 0.029,-0.93597 0.523,-0.21863 -0.541,-0.75864 0.483,-0.81507 -0.372,-0.0725 -0.227,-3.61792 -0.715,-1.8679 0.36,-2.0573 -0.488,-0.0121 0.267,-0.56118 -0.616,-0.33449 0.918,-1.12034 -0.674,-0.75562 -0.89,-3.37108 -0.715,-0.71331 0.687,-0.0856 0.116,0.46949 0.343,-0.56722 -0.773,-1.68957 -0.837,-0.4574 0.808,-0.74454 -0.413,-0.0615 -0.041,-1.40445 -0.977,-1.10019 0.652,-0.58535 -0.867,-1.20295 -0.273,-1.25938 0.442,-0.48259 -0.977,-2.02406 -0.262,-1.95152 -0.261,0.13501 -0.704,-1.17575 0.174,-0.8866 -1.012,-1.56263 0.273,-0.45337 -0.669,-1.24325 0.349,-1.39035 -1.186,-0.55815 0.093,-1.34904 0.61,0.0302 0.354,0.84026 1.832,0.43524 -0.279,0.77879 0.68,0.78283 -0.163,-1.75809 -0.54,-0.86443 -1.291,-0.0675 -0.877998,-1.38632 -0.774002,-0.41005 0.256,-0.6992 -0.646,-1.90316 0.692,-1.53039 -1.535,-3.42751 0.296,-2.38575 0.983,0.27102 0.512,-0.78686 0.623,0.84328 0.255,-0.43726 0.128,-1.24929 -1.302,0.33247 -0.39,-1.13343 1.042002,-0.14206 -0.384002,-0.84227 0.343002,-0.60953 0.493998,0.25288 1.11,-0.81003 -0.616,-0.0534 -0.209,-1.27549 -0.633998,0.0191 -0.151,0.67804 -0.965002,0.80701 -0.988,-0.25893 -0.366,1.74196 -0.773,0.7385 0.331,-1.12034 -0.663,-0.20251 0.477,-1.69461 0.25,0.19143 0.244,-0.46244 -0.465,-0.0736 0.227,-1.14049 -0.978,-1.60192 -0.041,-2.50463 0.436,-1.15963 -0.866,-0.99239 -0.273,-1.93338 0.744,-0.6307 0.128,-0.77275 -0.448,0.48259 -0.977,-0.76569 -0.116,-1.27348 0.529,-0.0433 -1.064,-4.37355 -0.761,-1.00951 0.023,-0.42113 0.616,-0.15213 -0.355,-1.50621 1.088,-0.88055 -0.18,-2.18829 0.628,-1.47598 0,0 1.344,0.25792 0.004,-0.52491 0.697,0.0856 -0.015,-0.91884 0.835,-0.89466 2.008,0.30125 0,0 0.34,0.91682 -0.282,0.90473 0.335,0.39192 0.591,-0.48461 -0.152,0.54808 0.892,0.95309 0.164,-0.70021 1.651,0.33046 0.97,0.70021 0.637,-1.54248 0,0 1.523,-0.61457 0.462,-1.28758 0.873,0.19445 0.309,-0.33248 0.141,0.46244 1.164,-0.30325 -0.136,-3.26026 -0.672,-0.85235 0.804,-0.54102 1.486,-2.81696 -0.396,-0.0685 -0.021,-0.90272 -0.847,-0.25792 -0.788,-1.06392 0.779,-0.49871 0.288,-1.0216 0.605,-0.15112 0.331,1.42863 0.836,-0.45741 1.442,0.84126 0.617,1.27852 0.71,0.37882 0.634,-0.35867 0.988,0.24683 1.886,-1.08406 0.148,-1.15057 -0.475,-0.59946 0.857,-0.0111 0.46,-0.79088 0.739,0.13702 0.6,-0.42114 -0.093,-2.19433 -1.048,-2.2447 0.239,-0.96619 -1.885,-0.28915 -0.182,-0.59644 -0.688,0.27303 -0.684,-1.01253 0.218,-1.31579 -1.939,0.12795 -1.5,-1.33796 0.521,-0.18437 0.486,0.97627 0.94,-0.43826 1.159,0.31232 0.104,-0.64883 1.694,-0.1078 0.201,-2.14899 1.253,0.11284 1.183,-0.78988 0.091,-2.36057 0.332,0.23173 1.671,-0.61659 0.39,-1.40646 0.875,0.76368 0.417,-0.3496 1.961,0.10175 0.135,-0.46345 0.432,0.37681 1.634,-0.74051 0.019,-1.02362 -0.479,-0.54203 -0.745,0.66696 -0.67,-0.32643 -0.624,0.42416 -0.459,-0.63875 -2.44,0.002 -4.375,1.43669 -0.76,-2.3112 -0.772,-0.60349 2.052,-0.45136 0.225,-1.24526 -1.364,-1.41251 0.288,-0.62767 -0.721,-0.73749 7.024,-2.94895 z"},{name:"Manipur",id:"mn",path:"m 529.358,288.95113 0.058,0.70223 0.713,0.0796 -0.12,0.72943 1.038,-0.1481 1.116,1.12436 1.775,-3.70154 0.528,0 1.904,-2.41497 -0.103,-0.77678 -0.801,-0.0202 0.102,-0.93798 2.539,-0.65487 1.534,0.27504 0.947,-0.34255 0.088,-0.57628 1.493,0.84629 0.128,0.62767 0.976,0.20956 0.448,-0.73346 0.728,0.0655 0.418,1.21303 1.505,-0.26598 0.56,0.39998 2.236,-1.11933 0.204,-1.16467 0.92,-0.672 0.656,0.1078 1.416,-1.87697 0.474,0.14811 -0.41,1.08406 0.401,0.0202 -0.826,1.34904 0.035,1.69965 1.582,1.09313 1.034,0.13803 0,0 -0.18,1.01153 -0.891,0.67099 -0.96,3.97961 3.355,1.83566 -0.072,2.57819 -0.818,1.08709 0.333,0.82816 -1.7,2.31422 -0.564,2.77868 -1.254,0.12896 -0.408,1.94144 -1.382,1.31176 -0.751,1.89511 -0.548,0.12694 0.011,1.53643 -0.808,0.49468 0.377,0.46647 -1.193,0.93194 0.034,1.06895 -1.367,2.86936 -0.364,2.83711 -1.033,2.44418 -0.527,0.0615 -0.195,1.88805 -0.813,0.22971 -0.556,-1.16567 -2.978,-1.29967 -0.98,-0.15818 -1.906,0.62565 -1.235,-1.8276 -2.854,-0.10881 -0.358,1.02564 -0.836,-0.46043 -1.015,0.97324 -0.968,-0.61356 -1.119,-2.41699 -1.289,-0.42415 -0.415,0.17228 0.071,0.84428 0,0 -1.03,0.0423 -0.689,0.63775 0.237,-0.83723 -0.388,-0.57629 -0.507,0.0302 -0.149,0.78081 -0.981,-0.11385 -0.459,-0.76066 -0.984,0.98835 -0.449,-1.32989 -0.54,0.2821 -1.618,-0.55513 0.961,-2.18829 -0.295,-1.62005 0.736,-1.44778 -0.457,-0.0786 0.059,-1.00548 -0.499,-0.29419 0,0 0.809,-0.18236 -0.071,-1.97771 0.773,-1.47699 -0.243,-0.31737 0.961,-0.2015 -0.661,-0.29217 0.614,-1.82558 -0.604,-0.80802 0.656,-0.72842 0.054,-1.56766 0.27,-0.23273 0.633,0.69416 0.93,-0.49669 -0.004,-1.04478 0.668,-0.48058 0.506,-0.96014 -0.278,-0.46345 0.469,-0.28915 -0.284,-1.56061 0.405,-0.71432 0.763,0.0383 0.652,-1.10825 1.109,-3.47788 z"},{name:"Meghalaya",id:"ml",path:"m 453.917,283.49453 3.081,-1.34702 -2.611,-3.09101 0.856,-0.22265 0.455,-0.69618 -0.223,-1.16568 1.334,-0.52087 0.285,-0.43625 -0.36,-0.30628 2.385,-1.92633 1.337,0.39191 2.968,-0.69718 0.851,-0.83925 0.66,-0.0897 0.673,0.58637 1.019,-0.61155 1.196,1.33493 -0.458,1.44173 1.463,-1.48304 0.974,0.52189 -0.47,0.58737 0.382,0.31131 1.283,-1.21101 1.284,-0.15112 -0.144,0.98231 0.785,0.1612 0.666,-1.02362 0.564,0.32542 0.968,-0.31534 0.756,0.89667 -0.068,-0.69719 0.562,-0.10277 0.517,1.40949 1.293,-0.0202 -0.595,1.53341 1.011,-0.61961 0.617,-0.0887 -0.6,0.55312 0.28,0.19848 2.788,-0.90071 -0.346,1.92735 0.253,1.08809 0.667,0.14307 1.083,-0.54707 1.213,-2.14094 1.787,-0.37075 0.534,0.31937 1.696,-0.74252 0.09,-0.39091 -0.459,0.51785 -0.692,-0.0887 1.185,-1.2231 -0.622,0.0685 1.553,-2.62151 1.178,0.24986 0.122,1.343 -0.561,0.58132 1.218,0.806 1.065,-1.13545 0.232,-2.45426 1.842,-1.39035 1.183,0.49065 -0.118,1.06392 1.088,1.22915 1.443,-0.96922 1.293,0.19244 1.681,-0.30528 0.945,-0.78484 1.316,0.39595 1.176,-0.38789 -2.951,3.13634 0.153,0.76973 1.294,0.11082 -0.955,0.8594 -0.559,1.33796 0.159,3.28141 1.429,-1.03268 2.189,-0.20956 1.078,-0.66092 1.007,0.51584 -0.022,0.941 0.698,0.19949 0.759,1.3853 1.17,0.25389 0.312,1.19893 0.629,0.0715 1.065,-0.80902 -0.183,1.27247 -1.618,1.6261 0.643,-0.0977 0.23,1.28053 0.945,-0.43625 0.122,0.58032 0.286,-0.15717 0.929,0.97828 0.396,-0.14609 0.492,1.06795 0.499,0.0635 0.164,1.09817 -0.577,0.83119 0.832,0.69618 -2.878,0.97929 -0.948,1.37624 -2.03,-0.51786 0.383,0.93698 -1.228,-0.19647 -0.44,1.64323 -0.782,0.12191 0,0 -1.648,-0.4705 0.014,-0.60349 -2.393,-0.43423 -3.482,-2.15403 -5.973,0.50274 -0.607,-0.268 -0.186,0.66294 -0.767,-0.17531 -1.315,0.83522 -0.815,-0.53398 0.247,-0.69819 -3,0.97425 -1.136,-0.83925 -1.622,-0.0504 -1.435,-0.74353 -4.004,0.15817 -4.512,0.95914 -1.707,-0.6448 -0.966,0.68409 -0.973,-0.39997 -3.686,-0.0786 -1.347,0.70827 -2.321,-1.13545 -4.738,-0.77476 -3.013,-1.76514 -2.867,0.17027 0.275,-0.33751 -0.539,-1.74297 0.7,-2.10668 0,0 0.521,-0.29217 z"},{name:"Mizoram",id:"mz",path:"m 504.712,313.38193 2.631,-0.0312 0.298,2.31624 0.927,0.25389 0.104,-0.47957 0.957,-0.3496 0.4,-1.57472 1.275,-0.17127 0.266,-1.82559 1.391,-0.50979 1.56,-3.82446 1.334,3.29653 0.71,-0.50073 0.886,0.11587 0.133,-0.42517 0.505,0.40099 1.357,-0.17833 0,0 0.499,0.29419 -0.059,1.00548 0.457,0.0786 -0.736,1.44778 0.295,1.62005 -0.961,2.18829 1.618,0.55513 0.54,-0.2821 0.449,1.32989 0.984,-0.98835 0.459,0.76066 0.981,0.11385 0.149,-0.78081 0.507,-0.0302 0.388,0.57629 -0.237,0.83723 0.689,-0.63775 1.03,-0.0423 0,0 -0.062,1.52636 1.346,1.29967 0.139,3.86778 0.824,1.8145 -0.994,5.69941 0.355,1.0347 -1.013,0.7657 0.606,2.97312 -0.435,1.68756 0.412,0.26699 -2.008,3.02652 -0.932,-0.0141 -1.23,-1.22713 -1.288,0.29117 -0.078,1.06492 0.82,1.85984 -0.62,0.13501 -0.472,2.20541 -0.355,0.13399 0.282,1.5052 -0.439,0.7929 1.102,2.50968 -0.684,1.52434 0.46,0.268 0.176,1.28758 1.02,0.81506 0.371,3.76905 -1.286,0.32945 0.476,1.05283 -0.322,0.49469 -1.622,-0.72339 -0.635,0.28311 0.396,2.1641 -1.095,-0.003 -0.084,2.6749 -0.445,0.0232 -0.674,-1.06291 -0.505,0.28008 -0.435,1.613 -0.903,-2.69505 -0.484,0.0443 -2.653,-2.01902 -0.388,0.0967 -0.314,2.95095 -1.564,0.92892 -0.098,-1.8266 -0.723,-1.61804 0.36,-0.23877 0.468,0.41509 0.081,-1.1687 -1.724,-8.83071 0.005,-2.12985 -0.425,-1.82861 -0.561,-0.31031 -0.564,-1.613 -0.212,-1.64826 -0.307,0.15112 -0.24,-0.75562 -0.963,-0.3355 0.382,-2.8089 -0.583,-1.0891 -0.099,-3.00234 0.995,-0.19445 -0.749,-1.75405 0.157,-0.90474 -1.196,-2.54292 -0.482,-3.46478 -0.392,-0.10982 0.289,-1.43467 -0.56,-0.82313 0,0 -0.191,-1.97872 0.573,-0.0413 -0.251,-0.7395 0.36,-0.51383 0.591,0.12896 0.229,-1.05485 -0.412,-1.11832 0.368,-0.66696 -0.312,-1.03571 0.475,-2.57516 z"},{name:"Nagaland",id:"nl",path:"m 565.395,248.42658 0.803,3.58065 -1.033,0.61155 0.505,0.33247 0.136,1.23016 0.623,0.25892 -0.601,1.2221 0.449,1.15156 0,0 -1.736,1.56767 -0.004,0.90775 -1.828,2.79581 0.816,0.7395 -0.029,0.67301 0.648,0.31434 -0.304,3.48997 0.446,0.57226 -0.513,1.05888 0.053,1.38329 1.364,0.68711 -1.659,2.61849 -1.46,0.77174 -0.319,0.60752 -0.126,0.86242 0.777,2.54896 -2.407,2.17922 -0.375,1.34702 -0.643,0.41912 0.335,0.6045 -1.163,0.15012 -0.772,1.51729 -2.724,0.82816 0,0 -1.034,-0.13803 -1.582,-1.09313 -0.035,-1.69965 0.826,-1.34904 -0.401,-0.0202 0.41,-1.08406 -0.474,-0.14811 -1.416,1.87697 -0.656,-0.1078 -0.92,0.672 -0.204,1.16467 -2.236,1.11933 -0.56,-0.39998 -1.505,0.26598 -0.418,-1.21303 -0.728,-0.0655 -0.448,0.73346 -0.976,-0.20956 -0.128,-0.62767 -1.493,-0.84629 -0.088,0.57628 -0.947,0.34255 -1.534,-0.27504 -2.539,0.65487 -0.102,0.93798 0.801,0.0202 0.103,0.77678 -1.904,2.41497 -0.528,0 -1.775,3.70154 -1.116,-1.12436 -1.038,0.1481 0.12,-0.72943 -0.713,-0.0796 -0.058,-0.70223 0,0 -0.463,-0.81003 0.551,-0.82816 -0.342,-1.27247 -1.381,-0.68409 -1.343,-1.92129 2.005,-1.96865 1.515,-0.58334 1.536,-2.42807 2.768,-2.04623 -0.373,-1.41755 1.343,-0.62867 0.444,-0.69115 0.53,1.31378 -0.388,1.478 0.334,0.74454 0.974,-1.12437 0.846,0.3889 0.694,-0.97325 1.33,-0.74655 -0.514,-2.04522 0.759,-1.52434 0.287,-2.35049 2.16,-3.58166 1.414,-0.41811 0.23,-2.72326 1.888,-2.30415 0.273,-0.12392 0.086,1.95455 0.474,0.4171 0.724,-1.07097 1.012,-0.55513 0.177,-1.92432 1.142,-0.49468 0.115,-0.80701 1.614,-0.96518 0.62,0.46748 0.617,-1.13343 0.506,0.48561 1.22,-0.32844 2.42,-1.72585 1.759,-2.97312 0.877,-0.46244 1.205,0.79693 0.747,-0.16825 1.856,-0.97728 z"},{name:"Odisha",id:"or",path:"m 391.127,392.39185 2.54,0.0151 0.198,1.23923 -1.413,0.11485 0,0 -1.86,1.34199 -0.346,-0.48159 0,0 -0.693,0.1481 0.489,0.59947 -0.945,-0.14307 1.014,-2.53587 1.016,-0.29822 z m -60.04,-39.45962 2.773,1.13343 0.366,1.58681 0.872,0.66092 1.098,-0.0433 0.894,0.82514 2.864,-0.26094 0.456,-0.68711 0.623,-0.10478 -0.02,-0.50576 1.046,-0.31837 4.547,0.11989 0.186,-0.6176 1.152,-0.10981 0.519,0.46445 0.921,-0.38285 0.361,0.57226 1.12,-0.74958 0.153,0.27606 2.258,-0.89768 0.242,2.94491 0.396,0.17027 -0.104,0.61155 0.546,-0.003 0.009,0.538 -0.92,0.41509 -0.979,3.628 -0.919,0.61759 0.471,0.1068 0.871,-0.69618 1.079,0.25489 0.49,0.74656 0.768,-0.0907 0.319,0.50274 0.034,-0.45135 0.802,0.56621 0.423,0.97022 1.447,-2.41497 0.48,-0.40502 0.735,0.12191 0.106,-0.79189 0.652,-0.0917 3.039,1.63013 1.078,0.27504 1.12,-0.35867 0.772,0.94 2.523,-1.40546 0.601,0.76671 -0.896,-0.005 -0.568,1.97872 3.028,0.52289 0.143,-0.86342 0.636,-0.32341 1.211,-2.03313 0.55,-1.72685 -1.191,-1.3168 1.538,-1.42359 -0.729,-0.0856 0.251,-0.44128 -0.576,-0.19848 0.594,-0.83622 -0.262,-1.11731 -1.156,-0.71734 0.33,-0.9944 1.104,-0.47151 0.345,-0.97727 1.441,1.78629 3.611,0.89365 1.526,2.26989 1.688,0.9944 0.105,-0.49468 1.288,-0.39897 0.68,0.96921 0.965,0.009 0.261,0.52188 1.144,0.30528 0.116,0.63774 1.5,0.40602 0,0 -0.153,1.6251 1.567,-0.23677 0.872,1.33191 2.622,0.26598 1.264,0.95108 0.35,1.17877 -0.762,1.84775 0.676,0.95309 1.349,0.11184 -0.023,-1.075 1.356,-0.51181 0.191,-0.96921 1.41,0.4302 0.577,3.17462 1.878,0.63573 0.377,0.57931 1.539,-0.0191 -0.015,0.71935 0.584,0.49368 -0.255,1.40445 0.489,0.81808 0,0 -2.136,1.4236 -3.749,-0.0655 -1.821,0.90473 -2.779,2.19635 -1.861,2.12682 -1.46,2.75551 0.018,1.24929 3.071,7.10386 -0.263,0.83522 -1.593,-0.28613 -1.123,0.57931 -1.133,2.83308 0.981,0.12795 -0.502,-0.58233 0.67,-0.15012 0,0 0.346,0.48159 1.86,-1.34199 0,0 1.384,0.34557 0.945,-0.31736 -5.458,3.88995 -1.151,2.9298 1.053,0.2962 0.023,1.02563 -2.111,1.84372 -2.646,1.19187 -2.972,3.87685 -0.477,1.32083 -0.978,-0.20452 -1.083,-1.66439 -0.893,0.1743 -0.234,0.58535 1.221,0.0574 1.45,1.57673 -14.666,4.78259 -5.821,2.96104 -5.134,3.6028 -1.582,1.77219 -3.184,2.32933 -1.86,1.91223 -1.314,2.26586 -0.878,-0.54404 0,0 -0.527,-0.52491 0.173,-0.70122 -0.776,-0.12392 -0.08,0.77376 -1.452,-0.0443 0.586,1.05082 0.72,-0.10075 0.007,0.63774 -0.875,-0.0564 -0.524,0.92791 -0.451,-1.15459 -1.605,0.97828 -0.372,0.88055 -1.184,-0.72439 0.534,1.04074 -0.524,0.63976 0.289,0.54002 -0.661,0.61054 -0.681,-0.22467 0.468,0.41106 -0.758,-0.12191 0.421,0.35464 -0.191,0.35766 -0.552,-0.34758 -0.079,1.65532 -3.787,0.35967 -0.594,0.60853 -0.862,0.0786 -1.146,-1.27348 -1.827,0.12392 -1.457,-0.4836 -1.74,-4.20932 -0.994,0.66394 0.848,1.56666 -0.717,-0.23072 -0.838,-1.48606 0.365,-0.5914 -0.548,-0.10276 -1.544,-3.04264 -0.607,0.73849 0.212,0.71331 -0.537,0.85134 -0.677,-0.53297 -0.315,1.5183 -0.752,-0.12594 -0.039,-0.34859 0.421,0.0443 -0.173,-0.8866 -0.246,0.25893 -0.427,-0.54708 -0.29,0.17934 0.389,1.075 -0.07,0.46345 -0.546,0.0151 0.146,1.19691 -0.977,-1.12034 -1.309,-0.30426 -0.859,0.44732 0.496,1.61301 0.351,-0.88962 0.722,0.74857 -0.703,-0.0796 1.354,1.49614 -0.314,0.63472 -0.783,-0.0282 -0.055,0.70626 -1.606,0.23172 -0.281,0.72238 -0.978,-0.19445 -0.3,1.10522 -0.07,-0.58334 -1.439,-0.66898 -1.716,2.61849 -0.825,0.33449 -0.074,1.11933 0.962,0.0433 -0.567,0.41005 0.117,0.44229 1.19,0.22064 -1.548,2.06739 0.462,0.56319 0.436,-0.22367 -0.102,1.18784 -0.759,-0.2025 -1.769,0.73144 -0.854,-0.34255 -0.151,-1.01354 -0.831,0.0655 -0.958,-0.65387 -0.48,0.43524 0.357,0.54707 -0.549,1.40949 -2.266,0.98331 -0.668,1.27751 -0.966,-0.91279 -0.09,-0.81104 0.729,-0.87551 -0.226,-0.49065 -1.368,-0.46043 0.389,-1.06291 -0.494,0.0736 -0.147,-1.53845 -0.502,0.0484 -0.526,-0.77678 -2.36,2.80588 0.485,0.90171 -1.047,1.14754 1.227,0.23575 -0.443,0.71432 -0.732,0.1743 -0.085,1.11328 -0.559,0.4433 1.236,1.23519 -0.159,0.32139 -0.507,-0.38184 -0.075,2.24873 -0.508,0.0584 -0.16,-0.53297 -0.648,0.30225 0.006,1.36415 -0.535,0.1471 -1.346,-0.68006 -0.357,-0.72842 -2.84,-0.31535 -1.526,1.44979 -3.155,1.23418 -0.895,0.94201 0,0 -1.154,0.71029 -0.312,-0.52189 -0.528,0.17329 -1.086,1.35609 -0.888,-0.27504 -1.833,0.5511 -0.456,-0.48159 -1.559,0.39897 0,0 0.186,-1.72987 0.909,0.20251 0.839,-2.07242 -0.072,-1.2896 0.728,-1.40848 0.292,-1.43165 -0.373,-0.58435 0.485,-1.66136 1.37,-0.93194 1.366,-0.21661 -0.012,-0.62263 1.817,-0.134 0.36,-1.45583 2.006,-2.24874 0.814,-0.33952 0.247,-0.7919 0.802,0.11284 0.16,-0.60953 -1.385,-0.75865 -0.063,-0.64983 1.299,0.47654 0.424,-1.36717 1.382,-0.62364 0.939,0.1481 0.06,-0.9682 0.998,-0.0403 0.671,-0.73648 0.243,-2.31221 1.398,-0.3355 -0.303,-2.30817 -0.648,-1.01254 0.377,-0.673 -0.259,-0.59745 -0.837,-0.19948 0.398,-0.71835 -0.566,-2.36762 0.658,-1.20396 -0.886,-0.93798 0.535,-0.0897 0.349,-1.14855 -1.334,-0.14004 -0.57,-1.91122 -1.458,0.17933 0.497,-0.81909 -0.179,-3.67938 0.466,-1.76312 -1.668,-0.2821 -0.414,-1.31479 -2.318,-1.18884 -0.258,-0.93697 0.612,-1.91828 1.566,-1.478 1.739,2.05832 0.701,-0.88962 2.524,1.60293 1.092,-0.44632 2.278,3.74889 1.033,-1.15459 1.121,-0.47352 3.164,0.85839 -0.466,0.93999 0.289,1.14452 1.27,-1.21101 1.193,-0.12594 0.31,-0.8866 -0.355,-0.50173 0.146,-2.16209 -1.585,-0.21964 -0.699,0.3214 -4.344,-1.65028 -0.25,-1.89813 0.726,-1.28758 -0.178,-1.36919 0.506,-0.43423 -0.743,-1.17474 0.741,-2.01902 -0.4,-1.06392 -0.46,0.46546 -0.159,-1.28254 -1.182,-0.98634 0.925,-1.5727 -0.693,-3.01343 0.24,-2.81192 1.147,0.48158 0.295,0.80701 0.911,0.0594 0.557,-1.78629 1.408,-0.85335 1.452,-2.1359 -0.271,-0.77678 0.746,-0.68912 -0.19,-1.06997 2.435,-0.23172 0.766,0.46043 0.495,-0.43423 1.398,0.21358 1.607,-0.59442 1.77,1.27247 1.659,0.40098 1.471,-0.77476 0.592,-2.80286 1.177,-0.57326 -0.429,-0.60148 0.333,-1.41049 2.193,0.78987 0.583,-0.19041 -0.186,-1.14956 -0.911,-1.00346 -0.327,-1.16064 0.965,-2.64267 1.267,-0.82413 0.241,0.9944 0.666,-0.45942 -1.356,-1.11429 1.348,-1.50218 -0.354,-0.92992 0.497,-0.71834 0.954,0.46546 -0.111,-0.85839 1.115,-0.26497 -0.271,-0.63774 0.606,-0.88056 -0.987,-0.48259 -0.381,-0.70827 0.067,-2.07846 1.297,-0.22971 -0.861,-0.86746 1.813,-2.73434 0.989,-0.47353 1.252,0.0605 2.266,-2.28802 2.997,-0.54204 0.782,-2.18727 -1.371,-0.86444 0.084,-0.44934 0.461,0.0262 z"},{name:"Puducherry",id:"py",path:"m 244.187,609.61625 -0.793,-0.007 -0.091,-1.13847 -1.719,-0.64077 -0.486,-1.16063 0.877,0.18134 -0.285,-0.93193 1.078,0.42113 0.377,-0.40299 1.112,0.21761 0,0 -0.07,3.46176 z m -1.064,-21.25415 -0.39,-0.68308 -0.62,0.33851 -0.049,-0.77275 -0.963,0.47655 -0.937,-0.58636 0.499,-0.83623 0.681,0.63674 0.199,-0.35464 -0.395,-0.79592 -0.583,-0.16825 0.437,-0.75965 -1.144,-0.30528 0.725,-0.70625 0.561,0.89768 0.604,-0.3627 0.375,0.31736 -0.772,0.25792 0.444,1.2896 1.277,-1.20698 0.832,0.49266 0,0 -0.781,2.83107 z m 51.438,-105.59475 -1.737,-0.7667 0.901,-0.58133 0.058,0.73144 1.262,-0.0977 0.272,-0.4433 0.122,0.62767 0,0 0,0 0,0 -0.002,0.007 0,0 -1.057,0.0977 0.181,0.42516 z"},{name:"Punjab",id:"pb",path:"m 160.899,114.5252 -0.451,1.70066 1.7,2.26586 -1.849,0.93193 -2.25,2.62151 -2.383,0.97022 -0.049,1.22814 0.871,0.50777 -1.739,2.05731 0.414,0.38789 1.064,-0.27605 0.847,0.38788 1.977,1.66237 2.308,1.1022 1.611,3.34389 -1.039,-0.0655 1.694,4.21033 3.156,5.7256 -0.387,1.28456 0.654,0.49972 0.137,0.85234 2.58,-0.30628 -0.002,-0.5652 0.852,-0.26497 -0.436,-1.21404 0.907,-0.32542 0.083,-0.63271 0.337,1.23419 1.445,2.09257 -0.359,0.56923 0.746,-0.672 0.457,0.90373 0.538,-0.23777 0.08,0.50979 0.399,-0.53095 -0.046,0.70223 0.744,-0.60853 0.651,0.71734 -0.44,0.84831 0.95,-0.26397 0.198,0.34658 -0.943,0.73951 -0.023,1.35206 0.763,0.42818 -0.56,1.38934 0.232,1.20799 2.146,0.99843 1.199,1.39538 0,0 -0.017,0.73044 1.229,1.075 0.399,0.97828 -0.39,0.70122 0,0 -0.734,-0.0665 0.063,-0.46949 -0.562,0.21359 -0.208,-0.53801 -1.438,0.95209 0.746,1.56565 1.425,0.64883 0.533,-0.403 0,0 0.314,0.73345 0.574,-0.57326 -0.076,0.94302 1.148,0.99742 -0.595,1.44576 0.739,0.54505 -0.658,0.81507 -0.002,1.05888 0.806,1.2765 -0.985,0.70424 0,-0.64581 -1.001,-1.15963 -0.502,0.53599 -1.059,-0.65689 -1.208,1.1012 0.234,0.69215 0.569,0.13399 -0.489,0.64984 -0.849,0.16926 -1.356,1.34501 -1.302,0.13802 -0.316,0.91783 1.077,-0.7133 0.587,0.62061 -0.162,0.38386 0.725,0.22366 -0.256,2.43412 -0.537,0.61658 -0.508,0.12393 -0.458,-0.57327 -1.126,0.537 -0.215,-0.49771 -0.811,-0.0866 -0.877,-2.46535 -0.611,0.46245 0.432,0.61961 -0.244,0.73245 -1.342,-0.52692 0.483,0.52389 -0.545,0.47151 -1.502,-0.26195 -0.99,-0.9682 0.169,0.57931 -0.447,0.002 1.348,0.73749 -1.185,1.61603 0.357,0.26195 -0.513,0.25993 0.271,1.75103 -0.787,0.37479 0.384,0.96921 1.201,0.47352 -2.629,1.75708 -0.811,-0.22669 -0.879,1.42863 -0.378,-0.22668 -1.104,0.59643 -1.792,-0.37982 -1.052,-1.57774 -0.69,0.12593 -0.512,-0.44128 -1.375,0.40502 -0.177,1.29161 -1.509,-0.43524 -0.254,0.64782 -0.931,0.0917 -0.259,-0.56118 -0.935,0.14005 -1.412,-1.1556 -1.371,2.33336 -0.909,0.42214 0.316,0.83522 -0.685,-0.27606 -0.778,1.46289 0.501,0.52188 -0.176,0.49166 -1.52,0.52894 -0.047,-1.45684 -1.003,-0.56723 -0.324,-0.78887 0.784,-0.60449 -0.033,-0.90474 0.78,-0.64882 -1.018,-2.09459 -0.564,0.4564 -0.028,0.93798 -1.337,-0.62062 0.354,-0.47957 -0.541,-0.55312 0.481,-0.57629 -0.407,-1.01454 -0.404,0.87249 -1.582,0.54707 -1.553,-2.2437 -0.638,0.24382 -0.079,-0.70928 -0.667,0.22366 -1.014,-0.81103 -1.616,0.74454 -0.695,-0.17934 -1.066,1.13344 0.149,0.43121 -2.678,-0.93698 0,0 -13.144,-0.64681 0.077,-1.86084 1.504,-1.80242 -0.008,-1.79233 0,0 -0.177,-1.61905 -1.813,-2.59834 0.673,-1.17272 0.512,-0.10075 0.156,-1.02261 0.573,0.12997 0.44,-1.04579 1.053,-0.86947 0.913,0.16725 -0.203,-0.62163 0.518,-0.49871 -0.034,-0.91279 0.374,0.17329 0.198,-0.64581 0.682,-0.0111 1.7,-2.1228 1.04,-0.25892 -0.411,-0.92287 0.737,-0.35968 -0.244,-0.41105 0.636,-1.17273 0.981,0.0433 0.053,-0.96921 1.059,-0.50375 1.14,-1.46691 1.414,-0.67402 0.424,-1.81249 1.343,0.50174 1.04,-0.35565 0.465,-0.83018 -0.358,-0.86241 -0.966,0.2287 -0.203,-0.38587 -0.609,0.0897 -0.145,0.93496 -0.702,0.23575 -0.178,-0.88458 -0.813,-0.41206 0.137,-3.28344 0.853,-0.64177 1.888,-3.97055 -0.327,-0.65789 -1.269,-0.36975 0.796,-0.79693 -0.062,-0.83119 -1.751,-3.82244 0.017,-0.5501 0.706,-0.19847 0.096,-1.8669 0.92,-1.41251 0.467,0.11486 0.78,-0.91179 0.908,-0.16523 0.124,-0.81708 0.56,0.50879 0.247,-0.36774 1.286,-0.0715 0.193,-1.04679 0.978,-0.65487 0.153,-0.6589 1.121,-0.37479 1.653,0.9138 2.33,-1.33897 1.009,0.36774 0.647,-1.20597 0.917,0.73144 2.595,-3.65822 0.081,-0.8463 -0.935,-1.70267 0,0 1.94,0.32441 1.198,-0.39191 -0.094,0.55916 0.471,0.18236 0.231,0.84831 0.585,-1.80947 3.817,-1.72181 0.72,-1.44676 1.222,-0.26598 z"},{name:"Rajasthan",id:"rj",path:"m 120.995,173.07186 0.008,1.79233 -1.504,1.80242 -0.077,1.86084 13.144,0.64681 0,0 -0.293,0.86242 0.599,0.12392 0.416,0.89466 -1.848,1.88906 0.141,1.05283 1.127,0.0645 1.273,-0.65689 0.393,0.37782 -0.814,4.57302 1.002,0.87753 -0.743,1.65129 -0.756,-0.19142 -0.287,0.41005 0.046,0.5914 0.555,0.15314 0.815,1.36012 -0.02,0.81506 0.964,-0.0695 0.175,-0.99037 2.228,0.39393 1.769,-1.15761 1.801,0.94906 0.543,1.99081 0.794,0.24482 1.023,-0.37076 0.799,1.3158 0.631,0.13702 1.502,-1.0075 0.911,0.81003 2.005,-1.40647 -0.09,1.38229 0.635,0.23575 0.266,-0.68409 0.789,-0.17631 0.104,1.75606 -0.827,1.11228 0.734,0.34054 -0.326,1.39538 1.039,0.134 0.093,1.1566 1.599,0.13803 0.113,0.84932 -1.035,1.17877 0.969,2.14798 -0.31,1.17172 0.636,0.89466 0.561,3.24515 1.305,0.2962 0.231,1.343 3.122,2.10969 -0.166,1.19288 2.489,0.33348 0.694,0.5904 0.676,1.20093 1.341,0.89466 -0.158,0.93395 0.876,0.4171 -0.166,0.50778 1.001,1.13545 -0.583,0.2549 0.027,-0.55413 -0.808,-0.11787 -1.918,1.88502 0.962,0.31636 0.052,0.70021 0.651,-0.90574 0.418,0.35363 -0.634,0.46244 0.099,0.42315 -0.839,0.13702 0.43,0.49367 -0.714,0.21762 0.638,0.3889 -0.497,1.13343 -0.516,-0.3365 -0.312,0.42818 0.11,0.38688 1.016,0.17833 -0.3,1.05787 1.813,0.39998 0.804,-0.48864 1.776,1.44676 1.054,-0.7939 -0.632,-0.54506 0.116,-0.8332 -0.674,-0.38083 0.273,-1.37221 -0.513,-0.62163 1.233,-0.77678 -0.765,-0.65588 1.545,-0.27706 0.646,0.28512 0.318,0.78383 0.923,-0.23978 0.279,-0.90675 -1.197,-0.63875 1.218,-0.65185 -1.602,-1.19691 1.19,0.0332 0.855,0.93496 1.972,-0.39696 0.562,1.14553 -0.772,-0.12594 -0.258,0.44531 1.027,0.67603 -0.919,0.35867 1.774,0.25087 -0.006,1.62912 1.272,-0.93395 1.279,-0.21862 -0.185,-1.84775 2.936,-1.43871 0.206,-1.29363 1.029,-0.35866 2.329,1.96764 -0.903,3.47989 0.01,1.72887 0.413,0.13802 -0.255,2.01298 -0.479,0.0373 -0.412,2.41295 0.638,0.71331 -0.704,0.0343 0.454,0.96719 0.661,-0.39191 0.76,0.42516 0.482,-2.00391 1.794,0.0776 -0.249,-0.60047 -0.977,-0.34053 0.369,-0.9944 1.847,1.03369 0.522,-0.36472 -0.017,-0.56319 0.629,0.16423 -0.251,0.56319 0.526,-0.87854 0.794,0.85738 0.644,-0.71835 0.278,0.22568 0,0 0.593,0.44028 -0.136,1.64323 0.815,0.53296 0.121,1.02362 -0.652,0.97828 0.815,0.43221 -0.413,0.52793 0.099,0.97224 0.99,0.31937 0.293,0.91582 0.694,0.37277 -0.301,0.86645 0.35,0.61961 1.368,0.42113 1.618,1.29061 0.828,-0.39393 -0.47,1.01152 1.1,1.45584 -0.098,0.50979 0.701,0.39897 -0.385,0.58435 -1.036,0.16724 -0.3,1.06996 -1.934,0.6579 0.481,0.6589 0.927,-0.25489 -0.173,0.96921 1.465,0.50375 0.962,-0.84932 0.633,1.20698 0.392,-0.001 0.087,-0.73447 0.598,0.20654 -0.391,0.81406 -1.83,0.33852 -4.741,2.5127 0.351,1.12537 -0.222,1.15258 0.747,0.0131 -0.335,0.53599 0.943,-0.47554 -0.259,-0.48964 0.356,-1.41352 0.475,0.60954 1.755,-0.25288 2.33,-1.1415 0.065,-0.82514 0.722,-0.50173 2.862,1.13545 0.205,-0.82514 0.88,0.58233 1.355,-0.2549 0.321,1.17071 0.54,-0.32844 -0.117,-0.95511 1.24,0.24583 0.207,-1.13545 1.966,0.33752 0.223,-0.35464 0.969,0.71633 -0.746,0.96115 -0.742,-0.14004 0.391,1.23519 0,0 -1.023,0.21258 0.318,0.83521 -1.597,-0.12996 0.34,0.99641 -0.564,0.38789 -0.071,1.29362 -1.958,-0.46042 -0.928,0.88257 -1.116,0.0665 -0.318,0.98433 -1.235,0.47956 -0.155,1.05687 -1.437,0.22366 -0.636,0.96115 -0.968,-0.0957 -3.032,2.18829 -1.992,0.18739 0.099,0.98231 -2.047,0.18135 -0.936,1.44273 -1.818,1.36113 -1.655,-0.0131 -0.677,1.10119 -1.192,0.20956 -1.02,1.15761 -2.057,0.9128 -1.201,1.48807 0.206,0.42718 -0.71,1.36012 -1.055,0.26295 0.136,0.45842 -0.608,0.45538 -1.826,-0.14709 -0.409,0.88559 -0.709,-0.0776 -1.327,1.77622 0.027,1.49109 -1.01,0.36875 -0.097,0.53699 0.692,0.51685 0.199,3.32474 0.921,2.03313 0.516,0.25389 0.284,0.98634 1.644,1.00951 1.794,0.2156 0.07,0.55715 1.526,-0.42516 1.051,0.1884 1.018,1.09112 0.354,-0.50577 1.37,-0.0907 1.074,-0.89567 2.714,0.65589 0.316,-1.43972 1.313,-1.16366 0.467,-0.29822 1.174,0.54405 -0.522,2.0291 0.741,0.12392 -0.464,1.12437 1.188,1.05485 0.243,0.77073 -0.571,0.11284 0.163,1.73491 -2.003,0.68107 -0.849,-0.81909 -1.94,0.12795 -1.154,1.03369 -0.779,0.25792 -1.749,-0.50879 -2.917,1.612 0.771,2.0966 0.621,0.0675 -0.147,0.66697 0.734,0.34758 -0.468,0.53297 -1.986,0.22165 -0.63,0.47151 0.957,1.60494 1.3,0.0826 0.886,-0.43121 0.424,0.77981 1.145,0.48057 0.686,1.57976 0.11,1.67345 -0.301,1.00045 -0.384,-0.0524 -0.638,1.17272 -0.757,0.39293 -1.061,-0.61861 -0.037,-1.28758 -0.697,0.42114 -0.28,-0.55514 -1.081,0.34558 0.769,1.50419 -0.233,3.00335 0.712,1.55658 1.471,1.49009 -0.593,0.404 -0.339,1.32386 -0.92,-0.18035 -1.149,0.42718 -0.965,-1.18884 -1.128,0.0151 -0.564,-0.50577 0.593,-1.27347 -0.2,-0.83421 -1.604,0.51181 -0.049,0.47554 -0.543,-0.17027 0.195,0.45136 -0.661,0.66998 0.292,0.46245 -1.011,0.39695 -1.287,-1.56263 -0.35,0.3355 -0.62,-0.23374 -0.192,0.44934 -1.833,-1.06291 -0.924,0.8725 -1.406,-0.0252 -0.438,-1.56464 0.242,-0.60148 -0.434,-0.47352 -0.889,1.06391 0.24,0.95612 -0.694,1.0891 0.28,2.32329 -1.837,0.45136 -1.816,1.15459 0.327,2.12179 -2.035,1.10925 -0.376,-0.25288 -1.391,0.48763 -0.359,0.46949 -0.571,-0.82917 -0.993,-0.32139 -0.088,0.6176 0.649,0.43423 -0.236,0.89768 -0.637,-0.005 -0.062,1.344 -0.684,-0.94705 -1.45,0.0363 -0.554,-0.58636 0.421,-0.35665 -0.326,-0.42315 -2.179,-1.39538 0.173,-1.37524 1.038,-1.56162 1.101,0.59745 0.354,0.70726 1.065,-0.18236 0.721,-0.77375 0.654,1.48001 1.29,-0.66293 0.368,-1.47296 1.134,-0.30729 0.042,-0.82514 -0.967,0.0363 -0.279,-0.67099 -0.686,-0.0141 0.628,-1.8679 1.117,-0.58737 -0.328,-1.31277 -0.965,-0.16623 -0.569,-0.85738 -0.231,-1.31983 0.594,-0.0937 -0.137,-0.43927 0.888,-1.07802 1.175,1.29564 1.292,-0.85738 0.059,-0.83622 -0.434,-0.39595 0.711,-0.54808 -0.386,-0.43222 0.226,-0.44531 -1.129,-0.95611 -0.525,0.39796 -0.214,-0.40804 0.432,-0.91682 -0.453,-0.42516 0.243,-1.34703 -1.656,-0.806 -3.063,1.76312 -0.658,-0.79088 -2.722,0.67905 -3.865,-0.91078 -1.053,0.23777 -0.658,-1.05485 0.438,-0.96618 0.952,-0.62969 -1.059,-1.0891 0.144,-0.59443 0.319,0.46144 0.555,-0.13098 -0.472,0.84428 1.079,0.13098 0.561,0.9279 2.331,-1.16869 0.149,-0.66697 -2.056,0.13199 -0.308,0.40602 -1.043,-0.46748 0.662,-0.77376 -0.56,-0.89667 0.2,-0.34255 0.795,1.76513 0.495,-1.44978 -0.388,-1.00448 0.682,-0.43121 -0.125,-0.40904 -3.903,-0.0615 0.11,1.24527 -1.019,0.60853 0.066,1.76513 -1.309,0.16422 -0.271,0.52491 -2.581,-0.75361 -0.149,-0.84529 -0.592,-0.49367 -0.366,0.29519 -0.437,-0.86342 -0.476,1.05888 0.676,1.74095 -0.147,1.39942 0.203,-0.47151 1.223,0.59845 1.886,-0.20553 0.276,1.00045 -0.562,10e-4 0.135,1.02161 -0.789,0.17631 -0.404,0.93294 -1.047,0.11687 -1.958,-3.2391 -0.503,2.49154 0.875,0.37076 -0.704,0.80599 0.139,0.59946 -0.882,0.3224 0.184,0.97324 -0.938,1.00649 1.403,0.63473 0.793,-0.17934 0.03,0.67301 0.834,-0.12392 -1.489,2.20541 -0.07,1.26139 -0.646,0.78584 2.447,0.0453 0.515,0.43725 0.242,0.64379 -0.517,0.46446 2.341,4.22343 -1.5,2.15705 -0.328,1.41855 0.73,3.18672 -0.689,1.19187 0.672,1.20093 -0.705,0.17027 -1.269,1.57371 -0.89,0.46043 -0.375,-0.32039 -1.075,1.0881 -0.69,-0.0736 -0.962,0.89869 -0.865,0.0695 -0.825,0.8876 -0.068,1.02362 -1.098,1.11933 0.736,1.05585 0.386,-0.42012 1.557,0.93999 1.149,-0.28411 0.439,0.67704 -0.567,0.4443 1.062,-0.22064 -0.002,0.4705 -0.631,0.39696 -0.971,-0.15415 -1.279,1.29161 -1.305,0.29016 -0.7,0.98735 -2.535,-0.52894 -1.432,1.12336 0,0 -0.842,-0.73648 0.118,-0.54002 -0.882,-1.5858 -0.806,-0.0866 -0.514,0.90775 -1.172,-0.60651 0.142,-2.06739 -0.672,-0.60147 -1.198,-0.007 -0.247,-0.82816 -0.877,-0.1209 -0.413,-0.90271 -0.497,0.0826 -0.176,0.73346 -0.934,0.0987 -1.301,-2.50463 -1.027,0.27806 -0.384,-0.54807 -0.808,1.04981 -0.459,-0.98634 -1.067,0.3496 -0.428,-0.27303 0.537,-1.1818 -0.446,-1.00548 0.495,-1.71274 -1.748,-0.74253 -1.335,0.88257 -0.104,-1.98175 -0.612,-0.12896 -1.231,-1.61098 -0.933,0.29015 -0.277,-0.47654 -0.012,-1.7067 1.31,-1.58782 -0.411,-1.36415 0.182,-1.39034 -0.923,-0.84832 0.08,-0.92286 -0.802,0.30023 -0.056,0.95108 -0.868,1.06392 -0.946,0.38284 -0.982,-0.93596 0.521,-1.07399 -2.295,-0.92791 -0.659,-1.06593 1.303,-2.82603 0.747,0.14609 0.258,-0.96821 0.379,0.21561 0.427,-0.70122 -0.428,-0.24684 -0.859,0.56924 -1.779,-1.0085 0.489,-0.73346 -0.292,-1.57774 -0.907,0.68006 -0.801,-0.39494 -0.261,0.27102 -0.774998,2.00189 0.588998,0.45539 -1.414,0.86645 -1.168,-0.90876 -2.838,0.10478 -0.818,-1.33594 0.079,-0.87451 -2.276,-0.35263 -0.919,-0.79189 -0.922,1.3037 0.15,0.93093 -0.901,0.0635 -0.586,-1.23015 0.121,-1.0075 0,0 -1.088,0.12493 -0.682,-1.23721 0,0 -1.315,0.32442 -0.923,-0.96216 0.591,-0.4574 0.979,0.30325 0.581,-0.72137 -0.81,0.21359 -1.781,-0.55412 -0.405,0.46849 -0.947,-0.0443 -1.685,-0.88257 0.007,-1.02261 -0.686,-0.20251 -2.267,1.82458 -0.504,-0.93697 -0.913,-0.18034 -0.379,1.63819 -0.976,-0.40703 -0.267,-1.12336 -2.877,0.85939 -0.941,-0.86342 -2.686,-0.0736 -2.203,1.20396 -0.671,-0.72741 -1.115,1.05182 -3.99,-1.68554 0,0 -3.384,-5.86565 -1.071,-4.85009 -2.677,-2.80285 -0.465,-1.29967 -1.466,-1.58681 0.286,-2.97313 -0.458,-4.18413 -1.025,-0.21963 -1.691,0.69618 -2.859,0.30124 -2.513,-0.87249 -3.842,-5.66415 -0.283,-3.02249 1.886,-4.00178 0.236,-5.66012 -0.339,-1.49815 -2.125,-1.13948 -3.912,0.42819 -1.339,-0.25993 -1.957,-1.44778 -4.485,-2.22153 -0.501,-1.3571 0.617,-4.95587 1.359,-3.50206 5.942,-5.60068 1.555,-2.34847 1.675,-1.2755 1.916,-4.99416 1.029,-1.59386 4.38,-4.13577 2.461,-0.61256 1.651,0.33751 2.292,2.50665 0.132,1.78629 1.659,2.8885 2.649,0.44531 8.138,-3.40232 2.863,-0.56621 5.203,-0.0756 5.005,-2.09962 0.752,-4.02898 1.31,-1.90518 3.947,-3.59878 2.46,-7.32551 1.732,-2.37165 6.837,-4.0985 4.824,-2.21145 1.221,-2.88447 1.867,-2.4462 3.812,-7.41417 2.513,-9.20651 4.601,-2.04824 3.685,-1.06593 z"},{name:"Sikkim",id:"sk",path:"m 428.276,223.43058 0.449,0.59543 1.766,0.0181 1.713,1.46792 0.07,1.89007 0.523,0.2025 0.512,1.47498 -0.658,1.06291 -0.16,3.49904 -1.665,2.46131 0.885,3.77811 2.366,1.86287 -0.486,1.21302 -2.052,0.64581 -0.271,1.45684 -0.764,0.8866 0,0 -0.569,0.2287 -0.84,-0.98332 -0.585,0.42013 -0.783,-0.59946 -1.257,-0.0212 -0.8,0.24885 0.192,0.66092 -2.051,1.61502 -2.264,-0.54808 -0.405,-0.55916 -1.506,0.20855 -0.772,-0.38789 -1.235,0.45539 -1.064,-0.58032 -0.228,-1.39941 -1.213,-0.42416 0,0 1.092,-2.7555 -0.517,-0.83018 0.104,-0.81506 0.695,-0.50073 -0.759,-1.6402 3.215,-6.97994 -0.507,-0.70424 0.591,-0.40502 -0.106,-0.38486 -1.443,-0.66495 -0.127,-1.64726 0.317,-0.29922 1.038,0.4705 0.86,-0.57629 0.298,0.46143 2.12,-0.97324 0.933,0.27102 1.953,-1.60394 1.169,0.15919 0.325,-1.09213 1.298,-0.44834 -0.097,-0.61658 z"},{name:"Tamil Nadu",id:"tn",path:"m 232.906,641.22647 0.477,0.35867 -0.431,0.6186 0.239,0.43726 2.384,2.20037 -2.954,-1.881 -1.762,-0.15314 -0.215,-0.49568 0.337,-0.31334 0.988,-0.0232 0.937,-0.74857 z m -22.853,-73.11506 0.137,0.80398 -0.782,0.72742 1.561,-0.22669 0.545,0.83622 1.63,0.88257 1.911,-0.11989 -0.041,-0.96317 0.647,-0.0222 0.102,-0.86241 0.358,0.0363 0.114,-0.0373 0.176,0.51281 0.487,-0.12694 -0.044,-1.25333 0.762,-0.57729 0.916,-3.18974 0.439,0.004 -0.691,-1.28657 0.784,-0.83925 0.893,0.29117 0.182,-1.11328 0.912,0.23071 2.722,-0.87753 0.123,1.42964 0.895,0.0232 -0.653,-0.35463 0.438,-0.70223 1.365,-0.1884 1.873,1.34098 1.751,0.14709 0.758,-1.66338 0.615,-0.41508 0.001,-0.68107 1.027,-0.12191 0.849,0.95309 0.976,-0.70625 -0.142,-0.71633 1.591,-0.52491 -0.045,-0.45337 0.5,-0.17732 -0.197,-0.28109 -0.529,0.38083 0.297,-1.49009 -1.056,-0.46748 1.136,-0.44229 2.238,0.27001 0.271,0.94604 0.66,0.46849 1.848,-0.78686 0.1,1.12941 0.476,-0.0957 -0.153,0.57025 0.714,-0.31132 0.451,0.57931 0.848,-0.61457 -1.332,-1.04981 0.687,-0.6579 0.538,0.44632 0.429,-0.47957 1.065,0.0191 1.556,-0.70021 0.587,-0.82111 -0.441,-0.65085 0.644,-0.29217 -0.029,-0.71935 0.702,-0.17632 0.22,-0.60953 0.631,0.0705 -0.069,-0.37378 -0.891,-0.17833 0.083,-0.42113 1.577,-0.17228 1.73,1.26642 1.638,0.0433 0.956,1.89007 0.756,0.42516 -0.001,-1.1425 0,0 0.687,3.21392 -0.959,2.88144 -0.924,7.65899 -2.047,6.72907 -5.699,8.68463 -0.988,2.66382 0,0 -0.832,-0.49267 -1.277,1.20698 -0.444,-1.28959 0.772,-0.25792 -0.375,-0.31736 -0.604,0.36269 -0.561,-0.89768 -0.725,0.70626 0,0 0,0 0,0 1.144,0.30527 -0.437,0.75965 0.583,0.16826 0.395,0.79592 -0.199,0.35464 -0.681,-0.63674 -0.499,0.83622 0.937,0.58637 0.963,-0.47655 0.049,0.77275 0.62,-0.33852 0.39,0.68308 0,0 -0.907,5.23496 1.698,4.46623 0.343,8.09121 0,0 -1.112,-0.21762 -0.377,0.403 -1.078,-0.42113 0.285,0.93193 -0.877,-0.18135 0.486,1.16064 1.719,0.64076 0.091,1.13848 0.793,0.007 0,0 0.587,11.02403 -0.913,0.44934 -1.942,0.006 -7.478,-0.88761 -1.901,1.1949 -1.378,2.47844 -0.012,1.11227 0.814,1.15258 -2.35,2.24571 -0.697,1.65431 -2.675,3.10712 -1.244,2.14295 -0.762,2.70815 0.861,1.57069 2.599,2.24672 2.657,0.39997 -2.023,0.46043 -2.902,-0.26598 -1.715,0.3365 -3.047,1.01455 -0.192,0.39494 -1.268,-0.0473 -0.326,0.39595 0.314,0.34254 -1.657,0.56017 -3.506,0.41207 -4.221,3.23608 -0.844,1.63718 -0.238,2.34445 0.622,-0.10579 0.901,0.58939 -1.273,0.0997 -1.349,1.96059 -0.175,1.49009 0.884,-0.15919 -0.174,1.94245 -1.367,1.63618 -0.325,0.83521 0.366,0.20553 -5.506,2.5933 -1.198,1.50016 -3.582,0.88156 -0.518,1.25132 -4.919,-0.94 -4.595,-3.7489 0,0 0.533,-0.52692 0.79,0.22165 -0.52,-1.39941 1.563,-1.25333 -0.481,-1.17877 1.278,-0.16926 0.369,-0.76469 -2.299,-4.24055 0.444,0.0544 0.798,-0.86342 0.593,-1.77118 -0.801,-1.23318 -0.508,0.0353 -0.005,-0.66293 -1.005,-1.37523 1.045,-0.5239 0.288,-1.1022 1.17,-1.15762 -0.317,-0.76771 0.632,-0.62968 0,-1.74197 0.362,-0.77577 0.569,-0.0101 0.48,-2.19131 0.928,-0.41811 0.37,-0.97324 -0.957,-0.6317 -0.202,-1.46087 -0.337,0.67703 -0.429,-0.63371 -1.032,0.59644 -1.237,-0.8332 -0.922,-0.0393 0.796,-2.32832 0.383,-0.13098 0.033,-1.23821 0.506,-0.18336 -0.524,-0.55312 0.309,-0.73346 -0.514,-0.36068 0.745,-1.63416 0.509,-0.22467 -0.229,-1.42259 -1.262,-1.53845 1.507,-0.56621 0.433,-1.87596 -0.71,-0.28411 0.084,-0.70525 -0.755,-1.10926 0.16,-0.73446 -1.239,-0.12795 -2.326,1.29463 -0.279,0.79492 -1.418,0.84125 -1.367,-0.34355 -0.904,-0.9007 0.042,-0.48965 -0.539,0.26497 -0.395,-0.37478 0.412,-1.37222 -0.67,-1.17675 0.469,-3.62598 -0.518,-0.88056 1.416,-0.0655 -0.358,-0.97727 0.879,-2.03616 -0.193,-0.62061 -1.002,-0.16624 -0.479,-1.15459 -3.525,-1.33091 1.201,-2.28802 1.799,-0.23475 -1.159,-0.10881 0.034,-1.57572 -0.996,-0.49569 0.72,-1.37423 -0.599,-0.48057 -1.547,0.97626 -2.834,-0.36572 -0.73,0.48259 -0.133,-1.07399 1.963,-1.32285 -0.042,-1.26642 -0.601,0.10579 -1.279,-0.74253 -0.795,-1.1153 -1.606,-0.53699 -0.268,0.30023 -0.897,-0.63875 -0.794,0.31837 -0.3,-2.24067 0.946,-0.60853 0.564,0.61054 1.093,-0.39393 0.626,-0.84932 0.937,-0.0191 -0.028,-0.77175 0,0 0.584,0.0897 1.106,-0.91783 0.758,0.58939 0.412,1.29161 3.897,-0.009 1.471,0.28512 0.435,0.48562 0.285,-0.58435 -0.469,-0.90473 1.49,-2.97817 1.254,0.38789 0.276,-0.76872 0.663,-0.0413 0.57,0.40804 -0.195,0.41106 0.716,-0.26598 0.316,1.11429 0.789,0.26195 -0.136,-1.07601 2.601,-0.44128 0.308,-0.39998 0.902,0.0877 0.864,0.84327 0.699,-0.42416 1.251,0.60148 0.775,-1.89309 -0.073,-1.05888 0.505,0.26901 0.157,-1.20799 3.686,-0.12292 0.607,-1.53744 1.654,-2.04925 -0.881,-1.32284 -5.457,-0.74958 0.095,-1.27851 1.518,-0.46849 1.279,-1.50318 0.34,-1.17273 0.107,-1.47699 -1.043,0.19042 0.649,-0.67402 -0.583,-0.15515 -0.177,-1.09314 0.582,-1.35407 -0.157,-0.78484 1.339,-0.35666 0.504,0.54002 0.533,-0.52994 0.578,0.20956 1.425,-2.63965 -0.306,-1.00951 2.781,-0.95813 0.35,0.48058 -0.528,0.73245 0.326,0.17833 0.435,-0.7657 0.75,1.15459 0.42,0.004 0.281,-1.08407 0.666,0.0756 1.548,1.55456 2.088,0.37177 z"},{name:"Telangana",id:"tg",path:"m 196.013,447.57347 0.355,-0.58737 -0.992,-0.69115 0.747,-1.51426 -0.613,-0.21057 1.241,-0.39998 -0.817,-0.39594 0.635,-0.45035 0.514,0.21157 -0.079,-1.62207 1.079,-0.11284 0.183,0.56218 1.652,-0.60953 -0.076,-2.68095 0.518,-0.68913 0.603,0.50879 1.068,-2.73032 2.201,-0.32844 -1.277,-1.91022 -0.86,-0.0615 0.277,-0.90775 -0.859,0.0625 0.093,-0.72942 -1.042,0.0211 -0.208,-1.04578 0.089,-0.74252 0.744,0.23777 0.114,-1.12336 0.952,0.26295 -0.357,-1.01052 0.572,-1.00145 -0.248,-0.35967 0.436,-1.29363 0.803,-0.26598 -0.917,-0.37479 -0.022,-0.39998 1.843,-0.87047 2.027,1.56464 0.113,0.64581 0.651,-0.28916 1.838,0.41006 0.567,-2.11978 -0.313,-1.77722 2.652,-0.99339 -0.623,-2.26385 0.671,-0.30225 -0.004,-0.72036 -0.864,-1.31277 0.337,-0.5914 1.245,-0.53196 0.47,-1.50318 -0.602,-1.29564 -0.939,-0.23072 0.532,-1.46994 0.35,0.72036 1.003,0.0876 0.282,0.95511 1.644,0.44632 0.372,0.51786 0.677,-0.63574 1.62,0.0937 2.361,1.12941 1.432,-0.26699 1.272,0.45438 0.276,2.27191 1.196,-0.25389 1.109,0.41206 0.243,1.42763 -0.544,0.74051 0.802,-0.2277 0.534,0.49166 1.769,0.26598 1.568,1.49714 0.945,-0.15818 -0.337,-0.53095 0.624,-0.78181 0.152,-1.9072 1.276,0.49871 0.197,0.54808 1.146,-0.12694 2.123,1.6402 1.512,-1.13545 0.206,0.63271 0.954,0.36169 0.872,-1.58378 2.106,-0.62566 0.944,0.21258 0.896,1.25938 2.344,1.61199 0.687,1.4115 -0.235,2.29911 -0.871,1.57875 0.482,1.23922 -1.782,1.47498 0.032,1.54147 1.183,-0.2821 0.385,0.56923 0.094,3.60785 -0.942,0.62263 0.796,1.02765 1.682,0.39091 2.061,2.00492 0.989,-0.43826 0.646,0.45136 0.271,-0.48461 1.374,-0.45337 0,0 1.556,2.91065 2.964,-0.92186 3.124,2.41598 0.379,1.02966 1.007,0.80096 -0.165,0.36875 0.744,0.2287 -0.215,0.57629 0.593,1.78226 0.911,1.06291 -1.148,0.77779 0.027,1.03973 1.326,0.1199 0.663,-1.49714 0.794,0.5924 -0.404,0.21259 0.289,1.43266 2.338,-0.78182 -0.622,1.9213 1.852,6.41876 0.861,0.0756 1.8,-1.46087 1.977,0.89164 2.741,0.1219 0,0 1.559,-0.39897 0.455,0.48159 1.833,-0.5511 0.888,0.27504 1.086,-1.35508 0.529,-0.17329 0.311,0.52088 1.154,-0.71029 0,0 0.722,0.8997 -0.218,0.45337 -4.307,2.33034 -0.114,0.84025 -1.428,2.15605 0.434,0.44329 -0.466,0.66697 -0.167,1.9898 -1.629,1.91626 -0.917,0.0967 -0.987,-0.73346 -1.204,1.55054 -1.792,-0.0494 -0.393,1.96864 -2.433,0.41106 -1.158,0.74958 -1.798,-0.47352 0.167,1.21302 -0.9,-0.008 -0.241,2.09358 -0.552,0.55211 -2.234,-0.85335 -1.803,0.20754 0.357,-0.71532 -2.02,-1.1022 -1.341,0.66092 -0.291,1.2634 -0.753,0.72943 -0.538,-0.17128 -0.533,-1.1566 -0.587,0.46042 0.454,0.93194 -0.638,0.95107 2.712,1.16669 0.074,-0.67402 1.944,0.47453 0.054,1.15258 -0.456,0.10679 -0.218,0.96921 1.037,0.81104 -0.864,0.54506 -2.228,-0.59443 -0.08,-0.55412 -1.107,-0.75361 -0.56,0.8463 -0.3,-0.96015 -0.824,-0.35161 -0.375,-1.85984 -0.82,-1.19993 -1.275,-0.0544 -0.401,-0.69819 -1.01,1.30672 -1.842,0.43927 -0.76,1.27146 -0.374,0.96418 0.867,0.23676 0.766,0.85033 -0.456,1.49915 -1.879,2.25579 -1.174,0.0927 -0.842,-1.32184 -1.08,0.16926 -0.741,-0.85436 -2.655,1.47699 -3.158,0.69014 -1.478,1.04981 -3.359,0.45942 -0.854,1.16467 -0.139,5.86766 -0.881,0.49166 -3.049,-0.62465 -2.207,0.94705 -0.42,0.44531 0.106,1.67446 -0.792,-0.10881 -0.204,-0.93697 -0.525,-0.0796 -0.028,1.51326 -1.287,1.39135 -1.284,-0.0655 -2.023,-1.57673 -1.213,0.9279 -3.212,-0.53598 -1.872,1.13041 -1.247,-0.0474 -0.391,2.22859 -1.213,0.62364 -0.322,1.12134 -0.813,0.001 -0.34,0.47453 -0.961,-0.37882 -0.574,-1.25332 -0.72,0.93395 -2.39,-0.79996 -1.852,0.66697 -1.74,-0.46345 -1.196,0.21963 -1.101,-0.76771 -2.029,-0.19848 0,0 0.014,-1.7742 -0.405,-0.6186 0.39,-1.59084 -0.475,-0.26699 -0.064,-0.93395 0.567,-1.41352 -0.459,-0.0222 -0.026,-0.55513 0.286,-0.39393 0.681,0.11284 0.654,-0.76469 0.53,0.23676 0.027,-1.10724 -2.033,-0.83622 -1.732,0.28613 -1.44,-0.37177 -1.22,-0.50879 -1.037,-1.42157 1.19,-0.12191 0.097,-0.3899 1.459,0.1612 0.267,-0.58133 0.758,-0.15616 -0.499,-1.03571 1.522,-0.41509 0.11,-1.37221 -0.763,0.20352 -0.343,-0.5511 1.014,-0.33852 0.038,-0.73749 -0.909,-0.0554 0.296,-1.50218 0.703,0.0876 -0.371,-2.84517 0.963,-2.15403 -0.77,-2.12078 -2.148,-1.26239 0.812,-1.03369 -0.386,-0.2418 1.552,-1.23217 -0.429,-0.27203 0.368,-1.80543 0.995,0.36068 0.605,-0.39594 0.157,-0.70223 -0.531,-0.50879 1.306,-0.0504 0.014,-0.54203 0.783,0.21963 0.007,-0.56521 0.617,-0.13298 0.258,-0.59947 -0.098,0.48461 0.752,0.18337 0.034,-0.72037 -1.965,-0.59442 -0.04,-0.66192 -0.867,0.29318 -0.44,-0.52289 -0.54,0.71129 -0.243,-0.55815 -1.048,-0.33349 0.218,-2.41698 2.338,-1.22713 0.082,-0.3758 -1.287,-0.40501 0.134,-0.41509 0.316,-0.55916 0.497,0.19344 0.482,-1.20698 0.502,0.0524 -0.241,-0.8322 0.656,0.11788 0.151,-1.209 0.424,0.25087 0.196,-0.50576 -0.151,-0.52592 -1.128,-0.37378 -0.974,-0.96216 1.148,-1.00649 -0.059,-1.1566 -0.7,-1.07299 0.81,-1.71073 z"},{name:"Tripura",id:"tr",path:"m 502.379,307.13847 0.959,0.43221 0,0 10e-4,1.0075 0.868,1.86689 -1.249,2.99328 1.754,-0.0564 0,0 0.841,2.41295 -0.475,2.57516 0.312,1.03571 -0.368,0.66696 0.412,1.11832 -0.229,1.05485 -0.591,-0.12896 -0.36,0.51383 0.251,0.7395 -0.573,0.0413 0.191,1.97872 0,0 -0.441,0.10277 -0.49,1.53038 -0.133,-0.86644 -0.652,-0.35162 -0.13,-0.73245 -0.36,0.0645 -1.936,2.17619 -0.995,-0.30527 -0.827,-1.64323 -0.449,0.0464 -0.415,1.05082 0.687,4.56295 -0.697,0.30427 -0.001,0.72036 -0.802,-0.0877 -1.176,0.94201 -1.517,2.78976 1.268,4.16701 -0.425,0.58334 -0.768,0.0736 -1.139,1.7742 -0.538,-0.31635 -0.967,0.2428 -0.99,0.8191 -0.776,-0.37177 -1.471,-4.11965 0.281,-0.66092 -0.767,-0.15516 0.245,-0.53296 -0.55,-0.96921 -0.754,-0.007 -0.729,1.72383 0.693,2.7414 -0.928,-0.10982 -0.99,-2.13488 0.041,-2.16914 -0.542,-0.86343 0.317,-0.26497 -0.508,-0.42919 0.593,-0.94504 -0.606,0.17934 -0.898,-3.08999 -0.982,-0.64178 0.233,-0.70021 -0.388,0.008 -0.704,-1.24023 -0.096,-1.56565 0.788,0.54103 0.233,-0.92892 -1.084,-0.0836 0.045,-1.10522 0.736,-0.31736 0.608,0.30225 0.692,-2.28098 -0.526,-0.99943 0.355,-0.69014 -0.298,-0.35162 0.859,0.0544 -0.093,-0.85738 0.248,-0.44632 0.334,0.23777 0.142,-0.59342 1.502,0.49871 0.384,-1.71073 -0.387,-1.33594 3.5,0.76671 1.86,-0.60853 0.547,-1.95253 -0.254,-0.61558 0.408,-0.36975 0.364,1.40445 0.98,0.61961 0.637,-0.0232 -0.392,-2.38576 1.509,0.87955 0.668,-0.44632 -0.12,0.70323 0.974,1.39438 0.453,-0.1199 0.67,-2.88043 -0.449,-1.56867 0.768,-0.47252 0.801,0.80499 -0.446,-1.55054 3.038,0.11083 0.417,-0.93496 0.704,-0.14911 -0.426,-1.5989 0.072,-0.5521 z"},{name:"Uttar Pradesh",id:"up",path:"m 196.287,167.98097 1.49,-0.15515 1.603,1.75405 4.62,2.2306 -1.946,3.27033 -0.533,0.54909 -0.558,-0.25087 -0.604,1.25434 0.308,0.53196 -0.883,0.941 0.311,0.48057 -0.571,0.79089 0.321,0.51987 -0.649,1.00951 1.312,2.08753 -0.146,1.68051 0.779,0.37378 -0.05,0.44834 0.763,0.30426 0.94,-0.78887 1.635,-0.0826 0.52,2.20541 -0.523,-0.0484 -0.095,0.6186 0.763,0.0574 0.09,1.01858 1.022,-0.16322 0.148,-0.97626 0.798,-0.21158 1.194,-1.79233 1.139,-0.82111 0.793,0.14407 2.101,-2.22556 1.692,0.57427 1.57,0.75059 0.832,2.82602 1.631,1.51024 3.774,2.06839 2.877,0.47856 -1.105,1.53744 -0.866,0.58234 -0.415,-0.35464 -0.422,1.2906 -0.658,-0.49367 -0.911,0.78081 1.8,1.43064 1.104,-0.0826 0.974,1.4115 0.027,1.2493 0.92,0.0242 0.376,-0.41307 1.145,1.17574 0.208,-1.30773 2.174,1.03168 0.129,1.44173 0.595,0.43322 -0.149,0.68107 0.958,-0.14911 1.986,1.82357 1.109,0.0161 0.163,-0.43322 0.363,0.80196 0.511,0.11486 0.205,1.83062 2.01,-0.17833 0.611,-0.70121 0.303,1.11832 1.311,-0.54707 1.102,0.48863 0.963,-0.77476 1.304,-0.26699 0.715,0.69417 -0.529,1.37523 0.681,-0.16422 0.18,-0.7788 0.619,0.0121 0.451,0.62163 -0.734,0.23172 1.271,0.15616 -0.258,0.39192 0.7,1.27045 0.952,0.40804 0.958,-0.51987 0.562,-1.09515 -0.31,-0.40098 0.978,-0.71532 0,0 0.993,0.0242 2.05,1.75808 0.723,-0.0605 0.118,0.68207 1.268,0.6982 0.888,1.50923 1.924,0.19646 1.392,1.84171 0.265,-0.51786 -0.561,-2.19433 1.366,-0.54001 0.897,1.16265 1.174,-0.0625 0.473,1.30874 1.626,0.51382 0.442,0.98534 1.602,0.83118 0.217,-0.4836 0.684,0.29016 0.121,0.7123 1.357,0.79693 0.8,-0.41206 0.366,0.9138 0.941,0.67905 2.739,0.57931 0.463,1.70771 1.84,2.18425 0.012,0.67704 -0.401,0.0423 0.541,0.44632 -0.208,0.35162 1.117,-0.20956 0.08,-0.82514 1.44,0.35061 0.839,1.0478 -0.117,0.84629 3.05,1.92735 1.635,0.35464 3.827,3.07185 0.862,-0.0594 0.881,-1.64121 2.084,0.12896 1.163,1.38934 1.779,0.51886 5.035,3.89599 5.426,-1.0206 0.08,1.34501 0.924,1.8548 -0.437,1.97671 4.074,0.0524 0.514,0.78182 1.673,0.45035 3.226,-0.12392 2.441,2.90058 1.139,-0.27807 1.056,-1.64222 -0.52,-0.53397 0.359,-0.52894 -0.273,-0.51986 4.726,0.23777 5.062,2.79882 0,0 -0.619,0.66697 0.538,0.27202 1.299,-0.33348 0.188,0.49972 -0.58,1.05585 1.183,0.57629 0.508,0.81607 -0.824,2.53285 1.702,-0.0584 -0.627,0.63371 1.048,0.56319 0.122,1.94749 -0.455,0.45338 0.477,0.2559 0.091,0.94403 0.796,0.34154 0.221,-0.55614 0.842,0.31132 -0.192,0.74957 0.78,0.49771 0.844,-0.85738 0.667,0.2015 0.234,1.2634 -0.579,1.21302 0.196,0.41207 0.28,0.24079 1.061,-0.56319 0.578,1.62006 1.603,0.30628 0.255,1.03369 -2.977,0.65286 -3.986,-1.0206 0.015,1.01556 -0.727,1.31579 -1.541,0.27102 -0.243,0.54707 -1.263,-0.22266 0.002,1.58983 1.667,0.36673 0.607,-0.32441 1.279,1.49814 2.079,0.24583 0.216,1.33292 -0.468,1.66439 -0.97,-0.37479 -0.704,0.95208 -1.42,-0.45539 0.139,2.23362 0.647,1.06191 0.879,0.0735 1.595,1.65935 -0.022,0.7929 0.745,-0.21157 1.979,1.2503 1.152,-0.28814 1.192,0.65285 0.314,0.90776 2.205,0.34255 -0.035,1.01152 0.618,-0.0735 1.334,1.01152 -0.412,0.7788 0.629,0.7526 -1.569,-0.1884 -0.07,1.21907 -0.437,-0.20452 0.094,-0.78384 -0.237,0.98131 -0.758,0.15112 -0.829,-0.85234 -0.982,0.34859 -0.458,-1.14552 -1.019,0.0957 -0.266,1.69159 -0.733,-0.1209 0.042,0.3627 -1.731,-0.1884 -0.18,-0.78585 -0.965,-0.64178 -1.126,0.24684 -0.518,0.57629 0.143,1.35206 -3.338,1.83767 -1.379,1.97067 -0.857,0.18135 0.589,0.67401 -0.921,0.12292 0.105,0.47856 -0.785,0.53599 -0.616,-0.52693 -0.596,0.56723 -0.197,-0.23072 -0.405,0.41106 0.288,0.16523 -0.811,0.0766 -0.583,0.89264 -1.219,0.49569 -0.517,-0.21964 -1.657,1.52334 -1.068,0.0625 -0.441,0.97929 -0.808,0.18739 -0.299,0.40703 0.461,1.32486 -0.821,2.47542 0.538,0.15818 0.212,3.23507 0.762,0.86746 -0.075,1.1294 1.389,1.17575 0.559,-0.10377 0.019,0.7395 0.69,0.56823 -0.339,0.68006 0.918,0.58838 -0.904,2.28702 0,0 -2.201,0.59543 -0.243,1.04981 0.391,1.08205 0.623,0.11183 0.45,0.8997 -1.58,1.15459 0.544,1.11832 -1.64,3.78517 0,0 -0.722,0.65285 -0.272,1.14049 -1.256,0.77779 -0.555,1.56666 -2.154,0.98533 -3.095,0.0524 -2.743,-1.99988 0,0 -0.219,-0.96619 -1.158,-0.37278 0.508,-1.29765 -1.211,-0.0665 -1.068,-1.24123 0.282,-0.54405 1.037,0.44733 0.138,-1.93742 0.48,-0.29621 0.298,-1.29564 -0.075,-1.8548 -1.118,-0.27907 0.616,-2.64065 -0.438,-0.31233 -0.065,-0.98835 0.701,0.33952 1.146,-0.25792 -0.093,-1.08608 -0.759,-0.001 0.056,-1.05788 -1.415,0.0322 0.016,-0.72539 -0.795,-0.57025 -2.694,1.11832 -0.226,-0.60953 -1.457,0.0101 -0.346,-0.65386 -0.643,0.51785 0.158,1.98477 -1.662,-0.59845 -0.75,0.23172 0.052,-1.29866 -0.692,-0.37882 -0.216,0.46748 -0.484,-0.0816 0.287,-2.44922 -0.111,0.49367 -0.364,-0.29218 0.039,0.35364 -0.488,-0.007 0.299,0.54002 -0.856,-0.25187 0.345,-0.98735 0.421,0.0191 -0.638,-0.53498 0.355,-0.45942 -0.765,0.74555 -0.988,0 -2.247,-1.35105 -0.957,0.46445 -1.313,-1.43165 0.327,-0.8876 -0.284,-1.82055 -0.259,0.38889 -1.188,-0.61457 -0.841,0.21359 -1.189,-0.89264 -1.057,0.11384 -0.486,-0.83219 -1.137,0.43927 -0.221,-0.44128 0.798,-0.54304 -0.318,-0.44935 -0.325,0.51987 -0.19,-0.83824 0.562,-0.53901 -0.779,-0.19948 -0.322,-0.63674 -1.19,0.2015 0.316,1.00548 -0.612,-0.2015 -0.472,0.35263 0.727,0.70222 -0.5,0.7385 -1.734,-0.76066 0.784,-0.0615 -0.17,-0.537 -0.816,0.24281 -1.283,-1.14351 -0.355,0.20654 0.035,1.09515 -0.173,-1.15157 -0.78,-0.0403 -0.49,1.44072 0.333,0.85939 -1.254,1.68353 0.228,1.41553 -0.59,0.12292 0.305,-0.12795 -0.786,-0.54909 -0.607,1.53643 -1.173,-1.39236 -1.4,-0.0474 0.152,0.50576 -1.289,0.15617 -0.385,-1.08206 -0.827,0.36472 0,0 0.114,0.38285 -0.376,-0.2015 0,0 -1.045,0.33146 -0.685,-0.2287 -0.255,-0.63271 1.218,-0.61054 -0.45,-0.95007 0.921,-0.73749 -0.119,-1.21806 0.836,-0.84932 -0.563,-0.81809 -0.874,0.0675 -0.179,1.90921 -0.589,-0.83723 -2.093,0.21561 0.539,0.33045 -0.002,0.5773 1.062,0.31635 -0.001,0.5229 -1.02,-0.23475 -1.123,0.40904 0.12,-0.63976 -0.481,0.17027 -1.151,-0.69417 0.65,-0.43725 -0.791,-0.74051 0.255,1.92432 -0.928,-0.44532 -0.399,0.5501 -0.71,-0.77275 -0.698,-0.0282 0.499,0.29419 -0.121,1.02462 -0.502,0.0141 -0.618,-0.86544 -1.568,0.56319 0.343,1.11127 -0.488,-0.37781 -0.884,0.52994 -1.04,-0.62666 1.766,-2.65476 1.516,-0.67804 -0.517,-1.59588 -0.44,0.12694 -1.548,-1.19186 0.14,-2.284 -1.149,-0.96216 -0.223,0.55312 -1.074,-0.26195 -0.126,0.75562 -1.352,1.04981 -0.837,-0.404 -1.31,0.29418 -0.502,1.72887 -1.134,-0.0756 -0.61,0.89264 -0.231,-0.54506 -1.157,0.38789 0.522,2.0835 -0.511,0.39192 0.173,0.80801 -2.309,-1.05082 -3.093,0.28815 0.103,-0.54002 -0.274,0.17228 -0.506,-0.70122 -1.584,2.19635 -0.614,-0.31434 0.164,-0.88257 -0.781,0.62364 -0.333,-0.73144 -0.335,0.59341 -0.32,-1.31579 0.539,-0.89264 0.693,-0.0876 -0.328,-0.29016 0.673,-1.02966 0.653,-0.0202 -0.691,-0.31434 -0.881,0.57226 -1.002,-0.81406 -0.303,0.67099 -0.464,-0.66495 0.317,-0.90473 -1.072,-0.16624 -0.724,0.69518 -0.015,0.9007 0.593,-0.43725 0.467,0.65789 0.629,-0.25187 -0.23,0.9944 0.374,0.3627 -0.301,0.31131 -1.235,-1.09615 0.109,1.17574 0.748,1.05485 -0.237,0.43021 -0.903,0.25993 -0.019,-0.72238 -0.488,-0.17832 -0.46,0.29217 0.62,0.17531 -0.107,0.5652 -0.67,0.0605 -0.451,-0.86544 -0.378,0.20352 0.262,0.57125 -1.049,0.16019 -0.447,-0.76268 0.263,-0.47453 -0.756,-0.65789 -0.863,1.26038 -0.446,-0.11587 0.059,-1.00548 0.667,-0.90775 -0.928,-0.52189 -0.149,-0.66696 -0.708,0.74353 0.492,0.25893 0.024,0.87652 -0.994,-0.56218 -1.601,1.25635 0.084,-2.08149 0.331,0.23978 0.354,-0.67099 0.671,0.27102 0.615,-0.52189 -0.36,-1.50117 -0.528,0.42214 -1.07,-0.2962 -0.727,2.6749 -0.756,-0.96921 0.126,-0.66998 -0.595,0.0514 0.182,-0.39897 1.079,-0.40703 -0.12,-0.45942 0.775,-0.82413 1.561,-0.29117 -0.381,0.53498 -0.81,0.0423 0.758,0.54606 1.044,-0.56218 -0.385,-1.45986 -0.649,0.24482 -0.542,-0.43121 0.679,-0.76973 -0.404,-0.94604 0.534,-0.2418 -0.233,-0.66394 -0.291,0.42819 -0.136,-0.41912 -0.754,0.0544 0.035,0.75966 -0.998,0.33247 0.604,0.99541 -0.479,0.806 -0.428,-0.3214 0.667,-0.18739 -0.332,-0.26296 -1.535,-0.2428 -0.518,-0.57025 -0.149,0.86847 0.636,0.68409 1.211,0.0796 -1.461,0.41106 0.445,1.26138 -1.062,0.12594 -0.097,-0.59845 -1.07,-0.2146 -0.029,-0.74555 0.264,0.37681 0.676,-0.58032 -0.327,-0.43927 -0.692,0.0876 -0.505,0.87149 -0.526,-0.24583 -0.317,0.57931 -0.57,-0.0836 0.316,1.01656 -1.069,-0.25691 0.342,0.84529 -0.343,0.46445 -0.52,0.0564 -0.169,-0.4574 -0.526,0.71532 -0.554,-0.25892 -0.277,0.35967 0.559,0.41912 0.893,-0.54002 1.505,0.81809 0.598,3.72573 0.937,0.84226 -0.416,2.23564 0.662,0.47755 0.308,0.96821 2.011,0.94805 0.337,1.07198 -0.335,0.46244 0.164,2.09761 -0.677,1.01958 0.197,1.26945 0.574,0.27404 2.195,-1.075 1.772,3.29049 -0.746,0.28713 -0.354,-0.37579 -0.11,0.78484 1.587,0.58636 -0.367,2.02003 -1.237,1.20597 -0.605,1.79839 -1.368,0.29419 -0.457,0.69114 -0.658,-1.8004 -0.301,0.44229 -0.286,-0.33449 -0.698,0.44532 -0.623,-0.24382 -1.898,-2.57717 -1.53,-0.84932 -1.478,2.21548 -1.154,0.50879 -1.123,-1.24426 0.732,-1.29262 -1.969,-1.41856 0.057,-0.66394 -1.044,-1.07399 0.82,-0.81607 0.2,-2.5127 -1.007,-1.85278 -0.238,-1.5183 -0.946,-1.01757 0.033,-0.57025 3.394,-2.72427 0.005,-2.06537 1.415,-0.9672 0.996,0.0403 -0.515,-0.57225 0.589,-0.36069 -1.279,-0.6055 0.26,-0.5239 -0.905,-0.65588 -0.197,-1.20396 -0.777,-0.30225 0.487,-0.59644 -0.749,-0.88458 0.728,-0.60853 0.362,-1.2503 0.624,0.15011 0.907,-0.67905 -0.252,-1.28456 0.432,-0.72036 0.542,0.27706 0.65,-0.70424 1.987,0.41711 0.575,-0.57629 0.837,0.54506 0.595,-0.66193 2.683,-0.70827 0.128,-1.16164 -1.351,-1.73693 1.543,-1.17172 0.037,-0.36874 -0.49,-0.0695 0.26,-0.27807 1.06,0.72137 -0.32,-1.42964 0.755,-0.22769 -0.132,-1.05787 1.113,-0.78585 0.309,-2.04421 1.232,-1.04679 -1.267,-1.33997 1.215,-0.36976 -0.488,-0.94704 0.786,-0.0464 0.115,-0.8604 0.767,0.0322 -0.419,-0.79794 0.632,-0.48259 0.342,0.35565 0.215,-0.92488 0.686,-0.0957 -0.229,-0.44632 0.379,-0.23071 -1.193,-0.41509 0.21,-1.29061 0.637,0.0161 0.199,-0.64782 -1.639,-0.26396 0.261,-1.10724 -0.845,-1.13343 -0.473,0.0161 -0.139,-0.73548 -0.245,0.19344 0.545,-0.85436 -0.261,-1.73894 -1.157,0.51383 0.214,-0.79995 -0.925,-0.38991 -0.817,0.20453 -1.12,-1.42863 -0.943,0.0222 -0.53,-0.6579 -0.379,0.31031 -0.159,-0.49065 -1.179,0.72742 -1.951,0.27202 -2.409,-0.94906 -0.521,-0.80499 -0.756,0.17429 -0.804,-1.16365 -1.45,0.2428 -0.444,1.01354 -1.069,-0.35564 0,0 -0.391,-1.23519 0.742,0.14004 0.746,-0.96115 -0.969,-0.71633 -0.223,0.35464 -1.966,-0.33752 -0.207,1.13545 -1.24,-0.24583 0.117,0.95511 -0.54,0.32844 -0.321,-1.17071 -1.355,0.2549 -0.88,-0.58233 -0.205,0.82514 -2.862,-1.13545 -0.722,0.50173 -0.065,0.82514 -2.33,1.1415 -1.755,0.25288 -0.475,-0.60954 -0.356,1.41352 0.259,0.48964 -0.943,0.47554 0.335,-0.53599 -0.747,-0.0131 0.222,-1.15258 -0.351,-1.12537 4.741,-2.5127 1.83,-0.33852 0.391,-0.81406 -0.598,-0.20654 -0.087,0.73447 -0.392,10e-4 -0.633,-1.20698 -0.962,0.84932 -1.465,-0.50375 0.173,-0.96921 -0.927,0.25489 -0.481,-0.6589 1.934,-0.6579 0.3,-1.06996 1.036,-0.16724 0.385,-0.58435 -0.701,-0.39897 0.098,-0.50979 -1.1,-1.45584 0.47,-1.01152 -0.828,0.39393 -1.618,-1.29061 -1.368,-0.42113 -0.35,-0.61961 0.301,-0.86645 -0.694,-0.37277 -0.293,-0.91582 -0.99,-0.31937 -0.099,-0.97224 0.413,-0.52793 -0.815,-0.43221 0.652,-0.97828 -0.121,-1.02362 -0.815,-0.53296 0.136,-1.64323 -0.593,-0.44028 0,0 1.33,-1.25735 1.529,0.0121 -0.002,-0.88056 0.967,0.25792 0.215,-1.13041 1.056,0.0252 0.38,-0.61558 -0.56,-0.24785 0.516,-0.59744 -1.175,-1.20698 -0.214,-0.99541 0.196,-0.52188 0.295,0.23676 0.085,-1.47195 0.962,-0.51786 -1.051,-0.0826 -0.063,-0.63976 0.627,0.2428 -0.073,-0.66595 0.536,-0.42819 -1.547,-0.5239 0.533,-0.25993 0.064,-0.62868 -0.671,-0.73849 0.638,-0.4836 -0.412,-1.3168 -2.865,-2.27896 0,0 -0.919,-1.37926 0.887,-1.00649 -0.523,-0.85436 0.257,-1.70468 -0.807,0.0816 -1.261,-1.79838 -0.581,-0.18336 0.427,-0.95813 -0.637,-0.75563 0,0 -0.107,-0.5511 0.825,-0.34255 -0.65,-1.23519 0.503,-1.20698 -1.929,-2.39583 0.376,-1.83263 -0.309,-1.02866 0.394,-0.4443 -0.305,-0.70928 0.512,-1.50822 -0.71,-0.34356 -0.065,-0.64681 0.626,-0.31535 -0.439,-0.50274 0.284,-0.75865 -1.141,-2.20541 0.519,-0.46748 -0.504,-1.15358 1.208,-2.5399 -0.55,-1.56867 0.74,-0.54204 0.582,-2.73132 1.736,-2.32329 0.152,-1.12033 3.015,-1.42461 -0.344,-0.28209 0.535,-1.20699 1.041,-0.48863 1.12,-2.27594 0.912,-0.70323 0.454,-1.44979 -0.359,-0.33147 0,0 z"},{name:"Uttarakhand",id:"ut",path:"m 230.445,144.77227 1.116,1.40042 -0.297,1.04579 0.814,0.57125 0.253,1.48807 0.842,0.98835 1.188,0.28009 0.654,1.98074 1.845,-0.0393 0.626,1.59285 1.174,0.75864 1.397,-1.04376 1.064,0.0574 0.782,-0.57326 1.316,0.71129 1.045,-0.0282 1.259,2.12179 2.702,1.17776 1.235,1.57271 1.133,-0.80802 0.695,1.1949 0.677,-0.0343 0.304,0.672 -0.368,0.98735 -0.822,0.66797 0.596,0.6045 0.142,1.61098 1.881,0.2811 1.313,0.99037 0.675,-0.10579 2.636,1.87294 1.208,-0.80197 3.209,2.16813 1.545,1.90115 4.361,1.62811 -0.015,0.39192 -0.595,-0.2418 -1.645,0.57327 -0.99,1.3178 0.306,0.9803 -2.434,1.91726 -0.284,1.03873 -1.496,1.17575 -1.519,-0.0151 -1.064,2.64972 -1.2,1.25231 -1.245,-0.19948 -1.423,1.33191 0.34,1.82659 0.752,0.86746 -0.26,1.06593 -0.607,0.81204 -0.757,0.20352 0.146,0.81808 -1.317,1.00549 0.331,0.58233 -1.243,0.20553 -0.031,0.79391 0.702,0.46647 0.088,1.07298 0.786,0.82413 -0.411,2.6064 -1.027,-0.37378 0.492,1.88805 -0.804,0.56722 -1.026,-0.45438 -0.837,0.82514 -0.183,2.29709 -0.372,0.61256 -0.369,-0.11284 -0.874,1.68151 0.256,2.07444 0,0 -0.978,0.71532 0.31,0.40098 -0.562,1.09515 -0.958,0.51987 -0.952,-0.40804 -0.7,-1.27045 0.258,-0.39192 -1.271,-0.15616 0.734,-0.23172 -0.451,-0.62163 -0.619,-0.0121 -0.18,0.7788 -0.681,0.16422 0.529,-1.37523 -0.715,-0.69417 -1.304,0.26699 -0.963,0.77476 -1.102,-0.48863 -1.311,0.54707 -0.303,-1.11832 -0.611,0.70121 -2.01,0.17833 -0.205,-1.83062 -0.511,-0.11486 -0.363,-0.80196 -0.163,0.43322 -1.109,-0.0161 -1.986,-1.82357 -0.958,0.14911 0.149,-0.68107 -0.595,-0.43322 -0.129,-1.44173 -2.174,-1.03168 -0.208,1.30773 -1.145,-1.17574 -0.376,0.41307 -0.92,-0.0242 -0.027,-1.2493 -0.974,-1.4115 -1.104,0.0826 -1.8,-1.43064 0.911,-0.78081 0.658,0.49367 0.422,-1.2906 0.415,0.35464 0.866,-0.58234 1.105,-1.53744 -2.877,-0.47856 -3.774,-2.06839 -1.631,-1.51024 -0.832,-2.82602 -1.57,-0.75059 -1.692,-0.57427 -2.101,2.22556 -0.793,-0.14407 -1.139,0.82111 -1.194,1.79233 -0.798,0.21158 -0.148,0.97626 -1.022,0.16322 -0.09,-1.01858 -0.763,-0.0574 0.095,-0.6186 0.523,0.0484 -0.52,-2.20541 -1.635,0.0826 -0.94,0.78887 -0.763,-0.30426 0.05,-0.44834 -0.779,-0.37378 0.146,-1.68051 -1.312,-2.08753 0.649,-1.00951 -0.321,-0.51987 0.571,-0.79089 -0.311,-0.48057 0.883,-0.941 -0.308,-0.53196 0.604,-1.25434 0.558,0.25087 0.533,-0.54909 1.946,-3.27033 -4.62,-2.2306 -1.603,-1.75405 -1.49,0.15515 0,0 0.378,-0.62767 2.051,-0.52188 2.515,-1.45281 0.239,-0.53095 -0.154,-0.74555 -0.867,0.0191 -0.677,-0.86241 1.099,-0.51181 -0.062,-1.08306 -0.956,-0.53901 0.161,-0.60551 -1.105,-1.41654 1.175,-1.49412 0.002,-1.25534 0.939,0.55312 0.131,-1.59588 -1.047,0.0373 -0.231,-0.91179 0.613,-0.42717 1.115,0.57326 -0.434,-0.39695 0.605,-0.93798 -0.517,-1.32184 0.884,-0.4705 0.935,-1.79939 1.408,-0.59039 1.245,0.58435 0.329,-0.74454 1.21,-0.13501 1.257,-1.00044 1.775,-0.0846 0.763,-0.89164 0.51,0.12997 0.104,-0.54405 1.213,-0.0655 0.863,1.05788 0.459,-0.29621 0.516,0.38386 0.544,0.99339 1.402,-0.0725 1.22,-0.72842 0.818,0.35565 0.277,0.66797 3.085,-0.2549 0.496,1.41956 1.102,0.97728 2.621,-0.19647 -0.459,-1.53945 -1.235,-1.15459 -0.183,-0.83522 0,0 0.387,-1.78226 1.386,-0.7929 1.177,-2.61546 1.696,0.77879 z"},{name:"West Bengal",id:"wb",path:"m 425.187,373.7723 0.59,0.56319 0.104,0.73447 -1.028,-0.2821 0.334,-1.01556 z m 7.056,-0.16825 1.44,1.15862 -1.272,0.0433 -0.168,-1.20194 z m -2.328,-0.43625 0.59,0.55413 -0.333,0.68509 -0.6,-0.50878 0.343,-0.73044 z m -3.901,-0.27202 1.053,0.82715 -0.785,0.86343 -0.838,-0.87048 0.301,-1.15056 0.269,0.33046 z m 4.913,-0.32643 0.547,1.38531 -0.965,0.33852 0.313,-0.55614 -0.516,-0.59845 0.621,-0.56924 z m 4.058,0.26094 0.399,0.45438 -0.605,0.0856 -0.085,-1.1284 0.291,0.58838 z m -7.802,-0.82413 -0.012,1.35307 -0.813,-0.50577 0.825,-0.8473 z m 8.195,-0.62364 0.132,0.93798 0.453,0.37781 0.342,0.96014 -0.603,0.0705 -0.003,-0.59039 -0.564,-0.51987 -0.462,-1.12437 0.705,-0.11183 z m -3.761,0.19847 -0.165,0.94 -0.816,-0.48662 0.981,-0.45338 z m -10.337,-0.21258 0.733,0.39998 0.251,0.9269 -0.896,0.88962 -0.088,-2.2165 z m 2.993,-0.0685 0.348,0.82011 -0.482,1.06089 -0.298,-1.15862 0.432,-0.72238 z m -5.224,-0.26598 0.253,0.46547 -0.242,0.41307 0.328,0.36069 0.063,0.53498 -0.245,0.92085 -0.642,-1.93641 0.485,-0.75865 z m 17.893,-0.0151 0.749,1.75607 -0.909,0.59644 -1.101,-1.41151 0.226,-0.55815 1.035,-0.38285 z m -10.681,0.10579 0.558,-0.12392 0.314,0.7123 -0.966,0.96921 -0.539,-1.24728 0.633,-0.31031 z m 6.993,-0.63472 1.198,1.12839 -0.407,1.42158 -1.001,-1.40344 0.21,-1.14653 z m -9.854,0.31534 0.34,0.66092 -0.364,0.97727 0.436,0.70626 -0.698,0.71734 -0.396,-1.92332 0.499,-0.80902 -0.524,-0.34053 0.345,-0.52491 0.362,0.53599 z m -4.078,-0.42012 1.035,0.17329 0.702,1.57471 -0.296,1.54651 0.413,0.53196 -0.594,0.47655 -0.713,-0.2015 -0.547,-4.10152 z m 14.994,-0.18941 0.814,0.90674 -0.902,-0.18235 0.088,-0.72439 z m -11.772,0.0322 -0.129,0.78181 0.389,0.43222 -0.487,0.3768 -0.226,-1.41754 0.453,-0.17329 z m 13.441,-0.0464 0.786,0.61054 -0.516,0.27807 -0.27,-0.88861 z m -3.74,0.0302 0.638,-0.0232 -0.547,1.16568 0.431,1.58177 -0.325,0.22165 -0.739,-0.26598 0.128,-1.60696 -0.843,0.14911 0.445,-0.93999 0.812,-0.2821 z m -5.288,-0.4564 0.789,1.08608 -0.266,0.75562 -0.646,-1.32788 0.123,-0.51382 z m 8.302,-0.10982 0.765,1.28658 -0.232,0.21661 -1.126,-1.18885 0.593,-0.31434 z m -7.727,-0.17228 0.198,0.94604 -0.368,-0.31535 -0.211,-0.48359 0.381,-0.1471 z m -2.958,0.0302 -0.025,1.16769 -0.688,0.43624 0.09,-1.13142 0.623,-0.47251 z m 5.186,-0.41711 0.902,1.0881 -0.137,0.62364 0.288,0.13601 -0.078,0.74152 -0.706,0.14609 0.397,0.62968 -1.276,-0.4443 0.166,-1.48606 0.444,-1.43468 z m -3.592,-0.0655 0.579,0.50878 0.006,1.17978 -1.11,0.36975 -0.32,-1.16668 0.845,-0.89163 z m -2.57,-0.0181 0.438,0.25288 -0.435,1.33494 -0.511,-0.97728 0.508,-0.61054 z m 12.095,-0.0131 0.354,-0.007 0.135,1.05989 -0.685,-0.56521 0.196,-0.48763 z m -3.59,0.17228 0.046,0.84429 -0.826,0.37579 0.646,-1.64625 0.134,0.42617 z m 2.372,-0.97626 0.738,0.60349 -0.251,0.73044 -1.031,0.40904 -0.266,-0.91279 0.81,-0.83018 z m -7.309,-0.0625 0.309,0.44632 -0.081,0.70424 -0.566,-0.40602 0.338,-0.74454 z m -5.435,0.12089 0.469,1.14956 0.522,0.14709 -0.063,0.44632 -0.713,0.17833 -0.162,0.806 -0.772,-0.19243 -0.398,-1.5586 1.117,-0.97627 z m 10.959,-0.46445 0.441,0.30628 0.722,2.59833 -1.421,-1.18078 0.258,-1.72383 z m -15.055,-0.22064 0.744,1.42359 -0.038,1.5717 -0.571,1.41855 0.237,0.66596 -0.954,0.54505 -1.412,-0.52591 -0.104,-0.58233 0.756,-2.37367 1.342,-2.14294 z m 13.688,0.46546 0.719,-0.80297 0.375,0.40904 -1.055,1.51729 -0.164,-0.81003 0.125,-0.31333 z m 3.94,-0.88357 1.044,0.62565 -0.267,0.93395 -1.253,-0.44733 0.476,-1.11227 z m -7.481,-0.0957 0.666,0.67301 -0.305,1.87999 -0.804,-1.78428 0.443,-0.76872 z m -1.242,0.006 0.269,0.43322 -0.422,1.20799 -0.344,-0.51181 0.497,-1.1294 z m -2.425,-0.16725 0.745,0.38688 0.169,0.70928 -0.881,0.92891 -0.937,-0.0332 0.441,-1.747 0.463,-0.24483 z m 5.628,0.11687 0.69,0.0816 0.675,0.82816 -0.477,1.76917 -1.28,-1.28557 0.392,-1.39337 z m -1.577,-0.49568 0.575,0.22668 -0.42,0.54103 -0.155,-0.76771 z m 4.115,0.0846 1.645,-0.23273 1.082,0.61256 -0.279,0.48763 -1.031,0.81809 -1.417,-1.68555 z m -2.365,-0.31736 1.588,0.27606 0.181,0.79693 -0.384,0.44531 -0.399,-0.82111 -1.084,-0.18336 0.098,-0.51383 z m 0.456,-1.08104 0.111,0.56319 0.652,0.12997 0.206,0.29519 -1.034,-0.0745 -0.389,-0.77779 0.454,-0.13601 z m -1.787,-0.89264 1.167,0.42012 -0.787,1.30673 -1.036,-0.34356 0.656,-1.38329 z m -10.857,-0.16221 -1.128,2.11776 -0.844,0.47755 0.547,-1.89107 1.425,-0.70424 z m 14.055,0.15717 1.878,0.1753 -0.12,1.68252 -0.858,0.20453 -2.031,-0.9128 0.288,-0.98634 0.843,-0.16321 z m 4.782,-0.65689 0.77,1.39236 -0.308,1.18583 -0.641,0.18941 -1.111,-2.14094 0.116,-0.77678 1.174,0.15012 z m -3.572,-0.68913 0.345,1.03067 -1.89,-0.2831 1.545,-0.74757 z m -0.608,-0.55714 0.281,0.36169 -1.328,0.37781 -0.211,0.50879 -0.499,-0.1471 0.547,-1.17776 0.757,-0.28613 0.453,0.3627 z m 0.313,-1.98376 1.24,2.285 -0.91,0.0564 -0.87,-0.88861 0.884,-0.35061 -0.703,-1.21202 0.359,0.10982 z m 2.07,0.18739 0.613,0.77174 -0.419,1.29161 -0.839,0.61458 -0.015,0.91279 0.465,0.54808 -0.236,-1.24628 0.604,-0.0423 0.185,1.56464 1.023,1.49513 -0.184,0.4443 -1.598,-0.77174 -0.493,-1.3178 -0.236,-1.60394 0.613,-0.74253 -0.771,-1.62005 0.54,0.19344 0.748,-0.49166 z m 0.975,-0.36874 1.016,1.55255 -0.269,1.47699 -1.465,-0.15918 0.613,-1.48506 -0.508,-1.25534 0.613,-0.12996 z m -6.451,0.008 1.997,0.66494 -2.217,1.99384 1.104,1.13847 -0.194,0.4967 -1.367,-0.47957 -0.57,-1.71778 1.247,-2.0966 z m 3.309,1.10925 -1.554,0.8735 -0.806,1.22814 -0.341,-0.0312 -0.418,-0.46345 2.293,-2.15 0.438,-0.0947 0.388,0.63774 z m 2.002,-1.70771 0.295,0.63473 -0.631,0.4574 -0.148,-0.41509 0.043,-0.48561 0.441,-0.19143 z m -2.824,-1.3168 0.274,0.95007 -0.57,0.35061 0.496,0.88257 -0.672,0.14206 -0.865,-0.61155 0.088,-0.53599 1.249,-1.17777 z m 0.599,-1.41251 1.054,0.0594 0.409,0.84529 0.541,0.15112 0.159,1.36214 -0.859,0.35867 0.225,1.08608 -2.129,-1.09414 0.468,-0.25994 -0.313,-2.01398 0.445,-0.49469 z m 3.004,-0.8332 -0.023,1.29464 0.831,0.63069 -0.616,0.25893 1.529,1.9888 0.036,1.15459 0.577,-0.17329 -0.719,0.60349 -0.883,-1.74801 -0.988,-0.0947 -0.367,-1.09011 0.359,-3.2381 0.264,0.41307 z m -1.904,-3.47183 -0.03,1.59184 0.614,1.44979 -0.704,0.52289 -0.52,-2.88748 0.64,-0.67704 z m 0.847,-0.54405 0.539,0.24482 0.809,2.68498 -0.819,0.44632 -0.367,2.28501 -0.725,-0.58737 -0.002,-0.94201 0.547,-0.44129 -0.578,-1.60494 0.031,-1.87294 0.565,-0.21258 z m -19.201,-107.77598 1.213,0.42517 0.229,1.39941 1.063,0.58032 1.235,-0.4564 0.772,0.38789 1.506,-0.20855 0.405,0.55815 2.264,0.54808 2.051,-1.61502 -0.192,-0.66092 0.801,-0.24986 1.257,0.0212 0.783,0.60047 0.585,-0.42013 0.84,0.98332 0.568,-0.2287 0,0 2.476,0.93092 0.105,3.70155 0.922,-1.05082 0.726,0.6589 -0.289,0.60752 0.472,0.4302 1.309,-0.37982 0.451,0.86141 0.918,0.22769 0.245,1.35609 0.607,0.66394 2.607,-0.20653 2.545,-1.16265 0.29,0.59643 1.219,0.16725 0.21,0.64883 2.085,-0.21762 1.317,0.90775 0.48,-0.0947 0.204,0.40904 -0.859,0.83219 0.393,0.20855 0.554,0.0181 0.317,-0.51483 1.101,0.42415 0.633,-0.33247 0.372,0.86645 0.687,-0.3627 1.042,0.26396 0,0 0.406,1.27449 -0.404,0.61256 0.429,0.91883 -0.325,0.14911 -0.195,2.11272 0.376,0.65387 -0.907,1.48505 0.409,-0.1471 0.219,0.42819 -1.576,0.73044 -0.024,0.52389 -0.635,0.22065 0.17,0.7526 -0.854,-0.38285 0.411,0.81003 -0.257,0.2962 -0.427,-0.269 0.501,0.74051 -0.659,0.49065 0.728,0.11586 -0.778,0.54304 0.823,0.32945 -0.322,0.20956 0,0 -0.409,-0.0544 -0.478,-0.77074 -0.065,-0.40501 -0.747,-0.20956 0.482,1.21706 -0.86,-0.0564 -0.126,0.57628 -0.394,-0.0856 0.802,0.89062 -0.761,0.42013 0.342,0.29117 0.412,-0.43323 0.419,1.01355 -1.49,0.91883 -0.023,1.30773 -0.771,-0.0544 -0.025,-0.81406 -2.174,-0.0745 -0.188,-0.86444 -0.652,0.90373 -0.962,-0.0846 -1.452,-0.8997 0.043,-0.39493 -0.493,0.0474 0.223,-0.64782 -0.88,-0.72439 -1.419,-0.3758 -0.457,-0.96619 0.132,-1.29262 -0.805,-1.09817 0.754,-0.89969 -1.116,-0.0252 0.337,-0.39998 -0.427,-0.63573 0.141,-0.77577 -1.099,0.0302 -1.605,-1.52736 -0.271,0.79592 -0.37,-0.16724 -0.471,0.56823 0.181,0.98633 0.915,0.0967 0.1,0.27001 0.482,0.0484 0.34,0.5511 -0.33,0.55917 0.868,0.44934 0.666,-0.19646 0.096,0.90372 -2.079,0.32139 -0.745,-1.09313 -0.974,-0.0766 -0.421,0.33046 0.354,0.90272 -0.802,0.10679 -0.577,-0.59442 0.05,-0.96015 -0.475,-0.29217 -0.782,0.29419 -0.259,-1.23217 -0.938,0.44128 -0.473,-1.075 0.437,-0.19041 -1.635,-1.10019 -0.08,-0.83522 -0.534,-0.0171 0.038,0.5249 -0.835,-0.17429 0.082,-0.7516 -0.721,0.16826 -0.85,-1.3964 -1.06,-0.12896 -0.42,-2.04824 -0.792,0.95209 -0.89,2.71823 0.437,0.74554 0.245,-0.96619 2.421,0.60853 0.87,2.37165 -0.791,0.24885 -0.609,-0.57427 -0.414,0.85939 -0.652,0.15516 0.192,0.33852 -1.349,0.80499 0.017,1.44072 -2.15,0.71733 -1.452,1.01858 -0.407,1.58177 0.509,0.1743 -0.255,0.88156 0.293,0.20352 -0.902,0.28612 -1.198,2.31725 0.452,0.53397 0.184,2.16612 0.724,0.53297 0.724,-0.58234 0.467,0.31031 1.284,-0.52893 0.038,0.65688 2.236,1.56968 0.599,1.00649 1.038,0.20553 -0.216,1.478 1.122,0.36471 -0.072,0.54707 1.705,1.21505 0.657,-0.17833 0.846,0.84025 1.026,0.16322 0.256,-0.62969 1.214,0.10982 -0.13,-0.67402 0.995,0.0363 0.601,1.16568 -0.465,1.42661 0.588,0.3758 -0.027,0.68711 0.941,0.92589 0.373,-0.30225 0.4,0.74152 1.793,0.25893 -1.143,0.76872 0.046,0.91984 -0.503,0.0343 0.263,0.79088 -0.51,0.39192 -1.635,-1.0216 -0.861,0.90271 -0.645,-0.43423 -0.438,0.30628 -0.896,-0.73648 -1.929,0.0806 -1.073,0.6589 -1.384,-0.78786 -1.127,0.35665 0.352,1.25837 -0.416,0.36471 0.211,1.08911 -0.342,0.673 0.361,0.33752 -1.18,1.53844 0.085,0.54204 -1.252,0.15414 -0.322,0.65588 0.452,0.42718 -0.477,0.60853 -0.999,-0.69114 -0.285,0.46949 -0.005,-0.98835 -0.745,-0.95309 -1.849,0.53901 0.753,1.73793 -0.587,0.24885 -0.24,1.03772 -0.286,-0.3768 -0.346,0.97526 -0.74,0.23071 -0.122,1.11026 -1.134,1.2624 2.873,3.71464 1.093,1.03873 1.573,0.50375 1.21,1.27952 2.416,0.14205 1.681,0.75663 0.551,1.09717 0.274,-0.69417 0.38,0.0161 0.911,0.45741 1.522,-0.10478 0.674,0.81607 -0.057,1.79032 -0.68,0.72137 0.224,1.08205 -0.325,0.12695 0.11,0.42516 0.537,-0.0232 0.033,2.33034 0.66,-0.31535 0.257,0.537 -0.754,0.15213 -0.072,1.49412 -0.616,0.003 -0.909,1.02865 -1.73,0.19042 0.539,0.98433 -0.883,0.72136 0.402,0.45841 -0.358,2.82402 0.644,0.12594 -0.242,0.8201 1.342,-0.16725 0.299,1.26643 1.752,1.64524 1.164,-0.3224 -0.158,1.22411 -0.537,-0.0333 -0.165,0.54405 0.103,1.30773 -0.603,0.35363 0.263,0.8332 -1.02,0.30527 0.48,0.99944 1.599,0.84731 0.364,-0.0222 0.079,-0.78585 0.73,0.60249 1.271,-0.12292 0.119,0.49468 1.581,-0.0917 -0.267,0.70726 -0.427,-0.19545 -0.853,1.45483 -1.063,0.68509 0.07,2.08955 -0.558,0.0433 0.444,0.29319 -0.136,0.78383 0.71,0.10579 0.387,0.7264 -0.096,0.93899 0.769,-10e-4 0.45,0.79189 -0.19,1.1012 -0.821,0.7395 0.84,1.61502 -0.561,1.63416 0.526,0.18135 -0.421,0.9279 -1.438,0.54707 -0.546,0.86242 0.32,0.60551 -0.251,2.10667 0.631,0.74857 -1.201,-0.1884 -0.4,1.7198 -1.219,1.11731 -0.11,0.73044 -1.14,-0.0856 -1.31,2.28903 0.364,1.4377 -0.795,1.59688 0.167,1.39438 -0.6,0.52692 -0.116,-0.39595 -0.669,0.0756 -0.262,1.14754 -0.707,-0.58738 0.654,-1.15459 -2.214,0.53297 -0.466,0.48158 -0.143,1.94951 -0.559,0.0252 -0.219,-1.33997 -0.833,0.22265 -1.147,0.89768 0.289,1.17071 -1.162,-0.19545 -1.129,-2.59733 0.291,-1.05485 -0.493,-0.74756 1.133,-1.43266 0.338,-1.19388 -0.437,-2.07545 -0.785,-0.72338 -2.007,-0.2962 0.739,-2.10064 -1.169,1.91727 -1.346,-0.58032 -0.548,-0.88357 -0.258,-2.75349 -0.482,-0.65487 -0.829,-0.14811 1.225,1.70469 -0.047,2.4059 1.437,1.33292 2.657,0.37781 1.116,1.93742 -2.651,1.94749 -0.192,0.0635 -1.522,3.44766 -1.07,1.29261 -0.823,0.15818 -2.096,2.22455 -0.762,-0.10578 -1.332,0.95208 -4.348,1.1012 0,0 -0.489,-0.81809 0.255,-1.40445 -0.584,-0.49368 0.015,-0.71935 -1.539,0.0191 -0.377,-0.57931 -1.878,-0.63573 -0.577,-3.17462 -1.41,-0.4302 -0.191,0.96921 -1.356,0.51181 0.023,1.075 -1.349,-0.11183 -0.676,-0.9531 0.762,-1.84775 -0.35,-1.17877 -1.264,-0.95107 -2.622,-0.26598 -0.872,-1.33191 -1.567,0.23676 0.153,-1.62509 0,0 0.927,0.0886 0.188,-0.0554 0.505,0.003 0.204,-0.55111 0.042,-0.58737 0.094,0.33147 1.451,-0.0635 0.011,-0.95209 -1.193,-0.69114 0.309,-1.62005 -1.71,-0.66193 -0.353,-1.14452 0.918,0.0262 0.196,-0.55211 -0.81,-1.67043 -2.267,-0.0766 -0.708,-2.21649 -1.646,-1.074 -0.684,0.43524 -1.894,-1.70569 0.349,-1.91021 0.633,-0.82212 -0.633,-0.60954 0.787,-0.59341 0.296,0.34557 0.708,-0.2287 0.459,-0.97828 -0.587,0.47856 -0.312,-0.53901 -1.698,-0.11083 -0.485,0.46849 -1.984,-0.88861 -1.796,0.48662 -1.307,-1.11631 -0.282,-0.96216 -1.854,-0.58233 -0.231,-0.79693 -2.553,0.32038 -1.203,-1.47799 -0.543,-0.0181 -0.109,-1.55155 1.081,-1.3843 -0.245,-0.93999 0.616,-0.13098 -0.688,-0.89969 0.066,-1.37725 1.63,0.35666 2.163,-0.89265 -0.764,-1.32687 0.756,-0.73648 2.05,0.36774 0.016,2.16611 1.579,0.39091 0.372,-0.31434 -0.295,0.77779 0.388,0.36774 0.739,-0.49267 0.45,0.48259 0.299,-0.18941 -0.296,-0.35262 1.504,-0.89063 -0.382,-0.31534 0.089,-1.06694 0.48,-0.94504 1.229,-0.56722 0.005,-0.46949 1.859,0.0151 1.318,-0.96619 2.14,-0.53498 0.792,0.0171 0.135,0.37076 1.129,-0.22367 0.58,-1.68957 -0.563,-1.61099 0.584,0.46043 1.057,-0.75361 0.084,-0.41811 0.414,-0.40199 0.866,0.80499 0.639,-0.46949 3.292,1.61199 0.515,0.0151 0.37,-0.57729 -0.743,-1.08608 1.355,0.29116 -0.148,0.3083 0.628,0.23071 0.505,0.10579 0.115,-1.8548 0.465,0.78081 0.505,-0.58737 -0.057,-1.31075 -0.635,-0.23979 -0.493,-1.72383 1.977,0.23374 -0.355,0.61055 0.262,0.19344 0.602,-0.30326 2.121,0.63774 -0.505,-0.61759 1.023,-0.12191 0.582,-0.60147 -0.404,-0.28009 0.05,-1.4518 1.729,0.68913 -0.146,-0.49368 0.804,-0.5108 -0.8,-0.61256 2.516,0.134 0.063,-0.83521 -1.148,-0.58435 -0.041,-0.71129 0.955,-0.0907 0.606,-1.04981 0.962,-0.26598 1.125,-2.37165 -0.529,-0.18236 0.799,-1.84069 -0.34,-0.37378 -0.241,0.45136 0.234,-1.24729 -0.773,-0.84428 1.649,0.70827 0.819,-0.269 0.474,-0.71835 -0.779,-0.3899 0.604,-0.0423 -0.356,-0.32442 0.604,-0.73648 -0.561,-0.35766 0.297,-1.09615 -1.278,-0.38386 -0.453,-0.64178 0.407,-0.50475 -0.048,0.56722 0.403,-0.0242 0.463,-0.67905 -0.188,-0.67704 0.645,-0.0353 -0.198,-0.65689 1.767,-1.00548 -0.144,-0.76671 -1.874,-2.27795 -2.103,-1.46389 0.231,-2.99529 0,0 1.027,0.49266 -0.29,-0.81305 0.705,-1.00749 -1.518,-1.26844 0.102,-0.92388 -0.484,-0.13299 -0.139,-0.62867 0.466,-0.91985 0.572,0.24281 0.526,-0.70626 0.62,-0.0191 0.33,-1.17575 0.414,0.27203 0.566,-0.74152 1.256,0.26497 0.013,0.51584 0.368,0.19948 0.068,-0.37982 0.42,0.56319 0.896,0.13097 0.051,-0.54405 -0.776,-0.76267 -0.308,-1.16769 0.696,-1.06795 -0.392,-0.0927 0.272,-1.25131 -1.834,-0.79391 -0.599,-1.08708 -0.71,0.0363 0.252,-1.04981 -0.568,-0.32139 0.576,-0.54002 -1.843,-0.45942 -0.399,-0.94805 0.548,-0.54405 0.255,-2.54393 1.482,-1.08608 0.381,0.51483 0.142,-0.36169 0.633,0.0725 -0.085,-1.65028 1.026,0.25993 0.51,-0.8604 0.678,0.0463 1.563,-1.80242 1.461,-0.67502 1.625,-1.69058 -0.509,-0.63774 -0.627,0.13601 -0.15,-0.43524 0.784,-0.65084 -0.814,-0.59443 -0.058,-0.68207 -0.68,0.0997 -0.309,-0.43524 1.138,-0.97929 -0.045,-0.46042 -1.318,0.34255 -0.479,0.6186 -0.822,-0.5773 0,0 0.002,-0.009 0,0 -0.017,-0.0796 0,0 1.206,-2.27291 0.575,-3.17261 -0.302,-2.2044 -0.778,-0.7798 0.203,-0.51886 -0.536,-0.69921 0.303,-0.82715 -0.889,-0.44129 -0.325,-0.73144 -0.82,-0.0292 -0.347,-1.20295 -0.618,-0.42012 0.582,-1.54349 -0.11,-1.14351 z"}]};var as=1920,os=1080,Pa=document.getElementById("gl");Pa.width=as;Pa.height=os;var je=new H0({canvas:Pa,antialias:!0,alpha:!0});je.setPixelRatio(1);je.setSize(as,os,!1);je.outputColorSpace=xe;je.toneMapping=ga;je.shadowMap.enabled=!0;je.shadowMap.type=ma;var La=(i,t,e)=>Math.max(t,Math.min(e,i)),Qe=(i,t,e)=>La((i-t)/(e-t),0,1),jn=i=>(i=La(i,0,1),i*i*(3-2*i)),Ki=(i,t,e)=>i+(t-i)*e;function Nd(i){return()=>(i=i*16807%2147483647,(i-1)/2147483646)}function jt(i,t,e,n,s,r){let a=new de(i,t);return a.position.set(e,n,s),a.castShadow=!0,a.receiveShadow=!0,r.add(a),a}var We=(i,t=.7,e=0)=>new Zi({color:i,roughness:t,metalness:e}),Me=new W0;Me.background=new Nt(854281);Me.fog=new G0(854281,14,26);var Qi=new ve(30,as/os,.05,60);Me.add(new j0(16773344,1708560,1.1));var Ln=new ts(16770760,2.2);Ln.position.set(-4,9,5);Ln.castShadow=!0;Ln.shadow.mapSize.set(2048,2048);Object.assign(Ln.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:30});Ln.shadow.bias=-6e-4;Ln.shadow.radius=3;Me.add(Ln,Ln.target);var Da=612,Ua=696,w1=(i,t)=>new I(i/100-Da/200,0,t/100-Ua/200),Ca=2048/Da,Pn=document.createElement("canvas");Pn.width=2048;Pn.height=Math.round(Ua*Ca);{let i=Pn.getContext("2d");i.fillStyle="#0d0909",i.fillRect(0,0,Pn.width,Pn.height),i.fillStyle="rgba(240,233,227,.07)";for(let e=12;e<Pn.height;e+=34)for(let n=12;n<Pn.width;n+=34)i.fillRect(n,e,3,3);i.setTransform(Ca,0,0,Ca,0,0);let t=y1.locations.map(e=>new Path2D(e.path));i.lineJoin="round",i.strokeStyle="rgba(240,233,227,.75)",i.lineWidth=1.6,t.forEach(e=>i.stroke(e)),i.fillStyle="#3a2d29",i.strokeStyle="#3a2d29",i.lineWidth=.8,t.forEach(e=>{i.fill(e),i.stroke(e)}),i.strokeStyle="rgba(240,233,227,.13)",i.lineWidth=.45,t.forEach(e=>i.stroke(e))}var Na=new X0(Pn);Na.colorSpace=xe;Na.anisotropy=je.capabilities.getMaxAnisotropy();var Fa=new de(new Jn(Da/100,Ua/100),new Zi({map:Na,roughness:.95}));Fa.rotation.x=-Math.PI/2;Fa.receiveShadow=!0;Me.add(Fa);var cs=new de(new Jn(60,60),We(854281,1));cs.rotation.x=-Math.PI/2;cs.position.y=-.002;cs.receiveShadow=!0;Me.add(cs);var gn=w1(197,563),Fd=new Je({color:13901867}),Kd=jt(new Ke(.05,.05,.012,32),Fd,gn.x,.006,gn.z,Me),Od=[0,1,2].map(()=>{let i=new de(new Yi(.9,1,48),new Je({color:13901867,transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.set(gn.x,.008,gn.z),Me.add(i),i}),Bd=[[-.2,.12],[.17,.16]].map(([i,t])=>{let e=gn.clone().add(new I(i,0,t)),n=jt(new Ke(.028,.028,.01,24),new Je({color:16757611}),e.x,.005,e.z,Me),s=new de(new Yi(.85,1,40),new Je({color:16757611,transparent:!0,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s.position.set(e.x,.007,e.z),Me.add(s),{dot:n,ring:s}}),ti=We(15788515,.45),Aa=We(9276040,.5,.3),Ii=We(1380367,.5),M1=We(13901867,.5);function zd(){let i=new Le,t=new Le;i.add(t);let e=.034,n=.34,s=.062;jt(new Ke(e,e,n,16),ti,0,s,0,t).rotation.x=Math.PI/2;let r=jt(new $n(e,16,12,0,Math.PI*2,0,Math.PI/2),ti,0,s,n/2,t);r.rotation.x=Math.PI/2,r.scale.y=1.7;let a=jt(new Ke(e,e*.3,.12,16),ti,0,s+.008,-n/2-.06,t);a.rotation.x=-Math.PI/2,[-1,1].forEach(h=>{jt(new ce(.003,.008,n*.92),M1,h*(e+8e-4),s+.004,0,t),jt(new ce(.003,.006,n*.8),Ii,h*(e*.93+9e-4),s+.016,.01,t);let d=new ce(.2,.007,.075),f=d.attributes.position;for(let p=0;p<f.count;p++){let g=f.getX(p);f.setZ(p,f.getZ(p)-Math.abs(g+.1)*.45+(f.getZ(p)<0?0:-Math.abs(g+.1)*.2))}d.computeVertexNormals(),jt(d,ti,h*.115,s-.012,0,t).scale.x=h,jt(new Ke(.013,.011,.055,12),Aa,h*.09,s-.03,.035,t).rotation.x=Math.PI/2,jt(new ce(.08,.004,.035),ti,h*.045,s+.012,-n/2-.085,t)}),jt(new ce(.005,.075,.06),ti,0,s+.05,-n/2-.08,t).rotation.x=-.45,jt(new ce(.006,.03,.03),M1,0,s+.07,-n/2-.095,t).rotation.x=-.45,[[0,.12],[-.04,-.02],[.04,-.02]].forEach(([h,d])=>jt(new Ke(.008,.008,.006,10),Ii,h,.008,d,t).rotation.z=Math.PI/2);let o=jt(new ce(.003,.032,.018),Ii,-e-.001,s+.002,.11,t),c=new Le;c.position.set(-e-.004,0,.11),t.add(c);let l=jt(new ce(.075,.004,.024),Aa,-.034,.023,0,c);return l.rotation.z=.62,jt(new ce(.075,.022,.002),Aa,-.034,.035,.012,c).rotation.z=.62,{group:i,body:t,door:o,stairs:c}}var S1=[9263675,7226155,10906952,5977893,12157024],b1=[13901867,15183946,3108723,15788515,8015776,3894707,13132859,6064714];function kd(i,t){let e=new Le,n=We(b1[Math.floor(i()*b1.length)],.8),s=We(S1[Math.floor(i()*S1.length)],.7),r=[-1,1].map(c=>{let l=new Le;return l.position.set(c*.007,.034,0),e.add(l),jt(new ce(.009,.034,.01),Ii,0,-.017,0,l),l});jt(new $0(.013,.026,4,10),n,0,.056,0,e).scale.x=1.15,jt(new $n(.011,12,10),s,0,.088,0,e),jt(new $n(.0115,12,8,0,Math.PI*2,0,Math.PI/2),Ii,0,.09,-.001,e);let a=We(10181162,.5),o=We(1710618,.6);if(t==="guitar"){jt(new $n(.02,12,10),a,.004,.055,-.019,e).scale.set(.8,1.2,.35);let l=jt(new ce(.006,.05,.004),a,.012,.09,-.02,e);l.rotation.z=-.35}if(t==="drum"){let c=jt(new Ke(.016,.016,.022,16),We(13132859,.6),0,.05,.02,e);c.rotation.x=Math.PI/2}return t==="violin"&&jt(new ce(.008,.016,.045),o,.02,.03,0,e),t==="bag"&&jt(new ce(.014,.02,.02),We(7031343,.8),-.019,.03,0,e),{group:e,legs:r}}var Vd=[[186,210],[92,341],[422,350],[493,269]],E1=[[-.24,-.56],[-.5,-.22],[.3,-.52],[.48,-.16]],Oa=.85,T1=1.35,Hd=[["bag","guitar",0,"drum",0,"violin"],["guitar",0,"violin",0,"drum",0],[0,"drum","bag","guitar",0,"violin"],["violin",0,"guitar",0,"bag","drum"]],Gd=600,A1=230,Ia=900,R1=240,C1=2300,ss=150,Wd=new Je({color:15788515,transparent:!0,opacity:.75,depthWrite:!1});function Xd(i,t){let n=[],s=new I(t.z-i.z,0,i.x-t.x).normalize();for(let r=0;r<46;r++){let a=(r+.5)/46,o=Math.sin(Math.PI*a)*.2,c=i.clone().lerp(t,a).addScaledVector(s,o),l=i.clone().lerp(t,a+.01).addScaledVector(s,Math.sin(Math.PI*(a+.01))*.2),h=new de(new ce(.018,.002,.055),Wd);h.position.set(c.x,.006,c.z),h.rotation.y=Math.atan2(l.x-c.x,l.z-c.z),h.visible=!1,Me.add(h),n.push({d:h,k:a,p:c})}return{dashes:n,side:s}}var I1=Vd.map(([i,t],e)=>{let n=w1(i,t),s=gn.clone().add(new I(E1[e][0],0,E1[e][1])),r=s.clone().sub(n),a=Math.atan2(r.x,r.z),o=zd();o.group.position.copy(n),o.group.rotation.y=a,o.group.scale.setScalar(Oa),Me.add(o.group);let c=Nd(101+e*37),l=Hd[e].map(f=>{let p=kd(c,f||null);return p.group.scale.setScalar(T1),Me.add(p.group),p}),h=Gd+e*220,d=h+(l.length-1)*A1+Ia+R1+150;return{o:n,slot:s,heading:a,pl:o,people:l,start:h,close:d,takeoff:d+200+e*180,r:c,trail:Xd(n,s)}}),rs=I1[3].takeoff+C1;function Ra(i,t,e,n){return new I(t,e,n).multiplyScalar(Oa).applyAxisAngle(new I(0,1,0),i.heading).add(i.o)}function qd(i){I1.forEach((c,l)=>{c.people.forEach((M,N)=>{let T=c.start+N*A1,A=(i-T)/Ia,D=(i-T-Ia)/R1,S=Ra(c,-.42-N%3*.07,0,-.1+Math.floor(N/3)*.1+N%2*.03),y=Ra(c,-.115,0,.11),R=Ra(c,-.04,.03,.11),k,O=!1,V;A<0?(k=S,V=c.heading-Math.PI/2+Math.sin(N*2.1)*.6):A<1?(k=S.clone().lerp(y,jn(A)),O=!0,V=Math.atan2(y.x-S.x,y.z-S.z)):(k=y.clone().lerp(R,La(D,0,1)),O=D<1,V=c.heading+Math.PI/2),M.group.position.copy(k),M.group.position.y+=O?Math.abs(Math.sin(i/90+N))*.004:0,M.group.rotation.y=V,M.legs.forEach((W,Q)=>{W.rotation.x=O?Math.sin(i/90+N+Q*Math.PI)*.7:0});let J=jn(Qe(i,ss+l*120+150+N*40,ss+l*120+450+N*40));M.group.scale.setScalar(T1*J),M.group.visible=D<1&&J>0});let h=Qe(i,c.close-150,c.close+150);c.pl.door.material=h>.5?ti:Ii,c.pl.stairs.position.x=-.038-h*.05,c.pl.stairs.visible=h<1;let d=Qe(i,c.takeoff,c.takeoff+C1),f=d*d*(3-2*d),p=Math.sin(Math.PI*Qe(d,.1,.9)),g=jn(Qe(d,.06,.22))*(1-jn(Qe(d,.8,.96))),x=Math.sin(Math.PI*f)*.2,m=c.o.clone().lerp(c.slot,f).addScaledVector(c.trail.side,x);m.y=p*.22;let u=Math.min(1,f+.01),E=c.o.clone().lerp(c.slot,u).addScaledVector(c.trail.side,Math.sin(Math.PI*u)*.2);c.pl.group.position.copy(m),d>0&&d<1&&(c.pl.group.rotation.y=Math.atan2(E.x-m.x,E.z-m.z)),c.pl.body.rotation.x=0;let w=jn(Qe(i,ss+l*120,ss+l*120+350));c.pl.group.scale.setScalar(Oa*w*(1-.42*g)),c.trail.dashes.forEach(M=>{M.d.visible=d>0&&M.k<f-.02})});let t=Qe(i,1100,1600);Od.forEach((c,l)=>{let h=(i/1800+l/3)%1;c.scale.setScalar(.06+h*.32),c.material.opacity=(1-h)*.8}),Bd.forEach((c,l)=>{let h=(i/1400+l*.5)%1;c.ring.scale.setScalar(.03+h*.16),c.ring.material.opacity=(1-h)*.9*t,c.dot.scale.setScalar(.001+t)});let e=jn(Qe(i,rs+2200,rs+4000)),n=new I(Ki(1.5,gn.x,e),0,Ki(.42,gn.z-.25,e)),s=Ki(10.2-.3*jn(Qe(i,0,rs)),2.4,Math.pow(e,.8)),r=Ki(.78,1.12,e),a=Ki(-.04,.02,e);Qi.position.set(n.x+Math.sin(a)*Math.cos(r)*s,Math.sin(r)*s,n.z+Math.cos(a)*Math.cos(r)*s),Qi.lookAt(n),je.setClearAlpha(1),je.render(Me,Qi);let o=gn.clone().project(Qi);return{bx:(o.x+1)/2*as,by:(1-o.y)/2*os,zoom:e}}var Yd=new Promise(i=>{je.compile(Me,Qi),requestAnimationFrame(()=>i())});window.OTC_FEST={ready:Yd,renderMap:qd,MAP_END:rs+2500,LAND:rs};window.dispatchEvent(new Event("otc-fest"));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
