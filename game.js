(()=>{var ug=Object.defineProperty;var Nn=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var dg=(n,e)=>{for(var t in e)ug(n,t,{get:e[t],enumerable:!0})};function On(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function Xt(n,e,t){return Math.max(e,Math.min(t,n))}function gh(n,e){return(n%e+e)%e}function d_(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function f_(n,e,t){return n!==e?(t-n)/(e-n):0}function Jr(n,e,t){return(1-t)*n+t*e}function p_(n,e,t,i){return Jr(n,e,1-Math.exp(-t*i))}function m_(n,e=1){return e-Math.abs(gh(n,e*2)-e)}function g_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function __(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function x_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function v_(n,e){return n+Math.random()*(e-n)}function y_(n){return n*(.5-Math.random())}function M_(n){n!==void 0&&(Dd=n);let e=Dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function E_(n){return n*$r}function w_(n){return n*pr}function Ac(n){return(n&n-1)===0&&n!==0}function T_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ca(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function S_(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Tt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function op(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function b_(){let n=oo("canvas");return n.style.display="block",n}function Kr(n){n in Hd||(Hd[n]=!0,console.warn(n))}function lr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function jl(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Pa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function $l(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){us.fromArray(n,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),h=i.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function rc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function k_(n,e,t,i,s,r,o,a){let l;if(e.side===Ft?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ni,a),l===null)return null;oa.copy(a),oa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(oa);return c<t.near||c>t.far?null:{distance:c,point:oa.clone(),object:n}}function aa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,js),n.getVertexPosition(l,Zs),n.getVertexPosition(c,$s);let h=k_(n,e,t,i,js,Zs,$s,ra);if(h){s&&(na.fromBufferAttribute(s,a),ia.fromBufferAttribute(s,l),sa.fromBufferAttribute(s,c),h.uv=_s.getInterpolation(ra,js,Zs,$s,na,ia,sa,new ie)),r&&(na.fromBufferAttribute(r,a),ia.fromBufferAttribute(r,l),sa.fromBufferAttribute(r,c),h.uv1=_s.getInterpolation(ra,js,Zs,$s,na,ia,sa,new ie),h.uv2=h.uv1),o&&(Zd.fromBufferAttribute(o,a),$d.fromBufferAttribute(o,l),Jd.fromBufferAttribute(o,c),h.normal=_s.getInterpolation(ra,js,Zs,$s,Zd,$d,Jd,new E),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new E,materialIndex:0};_s.getNormal(js,Zs,$s,u.normal),h.face=u}return h}function gr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=gr(n[t]);for(let s in i)e[s]=i[s]}return e}function z_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lp(n){return n.getRenderTarget()===null?n.outputColorSpace:xt.workingColorSpace}function cp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function q_(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=n.SHORT;else if(u instanceof Uint32Array)_=n.UNSIGNED_INT;else if(u instanceof Int32Array)_=n.INT;else if(u instanceof Int8Array)_=n.BYTE;else if(u instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,c),f.count===-1&&g.length===0&&n.bufferSubData(u,0,d),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];t?n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}function by(n,e,t,i,s,r,o){let a=new he(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(m,p){let y=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?_(a,l):x&&x.isColor&&(_(x,1),y=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===el)?(h===void 0&&(h=new B(new Re(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:gr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=xt.getTransfer(x.colorSpace)!==Pt,(u!==x||d!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new B(new rn(2,2),new Cn({name:"BackgroundMaterial",uniforms:gr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=xt.getTransfer(x.colorSpace)!==Pt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(ca,lp(n)),i.buffers.color.setClear(ca.r,ca.g,ca.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(a,l)},render:g}}function Ry(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(L,O,V,N,F){let k=!1;if(o){let X=_(N,V,O);c!==X&&(c=X,f(c.object)),k=p(L,N,V,F),k&&y(L,N,V,F)}else{let X=O.wireframe===!0;(c.geometry!==N.id||c.program!==V.id||c.wireframe!==X)&&(c.geometry=N.id,c.program=V.id,c.wireframe=X,k=!0)}F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(k||h)&&(h=!1,U(L,O,V,N),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(L){return i.isWebGL2?n.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return i.isWebGL2?n.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function _(L,O,V){let N=V.wireframe===!0,F=a[L.id];F===void 0&&(F={},a[L.id]=F);let k=F[O.id];k===void 0&&(k={},F[O.id]=k);let X=k[N];return X===void 0&&(X=m(d()),k[N]=X),X}function m(L){let O=[],V=[],N=[];for(let F=0;F<s;F++)O[F]=0,V[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:N,object:L,attributes:{},index:null}}function p(L,O,V,N){let F=c.attributes,k=O.attributes,X=0,ee=V.getAttributes();for(let re in ee)if(ee[re].location>=0){let Q=F[re],pe=k[re];if(pe===void 0&&(re==="instanceMatrix"&&L.instanceMatrix&&(pe=L.instanceMatrix),re==="instanceColor"&&L.instanceColor&&(pe=L.instanceColor)),Q===void 0||Q.attribute!==pe||pe&&Q.data!==pe.data)return!0;X++}return c.attributesNum!==X||c.index!==N}function y(L,O,V,N){let F={},k=O.attributes,X=0,ee=V.getAttributes();for(let re in ee)if(ee[re].location>=0){let Q=k[re];Q===void 0&&(re==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),re==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let pe={};pe.attribute=Q,Q&&Q.data&&(pe.data=Q.data),F[re]=pe,X++}c.attributes=F,c.attributesNum=X,c.index=N}function x(){let L=c.newAttributes;for(let O=0,V=L.length;O<V;O++)L[O]=0}function v(L){M(L,0)}function M(L,O){let V=c.newAttributes,N=c.enabledAttributes,F=c.attributeDivisors;V[L]=1,N[L]===0&&(n.enableVertexAttribArray(L),N[L]=1),F[L]!==O&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,O),F[L]=O)}function w(){let L=c.newAttributes,O=c.enabledAttributes;for(let V=0,N=O.length;V<N;V++)O[V]!==L[V]&&(n.disableVertexAttribArray(V),O[V]=0)}function R(L,O,V,N,F,k,X){X===!0?n.vertexAttribIPointer(L,O,V,F,k):n.vertexAttribPointer(L,O,V,N,F,k)}function U(L,O,V,N){if(i.isWebGL2===!1&&(L.isInstancedMesh||N.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let F=N.attributes,k=V.getAttributes(),X=O.defaultAttributeValues;for(let ee in k){let re=k[ee];if(re.location>=0){let j=F[ee];if(j===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let Q=j.normalized,pe=j.itemSize,Le=t.get(j);if(Le===void 0)continue;let we=Le.buffer,ke=Le.type,Me=Le.bytesPerElement,le=i.isWebGL2===!0&&(ke===n.INT||ke===n.UNSIGNED_INT||j.gpuType===Zf);if(j.isInterleavedBufferAttribute){let Oe=j.data,I=Oe.stride,ce=j.offset;if(Oe.isInstancedInterleavedBuffer){for(let J=0;J<re.locationSize;J++)M(re.location+J,Oe.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let J=0;J<re.locationSize;J++)v(re.location+J);n.bindBuffer(n.ARRAY_BUFFER,we);for(let J=0;J<re.locationSize;J++)R(re.location+J,pe/re.locationSize,ke,Q,I*Me,(ce+pe/re.locationSize*J)*Me,le)}else{if(j.isInstancedBufferAttribute){for(let Oe=0;Oe<re.locationSize;Oe++)M(re.location+Oe,j.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Oe=0;Oe<re.locationSize;Oe++)v(re.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,we);for(let Oe=0;Oe<re.locationSize;Oe++)R(re.location+Oe,pe/re.locationSize,ke,Q,pe*Me,pe/re.locationSize*Oe*Me,le)}}else if(X!==void 0){let Q=X[ee];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(re.location,Q);break;case 3:n.vertexAttrib3fv(re.location,Q);break;case 4:n.vertexAttrib4fv(re.location,Q);break;default:n.vertexAttrib1fv(re.location,Q)}}}}w()}function T(){H();for(let L in a){let O=a[L];for(let V in O){let N=O[V];for(let F in N)g(N[F].object),delete N[F];delete O[V]}delete a[L]}}function S(L){if(a[L.id]===void 0)return;let O=a[L.id];for(let V in O){let N=O[V];for(let F in N)g(N[F].object),delete N[F];delete O[V]}delete a[L.id]}function P(L){for(let O in a){let V=a[O];if(V[L.id]===void 0)continue;let N=V[L.id];for(let F in N)g(N[F].object),delete N[F];delete V[L.id]}}function H(){W(),h=!0,c!==l&&(c=l,f(c.object))}function W(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:H,resetDefaultState:W,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:v,disableUnusedAttributes:w}}function Ay(n,e,t,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,g;if(s)f=n,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Cy(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,v=o||e.has("OES_texture_float"),M=x&&v,w=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:v,floatVertexTextures:M,maxSamples:w}}function Py(n){let e=this,t=null,i=0,s=!1,r=!1,o=new yi,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,x=y*4,v=p.clippingState||null;l.value=v,v=h(g,d,x,f);for(let M=0;M!==x;++M)v[M]=t[M];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Ly(n){let e=new WeakMap;function t(o,a){return a===io?o.mapping=hr:a===Sc&&(o.mapping=ur),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===io||a===Sc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ic(l.height/2);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}function Iy(n){let e=[],t=[],i=[],s=n,r=n-rr+1+Kd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-rr?l=Kd[o-n+rr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let w=0;w<f;w++){let R=w%3*2/3-1,U=w>2?0:-1,T=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];y.set(T,_*g*w),x.set(d,m*g*w);let S=[w,w,w,w,w,w];v.set(S,p*g*w)}let M=new je;M.setAttribute("position",new Ne(y,_)),M.setAttribute("uv",new Ne(x,m)),M.setAttribute("faceIndex",new Ne(v,p)),e.push(M),s>rr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function tf(n,e,t){let i=new Ti(n,e,t);return i.texture.mapping=el,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ha(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Uy(n,e,t){let i=new Float32Array(gs),s=new E(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function nf(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function sf(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function xh(){return`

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
	`}function Ny(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===io||l===Sc,h=l===hr||l===ur;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Ba(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Ba(n));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Dy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Hy(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let x=0,v=y.length;x<v;x+=3){let M=y[x+0],w=y[x+1],R=y[x+2];d.push(M,w,w,R,R,M)}}else if(g!==void 0){let y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){let M=x+0,w=x+1,R=x+2;d.push(M,w,w,R,R,M)}}else return;let m=new(op(d)?Da:Na)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Oy(n,e,t,i){let s=i.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,g){n.drawElements(r,g,a,f*l),t.update(g,r,1)}function u(f,g,_){if(_===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,_),t.update(g,r,_)}function d(f,g,_){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,_);let p=0;for(let y=0;y<_;y++)p+=g[y];t.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function By(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Fy(n,e){return n[0]-e[0]}function ky(n,e){return Math.abs(e[1])-Math.abs(n[1])}function zy(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new Rt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==g){let L=function(){H.dispose(),r.delete(h),h.removeEventListener("dispose",L)};_!==void 0&&_.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],U=0;y===!0&&(U=1),x===!0&&(U=2),v===!0&&(U=3);let T=h.attributes.position.count*U,S=1;T>e.maxTextureSize&&(S=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let P=new Float32Array(T*S*4*g),H=new Ia(P,T,S,g);H.type=Mi,H.needsUpdate=!0;let W=U*4;for(let O=0;O<g;O++){let V=M[O],N=w[O],F=R[O],k=T*S*4*O;for(let X=0;X<V.count;X++){let ee=X*W;y===!0&&(o.fromBufferAttribute(V,X),P[k+ee+0]=o.x,P[k+ee+1]=o.y,P[k+ee+2]=o.z,P[k+ee+3]=0),x===!0&&(o.fromBufferAttribute(N,X),P[k+ee+4]=o.x,P[k+ee+5]=o.y,P[k+ee+6]=o.z,P[k+ee+7]=0),v===!0&&(o.fromBufferAttribute(F,X),P[k+ee+8]=o.x,P[k+ee+9]=o.y,P[k+ee+10]=o.z,P[k+ee+11]=F.itemSize===4?o.w:1)}}_={count:g,texture:H,size:new ie(T,S)},r.set(h,_),h.addEventListener("dispose",L)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let f=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];i[h.id]=g}for(let x=0;x<f;x++){let v=g[x];v[0]=x,v[1]=d[x]}g.sort(ky);for(let x=0;x<8;x++)x<f&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Fy);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let v=a[x],M=v[0],w=v[1];M!==Number.MAX_SAFE_INTEGER&&w?(_&&h.getAttribute("morphTarget"+x)!==_[M]&&h.setAttribute("morphTarget"+x,_[M]),m&&h.getAttribute("morphNormal"+x)!==m[M]&&h.setAttribute("morphNormal"+x,m[M]),s[x]=w,p+=w):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Vy(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function Mr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=rf[s];if(r===void 0&&(r=new Float32Array(s),rf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function il(n,e){let t=of[e];t===void 0&&(t=new Int32Array(e),of[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Gy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function Yy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,i))return;cf.set(i),n.uniformMatrix2fv(this.addr,!1,cf),jt(t,i)}}function jy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,i))return;lf.set(i),n.uniformMatrix3fv(this.addr,!1,lf),jt(t,i)}}function Zy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,i))return;af.set(i),n.uniformMatrix4fv(this.addr,!1,af),jt(t,i)}}function $y(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function eM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function tM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function nM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function iM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function sM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?up:hp;t.setTexture2D(e||r,s)}function rM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||fp,s)}function oM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||pp,s)}function aM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||dp,s)}function lM(n){switch(n){case 5126:return Gy;case 35664:return Wy;case 35665:return Xy;case 35666:return qy;case 35674:return Yy;case 35675:return jy;case 35676:return Zy;case 5124:case 35670:return $y;case 35667:case 35671:return Jy;case 35668:case 35672:return Ky;case 35669:case 35673:return Qy;case 5125:return eM;case 36294:return tM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return aM}}function cM(n,e){n.uniform1fv(this.addr,e)}function hM(n,e){let t=Mr(e,this.size,2);n.uniform2fv(this.addr,t)}function uM(n,e){let t=Mr(e,this.size,3);n.uniform3fv(this.addr,t)}function dM(n,e){let t=Mr(e,this.size,4);n.uniform4fv(this.addr,t)}function fM(n,e){let t=Mr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function pM(n,e){let t=Mr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function mM(n,e){let t=Mr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function gM(n,e){n.uniform1iv(this.addr,e)}function _M(n,e){n.uniform2iv(this.addr,e)}function xM(n,e){n.uniform3iv(this.addr,e)}function vM(n,e){n.uniform4iv(this.addr,e)}function yM(n,e){n.uniform1uiv(this.addr,e)}function MM(n,e){n.uniform2uiv(this.addr,e)}function EM(n,e){n.uniform3uiv(this.addr,e)}function wM(n,e){n.uniform4uiv(this.addr,e)}function TM(n,e,t){let i=this.cache,s=e.length,r=il(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||hp,r[o])}function SM(n,e,t){let i=this.cache,s=e.length,r=il(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fp,r[o])}function bM(n,e,t){let i=this.cache,s=e.length,r=il(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pp,r[o])}function RM(n,e,t){let i=this.cache,s=e.length,r=il(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dp,r[o])}function AM(n){switch(n){case 5126:return cM;case 35664:return hM;case 35665:return uM;case 35666:return dM;case 35674:return fM;case 35675:return pM;case 35676:return mM;case 5124:case 35670:return gM;case 35667:case 35671:return _M;case 35668:case 35672:return xM;case 35669:case 35673:return vM;case 5125:return yM;case 36294:return MM;case 36295:return EM;case 36296:return wM;case 35678:case 36198:case 36298:case 36306:case 35682:return TM;case 35679:case 36299:case 36307:return SM;case 35680:case 36300:case 36308:case 36293:return bM;case 36289:case 36303:case 36311:case 36292:return RM}}function hf(n,e){n.seq.push(e),n.map[e.id]=e}function CM(n,e,t){let i=n.name,s=i.length;for(fc.lastIndex=0;;){let r=fc.exec(i),o=fc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hf(t,c===void 0?new Uc(a,n,e):new Nc(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Dc(a),hf(t,u)),t=u}}}function uf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function IM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function UM(n){let e=xt.getPrimaries(xt.workingColorSpace),t=xt.getPrimaries(n),i;switch(e===t?i="":e===Ra&&t===ba?i="LinearDisplayP3ToLinearSRGB":e===ba&&t===Ra&&(i="LinearSRGBToLinearDisplayP3"),n){case qt:case nl:return[i,"LinearTransferOETF"];case bt:case mh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function df(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+IM(n.getShaderSource(e),o)}else return s}function NM(n,e){let t=UM(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function DM(n,e){let t;switch(e){case kg:t="Linear";break;case zg:t="Reinhard";break;case Vg:t="OptimizedCineon";break;case Gg:t="ACESFilmic";break;case Xg:t="AgX";break;case Wg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function HM(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(or).join(`
`)}function OM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(or).join(`
`)}function BM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function FM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function or(n){return n!==""}function ff(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Hc(n){return n.replace(kM,VM)}function VM(n,e){let t=lt[e];if(t===void 0){let i=zM.get(e);if(i!==void 0)t=lt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Hc(t)}function mf(n){return n.replace(GM,WM)}function WM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gf(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function XM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===dh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function qM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case hr:case ur:e="ENVMAP_TYPE_CUBE";break;case el:e="ENVMAP_TYPE_CUBE_UV";break}return e}function YM(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ur&&(e="ENVMAP_MODE_REFRACTION"),e}function jM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yf:e="ENVMAP_BLENDING_MULTIPLY";break;case Bg:e="ENVMAP_BLENDING_MIX";break;case Fg:e="ENVMAP_BLENDING_ADD";break}return e}function ZM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function $M(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=XM(t),c=qM(t),h=YM(t),u=jM(t),d=ZM(t),f=t.isWebGL2?"":HM(t),g=OM(t),_=BM(r),m=s.createProgram(),p,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(or).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(or).join(`
`),y.length>0&&(y+=`
`)):(p=[gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),y=[f,gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?lt.tonemapping_pars_fragment:"",t.toneMapping!==ti?DM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,NM("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),o=Hc(o),o=ff(o,t),o=pf(o,t),a=Hc(a),a=ff(a,t),a=pf(a,t),o=mf(o),a=mf(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=x+p+o,M=x+y+a,w=uf(s,s.VERTEX_SHADER,v),R=uf(s,s.FRAGMENT_SHADER,M);s.attachShader(m,w),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function U(H){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(m).trim(),L=s.getShaderInfoLog(w).trim(),O=s.getShaderInfoLog(R).trim(),V=!0,N=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,R);else{let F=df(s,w,"vertex"),k=df(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+W+`
`+F+`
`+k)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(L===""||O==="")&&(N=!1);N&&(H.diagnostics={runnable:V,programLog:W,vertexShader:{log:L,prefix:p},fragmentShader:{log:O,prefix:y}})}s.deleteShader(w),s.deleteShader(R),T=new cr(s,m),S=FM(s,m)}let T;this.getUniforms=function(){return T===void 0&&U(this),T};let S;this.getAttributes=function(){return S===void 0&&U(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,PM)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=LM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=R,this}function KM(n,e,t,i,s,r,o){let a=new Ua,l=new Oc,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return T===0?"uv":`uv${T}`}function m(T,S,P,H,W){let L=H.fog,O=W.geometry,V=T.isMeshStandardMaterial?H.environment:null,N=(T.isMeshStandardMaterial?t:e).get(T.envMap||V),F=N&&N.mapping===el?N.image.height:null,k=g[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let X=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ee=X!==void 0?X.length:0,re=0;O.morphAttributes.position!==void 0&&(re=1),O.morphAttributes.normal!==void 0&&(re=2),O.morphAttributes.color!==void 0&&(re=3);let j,Q,pe,Le;if(k){let tn=Kn[k];j=tn.vertexShader,Q=tn.fragmentShader}else j=T.vertexShader,Q=T.fragmentShader,l.update(T),pe=l.getVertexShaderID(T),Le=l.getFragmentShaderID(T);let we=n.getRenderTarget(),ke=W.isInstancedMesh===!0,Me=W.isBatchedMesh===!0,le=!!T.map,Oe=!!T.matcap,I=!!N,ce=!!T.aoMap,J=!!T.lightMap,te=!!T.bumpMap,K=!!T.normalMap,Ie=!!T.displacementMap,ve=!!T.emissiveMap,A=!!T.metalnessMap,b=!!T.roughnessMap,G=T.anisotropy>0,ae=T.clearcoat>0,oe=T.iridescence>0,se=T.sheen>0,Ue=T.transmission>0,_e=G&&!!T.anisotropyMap,Ae=ae&&!!T.clearcoatMap,We=ae&&!!T.clearcoatNormalMap,Qe=ae&&!!T.clearcoatRoughnessMap,ne=oe&&!!T.iridescenceMap,mt=oe&&!!T.iridescenceThicknessMap,ot=se&&!!T.sheenColorMap,Je=se&&!!T.sheenRoughnessMap,Fe=!!T.specularMap,Pe=!!T.specularColorMap,tt=!!T.specularIntensityMap,_t=Ue&&!!T.transmissionMap,Ct=Ue&&!!T.thicknessMap,at=!!T.gradientMap,de=!!T.alphaMap,D=T.alphaTest>0,ye=!!T.alphaHash,me=!!T.extensions,Ge=!!O.attributes.uv1,ze=!!O.attributes.uv2,Et=!!O.attributes.uv3,yt=ti;return T.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(yt=n.toneMapping),{isWebGL2:h,shaderID:k,shaderType:T.type,shaderName:T.name,vertexShader:j,fragmentShader:Q,defines:T.defines,customVertexShaderID:pe,customFragmentShaderID:Le,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Me,instancing:ke,instancingColor:ke&&W.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:qt,map:le,matcap:Oe,envMap:I,envMapMode:I&&N.mapping,envMapCubeUVHeight:F,aoMap:ce,lightMap:J,bumpMap:te,normalMap:K,displacementMap:d&&Ie,emissiveMap:ve,normalMapObjectSpace:K&&T.normalMapType===s_,normalMapTangentSpace:K&&T.normalMapType===To,metalnessMap:A,roughnessMap:b,anisotropy:G,anisotropyMap:_e,clearcoat:ae,clearcoatMap:Ae,clearcoatNormalMap:We,clearcoatRoughnessMap:Qe,iridescence:oe,iridescenceMap:ne,iridescenceThicknessMap:mt,sheen:se,sheenColorMap:ot,sheenRoughnessMap:Je,specularMap:Fe,specularColorMap:Pe,specularIntensityMap:tt,transmission:Ue,transmissionMap:_t,thicknessMap:Ct,gradientMap:at,opaque:T.transparent===!1&&T.blending===ei,alphaMap:de,alphaTest:D,alphaHash:ye,combine:T.combine,mapUv:le&&_(T.map.channel),aoMapUv:ce&&_(T.aoMap.channel),lightMapUv:J&&_(T.lightMap.channel),bumpMapUv:te&&_(T.bumpMap.channel),normalMapUv:K&&_(T.normalMap.channel),displacementMapUv:Ie&&_(T.displacementMap.channel),emissiveMapUv:ve&&_(T.emissiveMap.channel),metalnessMapUv:A&&_(T.metalnessMap.channel),roughnessMapUv:b&&_(T.roughnessMap.channel),anisotropyMapUv:_e&&_(T.anisotropyMap.channel),clearcoatMapUv:Ae&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:We&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qe&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Je&&_(T.sheenRoughnessMap.channel),specularMapUv:Fe&&_(T.specularMap.channel),specularColorMapUv:Pe&&_(T.specularColorMap.channel),specularIntensityMapUv:tt&&_(T.specularIntensityMap.channel),transmissionMapUv:_t&&_(T.transmissionMap.channel),thicknessMapUv:Ct&&_(T.thicknessMap.channel),alphaMapUv:de&&_(T.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(K||G),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Ge,vertexUv2s:ze,vertexUv3s:Et,pointsUvs:W.isPoints===!0&&!!O.attributes.uv&&(le||de),fog:!!L,useFog:T.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:W.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:re,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:le&&T.map.isVideoTexture===!0&&xt.getTransfer(T.map.colorSpace)===Pt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Lt,flipSided:T.side===Ft,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionDerivatives:me&&T.extensions.derivatives===!0,extensionFragDepth:me&&T.extensions.fragDepth===!0,extensionDrawBuffers:me&&T.extensions.drawBuffers===!0,extensionShaderTextureLOD:me&&T.extensions.shaderTextureLOD===!0,extensionClipCullDistance:me&&T.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()}}function p(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let P in T.defines)S.push(P),S.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(y(S,T),x(S,T),S.push(n.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function y(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function x(T,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),T.push(a.mask)}function v(T){let S=g[T.type],P;if(S){let H=Kn[S];P=_h.clone(H.uniforms)}else P=T.uniforms;return P}function M(T,S){let P;for(let H=0,W=c.length;H<W;H++){let L=c[H];if(L.cacheKey===S){P=L,++P.usedTimes;break}}return P===void 0&&(P=new $M(n,S,T,r),c.push(P)),P}function w(T){if(--T.usedTimes===0){let S=c.indexOf(T);c[S]=c[c.length-1],c.pop(),T.destroy()}}function R(T){l.remove(T)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:U}}function QM(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function eE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function _f(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function xf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||eE),i.length>1&&i.sort(d||_f),s.length>1&&s.sort(d||_f)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function tE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new xf,n.set(i,[o])):s>=r.length?(o=new xf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function nE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new he};break;case"SpotLight":t={position:new E,direction:new E,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new E,halfWidth:new E,halfHeight:new E};break}return n[e.id]=t,t}}}function iE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function rE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function oE(n,e){let t=new nE,i=iE(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new E);let r=new E,o=new Be,a=new Be;function l(h,u){let d=0,f=0,g=0;for(let H=0;H<9;H++)s.probe[H].set(0,0,0);let _=0,m=0,p=0,y=0,x=0,v=0,M=0,w=0,R=0,U=0,T=0;h.sort(rE);let S=u===!0?Math.PI:1;for(let H=0,W=h.length;H<W;H++){let L=h[H],O=L.color,V=L.intensity,N=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=O.r*V*S,f+=O.g*V*S,g+=O.b*V*S;else if(L.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(L.sh.coefficients[k],V);T++}else if(L.isDirectionalLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity*S),L.castShadow){let X=L.shadow,ee=i.get(L);ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,s.directionalShadow[_]=ee,s.directionalShadowMap[_]=F,s.directionalShadowMatrix[_]=L.shadow.matrix,v++}s.directional[_]=k,_++}else if(L.isSpotLight){let k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(O).multiplyScalar(V*S),k.distance=N,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,s.spot[p]=k;let X=L.shadow;if(L.map&&(s.spotLightMap[R]=L.map,R++,X.updateMatrices(L),L.castShadow&&U++),s.spotLightMatrix[p]=X.matrix,L.castShadow){let ee=i.get(L);ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,s.spotShadow[p]=ee,s.spotShadowMap[p]=F,w++}p++}else if(L.isRectAreaLight){let k=t.get(L);k.color.copy(O).multiplyScalar(V),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),s.rectArea[y]=k,y++}else if(L.isPointLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity*S),k.distance=L.distance,k.decay=L.decay,L.castShadow){let X=L.shadow,ee=i.get(L);ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,ee.shadowCameraNear=X.camera.near,ee.shadowCameraFar=X.camera.far,s.pointShadow[m]=ee,s.pointShadowMap[m]=F,s.pointShadowMatrix[m]=L.shadow.matrix,M++}s.point[m]=k,m++}else if(L.isHemisphereLight){let k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(V*S),k.groundColor.copy(L.groundColor).multiplyScalar(V*S),s.hemi[x]=k,x++}}y>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_FLOAT_1,s.rectAreaLTC2=ue.LTC_FLOAT_2):(s.rectAreaLTC1=ue.LTC_HALF_1,s.rectAreaLTC2=ue.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_FLOAT_1,s.rectAreaLTC2=ue.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_HALF_1,s.rectAreaLTC2=ue.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let P=s.hash;(P.directionalLength!==_||P.pointLength!==m||P.spotLength!==p||P.rectAreaLength!==y||P.hemiLength!==x||P.numDirectionalShadows!==v||P.numPointShadows!==M||P.numSpotShadows!==w||P.numSpotMaps!==R||P.numLightProbes!==T)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=y,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=M,s.pointShadowMap.length=M,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=M,s.spotLightMatrix.length=w+R-U,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=T,P.directionalLength=_,P.pointLength=m,P.spotLength=p,P.rectAreaLength=y,P.hemiLength=x,P.numDirectionalShadows=v,P.numPointShadows=M,P.numSpotShadows=w,P.numSpotMaps=R,P.numLightProbes=T,s.version=sE++)}function c(h,u){let d=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let v=h[y];if(v.isDirectionalLight){let M=s.directional[d];M.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),d++}else if(v.isSpotLight){let M=s.spot[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let M=s.rectArea[_];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),a.identity(),o.copy(v.matrixWorld),o.premultiply(p),a.extractRotation(o),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let M=s.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let M=s.hemi[m];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function vf(n,e){let t=new oE(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){t.setup(i,u)}function c(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function aE(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),l;return a===void 0?(l=new vf(n,e),t.set(r,[l])):o>=a.length?(l=new vf(n,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:i,dispose:s}}function hE(n,e,t){let i=new ao,s=new ie,r=new ie,o=new Rt,a=new Fc({depthPacking:i_}),l=new kc,c={},h=t.maxTextureSize,u={[ni]:Ft,[Ft]:ni,[Lt]:Lt},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:lE,fragmentShader:cE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new B(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qf;let p=this.type;this.render=function(w,R,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let T=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Wi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let W=p!==vi&&this.type===vi,L=p===vi&&this.type!==vi;for(let O=0,V=w.length;O<V;O++){let N=w[O],F=N.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let k=F.getFrameExtents();if(s.multiply(k),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,F.mapSize.y=r.y)),F.map===null||W===!0||L===!0){let ee=this.type!==vi?{minFilter:Bt,magFilter:Bt}:{};F.map!==null&&F.map.dispose(),F.map=new Ti(s.x,s.y,ee),F.map.texture.name=N.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let X=F.getViewportCount();for(let ee=0;ee<X;ee++){let re=F.getViewport(ee);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),H.viewport(o),F.updateMatrices(N,ee),i=F.getFrustum(),v(R,U,F.camera,N,this.type)}F.isPointLightShadow!==!0&&this.type===vi&&y(F,U),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,S,P)};function y(w,R){let U=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ti(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,U,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,U,f,_,null)}function x(w,R,U,T){let S=null,P=U.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)S=P;else if(S=U.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=S.uuid,W=R.uuid,L=c[H];L===void 0&&(L={},c[H]=L);let O=L[W];O===void 0&&(O=S.clone(),L[W]=O,R.addEventListener("dispose",M)),S=O}if(S.visible=R.visible,S.wireframe=R.wireframe,T===vi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,U.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=n.properties.get(S);H.light=U}return S}function v(w,R,U,T,S){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===vi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld);let W=e.update(w),L=w.material;if(Array.isArray(L)){let O=W.groups;for(let V=0,N=O.length;V<N;V++){let F=O[V],k=L[F.materialIndex];if(k&&k.visible){let X=x(w,k,T,S);w.onBeforeShadow(n,w,R,U,W,X,F),n.renderBufferDirect(U,null,W,X,w,F),w.onAfterShadow(n,w,R,U,W,X,F)}}}else if(L.visible){let O=x(w,L,T,S);w.onBeforeShadow(n,w,R,U,W,O,null),n.renderBufferDirect(U,null,W,O,w,null),w.onAfterShadow(n,w,R,U,W,O,null)}}let H=w.children;for(let W=0,L=H.length;W<L;W++)v(H[W],R,U,T,S)}function M(w){w.target.removeEventListener("dispose",M);for(let U in c){let T=c[U],S=w.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}function uE(n,e,t){let i=t.isWebGL2;function s(){let D=!1,ye=new Rt,me=null,Ge=new Rt(0,0,0,0);return{setMask:function(ze){me!==ze&&!D&&(n.colorMask(ze,ze,ze,ze),me=ze)},setLocked:function(ze){D=ze},setClear:function(ze,Et,yt,Vt,tn){tn===!0&&(ze*=Vt,Et*=Vt,yt*=Vt),ye.set(ze,Et,yt,Vt),Ge.equals(ye)===!1&&(n.clearColor(ze,Et,yt,Vt),Ge.copy(ye))},reset:function(){D=!1,me=null,Ge.set(-1,0,0,0)}}}function r(){let D=!1,ye=null,me=null,Ge=null;return{setTest:function(ze){ze?Me(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(ze){ye!==ze&&!D&&(n.depthMask(ze),ye=ze)},setFunc:function(ze){if(me!==ze){switch(ze){case Lg:n.depthFunc(n.NEVER);break;case Ig:n.depthFunc(n.ALWAYS);break;case Ug:n.depthFunc(n.LESS);break;case wa:n.depthFunc(n.LEQUAL);break;case Ng:n.depthFunc(n.EQUAL);break;case Dg:n.depthFunc(n.GEQUAL);break;case Hg:n.depthFunc(n.GREATER);break;case Og:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=ze}},setLocked:function(ze){D=ze},setClear:function(ze){Ge!==ze&&(n.clearDepth(ze),Ge=ze)},reset:function(){D=!1,ye=null,me=null,Ge=null}}}function o(){let D=!1,ye=null,me=null,Ge=null,ze=null,Et=null,yt=null,Vt=null,tn=null;return{setTest:function(wt){D||(wt?Me(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(wt){ye!==wt&&!D&&(n.stencilMask(wt),ye=wt)},setFunc:function(wt,Jt,In){(me!==wt||Ge!==Jt||ze!==In)&&(n.stencilFunc(wt,Jt,In),me=wt,Ge=Jt,ze=In)},setOp:function(wt,Jt,In){(Et!==wt||yt!==Jt||Vt!==In)&&(n.stencilOp(wt,Jt,In),Et=wt,yt=Jt,Vt=In)},setLocked:function(wt){D=wt},setClear:function(wt){tn!==wt&&(n.clearStencil(wt),tn=wt)},reset:function(){D=!1,ye=null,me=null,Ge=null,ze=null,Et=null,yt=null,Vt=null,tn=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,_=[],m=null,p=!1,y=null,x=null,v=null,M=null,w=null,R=null,U=null,T=new he(0,0,0),S=0,P=!1,H=null,W=null,L=null,O=null,V=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=k>=1):X.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=k>=2);let ee=null,re={},j=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),pe=new Rt().fromArray(j),Le=new Rt().fromArray(Q);function we(D,ye,me,Ge){let ze=new Uint8Array(4),Et=n.createTexture();n.bindTexture(D,Et),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let yt=0;yt<me;yt++)i&&(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)?n.texImage3D(ye,0,n.RGBA,1,1,Ge,0,n.RGBA,n.UNSIGNED_BYTE,ze):n.texImage2D(ye+yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ze);return Et}let ke={};ke[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ke[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Me(n.DEPTH_TEST),l.setFunc(wa),ve(!1),A(Qu),Me(n.CULL_FACE),K(Wi);function Me(D){d[D]!==!0&&(n.enable(D),d[D]=!0)}function le(D){d[D]!==!1&&(n.disable(D),d[D]=!1)}function Oe(D,ye){return f[D]!==ye?(n.bindFramebuffer(D,ye),f[D]=ye,i&&(D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ye),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ye)),!0):!1}function I(D,ye){let me=_,Ge=!1;if(D)if(me=g.get(ye),me===void 0&&(me=[],g.set(ye,me)),D.isWebGLMultipleRenderTargets){let ze=D.texture;if(me.length!==ze.length||me[0]!==n.COLOR_ATTACHMENT0){for(let Et=0,yt=ze.length;Et<yt;Et++)me[Et]=n.COLOR_ATTACHMENT0+Et;me.length=ze.length,Ge=!0}}else me[0]!==n.COLOR_ATTACHMENT0&&(me[0]=n.COLOR_ATTACHMENT0,Ge=!0);else me[0]!==n.BACK&&(me[0]=n.BACK,Ge=!0);Ge&&(t.isWebGL2?n.drawBuffers(me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(me))}function ce(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let J={[ms]:n.FUNC_ADD,[gg]:n.FUNC_SUBTRACT,[_g]:n.FUNC_REVERSE_SUBTRACT};if(i)J[nd]=n.MIN,J[id]=n.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(J[nd]=D.MIN_EXT,J[id]=D.MAX_EXT)}let te={[xg]:n.ZERO,[vg]:n.ONE,[yg]:n.SRC_COLOR,[wc]:n.SRC_ALPHA,[bg]:n.SRC_ALPHA_SATURATE,[Tg]:n.DST_COLOR,[Eg]:n.DST_ALPHA,[Mg]:n.ONE_MINUS_SRC_COLOR,[Tc]:n.ONE_MINUS_SRC_ALPHA,[Sg]:n.ONE_MINUS_DST_COLOR,[wg]:n.ONE_MINUS_DST_ALPHA,[Rg]:n.CONSTANT_COLOR,[Ag]:n.ONE_MINUS_CONSTANT_COLOR,[Cg]:n.CONSTANT_ALPHA,[Pg]:n.ONE_MINUS_CONSTANT_ALPHA};function K(D,ye,me,Ge,ze,Et,yt,Vt,tn,wt){if(D===Wi){p===!0&&(le(n.BLEND),p=!1);return}if(p===!1&&(Me(n.BLEND),p=!0),D!==mg){if(D!==y||wt!==P){if((x!==ms||w!==ms)&&(n.blendEquation(n.FUNC_ADD),x=ms,w=ms),wt)switch(D){case ei:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wi:n.blendFunc(n.ONE,n.ONE);break;case ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case td:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ei:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case td:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,M=null,R=null,U=null,T.set(0,0,0),S=0,y=D,P=wt}return}ze=ze||ye,Et=Et||me,yt=yt||Ge,(ye!==x||ze!==w)&&(n.blendEquationSeparate(J[ye],J[ze]),x=ye,w=ze),(me!==v||Ge!==M||Et!==R||yt!==U)&&(n.blendFuncSeparate(te[me],te[Ge],te[Et],te[yt]),v=me,M=Ge,R=Et,U=yt),(Vt.equals(T)===!1||tn!==S)&&(n.blendColor(Vt.r,Vt.g,Vt.b,tn),T.copy(Vt),S=tn),y=D,P=!1}function Ie(D,ye){D.side===Lt?le(n.CULL_FACE):Me(n.CULL_FACE);let me=D.side===Ft;ye&&(me=!me),ve(me),D.blending===ei&&D.transparent===!1?K(Wi):K(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),a.setMask(D.colorWrite);let Ge=D.stencilWrite;c.setTest(Ge),Ge&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),G(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(D){H!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),H=D)}function A(D){D!==fg?(Me(n.CULL_FACE),D!==W&&(D===Qu?n.cullFace(n.BACK):D===pg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),W=D}function b(D){D!==L&&(F&&n.lineWidth(D),L=D)}function G(D,ye,me){D?(Me(n.POLYGON_OFFSET_FILL),(O!==ye||V!==me)&&(n.polygonOffset(ye,me),O=ye,V=me)):le(n.POLYGON_OFFSET_FILL)}function ae(D){D?Me(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function oe(D){D===void 0&&(D=n.TEXTURE0+N-1),ee!==D&&(n.activeTexture(D),ee=D)}function se(D,ye,me){me===void 0&&(ee===null?me=n.TEXTURE0+N-1:me=ee);let Ge=re[me];Ge===void 0&&(Ge={type:void 0,texture:void 0},re[me]=Ge),(Ge.type!==D||Ge.texture!==ye)&&(ee!==me&&(n.activeTexture(me),ee=me),n.bindTexture(D,ye||ke[D]),Ge.type=D,Ge.texture=ye)}function Ue(){let D=re[ee];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _e(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function We(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Qe(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Je(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(D){pe.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),pe.copy(D))}function _t(D){Le.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Le.copy(D))}function Ct(D,ye){let me=u.get(ye);me===void 0&&(me=new WeakMap,u.set(ye,me));let Ge=me.get(D);Ge===void 0&&(Ge=n.getUniformBlockIndex(ye,D.name),me.set(D,Ge))}function at(D,ye){let Ge=u.get(ye).get(D);h.get(ye)!==Ge&&(n.uniformBlockBinding(ye,Ge,D.__bindingPointIndex),h.set(ye,Ge))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},ee=null,re={},f={},g=new WeakMap,_=[],m=null,p=!1,y=null,x=null,v=null,M=null,w=null,R=null,U=null,T=new he(0,0,0),S=0,P=!1,H=null,W=null,L=null,O=null,V=null,pe.set(0,0,n.canvas.width,n.canvas.height),Le.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Me,disable:le,bindFramebuffer:Oe,drawBuffers:I,useProgram:ce,setBlending:K,setMaterial:Ie,setFlipSided:ve,setCullFace:A,setLineWidth:b,setPolygonOffset:G,setScissorTest:ae,activeTexture:oe,bindTexture:se,unbindTexture:Ue,compressedTexImage2D:_e,compressedTexImage3D:Ae,texImage2D:Fe,texImage3D:Pe,updateUBOMapping:Ct,uniformBlockBinding:at,texStorage2D:ot,texStorage3D:Je,texSubImage2D:We,texSubImage3D:Qe,compressedTexSubImage2D:ne,compressedTexSubImage3D:mt,scissor:tt,viewport:_t,reset:de}}function dE(n,e,t,i,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return f?new OffscreenCanvas(A,b):oo("canvas")}function _(A,b,G,ae){let oe=1;if((A.width>ae||A.height>ae)&&(oe=ae/Math.max(A.width,A.height)),oe<1||b===!0)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap){let se=b?Ca:Math.floor,Ue=se(oe*A.width),_e=se(oe*A.height);u===void 0&&(u=g(Ue,_e));let Ae=G?g(Ue,_e):u;return Ae.width=Ue,Ae.height=_e,Ae.getContext("2d").drawImage(A,0,0,Ue,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Ue+"x"+_e+")."),Ae}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return Ac(A.width)&&Ac(A.height)}function p(A){return a?!1:A.wrapS!==Rn||A.wrapT!==Rn||A.minFilter!==Bt&&A.minFilter!==mn}function y(A,b){return A.generateMipmaps&&b&&A.minFilter!==Bt&&A.minFilter!==mn}function x(A){n.generateMipmap(A)}function v(A,b,G,ae,oe=!1){if(a===!1)return b;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let se=b;if(b===n.RED&&(G===n.FLOAT&&(se=n.R32F),G===n.HALF_FLOAT&&(se=n.R16F),G===n.UNSIGNED_BYTE&&(se=n.R8)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(se=n.R8UI),G===n.UNSIGNED_SHORT&&(se=n.R16UI),G===n.UNSIGNED_INT&&(se=n.R32UI),G===n.BYTE&&(se=n.R8I),G===n.SHORT&&(se=n.R16I),G===n.INT&&(se=n.R32I)),b===n.RG&&(G===n.FLOAT&&(se=n.RG32F),G===n.HALF_FLOAT&&(se=n.RG16F),G===n.UNSIGNED_BYTE&&(se=n.RG8)),b===n.RGBA){let Ue=oe?Sa:xt.getTransfer(ae);G===n.FLOAT&&(se=n.RGBA32F),G===n.HALF_FLOAT&&(se=n.RGBA16F),G===n.UNSIGNED_BYTE&&(se=Ue===Pt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function M(A,b,G){return y(A,G)===!0||A.isFramebufferTexture&&A.minFilter!==Bt&&A.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function w(A){return A===Bt||A===Ta||A===Zr?n.NEAREST:n.LINEAR}function R(A){let b=A.target;b.removeEventListener("dispose",R),T(b),b.isVideoTexture&&h.delete(b)}function U(A){let b=A.target;b.removeEventListener("dispose",U),P(b)}function T(A){let b=i.get(A);if(b.__webglInit===void 0)return;let G=A.source,ae=d.get(G);if(ae){let oe=ae[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(A),Object.keys(ae).length===0&&d.delete(G)}i.remove(A)}function S(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let G=A.source,ae=d.get(G);delete ae[b.__cacheKey],o.memory.textures--}function P(A){let b=A.texture,G=i.get(A),ae=i.get(b);if(ae.__webglTexture!==void 0&&(n.deleteTexture(ae.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(G.__webglFramebuffer[oe]))for(let se=0;se<G.__webglFramebuffer[oe].length;se++)n.deleteFramebuffer(G.__webglFramebuffer[oe][se]);else n.deleteFramebuffer(G.__webglFramebuffer[oe]);G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer[oe])}else{if(Array.isArray(G.__webglFramebuffer))for(let oe=0;oe<G.__webglFramebuffer.length;oe++)n.deleteFramebuffer(G.__webglFramebuffer[oe]);else n.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&n.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let oe=0;oe<G.__webglColorRenderbuffer.length;oe++)G.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(G.__webglColorRenderbuffer[oe]);G.__webglDepthRenderbuffer&&n.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let oe=0,se=b.length;oe<se;oe++){let Ue=i.get(b[oe]);Ue.__webglTexture&&(n.deleteTexture(Ue.__webglTexture),o.memory.textures--),i.remove(b[oe])}i.remove(b),i.remove(A)}let H=0;function W(){H=0}function L(){let A=H;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),H+=1,A}function O(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function V(A,b){let G=i.get(A);if(A.isVideoTexture&&Ie(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){let ae=A.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(G,A,b);return}}t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function N(A,b){let G=i.get(A);if(A.version>0&&G.__version!==A.version){pe(G,A,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function F(A,b){let G=i.get(A);if(A.version>0&&G.__version!==A.version){pe(G,A,b);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function k(A,b){let G=i.get(A);if(A.version>0&&G.__version!==A.version){Le(G,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}let X={[Ms]:n.REPEAT,[Rn]:n.CLAMP_TO_EDGE,[so]:n.MIRRORED_REPEAT},ee={[Bt]:n.NEAREST,[Ta]:n.NEAREST_MIPMAP_NEAREST,[Zr]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[fh]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},re={[r_]:n.NEVER,[u_]:n.ALWAYS,[o_]:n.LESS,[sp]:n.LEQUAL,[a_]:n.EQUAL,[h_]:n.GEQUAL,[l_]:n.GREATER,[c_]:n.NOTEQUAL};function j(A,b,G){if(G?(n.texParameteri(A,n.TEXTURE_WRAP_S,X[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,X[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,X[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ee[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ee[b.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==Rn||b.wrapT!==Rn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,w(b.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,w(b.minFilter)),b.minFilter!==Bt&&b.minFilter!==mn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,re[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===Bt||b.minFilter!==Zr&&b.minFilter!==qi||b.type===Mi&&e.has("OES_texture_float_linear")===!1||a===!1&&b.type===ro&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(A,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function Q(A,b){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",R));let ae=b.source,oe=d.get(ae);oe===void 0&&(oe={},d.set(ae,oe));let se=O(b);if(se!==A.__cacheKey){oe[se]===void 0&&(oe[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),oe[se].usedTimes++;let Ue=oe[A.__cacheKey];Ue!==void 0&&(oe[A.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(b)),A.__cacheKey=se,A.__webglTexture=oe[se].texture}return G}function pe(A,b,G){let ae=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ae=n.TEXTURE_3D);let oe=Q(A,b),se=b.source;t.bindTexture(ae,A.__webglTexture,n.TEXTURE0+G);let Ue=i.get(se);if(se.version!==Ue.__version||oe===!0){t.activeTexture(n.TEXTURE0+G);let _e=xt.getPrimaries(xt.workingColorSpace),Ae=b.colorSpace===Hn?null:xt.getPrimaries(b.colorSpace),We=b.colorSpace===Hn||_e===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let Qe=p(b)&&m(b.image)===!1,ne=_(b.image,Qe,!1,s.maxTextureSize);ne=ve(b,ne);let mt=m(ne)||a,ot=r.convert(b.format,b.colorSpace),Je=r.convert(b.type),Fe=v(b.internalFormat,ot,Je,b.colorSpace,b.isVideoTexture);j(ae,b,mt);let Pe,tt=b.mipmaps,_t=a&&b.isVideoTexture!==!0&&Fe!==tp,Ct=Ue.__version===void 0||oe===!0,at=M(b,ne,mt);if(b.isDepthTexture)Fe=n.DEPTH_COMPONENT,a?b.type===Mi?Fe=n.DEPTH_COMPONENT32F:b.type===Vi?Fe=n.DEPTH_COMPONENT24:b.type===xs?Fe=n.DEPTH24_STENCIL8:Fe=n.DEPTH_COMPONENT16:b.type===Mi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===vs&&Fe===n.DEPTH_COMPONENT&&b.type!==ph&&b.type!==Vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Vi,Je=r.convert(b.type)),b.format===dr&&Fe===n.DEPTH_COMPONENT&&(Fe=n.DEPTH_STENCIL,b.type!==xs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=xs,Je=r.convert(b.type))),Ct&&(_t?t.texStorage2D(n.TEXTURE_2D,1,Fe,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Fe,ne.width,ne.height,0,ot,Je,null));else if(b.isDataTexture)if(tt.length>0&&mt){_t&&Ct&&t.texStorage2D(n.TEXTURE_2D,at,Fe,tt[0].width,tt[0].height);for(let de=0,D=tt.length;de<D;de++)Pe=tt[de],_t?t.texSubImage2D(n.TEXTURE_2D,de,0,0,Pe.width,Pe.height,ot,Je,Pe.data):t.texImage2D(n.TEXTURE_2D,de,Fe,Pe.width,Pe.height,0,ot,Je,Pe.data);b.generateMipmaps=!1}else _t?(Ct&&t.texStorage2D(n.TEXTURE_2D,at,Fe,ne.width,ne.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,ot,Je,ne.data)):t.texImage2D(n.TEXTURE_2D,0,Fe,ne.width,ne.height,0,ot,Je,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){_t&&Ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,Fe,tt[0].width,tt[0].height,ne.depth);for(let de=0,D=tt.length;de<D;de++)Pe=tt[de],b.format!==vn?ot!==null?_t?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Pe.width,Pe.height,ne.depth,ot,Pe.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,Fe,Pe.width,Pe.height,ne.depth,0,Pe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Pe.width,Pe.height,ne.depth,ot,Je,Pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,Fe,Pe.width,Pe.height,ne.depth,0,ot,Je,Pe.data)}else{_t&&Ct&&t.texStorage2D(n.TEXTURE_2D,at,Fe,tt[0].width,tt[0].height);for(let de=0,D=tt.length;de<D;de++)Pe=tt[de],b.format!==vn?ot!==null?_t?t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,Pe.width,Pe.height,ot,Pe.data):t.compressedTexImage2D(n.TEXTURE_2D,de,Fe,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?t.texSubImage2D(n.TEXTURE_2D,de,0,0,Pe.width,Pe.height,ot,Je,Pe.data):t.texImage2D(n.TEXTURE_2D,de,Fe,Pe.width,Pe.height,0,ot,Je,Pe.data)}else if(b.isDataArrayTexture)_t?(Ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,Fe,ne.width,ne.height,ne.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ot,Je,ne.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,ne.width,ne.height,ne.depth,0,ot,Je,ne.data);else if(b.isData3DTexture)_t?(Ct&&t.texStorage3D(n.TEXTURE_3D,at,Fe,ne.width,ne.height,ne.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ot,Je,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,ne.width,ne.height,ne.depth,0,ot,Je,ne.data);else if(b.isFramebufferTexture){if(Ct)if(_t)t.texStorage2D(n.TEXTURE_2D,at,Fe,ne.width,ne.height);else{let de=ne.width,D=ne.height;for(let ye=0;ye<at;ye++)t.texImage2D(n.TEXTURE_2D,ye,Fe,de,D,0,ot,Je,null),de>>=1,D>>=1}}else if(tt.length>0&&mt){_t&&Ct&&t.texStorage2D(n.TEXTURE_2D,at,Fe,tt[0].width,tt[0].height);for(let de=0,D=tt.length;de<D;de++)Pe=tt[de],_t?t.texSubImage2D(n.TEXTURE_2D,de,0,0,ot,Je,Pe):t.texImage2D(n.TEXTURE_2D,de,Fe,ot,Je,Pe);b.generateMipmaps=!1}else _t?(Ct&&t.texStorage2D(n.TEXTURE_2D,at,Fe,ne.width,ne.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,Je,ne)):t.texImage2D(n.TEXTURE_2D,0,Fe,ot,Je,ne);y(b,mt)&&x(ae),Ue.__version=se.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Le(A,b,G){if(b.image.length!==6)return;let ae=Q(A,b),oe=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+G);let se=i.get(oe);if(oe.version!==se.__version||ae===!0){t.activeTexture(n.TEXTURE0+G);let Ue=xt.getPrimaries(xt.workingColorSpace),_e=b.colorSpace===Hn?null:xt.getPrimaries(b.colorSpace),Ae=b.colorSpace===Hn||Ue===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let We=b.isCompressedTexture||b.image[0].isCompressedTexture,Qe=b.image[0]&&b.image[0].isDataTexture,ne=[];for(let de=0;de<6;de++)!We&&!Qe?ne[de]=_(b.image[de],!1,!0,s.maxCubemapSize):ne[de]=Qe?b.image[de].image:b.image[de],ne[de]=ve(b,ne[de]);let mt=ne[0],ot=m(mt)||a,Je=r.convert(b.format,b.colorSpace),Fe=r.convert(b.type),Pe=v(b.internalFormat,Je,Fe,b.colorSpace),tt=a&&b.isVideoTexture!==!0,_t=se.__version===void 0||ae===!0,Ct=M(b,mt,ot);j(n.TEXTURE_CUBE_MAP,b,ot);let at;if(We){tt&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,Pe,mt.width,mt.height);for(let de=0;de<6;de++){at=ne[de].mipmaps;for(let D=0;D<at.length;D++){let ye=at[D];b.format!==vn?Je!==null?tt?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,0,0,ye.width,ye.height,Je,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,Pe,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,0,0,ye.width,ye.height,Je,Fe,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,Pe,ye.width,ye.height,0,Je,Fe,ye.data)}}}else{at=b.mipmaps,tt&&_t&&(at.length>0&&Ct++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,Pe,ne[0].width,ne[0].height));for(let de=0;de<6;de++)if(Qe){tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ne[de].width,ne[de].height,Je,Fe,ne[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Pe,ne[de].width,ne[de].height,0,Je,Fe,ne[de].data);for(let D=0;D<at.length;D++){let me=at[D].image[de].image;tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,0,0,me.width,me.height,Je,Fe,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,Pe,me.width,me.height,0,Je,Fe,me.data)}}else{tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Je,Fe,ne[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Pe,Je,Fe,ne[de]);for(let D=0;D<at.length;D++){let ye=at[D];tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,0,0,Je,Fe,ye.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,Pe,Je,Fe,ye.image[de])}}}y(b,ot)&&x(n.TEXTURE_CUBE_MAP),se.__version=oe.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function we(A,b,G,ae,oe,se){let Ue=r.convert(G.format,G.colorSpace),_e=r.convert(G.type),Ae=v(G.internalFormat,Ue,_e,G.colorSpace);if(!i.get(b).__hasExternalTextures){let Qe=Math.max(1,b.width>>se),ne=Math.max(1,b.height>>se);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,se,Ae,Qe,ne,b.depth,0,Ue,_e,null):t.texImage2D(oe,se,Ae,Qe,ne,0,Ue,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),K(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,oe,i.get(G).__webglTexture,0,te(b)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,oe,i.get(G).__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(A,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer&&!b.stencilBuffer){let ae=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(G||K(b)){let oe=b.depthTexture;oe&&oe.isDepthTexture&&(oe.type===Mi?ae=n.DEPTH_COMPONENT32F:oe.type===Vi&&(ae=n.DEPTH_COMPONENT24));let se=te(b);K(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,ae,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,se,ae,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,ae,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(b.depthBuffer&&b.stencilBuffer){let ae=te(b);G&&K(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,n.DEPTH24_STENCIL8,b.width,b.height):K(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{let ae=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let oe=0;oe<ae.length;oe++){let se=ae[oe],Ue=r.convert(se.format,se.colorSpace),_e=r.convert(se.type),Ae=v(se.internalFormat,Ue,_e,se.colorSpace),We=te(b);G&&K(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Ae,b.width,b.height):K(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,Ae,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);let ae=i.get(b.depthTexture).__webglTexture,oe=te(b);if(b.depthTexture.format===vs)K(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(b.depthTexture.format===dr)K(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function le(A){let b=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Me(b.__webglFramebuffer,A)}else if(G){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]=n.createRenderbuffer(),ke(b.__webglDepthbuffer[ae],A,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),ke(b.__webglDepthbuffer,A,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(A,b,G){let ae=i.get(A);b!==void 0&&we(ae.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&le(A)}function I(A){let b=A.texture,G=i.get(A),ae=i.get(b);A.addEventListener("dispose",U),A.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=b.version,o.memory.textures++);let oe=A.isWebGLCubeRenderTarget===!0,se=A.isWebGLMultipleRenderTargets===!0,Ue=m(A)||a;if(oe){G.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(a&&b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[_e]=[];for(let Ae=0;Ae<b.mipmaps.length;Ae++)G.__webglFramebuffer[_e][Ae]=n.createFramebuffer()}else G.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let _e=0;_e<b.mipmaps.length;_e++)G.__webglFramebuffer[_e]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(se)if(s.drawBuffers){let _e=A.texture;for(let Ae=0,We=_e.length;Ae<We;Ae++){let Qe=i.get(_e[Ae]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&K(A)===!1){let _e=se?b:[b];G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Ae=0;Ae<_e.length;Ae++){let We=_e[Ae];G.__webglColorRenderbuffer[Ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Ae]);let Qe=r.convert(We.format,We.colorSpace),ne=r.convert(We.type),mt=v(We.internalFormat,Qe,ne,We.colorSpace,A.isXRRenderTarget===!0),ot=te(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,mt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,G.__webglColorRenderbuffer[Ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),j(n.TEXTURE_CUBE_MAP,b,Ue);for(let _e=0;_e<6;_e++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)we(G.__webglFramebuffer[_e][Ae],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ae);else we(G.__webglFramebuffer[_e],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);y(b,Ue)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){let _e=A.texture;for(let Ae=0,We=_e.length;Ae<We;Ae++){let Qe=_e[Ae],ne=i.get(Qe);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),j(n.TEXTURE_2D,Qe,Ue),we(G.__webglFramebuffer,A,Qe,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,0),y(Qe,Ue)&&x(n.TEXTURE_2D)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?_e=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(_e,ae.__webglTexture),j(_e,b,Ue),a&&b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)we(G.__webglFramebuffer[Ae],A,b,n.COLOR_ATTACHMENT0,_e,Ae);else we(G.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,_e,0);y(b,Ue)&&x(_e),t.unbindTexture()}A.depthBuffer&&le(A)}function ce(A){let b=m(A)||a,G=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ae=0,oe=G.length;ae<oe;ae++){let se=G[ae];if(y(se,b)){let Ue=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,_e=i.get(se).__webglTexture;t.bindTexture(Ue,_e),x(Ue),t.unbindTexture()}}}function J(A){if(a&&A.samples>0&&K(A)===!1){let b=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],G=A.width,ae=A.height,oe=n.COLOR_BUFFER_BIT,se=[],Ue=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(A),Ae=A.isWebGLMultipleRenderTargets===!0;if(Ae)for(let We=0;We<b.length;We++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let We=0;We<b.length;We++){se.push(n.COLOR_ATTACHMENT0+We),A.depthBuffer&&se.push(Ue);let Qe=_e.__ignoreDepthValues!==void 0?_e.__ignoreDepthValues:!1;if(Qe===!1&&(A.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),Ae&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[We]),Qe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ue]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ue])),Ae){let ne=i.get(b[We]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,G,ae,0,0,G,ae,oe,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ae)for(let We=0;We<b.length;We++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,_e.__webglColorRenderbuffer[We]);let Qe=i.get(b[We]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}}function te(A){return Math.min(s.maxSamples,A.samples)}function K(A){let b=i.get(A);return a&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ie(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function ve(A,b){let G=A.colorSpace,ae=A.format,oe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Rc||G!==qt&&G!==Hn&&(xt.getTransfer(G)===Pt?a===!1?e.has("EXT_sRGB")===!0&&ae===vn?(A.format=Rc,A.minFilter=mn,A.generateMipmaps=!1):b=Pa.sRGBToLinear(b):(ae!==vn||oe!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}this.allocateTextureUnit=L,this.resetTextureUnits=W,this.setTexture2D=V,this.setTexture2DArray=N,this.setTexture3D=F,this.setTextureCube=k,this.rebindTextures=Oe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=we,this.useMultisampledRTT=K}function fE(n,e,t){let i=t.isWebGL2;function s(r,o=Hn){let a,l=xt.getTransfer(o);if(r===Xi)return n.UNSIGNED_BYTE;if(r===$f)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Jf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Yg)return n.BYTE;if(r===jg)return n.SHORT;if(r===ph)return n.UNSIGNED_SHORT;if(r===Zf)return n.INT;if(r===Vi)return n.UNSIGNED_INT;if(r===Mi)return n.FLOAT;if(r===ro)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Zg)return n.ALPHA;if(r===vn)return n.RGBA;if(r===$g)return n.LUMINANCE;if(r===Jg)return n.LUMINANCE_ALPHA;if(r===vs)return n.DEPTH_COMPONENT;if(r===dr)return n.DEPTH_STENCIL;if(r===Rc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Kg)return n.RED;if(r===Kf)return n.RED_INTEGER;if(r===Qg)return n.RG;if(r===Qf)return n.RG_INTEGER;if(r===ep)return n.RGBA_INTEGER;if(r===kl||r===zl||r===Vl||r===Gl)if(l===Pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===kl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===zl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Vl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Gl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===kl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===zl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Vl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Gl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===rd||r===od||r===ad||r===ld)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===rd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===od)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ad)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ld)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===tp)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===cd||r===hd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===cd)return l===Pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===hd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ud||r===dd||r===fd||r===pd||r===md||r===gd||r===_d||r===xd||r===vd||r===yd||r===Md||r===Ed||r===wd||r===Td)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===ud)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===dd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===fd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===pd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===md)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===gd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===_d)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===xd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===vd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===yd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Md)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ed)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Td)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Wl||r===Sd||r===bd)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Wl)return l===Pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Sd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===bd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===e_||r===Rd||r===Ad||r===Cd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Wl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Rd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ad)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Cd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===xs?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}function mE(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,lp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ft&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ft&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gE(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){let v=x.program;i.uniformBlockBinding(y,v)}function c(y,x){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let M=x.program;i.updateUBOMapping(y,M);let w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){let x=u();y.__bindingPointIndex=x;let v=n.createBuffer(),M=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=s[y.id],v=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,R=v.length;w<R;w++){let U=Array.isArray(v[w])?v[w]:[v[w]];for(let T=0,S=U.length;T<S;T++){let P=U[T];if(f(P,w,T,M)===!0){let H=P.__offset,W=Array.isArray(P.value)?P.value:[P.value],L=0;for(let O=0;O<W.length;O++){let V=W[O],N=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,H+L,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,L),L+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,x,v,M){let w=y.value,R=x+"_"+v;if(M[R]===void 0)return typeof w=="number"||typeof w=="boolean"?M[R]=w:M[R]=w.clone(),!0;{let U=M[R];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return M[R]=w,!0}else if(U.equals(w)===!1)return U.copy(w),!0}return!1}function g(y){let x=y.uniforms,v=0,M=16;for(let R=0,U=x.length;R<U;R++){let T=Array.isArray(x[R])?x[R]:[x[R]];for(let S=0,P=T.length;S<P;S++){let H=T[S],W=Array.isArray(H.value)?H.value:[H.value];for(let L=0,O=W.length;L<O;L++){let V=W[L],N=_(V),F=v%M;F!==0&&M-F<N.boundary&&(v+=M-F),H.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=N.storage}}}let w=v%M;return w>0&&(v+=M-w),y.__size=v,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}function fa(n,e,t,i,s,r){ir.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Wr.x=r*ir.x-s*ir.y,Wr.y=s*ir.x+r*ir.y):Wr.copy(ir),n.copy(e),n.x+=Wr.x,n.y+=Wr.y,n.applyMatrix4(mp)}function Hf(n,e,t,i,s,r,o){let a=Wc.distanceSqToPoint(n);if(a<t){let l=new E;Wc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}function vh(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}function Of(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function yE(n,e){let t=1-n;return t*t*e}function ME(n,e){return 2*(1-n)*n*e}function EE(n,e){return n*n*e}function eo(n,e,t,i){return yE(n,e)+ME(n,t)+EE(n,i)}function wE(n,e){let t=1-n;return t*t*t*e}function TE(n,e){let t=1-n;return 3*t*t*n*e}function SE(n,e){return 3*(1-n)*n*n*e}function bE(n,e){return n*n*n*e}function to(n,e,t,i,s){return wE(n,e)+TE(n,t)+SE(n,i)+bE(n,s)}function gp(n,e,t,i,s){let r,o;if(s===GE(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Bf(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Bf(r,n[r],n[r+1],o);return o&&sl(o,o.next)&&(_o(o),o=o.next),o}function Ss(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(sl(t,t.next)||Dt(t.prev,t,t.next)===0)){if(_o(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function mo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&OE(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?CE(n,i,s,r):AE(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),_o(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=PE(Ss(n),e,t),mo(n,e,t,i,s,r,2)):o===2&&LE(n,e,t,i,s,r):mo(Ss(n),e,t,i,s,r,1);break}}}function AE(n){let e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ar(s,a,r,l,o,c,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function CE(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Dt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=eh(f,g,e,t,i),y=eh(_,m,e,t,i),x=n.prevZ,v=n.nextZ;for(;x&&x.z>=p&&v&&v.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ar(a,h,l,u,c,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ar(a,h,l,u,c,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ar(a,h,l,u,c,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ar(a,h,l,u,c,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function PE(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!sl(s,r)&&_p(s,i,i.next,r)&&go(s,r)&&go(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),_o(i),_o(i.next),i=n=r),i=i.next}while(i!==n);return Ss(i)}function LE(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kE(o,a)){let l=xp(o,a);o=Ss(o,o.next),l=Ss(l,l.next),mo(o,e,t,i,s,r,0),mo(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function IE(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=gp(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(FE(c));for(s.sort(UE),r=0;r<s.length;r++)t=NE(s[r],t);return t}function UE(n,e){return n.x-e.x}function NE(n,e){let t=DE(n,e);if(!t)return e;let i=xp(t,n);return Ss(i,i.next),Ss(t,t.next)}function DE(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ar(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),go(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&HE(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function HE(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function OE(n,e,t,i){let s=n;do s.z===0&&(s.z=eh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,BE(s)}function BE(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function eh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function FE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ar(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function kE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!zE(n,e)&&(go(n,e)&&go(e,n)&&VE(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||sl(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function sl(n,e){return n.x===e.x&&n.y===e.y}function _p(n,e,t,i){let s=Ma(Dt(n,e,t)),r=Ma(Dt(n,e,i)),o=Ma(Dt(t,i,n)),a=Ma(Dt(t,i,e));return!!(s!==r&&o!==a||s===0&&ya(n,t,e)||r===0&&ya(n,i,e)||o===0&&ya(t,n,i)||a===0&&ya(t,e,i))}function ya(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ma(n){return n>0?1:n<0?-1:0}function zE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&_p(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function go(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function VE(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function xp(n,e){let t=new th(n.i,n.x,n.y),i=new th(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Bf(n,e,t,i){let s=new th(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function _o(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function th(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function GE(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function Ff(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function kf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function XE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Ea(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function qE(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function YE(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function zf(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function vp(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}function jE(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ci;case"vector":case"vector2":case"vector3":case"vector4":return Pi;case"color":return qa;case"quaternion":return ri;case"bool":case"boolean":return ts;case"string":return ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function ZE(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=jE(n.type);if(n.times===void 0){let t=[],i=[];vp(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}function Xf(){return(typeof performance=="undefined"?Date:performance).now()}var fg,Qu,pg,qf,dh,vi,ni,Ft,Lt,Wi,ei,wi,ed,td,mg,ms,gg,_g,nd,id,xg,vg,yg,Mg,wc,Tc,Eg,wg,Tg,Sg,bg,Rg,Ag,Cg,Pg,Lg,Ig,Ug,wa,Ng,Dg,Hg,Og,Yf,Bg,Fg,ti,kg,zg,Vg,Gg,Wg,Xg,sd,qg,jf,hr,ur,io,Sc,el,Ms,Rn,so,Bt,Ta,Zr,mn,fh,qi,Xi,Yg,jg,ph,Zf,Vi,Mi,ro,$f,Jf,xs,Zg,vn,$g,Jg,vs,dr,Kg,Kf,Qg,Qf,ep,kl,zl,Vl,Gl,rd,od,ad,ld,tp,cd,hd,ud,dd,fd,pd,md,gd,_d,xd,vd,yd,Md,Ed,wd,Td,Wl,Sd,bd,e_,Rd,Ad,Cd,fr,Es,Xl,Pd,Ld,Id,t_,np,tl,wo,ip,ys,n_,i_,To,s_,Hn,bt,qt,mh,nl,Sa,Pt,ba,Ra,Bs,Ud,r_,o_,a_,sp,l_,c_,h_,u_,bc,rp,Nd,Rc,Ei,Aa,Yi,ln,Dd,$r,pr,ut,ie,qe,ql,Hd,Od,Bd,Go,R_,xt,Fs,Pa,A_,La,C_,nn,Rt,Cc,Ti,Ia,Pc,xe,E,Zl,Fd,yn,fi,Wn,Wo,ks,zs,Vs,Oi,Bi,hs,Fr,Xo,qo,us,P_,kr,Jl,An,pi,Kl,Yo,Fi,Ql,jo,ec,mr,Be,Gs,Xn,L_,I_,ki,Zo,Sn,kd,zd,Si,Ua,U_,Vd,Ws,mi,$o,zr,N_,D_,Gd,Wd,Xd,H_,O_,pt,qn,gi,tc,_i,Xs,qs,qd,nc,ic,sc,Jo,_s,ap,zi,Ko,he,cn,B_,sn,Ye,Gt,Qo,Ne,Na,Da,dt,F_,Dn,oc,Ys,bn,Vr,Qt,je,Yd,ds,ea,jd,js,Zs,$s,ac,ta,na,ia,sa,Zd,$d,Jd,ra,oa,B,Re,_h,V_,G_,Cn,Ha,Nt,Js,Ks,Lc,Oa,Ic,lc,W_,X_,yi,fs,la,ao,rn,Y_,j_,Z_,$_,J_,K_,Q_,ex,tx,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,dx,fx,px,mx,gx,_x,xx,vx,yx,Mx,Ex,wx,Tx,Sx,bx,Rx,Ax,Cx,Px,Lx,Ix,Ux,Nx,Dx,Hx,Ox,Bx,Fx,kx,zx,Vx,Gx,Wx,Xx,qx,Yx,jx,Zx,$x,Jx,Kx,Qx,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,dv,fv,pv,mv,gv,_v,xv,vv,yv,Mv,Ev,wv,Tv,Sv,bv,Rv,Av,Cv,Pv,Lv,Iv,Uv,Nv,Dv,Hv,Ov,Bv,Fv,kv,zv,Vv,Gv,Wv,Xv,qv,Yv,jv,Zv,$v,Jv,Kv,Qv,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,dy,fy,py,my,gy,_y,xy,vy,yy,My,Ey,wy,Ty,Sy,lt,ue,Kn,ca,_r,rr,Kd,gs,cc,Qd,hc,uc,dc,ps,Qs,ef,Ba,Fa,hp,up,dp,fp,pp,rf,of,af,lf,cf,Uc,Nc,Dc,fc,cr,PM,LM,kM,zM,GM,JM,Oc,Bc,sE,Fc,kc,lE,cE,zc,Ee,pE,Qr,Vc,lo,Gc,ws,ji,bi,fn,ii,co,er,Gr,tr,nr,ir,Wr,mp,ua,Xr,da,yf,pc,Mf,ka,Ef,wf,Tf,_E,Sf,pa,mc,bf,gc,Zi,ho,uo,Rf,xE,si,Ts,sr,Af,ma,Cf,vE,qr,Yr,Ri,hn,Pf,Lf,If,_c,ga,$i,Uf,Nf,Pn,za,Ai,Df,Wc,_a,xa,Ji,Ki,Bn,fo,Xc,va,xc,vc,yc,qc,Va,Yc,Ga,jc,Wa,Zc,Xa,$c,Jc,po,Kc,xr,Zt,et,gn,Qc,vr,RE,no,xo,WE,Qi,bs,vt,Ln,Yn,Fn,kt,es,nh,ih,sh,kn,ts,qa,Ci,rh,ri,ns,Pi,Ya,Gi,oh,$E,Li,xi,ah,vo,yo,ja,yr,Za,Mc,Vf,Gf,Mo,lh,$a,Wf,jr,Ec,ch,on,hh,Mn,is,Ja,Ka,yh,JE,Mh,KE,QE,ew,tw,nw,iw,sw,uh,At,Ob,Eo,Qa,be=Nn(()=>{fg=0,Qu=1,pg=2,qf=1,dh=2,vi=3,ni=0,Ft=1,Lt=2,Wi=0,ei=1,wi=2,ed=3,td=4,mg=5,ms=100,gg=101,_g=102,nd=103,id=104,xg=200,vg=201,yg=202,Mg=203,wc=204,Tc=205,Eg=206,wg=207,Tg=208,Sg=209,bg=210,Rg=211,Ag=212,Cg=213,Pg=214,Lg=0,Ig=1,Ug=2,wa=3,Ng=4,Dg=5,Hg=6,Og=7,Yf=0,Bg=1,Fg=2,ti=0,kg=1,zg=2,Vg=3,Gg=4,Wg=5,Xg=6,sd="attached",qg="detached",jf=300,hr=301,ur=302,io=303,Sc=304,el=306,Ms=1e3,Rn=1001,so=1002,Bt=1003,Ta=1004,Zr=1005,mn=1006,fh=1007,qi=1008,Xi=1009,Yg=1010,jg=1011,ph=1012,Zf=1013,Vi=1014,Mi=1015,ro=1016,$f=1017,Jf=1018,xs=1020,Zg=1021,vn=1023,$g=1024,Jg=1025,vs=1026,dr=1027,Kg=1028,Kf=1029,Qg=1030,Qf=1031,ep=1033,kl=33776,zl=33777,Vl=33778,Gl=33779,rd=35840,od=35841,ad=35842,ld=35843,tp=36196,cd=37492,hd=37496,ud=37808,dd=37809,fd=37810,pd=37811,md=37812,gd=37813,_d=37814,xd=37815,vd=37816,yd=37817,Md=37818,Ed=37819,wd=37820,Td=37821,Wl=36492,Sd=36494,bd=36495,e_=36283,Rd=36284,Ad=36285,Cd=36286,fr=2300,Es=2301,Xl=2302,Pd=2400,Ld=2401,Id=2402,t_=2500,np=0,tl=1,wo=2,ip=3e3,ys=3001,n_=3200,i_=3201,To=0,s_=1,Hn="",bt="srgb",qt="srgb-linear",mh="display-p3",nl="display-p3-linear",Sa="linear",Pt="srgb",ba="rec709",Ra="p3",Bs=7680,Ud=519,r_=512,o_=513,a_=514,sp=515,l_=516,c_=517,h_=518,u_=519,bc=35044,rp=35048,Nd="300 es",Rc=1035,Ei=2e3,Aa=2001,Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,$r=Math.PI/180,pr=180/Math.PI;ut={DEG2RAD:$r,RAD2DEG:pr,generateUUID:On,clamp:Xt,euclideanModulo:gh,mapLinear:d_,inverseLerp:f_,lerp:Jr,damp:p_,pingpong:m_,smoothstep:g_,smootherstep:__,randInt:x_,randFloat:v_,randFloatSpread:y_,seededRandom:M_,degToRad:E_,radToDeg:w_,isPowerOfTwo:Ac,ceilPowerOfTwo:T_,floorPowerOfTwo:Ca,setQuaternionFromProperEuler:S_,normalize:Tt,denormalize:Qn},ie=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],y=s[1],x=s[4],v=s[7],M=s[2],w=s[5],R=s[8];return r[0]=o*_+a*y+l*M,r[3]=o*m+a*x+l*w,r[6]=o*p+a*v+l*R,r[1]=c*_+h*y+u*M,r[4]=c*m+h*x+u*w,r[7]=c*p+h*v+u*R,r[2]=d*_+f*y+g*M,r[5]=d*m+f*x+g*w,r[8]=d*p+f*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ql.makeScale(e,t)),this}rotate(e){return this.premultiply(ql.makeRotation(-e)),this}translate(e,t){return this.premultiply(ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ql=new qe;Hd={};Od=new qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bd=new qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Go={[qt]:{transfer:Sa,primaries:ba,toReference:n=>n,fromReference:n=>n},[bt]:{transfer:Pt,primaries:ba,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[nl]:{transfer:Sa,primaries:Ra,toReference:n=>n.applyMatrix3(Bd),fromReference:n=>n.applyMatrix3(Od)},[mh]:{transfer:Pt,primaries:Ra,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Bd),fromReference:n=>n.applyMatrix3(Od).convertLinearToSRGB()}},R_=new Set([qt,nl]),xt={enabled:!0,_workingColorSpace:qt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!R_.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Go[e].toReference,s=Go[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Go[n].primaries},getTransfer:function(n){return n===Hn?Sa:Go[n].transfer}};Pa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fs===void 0&&(Fs=oo("canvas")),Fs.width=e.width,Fs.height=e.height;let i=Fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Fs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=oo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=lr(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(lr(t[i]/255)*255):t[i]=lr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},A_=0,La=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=On(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};C_=0,nn=class n extends Yi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Rn,s=Rn,r=mn,o=qi,a=vn,l=Xi,c=n.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=On(),this.name="",this.source=new La(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ys?bt:Hn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case so:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case so:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===bt?ys:ip}set encoding(e){Kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ys?bt:Hn}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=jf;nn.DEFAULT_ANISOTROPY=1;Rt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,v=(f+1)/2,M=(p+1)/2,w=(h+d)/4,R=(u+_)/4,U=(g+m)/4;return x>v&&x>M?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=w/i,r=R/i):v>M?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=U/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=R/r,s=U/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cc=class extends Yi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(Kr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ys?bt:Hn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new nn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new La(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends Cc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ia=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pc=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xe=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let M=Math.sqrt(x),w=Math.atan2(M,p*y);m=Math.sin(m*w)/M,a=Math.sin(a*w)/M}let v=a*y;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new E,Fd=new xe,yn=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wo.copy(i.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fr),Xo.subVectors(this.max,Fr),ks.subVectors(e.a,Fr),zs.subVectors(e.b,Fr),Vs.subVectors(e.c,Fr),Oi.subVectors(zs,ks),Bi.subVectors(Vs,zs),hs.subVectors(ks,Vs);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-hs.z,hs.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,hs.z,0,-hs.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-hs.y,hs.x,0];return!$l(t,ks,zs,Vs,Xo)||(t=[1,0,0,0,1,0,0,0,1],!$l(t,ks,zs,Vs,Xo))?!1:(qo.crossVectors(Oi,Bi),t=[qo.x,qo.y,qo.z],$l(t,ks,zs,Vs,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},fi=[new E,new E,new E,new E,new E,new E,new E,new E],Wn=new E,Wo=new yn,ks=new E,zs=new E,Vs=new E,Oi=new E,Bi=new E,hs=new E,Fr=new E,Xo=new E,qo=new E,us=new E;P_=new yn,kr=new E,Jl=new E,An=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):P_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(kr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(Jl)),this.expandByPoint(kr.copy(e.center).sub(Jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new E,Kl=new E,Yo=new E,Fi=new E,Ql=new E,jo=new E,ec=new E,mr=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Kl.copy(e).add(t).multiplyScalar(.5),Yo.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(Kl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yo),a=Fi.dot(this.direction),l=-Fi.dot(Yo),c=Fi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kl).addScaledVector(Yo,d),f}intersectSphere(e,t){pi.subVectors(e.center,this.origin);let i=pi.dot(this.direction),s=pi.dot(pi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,i,s,r){Ql.subVectors(t,e),jo.subVectors(i,e),ec.crossVectors(Ql,jo);let o=this.direction.dot(ec),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,e);let l=a*this.direction.dot(jo.crossVectors(Fi,jo));if(l<0)return null;let c=a*this.direction.dot(Ql.cross(Fi));if(c<0||l+c>o)return null;let h=-a*Fi.dot(ec);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(L_,e,I_)}lookAt(e,t,i){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),ki.crossVectors(i,Sn),ki.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),ki.crossVectors(i,Sn)),ki.normalize(),Zo.crossVectors(Sn,ki),s[0]=ki.x,s[4]=Zo.x,s[8]=Sn.x,s[1]=ki.y,s[5]=Zo.y,s[9]=Sn.y,s[2]=ki.z,s[6]=Zo.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],y=i[3],x=i[7],v=i[11],M=i[15],w=s[0],R=s[4],U=s[8],T=s[12],S=s[1],P=s[5],H=s[9],W=s[13],L=s[2],O=s[6],V=s[10],N=s[14],F=s[3],k=s[7],X=s[11],ee=s[15];return r[0]=o*w+a*S+l*L+c*F,r[4]=o*R+a*P+l*O+c*k,r[8]=o*U+a*H+l*V+c*X,r[12]=o*T+a*W+l*N+c*ee,r[1]=h*w+u*S+d*L+f*F,r[5]=h*R+u*P+d*O+f*k,r[9]=h*U+u*H+d*V+f*X,r[13]=h*T+u*W+d*N+f*ee,r[2]=g*w+_*S+m*L+p*F,r[6]=g*R+_*P+m*O+p*k,r[10]=g*U+_*H+m*V+p*X,r[14]=g*T+_*W+m*N+p*ee,r[3]=y*w+x*S+v*L+M*F,r[7]=y*R+x*P+v*O+M*k,r[11]=y*U+x*H+v*V+M*X,r[15]=y*T+x*W+v*N+M*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,x=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,M=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,w=t*y+i*x+s*v+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=y*R,e[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*R,e[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*R,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*R,e[4]=x*R,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*R,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*R,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*R,e[8]=v*R,e[9]=(g*u*r-h*_*r-g*i*f+t*_*f+h*i*p-t*u*p)*R,e[10]=(o*_*r-g*a*r+g*i*c-t*_*c-o*i*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*R,e[12]=M*R,e[13]=(h*_*s-g*u*s+g*i*d-t*_*d-h*i*m+t*u*m)*R,e[14]=(g*a*s-o*_*s-g*i*l+t*_*l+o*i*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,y=l*c,x=l*h,v=l*u,M=i.x,w=i.y,R=i.z;return s[0]=(1-(_+p))*M,s[1]=(f+v)*M,s[2]=(g-x)*M,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(d+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+x)*R,s[9]=(m-y)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Xn.copy(this);let c=1/r,h=1/o,u=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,t.setFromRotationMatrix(Xn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ei){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(a===Ei)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Aa)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ei){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*c,f=(i+s)*h,g,_;if(a===Ei)g=(o+r)*u,_=-2*u;else if(a===Aa)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gs=new E,Xn=new Be,L_=new E(0,0,0),I_=new E(1,1,1),ki=new E,Zo=new E,Sn=new E,kd=new Be,zd=new xe,Si=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";Ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},U_=0,Vd=new E,Ws=new xe,mi=new Be,$o=new E,zr=new E,N_=new E,D_=new xe,Gd=new E(1,0,0),Wd=new E(0,1,0),Xd=new E(0,0,1),H_={type:"added"},O_={type:"removed"},pt=class n extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new E,t=new Si,i=new xe,s=new E(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new qe}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Gd,e)}rotateY(e){return this.rotateOnAxis(Wd,e)}rotateZ(e){return this.rotateOnAxis(Xd,e)}translateOnAxis(e,t){return Vd.copy(e).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gd,e)}translateY(e){return this.translateOnAxis(Wd,e)}translateZ(e){return this.translateOnAxis(Xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$o.copy(e):$o.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(zr,$o,this.up):mi.lookAt($o,zr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(mi),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(H_)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O_)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,N_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,D_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};pt.DEFAULT_UP=new E(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;qn=new E,gi=new E,tc=new E,_i=new E,Xs=new E,qs=new E,qd=new E,nc=new E,ic=new E,sc=new E,Jo=!1,_s=class n{constructor(e=new E,t=new E,i=new E){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){qn.subVectors(s,t),gi.subVectors(i,t),tc.subVectors(e,t);let o=qn.dot(qn),a=qn.dot(gi),l=qn.dot(tc),c=gi.dot(gi),h=gi.dot(tc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getUV(e,t,i,s,r,o,a,l){return Jo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Jo=!0),this.getInterpolation(e,t,i,s,r,o,a,l)}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static isFrontFacing(e,t,i,s){return qn.subVectors(i,t),gi.subVectors(e,t),qn.cross(gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),qn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Jo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Jo=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,i),qs.subVectors(r,i),nc.subVectors(e,i);let l=Xs.dot(nc),c=qs.dot(nc);if(l<=0&&c<=0)return t.copy(i);ic.subVectors(e,s);let h=Xs.dot(ic),u=qs.dot(ic);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Xs,o);sc.subVectors(e,r);let f=Xs.dot(sc),g=qs.dot(sc);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(qs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return qd.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(qd,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(i).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ko={h:0,s:0,l:0};he=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=xt.workingColorSpace){if(e=gh(e,1),t=Xt(t,0,1),i=Xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=rc(o,r,e+1/3),this.g=rc(o,r,e),this.b=rc(o,r,e-1/3)}return xt.toWorkingColorSpace(this,s),this}setStyle(e,t=bt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let i=ap[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=Yl(e.r),this.g=Yl(e.g),this.b=Yl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return xt.fromWorkingColorSpace(cn.copy(this),e),Math.round(Xt(cn.r*255,0,255))*65536+Math.round(Xt(cn.g*255,0,255))*256+Math.round(Xt(cn.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(cn.copy(this),t);let i=cn.r,s=cn.g,r=cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=bt){xt.fromWorkingColorSpace(cn.copy(this),e);let t=cn.r,i=cn.g,s=cn.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Ko);let i=Jr(zi.h,Ko.h,t),s=Jr(zi.s,Ko.s,t),r=Jr(zi.l,Ko.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new he;he.NAMES=ap;B_=0,sn=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B_++}),this.uuid=On(),this.name="",this.type="Material",this.blending=ei,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Tc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ei&&(i.blending=this.blending),this.side!==ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wc&&(i.blendSrc=this.blendSrc),this.blendDst!==Tc&&(i.blendDst=this.blendDst),this.blendEquation!==ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ud&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ye=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gt=new E,Qo=new ie,Ne=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Tt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bc&&(e.usage=this.usage),e}},Na=class extends Ne{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Da=class extends Ne{constructor(e,t,i){super(new Uint32Array(e),t,i)}},dt=class extends Ne{constructor(e,t,i){super(new Float32Array(e),t,i)}},F_=0,Dn=new Be,oc=new pt,Ys=new E,bn=new yn,Vr=new yn,Qt=new E,je=class n extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(op(e)?Da:Na)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,i){return Dn.makeTranslation(e,t,i),this.applyMatrix4(Dn),this}scale(e,t,i){return Dn.makeScale(e,t,i),this.applyMatrix4(Dn),this}lookAt(e){return oc.lookAt(e),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new dt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new E,1/0);return}if(e){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(bn.min,Vr.min),bn.expandByPoint(Qt),Qt.addVectors(bn.max,Vr.max),bn.expandByPoint(Qt)):(bn.expandByPoint(Vr.min),bn.expandByPoint(Vr.max))}bn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qt.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(e,c),Qt.add(Ys)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let S=0;S<a;S++)c[S]=new E,h[S]=new E;let u=new E,d=new E,f=new E,g=new ie,_=new ie,m=new ie,p=new E,y=new E;function x(S,P,H){u.fromArray(s,S*3),d.fromArray(s,P*3),f.fromArray(s,H*3),g.fromArray(o,S*2),_.fromArray(o,P*2),m.fromArray(o,H*2),d.sub(u),f.sub(u),_.sub(g),m.sub(g);let W=1/(_.x*m.y-m.x*_.y);isFinite(W)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar(W),y.copy(f).multiplyScalar(_.x).addScaledVector(d,-m.x).multiplyScalar(W),c[S].add(p),c[P].add(p),c[H].add(p),h[S].add(y),h[P].add(y),h[H].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:i.length}]);for(let S=0,P=v.length;S<P;++S){let H=v[S],W=H.start,L=H.count;for(let O=W,V=W+L;O<V;O+=3)x(i[O+0],i[O+1],i[O+2])}let M=new E,w=new E,R=new E,U=new E;function T(S){R.fromArray(r,S*3),U.copy(R);let P=c[S];M.copy(P),M.sub(R.multiplyScalar(R.dot(P))).normalize(),w.crossVectors(U,P);let W=w.dot(h[S])<0?-1:1;l[S*4]=M.x,l[S*4+1]=M.y,l[S*4+2]=M.z,l[S*4+3]=W}for(let S=0,P=v.length;S<P;++S){let H=v[S],W=H.start,L=H.count;for(let O=W,V=W+L;O<V;O+=3)T(i[O+0]),T(i[O+1]),T(i[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ne(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new E,r=new E,o=new E,a=new E,l=new E,c=new E,h=new E,u=new E;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ne(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yd=new Be,ds=new mr,ea=new An,jd=new E,js=new E,Zs=new E,$s=new E,ac=new E,ta=new E,na=new ie,ia=new ie,sa=new ie,Zd=new E,$d=new E,Jd=new E,ra=new E,oa=new E,B=class extends pt{constructor(e=new je,t=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ac.fromBufferAttribute(u,e),o?ta.addScaledVector(ac,h):ta.addScaledVector(ac.sub(t),h))}t.add(ta)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(ea.containsPoint(ds.origin)===!1&&(ds.intersectSphere(ea,jd)===null||ds.origin.distanceToSquared(jd)>(e.far-e.near)**2))&&(Yd.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Yd),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,M=x;v<M;v+=3){let w=a.getX(v),R=a.getX(v+1),U=a.getX(v+2);s=aa(this,p,e,i,c,h,u,w,R,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=aa(this,o,e,i,c,h,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,M=x;v<M;v+=3){let w=v,R=v+1,U=v+2;s=aa(this,p,e,i,c,h,u,w,R,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=m,x=m+1,v=m+2;s=aa(this,o,e,i,c,h,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Re=class n extends je{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2));function g(_,m,p,y,x,v,M,w,R,U,T){let S=v/R,P=M/U,H=v/2,W=M/2,L=w/2,O=R+1,V=U+1,N=0,F=0,k=new E;for(let X=0;X<V;X++){let ee=X*P-W;for(let re=0;re<O;re++){let j=re*S-H;k[_]=j*y,k[m]=ee*x,k[p]=L,c.push(k.x,k.y,k.z),k[_]=0,k[m]=0,k[p]=w>0?1:-1,h.push(k.x,k.y,k.z),u.push(re/R),u.push(1-X/U),N+=1}}for(let X=0;X<U;X++)for(let ee=0;ee<R;ee++){let re=d+ee+O*X,j=d+ee+O*(X+1),Q=d+(ee+1)+O*(X+1),pe=d+(ee+1)+O*X;l.push(re,j,pe),l.push(j,Q,pe),F+=6}a.addGroup(f,F,T),f+=F,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};_h={clone:gr,merge:pn},V_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V_,this.fragmentShader=G_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=z_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ha=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nt=class extends Ha{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Js=-90,Ks=1,Lc=class extends pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(Js,Ks,e,t);s.layers=this.layers,this.add(s);let r=new Nt(Js,Ks,e,t);r.layers=this.layers,this.add(r);let o=new Nt(Js,Ks,e,t);o.layers=this.layers,this.add(o);let a=new Nt(Js,Ks,e,t);a.layers=this.layers,this.add(a);let l=new Nt(Js,Ks,e,t);l.layers=this.layers,this.add(l);let c=new Nt(Js,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Oa=class extends nn{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:hr,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ic=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Kr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ys?bt:Hn),this.texture=new Oa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ft,blending:Wi});r.uniforms.tEquirect.value=t;let o=new B(s,r),a=t.minFilter;return t.minFilter===qi&&(t.minFilter=mn),new Lc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},lc=new E,W_=new E,X_=new qe,yi=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=lc.subVectors(i,t).cross(W_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(lc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||X_.getNormalMatrix(e),s=this.coplanarPoint(lc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new An,la=new E,ao=class{constructor(e=new yi,t=new yi,i=new yi,s=new yi,r=new yi,o=new yi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],y=s[13],x=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-f,v-p).normalize(),i[1].setComponents(l+r,d+c,m+f,v+p).normalize(),i[2].setComponents(l+o,d+h,m+g,v+y).normalize(),i[3].setComponents(l-o,d-h,m-g,v-y).normalize(),i[4].setComponents(l-a,d-u,m-_,v-x).normalize(),t===Ei)i[5].setComponents(l+a,d+u,m+_,v+x).normalize();else if(t===Aa)i[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(la.x=s.normal.x>0?e.max.x:e.min.x,la.y=s.normal.y>0?e.max.y:e.min.y,la.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};rn=class n extends je{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let x=0;x<c;x++){let v=x*u-r;g.push(v,-y,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let x=y+c*p,v=y+c*(p+1),M=y+1+c*(p+1),w=y+1+c*p;f.push(x,v,w),f.push(v,M,w)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Y_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j_=`#ifdef USE_ALPHAHASH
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
#endif`,Z_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,K_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q_=`#ifdef USE_AOMAP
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
#endif`,ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tx=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ox=`#ifdef USE_IRIDESCENCE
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
#endif`,ax=`#ifdef USE_BUMPMAP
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,px=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,gx=`#define PI 3.141592653589793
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
} // validated`,_x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tx=`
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
}`,Sx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nx=`#ifdef USE_GRADIENTMAP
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
}`,Dx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fx=`uniform bool receiveShadow;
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
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xx=`PhysicalMaterial material;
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
#endif`,qx=`struct PhysicalMaterial {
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
}`,Yx=`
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
#endif`,jx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$x=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Qx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iv=`#if defined( USE_POINTS_UV )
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
#endif`,sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ov=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,av=`#ifdef USE_MORPHNORMALS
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
#endif`,lv=`#ifdef USE_MORPHTARGETS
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
#endif`,cv=`#ifdef USE_MORPHTARGETS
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
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mv=`#ifdef USE_NORMALMAP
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
#endif`,gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ev=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lv=`float getShadowMask() {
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
}`,Iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,Nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yv=`uniform sampler2D t2D;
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`#include <common>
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
}`,Qv=`#if DEPTH_PACKING == 3200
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
}`,ey=`#define DISTANCE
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
}`,ty=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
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
}`,ry=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ay=`uniform vec3 diffuse;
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
}`,ly=`#define LAMBERT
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
}`,cy=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,uy=`#define MATCAP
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
}`,dy=`#define NORMAL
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
}`,fy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,gy=`#define STANDARD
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
}`,_y=`#define STANDARD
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
}`,xy=`#define TOON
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
}`,vy=`#define TOON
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
}`,yy=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,Ey=`#include <common>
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
}`,wy=`uniform vec3 color;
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
}`,Ty=`uniform float rotation;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Y_,alphahash_pars_fragment:j_,alphamap_fragment:Z_,alphamap_pars_fragment:$_,alphatest_fragment:J_,alphatest_pars_fragment:K_,aomap_fragment:Q_,aomap_pars_fragment:ex,batching_pars_vertex:tx,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ox,bumpmap_pars_fragment:ax,clipping_planes_fragment:lx,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:ux,color_fragment:dx,color_pars_fragment:fx,color_pars_vertex:px,color_vertex:mx,common:gx,cube_uv_reflection_fragment:_x,defaultnormal_vertex:xx,displacementmap_pars_vertex:vx,displacementmap_vertex:yx,emissivemap_fragment:Mx,emissivemap_pars_fragment:Ex,colorspace_fragment:wx,colorspace_pars_fragment:Tx,envmap_fragment:Sx,envmap_common_pars_fragment:bx,envmap_pars_fragment:Rx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:kx,envmap_vertex:Cx,fog_vertex:Px,fog_pars_vertex:Lx,fog_fragment:Ix,fog_pars_fragment:Ux,gradientmap_pars_fragment:Nx,lightmap_fragment:Dx,lightmap_pars_fragment:Hx,lights_lambert_fragment:Ox,lights_lambert_pars_fragment:Bx,lights_pars_begin:Fx,lights_toon_fragment:zx,lights_toon_pars_fragment:Vx,lights_phong_fragment:Gx,lights_phong_pars_fragment:Wx,lights_physical_fragment:Xx,lights_physical_pars_fragment:qx,lights_fragment_begin:Yx,lights_fragment_maps:jx,lights_fragment_end:Zx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:Kx,logdepthbuf_vertex:Qx,map_fragment:ev,map_pars_fragment:tv,map_particle_fragment:nv,map_particle_pars_fragment:iv,metalnessmap_fragment:sv,metalnessmap_pars_fragment:rv,morphcolor_vertex:ov,morphnormal_vertex:av,morphtarget_pars_vertex:lv,morphtarget_vertex:cv,normal_fragment_begin:hv,normal_fragment_maps:uv,normal_pars_fragment:dv,normal_pars_vertex:fv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:gv,clearcoat_normal_fragment_maps:_v,clearcoat_pars_fragment:xv,iridescence_pars_fragment:vv,opaque_fragment:yv,packing:Mv,premultiplied_alpha_fragment:Ev,project_vertex:wv,dithering_fragment:Tv,dithering_pars_fragment:Sv,roughnessmap_fragment:bv,roughnessmap_pars_fragment:Rv,shadowmap_pars_fragment:Av,shadowmap_pars_vertex:Cv,shadowmap_vertex:Pv,shadowmask_pars_fragment:Lv,skinbase_vertex:Iv,skinning_pars_vertex:Uv,skinning_vertex:Nv,skinnormal_vertex:Dv,specularmap_fragment:Hv,specularmap_pars_fragment:Ov,tonemapping_fragment:Bv,tonemapping_pars_fragment:Fv,transmission_fragment:kv,transmission_pars_fragment:zv,uv_pars_fragment:Vv,uv_pars_vertex:Gv,uv_vertex:Wv,worldpos_vertex:Xv,background_vert:qv,background_frag:Yv,backgroundCube_vert:jv,backgroundCube_frag:Zv,cube_vert:$v,cube_frag:Jv,depth_vert:Kv,depth_frag:Qv,distanceRGBA_vert:ey,distanceRGBA_frag:ty,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ry,meshbasic_vert:oy,meshbasic_frag:ay,meshlambert_vert:ly,meshlambert_frag:cy,meshmatcap_vert:hy,meshmatcap_frag:uy,meshnormal_vert:dy,meshnormal_frag:fy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:_y,meshtoon_vert:xy,meshtoon_frag:vy,points_vert:yy,points_frag:My,shadow_vert:Ey,shadow_frag:wy,sprite_vert:Ty,sprite_frag:Sy},ue={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Kn={basic:{uniforms:pn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:pn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new he(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:pn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:pn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:pn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new he(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:pn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:pn([ue.points,ue.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:pn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:pn([ue.common,ue.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:pn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:pn([ue.sprite,ue.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:pn([ue.common,ue.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:pn([ue.lights,ue.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Kn.physical={uniforms:pn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};ca={r:0,b:0,g:0};_r=class extends Ha{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rr=4,Kd=[.125,.215,.35,.446,.526,.582],gs=20,cc=new _r,Qd=new he,hc=null,uc=0,dc=0,ps=(1+Math.sqrt(5))/2,Qs=1/ps,ef=[new E(1,1,1),new E(-1,1,1),new E(1,1,-1),new E(-1,1,-1),new E(0,ps,Qs),new E(0,ps,-Qs),new E(Qs,0,ps),new E(-Qs,0,ps),new E(ps,Qs,0),new E(-ps,Qs,0)],Ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hc,uc,dc),e.scissorTest=!1,ha(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:ro,format:vn,colorSpace:qt,depthBuffer:!1},s=tf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Iy(r)),this._blurMaterial=Uy(r,e,t)}return s}_compileMaterial(e){let t=new B(this._lodPlanes[0],e);this._renderer.compile(t,cc)}_sceneToCubeUV(e,t,i,s){let a=new Nt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Qd),h.toneMapping=ti,h.autoClear=!1;let f=new Ye({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),g=new B(new Re,f),_=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(Qd),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;ha(s,y*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===hr||e.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new B(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ha(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,cc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ef[(s-1)%ef.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new B(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):gs;m>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gs}`);let p=[],y=0;for(let R=0;R<gs;++R){let U=R/_,T=Math.exp(-U*U/2);p.push(T),R===0?y+=T:R<m&&(y+=2*T)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;let v=this._sizeLods[s],M=3*v*(s>x-rr?s-x+rr:0),w=4*(this._cubeSize-v);ha(t,M,w,3*v,2*v),l.setRenderTarget(t),l.render(u,cc)}};Fa=class extends nn{constructor(e,t,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:vs,h!==vs&&h!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===vs&&(i=Vi),i===void 0&&h===dr&&(i=xs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Bt,this.minFilter=l!==void 0?l:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hp=new nn,up=new Fa(1,1);up.compareFunction=sp;dp=new Ia,fp=new Pc,pp=new Oa,rf=[],of=[],af=new Float32Array(16),lf=new Float32Array(9),cf=new Float32Array(4);Uc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lM(t.type)}},Nc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=AM(t.type)}},Dc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},fc=/(\w+)(\])?(\[|\.)?/g;cr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);CM(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};PM=37297,LM=0;kM=/^[ \t]*#include +<([\w\d./]+)>/gm;zM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);GM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;JM=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bc(e),t.set(e,i)),i}},Bc=class{constructor(e){this.id=JM++,this.code=e,this.usedTimes=0}};sE=0;Fc=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kc=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},lE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cE=`uniform sampler2D shadow_pass;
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
}`;zc=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ee=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},pE={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pE)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ee;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vc=class extends Yi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=t.getContextAttributes(),m=null,p=null,y=[],x=[],v=new ie,M=null,w=new Nt;w.layers.enable(1),w.viewport=new Rt;let R=new Nt;R.layers.enable(2),R.viewport=new Rt;let U=[w,R],T=new zc;T.layers.enable(1),T.layers.enable(2);let S=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Q=y[j];return Q===void 0&&(Q=new Qr,y[j]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(j){let Q=y[j];return Q===void 0&&(Q=new Qr,y[j]=Q),Q.getGripSpace()},this.getHand=function(j){let Q=y[j];return Q===void 0&&(Q=new Qr,y[j]=Q),Q.getHandSpace()};function H(j){let Q=x.indexOf(j.inputSource);if(Q===-1)return;let pe=y[Q];pe!==void 0&&(pe.update(j.inputSource,j.frame,c||o),pe.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",L);for(let j=0;j<y.length;j++){let Q=x[j];Q!==null&&(x[j]=null,y[j].disconnect(Q))}S=null,P=null,e.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Q={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Ti(f.framebufferWidth,f.framebufferHeight,{format:vn,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let Q=null,pe=null,Le=null;_.depth&&(Le=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=_.stencil?dr:vs,pe=_.stencil?xs:Vi);let we={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(we),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new Ti(d.textureWidth,d.textureHeight,{format:vn,type:Xi,depthTexture:new Fa(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let ke=e.properties.get(p);ke.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(j){for(let Q=0;Q<j.removed.length;Q++){let pe=j.removed[Q],Le=x.indexOf(pe);Le>=0&&(x[Le]=null,y[Le].disconnect(pe))}for(let Q=0;Q<j.added.length;Q++){let pe=j.added[Q],Le=x.indexOf(pe);if(Le===-1){for(let ke=0;ke<y.length;ke++)if(ke>=x.length){x.push(pe),Le=ke;break}else if(x[ke]===null){x[ke]=pe,Le=ke;break}if(Le===-1)break}let we=y[Le];we&&we.connect(pe)}}let O=new E,V=new E;function N(j,Q,pe){O.setFromMatrixPosition(Q.matrixWorld),V.setFromMatrixPosition(pe.matrixWorld);let Le=O.distanceTo(V),we=Q.projectionMatrix.elements,ke=pe.projectionMatrix.elements,Me=we[14]/(we[10]-1),le=we[14]/(we[10]+1),Oe=(we[9]+1)/we[5],I=(we[9]-1)/we[5],ce=(we[8]-1)/we[0],J=(ke[8]+1)/ke[0],te=Me*ce,K=Me*J,Ie=Le/(-ce+J),ve=Ie*-ce;Q.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ve),j.translateZ(Ie),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let A=Me+Ie,b=le+Ie,G=te-ve,ae=K+(Le-ve),oe=Oe*le/b*A,se=I*le/b*A;j.projectionMatrix.makePerspective(G,ae,oe,se,A,b),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function F(j,Q){Q===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Q.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;T.near=R.near=w.near=j.near,T.far=R.far=w.far=j.far,(S!==T.near||P!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),S=T.near,P=T.far);let Q=j.parent,pe=T.cameras;F(T,Q);for(let Le=0;Le<pe.length;Le++)F(pe[Le],Q);pe.length===2?N(T,w,R):T.projectionMatrix.copy(w.projectionMatrix),k(j,T,Q)};function k(j,Q,pe){pe===null?j.matrix.copy(Q.matrixWorld):(j.matrix.copy(pe.matrixWorld),j.matrix.invert(),j.matrix.multiply(Q.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Q.projectionMatrix),j.projectionMatrixInverse.copy(Q.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=pr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)};let X=null;function ee(j,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let Le=!1;pe.length!==T.cameras.length&&(T.cameras.length=0,Le=!0);for(let we=0;we<pe.length;we++){let ke=pe[we],Me=null;if(f!==null)Me=f.getViewport(ke);else{let Oe=u.getViewSubImage(d,ke);Me=Oe.viewport,we===0&&(e.setRenderTargetTextures(p,Oe.colorTexture,d.ignoreDepthValues?void 0:Oe.depthStencilTexture),e.setRenderTarget(p))}let le=U[we];le===void 0&&(le=new Nt,le.layers.enable(we),le.viewport=new Rt,U[we]=le),le.matrix.fromArray(ke.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(ke.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Me.x,Me.y,Me.width,Me.height),we===0&&(T.matrix.copy(le.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Le===!0&&T.cameras.push(le)}}for(let pe=0;pe<y.length;pe++){let Le=x[pe],we=y[pe];Le!==null&&we!==void 0&&we.update(Le,Q,c||o)}X&&X(j,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let re=new cp;re.setAnimationLoop(ee),this.setAnimationLoop=function(j){X=j},this.dispose=function(){}}};lo=class{constructor(e={}){let{canvas:t=b_(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this._useLegacyLights=!1,this.toneMapping=ti,this.toneMappingExposure=1;let x=this,v=!1,M=0,w=0,R=null,U=-1,T=null,S=new Rt,P=new Rt,H=null,W=new he(0),L=0,O=t.width,V=t.height,N=1,F=null,k=null,X=new Rt(0,0,O,V),ee=new Rt(0,0,O,V),re=!1,j=new ao,Q=!1,pe=!1,Le=null,we=new Be,ke=new ie,Me=new E,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Oe(){return R===null?N:1}let I=i;function ce(C,z){for(let Z=0;Z<C.length;Z++){let $=C[Z],Y=t.getContext($,z);if(Y!==null)return Y}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",ye,!1),I===null){let z=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&z.shift(),I=ce(z,C),I===null)throw ce(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let J,te,K,Ie,ve,A,b,G,ae,oe,se,Ue,_e,Ae,We,Qe,ne,mt,ot,Je,Fe,Pe,tt,_t;function Ct(){J=new Dy(I),te=new Cy(I,J,e),J.init(te),Pe=new fE(I,J,te),K=new uE(I,J,te),Ie=new By(I),ve=new QM,A=new dE(I,J,K,ve,te,Pe,Ie),b=new Ly(x),G=new Ny(x),ae=new q_(I,te),tt=new Ry(I,J,ae,te),oe=new Hy(I,ae,Ie,tt),se=new Vy(I,oe,ae,Ie),ot=new zy(I,te,A),Qe=new Py(ve),Ue=new KM(x,b,G,J,te,tt,Qe),_e=new mE(x,ve),Ae=new tE,We=new aE(J,te),mt=new by(x,b,G,K,se,d,l),ne=new hE(x,se,te),_t=new gE(I,Ie,te,K),Je=new Ay(I,J,Ie,te),Fe=new Oy(I,J,Ie,te),Ie.programs=Ue.programs,x.capabilities=te,x.extensions=J,x.properties=ve,x.renderLists=Ae,x.shadowMap=ne,x.state=K,x.info=Ie}Ct();let at=new Vc(x,I);this.xr=at,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=J.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=J.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(C){C!==void 0&&(N=C,this.setSize(O,V,!1))},this.getSize=function(C){return C.set(O,V)},this.setSize=function(C,z,Z=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,V=z,t.width=Math.floor(C*N),t.height=Math.floor(z*N),Z===!0&&(t.style.width=C+"px",t.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(O*N,V*N).floor()},this.setDrawingBufferSize=function(C,z,Z){O=C,V=z,N=Z,t.width=Math.floor(C*Z),t.height=Math.floor(z*Z),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(S)},this.getViewport=function(C){return C.copy(X)},this.setViewport=function(C,z,Z,$){C.isVector4?X.set(C.x,C.y,C.z,C.w):X.set(C,z,Z,$),K.viewport(S.copy(X).multiplyScalar(N).floor())},this.getScissor=function(C){return C.copy(ee)},this.setScissor=function(C,z,Z,$){C.isVector4?ee.set(C.x,C.y,C.z,C.w):ee.set(C,z,Z,$),K.scissor(P.copy(ee).multiplyScalar(N).floor())},this.getScissorTest=function(){return re},this.setScissorTest=function(C){K.setScissorTest(re=C)},this.setOpaqueSort=function(C){F=C},this.setTransparentSort=function(C){k=C},this.getClearColor=function(C){return C.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(C=!0,z=!0,Z=!0){let $=0;if(C){let Y=!1;if(R!==null){let Se=R.texture.format;Y=Se===ep||Se===Qf||Se===Kf}if(Y){let Se=R.texture.type,He=Se===Xi||Se===Vi||Se===ph||Se===xs||Se===$f||Se===Jf,Xe=mt.getClearColor(),Ke=mt.getClearAlpha(),ct=Xe.r,nt=Xe.g,rt=Xe.b;He?(f[0]=ct,f[1]=nt,f[2]=rt,f[3]=Ke,I.clearBufferuiv(I.COLOR,0,f)):(g[0]=ct,g[1]=nt,g[2]=rt,g[3]=Ke,I.clearBufferiv(I.COLOR,0,g))}else $|=I.COLOR_BUFFER_BIT}z&&($|=I.DEPTH_BUFFER_BIT),Z&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ae.dispose(),We.dispose(),ve.dispose(),b.dispose(),G.dispose(),se.dispose(),tt.dispose(),_t.dispose(),Ue.dispose(),at.dispose(),at.removeEventListener("sessionstart",tn),at.removeEventListener("sessionend",wt),Le&&(Le.dispose(),Le=null),Jt.stop()};function de(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let C=Ie.autoReset,z=ne.enabled,Z=ne.autoUpdate,$=ne.needsUpdate,Y=ne.type;Ct(),Ie.autoReset=C,ne.enabled=z,ne.autoUpdate=Z,ne.needsUpdate=$,ne.type=Y}function ye(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function me(C){let z=C.target;z.removeEventListener("dispose",me),Ge(z)}function Ge(C){ze(C),ve.remove(C)}function ze(C){let z=ve.get(C).programs;z!==void 0&&(z.forEach(function(Z){Ue.releaseProgram(Z)}),C.isShaderMaterial&&Ue.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,Z,$,Y,Se){z===null&&(z=le);let He=Y.isMesh&&Y.matrixWorld.determinant()<0,Xe=Nl(C,z,Z,$,Y);K.setMaterial($,He);let Ke=Z.index,ct=1;if($.wireframe===!0){if(Ke=oe.getWireframeAttribute(Z),Ke===void 0)return;ct=2}let nt=Z.drawRange,rt=Z.attributes.position,zt=nt.start*ct,Tn=(nt.start+nt.count)*ct;Se!==null&&(zt=Math.max(zt,Se.start*ct),Tn=Math.min(Tn,(Se.start+Se.count)*ct)),Ke!==null?(zt=Math.max(zt,0),Tn=Math.min(Tn,Ke.count)):rt!=null&&(zt=Math.max(zt,0),Tn=Math.min(Tn,rt.count));let Kt=Tn-zt;if(Kt<0||Kt===1/0)return;tt.setup(Y,$,Xe,Z,Ke);let di,Ut=Je;if(Ke!==null&&(di=ae.get(Ke),Ut=Fe,Ut.setIndex(di)),Y.isMesh)$.wireframe===!0?(K.setLineWidth($.wireframeLinewidth*Oe()),Ut.setMode(I.LINES)):Ut.setMode(I.TRIANGLES);else if(Y.isLine){let ht=$.linewidth;ht===void 0&&(ht=1),K.setLineWidth(ht*Oe()),Y.isLineSegments?Ut.setMode(I.LINES):Y.isLineLoop?Ut.setMode(I.LINE_LOOP):Ut.setMode(I.LINE_STRIP)}else Y.isPoints?Ut.setMode(I.POINTS):Y.isSprite&&Ut.setMode(I.TRIANGLES);if(Y.isBatchedMesh)Ut.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)Ut.renderInstances(zt,Kt,Y.count);else if(Z.isInstancedBufferGeometry){let ht=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Hl=Math.min(Z.instanceCount,ht);Ut.renderInstances(zt,Kt,Hl)}else Ut.render(zt,Kt)};function Et(C,z,Z){C.transparent===!0&&C.side===Lt&&C.forceSinglePass===!1?(C.side=Ft,C.needsUpdate=!0,Hi(C,z,Z),C.side=ni,C.needsUpdate=!0,Hi(C,z,Z),C.side=Lt):Hi(C,z,Z)}this.compile=function(C,z,Z=null){Z===null&&(Z=C),m=We.get(Z),m.init(),y.push(m),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),C!==Z&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights(x._useLegacyLights);let $=new Set;return C.traverse(function(Y){let Se=Y.material;if(Se)if(Array.isArray(Se))for(let He=0;He<Se.length;He++){let Xe=Se[He];Et(Xe,Z,Y),$.add(Xe)}else Et(Se,Z,Y),$.add(Se)}),y.pop(),m=null,$},this.compileAsync=function(C,z,Z=null){let $=this.compile(C,z,Z);return new Promise(Y=>{function Se(){if($.forEach(function(He){ve.get(He).currentProgram.isReady()&&$.delete(He)}),$.size===0){Y(C);return}setTimeout(Se,10)}J.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let yt=null;function Vt(C){yt&&yt(C)}function tn(){Jt.stop()}function wt(){Jt.start()}let Jt=new cp;Jt.setAnimationLoop(Vt),typeof self!="undefined"&&Jt.setContext(self),this.setAnimationLoop=function(C){yt=C,at.setAnimationLoop(C),C===null?Jt.stop():Jt.start()},at.addEventListener("sessionstart",tn),at.addEventListener("sessionend",wt),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(z),z=at.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,z,R),m=We.get(C,y.length),m.init(),y.push(m),we.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),j.setFromProjectionMatrix(we),pe=this.localClippingEnabled,Q=Qe.init(this.clippingPlanes,pe),_=Ae.get(C,p.length),_.init(),p.push(_),In(C,z,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(F,k),this.info.render.frame++,Q===!0&&Qe.beginShadows();let Z=m.state.shadowsArray;if(ne.render(Z,C,z),Q===!0&&Qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),mt.render(_,C),m.setupLights(x._useLegacyLights),z.isArrayCamera){let $=z.cameras;for(let Y=0,Se=$.length;Y<Se;Y++){let He=$[Y];ko(_,C,He,He.viewport)}}else ko(_,C,z);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(x,C,z),tt.resetDefaultState(),U=-1,T=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function In(C,z,Z,$){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||j.intersectsSprite(C)){$&&Me.setFromMatrixPosition(C.matrixWorld).applyMatrix4(we);let He=se.update(C),Xe=C.material;Xe.visible&&_.push(C,He,Xe,Z,Me.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||j.intersectsObject(C))){let He=se.update(C),Xe=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Me.copy(C.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Me.copy(He.boundingSphere.center)),Me.applyMatrix4(C.matrixWorld).applyMatrix4(we)),Array.isArray(Xe)){let Ke=He.groups;for(let ct=0,nt=Ke.length;ct<nt;ct++){let rt=Ke[ct],zt=Xe[rt.materialIndex];zt&&zt.visible&&_.push(C,He,zt,Z,Me.z,rt)}}else Xe.visible&&_.push(C,He,Xe,Z,Me.z,null)}}let Se=C.children;for(let He=0,Xe=Se.length;He<Xe;He++)In(Se[He],z,Z,$)}function ko(C,z,Z,$){let Y=C.opaque,Se=C.transmissive,He=C.transparent;m.setupLightsView(Z),Q===!0&&Qe.setGlobalState(x.clippingPlanes,Z),Se.length>0&&Ul(Y,Se,z,Z),$&&K.viewport(S.copy($)),Y.length>0&&Os(Y,z,Z),Se.length>0&&Os(Se,z,Z),He.length>0&&Os(He,z,Z),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Ul(C,z,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let Se=te.isWebGL2;Le===null&&(Le=new Ti(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")?ro:Xi,minFilter:qi,samples:Se?4:0})),x.getDrawingBufferSize(ke),Se?Le.setSize(ke.x,ke.y):Le.setSize(Ca(ke.x),Ca(ke.y));let He=x.getRenderTarget();x.setRenderTarget(Le),x.getClearColor(W),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear();let Xe=x.toneMapping;x.toneMapping=ti,Os(C,Z,$),A.updateMultisampleRenderTarget(Le),A.updateRenderTargetMipmap(Le);let Ke=!1;for(let ct=0,nt=z.length;ct<nt;ct++){let rt=z[ct],zt=rt.object,Tn=rt.geometry,Kt=rt.material,di=rt.group;if(Kt.side===Lt&&zt.layers.test($.layers)){let Ut=Kt.side;Kt.side=Ft,Kt.needsUpdate=!0,zo(zt,Z,$,Tn,Kt,di),Kt.side=Ut,Kt.needsUpdate=!0,Ke=!0}}Ke===!0&&(A.updateMultisampleRenderTarget(Le),A.updateRenderTargetMipmap(Le)),x.setRenderTarget(He),x.setClearColor(W,L),x.toneMapping=Xe}function Os(C,z,Z){let $=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,Se=C.length;Y<Se;Y++){let He=C[Y],Xe=He.object,Ke=He.geometry,ct=$===null?He.material:$,nt=He.group;Xe.layers.test(Z.layers)&&zo(Xe,z,Z,Ke,ct,nt)}}function zo(C,z,Z,$,Y,Se){C.onBeforeRender(x,z,Z,$,Y,Se),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(x,z,Z,$,C,Se),Y.transparent===!0&&Y.side===Lt&&Y.forceSinglePass===!1?(Y.side=Ft,Y.needsUpdate=!0,x.renderBufferDirect(Z,z,$,Y,C,Se),Y.side=ni,Y.needsUpdate=!0,x.renderBufferDirect(Z,z,$,Y,C,Se),Y.side=Lt):x.renderBufferDirect(Z,z,$,Y,C,Se),C.onAfterRender(x,z,Z,$,Y,Se)}function Hi(C,z,Z){z.isScene!==!0&&(z=le);let $=ve.get(C),Y=m.state.lights,Se=m.state.shadowsArray,He=Y.state.version,Xe=Ue.getParameters(C,Y.state,Se,z,Z),Ke=Ue.getProgramCacheKey(Xe),ct=$.programs;$.environment=C.isMeshStandardMaterial?z.environment:null,$.fog=z.fog,$.envMap=(C.isMeshStandardMaterial?G:b).get(C.envMap||$.environment),ct===void 0&&(C.addEventListener("dispose",me),ct=new Map,$.programs=ct);let nt=ct.get(Ke);if(nt!==void 0){if($.currentProgram===nt&&$.lightsStateVersion===He)return Vo(C,Xe),nt}else Xe.uniforms=Ue.getUniforms(C),C.onBuild(Z,Xe,x),C.onBeforeCompile(Xe,x),nt=Ue.acquireProgram(Xe,Ke),ct.set(Ke,nt),$.uniforms=Xe.uniforms;let rt=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(rt.clippingPlanes=Qe.uniform),Vo(C,Xe),$.needsLights=Dl(C),$.lightsStateVersion=He,$.needsLights&&(rt.ambientLightColor.value=Y.state.ambient,rt.lightProbe.value=Y.state.probe,rt.directionalLights.value=Y.state.directional,rt.directionalLightShadows.value=Y.state.directionalShadow,rt.spotLights.value=Y.state.spot,rt.spotLightShadows.value=Y.state.spotShadow,rt.rectAreaLights.value=Y.state.rectArea,rt.ltc_1.value=Y.state.rectAreaLTC1,rt.ltc_2.value=Y.state.rectAreaLTC2,rt.pointLights.value=Y.state.point,rt.pointLightShadows.value=Y.state.pointShadow,rt.hemisphereLights.value=Y.state.hemi,rt.directionalShadowMap.value=Y.state.directionalShadowMap,rt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,rt.spotShadowMap.value=Y.state.spotShadowMap,rt.spotLightMatrix.value=Y.state.spotLightMatrix,rt.spotLightMap.value=Y.state.spotLightMap,rt.pointShadowMap.value=Y.state.pointShadowMap,rt.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.currentProgram=nt,$.uniformsList=null,nt}function Or(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=cr.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function Vo(C,z){let Z=ve.get(C);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Nl(C,z,Z,$,Y){z.isScene!==!0&&(z=le),A.resetTextureUnits();let Se=z.fog,He=$.isMeshStandardMaterial?z.environment:null,Xe=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:qt,Ke=($.isMeshStandardMaterial?G:b).get($.envMap||He),ct=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,nt=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),rt=!!Z.morphAttributes.position,zt=!!Z.morphAttributes.normal,Tn=!!Z.morphAttributes.color,Kt=ti;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Kt=x.toneMapping);let di=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ut=di!==void 0?di.length:0,ht=ve.get($),Hl=m.state.lights;if(Q===!0&&(pe===!0||C!==T)){let Un=C===T&&$.id===U;Qe.setState($,C,Un)}let Ot=!1;$.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Hl.state.version||ht.outputColorSpace!==Xe||Y.isBatchedMesh&&ht.batching===!1||!Y.isBatchedMesh&&ht.batching===!0||Y.isInstancedMesh&&ht.instancing===!1||!Y.isInstancedMesh&&ht.instancing===!0||Y.isSkinnedMesh&&ht.skinning===!1||!Y.isSkinnedMesh&&ht.skinning===!0||Y.isInstancedMesh&&ht.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ht.instancingColor===!1&&Y.instanceColor!==null||ht.envMap!==Ke||$.fog===!0&&ht.fog!==Se||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==Qe.numPlanes||ht.numIntersection!==Qe.numIntersection)||ht.vertexAlphas!==ct||ht.vertexTangents!==nt||ht.morphTargets!==rt||ht.morphNormals!==zt||ht.morphColors!==Tn||ht.toneMapping!==Kt||te.isWebGL2===!0&&ht.morphTargetsCount!==Ut)&&(Ot=!0):(Ot=!0,ht.__version=$.version);let ls=ht.currentProgram;Ot===!0&&(ls=Hi($,z,Y));let Ju=!1,Br=!1,Ol=!1,an=ls.getUniforms(),cs=ht.uniforms;if(K.useProgram(ls.program)&&(Ju=!0,Br=!0,Ol=!0),$.id!==U&&(U=$.id,Br=!0),Ju||T!==C){an.setValue(I,"projectionMatrix",C.projectionMatrix),an.setValue(I,"viewMatrix",C.matrixWorldInverse);let Un=an.map.cameraPosition;Un!==void 0&&Un.setValue(I,Me.setFromMatrixPosition(C.matrixWorld)),te.logarithmicDepthBuffer&&an.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&an.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,Br=!0,Ol=!0)}if(Y.isSkinnedMesh){an.setOptional(I,Y,"bindMatrix"),an.setOptional(I,Y,"bindMatrixInverse");let Un=Y.skeleton;Un&&(te.floatVertexTextures?(Un.boneTexture===null&&Un.computeBoneTexture(),an.setValue(I,"boneTexture",Un.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(an.setOptional(I,Y,"batchingTexture"),an.setValue(I,"batchingTexture",Y._matricesTexture,A));let Bl=Z.morphAttributes;if((Bl.position!==void 0||Bl.normal!==void 0||Bl.color!==void 0&&te.isWebGL2===!0)&&ot.update(Y,Z,ls),(Br||ht.receiveShadow!==Y.receiveShadow)&&(ht.receiveShadow=Y.receiveShadow,an.setValue(I,"receiveShadow",Y.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(cs.envMap.value=Ke,cs.flipEnvMap.value=Ke.isCubeTexture&&Ke.isRenderTargetTexture===!1?-1:1),Br&&(an.setValue(I,"toneMappingExposure",x.toneMappingExposure),ht.needsLights&&$u(cs,Ol),Se&&$.fog===!0&&_e.refreshFogUniforms(cs,Se),_e.refreshMaterialUniforms(cs,$,N,V,Le),cr.upload(I,Or(ht),cs,A)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(cr.upload(I,Or(ht),cs,A),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&an.setValue(I,"center",Y.center),an.setValue(I,"modelViewMatrix",Y.modelViewMatrix),an.setValue(I,"normalMatrix",Y.normalMatrix),an.setValue(I,"modelMatrix",Y.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Un=$.uniformsGroups;for(let Fl=0,hg=Un.length;Fl<hg;Fl++)if(te.isWebGL2){let Ku=Un[Fl];_t.update(Ku,ls),_t.bind(Ku,ls)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ls}function $u(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function Dl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,z,Z){ve.get(C.texture).__webglTexture=z,ve.get(C.depthTexture).__webglTexture=Z;let $=ve.get(C);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=Z===void 0,$.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,z){let Z=ve.get(C);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,Z=0){R=C,M=z,w=Z;let $=!0,Y=null,Se=!1,He=!1;if(C){let Ke=ve.get(C);Ke.__useDefaultFramebuffer!==void 0?(K.bindFramebuffer(I.FRAMEBUFFER,null),$=!1):Ke.__webglFramebuffer===void 0?A.setupRenderTarget(C):Ke.__hasExternalTextures&&A.rebindTextures(C,ve.get(C.texture).__webglTexture,ve.get(C.depthTexture).__webglTexture);let ct=C.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(He=!0);let nt=ve.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(nt[z])?Y=nt[z][Z]:Y=nt[z],Se=!0):te.isWebGL2&&C.samples>0&&A.useMultisampledRTT(C)===!1?Y=ve.get(C).__webglMultisampledFramebuffer:Array.isArray(nt)?Y=nt[Z]:Y=nt,S.copy(C.viewport),P.copy(C.scissor),H=C.scissorTest}else S.copy(X).multiplyScalar(N).floor(),P.copy(ee).multiplyScalar(N).floor(),H=re;if(K.bindFramebuffer(I.FRAMEBUFFER,Y)&&te.drawBuffers&&$&&K.drawBuffers(C,Y),K.viewport(S),K.scissor(P),K.setScissorTest(H),Se){let Ke=ve.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ke.__webglTexture,Z)}else if(He){let Ke=ve.get(C.texture),ct=z||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ke.__webglTexture,Z||0,ct)}U=-1},this.readRenderTargetPixels=function(C,z,Z,$,Y,Se,He){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=ve.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Xe=Xe[He]),Xe){K.bindFramebuffer(I.FRAMEBUFFER,Xe);try{let Ke=C.texture,ct=Ke.format,nt=Ke.type;if(ct!==vn&&Pe.convert(ct)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let rt=nt===ro&&(J.has("EXT_color_buffer_half_float")||te.isWebGL2&&J.has("EXT_color_buffer_float"));if(nt!==Xi&&Pe.convert(nt)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!(nt===Mi&&(te.isWebGL2||J.has("OES_texture_float")||J.has("WEBGL_color_buffer_float")))&&!rt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-$&&Z>=0&&Z<=C.height-Y&&I.readPixels(z,Z,$,Y,Pe.convert(ct),Pe.convert(nt),Se)}finally{let Ke=R!==null?ve.get(R).__webglFramebuffer:null;K.bindFramebuffer(I.FRAMEBUFFER,Ke)}}},this.copyFramebufferToTexture=function(C,z,Z=0){let $=Math.pow(2,-Z),Y=Math.floor(z.image.width*$),Se=Math.floor(z.image.height*$);A.setTexture2D(z,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,C.x,C.y,Y,Se),K.unbindTexture()},this.copyTextureToTexture=function(C,z,Z,$=0){let Y=z.image.width,Se=z.image.height,He=Pe.convert(Z.format),Xe=Pe.convert(Z.type);A.setTexture2D(Z,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Z.unpackAlignment),z.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,$,C.x,C.y,Y,Se,He,Xe,z.image.data):z.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,$,C.x,C.y,z.mipmaps[0].width,z.mipmaps[0].height,He,z.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,$,C.x,C.y,He,Xe,z.image),$===0&&Z.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),K.unbindTexture()},this.copyTextureToTexture3D=function(C,z,Z,$,Y=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Se=C.max.x-C.min.x+1,He=C.max.y-C.min.y+1,Xe=C.max.z-C.min.z+1,Ke=Pe.convert($.format),ct=Pe.convert($.type),nt;if($.isData3DTexture)A.setTexture3D($,0),nt=I.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)A.setTexture2DArray($,0),nt=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,$.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,$.unpackAlignment);let rt=I.getParameter(I.UNPACK_ROW_LENGTH),zt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Tn=I.getParameter(I.UNPACK_SKIP_PIXELS),Kt=I.getParameter(I.UNPACK_SKIP_ROWS),di=I.getParameter(I.UNPACK_SKIP_IMAGES),Ut=Z.isCompressedTexture?Z.mipmaps[Y]:Z.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,Ut.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ut.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,C.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,C.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,C.min.z),Z.isDataTexture||Z.isData3DTexture?I.texSubImage3D(nt,Y,z.x,z.y,z.z,Se,He,Xe,Ke,ct,Ut.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),I.compressedTexSubImage3D(nt,Y,z.x,z.y,z.z,Se,He,Xe,Ke,Ut.data)):I.texSubImage3D(nt,Y,z.x,z.y,z.z,Se,He,Xe,Ke,ct,Ut),I.pixelStorei(I.UNPACK_ROW_LENGTH,rt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,zt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Tn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Kt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,di),Y===0&&$.generateMipmaps&&I.generateMipmap(nt),K.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?A.setTextureCube(C,0):C.isData3DTexture?A.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?A.setTexture2DArray(C,0):A.setTexture2D(C,0),K.unbindTexture()},this.resetState=function(){M=0,w=0,R=null,K.reset(),tt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===mh?"display-p3":"srgb",t.unpackColorSpace=xt.workingColorSpace===nl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===bt?ys:ip}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ys?bt:qt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Gc=class extends lo{};Gc.prototype.isWebGL1Renderer=!0;ws=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new he(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ji=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},bi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new E,ii=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),i=Tt(i,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ne(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},co=class extends sn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gr=new E,tr=new E,nr=new E,ir=new ie,Wr=new ie,mp=new Be,ua=new E,Xr=new E,da=new E,yf=new ie,pc=new ie,Mf=new ie,ka=class extends pt{constructor(e=new co){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new je;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new bi(t,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new ii(i,3,0,!1)),er.setAttribute("uv",new ii(i,2,3,!1))}this.geometry=er,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),mp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-nr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;fa(ua.set(-.5,-.5,0),nr,o,tr,s,r),fa(Xr.set(.5,-.5,0),nr,o,tr,s,r),fa(da.set(.5,.5,0),nr,o,tr,s,r),yf.set(0,0),pc.set(1,0),Mf.set(1,1);let a=e.ray.intersectTriangle(ua,Xr,da,!1,Gr);if(a===null&&(fa(Xr.set(-.5,.5,0),nr,o,tr,s,r),pc.set(0,1),a=e.ray.intersectTriangle(ua,da,Xr,!1,Gr),a===null))return;let l=e.ray.origin.distanceTo(Gr);l<e.near||l>e.far||t.push({distance:l,point:Gr.clone(),uv:_s.getInterpolation(Gr,ua,Xr,da,yf,pc,Mf,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Ef=new E,wf=new Rt,Tf=new Rt,_E=new E,Sf=new Be,pa=new E,mc=new An,bf=new Be,gc=new mr,Zi=class extends B{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sd,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,pa),this.boundingBox.expandByPoint(pa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,pa),this.boundingSphere.expandByPoint(pa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(s),e.ray.intersectsSphere(mc)!==!1&&(bf.copy(s).invert(),gc.copy(e.ray).applyMatrix4(bf),!(this.boundingBox!==null&&gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Rt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;wf.fromBufferAttribute(s.attributes.skinIndex,e),Tf.fromBufferAttribute(s.attributes.skinWeight,e),Ef.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Tf.getComponent(r);if(o!==0){let a=wf.getComponent(r);Sf.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(_E.copy(Ef).applyMatrix4(Sf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},ho=class extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},uo=class extends nn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Bt,h=Bt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rf=new Be,xE=new Be,si=class n{constructor(e=[],t=[]){this.uuid=On(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Be;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:xE;Rf.multiplyMatrices(a,t[r]),Rf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new uo(t,e,e,vn,Mi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ho),this.bones.push(o),this.boneInverses.push(new Be().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Ts=class extends Ne{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new Be,Af=new Be,ma=[],Cf=new yn,vE=new Be,qr=new B,Yr=new An,Ri=class extends B{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vE)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sr),Cf.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(Cf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sr),Yr.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(i),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),Af.multiplyMatrices(i,sr),qr.matrixWorld=Af,qr.raycast(e,ma);for(let o=0,a=ma.length;o<a;o++){let l=ma[o];l.instanceId=r,l.object=this,t.push(l)}ma.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pf=new E,Lf=new E,If=new Be,_c=new mr,ga=new An,$i=class extends pt{constructor(e=new je,t=new hn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Pf.fromBufferAttribute(t,s-1),Lf.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Pf.distanceTo(Lf);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;If.copy(s).invert(),_c.copy(e.ray).applyMatrix4(If);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new E,h=new E,u=new E,d=new E,f=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){let p=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let x=p,v=y-1;x<v;x+=f){let M=g.getX(x),w=g.getX(x+1);if(c.fromBufferAttribute(m,M),h.fromBufferAttribute(m,w),_c.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let U=e.ray.origin.distanceTo(d);U<e.near||U>e.far||t.push({distance:U,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let x=p,v=y-1;x<v;x+=f){if(c.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),_c.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(d);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Uf=new E,Nf=new E,Pn=class extends $i{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Uf.fromBufferAttribute(t,s),Nf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Uf.distanceTo(Nf);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},za=class extends $i{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ai=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Df=new Be,Wc=new mr,_a=new An,xa=new E,Ji=class extends pt{constructor(e=new je,t=new Ai){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,e.ray.intersectsSphere(_a)===!1)return;Df.copy(s).invert(),Wc.copy(e.ray).applyMatrix4(Df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);xa.fromBufferAttribute(u,m),Hf(xa,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)xa.fromBufferAttribute(u,g),Hf(xa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Ki=class extends nn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ie:new E);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new E,s=[],r=[],o=[],a=new E,l=new Be;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new E)}r[0]=new E,o[0]=new E;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fo=class extends Bn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let i=t||new ie,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xc=class extends fo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};va=new E,xc=new vh,vc=new vh,yc=new vh,qc=class extends Bn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new E){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(va.subVectors(s[0],s[1]).add(s[0]),c=va);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),xc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),vc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),yc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),vc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),yc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(xc.calc(l),vc.calc(l),yc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new E().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Va=class extends Bn{constructor(e=new ie,t=new ie,i=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ie){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(to(e,s.x,r.x,o.x,a.x),to(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yc=class extends Bn{constructor(e=new E,t=new E,i=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new E){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(to(e,s.x,r.x,o.x,a.x),to(e,s.y,r.y,o.y,a.y),to(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends Bn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jc=class extends Bn{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends Bn{constructor(e=new ie,t=new ie,i=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ie){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(eo(e,s.x,r.x,o.x),eo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zc=class extends Bn{constructor(e=new E,t=new E,i=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new E){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(eo(e,s.x,r.x,o.x),eo(e,s.y,r.y,o.y),eo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Of(a,l.x,c.x,h.x,u.x),Of(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},$c=Object.freeze({__proto__:null,ArcCurve:Xc,CatmullRomCurve3:qc,CubicBezierCurve:Va,CubicBezierCurve3:Yc,EllipseCurve:fo,LineCurve:Ga,LineCurve3:jc,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:Zc,SplineCurve:Xa}),Jc=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $c[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new $c[s.type]().fromJSON(s))}return this}},po=class extends Jc{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ga(this.currentPoint.clone(),new ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Wa(this.currentPoint.clone(),new ie(e,t),new ie(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Va(this.currentPoint.clone(),new ie(e,t),new ie(i,s),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Xa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new fo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Kc=class n extends je{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Xt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new E,d=new ie,f=new E,g=new E,_=new E,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=t;y++){let x=i+y*h*s,v=Math.sin(x),M=Math.cos(x);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*v,u.y=e[w].y,u.z=e[w].x*M,o.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),a.push(d.x,d.y);let R=l[3*w+0]*v,U=l[3*w+1],T=l[3*w+0]*M;c.push(R,U,T)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let v=x+y*e.length,M=v,w=v+e.length,R=v+e.length+1,U=v+1;r.push(M,w,U),r.push(R,U,w)}this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("uv",new dt(a,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},xr=class n extends Kc{constructor(e=1,t=1,i=4,s=8){let r=new po;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Zt=class n extends je{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new E,h=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},et=class n extends je{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=i/2,p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function y(){let v=new E,M=new E,w=0,R=(t-e)/i;for(let U=0;U<=r;U++){let T=[],S=U/r,P=S*(t-e)+e;for(let H=0;H<=s;H++){let W=H/s,L=W*l+a,O=Math.sin(L),V=Math.cos(L);M.x=P*O,M.y=-S*i+m,M.z=P*V,u.push(M.x,M.y,M.z),v.set(O,R,V).normalize(),d.push(v.x,v.y,v.z),f.push(W,1-S),T.push(g++)}_.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){let S=_[T][U],P=_[T+1][U],H=_[T+1][U+1],W=_[T][U+1];h.push(S,P,W),h.push(P,H,W),w+=6}c.addGroup(p,w,0),p+=w}function x(v){let M=g,w=new ie,R=new E,U=0,T=v===!0?e:t,S=v===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let P=g;for(let H=0;H<=s;H++){let L=H/s*l+a,O=Math.cos(L),V=Math.sin(L);R.x=T*V,R.y=m*S,R.z=T*O,u.push(R.x,R.y,R.z),d.push(0,S,0),w.x=O*.5+.5,w.y=V*.5*S+.5,f.push(w.x,w.y),g++}for(let H=0;H<s;H++){let W=M+H,L=P+H;v===!0?h.push(L,L+1,W):h.push(L+1,L,W),U+=3}c.addGroup(p,U,v===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gn=class n extends et{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qc=class n extends je{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new E,v=new E,M=new E;for(let w=0;w<t.length;w+=3)f(t[w+0],x),f(t[w+1],v),f(t[w+2],M),l(x,v,M,y)}function l(y,x,v,M){let w=M+1,R=[];for(let U=0;U<=w;U++){R[U]=[];let T=y.clone().lerp(v,U/w),S=x.clone().lerp(v,U/w),P=w-U;for(let H=0;H<=P;H++)H===0&&U===w?R[U][H]=T:R[U][H]=T.clone().lerp(S,H/P)}for(let U=0;U<w;U++)for(let T=0;T<2*(w-U)-1;T++){let S=Math.floor(T/2);T%2===0?(d(R[U][S+1]),d(R[U+1][S]),d(R[U][S])):(d(R[U][S+1]),d(R[U+1][S+1]),d(R[U+1][S]))}}function c(y){let x=new E;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let y=new E;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let v=m(y)/2/Math.PI+.5,M=p(y)/Math.PI+.5;o.push(v,1-M)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let x=o[y+0],v=o[y+2],M=o[y+4],w=Math.max(x,v,M),R=Math.min(x,v,M);w>.9&&R<.1&&(x<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){let v=y*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function g(){let y=new E,x=new E,v=new E,M=new E,w=new ie,R=new ie,U=new ie;for(let T=0,S=0;T<r.length;T+=9,S+=6){y.set(r[T+0],r[T+1],r[T+2]),x.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),w.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),U.set(o[S+4],o[S+5]),M.copy(y).add(x).add(v).divideScalar(3);let P=m(M);_(w,S+0,y,P),_(R,S+2,x,P),_(U,S+4,v,P)}}function _(y,x,v,M){M<0&&y.x===1&&(o[x]=y.x-1),v.x===0&&v.z===0&&(o[x]=M/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},vr=class extends po{constructor(e){super(e),this.uuid=On(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new po().fromJSON(s))}return this}},RE={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=gp(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=IE(n,e,r,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)u=n[g],d=n[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return mo(r,o,t,a,l,f,0),o}};no=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Ff(e),kf(i,e);let o=e.length;t.forEach(Ff);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,kf(i,t[l]);let a=RE.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};xo=class n extends je{constructor(e=new vr([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:WE,x,v=!1,M,w,R,U;p&&(x=p.getSpacedPoints(h),v=!0,d=!1,M=p.computeFrenetFrames(h,!1),w=new E,R=new E,U=new E),d||(m=0,f=0,g=0,_=0);let T=a.extractPoints(c),S=T.shape,P=T.holes;if(!no.isClockWise(S)){S=S.reverse();for(let I=0,ce=P.length;I<ce;I++){let J=P[I];no.isClockWise(J)&&(P[I]=J.reverse())}}let W=no.triangulateShape(S,P),L=S;for(let I=0,ce=P.length;I<ce;I++){let J=P[I];S=S.concat(J)}function O(I,ce,J){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(ce,J)}let V=S.length,N=W.length;function F(I,ce,J){let te,K,Ie,ve=I.x-ce.x,A=I.y-ce.y,b=J.x-I.x,G=J.y-I.y,ae=ve*ve+A*A,oe=ve*G-A*b;if(Math.abs(oe)>Number.EPSILON){let se=Math.sqrt(ae),Ue=Math.sqrt(b*b+G*G),_e=ce.x-A/se,Ae=ce.y+ve/se,We=J.x-G/Ue,Qe=J.y+b/Ue,ne=((We-_e)*G-(Qe-Ae)*b)/(ve*G-A*b);te=_e+ve*ne-I.x,K=Ae+A*ne-I.y;let mt=te*te+K*K;if(mt<=2)return new ie(te,K);Ie=Math.sqrt(mt/2)}else{let se=!1;ve>Number.EPSILON?b>Number.EPSILON&&(se=!0):ve<-Number.EPSILON?b<-Number.EPSILON&&(se=!0):Math.sign(A)===Math.sign(G)&&(se=!0),se?(te=-A,K=ve,Ie=Math.sqrt(ae)):(te=ve,K=A,Ie=Math.sqrt(ae/2))}return new ie(te/Ie,K/Ie)}let k=[];for(let I=0,ce=L.length,J=ce-1,te=I+1;I<ce;I++,J++,te++)J===ce&&(J=0),te===ce&&(te=0),k[I]=F(L[I],L[J],L[te]);let X=[],ee,re=k.concat();for(let I=0,ce=P.length;I<ce;I++){let J=P[I];ee=[];for(let te=0,K=J.length,Ie=K-1,ve=te+1;te<K;te++,Ie++,ve++)Ie===K&&(Ie=0),ve===K&&(ve=0),ee[te]=F(J[te],J[Ie],J[ve]);X.push(ee),re=re.concat(ee)}for(let I=0;I<m;I++){let ce=I/m,J=f*Math.cos(ce*Math.PI/2),te=g*Math.sin(ce*Math.PI/2)+_;for(let K=0,Ie=L.length;K<Ie;K++){let ve=O(L[K],k[K],te);we(ve.x,ve.y,-J)}for(let K=0,Ie=P.length;K<Ie;K++){let ve=P[K];ee=X[K];for(let A=0,b=ve.length;A<b;A++){let G=O(ve[A],ee[A],te);we(G.x,G.y,-J)}}}let j=g+_;for(let I=0;I<V;I++){let ce=d?O(S[I],re[I],j):S[I];v?(R.copy(M.normals[0]).multiplyScalar(ce.x),w.copy(M.binormals[0]).multiplyScalar(ce.y),U.copy(x[0]).add(R).add(w),we(U.x,U.y,U.z)):we(ce.x,ce.y,0)}for(let I=1;I<=h;I++)for(let ce=0;ce<V;ce++){let J=d?O(S[ce],re[ce],j):S[ce];v?(R.copy(M.normals[I]).multiplyScalar(J.x),w.copy(M.binormals[I]).multiplyScalar(J.y),U.copy(x[I]).add(R).add(w),we(U.x,U.y,U.z)):we(J.x,J.y,u/h*I)}for(let I=m-1;I>=0;I--){let ce=I/m,J=f*Math.cos(ce*Math.PI/2),te=g*Math.sin(ce*Math.PI/2)+_;for(let K=0,Ie=L.length;K<Ie;K++){let ve=O(L[K],k[K],te);we(ve.x,ve.y,u+J)}for(let K=0,Ie=P.length;K<Ie;K++){let ve=P[K];ee=X[K];for(let A=0,b=ve.length;A<b;A++){let G=O(ve[A],ee[A],te);v?we(G.x,G.y+x[h-1].y,x[h-1].x+J):we(G.x,G.y,u+J)}}}Q(),pe();function Q(){let I=s.length/3;if(d){let ce=0,J=V*ce;for(let te=0;te<N;te++){let K=W[te];ke(K[2]+J,K[1]+J,K[0]+J)}ce=h+m*2,J=V*ce;for(let te=0;te<N;te++){let K=W[te];ke(K[0]+J,K[1]+J,K[2]+J)}}else{for(let ce=0;ce<N;ce++){let J=W[ce];ke(J[2],J[1],J[0])}for(let ce=0;ce<N;ce++){let J=W[ce];ke(J[0]+V*h,J[1]+V*h,J[2]+V*h)}}i.addGroup(I,s.length/3-I,0)}function pe(){let I=s.length/3,ce=0;Le(L,ce),ce+=L.length;for(let J=0,te=P.length;J<te;J++){let K=P[J];Le(K,ce),ce+=K.length}i.addGroup(I,s.length/3-I,1)}function Le(I,ce){let J=I.length;for(;--J>=0;){let te=J,K=J-1;K<0&&(K=I.length-1);for(let Ie=0,ve=h+m*2;Ie<ve;Ie++){let A=V*Ie,b=V*(Ie+1),G=ce+te+A,ae=ce+K+A,oe=ce+K+b,se=ce+te+b;Me(G,ae,oe,se)}}}function we(I,ce,J){l.push(I),l.push(ce),l.push(J)}function ke(I,ce,J){le(I),le(ce),le(J);let te=s.length/3,K=y.generateTopUV(i,s,te-3,te-2,te-1);Oe(K[0]),Oe(K[1]),Oe(K[2])}function Me(I,ce,J,te){le(I),le(ce),le(te),le(ce),le(J),le(te);let K=s.length/3,Ie=y.generateSideWallUV(i,s,K-6,K-3,K-2,K-1);Oe(Ie[0]),Oe(Ie[1]),Oe(Ie[3]),Oe(Ie[1]),Oe(Ie[2]),Oe(Ie[3])}function le(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function Oe(I){r.push(I.x),r.push(I.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return XE(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $c[s.type]().fromJSON(s)),new n(i,e.options)}},WE={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ie(r,o),new ie(a,l),new ie(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-u),new ie(d,1-g),new ie(_,1-p)]:[new ie(a,1-l),new ie(h,1-u),new ie(f,1-g),new ie(m,1-p)]}};Qi=class n extends Qc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},bs=class n extends je{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new E,g=new ie;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let y=p+m,x=y,v=y+i+1,M=y+i+2,w=y+1;a.push(x,v,w),a.push(v,M,w)}}this.setIndex(a),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},vt=class n extends je{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new E,d=new E,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let y=[],x=p/i,v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let w=M/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+v,1-x),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let x=h[p][y+1],v=h[p][y],M=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&f.push(x,v,w),(p!==i-1||l<Math.PI)&&f.push(v,M,w)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ln=class n extends je{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new E,u=new E,d=new E;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Yn=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fn=class extends Yn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},kt=class extends sn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new he(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};es=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nh=class extends es{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pd,endingEnd:Pd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ld:r=e,a=2*t-i;break;case Id:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ld:o=e,l=2*i-t;break;case Id:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+y*o[c+M]+x*o[l+M]+v*o[u+M];return r}},ih=class extends es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},sh=class extends es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case Es:t=this.InterpolantFactoryMethodLinear;break;case Xl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return Es;case this.InterpolantFactoryMethodSmooth:return Xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&qE(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Es;ts=class extends kn{};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=fr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;qa=class extends kn{};qa.prototype.ValueTypeName="color";Ci=class extends kn{};Ci.prototype.ValueTypeName="number";rh=class extends es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)xe.slerpFlat(r,0,o,c-a,o,c,l);return r}},ri=class extends kn{InterpolantFactoryMethodLinear(e){return new rh(this.times,this.values,this.getValueSize(),e)}};ri.prototype.ValueTypeName="quaternion";ri.prototype.DefaultInterpolation=Es;ri.prototype.InterpolantFactoryMethodSmooth=void 0;ns=class extends kn{};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=fr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;Pi=class extends kn{};Pi.prototype.ValueTypeName="vector";Ya=class{constructor(e,t=-1,i,s=t_){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=On(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(ZE(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(kn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=YE(l);l=zf(l,1,h),c=zf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ci(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,f,g,_){if(f.length!==0){let m=[],p=[];vp(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let x=d[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}s.push(new Ci(".morphTargetInfluence["+_+"]",m,p))}l=f.length*o}else{let f=".bones["+t[u].name+"]";i(Pi,f+".position",d,"pos",s),i(ri,f+".quaternion",d,"rot",s),i(Pi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Gi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},oh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},$E=new oh,Li=class{constructor(e){this.manager=e!==void 0?e:$E,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Li.DEFAULT_MATERIAL_NAME="__DEFAULT";xi={},ah=class extends Error{constructor(e,t){super(e),this.response=t}},vo=class extends Li{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Gi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(xi[e]!==void 0){xi[e].push({onLoad:t,onProgress:i,onError:s});return}xi[e]=[],xi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=xi[e],u=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:x,value:v})=>{if(x)p.close();else{_+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let w=0,R=h.length;w<R;w++){let U=h[w];U.onProgress&&U.onProgress(M)}p.enqueue(v),y()}})}}});return new Response(m)}else throw new ah(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Gi.add(e,c);let h=xi[e];delete xi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=xi[e];if(h===void 0)throw this.manager.itemError(e),c;delete xi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},yo=class extends Li{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=oo("img");function l(){h(),Gi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},ja=class extends Li{constructor(e){super(e)}load(e,t,i,s){let r=new nn,o=new yo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},yr=class extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Za=class extends yr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Mc=new Be,Vf=new E,Gf=new E,Mo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ao,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vf),Gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gf),t.updateMatrixWorld(),Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lh=class extends Mo{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=pr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$a=class extends yr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new lh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Wf=new Be,jr=new E,Ec=new E,ch=class extends Mo{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),jr.setFromMatrixPosition(e.matrixWorld),i.position.copy(jr),Ec.copy(i.position),Ec.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ec),i.updateMatrixWorld(),s.makeTranslation(-jr.x,-jr.y,-jr.z),Wf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wf)}},on=class extends yr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hh=class extends Mo{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mn=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new hh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},is=class{static decodeText(e){if(typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ja=class extends Li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Gi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Gi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Gi.add(e,l),r.manager.itemStart(e)}},Ka=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Xf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Xf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};yh="\\[\\]\\.:\\/",JE=new RegExp("["+yh+"]","g"),Mh="[^"+yh+"]",KE="[^"+yh.replace("\\.","")+"]",QE=/((?:WC+[\/:])*)/.source.replace("WC",Mh),ew=/(WCOD+)?/.source.replace("WCOD",KE),tw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),nw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),iw=new RegExp("^"+QE+ew+tw+nw+"$"),sw=["material","materials","bones","map"],uh=class{constructor(e,t,i){let s=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(JE,"")}static parseTrackName(e){let t=iw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sw.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=uh;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Ob=new Float32Array(1),Eo=class{constructor(e,t,i,s,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=s,this.count=r,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Qa=class extends Pn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new je;s.setAttribute("position",new dt(t,3)),s.setAttribute("color",new dt(i,3));let r=new hn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){let s=new he,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});function jn(){if(Eh)return Eh;let n=new Uint8Array([70,70,70,255,140,140,140,255,205,205,205,255,255,255,255,255]),e=new uo(n,4,1,vn);return e.minFilter=Bt,e.magFilter=Bt,e.generateMipmaps=!1,e.needsUpdate=!0,Eh=e,e}function Mt(n,e={}){return new kt({color:n,gradientMap:jn(),...e})}function aw(n,e=1.05,t=!1){if(!n.geometry)return null;let i=new B(n.geometry,t?ow:rw);return i.scale.copy(n.scale).multiplyScalar(e),i.position.copy(n.position),i.rotation.copy(n.rotation),i.castShadow=!1,i.receiveShadow=!1,i.raycast=()=>{},i.userData.isOutline=!0,n.add(i),i.position.set(0,0,0),i.rotation.set(0,0,0),i}function _n(n,e=1.05,t=!1,i=0){let s=[];n.traverse(r=>{!r.isMesh||r.userData.isOutline||r.material&&r.material.isMeshBasicMaterial||i>0&&(r.geometry.boundingSphere||r.geometry.computeBoundingSphere(),r.geometry.boundingSphere.radius*Math.max(r.scale.x,r.scale.y,r.scale.z)<i)||s.push(r)}),s.forEach(r=>aw(r,e,t))}function zn(n,e=1){return new Ye({color:n,transparent:e<1,opacity:e})}function En(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Ki(i);return s.colorSpace=bt,s.anisotropy=4,s}var Eh,rw,ow,Er=Nn(()=>{be();Eh=null;rw=new Ye({color:1055252,side:Ft}),ow=new Ye({color:1780256,side:Ft})});function wh(n,e){let t=new he(n);return t.multiplyScalar(e),t.getHex()}function rl(n,e,t,i,s=6){let r=new vr;r.moveTo(-n,0),r.bezierCurveTo(-n*1.15,e*.35,-n*.85+i,e*.72,i,e),r.bezierCurveTo(n*.85+i,e*.72,n*1.15,e*.35,n,0),r.lineTo(-n,0);let o=new xo(r,{depth:t,bevelEnabled:!0,bevelSize:t*.35,bevelThickness:t*.35,bevelSegments:2,curveSegments:s,steps:1});return o.center(),o}function yp(n,e,t={}){var y;let i=new Ee,s=Mt(n),r=Mt(wh(n,.93)),o=new B(new vt(.101,22,18),s);o.scale.set(.9,1.06,1),o.position.set(0,.012,-.004),i.add(o);let a=new B(new vt(.09,20,16),s);a.scale.set(.8,1.02,.85),a.position.set(0,-.012,.008),i.add(a);for(let x of[1,-1]){let v=new B(new vt(.036,12,10),s);v.scale.set(1,.85,.85),v.position.set(x*.05,-.026,.048),i.add(v)}let l=new B(new vt(.072,16,12),s);l.scale.set(.74,.68,.82),l.position.set(0,-.052,.016),i.add(l);let c=new B(new vt(.032,12,10),s);c.scale.set(.82,.78,.95),c.position.set(0,-.088,.046),i.add(c);for(let x of[1,-1]){let v=new B(new vt(.026,10,8),r);v.scale.set(.45,1,.72),v.position.set(x*.098,-.008,-.006),i.add(v)}let h=.092,u=zn(16645631),d=zn(1710626),f=zn((y=t.eyeColor)!=null?y:3111503),g=x=>{let v=new Ee,M=new B(new Zt(.03,18),u);M.scale.set(1,1.22,1);let w=new B(new Zt(.0205,16),f);w.position.set(0,-.003,.002);let R=new B(new Zt(.0105,12),d);R.position.set(0,-.003,.004);let U=new B(new Zt(.0058,10),zn(16777215));U.position.set(.0065,.0075,.005);let T=new B(new Re(.056,.0095,.004),d);T.position.set(0,.03,.003),T.rotation.z=x*.13;let S=new B(new Re(.046,.0045,.003),d);S.position.set(0,-.03,.003),S.rotation.z=x*-.05;let P=new B(new Re(.012,.007,.004),d);return P.position.set(x*.028,.026,.003),P.rotation.z=x*.5,v.add(M,w,R,U,T,S,P),v.position.set(x*.04,-.012,h),v.rotation.y=x*-.12,v};i.add(g(1),g(-1));let _=zn(e===15777870?13212212:2366486);for(let x of[1,-1]){let v=new B(new Re(.05,.009,.004),_);v.position.set(x*.044,.038,h+.001),v.rotation.z=x*.16,i.add(v)}let m=new B(new Zt(.006,10),zn(wh(n,.8)));m.position.set(0,-.03,h+.006),i.add(m);let p=new B(new Re(.03,.006,.004),zn(10114114));if(p.position.set(0,-.062,h+.004),i.add(p),t.whiskers){let x=zn(11565654);for(let v of[1,-1])for(let M=0;M<3;M++){let w=new B(new Re(.026,.0035,.002),x);w.position.set(v*.062,-.034-M*.012,h+.002),i.add(w)}}if(t.mask){let x=Mt(2305082),v=new B(new et(.086,.07,.085,14),x);v.position.set(0,-.048,.014),i.add(v)}if(t.scar){let x=new B(new Re(.005,.05,.002),zn(10772556));x.position.set(.004,-.02,h+.004),x.rotation.z=.3,i.add(x)}return i}function Mp(n,e="spiky"){let t=new Ee,i=Mt(n),s=Mt(wh(n,.78)),r=new B(new vt(.111,22,18),i);r.scale.set(.96,1.12,1.02),r.position.set(0,.014,-.014),t.add(r);let o=(h,u,d,f,g,_,m,p,y)=>{let x=new B(new gn(m,p,5),i);return x.position.set(h,u,d),x.rotation.set(f,g,_),t.add(x),x};o(0,.135,-.01,-.35,0,0,.062,.13,0),o(.055,.125,-.02,-.45,0,-.35,.05,.11,0),o(-.055,.125,-.02,-.45,0,.35,.05,.11,0),o(.03,.115,-.075,-.95,0,-.2,.055,.13,0),o(-.035,.115,-.075,-.95,0,.2,.055,.13,0),o(0,.07,-.108,-1.4,0,0,.05,.1,0);let a=new B(new vt(.098,18,12),i);a.scale.set(1,.42,.62),a.position.set(0,.082,.03),t.add(a);let l={a:rl(.024,.07,.017,.007),b:rl(.03,.1,.019,.011),c:rl(.036,.13,.022,.014),d:rl(.042,.16,.025,.017)},c=(h,u,d,f,g,_,m,p=i)=>{let y=new B(h,p);return y.position.set(u,d,f),y.rotation.set(g,_,m),t.add(y),y};if(e==="long"){let h=new B(new vt(.1,14,12),i);h.scale.set(.98,1.5,.72),h.position.set(0,-.12,-.045),t.add(h);for(let u=-2;u<=2;u++)c(l.d,u*.042,-.02,.062,1.72,0,u*.1);for(let u of[1,-1])c(l.c,u*.085,-.05,.02,.2,0,u*.12),c(l.c,u*.075,.06,-.03,-.5,0,u*.4)}else if(e==="bowl"){let h=new B(new vt(.108,18,14,0,Math.PI*2,0,Math.PI*.62),i);h.position.set(0,.006,0),h.scale.set(1.02,.96,1.02),t.add(h);for(let u=-3;u<=3;u++)c(l.a,u*.026,.02,.088,1.6,0,0)}else{let h=[[0,.098,.01,.55,0,0,l.d],[.05,.092,.008,.6,0,-.25,l.c],[-.05,.092,.008,.6,0,.25,l.c],[.088,.062,0,.95,0,-.5,l.c],[-.088,.062,0,.95,0,.5,l.c],[.03,.085,-.06,1.3,0,-.15,l.d],[-.035,.085,-.06,1.3,0,.15,l.d]];h.push([.075,.075,-.05,.9,0,-.35,l.d],[-.075,.075,-.05,.9,0,.35,l.d],[0,.055,-.095,1.15,0,0,l.d],[.045,.06,-.085,1.1,0,-.2,l.c],[-.045,.06,-.085,1.1,0,.2,l.c]),h.forEach(([u,d,f,g,_,m,p])=>c(p,u,d,f,g,_,m));for(let u=0;u<7;u++){let d=1.35+u*.62,f=Math.sin(d)*.086,g=Math.cos(d)*.086-.012;c(l.c,f,0-Math.abs(Math.cos(d))*.02,g,-.3-Math.abs(Math.cos(d))*.35,d,0,s)}c(l.a,.058,.086,.062,1.55,0,-.25),c(l.b,.026,.09,.072,1.62,0,-.1),c(l.a,-.008,.092,.076,1.68,0,.06),c(l.b,-.042,.088,.068,1.6,0,.2),c(l.a,-.072,.08,.05,1.5,0,.35),c(l.c,.088,.01,.03,.05,0,-.28,s),c(l.c,-.088,.01,.03,.05,0,.28,s)}return t}var Ep=Nn(()=>{be();Er()});function So(n,e){let t=new he(n);return t.multiplyScalar(e),t.getHex()}function Th(n={}){var c,h,u;let e=(c=n.brimR)!=null?c:.2,t=(h=n.coneR)!=null?h:.155,i=(u=n.coneH)!=null?u:.24,s=new Ee,r=new B(new et(e,e*1.05,.022,22),Mt(15921382));s.add(r);let o=new B(new gn(t,i,20),Mt(11942446));o.position.y=i/2+.01,s.add(o);let a=new B(new et(t*1.04,t*1.04,.05,20),Mt(15921382));a.position.y=.055,s.add(a);let l=new B(new rn(t*.45,t*.45),new Ye({map:En(96,96,d=>{d.clearRect(0,0,96,96),d.fillStyle="#b63a2e",d.font="bold 74px Cairo, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText("\u706B",48,52)}),transparent:!0}));return l.position.set(0,.055,-t*1.045),l.rotation.y=Math.PI,s.add(l),s.position.y=.145,s.rotation.z=.04,s}function Rp(n){var pe,Le,we,ke;let e=(pe=wp[n.skin])!=null?pe:wp.light,t=(Le=Tp[n.hair])!=null?Le:Tp.black,i=(we=Sp[n.outfit])!=null?we:Sp.green,s=(ke=bp[n.clan])!=null?ke:bp.none,r=n.hairStyle||"spiky",o=new Ee,a=new Ee;o.add(a);let l=Mt(e),c=Mt(So(e,.92)),h=Mt(t),u=Mt(So(t,.7)),d=Mt(i),f=Mt(So(i,.74)),g=Mt(So(i,1.16)),_=Mt(So(i,.52)),m=Mt(3092536),p=Mt(13819618),y=Mt(3100532),x=Mt(2112088),v=Mt(14472639),M=(Me,le=a)=>(le.add(Me),Me),w=Me=>{let le=new Ee,Oe=new B(new xr(.057,.2,3,9),_);Oe.position.y=-.15;let I=new B(new vt(.053,10,8),_);I.position.y=-.29;let ce=new B(new et(.052,.038,.27,10),_);ce.position.y=-.43;let J=new B(new et(.043,.043,.11,10),v);J.position.y=-.555;let te=new B(new Re(.098,.052,.2),m);te.position.set(0,-.648,.036);let K=new B(new Re(.104,.018,.21),Mt(1908260));K.position.set(0,-.672,.036),le.add(Oe,I,ce,J,te,K);for(let Ie=0;Ie<2;Ie++){let ve=new B(new Re(.1,.016,.03),Mt(3816261));ve.position.set(0,-.63,0+Ie*.05),le.add(ve)}return le.position.set(Me*.07,.7,0),a.add(le),le},R=w(1),U=w(-1),T=M(new B(new et(.108,.094,.13,12),f));T.position.y=.705;let S=M(new B(new et(.132,.104,.42,14),d));S.position.y=.96,M(new B(new Re(.062,.15,.012),f)).position.set(0,1.09,.116),M(new B(new Re(.008,.34,.008),f)).position.set(0,.95,.122);for(let Me of[1,-1]){let le=M(new B(new Re(.075,.14,.016),g));le.position.set(Me*.048,1.13,.098),le.rotation.set(.12,0,Me*.42)}M(new B(new Re(.15,.3,.016),g)).position.set(0,.99,.104);for(let Me of[1,-1]){let le=M(new B(new Re(.016,.4,.02),f));le.position.set(Me*.098,.96,.06),le.rotation.z=Me*.06}let L=M(new B(new et(.106,.106,.035,14),f));L.position.y=.75;let O=M(new B(new et(.112,.112,.05,14),Mt(4015699)));O.position.y=.782,M(new B(new Re(.046,.036,.014),p)).position.set(0,.782,.108);for(let[Me,le,Oe]of[[1,.86,.3],[-1,.86,-.3],[1,1,.16],[-1,1,-.16]]){let I=M(new B(new Re(.014,.075,.006),f));I.position.set(Me*(.03+Math.abs(le-1.05)*.2),le,.118),I.rotation.z=Oe}let N=M(new B(new Zt(.04,14),zn(s.crest)));N.position.set(0,1,-.122),N.rotation.y=Math.PI;let F=Me=>{let le=new Ee,Oe=new B(new vt(.05,10,8),d);Oe.scale.set(1,.8,1);let I=new B(new xr(.042,.34,3,8),d);I.position.y=-.19;let ce=new B(new et(.047,.047,.06,8),f);ce.position.y=-.375;let J=new B(new vt(.045,10,8),l);J.position.y=-.44,J.scale.set(.95,1.1,.85);let te=new B(new xr(.014,.028,2,6),l);return te.position.set(Me*-.03,-.425,.028),te.rotation.z=Me*.7,le.add(Oe,I,ce,J,te),le.position.set(Me*.138,1.13,0),le.rotation.set(.14,0,Me*.13),a.add(le),le},k=F(1),X=F(-1),ee=M(new B(new et(.038,.046,.07,10),c));ee.position.y=1.175;let re=new Ee;re.position.y=1.29,re.scale.setScalar(1.06),a.add(re),re.add(yp(e,t,{eyeColor:n.eyeColor,whiskers:n.whiskers,mask:n.mask,scar:n.scar}));let j=Mp(t,r);if(n.hairScale&&j.scale.setScalar(n.hairScale),n.hairTilt&&j.rotation.set(n.hairTilt[0]||0,n.hairTilt[1]||0,n.hairTilt[2]||0),re.add(j),n.highCollar){let Me=new B(new et(.082,.075,.13,16,1,!0),f);Me.position.set(0,.02,0),re.add(Me);let le=new B(new Ln(.082,.009,6,18),d);le.rotation.x=Math.PI/2,le.position.y=.082,re.add(le)}n.kageHat&&re.add(Th());let Q=null;if(n.headband){Q=new Ee;let Me=new B(new et(.108,.108,.042,20,1,!0),y);Me.position.y=.08,Q.add(Me);let le=new B(new Ln(.108,.008,6,22),x);le.rotation.x=Math.PI/2,le.position.y=.101,Q.add(le);let Oe=le.clone();Oe.position.y=.059,Q.add(Oe);let I=new B(new Re(.092,.05,.012),p);I.position.set(0,.08,.1),Q.add(I);let ce=En(96,96,te=>{te.clearRect(0,0,96,96),te.strokeStyle="#26463a",te.lineWidth=9,te.lineJoin="round",te.beginPath(),te.arc(48,60,24,Math.PI*.86,Math.PI*2.1),te.stroke(),te.beginPath(),te.moveTo(48,22),te.lineTo(48,62),te.stroke()}),J=new B(new rn(.048,.048),new Ye({map:ce,transparent:!0}));J.position.set(0,.08,.107),Q.add(J);for(let te of[1,-1]){let K=new B(new Re(.032,.095,.011),y);K.position.set(te*.085,.014,-.086),K.rotation.set(.28,te*.22,te*.34),Q.add(K)}n.bandTilt&&(Q.rotation.z=n.bandTilt,Q.position.y=.012,Q.rotation.x=-.06),re.add(Q)}return o.traverse(Me=>{Me.isMesh&&(Me.castShadow=!0,Me.receiveShadow=!1)}),_n(o,1.045,!1,.045),{root:o,parts:{body:a,headGroup:re,armL:k,armR:X,legL:R,legR:U,torso:S,hairGroup:j,band:Q},materials:{skin:l,hair:h,cloth:d,clothDark:f}}}var wp,Tp,Sp,bp,bo=Nn(()=>{be();Er();Ep();wp={light:16241326,tan:14723702,brown:12549967,deep:9394743},Tp={black:1776418,brown:4862752,gold:15777870,red:11549228,white:15329774,pink:15239076,navy:2896983,silver:12766160},Sp={green:3116878,navy:3360619,red:9185834,purple:5911941,orange:14251286,black:2829108},bp={uchiha:{color:14174266,crest:16738908},hyuga:{color:13621468,crest:10993865},nara:{color:3960402,crest:6137210},inuzuka:{color:11690794,crest:14715461},none:{color:7043696,crest:9151380}}});async function Pp(n="./assets/clips.json"){if(Rs)return Rs;try{let e=await fetch(n);if(!e.ok)throw new Error("clips "+e.status);Rs=(await e.json()).clips||{}}catch(e){console.warn("clips unavailable, keeping the procedural poser",e),Rs=null}return Rs}function lw(n,e,t){let i=n.length;if(!i)return;if(i===1||e<=n[0][0]){t.set(n[0][1],n[0][2],n[0][3],n[0][4]);return}let s=n[i-1];if(e>=s[0]){t.set(s[1],s[2],s[3],s[4]);return}let r=0;for(;r<i-2&&n[r+1][0]<e;)r++;let o=n[r],a=n[r+1],l=a[0]-o[0]||1,c=(e-o[0])/l;Ap.set(o[1],o[2],o[3],o[4]),Cp.set(a[1],a[2],a[3],a[4]),t.copy(Ap).slerp(Cp,c)}function Sh(n,e,t,i={}){if(!Rs)return!1;let s=Rs[e];if(!s||!n.rig)return!1;let r=n.rig.bones||{},o=s.dur||1,a=i.local!=null?i.local:t;s.loop?a=(a%o+o)%o:a=Math.max(0,Math.min(a,o));let l=0;for(let c in s.tracks){let h=r[c];h&&(lw(s.tracks[c],a,h.quaternion),l++)}return l>0}var Rs,Ap,Cp,bh=Nn(()=>{be();Rs=null;Ap=new xe,Cp=new xe});function Rh(n,e){if(e===np)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===wo||e===tl){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===wo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Lp=Nn(()=>{be()});function cw(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function dw(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Yn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),n.DefaultMaterial}function As(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function rs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fw(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function pw(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mw(n){let e,t=n.extensions&&n.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ph(t.attributes):e=n.indices+":"+Ph(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Ph(n.targets[i]);return e}function Ph(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function eu(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gw(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}function xw(n,e,t){let i=e.attributes,s=new yn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),a.normalized){let h=eu(wr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new E,l=new E;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=eu(wr[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new An;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Dp(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Qh[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return xt.workingColorSpace!==qt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),rs(n,e),xw(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?fw(n,e.targets,t):n})}var ol,ft,Lh,Ih,Uh,Nh,Dh,Hh,Oh,Bh,Fh,kh,zh,Vh,Gh,Wh,Xh,qh,Yh,Hp,Ro,Ip,jh,Zh,$h,Jh,al,hw,Kh,Vn,wr,Up,Np,Ah,Qh,ss,uw,Ch,_w,tu,Op=Nn(()=>{be();Lp();ol=class extends Li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Nh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=is.extractUrlBase(e);o=is.resolveURL(c,this.path)}else o=is.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new vo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Hp){try{o[ft.KHR_BINARY_GLTF]=new jh(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new tu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:o[u]=new Ih;break;case ft.KHR_DRACO_MESH_COMPRESSION:o[u]=new Zh(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:o[u]=new $h;break;case ft.KHR_MESH_QUANTIZATION:o[u]=new Jh;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lh=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new he(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],qt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Mn(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new on(h),c.distance=u;break;case"spot":c=new $a(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,rs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Ih=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Ye}extendParams(e,t,i){let s=[];e.color=new he(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,bt))}return Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Nh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(r)}},Dh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Hh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new he(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,bt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Oh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Bh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new he().setRGB(a[0],a[1],a[2],qt),Promise.all(r)}},Fh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},kh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new he().setRGB(a[0],a[1],a[2],qt),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,bt)),Promise.all(r)}},zh=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Vh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Fn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Gh=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Wh=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Xh=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},qh=class{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Yh=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Vn.TRIANGLES&&c.mode!==Vn.TRIANGLE_STRIP&&c.mode!==Vn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let _=new Be,m=new E,p=new xe,y=new E(1,1,1),x=new Ri(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),x.setMatrixAt(v,_.compose(m,p,y));for(let v in l)if(v==="_COLOR_0"){let M=l[v];x.instanceColor=new Ts(M.array,M.itemSize,M.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);pt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Hp="glTF",Ro=12,Ip={JSON:1313821514,BIN:5130562},jh=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ro),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Hp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ro,r=new DataView(e,Ro),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Ip.JSON){let c=new Uint8Array(e,Ro+o,a);this.content=i.decode(c)}else if(l===Ip.BIN){let c=Ro+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Zh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Qh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Qh[h]||h.toLowerCase();if(o[h]!==void 0){let d=i.accessors[e.attributes[h]],f=wr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(f)},a,c,qt,d)})})}},$h=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Jh=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},al=class extends es{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,g=e*c,_=g-c,m=-2*f+3*d,p=f-d,y=1-m,x=p-d+u;for(let v=0;v!==a;v++){let M=o[_+v+a],w=o[_+v+l]*h,R=o[g+v+a],U=o[g+v]*h;r[v]=y*M+x*w+m*R+p*U}return r}},hw=new xe,Kh=class extends al{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return hw.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Up={9728:Bt,9729:mn,9984:Ta,9985:fh,9986:Zr,9987:qi},Np={33071:Rn,33648:so,10497:Ms},Ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},uw={CUBICSPLINE:void 0,LINEAR:Es,STEP:fr},Ch={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};_w=new Be,tu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=!1,r=-1;typeof navigator!="undefined"&&(i=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap=="undefined"||i||s&&r<98?this.textureLoader=new ja(this.options.manager):this.textureLoader=new Ja(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return As(r,a,s),rs(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(is.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ah[s.type],a=wr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ne(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Ah[s.type],c=wr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,x=t.cache.get(y);x||(_=new c(a,p*f,s.count*f/h),x=new bi(_,f/h),t.cache.add(y,x)),m=new ii(x,l,d%f/h,g)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),m=new Ne(_,l,g);if(s.sparse!==void 0){let p=Ah.SCALAR,y=wr[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,M=new y(o[1],x,s.sparse.count*p),w=new c(o[2],v,s.sparse.count*l);a!==null&&(m=new Ne(m.array.slice(),m.itemSize,m.normalized));for(let R=0,U=M.length;R<U;R++){let T=M[R];if(m.setX(T,w[R*l]),l>=2&&m.setY(T,w[R*l+1]),l>=3&&m.setZ(T,w[R*l+2]),l>=4&&m.setW(T,w[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Up[d.magFilter]||mn,h.minFilter=Up[d.minFilter]||qi,h.wrapS=Np[d.wrapS]||Ms,h.wrapT=Np[d.wrapT]||Ms,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new nn(_);m.needsUpdate=!0,d(m)}),t.load(is.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),u.userData.mimeType=o.mimeType||gw(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Ai,sn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new hn,sn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Yn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let u=s[ft.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new he(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],qt),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,bt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Lt);let h=r.alphaMode||Ch.OPAQUE;if(h===Ch.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ch.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ye&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ye&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ye){let u=r.emissiveFactor;a.emissive=new he().setRGB(u[0],u[1],u[2],qt)}return r.emissiveTexture!==void 0&&o!==Ye&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,bt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),rs(u,r),t.associations.set(u,{materials:e}),r.extensions&&As(s,u,r),u})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Dp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=mw(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Dp(new je,c,t),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?dw(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=o[f],p,y=c[f];if(m.mode===Vn.TRIANGLES||m.mode===Vn.TRIANGLE_STRIP||m.mode===Vn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Zi(_,y):new B(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Vn.TRIANGLE_STRIP?p.geometry=Rh(p.geometry,tl):m.mode===Vn.TRIANGLE_FAN&&(p.geometry=Rh(p.geometry,wo));else if(m.mode===Vn.LINES)p=new Pn(_,y);else if(m.mode===Vn.LINE_STRIP)p=new $i(_,y);else if(m.mode===Vn.LINE_LOOP)p=new za(_,y);else if(m.mode===Vn.POINTS)p=new Ji(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&pw(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),rs(p,r),m.extensions&&As(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&As(s,u[0],r),u[0];let d=new Ee;r.extensions&&As(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Nt(ut.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new _r(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),rs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Be;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new si(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let y=0,x=d.length;y<x;y++){let v=d[y],M=f[y],w=g[y],R=_[y],U=m[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let T=i._createAnimationTracks(v,M,w,R,U);if(T)for(let S=0;S<T.length;S++)p.push(T[S])}return new Ya(r,void 0,p)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,_w)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ho:c.length>1?h=new Ee:c.length===1?h=c[0]:h=new pt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),rs(h,r),r.extensions&&As(i,h,r),r.matrix!==void 0){let u=new Be;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Ee;i.name&&(r.name=s.createUniqueName(i.name)),rs(r,i),i.extensions&&As(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof sn||d instanceof nn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ss[r.path]===ss.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ss[r.path]){case ss.weights:c=Ci;break;case ss.rotation:c=ri;break;case ss.position:case ss.scale:c=Pi;break;default:i.itemSize===1?c=Ci:c=Pi;break}let h=s.interpolation!==void 0?uw[s.interpolation]:Es,u=this._getArrayFromAccessor(i);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+ss[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=eu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof ri?Kh:al;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function Tm(n,e,t){var i,s;let r=n.parser.json,o=(i=r.nodes)==null?void 0:i[e];if(o==null)return console.warn(`extractPrimitivesInternal: Attempt to use nodes[${e}] of glTF but the node doesn't exist`),null;let a=o.mesh;if(a==null)return null;let l=(s=r.meshes)==null?void 0:s[a];if(l==null)return console.warn(`extractPrimitivesInternal: Attempt to use meshes[${a}] of glTF but the mesh doesn't exist`),null;let c=l.primitives.length,h=[];return t.traverse(u=>{h.length<c&&u.isMesh&&h.push(u)}),h}function Fp(n,e){return gt(this,null,function*(){let t=yield n.parser.getDependency("node",e);return Tm(n,e,t)})}function kp(n){return gt(this,null,function*(){let e=yield n.parser.getDependencies("node"),t=new Map;return e.forEach((i,s)=>{let r=Tm(n,s,i);r!=null&&t.set(s,r)}),t})}function Sm(n){return Math.max(Math.min(n,1),0)}function Um(n){return n.invert?n.invert():n.inverse(),n}function yu(n,e){return n.matrixWorld.decompose(Hw,e,Ow),e}function fl(n){return[Math.atan2(-n.z,n.x),Math.atan2(n.y,Math.sqrt(n.x*n.x+n.z*n.z))]}function nm(n){let e=Math.round(n/2/Math.PI);return n-2*Math.PI*e}function Yw(n,e){return typeof n!="string"||n===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(n)&&(e=e.replace(/(^https?:\/\/[^/]+).*/i,"$1")),/^(https?:)?\/\//i.test(n)||/^data:.*,.*$/i.test(n)||/^blob:.*$/i.test(n)?n:e+n)}function nT(n,e){parseInt("160",10)>=152?n.colorSpace=e:n.encoding=tT[e]}function ou(n){return parseInt("160",10)>=152?n.colorSpace:aT[n.encoding]}function Sr(n){return Math.pow(n,2.2)}function pm(n,e){return e.set(n.elements[12],n.elements[13],n.elements[14])}function ET(n,e){return n.decompose(yT,e,MT),e}function vl(n){return n.invert?n.invert():n.inverse(),n}function PT(n,e){let t=[n],i=n.parent;for(;i!==null;)t.unshift(i),i=i.parent;t.forEach(s=>{e(s)})}function iS(n,e,t){let i=e.elements;n.copy(e),t&&(n.elements[12]=i[0]*t.x+i[4]*t.y+i[8]*t.z+i[12],n.elements[13]=i[1]*t.x+i[5]*t.y+i[9]*t.z+i[13],n.elements[14]=i[2]*t.x+i[6]*t.y+i[10]*t.z+i[14])}function rS(n){return n.invert?n.invert():n.getInverse(sS.copy(n)),n}function cS(n,e){return n.matrixWorld.decompose(aS,e,lS),e}function uS(n,e){let t=[],i=n;for(;i!==null;)t.unshift(i),i=i.parent;t.forEach(s=>{e(s)})}function wu(n,e){n.children.forEach(t=>{e(t)||wu(t,e)})}function dS(n){var e;let t=new Map;for(let i of n){let s=i;do{let r=((e=t.get(s))!=null?e:0)+1;if(r===n.size)return s;t.set(s,r),s=s.parent}while(s!==null)}return null}function _S(n){let e=new Set;return n.traverse(t=>{if(!t.isMesh)return;let i=t;e.add(i)}),e}function Em(n,e,t){if(e.size===1){let o=e.values().next().value;if(o.weight===1)return n[o.index]}let i=new Float32Array(n[0].count*3),s=0;if(t)s=1;else for(let o of e)s+=o.weight;for(let o of e){let a=n[o.index],l=o.weight/s;for(let c=0;c<a.count;c++)i[c*3+0]+=a.getX(c)*l,i[c*3+1]+=a.getY(c)*l,i[c*3+2]+=a.getZ(c)*l}return new Ne(i,3)}function xS(n){var e;let t=_S(n.scene),i=new Map,s=(e=n.expressionManager)==null?void 0:e.expressionMap;if(s!=null)for(let[r,o]of Object.entries(s)){let a=new Set;for(let l of o.binds)if(l instanceof xl){if(l.weight!==0)for(let c of l.primitives){let h=i.get(c);h==null&&(h=new Map,i.set(c,h));let u=h.get(r);u==null&&(u=new Set,h.set(r,u)),u.add(l)}a.add(l)}for(let l of a)o.deleteBind(l)}for(let r of t){let o=i.get(r);if(o==null)continue;let a=r.geometry.morphAttributes;r.geometry.morphAttributes={};let l=r.geometry.clone();r.geometry=l;let c=l.morphTargetsRelative,h=a.position!=null,u=a.normal!=null,d={},f={},g=[];if(h||u){h&&(d.position=[]),u&&(d.normal=[]);let _=0;for(let[m,p]of o)h&&(d.position[_]=Em(a.position,p,c)),u&&(d.normal[_]=Em(a.normal,p,c)),s==null||s[m].addBind(new xl({index:_,weight:1,primitives:[r]})),f[m]=_,g.push(0),_++}l.morphAttributes=d,r.morphTargetDictionary=f,r.morphTargetInfluences=g}}function yl(n,e,t){if(n.getComponent)return n.getComponent(e,t);{let i=n.array[e*n.itemSize+t];return n.normalized&&(i=ut.denormalize(i,n.array)),i}}function Zm(n,e,t,i){n.setComponent?n.setComponent(e,t,i):(n.normalized&&(i=ut.normalize(i,n.array)),n.array[e*n.itemSize+t]=i)}function vS(n){var e;let t=yS(n),i=new Set;for(let u of t)i.has(u.geometry)&&(u.geometry=bS(u.geometry)),i.add(u.geometry);let s=new Map;for(let u of i){let d=u.getAttribute("skinIndex"),f=(e=s.get(d))!=null?e:new Map;s.set(d,f);let g=u.getAttribute("skinWeight"),_=MS(d,g);f.set(g,_)}let r=new Map;for(let u of t){let d=ES(u,s);r.set(u,d)}let o=[];for(let[u,d]of r){let f=!1;for(let g of o)if(wS(d,g.boneInverseMap)){f=!0,g.meshes.add(u);for(let[m,p]of d)g.boneInverseMap.set(m,p);break}f||o.push({boneInverseMap:d,meshes:new Set([u])})}let a=new Map,l=new _u,c=new _u,h=new _u;for(let u of o){let{boneInverseMap:d,meshes:f}=u,g=Array.from(d.keys()),_=Array.from(d.values()),m=new si(g,_),p=c.getOrCreate(m);for(let y of f){let x=y.geometry.getAttribute("skinIndex"),v=l.getOrCreate(x),M=y.skeleton.bones,w=M.map(T=>h.getOrCreate(T)).join(","),R=`${v};${p};${w}`,U=a.get(R);U==null&&(U=x.clone(),TS(U,M,g),a.set(R,U)),y.geometry.setAttribute("skinIndex",U)}for(let y of f)y.bind(m,new Be)}}function yS(n){let e=new Set;return n.traverse(t=>{if(!t.isSkinnedMesh)return;let i=t;e.add(i)}),e}function MS(n,e){let t=new Set;for(let i=0;i<n.count;i++)for(let s=0;s<n.itemSize;s++){let r=yl(n,i,s);yl(e,i,s)!==0&&t.add(r)}return t}function ES(n,e){let t=new Map,i=n.skeleton,s=n.geometry,r=s.getAttribute("skinIndex"),o=s.getAttribute("skinWeight"),a=e.get(r),l=a==null?void 0:a.get(o);if(!l)throw new Error("Unreachable. attributeUsedIndexSetMap does not know the skin index attribute or the skin weight attribute.");for(let c of l)t.set(i.bones[c],i.boneInverses[c]);return t}function wS(n,e){for(let[t,i]of n.entries()){let s=e.get(t);if(s!=null&&!SS(i,s))return!1}return!0}function TS(n,e,t){let i=new Map;for(let r of e)i.set(r,i.size);let s=new Map;for(let[r,o]of t.entries()){let a=i.get(o);s.set(a,r)}for(let r=0;r<n.count;r++)for(let o=0;o<n.itemSize;o++){let a=yl(n,r,o),l=s.get(a);Zm(n,r,o,l)}n.needsUpdate=!0}function SS(n,e,t){if(t=t||1e-4,n.elements.length!=e.elements.length)return!1;for(let i=0,s=n.elements.length;i<s;i++)if(Math.abs(n.elements[i]-e.elements[i])>t)return!1;return!0}function bS(n){var e,t,i,s;let r=new je;r.name=n.name,r.setIndex(n.index);for(let[o,a]of Object.entries(n.attributes))r.setAttribute(o,a);for(let[o,a]of Object.entries(n.morphAttributes)){let l=o;r.morphAttributes[l]=a.concat()}r.morphTargetsRelative=n.morphTargetsRelative,r.groups=[];for(let o of n.groups)r.addGroup(o.start,o.count,o.materialIndex);return r.boundingSphere=(t=(e=n.boundingSphere)==null?void 0:e.clone())!=null?t:null,r.boundingBox=(s=(i=n.boundingBox)==null?void 0:i.clone())!=null?s:null,r.drawRange.start=n.drawRange.start,r.drawRange.count=n.drawRange.count,r.userData=n.userData,r}function wm(n){if(Object.values(n).forEach(e=>{e!=null&&e.isTexture&&e.dispose()}),n.isShaderMaterial){let e=n.uniforms;e&&Object.values(e).forEach(t=>{let i=t.value;i!=null&&i.isTexture&&i.dispose()})}n.dispose()}function RS(n){let e=n.geometry;e&&e.dispose();let t=n.skeleton;t&&t.dispose();let i=n.material;i&&(Array.isArray(i)?i.forEach(s=>wm(s)):i&&wm(i))}function AS(n){n.traverse(RS)}function CS(n,e){var t,i;console.warn("VRMUtils.removeUnnecessaryJoints: removeUnnecessaryJoints is deprecated. Use combineSkeletons instead. combineSkeletons contributes more to the performance improvement. This function will be removed in the next major version.");let s=(t=e==null?void 0:e.experimentalSameBoneCounts)!=null?t:!1,r=[];n.traverse(l=>{l.type==="SkinnedMesh"&&r.push(l)});let o=new Map,a=0;for(let l of r){let h=l.geometry.getAttribute("skinIndex");if(o.has(h))continue;let u=new Map,d=new Map;for(let f=0;f<h.count;f++)for(let g=0;g<h.itemSize;g++){let _=yl(h,f,g),m=u.get(_);m==null&&(m=u.size,u.set(_,m),d.set(m,_)),Zm(h,f,g,m)}h.needsUpdate=!0,o.set(h,d),a=Math.max(a,u.size)}for(let l of r){let h=l.geometry.getAttribute("skinIndex"),u=o.get(h),d=[],f=[],g=s?a:u.size;for(let m=0;m<g;m++){let p=(i=u.get(m))!=null?i:0;d.push(l.skeleton.bones[p]),f.push(l.skeleton.boneInverses[p])}let _=new si(d,f);l.bind(_,new Be)}}function PS(n,e){let t=n.position.count,i=new Array(t),s=0,r=e.array;for(let o=0;o<r.length;o++){let a=r[o];i[a]||(i[a]=!0,s++)}return{isVertexUsed:i,vertexCount:t,verticesUsed:s}}function LS(n){let e=[],t=[],i=0;for(let s=0;s<n.length;s++)if(n[s]){let r=i++;e[s]=r,t[r]=s}return{originalIndexNewIndexMap:e,newIndexOriginalIndexMap:t}}function IS(n,e){var t,i,s,r;e.name=n.name,e.morphTargetsRelative=n.morphTargetsRelative,n.groups.forEach(o=>{e.addGroup(o.start,o.count,o.materialIndex)}),e.boundingBox=(i=(t=n.boundingBox)==null?void 0:t.clone())!=null?i:null,e.boundingSphere=(r=(s=n.boundingSphere)==null?void 0:s.clone())!=null?r:null,e.setDrawRange(n.drawRange.start,n.drawRange.count),e.userData=n.userData}function US(n,e,t){let i=e.array,s=new i.constructor(i.length);for(let r=0;r<i.length;r++){let o=i[r];s[r]=t[o]}n.setIndex(new Ne(s,e.itemSize,e.normalized))}function Ml(n,e,t){let i=n.constructor,s=new i(e.length*t),r=!0;for(let o=0;o<e.length;o++){let l=e[o]*t,c=o*t;for(let h=0;h<t;h++){let u=n[l+h];s[c+h]=u,r=r&&u===0}}return[s,r]}function NS(n){var e;let t=new Map,i=[];for(let[s,r]of Object.entries(n))if(r.isInterleavedBufferAttribute){let o=r,a=o.data,l=(e=t.get(a))!=null?e:[];t.set(a,l),l.push([s,o])}else{let o=r;i.push([s,o])}return[t,i]}function DS(n,e,t){let[i,s]=NS(e);for(let[r,o]of i){let a=r.array,{stride:l}=r,[c,h]=Ml(a,t,l),u=new bi(c,l);u.setUsage(r.usage);for(let[d,f]of o){let{itemSize:g,offset:_,normalized:m}=f,p=new ii(u,g,_,m);n.setAttribute(d,p)}}for(let[r,o]of s){let a=o.array,{itemSize:l,normalized:c}=o,[h,u]=Ml(a,t,l);n.setAttribute(r,new Ne(h,l,c))}}function HS(n){var e;let t=new Map,i=[];for(let[s,r]of Object.entries(n)){let o=s;for(let a=0;a<r.length;a++){let l=r[a];if(l.isInterleavedBufferAttribute){let c=l,h=c.data,u=(e=t.get(h))!=null?e:[];t.set(h,u),u.push([o,a,c])}else{let c=l;i.push([o,a,c])}}}return[t,i]}function OS(n,e,t){var i,s;let r=!0,[o,a]=HS(e),l={};for(let[c,h]of o){let u=c.array,{stride:d}=c,[f,g]=Ml(u,t,d);r=r&&g;let _=new bi(f,d);_.setUsage(c.usage);for(let[m,p,y]of h){let{itemSize:x,offset:v,normalized:M}=y,w=new ii(_,x,v,M);(i=l[m])!=null||(l[m]=[]),l[m][p]=w}}for(let[c,h,u]of a){let d=u,f=d.array,{itemSize:g,normalized:_}=d,[m,p]=Ml(f,t,g);r=r&&p,(s=l[c])!=null||(l[c]=[]),l[c][h]=new Ne(m,g,_)}n.morphAttributes=r?{}:l}function BS(n){let e=new Map;n.traverse(t=>{if(!t.isMesh)return;let i=t,s=i.geometry,r=s.index;if(r==null)return;let o=e.get(s);if(o!=null){i.geometry=o;return}let{isVertexUsed:a,vertexCount:l,verticesUsed:c}=PS(s.attributes,r);if(c===l)return;let{originalIndexNewIndexMap:h,newIndexOriginalIndexMap:u}=LS(a),d=new je;IS(s,d),e.set(s,d),US(d,r,h),DS(d,s.attributes,u),OS(d,s.morphAttributes,u),i.geometry=d}),Array.from(e.keys()).forEach(t=>{t.dispose()})}function FS(n){var e;((e=n.meta)==null?void 0:e.metaVersion)==="0"&&(n.scene.rotation.y=Math.PI)}var ll,gt,Bp,xu,zp,Ao,vw,yw,Rm,Vp,xl,Gp,Cm,Wp,Mw,Lm,Ew,Tu,Xp,ww,Tw,qp,Yp,Sw,jp,nu,bw,Cs,Ps,vu,iu,Rw,Aw,Zp,$p,Cw,Pw,Jp,Lw,Kp,Iw,cl,Qp,Co,em,tm,Uw,Nw,Dw,Hw,Ow,im,Bw,Fw,kw,zw,su,sm,Vw,ru,Hm,Gw,Ww,oi,Tr,Gn,pl,Mu,rm,Xw,hl,qw,jw,Zw,$w,Jw,Kw,om,Qw,eT,am,lm,Us,tT,iT,sT,rT,oT,cm,aT,lT,cT,Bm,hT,uT,Fm,dT,fT,pT,mT,hm,gT,_T,um,ai,dm,xT,vT,fm,os,au,yT,MT,Su,wT,TT,ST,bT,RT,AT,CT,LT,IT,UT,NT,DT,HT,OT,BT,FT,km,kT,ul,bu,lu,Ls,zm,cu,mm,Vm,zT,Gm,li,VT,GT,WT,XT,hu,qT,YT,jT,ZT,$T,JT,uu,Ru,KT,Wm,gl,xn,QT,eS,Xm,Zn,tS,gm,qm,Ze,nS,_m,xm,du,fu,sS,oS,aS,lS,pu,br,Po,dl,mu,vm,Lo,Is,hS,ym,Mm,gu,fS,pS,mS,Ym,gS,jm,_u,Ii,$m=Nn(()=>{be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();ll=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),gt=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),Bp=class extends pt{constructor(n){super(),this.weight=0,this.isBinary=!1,this.overrideBlink="none",this.overrideLookAt="none",this.overrideMouth="none",this._binds=[],this.name=`VRMExpression_${n}`,this.expressionName=n,this.type="VRMExpression",this.visible=!1}get binds(){return this._binds}get overrideBlinkAmount(){return this.overrideBlink==="block"?0<this.outputWeight?1:0:this.overrideBlink==="blend"?this.outputWeight:0}get overrideLookAtAmount(){return this.overrideLookAt==="block"?0<this.outputWeight?1:0:this.overrideLookAt==="blend"?this.outputWeight:0}get overrideMouthAmount(){return this.overrideMouth==="block"?0<this.outputWeight?1:0:this.overrideMouth==="blend"?this.outputWeight:0}get outputWeight(){return this.isBinary?this.weight>.5?1:0:this.weight}addBind(n){this._binds.push(n)}deleteBind(n){let e=this._binds.indexOf(n);e>=0&&this._binds.splice(e,1)}applyWeight(n){var e;let t=this.outputWeight;t*=(e=n==null?void 0:n.multiplier)!=null?e:1,this.isBinary&&t<1&&(t=0),this._binds.forEach(i=>i.applyWeight(t))}clearAppliedWeight(){this._binds.forEach(n=>n.clearAppliedWeight())}};xu={Aa:"aa",Ih:"ih",Ou:"ou",Ee:"ee",Oh:"oh",Blink:"blink",Happy:"happy",Angry:"angry",Sad:"sad",Relaxed:"relaxed",LookUp:"lookUp",Surprised:"surprised",LookDown:"lookDown",LookLeft:"lookLeft",LookRight:"lookRight",BlinkLeft:"blinkLeft",BlinkRight:"blinkRight",Neutral:"neutral"};zp=class bm{constructor(){this.blinkExpressionNames=["blink","blinkLeft","blinkRight"],this.lookAtExpressionNames=["lookLeft","lookRight","lookUp","lookDown"],this.mouthExpressionNames=["aa","ee","ih","oh","ou"],this._expressions=[],this._expressionMap={}}get expressions(){return this._expressions.concat()}get expressionMap(){return Object.assign({},this._expressionMap)}get presetExpressionMap(){let e={},t=new Set(Object.values(xu));return Object.entries(this._expressionMap).forEach(([i,s])=>{t.has(i)&&(e[i]=s)}),e}get customExpressionMap(){let e={},t=new Set(Object.values(xu));return Object.entries(this._expressionMap).forEach(([i,s])=>{t.has(i)||(e[i]=s)}),e}copy(e){return this._expressions.concat().forEach(i=>{this.unregisterExpression(i)}),e._expressions.forEach(i=>{this.registerExpression(i)}),this.blinkExpressionNames=e.blinkExpressionNames.concat(),this.lookAtExpressionNames=e.lookAtExpressionNames.concat(),this.mouthExpressionNames=e.mouthExpressionNames.concat(),this}clone(){return new bm().copy(this)}getExpression(e){var t;return(t=this._expressionMap[e])!=null?t:null}registerExpression(e){this._expressions.push(e),this._expressionMap[e.expressionName]=e}unregisterExpression(e){let t=this._expressions.indexOf(e);t===-1&&console.warn("VRMExpressionManager: The specified expressions is not registered"),this._expressions.splice(t,1),delete this._expressionMap[e.expressionName]}getValue(e){var t;let i=this.getExpression(e);return(t=i==null?void 0:i.weight)!=null?t:null}setValue(e,t){let i=this.getExpression(e);i&&(i.weight=Sm(t))}resetValues(){this._expressions.forEach(e=>{e.weight=0})}getExpressionTrackName(e){let t=this.getExpression(e);return t?`${t.name}.weight`:null}update(){let e=this._calculateWeightMultipliers();this._expressions.forEach(t=>{t.clearAppliedWeight()}),this._expressions.forEach(t=>{let i=1,s=t.expressionName;this.blinkExpressionNames.indexOf(s)!==-1&&(i*=e.blink),this.lookAtExpressionNames.indexOf(s)!==-1&&(i*=e.lookAt),this.mouthExpressionNames.indexOf(s)!==-1&&(i*=e.mouth),t.applyWeight({multiplier:i})})}_calculateWeightMultipliers(){let e=1,t=1,i=1;return this._expressions.forEach(s=>{e-=s.overrideBlinkAmount,t-=s.overrideLookAtAmount,i-=s.overrideMouthAmount}),e=Math.max(0,e),t=Math.max(0,t),i=Math.max(0,i),{blink:e,lookAt:t,mouth:i}}},Ao={Color:"color",EmissionColor:"emissionColor",ShadeColor:"shadeColor",MatcapColor:"matcapColor",RimColor:"rimColor",OutlineColor:"outlineColor"},vw={_Color:Ao.Color,_EmissionColor:Ao.EmissionColor,_ShadeColor:Ao.ShadeColor,_RimColor:Ao.RimColor,_OutlineColor:Ao.OutlineColor},yw=new he,Rm=class Am{constructor({material:e,type:t,targetValue:i,targetAlpha:s}){this.material=e,this.type=t,this.targetValue=i,this.targetAlpha=s!=null?s:1;let r=this._initColorBindState(),o=this._initAlphaBindState();this._state={color:r,alpha:o}}applyWeight(e){let{color:t,alpha:i}=this._state;if(t!=null){let{propertyName:s,deltaValue:r}=t,o=this.material[s];o!=null&&o.add(yw.copy(r).multiplyScalar(e))}if(i!=null){let{propertyName:s,deltaValue:r}=i;this.material[s]!=null&&(this.material[s]+=r*e)}}clearAppliedWeight(){let{color:e,alpha:t}=this._state;if(e!=null){let{propertyName:i,initialValue:s}=e,r=this.material[i];r!=null&&r.copy(s)}if(t!=null){let{propertyName:i,initialValue:s}=t;this.material[i]!=null&&(this.material[i]=s)}}_initColorBindState(){var e,t,i;let{material:s,type:r,targetValue:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a==null?void 0:a[r])==null?void 0:e[0])!=null?t:null;if(l==null)return console.warn(`Tried to add a material color bind to the material ${(i=s.name)!=null?i:"(no name)"}, the type ${r} but the material or the type is not supported.`),null;let h=s[l].clone(),u=new he(o.r-h.r,o.g-h.g,o.b-h.b);return{propertyName:l,initialValue:h,deltaValue:u}}_initAlphaBindState(){var e,t,i;let{material:s,type:r,targetAlpha:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a==null?void 0:a[r])==null?void 0:e[1])!=null?t:null;if(l==null&&o!==1)return console.warn(`Tried to add a material alpha bind to the material ${(i=s.name)!=null?i:"(no name)"}, the type ${r} but the material or the type does not support alpha.`),null;if(l==null)return null;let c=s[l],h=o-c;return{propertyName:l,initialValue:c,deltaValue:h}}_getPropertyNameMap(){var e,t;return(t=(e=Object.entries(Am._propertyNameMapMap).find(([i])=>this.material[i]===!0))==null?void 0:e[1])!=null?t:null}};Rm._propertyNameMapMap={isMeshStandardMaterial:{color:["color","opacity"],emissionColor:["emissive",null]},isMeshBasicMaterial:{color:["color","opacity"]},isMToonMaterial:{color:["color","opacity"],emissionColor:["emissive",null],outlineColor:["outlineColorFactor",null],matcapColor:["matcapFactor",null],rimColor:["parametricRimColorFactor",null],shadeColor:["shadeColorFactor",null]}};Vp=Rm,xl=class{constructor({primitives:n,index:e,weight:t}){this.primitives=n,this.index=e,this.weight=t}applyWeight(n){this.primitives.forEach(e=>{var t;((t=e.morphTargetInfluences)==null?void 0:t[this.index])!=null&&(e.morphTargetInfluences[this.index]+=this.weight*n)})}clearAppliedWeight(){this.primitives.forEach(n=>{var e;((e=n.morphTargetInfluences)==null?void 0:e[this.index])!=null&&(n.morphTargetInfluences[this.index]=0)})}},Gp=new ie,Cm=class Pm{constructor({material:e,scale:t,offset:i}){var s,r;this.material=e,this.scale=t,this.offset=i;let o=(s=Object.entries(Pm._propertyNamesMap).find(([a])=>e[a]===!0))==null?void 0:s[1];o==null?(console.warn(`Tried to add a texture transform bind to the material ${(r=e.name)!=null?r:"(no name)"} but the material is not supported.`),this._properties=[]):(this._properties=[],o.forEach(a=>{var l;let c=(l=e[a])==null?void 0:l.clone();if(!c)return null;e[a]=c;let h=c.offset.clone(),u=c.repeat.clone(),d=i.clone().sub(h),f=t.clone().sub(u);this._properties.push({name:a,initialOffset:h,deltaOffset:d,initialScale:u,deltaScale:f})}))}applyWeight(e){this._properties.forEach(t=>{let i=this.material[t.name];i!==void 0&&(i.offset.add(Gp.copy(t.deltaOffset).multiplyScalar(e)),i.repeat.add(Gp.copy(t.deltaScale).multiplyScalar(e)))})}clearAppliedWeight(){this._properties.forEach(e=>{let t=this.material[e.name];t!==void 0&&(t.offset.copy(e.initialOffset),t.repeat.copy(e.initialScale))})}};Cm._propertyNamesMap={isMeshStandardMaterial:["map","emissiveMap","bumpMap","normalMap","displacementMap","roughnessMap","metalnessMap","alphaMap"],isMeshBasicMaterial:["map","specularMap","alphaMap"],isMToonMaterial:["map","normalMap","emissiveMap","shadeMultiplyTexture","rimMultiplyTexture","outlineWidthMultiplyTexture","uvAnimationMaskTexture"]};Wp=Cm,Mw=new Set(["1.0","1.0-beta"]),Lm=class Im{get name(){return"VRMExpressionLoaderPlugin"}constructor(e){this.parser=e}afterRoot(e){return gt(this,null,function*(){e.userData.vrmExpressionManager=yield this._import(e)})}_import(e){return gt(this,null,function*(){let t=yield this._v1Import(e);if(t)return t;let i=yield this._v0Import(e);return i||null})}_v1Import(e){return gt(this,null,function*(){var t,i;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(i=s.extensions)==null?void 0:i.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!Mw.has(a))return console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.expressions;if(!l)return null;let c=new Set(Object.values(xu)),h=new Map;l.preset!=null&&Object.entries(l.preset).forEach(([d,f])=>{if(f!=null){if(!c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${d}" detected. Ignoring the expression`);return}h.set(d,f)}}),l.custom!=null&&Object.entries(l.custom).forEach(([d,f])=>{if(c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${d}". Ignoring the expression`);return}h.set(d,f)});let u=new zp;return yield Promise.all(Array.from(h.entries()).map(d=>gt(this,[d],function*([f,g]){var _,m,p,y,x,v,M;let w=new Bp(f);if(e.scene.add(w),w.isBinary=(_=g.isBinary)!=null?_:!1,w.overrideBlink=(m=g.overrideBlink)!=null?m:"none",w.overrideLookAt=(p=g.overrideLookAt)!=null?p:"none",w.overrideMouth=(y=g.overrideMouth)!=null?y:"none",(x=g.morphTargetBinds)==null||x.forEach(R=>gt(this,null,function*(){var U;if(R.node===void 0||R.index===void 0)return;let T=yield Fp(e,R.node),S=R.index;if(!T.every(P=>Array.isArray(P.morphTargetInfluences)&&S<P.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${g.name} attempts to index morph #${S} but not found.`);return}w.addBind(new xl({primitives:T,index:S,weight:(U=R.weight)!=null?U:1}))})),g.materialColorBinds||g.textureTransformBinds){let R=[];e.scene.traverse(U=>{let T=U.material;T&&(Array.isArray(T)?R.push(...T):R.push(T))}),(v=g.materialColorBinds)==null||v.forEach(U=>gt(this,null,function*(){R.filter(S=>{var P;let H=(P=this.parser.associations.get(S))==null?void 0:P.materials;return U.material===H}).forEach(S=>{w.addBind(new Vp({material:S,type:U.type,targetValue:new he().fromArray(U.targetValue),targetAlpha:U.targetValue[3]}))})})),(M=g.textureTransformBinds)==null||M.forEach(U=>gt(this,null,function*(){R.filter(S=>{var P;let H=(P=this.parser.associations.get(S))==null?void 0:P.materials;return U.material===H}).forEach(S=>{var P,H;w.addBind(new Wp({material:S,offset:new ie().fromArray((P=U.offset)!=null?P:[0,0]),scale:new ie().fromArray((H=U.scale)!=null?H:[1,1])}))})}))}u.registerExpression(w)}))),u})}_v0Import(e){return gt(this,null,function*(){var t;let i=this.parser.json,s=(t=i.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.blendShapeMaster;if(!r)return null;let o=new zp,a=r.blendShapeGroups;if(!a)return o;let l=new Set;return yield Promise.all(a.map(c=>gt(this,null,function*(){var h;let u=c.presetName,d=u!=null&&Im.v0v1PresetNameMap[u]||null,f=d!=null?d:c.name;if(f==null){console.warn("VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression");return}if(l.has(f)){console.warn(`VRMExpressionLoaderPlugin: An expression preset ${u} has duplicated entries. Ignoring the expression`);return}l.add(f);let g=new Bp(f);e.scene.add(g),g.isBinary=(h=c.isBinary)!=null?h:!1,c.binds&&c.binds.forEach(m=>gt(this,null,function*(){var p;if(m.mesh===void 0||m.index===void 0)return;let y=[];if((p=i.nodes)==null||p.forEach((v,M)=>{v.mesh===m.mesh&&y.push(M)}),y.length===0){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to bind a morph target to the mesh #${m.mesh} but the mesh is not found or not used in the scene. Ignoring the bind.`);return}let x=m.index;yield Promise.all(y.map(v=>gt(this,null,function*(){var M;let w=yield Fp(e,v);if(!w.every(R=>Array.isArray(R.morphTargetInfluences)&&x<R.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to index ${x}th morph but not found.`);return}g.addBind(new xl({primitives:w,index:x,weight:.01*((M=m.weight)!=null?M:100)}))})))}));let _=c.materialValues;_&&_.length!==0&&_.forEach(m=>{if(m.materialName===void 0||m.propertyName===void 0||m.targetValue===void 0)return;let p=[];e.scene.traverse(x=>{if(x.material){let v=x.material;Array.isArray(v)?p.push(...v.filter(M=>(M.name===m.materialName||M.name===m.materialName+" (Outline)")&&p.indexOf(M)===-1)):v.name===m.materialName&&p.indexOf(v)===-1&&p.push(v)}});let y=m.propertyName;p.forEach(x=>{if(y==="_MainTex_ST"){let M=new ie(m.targetValue[0],m.targetValue[1]),w=new ie(m.targetValue[2],m.targetValue[3]);w.y=1-w.y-M.y,g.addBind(new Wp({material:x,scale:M,offset:w}));return}let v=vw[y];if(v){g.addBind(new Vp({material:x,type:v,targetValue:new he().fromArray(m.targetValue),targetAlpha:m.targetValue[3]}));return}console.warn(y+" is not supported")})}),o.registerExpression(g)}))),o})}};Lm.v0v1PresetNameMap={a:"aa",e:"ee",i:"ih",o:"oh",u:"ou",blink:"blink",joy:"happy",angry:"angry",sorrow:"sad",fun:"relaxed",lookup:"lookUp",lookdown:"lookDown",lookleft:"lookLeft",lookright:"lookRight",blink_l:"blinkLeft",blink_r:"blinkRight",neutral:"neutral"};Ew=Lm,Tu=class Rr{constructor(e,t){this._firstPersonOnlyLayer=Rr.DEFAULT_FIRSTPERSON_ONLY_LAYER,this._thirdPersonOnlyLayer=Rr.DEFAULT_THIRDPERSON_ONLY_LAYER,this._initializedLayers=!1,this.humanoid=e,this.meshAnnotations=t}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMFirstPerson: humanoid must be same in order to copy");return this.meshAnnotations=e.meshAnnotations.map(t=>({meshes:t.meshes.concat(),type:t.type})),this}clone(){return new Rr(this.humanoid,this.meshAnnotations).copy(this)}get firstPersonOnlyLayer(){return this._firstPersonOnlyLayer}get thirdPersonOnlyLayer(){return this._thirdPersonOnlyLayer}setup({firstPersonOnlyLayer:e=Rr.DEFAULT_FIRSTPERSON_ONLY_LAYER,thirdPersonOnlyLayer:t=Rr.DEFAULT_THIRDPERSON_ONLY_LAYER}={}){this._initializedLayers||(this._firstPersonOnlyLayer=e,this._thirdPersonOnlyLayer=t,this.meshAnnotations.forEach(i=>{i.meshes.forEach(s=>{i.type==="firstPersonOnly"?(s.layers.set(this._firstPersonOnlyLayer),s.traverse(r=>r.layers.set(this._firstPersonOnlyLayer))):i.type==="thirdPersonOnly"?(s.layers.set(this._thirdPersonOnlyLayer),s.traverse(r=>r.layers.set(this._thirdPersonOnlyLayer))):i.type==="auto"&&this._createHeadlessModel(s)})}),this._initializedLayers=!0)}_excludeTriangles(e,t,i,s){let r=0;if(t!=null&&t.length>0)for(let o=0;o<e.length;o+=3){let a=e[o],l=e[o+1],c=e[o+2],h=t[a],u=i[a];if(h[0]>0&&s.includes(u[0])||h[1]>0&&s.includes(u[1])||h[2]>0&&s.includes(u[2])||h[3]>0&&s.includes(u[3]))continue;let d=t[l],f=i[l];if(d[0]>0&&s.includes(f[0])||d[1]>0&&s.includes(f[1])||d[2]>0&&s.includes(f[2])||d[3]>0&&s.includes(f[3]))continue;let g=t[c],_=i[c];g[0]>0&&s.includes(_[0])||g[1]>0&&s.includes(_[1])||g[2]>0&&s.includes(_[2])||g[3]>0&&s.includes(_[3])||(e[r++]=a,e[r++]=l,e[r++]=c)}return r}_createErasedMesh(e,t){let i=new Zi(e.geometry.clone(),e.material);i.name=`${e.name}(erase)`,i.frustumCulled=e.frustumCulled,i.layers.set(this._firstPersonOnlyLayer);let s=i.geometry,r=s.getAttribute("skinIndex"),o=r instanceof Eo?[]:r.array,a=[];for(let _=0;_<o.length;_+=4)a.push([o[_],o[_+1],o[_+2],o[_+3]]);let l=s.getAttribute("skinWeight"),c=l instanceof Eo?[]:l.array,h=[];for(let _=0;_<c.length;_+=4)h.push([c[_],c[_+1],c[_+2],c[_+3]]);let u=s.getIndex();if(!u)throw new Error("The geometry doesn't have an index buffer");let d=Array.from(u.array),f=this._excludeTriangles(d,h,a,t),g=[];for(let _=0;_<f;_++)g[_]=d[_];return s.setIndex(g),e.onBeforeRender&&(i.onBeforeRender=e.onBeforeRender),i.bind(new si(e.skeleton.bones,e.skeleton.boneInverses),new Be),i}_createHeadlessModelForSkinnedMesh(e,t){let i=[];if(t.skeleton.bones.forEach((r,o)=>{this._isEraseTarget(r)&&i.push(o)}),!i.length){t.layers.enable(this._thirdPersonOnlyLayer),t.layers.enable(this._firstPersonOnlyLayer);return}t.layers.set(this._thirdPersonOnlyLayer);let s=this._createErasedMesh(t,i);e.add(s)}_createHeadlessModel(e){if(e.type==="Group")if(e.layers.set(this._thirdPersonOnlyLayer),this._isEraseTarget(e))e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer));else{let t=new Ee;t.name=`_headless_${e.name}`,t.layers.set(this._firstPersonOnlyLayer),e.parent.add(t),e.children.filter(i=>i.type==="SkinnedMesh").forEach(i=>{let s=i;this._createHeadlessModelForSkinnedMesh(t,s)})}else if(e.type==="SkinnedMesh"){let t=e;this._createHeadlessModelForSkinnedMesh(e.parent,t)}else this._isEraseTarget(e)&&(e.layers.set(this._thirdPersonOnlyLayer),e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer)))}_isEraseTarget(e){return e===this.humanoid.getRawBoneNode("head")?!0:e.parent?this._isEraseTarget(e.parent):!1}};Tu.DEFAULT_FIRSTPERSON_ONLY_LAYER=9;Tu.DEFAULT_THIRDPERSON_ONLY_LAYER=10;Xp=Tu,ww=new Set(["1.0","1.0-beta"]),Tw=class{get name(){return"VRMFirstPersonLoaderPlugin"}constructor(n){this.parser=n}afterRoot(n){return gt(this,null,function*(){let e=n.userData.vrmHumanoid;if(e!==null){if(e===void 0)throw new Error("VRMFirstPersonLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");n.userData.vrmFirstPerson=yield this._import(n,e)}})}_import(n,e){return gt(this,null,function*(){if(e==null)return null;let t=yield this._v1Import(n,e);if(t)return t;let i=yield this._v0Import(n,e);return i||null})}_v1Import(n,e){return gt(this,null,function*(){var t,i;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(i=s.extensions)==null?void 0:i.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!ww.has(a))return console.warn(`VRMFirstPersonLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.firstPerson,c=[],h=yield kp(n);return Array.from(h.entries()).forEach(([u,d])=>{var f,g;let _=(f=l==null?void 0:l.meshAnnotations)==null?void 0:f.find(m=>m.node===u);c.push({meshes:d,type:(g=_==null?void 0:_.type)!=null?g:"auto"})}),new Xp(e,c)})}_v0Import(n,e){return gt(this,null,function*(){var t;let i=this.parser.json,s=(t=i.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.firstPerson;if(!r)return null;let o=[],a=yield kp(n);return Array.from(a.entries()).forEach(([l,c])=>{let h=i.nodes[l],u=r.meshAnnotations?r.meshAnnotations.find(d=>d.mesh===h.mesh):void 0;o.push({meshes:c,type:this._convertV0FlagToV1Type(u==null?void 0:u.firstPersonFlag)})}),new Xp(e,o)})}_convertV0FlagToV1Type(n){return n==="FirstPersonOnly"?"firstPersonOnly":n==="ThirdPersonOnly"?"thirdPersonOnly":n==="Both"?"both":"auto"}},qp=new E,Yp=new E,Sw=new xe,jp=class extends Ee{constructor(n){super(),this.vrmHumanoid=n,this._boneAxesMap=new Map,Object.values(n.humanBones).forEach(e=>{let t=new Qa(1);t.matrixAutoUpdate=!1,t.material.depthTest=!1,t.material.depthWrite=!1,this.add(t),this._boneAxesMap.set(e,t)})}dispose(){Array.from(this._boneAxesMap.values()).forEach(n=>{n.geometry.dispose(),n.material.dispose()})}updateMatrixWorld(n){Array.from(this._boneAxesMap.entries()).forEach(([e,t])=>{e.node.updateWorldMatrix(!0,!1),e.node.matrixWorld.decompose(qp,Sw,Yp);let i=qp.set(.1,.1,.1).divide(Yp);t.matrix.copy(e.node.matrixWorld).scale(i)}),super.updateMatrixWorld(n)}},nu=["hips","spine","chest","upperChest","neck","head","leftEye","rightEye","jaw","leftUpperLeg","leftLowerLeg","leftFoot","leftToes","rightUpperLeg","rightLowerLeg","rightFoot","rightToes","leftShoulder","leftUpperArm","leftLowerArm","leftHand","rightShoulder","rightUpperArm","rightLowerArm","rightHand","leftThumbMetacarpal","leftThumbProximal","leftThumbDistal","leftIndexProximal","leftIndexIntermediate","leftIndexDistal","leftMiddleProximal","leftMiddleIntermediate","leftMiddleDistal","leftRingProximal","leftRingIntermediate","leftRingDistal","leftLittleProximal","leftLittleIntermediate","leftLittleDistal","rightThumbMetacarpal","rightThumbProximal","rightThumbDistal","rightIndexProximal","rightIndexIntermediate","rightIndexDistal","rightMiddleProximal","rightMiddleIntermediate","rightMiddleDistal","rightRingProximal","rightRingIntermediate","rightRingDistal","rightLittleProximal","rightLittleIntermediate","rightLittleDistal"],bw={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck",leftEye:"head",rightEye:"head",jaw:"head",leftUpperLeg:"hips",leftLowerLeg:"leftUpperLeg",leftFoot:"leftLowerLeg",leftToes:"leftFoot",rightUpperLeg:"hips",rightLowerLeg:"rightUpperLeg",rightFoot:"rightLowerLeg",rightToes:"rightFoot",leftShoulder:"upperChest",leftUpperArm:"leftShoulder",leftLowerArm:"leftUpperArm",leftHand:"leftLowerArm",rightShoulder:"upperChest",rightUpperArm:"rightShoulder",rightLowerArm:"rightUpperArm",rightHand:"rightLowerArm",leftThumbMetacarpal:"leftHand",leftThumbProximal:"leftThumbMetacarpal",leftThumbDistal:"leftThumbProximal",leftIndexProximal:"leftHand",leftIndexIntermediate:"leftIndexProximal",leftIndexDistal:"leftIndexIntermediate",leftMiddleProximal:"leftHand",leftMiddleIntermediate:"leftMiddleProximal",leftMiddleDistal:"leftMiddleIntermediate",leftRingProximal:"leftHand",leftRingIntermediate:"leftRingProximal",leftRingDistal:"leftRingIntermediate",leftLittleProximal:"leftHand",leftLittleIntermediate:"leftLittleProximal",leftLittleDistal:"leftLittleIntermediate",rightThumbMetacarpal:"rightHand",rightThumbProximal:"rightThumbMetacarpal",rightThumbDistal:"rightThumbProximal",rightIndexProximal:"rightHand",rightIndexIntermediate:"rightIndexProximal",rightIndexDistal:"rightIndexIntermediate",rightMiddleProximal:"rightHand",rightMiddleIntermediate:"rightMiddleProximal",rightMiddleDistal:"rightMiddleIntermediate",rightRingProximal:"rightHand",rightRingIntermediate:"rightRingProximal",rightRingDistal:"rightRingIntermediate",rightLittleProximal:"rightHand",rightLittleIntermediate:"rightLittleProximal",rightLittleDistal:"rightLittleIntermediate"};Cs=new E,Ps=new xe,vu=class{constructor(n){this.humanBones=n,this.restPose=this.getAbsolutePose()}getAbsolutePose(){let n={};return Object.keys(this.humanBones).forEach(e=>{let t=e,i=this.getBoneNode(t);i&&(Cs.copy(i.position),Ps.copy(i.quaternion),n[t]={position:Cs.toArray(),rotation:Ps.toArray()})}),n}getPose(){let n={};return Object.keys(this.humanBones).forEach(e=>{let t=e,i=this.getBoneNode(t);if(!i)return;Cs.set(0,0,0),Ps.identity();let s=this.restPose[t];s!=null&&s.position&&Cs.fromArray(s.position).negate(),s!=null&&s.rotation&&Um(Ps.fromArray(s.rotation)),Cs.add(i.position),Ps.premultiply(i.quaternion),n[t]={position:Cs.toArray(),rotation:Ps.toArray()}}),n}setPose(n){Object.entries(n).forEach(([e,t])=>{let i=e,s=this.getBoneNode(i);if(!s)return;let r=this.restPose[i];r&&(t!=null&&t.position&&(s.position.fromArray(t.position),r.position&&s.position.add(Cs.fromArray(r.position))),t!=null&&t.rotation&&(s.quaternion.fromArray(t.rotation),r.rotation&&s.quaternion.multiply(Ps.fromArray(r.rotation))))})}resetPose(){Object.entries(this.restPose).forEach(([n,e])=>{let t=this.getBoneNode(n);t&&(e!=null&&e.position&&t.position.fromArray(e.position),e!=null&&e.rotation&&t.quaternion.fromArray(e.rotation))})}getBone(n){var e;return(e=this.humanBones[n])!=null?e:void 0}getBoneNode(n){var e,t;return(t=(e=this.humanBones[n])==null?void 0:e.node)!=null?t:null}},iu=new E,Rw=new xe,Aw=new E,Zp=class Nm extends vu{static _setupTransforms(e){let t=new pt;t.name="VRMHumanoidRig";let i={},s={},r={},o={};nu.forEach(l=>{var c;let h=e.getBoneNode(l);if(h){let u=new E,d=new xe;h.updateWorldMatrix(!0,!1),h.matrixWorld.decompose(u,d,iu),i[l]=u,s[l]=d,r[l]=h.quaternion.clone();let f=new xe;(c=h.parent)==null||c.matrixWorld.decompose(iu,f,iu),o[l]=f}});let a={};return nu.forEach(l=>{var c;let h=e.getBoneNode(l);if(h){let u=i[l],d=l,f;for(;f==null&&(d=bw[d],d!=null);)f=i[d];let g=new pt;g.name="Normalized_"+h.name,(d?(c=a[d])==null?void 0:c.node:t).add(g),g.position.copy(u),f&&g.position.sub(f),a[l]={node:g}}}),{rigBones:a,root:t,parentWorldRotations:o,boneRotations:r}}constructor(e){let{rigBones:t,root:i,parentWorldRotations:s,boneRotations:r}=Nm._setupTransforms(e);super(t),this.original=e,this.root=i,this._parentWorldRotations=s,this._boneRotations=r}update(){nu.forEach(e=>{let t=this.original.getBoneNode(e);if(t!=null){let i=this.getBoneNode(e),s=this._parentWorldRotations[e],r=Rw.copy(s).invert(),o=this._boneRotations[e];if(t.quaternion.copy(i.quaternion).multiply(s).premultiply(r).multiply(o),e==="hips"){let a=i.getWorldPosition(Aw);t.parent.updateWorldMatrix(!0,!1);let l=t.parent.matrixWorld,c=a.applyMatrix4(l.invert());t.position.copy(c)}}})}},$p=class Dm{get restPose(){return console.warn("VRMHumanoid: restPose is deprecated. Use either rawRestPose or normalizedRestPose instead."),this.rawRestPose}get rawRestPose(){return this._rawHumanBones.restPose}get normalizedRestPose(){return this._normalizedHumanBones.restPose}get humanBones(){return this._rawHumanBones.humanBones}get rawHumanBones(){return this._rawHumanBones.humanBones}get normalizedHumanBones(){return this._normalizedHumanBones.humanBones}get normalizedHumanBonesRoot(){return this._normalizedHumanBones.root}constructor(e,t){var i;this.autoUpdateHumanBones=(i=t==null?void 0:t.autoUpdateHumanBones)!=null?i:!0,this._rawHumanBones=new vu(e),this._normalizedHumanBones=new Zp(this._rawHumanBones)}copy(e){return this.autoUpdateHumanBones=e.autoUpdateHumanBones,this._rawHumanBones=new vu(e.humanBones),this._normalizedHumanBones=new Zp(this._rawHumanBones),this}clone(){return new Dm(this.humanBones,{autoUpdateHumanBones:this.autoUpdateHumanBones}).copy(this)}getAbsolutePose(){return console.warn("VRMHumanoid: getAbsolutePose() is deprecated. Use either getRawAbsolutePose() or getNormalizedAbsolutePose() instead."),this.getRawAbsolutePose()}getRawAbsolutePose(){return this._rawHumanBones.getAbsolutePose()}getNormalizedAbsolutePose(){return this._normalizedHumanBones.getAbsolutePose()}getPose(){return console.warn("VRMHumanoid: getPose() is deprecated. Use either getRawPose() or getNormalizedPose() instead."),this.getRawPose()}getRawPose(){return this._rawHumanBones.getPose()}getNormalizedPose(){return this._normalizedHumanBones.getPose()}setPose(e){return console.warn("VRMHumanoid: setPose() is deprecated. Use either setRawPose() or setNormalizedPose() instead."),this.setRawPose(e)}setRawPose(e){return this._rawHumanBones.setPose(e)}setNormalizedPose(e){return this._normalizedHumanBones.setPose(e)}resetPose(){return console.warn("VRMHumanoid: resetPose() is deprecated. Use either resetRawPose() or resetNormalizedPose() instead."),this.resetRawPose()}resetRawPose(){return this._rawHumanBones.resetPose()}resetNormalizedPose(){return this._normalizedHumanBones.resetPose()}getBone(e){return console.warn("VRMHumanoid: getBone() is deprecated. Use either getRawBone() or getNormalizedBone() instead."),this.getRawBone(e)}getRawBone(e){return this._rawHumanBones.getBone(e)}getNormalizedBone(e){return this._normalizedHumanBones.getBone(e)}getBoneNode(e){return console.warn("VRMHumanoid: getBoneNode() is deprecated. Use either getRawBoneNode() or getNormalizedBoneNode() instead."),this.getRawBoneNode(e)}getRawBoneNode(e){return this._rawHumanBones.getBoneNode(e)}getNormalizedBoneNode(e){return this._normalizedHumanBones.getBoneNode(e)}update(){this.autoUpdateHumanBones&&this._normalizedHumanBones.update()}},Cw={Hips:"hips",Spine:"spine",Head:"head",LeftUpperLeg:"leftUpperLeg",LeftLowerLeg:"leftLowerLeg",LeftFoot:"leftFoot",RightUpperLeg:"rightUpperLeg",RightLowerLeg:"rightLowerLeg",RightFoot:"rightFoot",LeftUpperArm:"leftUpperArm",LeftLowerArm:"leftLowerArm",LeftHand:"leftHand",RightUpperArm:"rightUpperArm",RightLowerArm:"rightLowerArm",RightHand:"rightHand"},Pw=new Set(["1.0","1.0-beta"]),Jp={leftThumbProximal:"leftThumbMetacarpal",leftThumbIntermediate:"leftThumbProximal",rightThumbProximal:"rightThumbMetacarpal",rightThumbIntermediate:"rightThumbProximal"},Lw=class{get name(){return"VRMHumanoidLoaderPlugin"}constructor(n,e){this.parser=n,this.helperRoot=e==null?void 0:e.helperRoot,this.autoUpdateHumanBones=e==null?void 0:e.autoUpdateHumanBones}afterRoot(n){return gt(this,null,function*(){n.userData.vrmHumanoid=yield this._import(n)})}_import(n){return gt(this,null,function*(){let e=yield this._v1Import(n);if(e)return e;let t=yield this._v0Import(n);return t||null})}_v1Import(n){return gt(this,null,function*(){var e,t;let i=this.parser.json;if(!(((e=i.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let r=(t=i.extensions)==null?void 0:t.VRMC_vrm;if(!r)return null;let o=r.specVersion;if(!Pw.has(o))return console.warn(`VRMHumanoidLoaderPlugin: Unknown VRMC_vrm specVersion "${o}"`),null;let a=r.humanoid;if(!a)return null;let l=a.humanBones.leftThumbIntermediate!=null||a.humanBones.rightThumbIntermediate!=null,c={};a.humanBones!=null&&(yield Promise.all(Object.entries(a.humanBones).map(u=>gt(this,[u],function*([d,f]){let g=d,_=f.node;if(l){let p=Jp[g];p!=null&&(g=p)}let m=yield this.parser.getDependency("node",_);if(m==null){console.warn(`A glTF node bound to the humanoid bone ${g} (index = ${_}) does not exist`);return}c[g]={node:m}}))));let h=new $p(this._ensureRequiredBonesExist(c),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(n.scene.add(h.normalizedHumanBonesRoot),this.helperRoot){let u=new jp(h);this.helperRoot.add(u),u.renderOrder=this.helperRoot.renderOrder}return h})}_v0Import(n){return gt(this,null,function*(){var e;let i=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!i)return null;let s=i.humanoid;if(!s)return null;let r={};s.humanBones!=null&&(yield Promise.all(s.humanBones.map(a=>gt(this,null,function*(){let l=a.bone,c=a.node;if(l==null||c==null)return;if(c<0){console.warn(`A glTF node index for the humanoid bone ${l} is negative (${c}), ignoring this bone.`);return}let h=yield this.parser.getDependency("node",c);if(h==null){console.warn(`A glTF node bound to the humanoid bone ${l} (index = ${c}) does not exist`);return}let u=Jp[l],d=u!=null?u:l;if(r[d]!=null){console.warn(`Multiple bone entries for ${d} detected (index = ${c}), ignoring duplicated entries.`);return}r[d]={node:h}}))));let o=new $p(this._ensureRequiredBonesExist(r),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(n.scene.add(o.normalizedHumanBonesRoot),this.helperRoot){let a=new jp(o);this.helperRoot.add(a),a.renderOrder=this.helperRoot.renderOrder}return o})}_ensureRequiredBonesExist(n){let e=Object.values(Cw).filter(t=>n[t]==null);if(e.length>0)throw new Error(`VRMHumanoidLoaderPlugin: These humanoid bones are required but not exist: ${e.join(", ")}`);return n}},Kp=class extends je{constructor(){super(),this._currentTheta=0,this._currentRadius=0,this.theta=0,this.radius=0,this._currentTheta=0,this._currentRadius=0,this._attrPos=new Ne(new Float32Array(195),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ne(new Uint16Array(189),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentTheta!==this.theta&&(this._currentTheta=this.theta,n=!0),this._currentRadius!==this.radius&&(this._currentRadius=this.radius,n=!0),n&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,0,0,0);for(let n=0;n<64;n++){let e=n/63*this._currentTheta;this._attrPos.setXYZ(n+1,this._currentRadius*Math.sin(e),0,this._currentRadius*Math.cos(e))}this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<63;n++)this._attrIndex.setXYZ(n*3,0,n+1,n+2);this._attrIndex.needsUpdate=!0}},Iw=class extends je{constructor(){super(),this.radius=0,this._currentRadius=0,this.tail=new E,this._currentTail=new E,this._attrPos=new Ne(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ne(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentRadius!==this.radius&&(this._currentRadius=this.radius,n=!0),this._currentTail.equals(this.tail)||(this._currentTail.copy(this.tail),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},cl=new xe,Qp=new xe,Co=new E,em=new E,tm=Math.sqrt(2)/2,Uw=new xe(0,0,-tm,tm),Nw=new E(0,1,0),Dw=class extends Ee{constructor(n){super(),this.matrixAutoUpdate=!1,this.vrmLookAt=n;{let e=new Kp;e.radius=.5;let t=new Ye({color:65280,transparent:!0,opacity:.5,side:Lt,depthTest:!1,depthWrite:!1});this._meshPitch=new B(e,t),this.add(this._meshPitch)}{let e=new Kp;e.radius=.5;let t=new Ye({color:16711680,transparent:!0,opacity:.5,side:Lt,depthTest:!1,depthWrite:!1});this._meshYaw=new B(e,t),this.add(this._meshYaw)}{let e=new Iw;e.radius=.1;let t=new hn({color:16777215,depthTest:!1,depthWrite:!1});this._lineTarget=new Pn(e,t),this._lineTarget.frustumCulled=!1,this.add(this._lineTarget)}}dispose(){this._meshYaw.geometry.dispose(),this._meshYaw.material.dispose(),this._meshPitch.geometry.dispose(),this._meshPitch.material.dispose(),this._lineTarget.geometry.dispose(),this._lineTarget.material.dispose()}updateMatrixWorld(n){let e=ut.DEG2RAD*this.vrmLookAt.yaw;this._meshYaw.geometry.theta=e,this._meshYaw.geometry.update();let t=ut.DEG2RAD*this.vrmLookAt.pitch;this._meshPitch.geometry.theta=t,this._meshPitch.geometry.update(),this.vrmLookAt.getLookAtWorldPosition(Co),this.vrmLookAt.getLookAtWorldQuaternion(cl),cl.multiply(this.vrmLookAt.getFaceFrontQuaternion(Qp)),this._meshYaw.position.copy(Co),this._meshYaw.quaternion.copy(cl),this._meshPitch.position.copy(Co),this._meshPitch.quaternion.copy(cl),this._meshPitch.quaternion.multiply(Qp.setFromAxisAngle(Nw,e)),this._meshPitch.quaternion.multiply(Uw);let{target:i,autoUpdate:s}=this.vrmLookAt;i!=null&&s&&(i.getWorldPosition(em).sub(Co),this._lineTarget.geometry.tail.copy(em),this._lineTarget.geometry.update(),this._lineTarget.position.copy(Co)),super.updateMatrixWorld(n)}},Hw=new E,Ow=new E;im=new E(0,0,1),Bw=new E,Fw=new E,kw=new E,zw=new xe,su=new xe,sm=new xe,Vw=new xe,ru=new Si,Hm=class Om{constructor(e,t){this.offsetFromHeadBone=new E,this.autoUpdate=!0,this.faceFront=new E(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new xe)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn("VRMLookAt: euler is deprecated. use getEuler() instead."),this.getEuler(new Si)}getEuler(e){return e.set(ut.DEG2RAD*this._pitch,ut.DEG2RAD*this._yaw,0,"YXZ")}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMLookAt: humanoid must be same in order to copy");return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new Om(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let t=this.humanoid.getRawBoneNode("head");return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){let t=this.humanoid.getRawBoneNode("head");return yu(t,e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(im)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[t,i]=fl(this.faceFront);return ru.set(0,.5*Math.PI+t,i,"YZX"),e.setFromEuler(ru).premultiply(Vw.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(su),this.getFaceFrontQuaternion(sm),e.copy(im).applyQuaternion(su).applyQuaternion(sm).applyEuler(this.getEuler(ru))}lookAt(e){let t=zw.copy(this._restHeadWorldQuaternion).multiply(Um(this.getLookAtWorldQuaternion(su))),i=this.getLookAtWorldPosition(Fw),s=kw.copy(e).sub(i).applyQuaternion(t).normalize(),[r,o]=fl(this.faceFront),[a,l]=fl(s),c=nm(a-r),h=nm(o-l);this._yaw=ut.RAD2DEG*c,this._pitch=ut.RAD2DEG*h,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition(Bw)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};Hm.EULER_ORDER="YXZ";Gw=Hm,Ww=new E(0,0,1),oi=new xe,Tr=new xe,Gn=new Si(0,0,0,"YXZ"),pl=class{constructor(n,e,t,i,s){this.humanoid=n,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=s,this.faceFront=new E(0,0,1),this._restQuatLeftEye=new xe,this._restQuatRightEye=new xe,this._restLeftEyeParentWorldQuat=new xe,this._restRightEyeParentWorldQuat=new xe;let r=this.humanoid.getRawBoneNode("leftEye"),o=this.humanoid.getRawBoneNode("rightEye");r&&(this._restQuatLeftEye.copy(r.quaternion),yu(r.parent,this._restLeftEyeParentWorldQuat)),o&&(this._restQuatRightEye.copy(o.quaternion),yu(o.parent,this._restRightEyeParentWorldQuat))}applyYawPitch(n,e){let t=this.humanoid.getRawBoneNode("leftEye"),i=this.humanoid.getRawBoneNode("rightEye"),s=this.humanoid.getNormalizedBoneNode("leftEye"),r=this.humanoid.getNormalizedBoneNode("rightEye");t&&(e<0?Gn.x=-ut.DEG2RAD*this.rangeMapVerticalDown.map(-e):Gn.x=ut.DEG2RAD*this.rangeMapVerticalUp.map(e),n<0?Gn.y=-ut.DEG2RAD*this.rangeMapHorizontalInner.map(-n):Gn.y=ut.DEG2RAD*this.rangeMapHorizontalOuter.map(n),oi.setFromEuler(Gn),this._getWorldFaceFrontQuat(Tr),s.quaternion.copy(Tr).multiply(oi).multiply(Tr.invert()),oi.copy(this._restLeftEyeParentWorldQuat),t.quaternion.copy(s.quaternion).multiply(oi).premultiply(oi.invert()).multiply(this._restQuatLeftEye)),i&&(e<0?Gn.x=-ut.DEG2RAD*this.rangeMapVerticalDown.map(-e):Gn.x=ut.DEG2RAD*this.rangeMapVerticalUp.map(e),n<0?Gn.y=-ut.DEG2RAD*this.rangeMapHorizontalOuter.map(-n):Gn.y=ut.DEG2RAD*this.rangeMapHorizontalInner.map(n),oi.setFromEuler(Gn),this._getWorldFaceFrontQuat(Tr),r.quaternion.copy(Tr).multiply(oi).multiply(Tr.invert()),oi.copy(this._restRightEyeParentWorldQuat),i.quaternion.copy(r.quaternion).multiply(oi).premultiply(oi.invert()).multiply(this._restQuatRightEye))}lookAt(n){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=ut.RAD2DEG*n.y,t=ut.RAD2DEG*n.x;this.applyYawPitch(e,t)}_getWorldFaceFrontQuat(n){if(this.faceFront.distanceToSquared(Ww)<.01)return n.identity();let[e,t]=fl(this.faceFront);return Gn.set(0,.5*Math.PI+e,t,"YZX"),n.setFromEuler(Gn)}};pl.type="bone";Mu=class{constructor(n,e,t,i,s){this.expressions=n,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=s}applyYawPitch(n,e){e<0?(this.expressions.setValue("lookDown",0),this.expressions.setValue("lookUp",this.rangeMapVerticalUp.map(-e))):(this.expressions.setValue("lookUp",0),this.expressions.setValue("lookDown",this.rangeMapVerticalDown.map(e))),n<0?(this.expressions.setValue("lookLeft",0),this.expressions.setValue("lookRight",this.rangeMapHorizontalOuter.map(-n))):(this.expressions.setValue("lookRight",0),this.expressions.setValue("lookLeft",this.rangeMapHorizontalOuter.map(n)))}lookAt(n){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=ut.RAD2DEG*n.y,t=ut.RAD2DEG*n.x;this.applyYawPitch(e,t)}};Mu.type="expression";rm=class{constructor(n,e){this.inputMaxValue=n,this.outputScale=e}map(n){return this.outputScale*Sm(n/this.inputMaxValue)}},Xw=new Set(["1.0","1.0-beta"]),hl=.01,qw=class{get name(){return"VRMLookAtLoaderPlugin"}constructor(n,e){this.parser=n,this.helperRoot=e==null?void 0:e.helperRoot}afterRoot(n){return gt(this,null,function*(){let e=n.userData.vrmHumanoid;if(e===null)return;if(e===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");let t=n.userData.vrmExpressionManager;if(t!==null){if(t===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmExpressionManager is undefined. VRMExpressionLoaderPlugin have to be used first");n.userData.vrmLookAt=yield this._import(n,e,t)}})}_import(n,e,t){return gt(this,null,function*(){if(e==null||t==null)return null;let i=yield this._v1Import(n,e,t);if(i)return i;let s=yield this._v0Import(n,e,t);return s||null})}_v1Import(n,e,t){return gt(this,null,function*(){var i,s,r;let o=this.parser.json;if(!(((i=o.extensionsUsed)==null?void 0:i.indexOf("VRMC_vrm"))!==-1))return null;let l=(s=o.extensions)==null?void 0:s.VRMC_vrm;if(!l)return null;let c=l.specVersion;if(!Xw.has(c))return console.warn(`VRMLookAtLoaderPlugin: Unknown VRMC_vrm specVersion "${c}"`),null;let h=l.lookAt;if(!h)return null;let u=h.type==="expression"?1:10,d=this._v1ImportRangeMap(h.rangeMapHorizontalInner,u),f=this._v1ImportRangeMap(h.rangeMapHorizontalOuter,u),g=this._v1ImportRangeMap(h.rangeMapVerticalDown,u),_=this._v1ImportRangeMap(h.rangeMapVerticalUp,u),m;h.type==="expression"?m=new Mu(t,d,f,g,_):m=new pl(e,d,f,g,_);let p=this._importLookAt(e,m);return p.offsetFromHeadBone.fromArray((r=h.offsetFromHeadBone)!=null?r:[0,.06,0]),p})}_v1ImportRangeMap(n,e){var t,i;let s=(t=n==null?void 0:n.inputMaxValue)!=null?t:90,r=(i=n==null?void 0:n.outputScale)!=null?i:e;return s<hl&&(console.warn("VRMLookAtLoaderPlugin: inputMaxValue of a range map is too small. Consider reviewing the range map!"),s=hl),new rm(s,r)}_v0Import(n,e,t){return gt(this,null,function*(){var i,s,r,o;let l=(i=this.parser.json.extensions)==null?void 0:i.VRM;if(!l)return null;let c=l.firstPerson;if(!c)return null;let h=c.lookAtTypeName==="BlendShape"?1:10,u=this._v0ImportDegreeMap(c.lookAtHorizontalInner,h),d=this._v0ImportDegreeMap(c.lookAtHorizontalOuter,h),f=this._v0ImportDegreeMap(c.lookAtVerticalDown,h),g=this._v0ImportDegreeMap(c.lookAtVerticalUp,h),_;c.lookAtTypeName==="BlendShape"?_=new Mu(t,u,d,f,g):_=new pl(e,u,d,f,g);let m=this._importLookAt(e,_);return c.firstPersonBoneOffset?m.offsetFromHeadBone.set((s=c.firstPersonBoneOffset.x)!=null?s:0,(r=c.firstPersonBoneOffset.y)!=null?r:.06,-((o=c.firstPersonBoneOffset.z)!=null?o:0)):m.offsetFromHeadBone.set(0,.06,0),m.faceFront.set(0,0,-1),_ instanceof pl&&_.faceFront.set(0,0,-1),m})}_v0ImportDegreeMap(n,e){var t,i;let s=n==null?void 0:n.curve;JSON.stringify(s)!=="[0,0,0,1,1,1,1,0]"&&console.warn("Curves of LookAtDegreeMap defined in VRM 0.0 are not supported");let r=(t=n==null?void 0:n.xRange)!=null?t:90,o=(i=n==null?void 0:n.yRange)!=null?i:e;return r<hl&&(console.warn("VRMLookAtLoaderPlugin: xRange of a degree map is too small. Consider reviewing the degree map!"),r=hl),new rm(r,o)}_importLookAt(n,e){let t=new Gw(n,e);if(this.helperRoot){let i=new Dw(t);this.helperRoot.add(i),i.renderOrder=this.helperRoot.renderOrder}return t}};jw=new Set(["1.0","1.0-beta"]),Zw=class{get name(){return"VRMMetaLoaderPlugin"}constructor(n,e){var t,i,s;this.parser=n,this.needThumbnailImage=(t=e==null?void 0:e.needThumbnailImage)!=null?t:!1,this.acceptLicenseUrls=(i=e==null?void 0:e.acceptLicenseUrls)!=null?i:["https://vrm.dev/licenses/1.0/"],this.acceptV0Meta=(s=e==null?void 0:e.acceptV0Meta)!=null?s:!0}afterRoot(n){return gt(this,null,function*(){n.userData.vrmMeta=yield this._import(n)})}_import(n){return gt(this,null,function*(){let e=yield this._v1Import(n);if(e!=null)return e;let t=yield this._v0Import(n);return t!=null?t:null})}_v1Import(n){return gt(this,null,function*(){var e,t,i;let s=this.parser.json;if(!(((e=s.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let o=(t=s.extensions)==null?void 0:t.VRMC_vrm;if(o==null)return null;let a=o.specVersion;if(!jw.has(a))return console.warn(`VRMMetaLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.meta;if(!l)return null;let c=l.licenseUrl;if(!new Set(this.acceptLicenseUrls).has(c))throw new Error(`VRMMetaLoaderPlugin: The license url "${c}" is not accepted`);let u;return this.needThumbnailImage&&l.thumbnailImage!=null&&(u=(i=yield this._extractGLTFImage(l.thumbnailImage))!=null?i:void 0),{metaVersion:"1",name:l.name,version:l.version,authors:l.authors,copyrightInformation:l.copyrightInformation,contactInformation:l.contactInformation,references:l.references,thirdPartyLicenses:l.thirdPartyLicenses,thumbnailImage:u,licenseUrl:l.licenseUrl,avatarPermission:l.avatarPermission,allowExcessivelyViolentUsage:l.allowExcessivelyViolentUsage,allowExcessivelySexualUsage:l.allowExcessivelySexualUsage,commercialUsage:l.commercialUsage,allowPoliticalOrReligiousUsage:l.allowPoliticalOrReligiousUsage,allowAntisocialOrHateUsage:l.allowAntisocialOrHateUsage,creditNotation:l.creditNotation,allowRedistribution:l.allowRedistribution,modification:l.modification,otherLicenseUrl:l.otherLicenseUrl}})}_v0Import(n){return gt(this,null,function*(){var e;let i=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!i)return null;let s=i.meta;if(!s)return null;if(!this.acceptV0Meta)throw new Error("VRMMetaLoaderPlugin: Attempted to load VRM0.0 meta but acceptV0Meta is false");let r;return this.needThumbnailImage&&s.texture!=null&&s.texture!==-1&&(r=yield this.parser.getDependency("texture",s.texture)),{metaVersion:"0",allowedUserName:s.allowedUserName,author:s.author,commercialUssageName:s.commercialUssageName,contactInformation:s.contactInformation,licenseName:s.licenseName,otherLicenseUrl:s.otherLicenseUrl,otherPermissionUrl:s.otherPermissionUrl,reference:s.reference,sexualUssageName:s.sexualUssageName,texture:r!=null?r:void 0,title:s.title,version:s.version,violentUssageName:s.violentUssageName}})}_extractGLTFImage(n){return gt(this,null,function*(){var e;let i=(e=this.parser.json.images)==null?void 0:e[n];if(i==null)return console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${n}] of glTF as a thumbnail but the image doesn't exist`),null;let s=i.uri;if(i.bufferView!=null){let o=yield this.parser.getDependency("bufferView",i.bufferView),a=new Blob([o],{type:i.mimeType});s=URL.createObjectURL(a)}return s==null?(console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${n}] of glTF as a thumbnail but the image couldn't load properly`),null):yield new yo().loadAsync(Yw(s,this.parser.options.path)).catch(o=>(console.error(o),console.warn("VRMMetaLoaderPlugin: Failed to load a thumbnail image"),null))})}},$w=class{constructor(n){this.scene=n.scene,this.meta=n.meta,this.humanoid=n.humanoid,this.expressionManager=n.expressionManager,this.firstPerson=n.firstPerson,this.lookAt=n.lookAt}update(n){this.humanoid.update(),this.lookAt&&this.lookAt.update(n),this.expressionManager&&this.expressionManager.update()}},Jw=class extends $w{constructor(n){super(n),this.materials=n.materials,this.springBoneManager=n.springBoneManager,this.nodeConstraintManager=n.nodeConstraintManager}update(n){super.update(n),this.nodeConstraintManager&&this.nodeConstraintManager.update(),this.springBoneManager&&this.springBoneManager.update(n),this.materials&&this.materials.forEach(e=>{e.update&&e.update(n)})}},Kw=Object.defineProperty,om=Object.getOwnPropertySymbols,Qw=Object.prototype.hasOwnProperty,eT=Object.prototype.propertyIsEnumerable,am=(n,e,t)=>e in n?Kw(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,lm=(n,e)=>{for(var t in e||(e={}))Qw.call(e,t)&&am(n,t,e[t]);if(om)for(var t of om(e))eT.call(e,t)&&am(n,t,e[t]);return n},Us=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),tT={"":3e3,srgb:3001};iT=class{get pending(){return Promise.all(this._pendings)}constructor(n,e){this._parser=n,this._materialParams=e,this._pendings=[]}assignPrimitive(n,e){e!=null&&(this._materialParams[n]=e)}assignColor(n,e,t){if(e!=null){let i=new he().fromArray(e);t&&i.convertSRGBToLinear(),this._materialParams[n]=i}}assignTexture(n,e,t){return Us(this,null,function*(){let i=Us(this,null,function*(){if(e!=null){let s=yield this._parser.assignTexture(this._materialParams,n,e);if(s==null){console.warn("GLTFMToonMaterialParamsAssignHelper: Failed to load texture. The rendering result may be wrong");return}t&&nT(s,"srgb")}});return this._pendings.push(i),i})}assignTextureByIndex(n,e,t){return Us(this,null,function*(){return this.assignTexture(n,e!=null?{index:e}:void 0,t)})}},sT=`// #define PHONG

varying vec3 vViewPosition;

#ifndef FLAT_SHADED
  varying vec3 vNormal;
#endif

#include <common>

// #include <uv_pars_vertex>
#ifdef MTOON_USE_UV
  varying vec2 vUv;

  // COMPAT: pre-r151 uses a common uvTransform
  #if THREE_VRM_THREE_REVISION < 151
    uniform mat3 uvTransform;
  #endif
#endif

// #include <uv2_pars_vertex>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    attribute vec2 uv2;
    varying vec2 vUv2;
    uniform mat3 uv2Transform;
  #endif
#endif

// #include <displacementmap_pars_vertex>
// #include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
  uniform sampler2D outlineWidthMultiplyTexture;
  uniform mat3 outlineWidthMultiplyTextureUvTransform;
#endif

uniform float outlineWidthFactor;

void main() {

  // #include <uv_vertex>
  #ifdef MTOON_USE_UV
    // COMPAT: pre-r151 uses a common uvTransform
    #if THREE_VRM_THREE_REVISION >= 151
      vUv = uv;
    #else
      vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
    #endif
  #endif

  // #include <uv2_vertex>
  // COMAPT: pre-r151 uses uv2 for lightMap and aoMap
  #if THREE_VRM_THREE_REVISION < 151
    #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
      vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
    #endif
  #endif

  #include <color_vertex>

  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>

  // we need this to compute the outline properly
  objectNormal = normalize( objectNormal );

  #include <defaultnormal_vertex>

  #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED
    vNormal = normalize( transformedNormal );
  #endif

  #include <begin_vertex>

  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // #include <displacementmap_vertex>
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>

  vViewPosition = - mvPosition.xyz;

  #ifdef OUTLINE
    float worldNormalLength = length( transformedNormal );
    vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal;

    #ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
      vec2 outlineWidthMultiplyTextureUv = ( outlineWidthMultiplyTextureUvTransform * vec3( vUv, 1 ) ).xy;
      float outlineTex = texture2D( outlineWidthMultiplyTexture, outlineWidthMultiplyTextureUv ).g;
      outlineOffset *= outlineTex;
    #endif

    #ifdef OUTLINE_WIDTH_SCREEN
      outlineOffset *= vViewPosition.z / projectionMatrix[ 1 ].y;
    #endif

    gl_Position = projectionMatrix * modelViewMatrix * vec4( outlineOffset + transformed, 1.0 );

    gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic
  #endif

  #include <worldpos_vertex>
  // #include <envmap_vertex>
  #include <shadowmap_vertex>
  #include <fog_vertex>

}`,rT=`// #define PHONG

uniform vec3 litFactor;

uniform float opacity;

uniform vec3 shadeColorFactor;
#ifdef USE_SHADEMULTIPLYTEXTURE
  uniform sampler2D shadeMultiplyTexture;
  uniform mat3 shadeMultiplyTextureUvTransform;
#endif

uniform float shadingShiftFactor;
uniform float shadingToonyFactor;

#ifdef USE_SHADINGSHIFTTEXTURE
  uniform sampler2D shadingShiftTexture;
  uniform mat3 shadingShiftTextureUvTransform;
  uniform float shadingShiftTextureScale;
#endif

uniform float giEqualizationFactor;

uniform vec3 parametricRimColorFactor;
#ifdef USE_RIMMULTIPLYTEXTURE
  uniform sampler2D rimMultiplyTexture;
  uniform mat3 rimMultiplyTextureUvTransform;
#endif
uniform float rimLightingMixFactor;
uniform float parametricRimFresnelPowerFactor;
uniform float parametricRimLiftFactor;

#ifdef USE_MATCAPTEXTURE
  uniform vec3 matcapFactor;
  uniform sampler2D matcapTexture;
  uniform mat3 matcapTextureUvTransform;
#endif

uniform vec3 emissive;
uniform float emissiveIntensity;

uniform vec3 outlineColorFactor;
uniform float outlineLightingMixFactor;

#ifdef USE_UVANIMATIONMASKTEXTURE
  uniform sampler2D uvAnimationMaskTexture;
  uniform mat3 uvAnimationMaskTextureUvTransform;
#endif

uniform float uvAnimationScrollXOffset;
uniform float uvAnimationScrollYOffset;
uniform float uvAnimationRotationPhase;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>

// #include <uv_pars_fragment>
#if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
  varying vec2 vUv;
#endif

// #include <uv2_pars_fragment>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    varying vec2 vUv2;
  #endif
#endif

#include <map_pars_fragment>

#ifdef USE_MAP
  uniform mat3 mapUvTransform;
#endif

// #include <alphamap_pars_fragment>

#include <alphatest_pars_fragment>

#include <aomap_pars_fragment>
// #include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>

#ifdef USE_EMISSIVEMAP
  uniform mat3 emissiveMapUvTransform;
#endif

// #include <envmap_common_pars_fragment>
// #include <envmap_pars_fragment>
// #include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>

// #include <bsdfs>
// COMPAT: pre-r151 doesn't have BRDF_Lambert in <common>
#if THREE_VRM_THREE_REVISION < 151
  vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
    return RECIPROCAL_PI * diffuseColor;
  }
#endif

#include <lights_pars_begin>

#include <normal_pars_fragment>

// #include <lights_phong_pars_fragment>
varying vec3 vViewPosition;

struct MToonMaterial {
  vec3 diffuseColor;
  vec3 shadeColor;
  float shadingShift;
};

float linearstep( float a, float b, float t ) {
  return clamp( ( t - a ) / ( b - a ), 0.0, 1.0 );
}

/**
 * Convert NdotL into toon shading factor using shadingShift and shadingToony
 */
float getShading(
  const in float dotNL,
  const in float shadow,
  const in float shadingShift
) {
  float shading = dotNL;
  shading = shading + shadingShift;
  shading = linearstep( -1.0 + shadingToonyFactor, 1.0 - shadingToonyFactor, shading );
  shading *= shadow;
  return shading;
}

/**
 * Mix diffuseColor and shadeColor using shading factor and light color
 */
vec3 getDiffuse(
  const in MToonMaterial material,
  const in float shading,
  in vec3 lightColor
) {
  #ifdef DEBUG_LITSHADERATE
    return vec3( BRDF_Lambert( shading * lightColor ) );
  #endif

  vec3 col = lightColor * BRDF_Lambert( mix( material.shadeColor, material.diffuseColor, shading ) );

  // The "comment out if you want to PBR absolutely" line
  #ifdef V0_COMPAT_SHADE
    col = min( col, material.diffuseColor );
  #endif

  return col;
}

// COMPAT: pre-r156 uses a struct GeometricContext
#if THREE_VRM_THREE_REVISION >= 157
  void RE_Direct_MToon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometryNormal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#else
  void RE_Direct_MToon( const in IncidentLight directLight, const in GeometricContext geometry, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometry.normal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in GeometricContext geometry, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#endif

#define RE_Direct RE_Direct_MToon
#define RE_IndirectDiffuse RE_IndirectDiffuse_MToon
#define Material_LightProbeLOD( material ) (0)

#include <shadowmap_pars_fragment>
// #include <bumpmap_pars_fragment>

// #include <normalmap_pars_fragment>
#ifdef USE_NORMALMAP

  uniform sampler2D normalMap;
  uniform mat3 normalMapUvTransform;
  uniform vec2 normalScale;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
#if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

  uniform mat3 normalMatrix;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( TANGENTSPACE_NORMALMAP ) )

  // Per-Pixel Tangent Space Normal Mapping
  // http://hacksoflife.blogspot.ch/2009/11/per-pixel-tangent-space-normal-mapping.html

  // three-vrm specific change: it requires \`uv\` as an input in order to support uv scrolls

  // Temporary compat against shader change @ Three.js r126, r151
  #if THREE_VRM_THREE_REVISION >= 151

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

  #else

    vec3 perturbNormal2Arb( vec2 uv, vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {

      vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
      vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = normalize( surf_norm );

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      // three-vrm specific change: Workaround for the issue that happens when delta of uv = 0.0
      // TODO: Is this still required? Or shall I make a PR about it?
      if ( length( T ) == 0.0 || length( B ) == 0.0 ) {
        return surf_norm;
      }

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );

      return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );

    }

  #endif

#endif

// #include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

// == post correction ==========================================================
void postCorrection() {
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}

// == main procedure ===========================================================
void main() {
  #include <clipping_planes_fragment>

  vec2 uv = vec2(0.5, 0.5);

  #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
    uv = vUv;

    float uvAnimMask = 1.0;
    #ifdef USE_UVANIMATIONMASKTEXTURE
      vec2 uvAnimationMaskTextureUv = ( uvAnimationMaskTextureUvTransform * vec3( uv, 1 ) ).xy;
      uvAnimMask = texture2D( uvAnimationMaskTexture, uvAnimationMaskTextureUv ).b;
    #endif

    float uvRotCos = cos( uvAnimationRotationPhase * uvAnimMask );
    float uvRotSin = sin( uvAnimationRotationPhase * uvAnimMask );
    uv = mat2( uvRotCos, -uvRotSin, uvRotSin, uvRotCos ) * ( uv - 0.5 ) + 0.5;
    uv = uv + vec2( uvAnimationScrollXOffset, uvAnimationScrollYOffset ) * uvAnimMask;
  #endif

  #ifdef DEBUG_UV
    gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
    #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
      gl_FragColor = vec4( uv, 0.0, 1.0 );
    #endif
    return;
  #endif

  vec4 diffuseColor = vec4( litFactor, opacity );
  ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  vec3 totalEmissiveRadiance = emissive * emissiveIntensity;

  #include <logdepthbuf_fragment>

  // #include <map_fragment>
  #ifdef USE_MAP
    vec2 mapUv = ( mapUvTransform * vec3( uv, 1 ) ).xy;
    vec4 sampledDiffuseColor = texture2D( map, mapUv );
    #ifdef DECODE_VIDEO_TEXTURE
      sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
    #endif
    diffuseColor *= sampledDiffuseColor;
  #endif

  // #include <color_fragment>
  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    diffuseColor.rgb *= vColor;
  #endif

  // #include <alphamap_fragment>

  #include <alphatest_fragment>

  // #include <specularmap_fragment>

  // #include <normal_fragment_begin>
  float faceDirection = gl_FrontFacing ? 1.0 : -1.0;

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

  #ifdef USE_NORMALMAP

    vec2 normalMapUv = ( normalMapUvTransform * vec3( uv, 1 ) ).xy;

  #endif

  #ifdef USE_NORMALMAP_TANGENTSPACE

    #ifdef USE_TANGENT

      mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn = getTangentFrame( - vViewPosition, normal, normalMapUv );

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

  // non perturbed normal for clearcoat among others

  vec3 nonPerturbedNormal = normal;

  #ifdef OUTLINE
    normal *= -1.0;
  #endif

  // #include <normal_fragment_maps>

  // COMPAT: pre-r151
  // USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
  #if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

    normal = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

    #ifdef FLIP_SIDED

      normal = - normal;

    #endif

    #ifdef DOUBLE_SIDED

      normal = normal * faceDirection;

    #endif

    normal = normalize( normalMatrix * normal );

  // COMPAT: pre-r151
  // USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
  #elif defined( USE_NORMALMAP_TANGENTSPACE ) || defined( TANGENTSPACE_NORMALMAP )

    vec3 mapN = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0;
    mapN.xy *= normalScale;

    // COMPAT: pre-r151
    #if THREE_VRM_THREE_REVISION >= 151 || defined( USE_TANGENT )

      normal = normalize( tbn * mapN );

    #else

      normal = perturbNormal2Arb( uv, -vViewPosition, normal, mapN, faceDirection );

    #endif

  #endif

  // #include <emissivemap_fragment>
  #ifdef USE_EMISSIVEMAP
    vec2 emissiveMapUv = ( emissiveMapUvTransform * vec3( uv, 1 ) ).xy;
    totalEmissiveRadiance *= texture2D( emissiveMap, emissiveMapUv ).rgb;
  #endif

  #ifdef DEBUG_NORMAL
    gl_FragColor = vec4( 0.5 + 0.5 * normal, 1.0 );
    return;
  #endif

  // -- MToon: lighting --------------------------------------------------------
  // accumulation
  // #include <lights_phong_fragment>
  MToonMaterial material;

  material.diffuseColor = diffuseColor.rgb;

  material.shadeColor = shadeColorFactor;
  #ifdef USE_SHADEMULTIPLYTEXTURE
    vec2 shadeMultiplyTextureUv = ( shadeMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadeColor *= texture2D( shadeMultiplyTexture, shadeMultiplyTextureUv ).rgb;
  #endif

  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    material.shadeColor.rgb *= vColor;
  #endif

  material.shadingShift = shadingShiftFactor;
  #ifdef USE_SHADINGSHIFTTEXTURE
    vec2 shadingShiftTextureUv = ( shadingShiftTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadingShift += texture2D( shadingShiftTexture, shadingShiftTextureUv ).r * shadingShiftTextureScale;
  #endif

  // #include <lights_fragment_begin>

  // MToon Specific changes:
  // Since we want to take shadows into account of shading instead of irradiance,
  // we had to modify the codes that multiplies the results of shadowmap into color of direct lights.

  // COMPAT: pre-r156 uses a struct GeometricContext
  #if THREE_VRM_THREE_REVISION >= 157
    vec3 geometryPosition = - vViewPosition;
    vec3 geometryNormal = normal;
    vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    vec3 geometryClearcoatNormal;

    #ifdef USE_CLEARCOAT

      geometryClearcoatNormal = clearcoatNormal;

    #endif
  #else
    GeometricContext geometry;

    geometry.position = - vViewPosition;
    geometry.normal = normal;
    geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    #ifdef USE_CLEARCOAT

      geometry.clearcoatNormal = clearcoatNormal;

    #endif
  #endif

  IncidentLight directLight;

  // since these variables will be used in unrolled loop, we have to define in prior
  float shadow;

  #if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

    PointLight pointLight;
    #if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
    PointLightShadow pointLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

      pointLight = pointLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getPointLightInfo( pointLight, geometryPosition, directLight );
      #else
        getPointLightInfo( pointLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
      pointLightShadow = pointLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

    SpotLight spotLight;
    // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS, r144+ uses NUM_SPOT_LIGHT_COORDS
    #if THREE_VRM_THREE_REVISION >= 144
      #if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_COORDS > 0
      SpotLightShadow spotLightShadow;
      #endif
    #elif defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
    SpotLightShadow spotLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

      spotLight = spotLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getSpotLightInfo( spotLight, geometryPosition, directLight );
      #else
        getSpotLightInfo( spotLight, geometry, directLight );
      #endif

      shadow = 1.0;
      // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS and vSpotShadowCoord, r144+ uses NUM_SPOT_LIGHT_COORDS and vSpotLightCoord
      // COMPAT: pre-r166 does not have shadowIntensity, r166+ has shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif THREE_VRM_THREE_REVISION >= 144
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
      spotLightShadow = spotLightShadows[ i ];
      shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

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

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getDirectionalLightInfo( directionalLight, directLight );
      #else
        getDirectionalLightInfo( directionalLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
      directionalLightShadow = directionalLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  // #if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

  //   RectAreaLight rectAreaLight;

  //   #pragma unroll_loop_start
  //   for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

  //     rectAreaLight = rectAreaLights[ i ];
  //     RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

  //   }
  //   #pragma unroll_loop_end

  // #endif

  #if defined( RE_IndirectDiffuse )

    vec3 iblIrradiance = vec3( 0.0 );

    vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

    // COMPAT: pre-r156 uses a struct GeometricContext
    // COMPAT: pre-r156 doesn't have a define USE_LIGHT_PROBES
    #if THREE_VRM_THREE_REVISION >= 157
      #if defined( USE_LIGHT_PROBES )
        irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
      #endif
    #else
      irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
    #endif

    #if ( NUM_HEMI_LIGHTS > 0 )

      #pragma unroll_loop_start
      for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

        // COMPAT: pre-r156 uses a struct GeometricContext
        #if THREE_VRM_THREE_REVISION >= 157
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
        #else
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
        #endif

      }
      #pragma unroll_loop_end

    #endif

  #endif

  // #if defined( RE_IndirectSpecular )

  //   vec3 radiance = vec3( 0.0 );
  //   vec3 clearcoatRadiance = vec3( 0.0 );

  // #endif

  #include <lights_fragment_maps>
  #include <lights_fragment_end>

  // modulation
  #include <aomap_fragment>

  vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;

  #ifdef DEBUG_LITSHADERATE
    gl_FragColor = vec4( col, diffuseColor.a );
    postCorrection();
    return;
  #endif

  // -- MToon: rim lighting -----------------------------------------
  vec3 viewDir = normalize( vViewPosition );

  #ifndef PHYSICALLY_CORRECT_LIGHTS
    reflectedLight.directSpecular /= PI;
  #endif
  vec3 rimMix = mix( vec3( 1.0 ), reflectedLight.directSpecular, rimLightingMixFactor );

  vec3 rim = parametricRimColorFactor * pow( saturate( 1.0 - dot( viewDir, normal ) + parametricRimLiftFactor ), parametricRimFresnelPowerFactor );

  #ifdef USE_MATCAPTEXTURE
    {
      vec3 x = normalize( vec3( viewDir.z, 0.0, -viewDir.x ) );
      vec3 y = cross( viewDir, x ); // guaranteed to be normalized
      vec2 sphereUv = 0.5 + 0.5 * vec2( dot( x, normal ), -dot( y, normal ) );
      sphereUv = ( matcapTextureUvTransform * vec3( sphereUv, 1 ) ).xy;
      vec3 matcap = texture2D( matcapTexture, sphereUv ).rgb;
      rim += matcapFactor * matcap;
    }
  #endif

  #ifdef USE_RIMMULTIPLYTEXTURE
    vec2 rimMultiplyTextureUv = ( rimMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    rim *= texture2D( rimMultiplyTexture, rimMultiplyTextureUv ).rgb;
  #endif

  col += rimMix * rim;

  // -- MToon: Emission --------------------------------------------------------
  col += totalEmissiveRadiance;

  // #include <envmap_fragment>

  // -- Almost done! -----------------------------------------------------------
  #if defined( OUTLINE )
    col = outlineColorFactor.rgb * mix( vec3( 1.0 ), col, outlineLightingMixFactor );
  #endif

  #ifdef OPAQUE
    diffuseColor.a = 1.0;
  #endif

  gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
}
`,oT={None:"none",Normal:"normal",LitShadeRate:"litShadeRate",UV:"uv"},cm={None:"none",WorldCoordinates:"worldCoordinates",ScreenCoordinates:"screenCoordinates"},aT={3e3:"",3001:"srgb"};lT=class extends Cn{constructor(n={}){var e;super({vertexShader:sT,fragmentShader:rT}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=To,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=oT.None,this._outlineWidthMode=cm.None,this._isOutline=!1,n.transparentWithZWrite&&(n.depthWrite=!0),delete n.transparentWithZWrite,n.fog=!0,n.lights=!0,n.clipping=!0,this.uniforms=_h.merge([ue.common,ue.normalmap,ue.emissivemap,ue.fog,ue.lights,{litFactor:{value:new he(1,1,1)},mapUvTransform:{value:new qe},colorAlpha:{value:1},normalMapUvTransform:{value:new qe},shadeColorFactor:{value:new he(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new qe},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new qe},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new he(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new qe},parametricRimColorFactor:{value:new he(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new qe},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new he(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new qe},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new qe},outlineWidthFactor:{value:0},outlineColorFactor:{value:new he(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new qe},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},(e=n.uniforms)!=null?e:{}]),this.setValues(n),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([t,i])=>`${t}:${i}`),this.matcapTexture?`matcapTextureColorSpace:${ou(this.matcapTexture)}`:"",this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${ou(this.shadeMultiplyTexture)}`:"",this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${ou(this.rimMultiplyTexture)}`:""].join(","),this.onBeforeCompile=t=>{let i=parseInt("160",10),s=Object.entries(lm(lm({},this._generateDefines()),this.defines)).filter(([r,o])=>!!o).map(([r,o])=>`#define ${r} ${o}`).join(`
`)+`
`;t.vertexShader=s+t.vertexShader,t.fragmentShader=s+t.fragmentShader,i<154&&(t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","#include <encodings_fragment>"))}}get color(){return this.uniforms.litFactor.value}set color(n){this.uniforms.litFactor.value=n}get map(){return this.uniforms.map.value}set map(n){this.uniforms.map.value=n}get normalMap(){return this.uniforms.normalMap.value}set normalMap(n){this.uniforms.normalMap.value=n}get normalScale(){return this.uniforms.normalScale.value}set normalScale(n){this.uniforms.normalScale.value=n}get emissive(){return this.uniforms.emissive.value}set emissive(n){this.uniforms.emissive.value=n}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(n){this.uniforms.emissiveIntensity.value=n}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(n){this.uniforms.emissiveMap.value=n}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(n){this.uniforms.shadeColorFactor.value=n}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(n){this.uniforms.shadeMultiplyTexture.value=n}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(n){this.uniforms.shadingShiftFactor.value=n}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(n){this.uniforms.shadingShiftTexture.value=n}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(n){this.uniforms.shadingShiftTextureScale.value=n}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(n){this.uniforms.shadingToonyFactor.value=n}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(n){this.uniforms.giEqualizationFactor.value=n}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(n){this.uniforms.matcapFactor.value=n}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(n){this.uniforms.matcapTexture.value=n}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(n){this.uniforms.parametricRimColorFactor.value=n}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(n){this.uniforms.rimMultiplyTexture.value=n}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(n){this.uniforms.rimLightingMixFactor.value=n}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(n){this.uniforms.parametricRimFresnelPowerFactor.value=n}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(n){this.uniforms.parametricRimLiftFactor.value=n}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(n){this.uniforms.outlineWidthMultiplyTexture.value=n}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(n){this.uniforms.outlineWidthFactor.value=n}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(n){this.uniforms.outlineColorFactor.value=n}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(n){this.uniforms.outlineLightingMixFactor.value=n}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(n){this.uniforms.uvAnimationMaskTexture.value=n}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(n){this.uniforms.uvAnimationScrollXOffset.value=n}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(n){this.uniforms.uvAnimationScrollYOffset.value=n}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(n){this.uniforms.uvAnimationRotationPhase.value=n}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(n){this._ignoreVertexColor=n,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(n){this._v0CompatShade=n,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(n){this._debugMode=n,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(n){this._outlineWidthMode=n,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(n){this._isOutline=n,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(n){this._uploadUniformsWorkaround(),this._updateUVAnimation(n)}copy(n){return super.copy(n),this.map=n.map,this.normalMap=n.normalMap,this.emissiveMap=n.emissiveMap,this.shadeMultiplyTexture=n.shadeMultiplyTexture,this.shadingShiftTexture=n.shadingShiftTexture,this.matcapTexture=n.matcapTexture,this.rimMultiplyTexture=n.rimMultiplyTexture,this.outlineWidthMultiplyTexture=n.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=n.uvAnimationMaskTexture,this.normalMapType=n.normalMapType,this.uvAnimationScrollXSpeedFactor=n.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=n.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=n.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=n.ignoreVertexColor,this.v0CompatShade=n.v0CompatShade,this.debugMode=n.debugMode,this.outlineWidthMode=n.outlineWidthMode,this.isOutline=n.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(n){this.uniforms.uvAnimationScrollXOffset.value+=n*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=n*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=n*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){let n=parseInt("160",10),e=this.outlineWidthMultiplyTexture!==null,t=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:n,OUTLINE:this._isOutline,MTOON_USE_UV:e||t,MTOON_UVS_VERTEX_ONLY:e&&!t,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode==="normal",DEBUG_LITSHADERATE:this._debugMode==="litShadeRate",DEBUG_UV:this._debugMode==="uv",OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===cm.ScreenCoordinates}}_updateTextureMatrix(n,e){n.value&&(n.value.matrixAutoUpdate&&n.value.updateMatrix(),e.value.copy(n.value.matrix))}},cT=new Set(["1.0","1.0-beta"]),Bm=class ml{get name(){return ml.EXTENSION_NAME}constructor(e,t={}){var i,s,r,o;this.parser=e,this.materialType=(i=t.materialType)!=null?i:lT,this.renderOrderOffset=(s=t.renderOrderOffset)!=null?s:0,this.v0CompatShade=(r=t.v0CompatShade)!=null?r:!1,this.debugMode=(o=t.debugMode)!=null?o:"none",this._mToonMaterialSet=new Set}beforeRoot(){return Us(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(e){return Us(this,null,function*(){e.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(e){return this._getMToonExtension(e)?this.materialType:null}extendMaterialParams(e,t){let i=this._getMToonExtension(e);return i?this._extendMaterialParams(i,t):null}loadMesh(e){return Us(this,null,function*(){var t;let i=this.parser,r=(t=i.json.meshes)==null?void 0:t[e];if(r==null)throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${e}] of glTF but the mesh doesn't exist`);let o=r.primitives,a=yield i.loadMesh(e);if(o.length===1){let l=a,c=o[0].material;c!=null&&this._setupPrimitive(l,c)}else{let l=a;for(let c=0;c<o.length;c++){let h=l.children[c],u=o[c].material;u!=null&&this._setupPrimitive(h,u)}}return a})}_removeUnlitExtensionIfMToonExists(){let i=this.parser.json.materials;i==null||i.map((s,r)=>{var o;this._getMToonExtension(r)&&((o=s.extensions)!=null&&o.KHR_materials_unlit)&&delete s.extensions.KHR_materials_unlit})}_getMToonExtension(e){var t,i;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(i=o.extensions)==null?void 0:i[ml.EXTENSION_NAME];if(a==null)return;let l=a.specVersion;if(!cT.has(l)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${ml.EXTENSION_NAME} specVersion "${l}"`);return}return a}_extendMaterialParams(e,t){return Us(this,null,function*(){var i;delete t.metalness,delete t.roughness;let s=new iT(this.parser,t);s.assignPrimitive("transparentWithZWrite",e.transparentWithZWrite),s.assignColor("shadeColorFactor",e.shadeColorFactor),s.assignTexture("shadeMultiplyTexture",e.shadeMultiplyTexture,!0),s.assignPrimitive("shadingShiftFactor",e.shadingShiftFactor),s.assignTexture("shadingShiftTexture",e.shadingShiftTexture,!0),s.assignPrimitive("shadingShiftTextureScale",(i=e.shadingShiftTexture)==null?void 0:i.scale),s.assignPrimitive("shadingToonyFactor",e.shadingToonyFactor),s.assignPrimitive("giEqualizationFactor",e.giEqualizationFactor),s.assignColor("matcapFactor",e.matcapFactor),s.assignTexture("matcapTexture",e.matcapTexture,!0),s.assignColor("parametricRimColorFactor",e.parametricRimColorFactor),s.assignTexture("rimMultiplyTexture",e.rimMultiplyTexture,!0),s.assignPrimitive("rimLightingMixFactor",e.rimLightingMixFactor),s.assignPrimitive("parametricRimFresnelPowerFactor",e.parametricRimFresnelPowerFactor),s.assignPrimitive("parametricRimLiftFactor",e.parametricRimLiftFactor),s.assignPrimitive("outlineWidthMode",e.outlineWidthMode),s.assignPrimitive("outlineWidthFactor",e.outlineWidthFactor),s.assignTexture("outlineWidthMultiplyTexture",e.outlineWidthMultiplyTexture,!1),s.assignColor("outlineColorFactor",e.outlineColorFactor),s.assignPrimitive("outlineLightingMixFactor",e.outlineLightingMixFactor),s.assignTexture("uvAnimationMaskTexture",e.uvAnimationMaskTexture,!1),s.assignPrimitive("uvAnimationScrollXSpeedFactor",e.uvAnimationScrollXSpeedFactor),s.assignPrimitive("uvAnimationScrollYSpeedFactor",e.uvAnimationScrollYSpeedFactor),s.assignPrimitive("uvAnimationRotationSpeedFactor",e.uvAnimationRotationSpeedFactor),s.assignPrimitive("v0CompatShade",this.v0CompatShade),s.assignPrimitive("debugMode",this.debugMode),yield s.pending})}_setupPrimitive(e,t){let i=this._getMToonExtension(t);if(i){let s=this._parseRenderOrder(i);e.renderOrder=s+this.renderOrderOffset,this._generateOutline(e),this._addToMaterialSet(e);return}}_shouldGenerateOutline(e){return typeof e.outlineWidthMode=="string"&&e.outlineWidthMode!=="none"&&typeof e.outlineWidthFactor=="number"&&e.outlineWidthFactor>0}_generateOutline(e){let t=e.material;if(!(t instanceof sn)||!this._shouldGenerateOutline(t))return;e.material=[t];let i=t.clone();i.name+=" (Outline)",i.isOutline=!0,i.side=Ft,e.material.push(i);let s=e.geometry,r=s.index?s.index.count:s.attributes.position.count/3;s.addGroup(0,r,0),s.addGroup(0,r,1)}_addToMaterialSet(e){let t=e.material,i=new Set;Array.isArray(t)?t.forEach(s=>i.add(s)):i.add(t);for(let s of i)this._mToonMaterialSet.add(s)}_parseRenderOrder(e){var t;return(e.transparentWithZWrite?0:19)+((t=e.renderQueueOffsetNumber)!=null?t:0)}};Bm.EXTENSION_NAME="VRMC_materials_mtoon";hT=Bm,uT=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),Fm=class Eu{get name(){return Eu.EXTENSION_NAME}constructor(e){this.parser=e}extendMaterialParams(e,t){return uT(this,null,function*(){let i=this._getHDREmissiveMultiplierExtension(e);if(i==null)return;console.warn("VRMMaterialsHDREmissiveMultiplierLoaderPlugin: `VRMC_materials_hdr_emissiveMultiplier` is archived. Use `KHR_materials_emissive_strength` instead.");let s=i.emissiveMultiplier;t.emissiveIntensity=s})}_getHDREmissiveMultiplierExtension(e){var t,i;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`VRMMaterialsHDREmissiveMultiplierLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(i=o.extensions)==null?void 0:i[Eu.EXTENSION_NAME];if(a!=null)return a}};Fm.EXTENSION_NAME="VRMC_materials_hdr_emissiveMultiplier";dT=Fm,fT=Object.defineProperty,pT=Object.defineProperties,mT=Object.getOwnPropertyDescriptors,hm=Object.getOwnPropertySymbols,gT=Object.prototype.hasOwnProperty,_T=Object.prototype.propertyIsEnumerable,um=(n,e,t)=>e in n?fT(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,ai=(n,e)=>{for(var t in e||(e={}))gT.call(e,t)&&um(n,t,e[t]);if(hm)for(var t of hm(e))_T.call(e,t)&&um(n,t,e[t]);return n},dm=(n,e)=>pT(n,mT(e)),xT=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())});vT=class{get name(){return"VRMMaterialsV0CompatPlugin"}constructor(n){var e;this.parser=n,this._renderQueueMapTransparent=new Map,this._renderQueueMapTransparentZWrite=new Map;let t=this.parser.json;t.extensionsUsed=(e=t.extensionsUsed)!=null?e:[],t.extensionsUsed.indexOf("KHR_texture_transform")===-1&&t.extensionsUsed.push("KHR_texture_transform")}beforeRoot(){return xT(this,null,function*(){var n;let e=this.parser.json,t=(n=e.extensions)==null?void 0:n.VRM,i=t==null?void 0:t.materialProperties;i&&(this._populateRenderQueueMap(i),i.forEach((s,r)=>{var o,a;let l=(o=e.materials)==null?void 0:o[r];if(l==null){console.warn(`VRMMaterialsV0CompatPlugin: Attempt to use materials[${r}] of glTF but the material doesn't exist`);return}if(s.shader==="VRM/MToon"){let c=this._parseV0MToonProperties(s,l);e.materials[r]=c}else if((a=s.shader)!=null&&a.startsWith("VRM/Unlit")){let c=this._parseV0UnlitProperties(s,l);e.materials[r]=c}else s.shader==="VRM_USE_GLTFSHADER"||console.warn(`VRMMaterialsV0CompatPlugin: Unknown shader: ${s.shader}`)}))})}_parseV0MToonProperties(n,e){var t,i,s,r,o,a,l,c,h,u,d,f,g,_,m,p,y,x,v,M,w,R,U,T,S,P,H,W,L,O,V,N,F,k,X,ee,re,j,Q,pe,Le,we,ke,Me,le,Oe,I,ce,J,te,K,Ie,ve,A,b;let G=(i=(t=n.keywordMap)==null?void 0:t._ALPHABLEND_ON)!=null?i:!1,oe=((s=n.floatProperties)==null?void 0:s._ZWrite)===1&&G,se=this._v0ParseRenderQueue(n),Ue=(o=(r=n.keywordMap)==null?void 0:r._ALPHATEST_ON)!=null?o:!1,_e=G?"BLEND":Ue?"MASK":"OPAQUE",Ae=Ue?(l=(a=n.floatProperties)==null?void 0:a._Cutoff)!=null?l:.5:void 0,Qe=((h=(c=n.floatProperties)==null?void 0:c._CullMode)!=null?h:2)===0,ne=this._portTextureTransform(n),mt=((d=(u=n.vectorProperties)==null?void 0:u._Color)!=null?d:[1,1,1,1]).map((He,Xe)=>Xe===3?He:Sr(He)),ot=(f=n.textureProperties)==null?void 0:f._MainTex,Je=ot!=null?{index:ot,extensions:ai({},ne)}:void 0,Fe=(_=(g=n.floatProperties)==null?void 0:g._BumpScale)!=null?_:1,Pe=(m=n.textureProperties)==null?void 0:m._BumpMap,tt=Pe!=null?{index:Pe,scale:Fe,extensions:ai({},ne)}:void 0,_t=((y=(p=n.vectorProperties)==null?void 0:p._EmissionColor)!=null?y:[0,0,0,1]).map(Sr),Ct=(x=n.textureProperties)==null?void 0:x._EmissionMap,at=Ct!=null?{index:Ct,extensions:ai({},ne)}:void 0,de=((M=(v=n.vectorProperties)==null?void 0:v._ShadeColor)!=null?M:[.97,.81,.86,1]).map(Sr),D=(w=n.textureProperties)==null?void 0:w._ShadeTexture,ye=D!=null?{index:D,extensions:ai({},ne)}:void 0,me=(U=(R=n.floatProperties)==null?void 0:R._ShadeShift)!=null?U:0,Ge=(S=(T=n.floatProperties)==null?void 0:T._ShadeToony)!=null?S:.9;Ge=ut.lerp(Ge,1,.5+.5*me),me=-me-(1-Ge);let ze=(H=(P=n.floatProperties)==null?void 0:P._IndirectLightIntensity)!=null?H:.1,Et=ze?1-ze:void 0,yt=(W=n.textureProperties)==null?void 0:W._SphereAdd,Vt=yt!=null?[1,1,1]:void 0,tn=yt!=null?{index:yt}:void 0,wt=(O=(L=n.floatProperties)==null?void 0:L._RimLightingMix)!=null?O:0,Jt=(V=n.textureProperties)==null?void 0:V._RimTexture,In=Jt!=null?{index:Jt,extensions:ai({},ne)}:void 0,ko=((F=(N=n.vectorProperties)==null?void 0:N._RimColor)!=null?F:[0,0,0,1]).map(Sr),Ul=(X=(k=n.floatProperties)==null?void 0:k._RimFresnelPower)!=null?X:1,Os=(re=(ee=n.floatProperties)==null?void 0:ee._RimLift)!=null?re:0,zo=["none","worldCoordinates","screenCoordinates"][(Q=(j=n.floatProperties)==null?void 0:j._OutlineWidthMode)!=null?Q:0],Hi=(Le=(pe=n.floatProperties)==null?void 0:pe._OutlineWidth)!=null?Le:0;Hi=.01*Hi;let Or=(we=n.textureProperties)==null?void 0:we._OutlineWidthTexture,Vo=Or!=null?{index:Or,extensions:ai({},ne)}:void 0,Nl=((Me=(ke=n.vectorProperties)==null?void 0:ke._OutlineColor)!=null?Me:[0,0,0]).map(Sr),Dl=((Oe=(le=n.floatProperties)==null?void 0:le._OutlineColorMode)!=null?Oe:0)===1?(ce=(I=n.floatProperties)==null?void 0:I._OutlineLightingMix)!=null?ce:1:0,C=(J=n.textureProperties)==null?void 0:J._UvAnimMaskTexture,z=C!=null?{index:C,extensions:ai({},ne)}:void 0,Z=(K=(te=n.floatProperties)==null?void 0:te._UvAnimScrollX)!=null?K:0,$=(ve=(Ie=n.floatProperties)==null?void 0:Ie._UvAnimScrollY)!=null?ve:0;$!=null&&($=-$);let Y=(b=(A=n.floatProperties)==null?void 0:A._UvAnimRotation)!=null?b:0,Se={specVersion:"1.0",transparentWithZWrite:oe,renderQueueOffsetNumber:se,shadeColorFactor:de,shadeMultiplyTexture:ye,shadingShiftFactor:me,shadingToonyFactor:Ge,giEqualizationFactor:Et,matcapFactor:Vt,matcapTexture:tn,rimLightingMixFactor:wt,rimMultiplyTexture:In,parametricRimColorFactor:ko,parametricRimFresnelPowerFactor:Ul,parametricRimLiftFactor:Os,outlineWidthMode:zo,outlineWidthFactor:Hi,outlineWidthMultiplyTexture:Vo,outlineColorFactor:Nl,outlineLightingMixFactor:Dl,uvAnimationMaskTexture:z,uvAnimationScrollXSpeedFactor:Z,uvAnimationScrollYSpeedFactor:$,uvAnimationRotationSpeedFactor:Y};return dm(ai({},e),{pbrMetallicRoughness:{baseColorFactor:mt,baseColorTexture:Je},normalTexture:tt,emissiveTexture:at,emissiveFactor:_t,alphaMode:_e,alphaCutoff:Ae,doubleSided:Qe,extensions:{VRMC_materials_mtoon:Se}})}_parseV0UnlitProperties(n,e){var t,i,s,r,o;let a=n.shader==="VRM/UnlitTransparentZWrite",l=n.shader==="VRM/UnlitTransparent"||a,c=this._v0ParseRenderQueue(n),h=n.shader==="VRM/UnlitCutout",u=l?"BLEND":h?"MASK":"OPAQUE",d=h?(i=(t=n.floatProperties)==null?void 0:t._Cutoff)!=null?i:.5:void 0,f=this._portTextureTransform(n),g=((r=(s=n.vectorProperties)==null?void 0:s._Color)!=null?r:[1,1,1,1]).map(Sr),_=(o=n.textureProperties)==null?void 0:o._MainTex,m=_!=null?{index:_,extensions:ai({},f)}:void 0,p={specVersion:"1.0",transparentWithZWrite:a,renderQueueOffsetNumber:c,shadeColorFactor:g,shadeMultiplyTexture:m};return dm(ai({},e),{pbrMetallicRoughness:{baseColorFactor:g,baseColorTexture:m},alphaMode:u,alphaCutoff:d,extensions:{VRMC_materials_mtoon:p}})}_portTextureTransform(n){var e,t,i,s,r;let o=(e=n.vectorProperties)==null?void 0:e._MainTex;if(o==null)return{};let a=[(t=o==null?void 0:o[0])!=null?t:0,(i=o==null?void 0:o[1])!=null?i:0],l=[(s=o==null?void 0:o[2])!=null?s:1,(r=o==null?void 0:o[3])!=null?r:1];return a[1]=1-l[1]-a[1],{KHR_texture_transform:{offset:a,scale:l}}}_v0ParseRenderQueue(n){var e,t;let i=n.shader==="VRM/UnlitTransparentZWrite",s=((e=n.keywordMap)==null?void 0:e._ALPHABLEND_ON)!=null||n.shader==="VRM/UnlitTransparent"||i,r=((t=n.floatProperties)==null?void 0:t._ZWrite)===1||i,o=0;if(s){let a=n.renderQueue;a!=null&&(r?o=this._renderQueueMapTransparentZWrite.get(a):o=this._renderQueueMapTransparent.get(a))}return o}_populateRenderQueueMap(n){let e=new Set,t=new Set;n.forEach(i=>{var s,r;let o=i.shader==="VRM/UnlitTransparentZWrite",a=((s=i.keywordMap)==null?void 0:s._ALPHABLEND_ON)!=null||i.shader==="VRM/UnlitTransparent"||o,l=((r=i.floatProperties)==null?void 0:r._ZWrite)===1||o;if(a){let c=i.renderQueue;c!=null&&(l?t.add(c):e.add(c))}}),e.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${e.size} render queues for Transparent materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),t.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${t.size} render queues for TransparentZWrite materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),Array.from(e).sort().forEach((i,s)=>{let r=Math.min(Math.max(s-e.size+1,-9),0);this._renderQueueMapTransparent.set(i,r)}),Array.from(t).sort().forEach((i,s)=>{let r=Math.min(Math.max(s,0),9);this._renderQueueMapTransparentZWrite.set(i,r)})}},fm=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),os=new E,au=class extends Ee{constructor(n){super(),this._attrPosition=new Ne(new Float32Array([0,0,0,0,0,0]),3),this._attrPosition.setUsage(rp);let e=new je;e.setAttribute("position",this._attrPosition);let t=new hn({color:16711935,depthTest:!1,depthWrite:!1});this._line=new $i(e,t),this.add(this._line),this.constraint=n}updateMatrixWorld(n){os.setFromMatrixPosition(this.constraint.destination.matrixWorld),this._attrPosition.setXYZ(0,os.x,os.y,os.z),this.constraint.source&&os.setFromMatrixPosition(this.constraint.source.matrixWorld),this._attrPosition.setXYZ(1,os.x,os.y,os.z),this._attrPosition.needsUpdate=!0,super.updateMatrixWorld(n)}};yT=new E,MT=new E;Su=class{constructor(n,e){this.destination=n,this.source=e,this.weight=1}},wT=new E,TT=new E,ST=new E,bT=new xe,RT=new xe,AT=new xe,CT=class extends Su{get aimAxis(){return this._aimAxis}set aimAxis(n){this._aimAxis=n,this._v3AimAxis.set(n==="PositiveX"?1:n==="NegativeX"?-1:0,n==="PositiveY"?1:n==="NegativeY"?-1:0,n==="PositiveZ"?1:n==="NegativeZ"?-1:0)}get dependencies(){let n=new Set([this.source]);return this.destination.parent&&n.add(this.destination.parent),n}constructor(n,e){super(n,e),this._aimAxis="PositiveX",this._v3AimAxis=new E(1,0,0),this._dstRestQuat=new xe}setInitState(){this._dstRestQuat.copy(this.destination.quaternion)}update(){this.destination.updateWorldMatrix(!0,!1),this.source.updateWorldMatrix(!0,!1);let n=bT.identity(),e=RT.identity();this.destination.parent&&(ET(this.destination.parent.matrixWorld,n),vl(e.copy(n)));let t=wT.copy(this._v3AimAxis).applyQuaternion(this._dstRestQuat).applyQuaternion(n),i=pm(this.source.matrixWorld,TT).sub(pm(this.destination.matrixWorld,ST)).normalize(),s=AT.setFromUnitVectors(t,i).premultiply(e).multiply(n).multiply(this._dstRestQuat);this.destination.quaternion.copy(this._dstRestQuat).slerp(s,this.weight)}};LT=class{constructor(){this._constraints=new Set,this._objectConstraintsMap=new Map}get constraints(){return this._constraints}addConstraint(n){this._constraints.add(n);let e=this._objectConstraintsMap.get(n.destination);e==null&&(e=new Set,this._objectConstraintsMap.set(n.destination,e)),e.add(n)}deleteConstraint(n){this._constraints.delete(n),this._objectConstraintsMap.get(n.destination).delete(n)}setInitState(){let n=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,n,e,i=>i.setInitState())}update(){let n=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,n,e,i=>i.update())}_processConstraint(n,e,t,i){if(t.has(n))return;if(e.has(n))throw new Error("VRMNodeConstraintManager: Circular dependency detected while updating constraints");e.add(n);let s=n.dependencies;for(let r of s)PT(r,o=>{let a=this._objectConstraintsMap.get(o);if(a)for(let l of a)this._processConstraint(l,e,t,i)});i(n),t.add(n)}},IT=new xe,UT=new xe,NT=class extends Su{get dependencies(){return new Set([this.source])}constructor(n,e){super(n,e),this._dstRestQuat=new xe,this._invSrcRestQuat=new xe}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),vl(this._invSrcRestQuat.copy(this.source.quaternion))}update(){let n=IT.copy(this._invSrcRestQuat).multiply(this.source.quaternion),e=UT.copy(this._dstRestQuat).multiply(n);this.destination.quaternion.copy(this._dstRestQuat).slerp(e,this.weight)}},DT=new E,HT=new xe,OT=new xe,BT=class extends Su{get rollAxis(){return this._rollAxis}set rollAxis(n){this._rollAxis=n,this._v3RollAxis.set(n==="X"?1:0,n==="Y"?1:0,n==="Z"?1:0)}get dependencies(){return new Set([this.source])}constructor(n,e){super(n,e),this._rollAxis="X",this._v3RollAxis=new E(1,0,0),this._dstRestQuat=new xe,this._invDstRestQuat=new xe,this._invSrcRestQuatMulDstRestQuat=new xe}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),vl(this._invDstRestQuat.copy(this._dstRestQuat)),vl(this._invSrcRestQuatMulDstRestQuat.copy(this.source.quaternion)).multiply(this._dstRestQuat)}update(){let n=HT.copy(this._invDstRestQuat).multiply(this.source.quaternion).multiply(this._invSrcRestQuatMulDstRestQuat),e=DT.copy(this._v3RollAxis).applyQuaternion(n),i=OT.setFromUnitVectors(e,this._v3RollAxis).premultiply(this._dstRestQuat).multiply(n);this.destination.quaternion.copy(this._dstRestQuat).slerp(i,this.weight)}},FT=new Set(["1.0","1.0-beta"]),km=class Io{get name(){return Io.EXTENSION_NAME}constructor(e,t){this.parser=e,this.helperRoot=t==null?void 0:t.helperRoot}afterRoot(e){return fm(this,null,function*(){e.userData.vrmNodeConstraintManager=yield this._import(e)})}_import(e){return fm(this,null,function*(){var t;let i=this.parser.json;if(!(((t=i.extensionsUsed)==null?void 0:t.indexOf(Io.EXTENSION_NAME))!==-1))return null;let r=new LT,o=yield this.parser.getDependencies("node");return o.forEach((a,l)=>{var c;let h=i.nodes[l],u=(c=h==null?void 0:h.extensions)==null?void 0:c[Io.EXTENSION_NAME];if(u==null)return;let d=u.specVersion;if(!FT.has(d)){console.warn(`VRMNodeConstraintLoaderPlugin: Unknown ${Io.EXTENSION_NAME} specVersion "${d}"`);return}let f=u.constraint;if(f.roll!=null){let g=this._importRollConstraint(a,o,f.roll);r.addConstraint(g)}else if(f.aim!=null){let g=this._importAimConstraint(a,o,f.aim);r.addConstraint(g)}else if(f.rotation!=null){let g=this._importRotationConstraint(a,o,f.rotation);r.addConstraint(g)}}),e.scene.updateMatrixWorld(),r.setInitState(),r})}_importRollConstraint(e,t,i){let{source:s,rollAxis:r,weight:o}=i,a=t[s],l=new BT(e,a);if(r!=null&&(l.rollAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new au(l);this.helperRoot.add(c)}return l}_importAimConstraint(e,t,i){let{source:s,aimAxis:r,weight:o}=i,a=t[s],l=new CT(e,a);if(r!=null&&(l.aimAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new au(l);this.helperRoot.add(c)}return l}_importRotationConstraint(e,t,i){let{source:s,weight:r}=i,o=t[s],a=new NT(e,o);if(r!=null&&(a.weight=r),this.helperRoot){let l=new au(a);this.helperRoot.add(l)}return a}};km.EXTENSION_NAME="VRMC_node_constraint";kT=km,ul=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),bu=class{},lu=new E,Ls=new E,zm=class extends bu{get type(){return"capsule"}constructor(n){var e,t,i,s;super(),this.offset=(e=n==null?void 0:n.offset)!=null?e:new E(0,0,0),this.tail=(t=n==null?void 0:n.tail)!=null?t:new E(0,0,0),this.radius=(i=n==null?void 0:n.radius)!=null?i:0,this.inside=(s=n==null?void 0:n.inside)!=null?s:!1}calculateCollision(n,e,t,i){lu.setFromMatrixPosition(n),Ls.subVectors(this.tail,this.offset).applyMatrix4(n),Ls.sub(lu);let s=Ls.lengthSq();i.copy(e).sub(lu);let r=Ls.dot(i);r<=0||(s<=r||Ls.multiplyScalar(r/s),i.sub(Ls));let o=i.length(),a=this.inside?this.radius-t-o:o-t-this.radius;return a<0&&(i.multiplyScalar(1/o),this.inside&&i.negate()),a}},cu=new E,mm=new qe,Vm=class extends bu{get type(){return"plane"}constructor(n){var e,t;super(),this.offset=(e=n==null?void 0:n.offset)!=null?e:new E(0,0,0),this.normal=(t=n==null?void 0:n.normal)!=null?t:new E(0,0,1)}calculateCollision(n,e,t,i){i.setFromMatrixPosition(n),i.negate().add(e),mm.getNormalMatrix(n),cu.copy(this.normal).applyNormalMatrix(mm).normalize();let s=i.dot(cu)-t;return i.copy(cu),s}},zT=new E,Gm=class extends bu{get type(){return"sphere"}constructor(n){var e,t,i;super(),this.offset=(e=n==null?void 0:n.offset)!=null?e:new E(0,0,0),this.radius=(t=n==null?void 0:n.radius)!=null?t:0,this.inside=(i=n==null?void 0:n.inside)!=null?i:!1}calculateCollision(n,e,t,i){i.subVectors(e,zT.setFromMatrixPosition(n));let s=i.length(),r=this.inside?this.radius-t-s:s-t-this.radius;return r<0&&(i.multiplyScalar(1/s),this.inside&&i.negate()),r}},li=new E,VT=class extends je{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new E,this._currentTail=new E,this._shape=n,this._attrPos=new Ne(new Float32Array(396),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ne(new Uint16Array(264),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0);let t=li.copy(this._shape.tail).divideScalar(this.worldScale);this._currentTail.distanceToSquared(t)>1e-10&&(this._currentTail.copy(t),n=!0),n&&this._buildPosition()}_buildPosition(){li.copy(this._currentTail).sub(this._currentOffset);let n=li.length()/this._currentRadius;for(let i=0;i<=16;i++){let s=i/16*Math.PI;this._attrPos.setXYZ(i,-Math.sin(s),-Math.cos(s),0),this._attrPos.setXYZ(17+i,n+Math.sin(s),Math.cos(s),0),this._attrPos.setXYZ(34+i,-Math.sin(s),0,-Math.cos(s)),this._attrPos.setXYZ(51+i,n+Math.sin(s),0,Math.cos(s))}for(let i=0;i<32;i++){let s=i/16*Math.PI;this._attrPos.setXYZ(68+i,0,Math.sin(s),Math.cos(s)),this._attrPos.setXYZ(100+i,n,Math.sin(s),Math.cos(s))}let e=Math.atan2(li.y,Math.sqrt(li.x*li.x+li.z*li.z)),t=-Math.atan2(li.z,li.x);this.rotateZ(e),this.rotateY(t),this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<34;n++){let e=(n+1)%34;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(68+n*2,34+n,34+e)}for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(136+n*2,68+n,68+e),this._attrIndex.setXY(200+n*2,100+n,100+e)}this._attrIndex.needsUpdate=!0}},GT=class extends je{constructor(n){super(),this.worldScale=1,this._currentOffset=new E,this._currentNormal=new E,this._shape=n,this._attrPos=new Ne(new Float32Array(18),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ne(new Uint16Array(10),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0),this._currentNormal.equals(this._shape.normal)||(this._currentNormal.copy(this._shape.normal),n=!0),n&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,-.5,-.5,0),this._attrPos.setXYZ(1,.5,-.5,0),this._attrPos.setXYZ(2,.5,.5,0),this._attrPos.setXYZ(3,-.5,.5,0),this._attrPos.setXYZ(4,0,0,0),this._attrPos.setXYZ(5,0,0,.25),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this.lookAt(this._currentNormal),this._attrPos.needsUpdate=!0}_buildIndex(){this._attrIndex.setXY(0,0,1),this._attrIndex.setXY(2,1,2),this._attrIndex.setXY(4,2,3),this._attrIndex.setXY(6,3,0),this._attrIndex.setXY(8,4,5),this._attrIndex.needsUpdate=!0}},WT=class extends je{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new E,this._shape=n,this._attrPos=new Ne(new Float32Array(288),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ne(new Uint16Array(192),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.needsUpdate=!0}},XT=new E,hu=class extends Ee{constructor(n){if(super(),this.matrixAutoUpdate=!1,this.collider=n,this.collider.shape instanceof Gm)this._geometry=new WT(this.collider.shape);else if(this.collider.shape instanceof zm)this._geometry=new VT(this.collider.shape);else if(this.collider.shape instanceof Vm)this._geometry=new GT(this.collider.shape);else throw new Error("VRMSpringBoneColliderHelper: Unknown collider shape type detected");let e=new hn({color:16711935,depthTest:!1,depthWrite:!1});this._line=new Pn(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.collider.updateWorldMatrix(!0,!1),this.matrix.copy(this.collider.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=XT.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(n)}},qT=class extends je{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentTail=new E,this._springBone=n,this._attrPos=new Ne(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ne(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._springBone.settings.hitRadius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentTail.equals(this._springBone.initialLocalChildPosition)||(this._currentTail.copy(this._springBone.initialLocalChildPosition),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},YT=new E,jT=class extends Ee{constructor(n){super(),this.matrixAutoUpdate=!1,this.springBone=n,this._geometry=new qT(this.springBone);let e=new hn({color:16776960,depthTest:!1,depthWrite:!1});this._line=new Pn(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.springBone.bone.updateWorldMatrix(!0,!1),this.matrix.copy(this.springBone.bone.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=YT.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(n)}},ZT=new E(1,0,0),$T=new E(0,1,0),JT=new E(0,-1,0),uu=new xe,Ru=class{get internalTotalRotationCache(){return this._totalRotationCache}constructor(){this.rotation=new xe,this._totalRotationCache=new xe,this._totalRotationInvCache=new xe}internalPrecalcRotation(n,e){e.equals(JT)?uu.setFromAxisAngle(ZT,Math.PI):uu.setFromUnitVectors($T,e),this._totalRotationCache.copy(n).multiply(uu).multiply(this.rotation),this._totalRotationInvCache.copy(this._totalRotationCache).invert()}},KT=Math.sqrt(Number.EPSILON),Wm=class extends Ru{constructor(n){var e,t;super(),this.angle=ut.clamp((e=n==null?void 0:n.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=n==null?void 0:n.rotation)!=null?t:new xe}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=Math.cos(this.angle),t=!1;if(n.y<e){t=!0;let i=1-n.y*n.y;if(i<KT)n.x=0,n.z=Math.sqrt(1-e*e);else{let s=Math.sqrt((1-e*e)/i);n.x*=s,n.z*=s}n.y=e}return n.applyQuaternion(this._totalRotationCache),t}},gl=4,xn=4*gl,QT=class extends je{constructor(n){super(),this._limit=n,this._currentAngle=n.angle,this._attrPos=new Ne(new Float32Array(3*(xn+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ne(new Uint16Array(2*(xn+4)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,n=!0),n&&this._buildPosition()}_buildPosition(){let n=Math.cos(this._currentAngle),e=Math.sin(this._currentAngle);for(let t=0;t<xn;t++){let i=2*Math.PI*(t/xn);this._attrPos.setXYZ(t,e*Math.cos(i),n,e*Math.sin(i))}this._attrPos.setXYZ(xn,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<xn;n++){let e=(n+1)%xn;this._attrIndex.setXY(n*2,n,e)}this._attrIndex.setXY(xn*2,xn,0),this._attrIndex.setXY(xn*2+2,xn,gl),this._attrIndex.setXY(xn*2+4,xn,2*gl),this._attrIndex.setXY(xn*2+6,xn,3*gl),this._attrIndex.needsUpdate=!0}},eS=Math.sqrt(Number.EPSILON),Xm=class extends Ru{constructor(n){var e,t;super(),this.angle=ut.clamp((e=n==null?void 0:n.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=n==null?void 0:n.rotation)!=null?t:new xe}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=!1,t=n.y*n.y+n.z*n.z;if(t<eS)e=!0,n.set(0,1,0);else{if(n.x!==0){e=!0;let s=1/Math.sqrt(t);n.set(0,n.y*s,n.z*s)}let i=Math.cos(this.angle);if(n.y<i){e=!0;let s=Math.sqrt(1-i*i),r=n.z<0?-1:1;n.y=i,n.z=s*r}}return n.applyQuaternion(this._totalRotationCache),e}},Zn=17,tS=class extends je{constructor(n){super(),this._limit=n,this._currentAngle=n.angle,this._attrPos=new Ne(new Float32Array(3*(Zn+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ne(new Uint16Array(2*(Zn+1)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<Zn;n++){let e=this._currentAngle*(2*(n/(Zn-1))-1);this._attrPos.setXYZ(n,0,Math.cos(e),Math.sin(e))}this._attrPos.setXYZ(Zn,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<Zn-1;n++)this._attrIndex.setXY(n*2,n,n+1);this._attrIndex.setXY(Zn*2-2,Zn-1,Zn),this._attrIndex.setXY(Zn*2,Zn,0),this._attrIndex.needsUpdate=!0}},gm=Math.sqrt(Number.EPSILON),qm=class extends Ru{constructor(n){var e,t,i;super(),this.pitch=ut.clamp((e=n==null?void 0:n.pitch)!=null?e:Math.PI,0,Math.PI),this.yaw=ut.clamp((t=n==null?void 0:n.yaw)!=null?t:Math.PI/2,0,Math.PI/2),this.rotation=(i=n==null?void 0:n.rotation)!=null?i:new xe}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=!1,t;n.y<-1+gm?t=Math.PI:Math.abs(n.x)>1-gm?t=0:t=Math.atan2(n.z,n.y);let i=Math.asin(ut.clamp(n.x,-1,1));Math.abs(t)>this.pitch&&(e=!0,t=this.pitch*Math.sign(t)),Math.abs(i)>this.yaw&&(e=!0,i=this.yaw*Math.sign(i));let s=Math.cos(i),r=Math.sin(i);return n.set(r,s*Math.cos(t),s*Math.sin(t)),n.applyQuaternion(this._totalRotationCache),e}},Ze=17,nS=class extends je{constructor(n){super(),this._limit=n,this._currentPitch=n.pitch,this._currentYaw=n.yaw,this._attrPos=new Ne(new Float32Array(3*(Ze+4*(Ze-1)+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ne(new Uint16Array(2*(5*(Ze-1)+6)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentPitch!==this._limit.pitch&&(this._currentPitch=this._limit.pitch,n=!0),this._currentYaw!==this._limit.yaw&&(this._currentYaw=this._limit.yaw,n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<Ze;n++){let e=this._currentPitch*(2*(n/(Ze-1))-1);this._attrPos.setXYZ(n,0,Math.cos(e),Math.sin(e))}{let n=Math.cos(this._currentYaw),e=Math.sin(this._currentYaw);for(let t=0;t<Ze-1;t++){let i=this._currentPitch*(2*(t/(Ze-1))-1),s=Math.cos(i),r=Math.sin(i);this._attrPos.setXYZ(Ze+t,e,n*s,n*r),this._attrPos.setXYZ(Ze+2*(Ze-1)+t,-e,n*s,-n*r)}}{let n=Math.cos(this._currentPitch),e=Math.sin(this._currentPitch);for(let t=0;t<Ze-1;t++){let i=this._currentYaw*(2*(t/(Ze-1))-1),s=Math.cos(i),r=Math.sin(i);this._attrPos.setXYZ(Ze+Ze-1+t,-r,s*n,s*e),this._attrPos.setXYZ(Ze+3*(Ze-1)+t,r,s*n,-s*e)}}this._attrPos.setXYZ(Ze+4*(Ze-1),0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<Ze-1;n++)this._attrIndex.setXY(n*2,n,n+1);for(let n=0;n<4*(Ze-1);n++){let e=(n+1)%(4*(Ze-1));this._attrIndex.setXY(2*(Ze-1+n),Ze+n,Ze+e)}this._attrIndex.setXY(2*(5*(Ze-1)),Ze+4*(Ze-1),0),this._attrIndex.setXY(2*(5*(Ze-1)+1),Ze+4*(Ze-1),Ze-1),this._attrIndex.setXY(2*(5*(Ze-1)+2),Ze+4*(Ze-1),Ze),this._attrIndex.setXY(2*(5*(Ze-1)+3),Ze+4*(Ze-1),Ze+(Ze-1)),this._attrIndex.setXY(2*(5*(Ze-1)+4),Ze+4*(Ze-1),Ze+2*(Ze-1)),this._attrIndex.setXY(2*(5*(Ze-1)+5),Ze+4*(Ze-1),Ze+3*(Ze-1)),this._attrIndex.needsUpdate=!0}},_m=new E,xm=new E,du=class extends Ee{constructor(n,e){if(super(),this.matrixAutoUpdate=!1,this.limit=n,this.joint=e,this.limit instanceof Wm)this._geometry=new QT(this.limit);else if(this.limit instanceof Xm)this._geometry=new tS(this.limit);else if(this.limit instanceof qm)this._geometry=new nS(this.limit);else throw new Error("VRMSpringBoneLimitHelper: Unknown limit type detected");let t=new hn({color:65535,depthTest:!1,depthWrite:!1});this._line=new Pn(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.joint.bone.updateWorldMatrix(!0,!1),this.joint.bone.getWorldPosition(_m),xm.setScalar(.5*this.joint.worldSpaceBoneLength),this.matrix.compose(_m,this.limit.internalTotalRotationCache,xm),this._geometry.update(),super.updateMatrixWorld(n)}},fu=class extends pt{constructor(n){super(),this.colliderMatrix=new Be,this.shape=n}updateWorldMatrix(n,e){super.updateWorldMatrix(n,e),iS(this.colliderMatrix,this.matrixWorld,this.shape.offset)}};sS=new Be;oS=class{constructor(n){this._inverseCache=new Be,this._shouldUpdateInverse=!0,this.matrix=n;let e={set:(t,i,s)=>(this._shouldUpdateInverse=!0,t[i]=s,!0)};this._originalElements=n.elements,n.elements=new Proxy(n.elements,e)}get inverse(){return this._shouldUpdateInverse&&(rS(this._inverseCache.copy(this.matrix)),this._shouldUpdateInverse=!1),this._inverseCache}revert(){this.matrix.elements=this._originalElements}},aS=new E,lS=new E;pu=new Be,br=new E,Po=new E,dl=new xe,mu=new Be,vm=new Be,Lo=new E,Is=new E,hS=class{constructor(n,e,t={},i=[]){this._currentTail=new E,this._prevTail=new E,this._boneAxis=new E,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new Be,this._initialLocalRotation=new xe,this._initialLocalChildPosition=new E;var s,r,o,a,l,c;this.bone=n,this.bone.matrixAutoUpdate=!1,this.child=e,this.settings={hitRadius:(s=t.hitRadius)!=null?s:0,stiffness:(r=t.stiffness)!=null?r:1,gravityPower:(o=t.gravityPower)!=null?o:0,gravityDir:(l=(a=t.gravityDir)==null?void 0:a.clone())!=null?l:new E(0,-1,0),dragForce:(c=t.dragForce)!=null?c:.4},this.limit=null,this.colliderGroups=i}get worldSpaceBoneLength(){return this._worldSpaceBoneLength}get dependencies(){let n=new Set,e=this.bone.parent;e&&n.add(e);for(let t=0;t<this.colliderGroups.length;t++)for(let i=0;i<this.colliderGroups[t].colliders.length;i++)n.add(this.colliderGroups[t].colliders[i]);return n}get center(){return this._center}set center(n){var e;(e=this._center)!=null&&e.userData.inverseCacheProxy&&(this._center.userData.inverseCacheProxy.revert(),delete this._center.userData.inverseCacheProxy),this._center=n,this._center&&(this._center.userData.inverseCacheProxy||(this._center.userData.inverseCacheProxy=new oS(this._center.matrixWorld)))}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:pu}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);let n=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(n),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);let n=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(n),this._prevTail.copy(this._currentTail)}update(n){var e;if(n<=0)return;this._calcWorldSpaceBoneLength(),mu.copy(this._parentMatrixWorld).multiply(this._initialLocalMatrix),vm.copy(mu).invert(),Lo.setFromMatrixPosition(this.bone.matrixWorld),this.limit&&(this.bone.parent?cS(this.bone.parent,dl):dl.identity(),dl.multiply(this._initialLocalRotation).normalize(),this.limit.internalPrecalcRotation(dl,this._boneAxis));let t=Po.copy(this._boneAxis).transformDirection(mu);Is.copy(this._currentTail).add(br.subVectors(this._currentTail,this._prevTail).multiplyScalar(1-this.settings.dragForce)).applyMatrix4(this._getMatrixCenterToWorld()).addScaledVector(t,this.settings.stiffness*n).addScaledVector(this.settings.gravityDir,this.settings.gravityPower*n),Is.sub(Lo).normalize(),(e=this.limit)==null||e.calculateLimit(Is),Is.multiplyScalar(this._worldSpaceBoneLength).add(Lo),this._collision(Is),this._prevTail.copy(this._currentTail),this._currentTail.copy(Is).applyMatrix4(this._getMatrixWorldToCenter()),this.bone.quaternion.setFromUnitVectors(this._boneAxis,br.copy(Is).applyMatrix4(vm).normalize()).premultiply(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(n){var e;for(let t=0;t<this.colliderGroups.length;t++)for(let i=0;i<this.colliderGroups[t].colliders.length;i++){let s=this.colliderGroups[t].colliders[i],r=s.shape.calculateCollision(s.colliderMatrix,n,this.settings.hitRadius,br);r<0&&(n.addScaledVector(br,-r),n.sub(Lo).normalize(),(e=this.limit)==null||e.calculateLimit(n),n.multiplyScalar(this._worldSpaceBoneLength).add(Lo))}}_calcWorldSpaceBoneLength(){br.setFromMatrixPosition(this.bone.matrixWorld),this.child?Po.setFromMatrixPosition(this.child.matrixWorld):(Po.copy(this._initialLocalChildPosition),Po.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=br.sub(Po).length()}_getMatrixCenterToWorld(){return this._center?this._center.matrixWorld:pu}_getMatrixWorldToCenter(){return this._center?this._center.userData.inverseCacheProxy.inverse:pu}};ym=class{constructor(){this._joints=new Set,this._sortedJoints=[],this._hasWarnedCircularDependency=!1,this._ancestors=[],this._objectSpringBonesMap=new Map,this._isSortedJointsDirty=!1,this._relevantChildrenUpdated=this._relevantChildrenUpdated.bind(this)}get joints(){return this._joints}get springBones(){return console.warn("VRMSpringBoneManager: springBones is deprecated. use joints instead."),this._joints}get colliderGroups(){let n=new Set;return this._joints.forEach(e=>{e.colliderGroups.forEach(t=>{n.add(t)})}),Array.from(n)}get colliders(){let n=new Set;return this.colliderGroups.forEach(e=>{e.colliders.forEach(t=>{n.add(t)})}),Array.from(n)}addJoint(n){this._joints.add(n);let e=this._objectSpringBonesMap.get(n.bone);e==null&&(e=new Set,this._objectSpringBonesMap.set(n.bone,e)),e.add(n),this._isSortedJointsDirty=!0}addSpringBone(n){console.warn("VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead."),this.addJoint(n)}deleteJoint(n){this._joints.delete(n),this._objectSpringBonesMap.get(n.bone).delete(n),this._isSortedJointsDirty=!0}deleteSpringBone(n){console.warn("VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead."),this.deleteJoint(n)}setInitState(){this._sortJoints();for(let n=0;n<this._sortedJoints.length;n++){let e=this._sortedJoints[n];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.setInitState()}}reset(){this._sortJoints();for(let n=0;n<this._sortedJoints.length;n++){let e=this._sortedJoints[n];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.reset()}}update(n){this._sortJoints();for(let e=0;e<this._ancestors.length;e++)this._ancestors[e].updateWorldMatrix(e===0,!1);for(let e=0;e<this._sortedJoints.length;e++){let t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.update(n),wu(t.bone,this._relevantChildrenUpdated)}}_sortJoints(){if(!this._isSortedJointsDirty)return;let n=[],e=new Set,t=new Set,i=new Set;for(let r of this._joints)this._insertJointSort(r,e,t,n,i);this._sortedJoints=n;let s=dS(i);this._ancestors=[],s&&(this._ancestors.push(s),wu(s,r=>{var o,a;return((a=(o=this._objectSpringBonesMap.get(r))==null?void 0:o.size)!=null?a:0)>0?!0:(this._ancestors.push(r),!1)})),this._isSortedJointsDirty=!1}_insertJointSort(n,e,t,i,s){if(t.has(n))return;if(e.has(n)){this._hasWarnedCircularDependency||(console.warn("VRMSpringBoneManager: Circular dependency detected"),this._hasWarnedCircularDependency=!0);return}e.add(n);let r=n.dependencies;for(let o of r){let a=!1,l=null;uS(o,c=>{let h=this._objectSpringBonesMap.get(c);if(h)for(let u of h)a=!0,this._insertJointSort(u,e,t,i,s);else a||(l=c)}),l&&s.add(l)}i.push(n),t.add(n)}_relevantChildrenUpdated(n){var e,t;return((t=(e=this._objectSpringBonesMap.get(n))==null?void 0:e.size)!=null?t:0)>0?!0:(n.updateWorldMatrix(!1,!1),!1)}},Mm="VRMC_springBone_extended_collider",gu="VRMC_springBone_limit",fS=new Set(["1.0","1.0-beta"]),pS=new Set(["1.0"]),mS=new Set(["1.0","1.0-draft"]),Ym=class Ar{get name(){return Ar.EXTENSION_NAME}constructor(e,t){var i,s;this.parser=e,this.jointHelperRoot=t==null?void 0:t.jointHelperRoot,this.colliderHelperRoot=t==null?void 0:t.colliderHelperRoot,this.limitHelperRoot=t==null?void 0:t.limitHelperRoot,this.useExtendedColliders=(i=t==null?void 0:t.useExtendedColliders)!=null?i:!0,this.useLimits=(s=t==null?void 0:t.useLimits)!=null?s:!0}afterRoot(e){return ul(this,null,function*(){e.userData.vrmSpringBoneManager=yield this._import(e)})}_import(e){return ul(this,null,function*(){let t=yield this._v1Import(e);if(t!=null)return t;let i=yield this._v0Import(e);return i!=null?i:null})}_v1Import(e){return ul(this,null,function*(){var t,i,s,r,o;let a=e.parser.json;if(!(((t=a.extensionsUsed)==null?void 0:t.indexOf(Ar.EXTENSION_NAME))!==-1))return null;let c=new ym,h=yield e.parser.getDependencies("node"),u=(i=a.extensions)==null?void 0:i[Ar.EXTENSION_NAME];if(!u)return null;let d=u.specVersion;if(!fS.has(d))return console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Ar.EXTENSION_NAME} specVersion "${d}"`),null;let f=(s=u.colliders)==null?void 0:s.map((_,m)=>{var p,y,x,v,M,w,R,U,T,S,P,H,W,L,O;let V=h[_.node];if(V==null)return console.warn(`VRMSpringBoneLoaderPlugin: The collider #${m} attempted to reference a node #${_.node} but not found. Skipping the collider`),null;let N=_.shape,F=(p=_.extensions)==null?void 0:p[Mm];if(this.useExtendedColliders&&F!=null){let k=F.specVersion;if(!pS.has(k))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Mm} specVersion "${k}". Fallbacking to the ${Ar.EXTENSION_NAME} definition`);else{let X=F.shape;if(X.sphere)return this._importSphereCollider(V,{offset:new E().fromArray((y=X.sphere.offset)!=null?y:[0,0,0]),radius:(x=X.sphere.radius)!=null?x:0,inside:(v=X.sphere.inside)!=null?v:!1});if(X.capsule)return this._importCapsuleCollider(V,{offset:new E().fromArray((M=X.capsule.offset)!=null?M:[0,0,0]),radius:(w=X.capsule.radius)!=null?w:0,tail:new E().fromArray((R=X.capsule.tail)!=null?R:[0,0,0]),inside:(U=X.capsule.inside)!=null?U:!1});if(X.plane)return this._importPlaneCollider(V,{offset:new E().fromArray((T=X.plane.offset)!=null?T:[0,0,0]),normal:new E().fromArray((S=X.plane.normal)!=null?S:[0,0,1])})}}if(N.sphere)return this._importSphereCollider(V,{offset:new E().fromArray((P=N.sphere.offset)!=null?P:[0,0,0]),radius:(H=N.sphere.radius)!=null?H:0,inside:!1});if(N.capsule)return this._importCapsuleCollider(V,{offset:new E().fromArray((W=N.capsule.offset)!=null?W:[0,0,0]),radius:(L=N.capsule.radius)!=null?L:0,tail:new E().fromArray((O=N.capsule.tail)!=null?O:[0,0,0]),inside:!1});console.warn(`VRMSpringBoneLoaderPlugin: The collider #${m} has no valid shape. Skipping the collider`)}),g=(r=u.colliderGroups)==null?void 0:r.map((_,m)=>{var p;return{colliders:((p=_.colliders)!=null?p:[]).map(x=>{let v=f==null?void 0:f[x];return v==null?(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${m} attempted to reference a collider #${x} but not found. Skipping the collider`),null):v}).filter(x=>x!=null),name:_.name}});return(o=u.springs)==null||o.forEach((_,m)=>{var p;let y=_.joints;if(y==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring #${m} has no joints. Skipping the spring`);return}let x=(p=_.colliderGroups)==null?void 0:p.map(w=>{let R=g==null?void 0:g[w];return R==null?(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${m} attempted to reference a collider group #${w} but not found. Skipping the collider group`),null):R}).filter(w=>w!=null),v=_.center!=null?h[_.center]:void 0,M;y.forEach(w=>{if(M){let R=M.node,U=h[R],T=w.node,S=h[T],P={hitRadius:M.hitRadius,dragForce:M.dragForce,gravityPower:M.gravityPower,stiffness:M.stiffness,gravityDir:M.gravityDir!=null?new E().fromArray(M.gravityDir):void 0},H=this._importJoint(U,S,P,x);v&&(H.center=v);let W=this._tryImportLimitFromSchema(H,M);W&&(H.limit=W),c.addJoint(H)}M=w})}),c.setInitState(),c})}_v0Import(e){return ul(this,null,function*(){var t,i,s;let r=e.parser.json;if(!(((t=r.extensionsUsed)==null?void 0:t.indexOf("VRM"))!==-1))return null;let a=(i=r.extensions)==null?void 0:i.VRM,l=a==null?void 0:a.secondaryAnimation;if(!l)return null;let c=l==null?void 0:l.boneGroups;if(!c)return null;let h=new ym,u=yield e.parser.getDependencies("node"),d=(s=l.colliderGroups)==null?void 0:s.map((f,g)=>{var _;let m=u[f.node];return m==null?(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${g} attempted to reference a node #${f.node} but not found. Skipping the collider group`),null):{colliders:((_=f.colliders)!=null?_:[]).map((y,x)=>{var v,M,w;let R=new E(0,0,0);return y.offset&&R.set((v=y.offset.x)!=null?v:0,(M=y.offset.y)!=null?M:0,y.offset.z?-y.offset.z:0),this._importSphereCollider(m,{offset:R,radius:(w=y.radius)!=null?w:0,inside:!1})})}});return c==null||c.forEach((f,g)=>{let _=f.bones;_&&_.forEach(m=>{var p,y,x,v;let M=u[m];if(M==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring bone group #${g} attempted to reference a node #${m} but not found. Skipping the node`);return}let w=new E;f.gravityDir?w.set((p=f.gravityDir.x)!=null?p:0,(y=f.gravityDir.y)!=null?y:0,(x=f.gravityDir.z)!=null?x:0):w.set(0,-1,0);let R=f.center!=null?u[f.center]:void 0,U={hitRadius:f.hitRadius,dragForce:f.dragForce,gravityPower:f.gravityPower,stiffness:f.stiffiness,gravityDir:w},T=(v=f.colliderGroups)==null?void 0:v.map(S=>{let P=d==null?void 0:d[S];return P==null?(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${g} attempted to reference a collider group #${S} but not found. Skipping the collider group`),null):P}).filter(S=>S!=null);M.traverse(S=>{var P;let H=(P=S.children[0])!=null?P:null,W=this._importJoint(S,H,U,T);R&&(W.center=R),h.addJoint(W)})})}),e.scene.updateMatrixWorld(),h.setInitState(),h})}_importJoint(e,t,i,s){let r=new hS(e,t,i,s);if(this.jointHelperRoot){let o=new jT(r);this.jointHelperRoot.add(o),o.renderOrder=this.jointHelperRoot.renderOrder}return r}_importSphereCollider(e,t){let i=new Gm(t),s=new fu(i);if(e.add(s),this.colliderHelperRoot){let r=new hu(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importCapsuleCollider(e,t){let i=new zm(t),s=new fu(i);if(e.add(s),this.colliderHelperRoot){let r=new hu(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importPlaneCollider(e,t){let i=new Vm(t),s=new fu(i);if(e.add(s),this.colliderHelperRoot){let r=new hu(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importLimitCone(e,t){let i=new Wm(t);if(this.limitHelperRoot){let s=new du(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_importLimitHinge(e,t){let i=new Xm(t);if(this.limitHelperRoot){let s=new du(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_importLimitSpherical(e,t){let i=new qm(t);if(this.limitHelperRoot){let s=new du(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_tryImportLimitFromSchema(e,t){var i,s,r,o;if(!this.useLimits)return;let a=(i=t.extensions)==null?void 0:i[gu];if(a!=null){let l=a.specVersion;if(!mS.has(l))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${gu} specVersion "${l}". Ignoring the limit`);else{l==="1.0-draft"&&console.warn(`VRMSpringBoneLoaderPlugin: Using a draft spec version of ${gu}: 1.0-draft. Some behaviors may be different. Consider updating the model file.`);let c=a.limit;if(c.cone)return this._importLimitCone(e,{angle:c.cone.angle,rotation:new xe().fromArray((s=c.cone.rotation)!=null?s:[0,0,0,1])});if(c.hinge)return this._importLimitHinge(e,{angle:c.hinge.angle,rotation:new xe().fromArray((r=c.hinge.rotation)!=null?r:[0,0,0,1])});if(c.spherical)return this._importLimitSpherical(e,{pitch:c.spherical.pitch,yaw:c.spherical.yaw,rotation:new xe().fromArray((o=c.spherical.rotation)!=null?o:[0,0,0,1])});console.warn("VRMSpringBoneLoaderPlugin: Unknown limit type. Ignoring the limit");return}}}};Ym.EXTENSION_NAME="VRMC_springBone";gS=Ym,jm=class{get name(){return"VRMLoaderPlugin"}constructor(n,e){var t,i,s,r,o,a,l,c,h,u;this.parser=n;let d=e==null?void 0:e.helperRoot,f=e==null?void 0:e.autoUpdateHumanBones;this.expressionPlugin=(t=e==null?void 0:e.expressionPlugin)!=null?t:new Ew(n),this.firstPersonPlugin=(i=e==null?void 0:e.firstPersonPlugin)!=null?i:new Tw(n),this.humanoidPlugin=(s=e==null?void 0:e.humanoidPlugin)!=null?s:new Lw(n,{helperRoot:d,autoUpdateHumanBones:f}),this.lookAtPlugin=(r=e==null?void 0:e.lookAtPlugin)!=null?r:new qw(n,{helperRoot:d}),this.metaPlugin=(o=e==null?void 0:e.metaPlugin)!=null?o:new Zw(n),this.mtoonMaterialPlugin=(a=e==null?void 0:e.mtoonMaterialPlugin)!=null?a:new hT(n),this.materialsHDREmissiveMultiplierPlugin=(l=e==null?void 0:e.materialsHDREmissiveMultiplierPlugin)!=null?l:new dT(n),this.materialsV0CompatPlugin=(c=e==null?void 0:e.materialsV0CompatPlugin)!=null?c:new vT(n),this.springBonePlugin=(h=e==null?void 0:e.springBonePlugin)!=null?h:new gS(n,{colliderHelperRoot:d,jointHelperRoot:d}),this.nodeConstraintPlugin=(u=e==null?void 0:e.nodeConstraintPlugin)!=null?u:new kT(n,{helperRoot:d})}beforeRoot(){return ll(this,null,function*(){yield this.materialsV0CompatPlugin.beforeRoot(),yield this.mtoonMaterialPlugin.beforeRoot()})}loadMesh(n){return ll(this,null,function*(){return yield this.mtoonMaterialPlugin.loadMesh(n)})}getMaterialType(n){let e=this.mtoonMaterialPlugin.getMaterialType(n);return e!=null?e:null}extendMaterialParams(n,e){return ll(this,null,function*(){yield this.materialsHDREmissiveMultiplierPlugin.extendMaterialParams(n,e),yield this.mtoonMaterialPlugin.extendMaterialParams(n,e)})}afterRoot(n){return ll(this,null,function*(){yield this.metaPlugin.afterRoot(n),yield this.humanoidPlugin.afterRoot(n),yield this.expressionPlugin.afterRoot(n),yield this.lookAtPlugin.afterRoot(n),yield this.firstPersonPlugin.afterRoot(n),yield this.springBonePlugin.afterRoot(n),yield this.nodeConstraintPlugin.afterRoot(n),yield this.mtoonMaterialPlugin.afterRoot(n);let e=n.userData.vrmMeta,t=n.userData.vrmHumanoid;if(e&&t){let i=new Jw({scene:n.scene,expressionManager:n.userData.vrmExpressionManager,firstPerson:n.userData.vrmFirstPerson,humanoid:t,lookAt:n.userData.vrmLookAt,meta:e,materials:n.userData.vrmMToonMaterials,springBoneManager:n.userData.vrmSpringBoneManager,nodeConstraintManager:n.userData.vrmNodeConstraintManager});n.userData.vrm=i}})}};_u=class{constructor(){this._objectIndexMap=new Map,this._index=0}get(n){return this._objectIndexMap.get(n)}getOrCreate(n){let e=this._objectIndexMap.get(n);return e==null&&(e=this._index,this._objectIndexMap.set(n,e),this._index++),e}};Ii=class{constructor(){}};Ii.combineMorphs=xS;Ii.combineSkeletons=vS;Ii.deepDispose=AS;Ii.removeUnnecessaryJoints=CS;Ii.removeUnnecessaryVertices=BS;Ii.rotateVRM0=FS;});function Jm(n){let e=new Map,t=new Map,i=n.clone();return Km(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Km(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Km(n.children[i],e.children[i],t)}var Qm=Nn(()=>{});function t0(n="./assets/HairSample_Male.vrm"){return new Promise((e,t)=>{let i=new ol;i.register(s=>new jm(s)),i.load(n,s=>{let r=s.userData.vrm;Ii.removeUnnecessaryJoints(r.scene),Ii.rotateVRM0(r),r.scene.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.frustumCulled=!1)}),as.ready=!0,as.scene=r.scene,as.vrm=r,as.waiters.forEach(o=>o(r.scene)),as.waiters.length=0,e(r)},void 0,t)})}function e0(n,e){for(let[t,i]of Object.entries(zS)){let s=e[t];s!=null&&Object.keys(n).forEach(r=>{i.some(o=>r.includes(o))&&n[r].color.setHex(s)})}}function Au(n={}){if(!as.scene)return null;let e=Jm(as.scene),t={};e.traverse(o=>{if(!o.isMesh)return;let a=Array.isArray(o.material)?o.material:[o.material];o.material=Array.isArray(o.material)?a.map(c=>c.clone()):a[0].clone(),(Array.isArray(o.material)?o.material:[o.material]).forEach(c=>{c.name&&(t[c.name]=c)}),o.castShadow=!0,o.frustumCulled=!1});let i={};e.traverse(o=>{o.isBone&&(i[o.name]=o)});let s=new Map;return Object.values(i).forEach(o=>s.set(o,o.quaternion.clone())),e0(t,n),{root:e,bones:i,rest:s,mats:t,vrm:as.vrm,applyLook:o=>e0(t,o),byName:o=>i[kS[o]]}}var kS,as,zS,n0=Nn(()=>{Op();$m();Qm();kS={hips:"J_Bip_C_Hips",spine:"J_Bip_C_Spine",chest:"J_Bip_C_Chest",upperChest:"J_Bip_C_UpperChest",neck:"J_Bip_C_Neck",head:"J_Bip_C_Head",leftShoulder:"J_Bip_L_Shoulder",rightShoulder:"J_Bip_R_Shoulder",leftUpperArm:"J_Bip_L_UpperArm",rightUpperArm:"J_Bip_R_UpperArm",leftLowerArm:"J_Bip_L_LowerArm",rightLowerArm:"J_Bip_R_LowerArm",leftHand:"J_Bip_L_Hand",rightHand:"J_Bip_R_Hand",leftUpperLeg:"J_Bip_L_UpperLeg",rightUpperLeg:"J_Bip_R_UpperLeg",leftLowerLeg:"J_Bip_L_LowerLeg",rightLowerLeg:"J_Bip_R_LowerLeg",leftFoot:"J_Bip_L_Foot",rightFoot:"J_Bip_R_Foot"},as={ready:!1,scene:null,waiters:[]};zS={hair:["Hair"],tops:["Tops"],bottoms:["Bottoms"],shoes:["Shoes"],iris:["EyeIris"],skin:["Face_00_SKIN","Body_00_SKIN"]}});function Uo(n){n.rest.forEach((e,t)=>t.quaternion.copy(e))}function st(n,e,t,i){if(!i)return;let s=n.byName?n.byName(e):n.bones[e];if(!s)return;let r=n.rest.get(s);i0.copy(t).applyQuaternion(VS.copy(r).invert()).normalize(),s.quaternion.multiply(new xe().setFromAxisAngle(i0,i))}function No(n,e=1.25){st(n,"leftUpperArm",it.z,e),st(n,"rightUpperArm",it.z,-e),st(n,"leftLowerArm",it.z,.12),st(n,"rightLowerArm",it.z,-.12)}function s0(n,e,t=0){Uo(n),No(n,1.22);let i=Math.sin(e*1.5+t);return st(n,"chest",it.x,i*.025),st(n,"spine",it.y,Math.sin(e*.5+t)*.05),st(n,"head",it.y,Math.sin(e*.6+t)*.16),st(n,"head",it.x,Math.sin(e*.9+t)*.04),st(n,"leftUpperArm",it.x,Math.sin(e*1.1+t)*.05),st(n,"rightUpperArm",it.x,-Math.sin(e*1.1+t)*.05),0}function r0(n,e,t=1){Uo(n),No(n,1.2);let i=Math.sin(e),s=Math.cos(e);return st(n,"leftUpperLeg",it.x,-i*.55*t),st(n,"rightUpperLeg",it.x,i*.55*t),st(n,"leftLowerLeg",it.x,Math.max(0,i)*.55*t),st(n,"rightLowerLeg",it.x,Math.max(0,-i)*.55*t),st(n,"leftFoot",it.x,-Math.max(0,i)*.25*t),st(n,"rightFoot",it.x,-Math.max(0,-i)*.25*t),st(n,"leftUpperArm",it.x,i*.42*t),st(n,"rightUpperArm",it.x,-i*.42*t),st(n,"leftLowerArm",it.x,-.15-Math.max(0,i)*.25),st(n,"rightLowerArm",it.x,-.15-Math.max(0,-i)*.25),st(n,"chest",it.y,i*.08*t),st(n,"hips",it.z,s*.03*t),Math.abs(Math.sin(e))*.035*t}function o0(n,e){Uo(n),No(n,1.05);let t=Math.sin(e);return st(n,"leftUpperLeg",it.x,-t*.95),st(n,"rightUpperLeg",it.x,t*.95),st(n,"leftLowerLeg",it.x,Math.max(0,t)*1.15),st(n,"rightLowerLeg",it.x,Math.max(0,-t)*1.15),st(n,"leftUpperArm",it.x,t*.8),st(n,"rightUpperArm",it.x,-t*.8),st(n,"leftLowerArm",it.x,-.9),st(n,"rightLowerArm",it.x,-.9),st(n,"spine",it.x,.16),st(n,"chest",it.y,t*.12),Math.abs(Math.sin(e))*.06}function a0(n,e){Uo(n),No(n,1.15);let t=Math.min(1,e/.3),i=e<.3?0:Math.min(1,(e-.3)/.35)*(1-Math.max(0,(e-.65)/.35));return st(n,"chest",it.y,t*.35-i*.55),st(n,"rightUpperArm",it.x,-1.45*i+t*.2),st(n,"rightLowerArm",it.x,-.9*(1-i)*t),st(n,"leftUpperArm",it.x,.5*i),st(n,"leftLowerArm",it.x,-.7),0}function l0(n,e){Uo(n),No(n,1);let t=Math.min(1,e/.5);return st(n,"leftUpperArm",it.x,-1.1*t),st(n,"rightUpperArm",it.x,-1.1*t),st(n,"leftLowerArm",it.x,-.8*t),st(n,"rightLowerArm",it.x,-.8*t),st(n,"chest",it.x,-.05*t),0}var it,VS,i0,c0=Nn(()=>{be();it={x:new E(1,0,0),y:new E(0,1,0),z:new E(0,0,1)},VS=new xe,i0=new E});var d0={};dg(d0,{createActor:()=>$t,preloadVrm:()=>XS,registerActorBackend:()=>Pu,setInkViewport:()=>Lu});function Pu(n,e){Cu[n]=e}function GS(n,e){let t=e.headband!==void 0?e.headband:n.headband!==!1,i=Rp({...n,headband:t});return{kind:"primitives",root:i.root,parts:i.parts,materials:i.materials,dispose(){i.root.parent&&i.root.parent.remove(i.root)}}}function h0(n=WS){if(!El.promise){window.__vrmState="loading";let e=performance.now();El.promise=t0(n).then(t=>(El.avatar=Au({}),window.__vrmState="ok "+Math.round(performance.now()-e)+"ms",t)).catch(t=>{throw window.__vrmState="fail: "+(t&&t.message?t.message:String(t)),t})}return El.promise}function XS(n){return h0(n)}function Lu(n,e){n>0&&e>0&&u0.uViewport.value.set(n,e)}function YS(n,e){var i,s;let t=(r,o,a)=>{r in n&&(n[r]=a),o in n&&(n[o]=a)};t("shadingToony","shadingToonyFactor",(i=e.toony)!=null?i:.98),t("shadingShift","shadingShiftFactor",(s=e.shift)!=null?s:-.05),t("rimLightingMix","rimLightingMixFactor",0),n.needsUpdate=!0}function jS(n,e,t,i,s={}){var o;let r=(a,l)=>{n.map&&(n.map=null,n.needsUpdate=!0),n.color&&n.color.copy&&n.color.copy(new he(a)),wl(n,new he(l))};if(/tops/i.test(e))r(t.tops,i.tops);else if(/bottoms/i.test(e))r(t.bottoms,i.bottoms);else if(/hair/i.test(e)){let a=s.hair;a!=null?(n.map&&n.map.image?(n.map=ZS(n.map),n.needsUpdate=!0):n.map&&(n.map=null,n.needsUpdate=!0),n.color&&n.color.setHex&&n.color.setHex(a),wl(n,new he((o=s.shadeHair)!=null?o:$S(a,.74)))):n.color&&wl(n,n.color.clone().multiplyScalar(.68))}else/skin|body|face|arm|leg/i.test(e)&&n.color&&wl(n,n.color.clone().multiplyScalar(.82))}function ZS(n){if(n.__white)return n.__white;let e=n.image,t=e.width||e.videoWidth||256,i=e.height||e.videoHeight||256,s=document.createElement("canvas");s.width=t,s.height=i;let r=s.getContext("2d");r.drawImage(e,0,0,t,i),r.globalCompositeOperation="source-in",r.fillStyle="#ffffff",r.fillRect(0,0,t,i);let o=new Ki(s);return o.flipY=n.flipY,o.wrapS=n.wrapS,o.wrapT=n.wrapT,o.colorSpace=n.colorSpace,o.needsUpdate=!0,n.__white=o,o}function $S(n,e){return new he(n).multiplyScalar(e).getHex()}function JS(n,e){var a,l,c,h;let t=e.outline!==!1,i=e.dress||{},s={tops:(a=i.tops)!=null?a:14507802,bottoms:(l=i.bottoms)!=null?l:2764605},r={tops:(c=i.shadeTops)!=null?c:12077071,bottoms:(h=i.shadeBottoms)!=null?h:2501692},o=[];if(n.traverse(u=>{if(!u.isMesh)return;u.castShadow=!1,u.frustumCulled=!1;let d=Array.isArray(u.material)?u.material:[u.material];if(d.every(g=>g&&/Outline/i.test(g.name||""))){u.visible=!1;return}d.forEach(g=>{g&&g.isMToonMaterial&&(YS(g,e),jS(g,g.name||"",s,r,i))}),o.push(u)}),t)for(let u of o){if(!u.isSkinnedMesh||!u.visible)continue;let d=new Zi(u.geometry,qS);d.bind(u.skeleton,u.bindMatrix),d.frustumCulled=!1,d.renderOrder=1,u.parent.add(d)}}function KS(n,e){let t=new Ee,i={kind:"vrm",stoop:e.stoop||0,headYaw:0,root:t,parts:null,rig:null,ready:!1,tick(){},play(s,r,o={}){var u,d,f;let a=this.rig;if(!a)return;let l=window.__freezeClip;if(l&&l.name){Sh(this,l.name,0,{local:l.local||0});return}let c=Sh(this,s,r,o);window.__poseSrc||(window.__poseSrc={}),window.__poseSrc[s]=c?"clip":"proc",c||(s==="idle"?s0(a,r,o.seed||0):s==="walk"?r0(a,r,(u=o.amount)!=null?u:1):s==="run"?o0(a,r):s==="punch"?a0(a,(d=o.k)!=null?d:0):s==="cast"&&l0(a,(f=o.k)!=null?f:0));let h=a.bones&&a.bones.J_Bip_C_Head;if(h&&(h.rotation.x+=.1),this.headYaw&&(h.rotation.y+=this.headYaw),this.stoop){let g=a.bones&&a.bones.J_Bip_C_Spine,_=a.bones&&a.bones.J_Bip_C_Chest;g&&(g.rotation.x+=this.stoop*.55),_&&(_.rotation.x+=this.stoop*.45),h&&(h.rotation.x+=this.stoop*.18)}},dispose(){t.parent&&t.parent.remove(t)}};return h0(e.url).then(()=>{var o;let s=Au(n||{});if(!s)return;let r=s.root;r.scale.setScalar((o=e.scale)!=null?o:.92),r.rotation.y=0,JS(r,e),t.add(r),i.rig=s,i.ready=!0,e.onReady&&e.onReady(i)}).catch(s=>{console.warn("vrm backend failed",s),e.onFail&&e.onFail(s)}),i}function $t(n,e={}){let t=e.backend||"primitives",s=(Cu[t]||Cu.primitives)(n,e);return s.backendName=t,s}var Cu,WS,El,u0,qS,wl,Tl=Nn(()=>{be();bh();bo();n0();c0();Cu={};Pu("primitives",GS);WS="./assets/HairSample_Male.vrm",El={promise:null,avatar:null};u0={uPx:{value:1.9},uViewport:{value:new ie(844,390)},uColor:{value:new he(1774352)}},qS=new Cn({uniforms:u0,vertexShader:`
    #include <common>
    #include <skinning_pars_vertex>
    uniform float uPx;
    uniform vec2 uViewport;
    void main(){
      #include <beginnormal_vertex>
      #include <skinbase_vertex>
      #include <skinnormal_vertex>
      #include <begin_vertex>
      #include <skinning_vertex>
      #include <project_vertex>
      vec3 nView = normalize(mat3(modelViewMatrix) * normalize(objectNormal));
      vec2 dir = (projectionMatrix * vec4(nView, 0.0)).xy;
      float len = length(dir);
      dir = len > 1e-5 ? dir / len : vec2(0.0);
      gl_Position.xy += dir * (2.0 * uPx / uViewport) * gl_Position.w;
    }`,fragmentShader:"uniform vec3 uColor; void main(){ gl_FragColor = vec4(uColor, 1.0); }",side:Ft});wl=(n,e)=>{for(let t of["shadeColorFactor","shadeColor"])n[t]&&n[t].copy&&n[t].copy(e)};Pu("vrm",KS)});be();bo();Tl();var St=n=>n/60,g0={light1:{startup:St(6),active:St(4),recovery:St(10),damage:34,hitstun:St(20),reach:1.9,arc:1.1,chain:"light2",chainAt:[St(10),St(16)],hitstop:St(4),push:.35},light2:{startup:St(5),active:St(4),recovery:St(11),damage:38,hitstun:St(21),reach:1.95,arc:1.1,chain:"light3",chainAt:[St(11),St(17)],hitstop:St(4),push:.4},light3:{startup:St(7),active:St(5),recovery:St(18),damage:52,hitstun:St(30),reach:2,arc:1.2,chain:null,chainAt:[0,0],hitstop:St(6),push:1.1,launch:!0},launcher:{startup:St(9),active:St(5),recovery:St(22),damage:46,hitstun:St(34),reach:2.1,arc:1,chain:null,chainAt:[0,0],hitstop:St(6),push:.8,launch:!0}},Wt={hpMax:1e3,chakraMax:100,chakraRegen:9,subCharges:2,subRecharge:7,subWindowFrom:St(0),subWindowTo:St(30),subCost:25,subBehind:2.2,ultimateCost:100,ultimateDamage:240,ultimateLength:2.6,guardChip:.18,moveSpeed:3.2,hitstopScale:1};function f0(n,e,t={}){var i,s,r,o,a;return{id:n,side:e,hp:(i=t.hp)!=null?i:Wt.hpMax,hpMax:Wt.hpMax,chakra:(s=t.chakra)!=null?s:20,chakraMax:Wt.chakraMax,pos:{x:(r=t.x)!=null?r:0,z:(o=t.z)!=null?o:0},facing:(a=t.facing)!=null?a:0,action:{kind:"idle",t:0,move:null,hit:!1,connected:!1},comboStep:0,subCharges:Wt.subCharges,subTimer:0,guarding:!1,invuln:0,hitstun:0,hitstop:0,launched:!1}}function _0(n={}){var t,i;let e={state:"fight",t:0,timer:(t=n.timer)!=null?t:99,a:f0("player","player",{x:-2.4,facing:Math.PI/2,chakra:(i=n.chakra)!=null?i:20}),b:f0("enemy","enemy",{x:2.4,facing:-Math.PI/2}),events:[],ultimate:null,winner:null};return e.emit=(s,r={})=>{e.events.push({type:s,...r})},e.drain=()=>e.events.splice(0,e.events.length),e.tick=(s,r,o)=>{if(s=Math.min(s,.05),e.state==="ko")return;if(Math.max(e.a.hitstop,e.b.hitstop)>0){e.a.hitstop=Math.max(0,e.a.hitstop-s),e.b.hitstop=Math.max(0,e.b.hitstop-s);return}if(e.state==="ultimate"){e.ultimate.t+=s;let l=e.ultimate;if(!l.hit&&l.t>l.hitAt){l.hit=!0;let c=h=>h==="player"?e.a:e.b;x0(e,c(l.by),c(l.target),{damage:Wt.ultimateDamage,hitstun:St(45),push:1.6,launch:!0,hitstop:St(10)},"ultimate")}l.t>=Wt.ultimateLength&&(e.state="fight",e.ultimate=null,e.emit("ultimate:end")),e.t+=s;return}e.t+=s,e.timer=Math.max(0,e.timer-s),m0(e,e.a,r,e.b,s),m0(e,e.b,o,e.a,s),QS(e.a,e.b),p0(e.a,e.b),p0(e.b,e.a);for(let l of[e.a,e.b])l.chakra=Math.min(l.chakraMax,l.chakra+Wt.chakraRegen*s),l.subCharges<Wt.subCharges&&(l.subTimer+=s,l.subTimer>=Wt.subRecharge&&(l.subTimer=0,l.subCharges+=1));(e.a.hp<=0||e.b.hp<=0)&&(e.state="ko",e.winner=e.a.hp<=0?e.b.side:e.a.side,e.emit("ko",{winner:e.winner}))},e.availableUltimate=s=>s.chakra>=Wt.ultimateCost&&e.state==="fight",e}function p0(n,e){if(n.action.kind==="attack"||n.action.kind==="hit"||n.hitstun>0)return;let i=Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z)-n.facing;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;n.facing+=i*.25}function QS(n,e){let t=e.pos.x-n.pos.x,i=e.pos.z-n.pos.z,s=Math.hypot(t,i)||1e-4,r=1.5;if(s<r){let o=(r-s)/2,a=t/s,l=i/s;n.pos.x-=a*o,n.pos.z-=l*o,e.pos.x+=a*o,e.pos.z+=l*o}}function eb(n,e,t){let i=e.pos.x-n.pos.x,s=e.pos.z-n.pos.z;if(Math.hypot(i,s)>t.reach)return!1;let a=Math.atan2(i,s)-n.facing;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;return Math.abs(a)<=t.arc/2+.25}function Iu(n,e,t){let i=g0[t];e.action={kind:"attack",t:0,move:t,hit:!1,connected:!1},e.comboStep=t.startsWith("light")?Number(t.slice(-1)):0,n.emit("attack",{who:e.side,move:t})}function x0(n,e,t,i,s="move"){let r=t.guarding&&!i.launch,o=Math.round(i.damage*(r?Wt.guardChip:1));if(t.hp=Math.max(0,t.hp-o),t.hitstop=i.hitstop||0,e.hitstop=i.hitstop||0,!r){t.hitstun=Math.max(t.hitstun,i.hitstun),t.action={kind:"hit",t:0,move:null,hit:!1,connected:!1},t.launched=!!i.launch;let a=t.pos.x-e.pos.x,l=t.pos.z-e.pos.z,c=Math.hypot(a,l)||1;t.pos.x+=a/c*(i.push||0),t.pos.z+=l/c*(i.push||0),t.chakra=Math.min(t.chakraMax,t.chakra+6)}e.chakra=Math.min(e.chakraMax,e.chakra+7),n.emit("hit",{who:e.side,target:t.side,damage:o,guarded:r,tag:s,launch:!!i.launch})}function tb(n,e,t){if(e.subCharges<=0||e.hitstun<=Wt.subWindowFrom||e.hitstun>Wt.subWindowTo||e.chakra<Wt.subCost)return!1;e.subCharges-=1,e.chakra-=Wt.subCost,e.hitstun=0,e.invuln=.45,e.action={kind:"sub",t:0,move:null,hit:!1,connected:!1};let i=t.facing+Math.PI;return e.pos.x=t.pos.x+Math.sin(i)*Wt.subBehind,e.pos.z=t.pos.z+Math.cos(i)*Wt.subBehind,e.facing=Math.atan2(t.pos.x-e.pos.x,t.pos.z-e.pos.z),t.action.connected=!0,n.emit("substitute",{who:e.side,attacker:t.side}),!0}function m0(n,e,t,i,s){let r=t||{};if(e.invuln=Math.max(0,e.invuln-s),e.hitstun>0&&(e.hitstun=Math.max(0,e.hitstun-s)),e.hitstun>0||e.action.kind==="hit"){if(r.substitute&&tb(n,e,i))return;e.hitstun<=0&&e.action.kind==="hit"&&(e.action={kind:"idle",t:0,move:null,hit:!1,connected:!1});return}if(r.ultimate&&n.state==="fight"&&e.chakra>=Wt.ultimateCost){e.chakra=0,n.state="ultimate",n.ultimate={by:e.side,target:i.side,t:0,hit:!1,hitAt:.9},e.action={kind:"ultimate",t:0,move:null,hit:!1,connected:!1},n.emit("ultimate:start",{who:e.side,target:i.side});return}if(e.guarding=!!r.guard&&e.action.kind!=="attack",e.action.kind==="attack"){let c=g0[e.action.move],h=e.action.t+=s,u=c.startup,d=c.startup+c.active,f=d+c.recovery;if(!e.action.hit&&h>=u&&h<=d&&eb(e,i,c)&&i.invuln<=0&&(e.action.hit=!0,x0(n,e,i,c)),c.chain&&h>=c.chainAt[0]&&h<=c.chainAt[1]&&r.attack){Iu(n,e,c.chain);return}h>=f&&(e.action={kind:"idle",t:0,move:null,hit:!1,connected:!1},e.comboStep=0);return}if(e.action.kind==="sub"){e.action.t+=s,e.action.t>.35&&(e.action={kind:"idle",t:0,move:null,hit:!1,connected:!1});return}if(r.attack){Iu(n,e,e.comboStep>=1&&e.comboStep<3?`light${e.comboStep+1}`:"light1");return}if(r.launcher){Iu(n,e,"launcher");return}let o=r.move&&r.move.x||0,a=r.move&&r.move.z||0,l=Math.min(1,Math.hypot(o,a));if(l>.12&&!e.guarding){let c=Wt.moveSpeed*l*s;e.pos.x+=o*c,e.pos.z+=a*c,e.action={kind:"move",t:0,move:null,hit:!1,connected:!1}}else e.action={kind:e.guarding?"guard":"idle",t:0,move:null,hit:!1,connected:!1}}function v0(n,e,t){let i=t.pos.x-e.pos.x,s=t.pos.z-e.pos.z,r=Math.hypot(i,s),o=Math.atan2(i,s),a=Math.abs((o-e.facing+Math.PI*3)%(Math.PI*2)-Math.PI)<.9,l={move:{x:0,z:0},attack:!1,launcher:!1,guard:!1,substitute:!1,ultimate:!1};if(e.hitstun>0)return l.substitute=e.subCharges>0&&Math.random()<.06,l;if(n.state==="fight"&&e.chakra>=Wt.ultimateCost&&r<3.4&&Math.random()<.02)return l.ultimate=!0,l;if(t.action.kind==="attack"&&r<2.4&&Math.random()<.09)return l.guard=!0,l;if(r>2){let c=i/(r||1),h=s/(r||1);return l.move.x=c,l.move.z=h,l}return a&&Math.random()<.16&&(Math.random()<.18?l.launcher=!0:l.attack=!0),l}be();function Cr(){let n=document.createElement("canvas");n.width=64,n.height=256;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"#2f7fd0"),t.addColorStop(.28,"#63a9e2"),t.addColorStop(.44,"#a8d2ef"),t.addColorStop(.5,"#dfeffa"),t.addColorStop(.56,"#eef7fb"),t.addColorStop(.75,"#e4f1f6"),t.addColorStop(1,"#cfe0d6"),e.fillStyle=t,e.fillRect(0,0,64,256);let i=new Ki(n);return i.mapping=io,i.colorSpace=bt,i}function Pr(n,{key:e=16773327,keyIntensity:t=2.4}={}){let i=new Za(14479359,9085034,1.55);n.add(i);let s=new Mn(e,t);s.position.set(3.4,6.2,4.2),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.camera.near=1,s.shadow.camera.far=22,s.shadow.camera.left=-6,s.shadow.camera.right=6,s.shadow.camera.top=6,s.shadow.camera.bottom=-6,s.shadow.bias=-9e-4,s.shadow.normalBias=.02,n.add(s);let r=new on(16767392,6,16,2);r.position.set(-3.2,2.8,-3.4),n.add(r);let o=new on(12575743,4,14,2);return o.position.set(3,1.8,-2.2),n.add(o),{hemi:i,dir:s,rim:r,fill:o}}function y0(n=60,e=5){let t=new je,i=new Float32Array(n*3);for(let o=0;o<n;o++){let a=Math.random()*Math.PI*2,l=Math.pow(Math.random(),.6)*e;i[o*3]=Math.cos(a)*l,i[o*3+1]=Math.random()*3.4+.15,i[o*3+2]=Math.sin(a)*l}t.setAttribute("position",new Ne(i,3));let s=new Ai({color:16777215,size:.06,transparent:!0,opacity:.55,blending:wi,depthWrite:!1}),r=new Ji(t,s);return r.userData.spin=!0,r}function M0(n,e=10){let t=new Ye({color:16777215,transparent:!0,opacity:.92}),i=new Ee;for(let s=0;s<e;s++){let r=new Ee,o=s/e*Math.PI*2+Math.random(),a=55+Math.random()*45;r.position.set(Math.cos(o)*a,24+Math.random()*16,Math.sin(o)*a);let l=3+Math.floor(Math.random()*3);for(let c=0;c<l;c++){let h=3.5+Math.random()*3.5,u=new B(new vt(h,10,8),t);u.position.set((c-l/2)*h*1.15,Math.random()*1.4,Math.random()*2.2),u.scale.y=.55,r.add(u)}i.add(r)}return n.add(i),i}be();Tl();bo();bo();var Lr={neutral:{name:"\u0645\u062D\u0627\u064A\u062F",color:9429929},wind:{name:"\u0631\u064A\u062D",color:10483400},lightning:{name:"\u0628\u0631\u0642",color:10475775},fire:{name:"\u0646\u0627\u0631",color:16747068},water:{name:"\u0645\u0627\u0621",color:4962559},earth:{name:"\u0623\u0631\u0636",color:13081187},wood:{name:"\u062E\u0634\u0628",color:6137210},ice:{name:"\u062C\u0644\u064A\u062F",color:13233407},ink:{name:"\u062D\u0628\u0631",color:7303055},yin:{name:"\u0638\u0644",color:11111648},uchiha:{name:"\u0623\u0648\u062A\u0634\u064A\u0647\u0627",color:14174266}};var wn={rasengan:{name:"\u0631\u0627\u0633\u064A\u0646\u063A\u0627\u0646",element:"wind",cost:30,cooldown:7,fx:"rasengan",power:45,wave:1,free:!0,source:"free",desc:"\u0643\u0648\u0631\u0629 \u0634\u0627\u0643\u0631\u0627 \u0628\u062A\u0644\u0641 \u0641\u064A \u0625\u064A\u062F\u0643\u060C \u0628\u062A\u0636\u0631\u0628 \u0628\u0636\u0631\u0628\u0629 \u0648\u0627\u062D\u062F\u0629 \u0642\u0631\u064A\u0628\u0629."},chidori:{name:"\u0634\u064A\u062F\u0648\u0631\u064A",element:"lightning",cost:30,cooldown:7,fx:"bolt",power:40,wave:1,free:!0,source:"free",desc:"\u0623\u0644\u0641 \u0637\u0627\u0626\u0631 \u0628\u064A\u0635\u064A\u062D \u0641\u064A \u0625\u064A\u062F\u0643. \u0628\u0631\u0642 \u0623\u0632\u0631\u0642 \u0641\u064A \u0643\u0641\u0643 \u0628\u064A\u062A\u0646\u0637\u0637 \u0639\u0644\u0649 \u0627\u0644\u0644\u064A \u0642\u062F\u0627\u0645\u0643."},bunshin:{name:"\u0634\u0627\u062F\u0648 \u0643\u0644\u0648\u0646",element:"yin",cost:25,cooldown:10,fx:"clones",clones:2,power:20,wave:1,free:!0,source:"free",desc:"\u0646\u0633\u062E \u0645\u0646\u0643 \u0628\u062A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u062F\u062E\u0627\u0646 \u0648\u062A\u0642\u0641 \u0645\u0639\u0627\u0643. \u0628\u062A\u0636\u0631\u0628\u0648\u0627 \u0645\u0639 \u0628\u0639\u0636."},henge:{name:"\u062A\u062D\u0648\u0644",element:"neutral",cost:10,cooldown:4,fx:"orb",power:8,wave:2,source:"teacher",teacher:"iruka",req:2,desc:"\u062A\u0627\u062E\u062F \u0634\u0643\u0644 \u062D\u062F \u062A\u0627\u0646\u064A \u0648\u062A\u0644\u062E\u0628\u0637 \u0627\u0644\u062E\u0635\u0645."},kawari:{name:"\u0627\u0633\u062A\u0628\u062F\u0627\u0644",element:"neutral",cost:15,cooldown:6,fx:"orb",power:0,wave:2,source:"teacher",teacher:"iruka",req:4,desc:"\u062A\u0633\u062A\u0628\u062F\u0644 \u0646\u0641\u0633\u0643 \u0628\u062C\u0630\u0639 \u0634\u062C\u0631\u0629 \u0648\u062A\u062A\u0641\u0627\u062F\u0649 \u0627\u0644\u0636\u0631\u0628\u0629."},leaf_whirlwind:{name:"\u0625\u0639\u0635\u0627\u0631 \u0627\u0644\u0648\u0631\u0642\u0629",element:"wind",cost:20,cooldown:5,fx:"wave",power:18,wave:2,source:"teacher",teacher:"lee",req:3,desc:"\u0636\u0631\u0628\u0629 \u0631\u062C\u0644 \u062F\u0648\u0651\u0627\u0631\u0629 \u0645\u0646 \u0627\u0644\u062A\u0627\u064A\u062C\u062A\u0633\u0648 \u0627\u0644\u062E\u0627\u0644\u0635."},chakra_walk:{name:"\u0627\u0644\u0645\u0634\u064A \u0639\u0644\u0649 \u0627\u0644\u0634\u062C\u0631",element:"neutral",cost:12,cooldown:3,fx:"orb",power:0,wave:2,source:"teacher",teacher:"kakashi",req:5,desc:"\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0634\u0627\u0643\u0631\u0627 \u0641\u064A \u0627\u0644\u0642\u062F\u0645\u064A\u0646 \u0648\u0627\u0644\u062A\u062D\u0631\u0643 \u0639\u0644\u0649 \u0623\u064A \u0633\u0637\u062D."},chakra_sphere:{name:"\u0643\u0631\u0629 \u0627\u0644\u0634\u0627\u0643\u0631\u0627",element:"neutral",cost:25,cooldown:5,fx:"orb",power:34,wave:2,source:"scroll",place:"\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629",desc:"\u0634\u0627\u0643\u0631\u0627 \u0628\u062A\u0644\u0641 \u0641\u064A \u0625\u064A\u062F\u0643 \u0644\u062D\u062F \u0645\u0627 \u062A\u0628\u0642\u0649 \u0643\u0648\u0631\u0629."},fireball:{name:"\u063A\u0648\u0643\u0627\u0643\u064A\u0648",element:"fire",cost:20,cooldown:5,fx:"flame",power:28,wave:2,source:"scroll",place:"\u062D\u0627\u0631\u0629 \u0623\u0648\u062A\u0634\u064A\u0647\u0627",desc:"\u0646\u0627\u0631 \u0645\u0646 \u0627\u0644\u0641\u0645 \u0639\u0644\u0649 \u0634\u0643\u0644 \u0643\u0648\u0631\u0629 \u0643\u0628\u064A\u0631\u0629."},shadow_seal:{name:"\u062E\u062A\u0645 \u0627\u0644\u0638\u0644",element:"yin",cost:30,cooldown:8,fx:"wave",power:26,wave:2,source:"scroll",place:"\u063A\u0627\u0628\u0629 \u0627\u0644\u062A\u062F\u0631\u064A\u0628",desc:"\u062E\u062A\u0645 \u0628\u064A\u0642\u0641\u0644 \u062D\u0631\u0643\u0629 \u0627\u0644\u062E\u0635\u0645 \u0644\u062D\u0638\u0629."},multi_shadow_clone:{name:"\u0645\u0648\u0644\u062A\u064A \u0634\u0627\u062F\u0648 \u0643\u0644\u0648\u0646",element:"yin",cost:40,cooldown:14,fx:"clones",clones:5,power:26,wave:3,source:"locked",desc:"\u0639\u0634\u0631\u0627\u062A \u0627\u0644\u0646\u0633\u062E \u0645\u0631\u0629 \u0648\u0627\u062D\u062F\u0629."},clone_jutsu:{name:"\u0627\u0633\u062A\u0646\u0633\u0627\u062E",element:"neutral",cost:18,cooldown:8,fx:"clones",clones:1,power:10,wave:3,source:"locked",desc:"\u0646\u0633\u062E\u0629 \u0639\u0627\u062F\u064A\u0629 \u0645\u0646 \u063A\u064A\u0631 \u0634\u0627\u0643\u0631\u0627 \u0643\u062A\u064A\u0631."},chou_oodama_rasengan:{name:"\u062A\u0634\u0648 \u0623\u0648\u062F\u0627\u0645\u0627 \u0631\u0627\u0633\u064A\u0646\u063A\u0627\u0646",element:"wind",cost:45,cooldown:12,fx:"rasengan",big:!0,power:60,wave:3,source:"locked",desc:"\u0631\u0627\u0633\u064A\u0646\u063A\u0627\u0646 \u0628\u062D\u062C\u0645 \u0623\u0643\u0628\u0631 \u0645\u0646 \u062C\u0633\u0645\u0643."},rasenshuriken:{name:"\u0631\u0627\u0633\u064A\u0646 \u0634\u0648\u0631\u064A\u0643\u0646",element:"wind",cost:55,cooldown:16,fx:null,power:70,wave:3,source:"locked",desc:"\u0643\u0648\u0631\u0629 \u0634\u0627\u0643\u0631\u0627 \u0639\u0644\u0649 \u0634\u0643\u0644 \u0634\u0648\u0631\u064A\u0643\u0646."},daitoppa:{name:"\u062F\u064A\u0627\u062A\u0648\u0628\u0627",element:"wind",cost:22,cooldown:6,fx:null,power:24,wave:3,source:"locked",desc:"\u0639\u0627\u0635\u0641\u0629 \u0631\u064A\u062D \u0645\u0646 \u0627\u0644\u0641\u0645."},chidori_nagashi:{name:"\u062A\u0634\u064A\u062F\u0648\u0631\u064A \u0646\u0627\u062C\u0627\u0634\u064A",element:"lightning",cost:35,cooldown:9,fx:null,power:42,wave:3,source:"locked",desc:"\u0628\u0631\u0642 \u0628\u064A\u0646\u062A\u0634\u0631 \u062D\u0648\u0627\u0644\u064A\u0646 \u062C\u0633\u0645\u0643 \u0643\u0644\u0647."},kirin:{name:"\u0643\u064A\u0631\u064A\u0646",element:"lightning",cost:60,cooldown:18,fx:null,power:80,wave:3,source:"locked",desc:"\u0635\u0627\u0639\u0642\u0629 \u0628\u062A\u0646\u0632\u0644 \u0645\u0646 \u0627\u0644\u0633\u0645\u0627."},jibaku:{name:"\u062C\u064A\u0628\u0627\u0643\u0648",element:"lightning",cost:30,cooldown:8,fx:null,power:34,wave:3,source:"locked",desc:"\u0633\u064A\u0641 \u0628\u0631\u0642 \u0641\u064A \u0625\u064A\u062F\u0643."},katon_endan:{name:"\u0643\u0627\u062A\u0648\u0646 \u0625\u0646\u062F\u0646",element:"fire",cost:26,cooldown:7,fx:null,power:32,wave:3,source:"locked",desc:"\u062D\u0644\u0642\u0629 \u0646\u0627\u0631 \u0628\u062A\u0644\u0641 \u062D\u0648\u0627\u0644\u064A\u0646 \u0627\u0644\u0644\u064A \u0642\u062F\u0627\u0645\u0643."},amaterasu:{name:"\u0623\u0645\u0627\u062A\u064A\u0631\u0627\u0633\u0648",element:"fire",cost:50,cooldown:15,fx:null,power:65,wave:3,source:"locked",desc:"\u0646\u0627\u0631 \u0633\u0648\u062F\u0629 \u0645\u0627\u0628\u062A\u0637\u0641\u064A\u0634."},suiryuudan:{name:"\u0633\u0648\u064A\u0648\u0631\u064A\u0648\u062F\u0627\u0646",element:"water",cost:34,cooldown:9,fx:null,power:44,wave:3,source:"locked",desc:"\u062A\u0646\u064A\u0646 \u0645\u0627\u0621 \u0628\u064A\u0637\u0644\u0639 \u0645\u0646 \u0625\u064A\u062F\u0643."},suidama:{name:"\u0633\u0648\u064A\u062F\u0627\u0645\u0627",element:"water",cost:20,cooldown:5,fx:null,power:22,wave:3,source:"locked",desc:"\u0643\u0648\u0631\u0629 \u0645\u0627\u0621 \u0645\u0636\u063A\u0648\u0637\u0629."},doryuuhedan:{name:"\u062F\u0648\u0631\u064A\u0648\u0647\u062F\u0627\u0646",element:"earth",cost:34,cooldown:9,fx:null,power:42,wave:3,source:"locked",desc:"\u062A\u0646\u064A\u0646 \u0637\u064A\u0646 \u0628\u064A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0623\u0631\u0636."},doryuudan:{name:"\u062F\u0648\u062A\u0633\u0648\u062A\u0633\u0648\u0645\u0648",element:"earth",cost:24,cooldown:7,fx:null,power:26,wave:3,source:"locked",desc:"\u062D\u064A\u0637\u0629 \u0623\u0648 \u0639\u0645\u0648\u062F \u0637\u064A\u0646 \u0628\u064A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0623\u0631\u0636."},mokuton:{name:"\u0645\u0648\u0643\u0648\u062A\u0648\u0646",element:"wood",cost:40,cooldown:12,fx:null,power:50,wave:3,source:"locked",desc:"\u062E\u0634\u0628 \u0628\u064A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0623\u0631\u0636 \u0648\u064A\u0644\u0641 \u0627\u0644\u062E\u0635\u0645."},hyouton:{name:"\u0647\u064A\u0648\u062A\u0648\u0646",element:"ice",cost:38,cooldown:11,fx:null,power:46,wave:3,source:"locked",desc:"\u0645\u0633\u0627\u0645\u064A\u0631 \u062C\u0644\u064A\u062F \u0628\u062A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0623\u0631\u0636."},choujuu_giga:{name:"\u062A\u0634\u0648\u062C\u0648 \u062C\u064A\u0643\u0627",element:"ink",cost:28,cooldown:8,fx:null,power:30,wave:3,source:"locked",desc:"\u0648\u062D\u0648\u0634 \u062D\u0628\u0631 \u0628\u062A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0648\u0631\u0642."},susanoo:{name:"\u0633\u0648\u0633\u0627\u0646\u0648",element:"uchiha",cost:70,cooldown:20,fx:null,power:90,wave:3,source:"locked",desc:"\u0647\u064A\u0643\u0644 \u0636\u062E\u0645 \u0645\u0646 \u0627\u0644\u0634\u0627\u0643\u0631\u0627 \u062D\u0648\u0627\u0644\u064A\u0643."},kamui:{name:"\u0643\u0627\u0645\u0648\u064A",element:"uchiha",cost:45,cooldown:14,fx:null,power:55,wave:3,source:"locked",desc:"\u062F\u0648\u0627\u0645\u0629 \u0628\u062A\u0634\u0641\u0637 \u0627\u0644\u0644\u064A \u0642\u062F\u0627\u0645\u0643 \u0644\u0645\u0643\u0627\u0646 \u062A\u0627\u0646\u064A."},tsukuyomi:{name:"\u062A\u0633\u0648\u0643\u0648\u064A\u0648\u0645\u064A",element:"uchiha",cost:50,cooldown:16,fx:null,power:60,wave:3,source:"locked",desc:"\u062C\u064A\u0646\u062C\u062A\u0633\u0648 \u0628\u064A\u0633\u062D\u0628 \u0627\u0644\u062E\u0635\u0645 \u0644\u0639\u0627\u0644\u0645 \u062A\u0627\u0646\u064A."},kuchiyose:{name:"\u0643\u0648\u062A\u0634\u064A\u0633\u064A \u0646\u0648 \u062C\u062A\u0633\u0648",element:"yin",cost:40,cooldown:14,fx:null,power:48,wave:3,source:"locked",desc:"\u0628\u062A\u0633\u062A\u062F\u0639\u064A \u0645\u062E\u0644\u0648\u0642 \u0636\u062E\u0645."},edo_tensei:{name:"\u0625\u064A\u062F\u0648 \u062A\u064A\u0646\u0633\u064A",element:"yin",cost:65,cooldown:22,fx:null,power:75,wave:3,source:"locked",desc:"\u0628\u062A\u0631\u062C\u0651\u0639 \u0627\u0644\u0645\u0648\u062A\u0649 \u0644\u0644\u062D\u064A\u0627\u0629."}},Uu=Object.keys(wn).filter(n=>wn[n].free),aR=Object.keys(wn).filter(n=>!wn[n].fx);var Ui=[{id:"hokage",name:"\u0647\u064A\u0631\u0648\u0632\u0646 \u0633\u0627\u0631\u0627\u062A\u0648\u0628\u064A",role:"\u0627\u0644\u0647\u0648\u0643\u0627\u062C\u064A \u0627\u0644\u062B\u0627\u0644\u062B",short:"\u0627\u0644\u0647\u0648\u0643\u0627\u062C\u064A",look:{hair:"white",hairStyle:"bowl",outfit:"red",skin:"light",headband:!1,hairScale:1,kageHat:!0},vrm:{scale:.9,stoop:.52,hat:!0,oldFace:!0,dress:{tops:16053744,shadeTops:13226196,bottoms:10691367,shadeBottoms:7608347,hair:15922422,shadeHair:12896978}},pos:[3.4,-8.4],face:-.4,line:"\u0627\u0644\u0645\u0647\u0645\u0627\u062A \u0645\u0634 \u0634\u063A\u0644\u0629\u060C \u062F\u064A \u062E\u062F\u0645\u0629 \u0644\u0644\u0642\u0631\u064A\u0629. \u0627\u0628\u062F\u0623 \u0628\u0627\u0644\u0640 D\u060C \u0648\u0644\u0645\u0627 \u062A\u062B\u0628\u062A \u0646\u0641\u0633\u0643 \u0647\u0641\u062A\u062D\u0644\u0643 \u0627\u0644\u0640 C.",teaches:[]},{id:"iruka",name:"\u0625\u064A\u0631\u0648\u0643\u0627 \u0623\u0648\u0645\u064A\u0646\u0648",role:"\u0645\u0639\u0644\u0651\u0645 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629",short:"\u0625\u064A\u0631\u0648\u0643\u0627",look:{hair:"brown",hairStyle:"spiky",outfit:"navy",skin:"tan",scar:!0,headband:!0,hairScale:1.05},pos:[-11.4,-3.6],face:2.2,line:"\u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0645\u0634 \u0627\u0645\u062A\u062D\u0627\u0646 \u0648\u0627\u062D\u062F\u060C \u062F\u064A \u062A\u062F\u0631\u064A\u0628 \u0643\u0644 \u064A\u0648\u0645. \u0627\u0628\u0642\u0649 \u0647\u0646\u0627 \u0648\u0627\u062A\u0639\u0644\u0645.",teaches:["henge","kawari"]},{id:"naruto",name:"\u0646\u0627\u0631\u0648\u062A\u0648 \u0623\u0648\u0632\u0648\u0645\u0627\u0643\u064A",role:"\u0632\u0645\u064A\u0644 \xB7 \u0645\u0634\u0627\u063A\u0628 \u0627\u0644\u062F\u0641\u0639\u0629",short:"\u0646\u0627\u0631\u0648\u062A\u0648",look:{hair:"gold",hairStyle:"spiky",outfit:"orange",skin:"light",whiskers:!0,headband:!0,hairScale:1.22,hairTilt:[-.12,0,0]},pos:[5.2,1.6],face:-2.3,line:"\u0647\u062A\u0642\u062F\u0651\u0631 \u062A\u0628\u0642\u0649 \u0647\u0648\u0643\u0627\u062C\u064A\u061F \u0623\u0646\u0627 \u0647\u0628\u0642\u0649 \u0647\u0648\u0643\u0627\u062C\u064A! \u0627\u062A\u062D\u062F\u0627\u0643 \u0641\u064A \u062A\u062F\u0631\u064A\u0628.",teaches:[]},{id:"sasuke",name:"\u0633\u0627\u0633\u0643\u064A \u0623\u0648\u062A\u0634\u064A\u0647\u0627",role:"\u0632\u0645\u064A\u0644 \xB7 \u0627\u0644\u0623\u0648\u0644 \u0639\u0644\u0649 \u0627\u0644\u062F\u0641\u0639\u0629",short:"\u0633\u0627\u0633\u0643\u064A",look:{hair:"black",hairStyle:"spiky",outfit:"navy",skin:"light",headband:!0,hairScale:1.14,hairTilt:[.1,0,0],highCollar:!0},pos:[11.2,.4],face:-1.9,line:"\u0645\u0634 \u0643\u0644 \u062D\u0627\u062C\u0629 \u0628\u062A\u062A\u0639\u0644\u0651\u0645 \u0645\u0646 \u0645\u0639\u0644\u0651\u0645. \u0628\u0639\u0636 \u0627\u0644\u062D\u0627\u062C\u0627\u062A \u0628\u062A\u0644\u0627\u0642\u064A\u0647\u0627 \u0644\u0648\u062D\u062F\u0643.",teaches:[]},{id:"sakura",name:"\u0633\u0627\u0643\u0648\u0631\u0627 \u0647\u0627\u0631\u0648\u0646\u0648",role:"\u0632\u0645\u064A\u0644\u0629 \xB7 \u062A\u062D\u0643\u0645 \u0634\u0627\u0643\u0631\u0627 \u062F\u0642\u064A\u0642",short:"\u0633\u0627\u0643\u0648\u0631\u0627",look:{hair:"pink",hairStyle:"long",outfit:"red",skin:"light",headband:!0,hairScale:1.08},pos:[-11.4,-5.2],face:1.4,line:"\u0644\u0648 \u0631\u0643\u0651\u0632\u062A \u0634\u0627\u0643\u0631\u0627\u0643 \u0641\u064A \u0625\u064A\u062F\u0643 \u0645\u0634 \u0647\u062A\u062A\u0628\u0647\u062F\u0644 \u0641\u064A \u0627\u0644\u062A\u0645\u0631\u064A\u0646 \u0632\u064A \u0646\u0627\u0631\u0648\u062A\u0648.",teaches:[]},{id:"shikamaru",name:"\u0634\u064A\u0643\u0627\u0645\u0627\u0631\u0648 \u0646\u0627\u0631\u0627",role:"\u0632\u0645\u064A\u0644 \xB7 \u0623\u0630\u0643\u0649 \u0648\u0627\u062D\u062F \u0641\u064A \u0627\u0644\u062F\u0641\u0639\u0629",short:"\u0634\u064A\u0643\u0627\u0645\u0627\u0631\u0648",look:{hair:"black",hairStyle:"long",outfit:"green",skin:"tan",headband:!0,hairScale:1.02},pos:[-13.2,3.4],face:.4,line:"\u0643\u0644 \u062D\u0627\u062C\u0629 \u0644\u064A\u0647\u0627 \u062E\u0637\u0629. \u062D\u062A\u0649 \u0627\u0644\u062E\u0646\u0627\u0642. \u0628\u0633 \u0645\u0634 \u062F\u0644\u0648\u0642\u062A\u064A\u060C \u0623\u0646\u0627 \u062A\u0639\u0628\u0627\u0646.",teaches:[]},{id:"hinata",name:"\u0647\u064A\u0646\u0627\u062A\u0627 \u0647\u064A\u0648\u063A\u0627",role:"\u0632\u0645\u064A\u0644\u0629 \xB7 \u0639\u064A\u0646 \u0627\u0644\u0647\u064A\u0648\u063A\u0627",short:"\u0647\u064A\u0646\u0627\u062A\u0627",look:{hair:"navy",hairStyle:"long",outfit:"purple",skin:"light",headband:!0,hairScale:1.06},pos:[-5.4,-6.4],face:1.1,line:"\u0623\u0646\u0627... \u0628\u0634\u0648\u0641 \u0627\u0644\u0634\u0627\u0643\u0631\u0627 \u0628\u062A\u0627\u0639\u062A\u0643 \u0648\u0647\u064A \u0628\u062A\u062A\u062D\u0631\u0643. \u0644\u0648 \u0631\u0643\u0651\u0632\u062A \u0647\u062A\u0634\u0648\u0641\u0647\u0627 \u0643\u0645\u0627\u0646.",teaches:[]},{id:"lee",name:"\u0631\u0648\u0643 \u0644\u064A",role:"\u0645\u062F\u0631\u0651\u0628 \u0627\u0644\u062A\u0627\u064A\u062C\u062A\u0633\u0648",short:"\u0631\u0648\u0643 \u0644\u064A",look:{hair:"black",hairStyle:"bowl",outfit:"green",skin:"tan",headband:!0,hairScale:1.04},pos:[14.4,3],face:-2.9,line:"\u0645\u0641\u064A\u0634 \u062C\u062A\u0633\u0648 \u064A\u0639\u0648\u0651\u0636 \u0639\u0646 \u0645\u064A\u0629 \u0636\u0631\u0628\u0629 \u0643\u0644 \u064A\u0648\u0645! \u062A\u0639\u0627\u0644 \u0646\u062F\u0631\u0628.",teaches:["leaf_whirlwind"]},{id:"kakashi",name:"\u0643\u0627\u0643\u0627\u0634\u064A \u0647\u0627\u062A\u0627\u0643\u064A",role:"\u062C\u0648\u0646\u064A\u0646 \xB7 \u0642\u0627\u0626\u062F \u0627\u0644\u0641\u0631\u0642",short:"\u0643\u0627\u0643\u0627\u0634\u064A",look:{hair:"silver",hairStyle:"spiky",outfit:"navy",skin:"light",mask:!0,headband:!0,hairScale:1.26,hairTilt:[-.2,0,.12],bandTilt:.22},pos:[7.6,-6.2],face:-2,line:"\u0627\u0644\u0644\u064A \u0628\u064A\u062A\u0639\u0644\u0645 \u0645\u0646 \u0643\u062A\u0627\u0628 \u0648\u0627\u062D\u062F \u0628\u064A\u0641\u0636\u0644 \u0646\u0633\u062E\u0629 \u0645\u0646 \u0627\u0644\u0643\u062A\u0627\u0628. \u0627\u0644\u0634\u0627\u0643\u0631\u0627 \u0628\u062A\u0627\u0639\u062A\u0643 \u0627\u0646\u062A.",teaches:["chakra_walk"]}];Er();var Ni=(n,e,t)=>n+(e-n)*t;function ci(n,e,t=0){if(!n)return;let i=Math.sin(e*1.6+t);n.body.position.y=i*.012,n.body.rotation.z=Math.sin(e*.7+t)*.02,n.torso.rotation.x=Math.sin(e*1.6+t)*.018,n.headGroup.rotation.y=Math.sin(e*.6+t)*.22,n.headGroup.rotation.z=Math.sin(e*.9+t)*.03,n.armL.rotation.z=.11+i*.02,n.armR.rotation.z=-.11-i*.02,n.armL.rotation.x=Math.sin(e*1.1+t)*.05,n.armR.rotation.x=-Math.sin(e*1.1+t)*.05}function Ir(n,e,t=1){if(!n)return;let i=Math.sin(e),s=Math.cos(e);n.legL.rotation.x=i*.62*t,n.legR.rotation.x=-i*.62*t,n.legL.rotation.z=Math.abs(s)*.03*t,n.legR.rotation.z=-Math.abs(s)*.03*t,n.armL.rotation.x=-i*.5*t,n.armR.rotation.x=i*.5*t,n.armL.rotation.z=.1+Math.abs(s)*.03,n.armR.rotation.z=-.1-Math.abs(s)*.03,n.body.position.y=Math.abs(Math.sin(e))*.035*t,n.body.rotation.y=i*.09*t,n.torso.rotation.z=-i*.04*t,n.headGroup.rotation.y=-i*.06}function Nu(n,e){if(!n)return;let t=Math.sin(e),i=Math.cos(e);n.legL.rotation.x=t*.95,n.legR.rotation.x=-t*.95,n.armL.rotation.x=-t*.85,n.armR.rotation.x=t*.85,n.armL.rotation.z=.16,n.armR.rotation.z=-.16,n.body.position.y=Math.abs(Math.sin(e))*.06,n.body.rotation.x=.18,n.body.rotation.y=t*.12,n.torso.rotation.z=-t*.05,n.headGroup.rotation.x=-.12}function Sl(n,e){if(!n)return;let t=Math.min(1,e/.3),i=e<.3?0:Math.min(1,(e-.3)/.35),s=e<.65?0:Math.min(1,(e-.65)/.35),r=i*(1-s);n.armR.rotation.x=Ni(-1.9*t,-.05,r),n.armR.rotation.z=Ni(-.5*t,-.06,r),n.armL.rotation.x=Ni(.5*t,.9,r),n.armL.rotation.z=.3,n.body.rotation.y=Ni(.35*t,-.35,r),n.torso.rotation.y=Ni(.25*t,-.4,r),n.body.position.z=r*.1,n.legL.rotation.x=-.15-r*.2,n.legR.rotation.x=.1+r*.25,n.headGroup.rotation.y=-r*.1}function E0(n,e){if(!n)return;let t=Math.min(1,e/.45),i=e<.45?0:Math.min(1,(e-.45)/.4);n.armL.rotation.x=Ni(0,-1.35,t)+i*.3,n.armR.rotation.x=Ni(0,-1.35,t)+i*.3,n.armL.rotation.z=Ni(.1,.55,t)-i*.25,n.armR.rotation.z=Ni(-.1,-.55,t)+i*.25,n.body.rotation.x=-.06*t+i*.12,n.torso.rotation.x=i*.1,n.legL.rotation.x=-.2*t,n.legR.rotation.x=.2*t,n.headGroup.rotation.x=-.06*t}function w0(n,e,t){if(!e)return;let i=Math.sin(t);switch(n){case"naruto":{e.body.position.y=Math.abs(Math.sin(t*2.4))*.03,e.armL.rotation.set(-2.5,0,.5+i*.05),e.armR.rotation.set(-2.5,0,-.5-i*.05),e.headGroup.rotation.y=Math.sin(t*.8)*.3,e.torso.rotation.x=.05;break}case"sasuke":{e.armL.rotation.set(-1.15,0,.85),e.armR.rotation.set(-1.15,0,-.85),e.body.rotation.z=.03+i*.008,e.body.position.y=Math.sin(t*1.2)*.008,e.headGroup.rotation.x=.08,e.headGroup.rotation.y=Math.sin(t*.5)*.16;break}case"sakura":{e.armL.rotation.set(-.35,0,.95),e.armR.rotation.set(-.35,0,-.95),e.body.rotation.z=Math.sin(t*1.1)*.03,e.headGroup.rotation.y=Math.sin(t*.7)*.25,e.headGroup.rotation.z=Math.sin(t*1.3)*.04;break}case"shikamaru":{e.armL.rotation.set(-.2,0,.3),e.armR.rotation.set(-.2,0,-.3),e.torso.rotation.x=.12,e.headGroup.rotation.x=.1,e.body.position.y=-.015+Math.sin(t*1.4)*.008;break}case"hinata":{e.armL.rotation.set(-.9,0,.5),e.armR.rotation.set(-.9,0,-.5),e.body.rotation.y=Math.sin(t*.6)*.06,e.headGroup.rotation.x=.06,e.headGroup.rotation.y=Math.sin(t*.45)*.2;break}case"lee":{let s=t*1.6%1;Sl(e,s),e.body.position.y=Math.abs(Math.sin(t*3.2))*.02;break}case"kakashi":{e.armL.rotation.set(-1.5,0,.35),e.armR.rotation.set(-1.1,0,-.45),e.headGroup.rotation.x=.14,e.body.rotation.z=Math.sin(t*.8)*.015,e.body.position.y=Math.sin(t*1.1)*.008;break}default:{e.armL.rotation.set(-1,0,.6),e.armR.rotation.set(-1,0,-.6),e.headGroup.rotation.x=.05+Math.sin(t*.9)*.05,e.body.position.y=Math.sin(t*1.3)*.01;break}}}var De={grass:9154908,grassDark:7641419,dirt:14269838,dirtDark:12887672,stone:13222829,plaster:15984591,plasterWarm:15719611,wood:9396024,woodDark:7030054,roofTeal:4161420,roofRed:11754046,roofBrown:8215100,glass:12575986,cloth:16183261};function $e(n){return Mt(n)}function un(n,e,t,i,s,r,o,a){let l=new B(new Re(n,e,t),$e(i));return l.position.set(s,r,o),l.castShadow=!0,l.receiveShadow=!0,a&&a.add(l),l}function Do(n,e,t,i,s,r=.62){let o=new Ee,a=e/2+.55,l=a*Math.tan(r),c=a/Math.cos(r),h=$e(i);for(let d of[1,-1]){let f=new B(new Re(n+1,.2,c),h);f.position.set(0,t+l/2,d*a/2),f.rotation.x=d*r,f.castShadow=!0,f.receiveShadow=!0,o.add(f);for(let _=1;_<=4;_++){let m=new B(new Re(n+1,.055,.07),$e(T0(i,.82))),p=_/5*c-c/2;m.position.set(0,t+l/2+Math.cos(r)*.11-Math.sin(r)*p*d,d*a/2+Math.cos(r)*p*d),m.rotation.x=d*r,o.add(m)}let g=new B(new Re(n+1.05,.16,.2),$e(De.woodDark));g.position.set(0,t-.02,d*(a+.02)),g.rotation.x=d*r,o.add(g)}let u=new B(new et(.17,.17,n+1.1,10),$e(T0(i,.88)));u.rotation.z=Math.PI/2,u.position.set(0,t+l,0),u.castShadow=!0,o.add(u);for(let d of[1,-1]){let f=new B(new Re(.14,l*.62,e*.62),$e(De.plasterWarm));f.position.set(d*(n/2-.03),t+l*.3,0),o.add(f)}return s.add(o),o}function T0(n,e){let t=new he(n);return t.multiplyScalar(e),t.getHex()}function Ou(n,e,t,i,s=0,r=.9,o=.8){let a=new Ee;a.position.set(e,t,i),a.rotation.y=s;let l=new B(new rn(r,o),new Ye({color:De.glass}));a.add(l);let c=$e(De.woodDark),h=new B(new Re(r+.14,.08,.1),c);h.position.y=o/2;let u=h.clone();u.position.y=-o/2;let d=new B(new Re(.08,o,.1),c);d.position.x=-r/2;let f=d.clone();f.position.x=r/2;let g=new B(new Re(.05,o,.06),c);a.add(h,u,d,f,g);for(let _ of[-1,1]){let m=new B(new Re(r*.34,o*1.02,.06),$e(De.wood));m.position.set(_*(r*.66),0,.02),m.rotation.y=_*.5,a.add(m)}return n.add(a),a}function L0(n,e=1.5,t=1){let i=En(256,160,s=>{s.fillStyle="#20415f",s.fillRect(0,0,256,160),s.fillStyle="#f3e7cf",s.font="bold 58px Cairo, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(n,128,84),s.fillStyle="#20415f";for(let r=1;r<3;r++)s.fillRect(r*85,0,4,160)});return new B(new rn(e,t),new Ye({map:i,side:Lt}))}function nb(n){let e=En(320,140,t=>{t.fillStyle="#f3e7cf",t.fillRect(0,0,320,140),t.strokeStyle="#8f5f38",t.lineWidth=10,t.strokeRect(6,6,308,128),t.fillStyle="#3b2a1c",t.font="bold 62px Cairo, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(n,160,74)});return new B(new rn(2.1,.92),new Ye({map:e}))}function S0({w:n=6,h:e=3,d:t=5,wall:i=De.plaster,tile:s=De.roofTeal,x:r=0,z:o=0,ry:a=0,windows:l=2,sign:c=null,twoFloors:h=!1}){let u=new Ee;u.position.set(r,0,o),u.rotation.y=a;let d=un(n+.35,.34,t+.35,De.stone,0,.17,0,u);d.receiveShadow=!0;let f=e,g=un(n,f,t,i,0,.34+f/2,0,u),_=$e(De.wood);for(let M of[-1,1])for(let w of[-1,1]){let R=new B(new Re(.2,f,.2),_);R.position.set(M*(n/2-.02),.34+f/2,w*(t/2-.02)),R.castShadow=!0,u.add(R)}let m=new B(new Re(n+.1,.18,t+.1),_);m.position.y=.34+f-.02,u.add(m);let p=new B(new Re(n+.06,.14,t+.06),$e(De.woodDark));if(p.position.y=.34+f*.55,u.add(p),h){let M=un(n*.88,e*.9,t*.88,i,0,.34+f+e*.45,0,u);Do(n*.95,t*.95,.34+f+e*.95,s,u,.45);for(let w=0;w<2;w++)Ou(u,(w-.5)*n*.4,.34+f+e*.45,t*.45,0,.8,.7)}else Do(n,t,.34+f+.34,s,u,.45);let y=un(1.7,2.15,.12,De.woodDark,0,1.4,t/2+.03,u),x=un(1.42,1.95,.1,De.wood,0,1.36,t/2+.09,u),v=new B(new vt(.05,8,8),$e(14270586));v.position.set(.45,1.3,t/2+.16),u.add(v);for(let M=0;M<l;M++){let w=(M-(l-1)/2)*(n/(l+.5));Math.abs(w)<1.2||Ou(u,w,.34+f*.66,t/2+.06,0,.85,.78)}if(c){let M=nb(c);M.position.set(0,.34+f+.05,t/2+.16),u.add(M);let w=L0("",1.6,.55);w.position.set(0,2.05,t/2+.2),u.add(w)}return u}function ib(n,e){let t=new Ee;t.position.set(n,0,e),un(7.4,.4,6.4,De.stone,0,.2,0,t),un(7,3.1,6,De.plasterWarm,0,1.75,0,t),un(5.6,2.5,5,De.plaster,0,4.55,0,t),un(4.2,2.1,4,De.plaster,0,6.85,0,t);let i=$e(De.woodDark);for(let l of[-1,1])for(let c of[-1,1]){let h=new B(new Re(.22,3.1,.22),i);h.position.set(l*3.4,1.75,c*2.9),t.add(h)}Do(7.6,6.4,3.85,De.roofRed,t,.5),Do(6.1,5.4,6.05,De.roofRed,t,.5),Do(4.7,4.3,8.2,De.roofRed,t,.5);let s=En(160,320,l=>{l.fillStyle="#a8231c",l.fillRect(0,0,160,320),l.fillStyle="#f3e7cf",l.font="bold 130px serif",l.textAlign="center",l.textBaseline="middle",l.fillText("\u706B",80,150),l.fillRect(0,296,160,10)}),r=new B(new rn(1.35,2.7),new Ye({map:s,side:Lt}));r.position.set(0,5,2.62),t.add(r);let o=un(1.9,2.4,.16,De.woodDark,0,1.6,3.02,t),a=L0("\u0645\u0643\u062A\u0628 \u0627\u0644\u0647\u0648\u0643\u0627\u062C\u064A",2,.7);a.position.set(0,2.55,3.14),t.add(a);for(let[l,c,h]of[[-2.2,2.3,3.02],[2.2,2.3,3.02],[-1.6,4.6,2.52],[1.6,4.6,2.52]])Ou(t,l,c,h,0,.9,.8);return t}function b0(n,e,t,i=16747039,s=13213786){let r=new Ee;r.position.set(n,0,e),r.rotation.y=t,un(2.6,.95,1.4,De.wood,0,.48,0,r);let o=un(2.7,.1,1.5,14201978,0,.98,0,r);for(let u of[-1.2,1.2])for(let d of[-.6,.6]){let f=new B(new et(.06,.07,2.2,6),$e(De.woodDark));f.position.set(u,1.35,d),f.castShadow=!0,r.add(f)}let a=En(128,64,u=>{u.fillStyle="#ffffff",u.fillRect(0,0,128,64),u.fillStyle="#"+i.toString(16).padStart(6,"0");for(let d=0;d<8;d+=2)u.fillRect(d*16,0,16,64)}),l=new B(new Re(3.1,.1,1.9),new kt({map:a}));l.position.y=2.45,l.rotation.z=.05,l.castShadow=!0,r.add(l);let c=new B(new Re(3.1,.22,.04),new kt({map:a}));c.position.set(0,2.32,.94),r.add(c);for(let u=0;u<5;u++){let d=new B(new Qi(.13,0),$e(s));d.position.set(-.9+u*.45,1.06,.1),d.castShadow=!0,r.add(d)}let h=un(.5,.5,.5,De.wood,1,.25,.9,r);return r}function sb(n,e){let t=new Ee;t.position.set(n,0,e);let i=new B(new et(.16,.18,2.2,8),$e(De.woodDark));i.position.y=1.1,i.castShadow=!0,t.add(i);let s=new B(new et(.19,.19,.16,8),$e(12866367));return s.position.y=1.55,t.add(s),t}function rb(n,e,t,i){let s=new Ee;s.position.set(n,0,e);let r=new B(new et(.07,.08,4.4,7),$e(De.woodDark));r.position.y=2.2,r.castShadow=!0,s.add(r);let o=En(96,224,l=>{l.fillStyle=t,l.fillRect(0,0,96,224),l.fillStyle="#f7f0dd",l.font="bold 70px serif",l.textAlign="center",l.textBaseline="middle",l.fillText(i,48,112)}),a=new B(new rn(.85,2),new Ye({map:o,side:Lt}));return a.position.set(0,3.1,.1),s.add(a),s}function ob(n,e){let t=new Ee;t.position.set(n,0,e);let i=new B(new et(.95,1,.85,14),$e(De.stone));i.position.y=.42,i.castShadow=!0,i.receiveShadow=!0,t.add(i);let s=new B(new et(.72,.72,.9,14),$e(2374218));s.position.y=.46,t.add(s);for(let l of[-1,1]){let c=new B(new Re(.14,1.9,.14),$e(De.woodDark));c.position.set(l*.9,1.7,0),c.castShadow=!0,t.add(c)}let r=new B(new Re(2.1,.14,.14),$e(De.woodDark));r.position.y=2.55,t.add(r);let o=new B(new gn(1.5,.6,4),$e(De.roofTeal));o.position.y=2.95,o.rotation.y=Math.PI/4,o.castShadow=!0,t.add(o);let a=new B(new et(.22,.19,.32,10),$e(De.wood));return a.position.set(0,1.7,0),t.add(a),_n(t,1.045,!1,.15),t}function R0(n,e,t=.5,i=0){let s=new Ee;s.position.set(n,0,e),s.rotation.y=i;let r=new B(new Re(t,t,t),$e(De.wood));r.position.y=t/2,r.castShadow=!0,s.add(r);let o=$e(De.woodDark);for(let a of[t*.28,t*.75]){let l=new B(new Re(t*1.02,.05,t*1.02),o);l.position.y=a,s.add(l)}return _n(s,1.06),s}function Du(n,e){let t=new Ee;t.position.set(n,0,e);let i=new B(new et(.28,.26,.78,12),$e(11040319));i.position.y=.39,i.castShadow=!0,t.add(i);for(let s of[.2,.58]){let r=new B(new et(.29,.29,.06,12),$e(7030054));r.position.y=s,t.add(r)}return _n(t,1.05),t}function ab(n,e,t){let i=new Ee;i.position.set(n,0,e),i.rotation.y=t;let s=new B(new Re(2,.16,1.1),$e(De.wood));s.position.y=.62,s.castShadow=!0,i.add(s);for(let o of[-1,1]){let a=new B(new Re(2,.34,.1),$e(De.woodDark));a.position.set(0,.84,o*.5),i.add(a);let l=new B(new et(.42,.42,.1,12),$e(De.woodDark));l.position.set(.55,.42,o*.62),l.rotation.x=Math.PI/2,l.castShadow=!0,i.add(l)}let r=new B(new Re(.1,.1,1.3),$e(De.woodDark));return r.position.set(-1.2,.7,0),i.add(r),_n(i,1.05),i}function A0(n,e,t){let i=new Ee;i.position.set(n,0,e),i.rotation.y=t;for(let o of[-1,1]){let a=new B(new et(.05,.06,2.4,7),$e(De.woodDark));a.position.set(o*1.6,1.2,0),i.add(a)}let s=new B(new et(.015,.015,3.2,5),$e(14472639));return s.rotation.z=Math.PI/2,s.position.y=2.25,i.add(s),[15984591,9418968,14725280,14212264].forEach((o,a)=>{let l=new B(new rn(.55,.8),new kt({color:o,side:Lt}));l.position.set(-1.1+a*.72,1.85,.01),i.add(l)}),i}function Hu(n,e,t,i){let s=new Ee;s.position.set(n,0,e),s.rotation.y=t;let r=new B(new Re(.14,2,.14),$e(De.woodDark));r.position.y=1,r.castShadow=!0,s.add(r);let o=En(160,96,l=>{l.fillStyle="#f3e7cf",l.fillRect(0,0,160,96),l.strokeStyle="#8f5f38",l.lineWidth=8,l.strokeRect(4,4,152,88),l.fillStyle="#3b2a1c",l.font="bold 56px serif",l.textAlign="center",l.textBaseline="middle",l.fillText(i,80,50)}),a=new B(new rn(.8,.5),new Ye({map:o,side:Lt}));return a.position.set(0,1.7,.06),s.add(a),s}var C0=[{jutsu:"fireball",label:"\u0643\u0631\u0629 \u0627\u0644\u0644\u0647\u0628",pos:[9.8,-7]},{jutsu:"chakra_sphere",label:"\u0643\u0631\u0629 \u0627\u0644\u0634\u0627\u0643\u0631\u0627",pos:[-8,6]},{jutsu:"shadow_seal",label:"\u062E\u062A\u0645 \u0627\u0644\u0638\u0644",pos:[2.6,5.6]}];function I0(n){let e=[],t=[],i=[],s=[],r=[],o=new B(new Zt(48,64),$e(De.grass));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o);let a=(N,F,k,X)=>{let ee=new B(new rn(N,F),$e(De.dirt));return ee.rotation.x=-Math.PI/2,ee.position.set(k,.02,X),ee.receiveShadow=!0,n.add(ee),ee};a(6,46,0,-4),a(38,5.4,0,-6);let l=new B(new Zt(6.6,44),$e(De.stone));l.rotation.x=-Math.PI/2,l.position.set(0,.03,-5.5),l.receiveShadow=!0,n.add(l);for(let N=0;N<5;N++){let F=new B(new bs(1.1+N*1.1,1.16+N*1.1,40),$e(11841176));F.rotation.x=-Math.PI/2,F.position.set(0,.035,-5.5),n.add(F)}let c=new gn(.1,.34,4),h=$e(De.grassDark),u=new Ri(c,h,420),d=new pt,f=0;for(;f<420;){let N=Math.random()*Math.PI*2,F=6+Math.random()*40,k=Math.cos(N)*F,X=Math.sin(N)*F-4;Math.abs(k)<5&&X>-28&&X<20||(d.position.set(k,.15,X),d.rotation.y=Math.random()*3,d.scale.setScalar(.7+Math.random()*.9),d.updateMatrix(),u.setMatrixAt(f++,d.matrix))}u.castShadow=!1,n.add(u);let g=new vt(.07,6,5),_=new Ri(g,$e(15782474),90);for(let N=0;N<90;N++){let F=Math.random()*Math.PI*2,k=8+Math.random()*30;d.position.set(Math.cos(F)*k,.09,Math.sin(F)*k-4),d.scale.setScalar(.8+Math.random()),d.updateMatrix(),_.setMatrixAt(N,d.matrix)}n.add(_);let m=S0({w:9.5,h:3.6,d:6,x:-13.5,z:-14,ry:.4,windows:4,sign:"\u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629",tile:De.roofTeal});n.add(m),e.push({minX:-19.4,maxX:-7.6,minZ:-18.6,maxZ:-9.4,label:"\u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629",enter:"academy"});let p=new Ee,y=$e(14241838),x=new B(new et(.18,.22,4.2,10),y);x.position.set(-2.2,2.1,0),x.castShadow=!0;let v=x.clone();v.position.x=2.2,p.add(x,v);let M=un(5.4,.3,.42,14241838,0,4.15,0,p),w=un(6.2,.22,.5,14241838,0,4.5,0,p),R=un(4.4,.2,.32,14241838,0,3.45,0,p);p.position.set(-9.2,0,-8.6),p.rotation.y=.4,n.add(p),_n(p,1.05);let U=ib(13.5,-14);n.add(U),e.push({minX:9.4,maxX:17.6,minZ:-18,maxZ:-10.2,label:"\u0645\u0643\u062A\u0628 \u0627\u0644\u0647\u0648\u0643\u0627\u062C\u064A",enter:"hokage"}),[{w:6,h:3,d:5,x:-14,z:2,ry:1.55,windows:2,tile:De.roofRed,twoFloors:!0},{w:5.4,h:2.9,d:4.6,x:-20,z:-4,ry:1.55,windows:2,tile:De.roofBrown},{w:6.2,h:3.1,d:5,x:15,z:-3.5,ry:-1.55,windows:2,tile:De.roofTeal},{w:5.6,h:3.4,d:4.8,x:21,z:3.5,ry:-1.55,windows:2,tile:De.roofRed,twoFloors:!0},{w:7,h:3.2,d:5.2,x:3,z:-22,ry:.1,windows:3,tile:De.roofTeal},{w:6.4,h:3,d:5,x:-4.5,z:-23.5,ry:-.15,windows:2,tile:De.roofBrown},{w:6,h:3.1,d:4.8,x:-18,z:-22,ry:.5,windows:2,tile:De.roofRed},{w:5.8,h:3,d:4.6,x:20,z:-22,ry:-.5,windows:2,tile:De.roofTeal},{w:6,h:3,d:4.8,x:-15,z:12,ry:1.4,windows:2,tile:De.roofBrown},{w:6.2,h:3.2,d:5,x:15,z:13,ry:-1.4,windows:2,tile:De.roofRed}].forEach(N=>{let F=S0(N);n.add(F),_n(F,1.04,!1,.2),e.push({minX:N.x-N.w/2-.6,maxX:N.x+N.w/2+.6,minZ:N.z-N.d/2-.6,maxZ:N.z+N.d/2+.6,label:"\u0628\u064A\u062A",enter:null})}),_n(m,1.04,!1,.2),_n(U,1.04,!1,.2);let S=b0(7.4,-1.2,-.5,16747039,13213786),P=b0(-7.6,-2.6,.6,3526762,10465464);n.add(S,P),_n(S,1.04,!1,.1),_n(P,1.04,!1,.1),e.push({minX:6,maxX:8.8,minZ:-2.2,maxZ:-.2,label:"\u0627\u0644\u0633\u0648\u0642",enter:"shop"}),e.push({minX:-8.9,maxX:-6.3,minZ:-3.6,maxZ:-1.6,label:"\u0645\u062A\u062C\u0631 \u0627\u0644\u0623\u062F\u0648\u0627\u062A",enter:"shop"}),n.add(ob(-2.6,-5.4)),n.add(R0(6.2,-.1,.55,.3),R0(6.7,.5,.42,.9),Du(5.6,-.5),Du(-6.6,-1.9),Du(-7,-1.4)),n.add(ab(-8.6,1.6,.7)),n.add(A0(-16.4,6.6,.2),A0(17.6,8.4,-.3)),n.add(Hu(-3.4,-9.4,.3,"\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629"),Hu(3.4,-9.4,-.3,"\u0647\u0648\u0643\u0627\u062C\u064A"),Hu(-3.4,3.2,.2,"\u0633\u0648\u0642"));let H=new B(new Zt(6.6,34),$e(De.dirtDark));H.rotation.x=-Math.PI/2,H.position.set(14.5,.025,5),H.receiveShadow=!0,n.add(H);for(let[N,F]of[[11.8,2.6],[14.6,1.8],[17,3.6],[13.4,6.6],[16.4,7.2]]){let k=sb(N,F);n.add(k),_n(k,1.05)}for(let N=0;N<10;N++){let F=new B(new Re(.14,1.15,.14),$e(De.woodDark));F.position.set(8.8+N*1.4,.57,10.2),F.castShadow=!0,n.add(F)}[[-4.6,6,"#d9502e","\u5FCD"],[4.6,6,"#2f7d4c","\u6728"],[-4.6,-2,"#d9502e","\u706B"],[4.6,-2,"#2f7d4c","\u5FCD"]].forEach(([N,F,k,X])=>{n.add(rb(N,F,k,X))});let W=[[-22,8,1.3],[-20,-10,1.1],[24,-6,1.2],[22,10,1.25],[-24,-18,1.2],[-6,10,1],[6,12,1.05],[-11,7,.95],[11,9.5,1],[26,-1,1.15],[-8,-27,1.1],[8,-27,1.15],[0,16,1],[-16,18,1.1],[18,19,1.05]],L=[5147196,6200390,4487734,6989905];W.forEach(([N,F,k],X)=>{let ee=P0(k,L[X%L.length]);ee.position.set(N,0,F),ee.rotation.y=Math.random()*Math.PI,n.add(ee)});for(let N=0;N<26;N++){let F=N/26*Math.PI*2,k=34+Math.random()*8,X=P0(1.2+Math.random()*.5,L[N%L.length]);X.position.set(Math.cos(F)*k,0,Math.sin(F)*k-4),n.add(X)}[[-3.8,2.6],[3.8,2.6],[-3.8,-9.6],[3.8,-9.6],[-10.2,-4.6],[10.2,-4.6]].forEach(([N,F])=>{n.add(lb(N,F))}),Ui.forEach(N=>{var ee;let F=N.vrm?{backend:"vrm",url:"./assets/HairSample_Male.vrm",scale:(ee=N.vrm.scale)!=null?ee:.92,stoop:N.vrm.stoop||0,dress:N.vrm.dress,onReady:re=>{let j=re.rig&&re.rig.bones&&re.rig.bones.J_Bip_C_Head;if(j&&N.vrm.hat){let Q=Th({brimR:.215,coneR:.145,coneH:.3});Q.scale.setScalar(.92),Q.position.set(0,.15,.005),Q.rotation.x=-.16,Q.rotation.z=.03,j.add(Q)}j&&N.vrm.oldFace,re.root.userData.rig=re.rig}}:{},k=$t(N.look,F),X=k.root;X.position.set(N.pos[0],0,N.pos[1]),X.rotation.y=N.face,X.userData.npcId=N.id,X.userData.parts=k.parts,X.userData.actor=k,n.add(X),i.push({spec:N,obj:X,parts:k.parts,actor:k,baseY:0}),s.push({id:N.id,kind:"npc",obj:X,radius:2.6,label:`\u0627\u062A\u0643\u0644\u0645 \u0645\u0639 ${N.short}`})});let O=[{hair:"brown",outfit:"navy",skin:"tan"},{hair:"black",outfit:"green",skin:"light"},{hair:"red",outfit:"purple",skin:"brown"},{hair:"gold",outfit:"red",skin:"light"},{hair:"white",outfit:"black",skin:"deep"},{hair:"brown",outfit:"orange",skin:"light"},{hair:"black",outfit:"navy",skin:"tan"}],V=[[-2.4,3.6],[2.6,1.2],[-4.6,-6.2],[4.2,-8.4],[-1.2,-11.6],[9.4,2.2],[-9.6,-1.2],[11.4,-4.4],[1.6,-6.4],[-2,-8.2]];return O.forEach((N,F)=>{let k=$t(N,{headband:!1}),X=k.root,[ee,re]=V[F%V.length];X.position.set(ee,0,re),X.rotation.y=Math.random()*Math.PI*2,n.add(X),t.push({obj:X,parts:k.parts,target:new E((Math.random()-.5)*26,0,-6+(Math.random()-.5)*26),wait:Math.random()*1.2,speed:.5+Math.random()*.4})}),s.push({id:"academy",kind:"place",pos:new E(-9.2,0,-8.6),radius:3.2,label:"\u0627\u062F\u062E\u0644 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629"}),s.push({id:"training",kind:"place",pos:new E(14.5,0,5),radius:4,label:"\u0633\u0627\u062D\u0629 \u0627\u0644\u062A\u062F\u0631\u064A\u0628"}),s.push({id:"shop",kind:"place",pos:new E(7.4,0,-1.2),radius:2.8,label:"\u0627\u0644\u0633\u0648\u0642"}),s.push({id:"arena",kind:"place",pos:new E(13.4,0,4.4),radius:3,label:"\u0627\u062F\u062E\u0644 \u0633\u0627\u062D\u0629 \u0627\u0644\u0645\u0639\u0631\u0643\u0629"}),s.push({id:"village_gate",kind:"place",pos:new E(0,0,-16.5),radius:3.4,label:"\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0642\u0631\u064A\u0629 \xB7 \u062A\u0633\u064A\u0628 \u0627\u0644\u0642\u0631\u064A\u0629"}),C0.forEach(N=>{let F=new Ee,k=new B(new et(.11,.11,.44,12),Mt(15260864));k.rotation.z=Math.PI/2,F.add(k);for(let ee of[1,-1]){let re=new B(new et(.125,.125,.05,12),Mt(9059114));re.rotation.z=Math.PI/2,re.position.x=ee*.23,F.add(re)}let X=new B(new bs(.4,.5,24),new Ye({color:16761963,transparent:!0,opacity:.55,side:Lt,depthWrite:!1}));X.rotation.x=-Math.PI/2,X.position.y=-.62,F.add(X),F.position.set(N.pos[0],.66,N.pos[1]),F.userData.baseY=.66,n.add(F),s.push({id:`scroll_${N.jutsu}`,kind:"scroll",pos:new E(N.pos[0],0,N.pos[1]),radius:2.2,label:`\u062E\u062F \u0627\u0644\u0633\u0643\u0631\u0648\u0644: ${N.label}`,jutsu:N.jutsu,obj:F})}),r.push(...C0),{colliders:e,villagers:t,castNpcs:i,interactables:s,scrolls:r}}function P0(n=1,e=5147196){let t=new Ee,i=new B(new et(.16*n,.24*n,2.2*n,7),$e(De.woodDark));i.position.y=1.1*n,i.castShadow=!0,t.add(i);let s=$e(e);return[[0,2.6,0,1.15],[.7,2.2,.3,.8],[-.65,2.35,-.2,.75],[.1,3.1,-.35,.7]].forEach(([o,a,l,c])=>{let h=new B(new Qi(c*n,1),s);h.position.set(o*n,a*n,l*n),h.castShadow=!0,t.add(h)}),_n(t,1.045,!1,.2),t}function lb(n,e){let t=new Ee;t.position.set(n,0,e);let i=new B(new et(.06,.07,2.6,7),$e(De.woodDark));i.position.y=1.3,i.castShadow=!0,t.add(i);let s=new B(new Re(.5,.08,.08),$e(De.woodDark));s.position.set(.2,2.55,0),t.add(s);let r=new B(new Re(.26,.34,.26),new Ye({color:16767392}));r.position.set(.42,2.35,0),t.add(r);let o=new B(new gn(.22,.14,4),$e(De.woodDark));return o.position.set(.42,2.6,0),o.rotation.y=Math.PI/4,t.add(o),t}function Bu(n,e,t,i){n.forEach(s=>{let r=s.obj;if(r.position.distanceTo(i)<3.2){let a=Math.atan2(i.x-r.position.x,i.z-r.position.z);r.rotation.y+=(a-r.rotation.y)*Math.min(1,e*4),s.wait=1.2,ci(s.parts,t+r.position.x);return}if(s.wait-=e,s.wait<=0){let a=s.target.x-r.position.x,l=s.target.z-r.position.z,c=Math.hypot(a,l);if(c<.4)s.target.set((Math.random()-.5)*26,0,-5.5+(Math.random()-.5)*26),s.wait=1+Math.random()*3;else{let h=a/c,u=l/c;r.position.x+=h*s.speed*e,r.position.z+=u*s.speed*e;let d=Math.atan2(h,u);r.rotation.y+=(d-r.rotation.y)*Math.min(1,e*6),s.parts&&Ir(s.parts,t*7.5+r.position.z,1)}}else s.parts&&ci(s.parts,t+r.position.x)})}be();Er();function bl(n,e){let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Fu(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,o=s*s*(3-2*s),a=r*r*(3-2*r),l=bl(t,i),c=bl(t+1,i),h=bl(t,i+1),u=bl(t+1,i+1);return l*(1-o)*(1-a)+c*o*(1-a)+h*(1-o)*a+u*o*a}function Rl(n,e){return Fu(n,e)*.55+Fu(n*2.1+5.2,e*2.1+1.3)*.3+Fu(n*4.3+9.1,e*4.3+7.7)*.15}function U0(n,e){let t=Math.hypot(n,e),i=Math.min(1,Math.max(0,(t-16)/40)),s=Rl(n*.045,e*.045),r=Rl(n*.16+20,e*.16-11);return(s-.5)*7*i+(r-.5)*1.2*i}function N0(n){let i=new rn(320,320,150,150);i.rotateX(-Math.PI/2);let s=i.attributes.position,r=new Float32Array(s.count*3),o=new he(3958313),a=new he(6132544),l=new he(9290327),c=new he;for(let P=0;P<s.count;P++){let H=s.getX(P),W=s.getZ(P),L=Math.hypot(H,W),O=Rl(H*.045,W*.045),V=Rl(H*.16+20,W*.16-11),N=Math.min(1,Math.max(0,(L-16)/40));s.setY(P,(O-.5)*7*N+(V-.5)*1.2*N);let F=Math.min(1,Math.max(0,(O*.72+V*.28-.5)*2.1+.5));F<.5?c.copy(o).lerp(a,F/.5):c.copy(a).lerp(l,(F-.5)/.5);let k=Math.max(0,V-.62)*.9;c.lerp(new he(11120746),k*.5),r[P*3]=c.r,r[P*3+1]=c.g,r[P*3+2]=c.b}i.setAttribute("color",new Ne(r,3)),i.computeVertexNormals();let h=new kt({vertexColors:!0,gradientMap:jn()}),u=new B(i,h);u.receiveShadow=!0,n.add(u);let d=620,f=new Ri(new gn(.075,.34,4),new kt({color:16777215,gradientMap:jn()}),d),g=new pt,_=[6132800,7055433,8173909,8831580,5540411],m=0;for(let P=0;P<34&&m<d;P++){let H=Math.random()*Math.PI*2,W=6+Math.pow(Math.random(),.6)*70,L=Math.cos(H)*W,O=Math.sin(H)*W,V=8+Math.floor(Math.random()*14);for(let N=0;N<V&&m<d;N++,m++)g.position.set(L+(Math.random()-.5)*4.2,.1,O+(Math.random()-.5)*4.2),g.rotation.set((Math.random()-.5)*.45,Math.random()*3,(Math.random()-.5)*.45),g.scale.setScalar(.35+Math.random()*.55),g.updateMatrix(),f.setMatrixAt(m,g.matrix),f.setColorAt(m,new he(_[Math.floor(Math.random()*_.length)]))}f.count=m,n.add(f);let p=new kt({color:10135469,flatShading:!0,gradientMap:jn()}),y=new kt({color:8885146,flatShading:!0,gradientMap:jn()}),x=P=>{let H=new Qi(P,1).toNonIndexed(),W=H.attributes.position;for(let O=0;O<W.count;O+=3){let V=(Math.random()-.5)*P*.3,N=(Math.random()-.5)*P*.22,F=(Math.random()-.5)*P*.3;for(let k=0;k<3;k++)W.setXYZ(O+k,W.getX(O+k)+V,W.getY(O+k)*.72+N,W.getZ(O+k)+F)}H.computeVertexNormals();let L=new B(H,Math.random()>.5?p:y);return L.position.y=P*.34,L.castShadow=!0,L.receiveShadow=!0,L};[[-13,-9,1.5],[11,-19,1.9],[-24,-22,2.3],[21,-12,1.2],[-7,-31,1.7],[16,6,1.1],[-18,3,1.3]].forEach(([P,H,W])=>{let L=x(W);L.position.x=P,L.position.z=H,L.rotation.y=Math.random()*3,n.add(L)});let v=new kt({color:4619062,flatShading:!0,gradientMap:jn()});for(let P=0;P<26;P++){let H=Math.random()*Math.PI*2,W=10+Math.random()*70,L=new Ee,O=2+Math.floor(Math.random()*3);for(let V=0;V<O;V++){let N=new B(new Qi(.5+Math.random()*.5,0),v);N.position.set((Math.random()-.5)*1.1,.35+Math.random()*.2,(Math.random()-.5)*1.1),N.scale.y=.75,N.castShadow=!0,L.add(N)}L.position.set(Math.cos(H)*W,0,Math.sin(H)*W),n.add(L)}let M=new kt({color:4928807,flatShading:!0,gradientMap:jn()}),w=new kt({color:5980721,flatShading:!0,gradientMap:jn()}),R=(P,H,W,L,O,V)=>{let N=P.clone().addScaledVector(H,W),F=P.clone().add(N).multiplyScalar(.5),k=new et(L*.62,L,W,O>2?7:5),X=new B(k,Math.random()>.5?M:w);if(X.position.copy(F),X.quaternion.setFromUnitVectors(new E(0,1,0),H.clone().normalize()),X.castShadow=!0,V.add(X),O<=0||L<.028)return;let ee=(O>2,2+Math.floor(Math.random()*2));for(let re=0;re<ee;re++){let j=.45+Math.random()*.55,Q=Math.random()*Math.PI*2,pe=H.clone().add(new E(Math.cos(Q)*j,.25+Math.random()*.5,Math.sin(Q)*j)).normalize();R(N,pe,W*(.62+Math.random()*.16),L*.62,O-1,V)}},U=P=>{let H=new Ee,W=new E((Math.random()-.5)*.18,1,(Math.random()-.5)*.18).normalize();return R(new E(0,0,0),W,P*1.5,P*.16,4,H),H};[[-7,-20,2],[12,-27,2.3],[-23,-7,1.7],[25,-16,2.1],[5,-38,1.9],[-30,-30,1.6],[30,-34,1.8],[-2,22,1.5],[22,18,1.6]].forEach(([P,H,W])=>{let L=U(W);L.position.set(P,0,H),L.rotation.y=Math.random()*3,n.add(L)});let T=new kt({color:8232128,flatShading:!0,gradientMap:jn()}),S=new kt({color:10467538,flatShading:!0,gradientMap:jn()});for(let P=0;P<22;P++){let H=P/22*Math.PI*2+Math.random()*.12,W=165+Math.random()*45,L=20+Math.random()*22,O=new B(new gn(40+Math.random()*30,L,5),T);O.position.set(Math.cos(H)*W,L/2-12,Math.sin(H)*W),O.rotation.y=Math.random()*3,n.add(O)}for(let P=0;P<18;P++){let H=P/18*Math.PI*2+Math.random()*.2,W=235+Math.random()*60,L=26+Math.random()*26,O=new B(new gn(52+Math.random()*34,L,5),S);O.position.set(Math.cos(H)*W,L/2-16,Math.sin(H)*W),O.rotation.y=Math.random()*3,n.add(O)}return{colliders:[]}}be();Er();function D0(n=7649535){let e=new Ee,t=En(128,256,(p,y,x)=>{let v=p.createLinearGradient(0,x,0,0);v.addColorStop(0,"rgba(198,228,255,0.95)"),v.addColorStop(.14,"rgba(132,186,255,0.9)"),v.addColorStop(.42,"rgba(72,142,255,0.62)"),v.addColorStop(.72,"rgba(44,108,255,0.26)"),v.addColorStop(1,"rgba(28,84,255,0.0)"),p.fillStyle=v,p.fillRect(0,0,y,x),p.globalCompositeOperation="destination-out";for(let w=0;w<26;w++){let R=Math.random()*y,U=1+Math.random()*3,T=.12+Math.random()*.35,S=p.createLinearGradient(0,x,0,0);S.addColorStop(0,`rgba(0,0,0,${T})`),S.addColorStop(.7,`rgba(0,0,0,${T*.5})`),S.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=S,p.fillRect(R,0,U,x)}p.globalCompositeOperation="destination-in";let M=p.createLinearGradient(0,0,y,0);M.addColorStop(0,"rgba(0,0,0,0)"),M.addColorStop(.22,"rgba(0,0,0,0.65)"),M.addColorStop(.5,"rgba(0,0,0,1)"),M.addColorStop(.78,"rgba(0,0,0,0.65)"),M.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=M,p.fillRect(0,0,y,x)}),i=En(128,256,(p,y,x)=>{let v=p.createLinearGradient(0,x,0,0);v.addColorStop(0,"rgba(205,235,255,0.95)"),v.addColorStop(.18,"rgba(140,195,255,0.85)"),v.addColorStop(.5,"rgba(80,150,255,0.45)"),v.addColorStop(.8,"rgba(50,110,255,0.12)"),v.addColorStop(1,"rgba(40,95,255,0)"),p.fillStyle=v,p.fillRect(0,0,y,x);let M=p.createLinearGradient(0,0,y,0);M.addColorStop(0,"rgba(0,0,0,0)"),M.addColorStop(.2,"rgba(0,0,0,0.55)"),M.addColorStop(.42,"rgba(0,0,0,1)"),M.addColorStop(.58,"rgba(0,0,0,1)"),M.addColorStop(.8,"rgba(0,0,0,0.55)"),M.addColorStop(1,"rgba(0,0,0,0)"),p.globalCompositeOperation="destination-in",p.fillStyle=M,p.fillRect(0,0,y,x)}),s=(p,y,x,v,M,w)=>{let R=new co({map:i,transparent:!0,opacity:x,depthWrite:!1,blending:M||ei,color:w||n}),U=new ka(R);return U.scale.set(p,y,1),U.position.y=v,U.raycast=()=>{},U},r=s(1.55,2.9,.34,1.45,ei,7649535),o=s(1.05,2.6,.5,1.3,ei,10473727),a=s(.5,2.1,.55,1.05,wi,14086143);e.add(r,o,a);let l=new B(new Zt(.8,40),new Ye({color:5223679,transparent:!0,opacity:.16,depthWrite:!1,blending:wi}));l.rotation.x=-Math.PI/2,l.position.y=.02,e.add(l);let c=new B(new bs(.08,.3,32),new Ye({color:16754237,transparent:!0,opacity:.45,depthWrite:!1,blending:wi,side:Lt}));c.rotation.x=-Math.PI/2,c.position.y=.035,e.add(c);let h=46,u=new je,d=new Float32Array(h*3),f=new Float32Array(h);for(let p=0;p<h;p++){let y=Math.random()*Math.PI*2,x=.1+Math.random()*.55;d[p*3]=Math.cos(y)*x,d[p*3+1]=Math.random()*2.4,d[p*3+2]=Math.sin(y)*x,f[p]=.35+Math.random()*.85}u.setAttribute("position",new Ne(d,3));let g=En(32,32,p=>{let y=p.createRadialGradient(16,16,0,16,16,16);y.addColorStop(0,"rgba(255,255,255,1)"),y.addColorStop(.45,"rgba(190,230,255,0.6)"),y.addColorStop(1,"rgba(120,190,255,0)"),p.fillStyle=y,p.fillRect(0,0,32,32)}),_=new Ji(u,new Ai({map:g,color:14217983,size:.045,transparent:!0,opacity:.8,blending:wi,depthWrite:!1,sizeAttenuation:!0}));e.add(_);let m=new on(10475775,.9,3.4,2);return m.position.y=.9,e.add(m),e.userData.tick=p=>{let y=1+Math.sin(p*3.1)*.04;o.scale.set(1.05*y,2.6*(1+Math.sin(p*2.2)*.04),1),r.scale.set(1.55*y*1.03,2.9*(1+Math.sin(p*1.7+1)*.05),1),a.scale.set(.5*(1+Math.sin(p*4.2)*.06),2.1*(1+Math.sin(p*3.4)*.04),1),l.material.opacity=.14+Math.sin(p*2.6)*.05,l.scale.setScalar(1+Math.sin(p*2.6)*.05),c.material.opacity=.38+Math.sin(p*3.8)*.12,c.rotation.z=p*.8,m.intensity=.85+Math.sin(p*3.4)*.2;let x=u.attributes.position.array;for(let v=0;v<h;v++)if(x[v*3+1]+=f[v]*.016,x[v*3+1]>1.9){x[v*3+1]=.02;let M=Math.random()*Math.PI*2,w=.1+Math.random()*.55;x[v*3]=Math.cos(M)*w,x[v*3+2]=Math.sin(M)*w}u.attributes.position.needsUpdate=!0},e}var ku=[{id:"kakashi",name:"\u0643\u0627\u0643\u0627\u0634\u064A \u0647\u0627\u062A\u0627\u0643\u064A",short:"\u0643\u0627\u0643\u0627\u0634\u064A",style:"\u0628\u0631\u0642 \xB7 \u0646\u0633\u062E \u0648\u0638\u0644",real:!0,line:"\u0627\u0644\u0644\u064A \u0645\u0634 \u0628\u064A\u0639\u0631\u0641 \u064A\u062D\u0645\u064A \u0635\u062D\u0627\u0628\u0647 \u0645\u0634 \u0628\u064A\u0633\u062A\u0627\u0647\u0644 \u0644\u0642\u0628 \u0646\u064A\u0646\u062C\u0627.",teaches:["chakra_walk","chidori_nagashi"],tree:[["chakra_walk","\u0627\u0644\u0645\u0634\u064A \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0643\u0631\u0627"],["chidori_nagashi","\u062A\u0634\u064A\u062F\u0648\u0631\u064A \u0646\u0627\u062C\u0627\u0634\u064A"],["kirin","\u0643\u064A\u0631\u064A\u0646"]]},{id:"guy",name:"\u0645\u0627\u064A\u062A \u062C\u0627\u064A",short:"\u062C\u0627\u064A",style:"\u062A\u0627\u064A\u062C\u062A\u0633\u0648 \xB7 \u0642\u0648\u0629 \u0627\u0644\u062C\u0633\u0645",real:!0,line:"\u0627\u0644\u0634\u0628\u0627\u0628 \u0645\u0634 \u0628\u064A\u062A\u0642\u0627\u0633 \u0628\u0627\u0644\u0633\u0646\u060C \u0628\u064A\u062A\u0642\u0627\u0633 \u0628\u0639\u062F\u062F \u0627\u0644\u0645\u0631\u0627\u062A \u0627\u0644\u0644\u064A \u0648\u0642\u0641\u062A \u0641\u064A\u0647\u0627 \u062A\u0627\u0646\u064A.",teaches:["leaf_whirlwind","chakra_sphere"],tree:[["leaf_whirlwind","\u0648\u0631\u0642\u0629 \u0627\u0644\u0631\u064A\u062D \u0627\u0644\u062F\u0648\u0627\u0631\u0629"],["chakra_sphere","\u0643\u0631\u0629 \u0627\u0644\u0634\u0627\u0643\u0631\u0627"],["multi_shadow_clone","\u0645\u0648\u0644\u062A\u064A \u0634\u0627\u062F\u0648 \u0643\u0644\u0648\u0646"]]},{id:"jiraya",name:"\u062C\u064A\u0631\u0627\u064A\u0627",short:"\u062C\u064A\u0631\u0627\u064A\u0627",style:"\u0646\u0627\u0631 \xB7 \u0627\u0633\u062A\u062F\u0639\u0627\u0621",real:!1,line:"\u0627\u0644\u0646\u064A\u0646\u062C\u0627 \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u0647\u0648 \u0627\u0644\u0644\u064A \u0628\u064A\u0633\u062A\u062D\u0645\u0644\u060C \u0645\u0634 \u0627\u0644\u0644\u064A \u0628\u064A\u0627\u062E\u062F \u0623\u0639\u0644\u0649 \u062F\u0631\u062C\u0629.",teaches:[],tree:[["fireball","\u0643\u0627\u062A\u0648\u0646 \u062C\u0648\u0628\u0648"],["shadow_seal","\u062E\u062A\u0645 \u0627\u0644\u0638\u0644"],["daitoppa","\u062F\u064A\u0627\u062A\u0648\u0628\u0627"]]},{id:"asuma",name:"\u0623\u0633\u0648\u0645\u0627 \u0633\u0627\u0631\u0648\u062A\u0648\u0628\u064A",short:"\u0623\u0633\u0648\u0645\u0627",style:"\u0631\u064A\u062D \xB7 \u0633\u0643\u0627\u0643\u064A\u0646 \u0627\u0644\u0634\u0627\u0643\u0631\u0627",real:!1,line:"\u0627\u0644\u0634\u0627\u0643\u0631\u0627 \u0628\u062A\u062F\u062E\u0644 \u0641\u064A \u062D\u0627\u062C\u0629 \u0628\u0633\u064A\u0637\u0629\u060C \u0648\u0633\u0627\u0639\u062A\u0647\u0627 \u0628\u062A\u0628\u0642\u0649 \u0642\u0627\u062A\u0644\u0629.",teaches:[],tree:[["chakra_sphere","\u0643\u0631\u0629 \u0627\u0644\u0634\u0627\u0643\u0631\u0627"],["daitoppa","\u062F\u064A\u0627\u062A\u0648\u0628\u0627"]]},{id:"orochimaru",name:"\u0623\u0648\u0631\u0648\u062A\u0634\u064A\u0645\u0627\u0631\u0648",short:"\u0623\u0648\u0631\u0648\u062A\u0634\u064A\u0645\u0627\u0631\u0648",style:"\u062B\u0639\u0627\u0628\u064A\u0646 \xB7 \u0645\u0645\u0646\u0648\u0639",real:!1,line:"\u0643\u0644 \u062D\u0627\u062C\u0629 \u0645\u0645\u0643\u0646 \u062A\u062A\u0639\u0644\u0645\u060C \u0627\u0644\u0633\u0624\u0627\u0644 \u0628\u0633 \u0627\u0646\u062A \u0645\u0633\u062A\u0639\u062F \u062A\u062F\u0641\u0639 \u062A\u0645\u0646\u0647\u0627\u061F",teaches:[],tree:[["clone_jutsu","\u0627\u0633\u062A\u0646\u0633\u0627\u062E"],["chakra_sphere","\u0643\u0631\u0629 \u0627\u0644\u0634\u0627\u0643\u0631\u0627"],["kirin","\u0643\u064A\u0631\u064A\u0646"]]},{id:"minato",name:"\u0645\u064A\u0646\u0627\u062A\u0648 \u0646\u0627\u0645\u064A\u0643\u0627\u0632\u064A",short:"\u0645\u064A\u0646\u0627\u062A\u0648",style:"\u0633\u0631\u0639\u0629 \xB7 \u0627\u0646\u062A\u0642\u0627\u0644",real:!1,line:"\u0627\u0644\u0633\u0631\u0639\u0629 \u0645\u0634 \u0625\u0646\u0643 \u062A\u062C\u0631\u064A \u0623\u0633\u0631\u0639\u060C \u0625\u0646\u0643 \u062A\u0648\u0635\u0644 \u0642\u0628\u0644 \u0645\u0627 \u062D\u062F \u064A\u0644\u0627\u062D\u0638.",teaches:[],tree:[["chakra_walk","\u0627\u0644\u0645\u0634\u064A \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0643\u0631\u0627"],["kawari","\u0643\u0627\u0648\u0627\u0631\u064A\u0645\u064A"],["rasengan","\u0631\u0627\u0633\u064A\u0646\u063A\u0627\u0646"]]}],zu=n=>ku.find(e=>e.id===n)||null,H0=()=>ku[Math.floor(Math.random()*ku.length)];bh();var Hr=document.getElementById("stage"),Jn=null;try{Jn=new lo({antialias:!0,powerPreference:"high-performance"})}catch{Jn=null}if(!Jn){let n=document.getElementById("boot");throw n&&(n.classList.add("failed"),n.innerHTML=`<div class="btitle">\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0634 \u0642\u0627\u062F\u0631 \u064A\u0634\u063A\u0651\u0644 \u0627\u0644\u0644\u0639\u0628\u0629</div>
      <div class="bfail"><div>\u0627\u0644\u0644\u0639\u0628\u0629 \u0645\u062D\u062A\u0627\u062C\u0629 WebGL\u060C \u0648\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u062F\u0647 \u0645\u0634 \u0634\u063A\u0651\u0627\u0644\u0647.</div>
      <div>\u0627\u0641\u062A\u062D \u0627\u0644\u0644\u064A\u0646\u0643 \u0641\u064A \u0643\u0631\u0648\u0645 \u0623\u0648 \u0633\u0641\u0627\u0631\u064A \u0646\u0641\u0633\u0647\u060C \u0645\u0634 \u0645\u0646 \u062C\u0648\u0651\u0647 \u0648\u0627\u062A\u0633\u0627\u0628.</div>
      <div>\u0648\u0644\u0648 \u0641\u0627\u0636\u0644 \u0646\u0641\u0633 \u0627\u0644\u0645\u0634\u0643\u0644\u0629: \u0627\u0639\u0645\u0644\u0647 \u062A\u062D\u062F\u064A\u062B \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u062A\u0635\u0641\u062D.</div></div>
      <button class="bretry" onclick="location.reload()">\u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A</button>`),new Error("webgl unavailable")}Jn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Jn.shadowMap.enabled=!/noshadow/.test(location.hash);Jn.shadowMap.type=dh;Jn.toneMapping=ti;Hr.appendChild(Jn.domElement);var O0=new Ka,jR=new URLSearchParams(location.search);function Oo(n,e){let t=document.getElementById("boot");if(!t)return;let i=t.querySelector(".bprog i"),s=t.querySelector(".bpct"),r=t.querySelector(".btip");i&&(i.style.width=Math.max(2,Math.min(100,n))+"%"),s&&(s.textContent=Math.round(n)+"%"),r&&e&&(r.textContent=e)}function cb(n,e){let t=document.getElementById("boot");t&&(t.classList.add("failed"),t.innerHTML=`<div class="btitle">${n}</div><div class="bfail">${e.map(i=>`<div>${i}</div>`).join("")}</div>
    <button class="bretry" onclick="location.reload()">\u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A</button>`)}window.__boot=Oo;window.__bootFail=cb;function hb(){Oo(100,"\u064A\u0644\u0627 \u0628\u064A\u0646\u0627");let n=document.getElementById("boot");n&&setTimeout(()=>{n.classList.add("off"),setTimeout(()=>n.remove(),600)},260)}Oo(8,"\u0628\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0642\u0631\u064A\u0629\u2026");setTimeout(()=>{Promise.resolve().then(()=>(Tl(),d0)).then(n=>n.preloadVrm()).catch(()=>{})},60);var ub={black:1973798,brown:5453855,gold:15910205,red:11811372,white:15329774,pink:15239076,navy:2896983,silver:12766160},db={green:3116878,navy:3360619,red:9185834,purple:5911941,orange:14971163,black:2829108},fb={light:16777215,tan:15913910,brown:14199170,deep:11566940};function pb(n){var e,t,i;return{hair:(e=ub[n.hair])!=null?e:1973798,tops:(t=db[n.outfit])!=null?t:3116878,bottoms:2501434,shoes:1776674,iris:4161488,skin:(i=fb[n.skin])!=null?i:16777215}}var V0="naruto3d.v1",G0={name:"\u0647\u064A\u0631\u0648",clan:"uchiha",hair:"black",hairStyle:"spiky",outfit:"green",skin:"light",level:3,xp:320,xpMax:700,ryo:1240,hp:88,hpMax:100,chakra:42,chakraMax:60,rank:"student",learned:{},training:{},missions:[],activeMission:null,tod:.32,phase:"child",teacher:null,intro:0},q={...G0};try{let n=localStorage.getItem(V0);n&&(q={...G0,...JSON.parse(n)})}catch{}Uu.forEach(n=>{q.learned[n]||(q.learned[n]="free")});(!q.cd||typeof q.cd!="object")&&(q.cd={});var en=()=>{try{localStorage.setItem(V0,JSON.stringify(q))}catch{}},fe=null,W0=0,ge=null;function mb(){let n=new ji;n.background=Cr(),n.fog=new ws(14479349,.028);let e=Pr(n),t=new B(new Zt(9,40),new kt({color:9416306,gradientMap:null}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,n.add(t);let i=new B(new et(1.25,1.4,.16,24),new Yn({color:13222573,roughness:.9}));i.position.y=-.08,i.receiveShadow=!0,i.castShadow=!0,n.add(i);let s=new B(new Ln(1.28,.022,8,48),new Yn({color:3526762,emissive:3526762,emissiveIntensity:1.5,roughness:.5}));s.rotation.x=-Math.PI/2,s.position.y=.012,n.add(s);let r=new B(new Ln(1.9,.012,8,60),new Yn({color:16747039,emissive:16747039,emissiveIntensity:1.1,roughness:.6}));r.rotation.x=-Math.PI/2,r.position.y=.005,n.add(r);let o=y0(70,3.4);n.add(o);let a=new on(16777215,5,9,2);a.position.set(.6,1.9,3.4),n.add(a);let l=new Nt(34,390/844,.1,60);l.position.set(0,1.32,5.3),l.lookAt(0,.92,0);let c=new Ee;n.add(c);let h=$t(q);return c.add(h.root),{scene:n,camera:l,character:c,motes:o,get avatar(){return h},applyLook(){h&&h.applyLook(pb(q))},tick(u){c.rotation.y=W0+Math.sin(u*.4)*.06,h&&h.parts&&ci(h.parts,u,.5),o.rotation.y=u*.05,s.material.emissiveIntensity=1.2+Math.sin(u*2)*.35}}}function gb(){let n=new ji;n.background=Cr(),n.fog=new ws(14478583,.0078);let e=Pr(n,{key:16773842,keyIntensity:2.5});N0(n),n.add(e.dir.target);let t=new Ee;t.position.set(0,0,0),t.rotation.y=Math.PI,n.add(t);let i=D0();n.add(i);let s=new Ee;s.position.set(2.4,0,-3.9),n.add(s);let r=$t({...q,headband:!0});t.add(r.root),$t({...q,headband:!0},{backend:"vrm",url:"./assets/HairSample_Male.vrm",scale:.95,onReady:v=>{r&&r.root&&r.root.parent===t&&t.remove(r.root),t.add(v.root),r=v}});let o=$t({hair:"black",outfit:"black",skin:"tan",hairStyle:"spiky",headband:!1});o.root.scale.setScalar(.96),s.add(o.root),$t({hair:"black",outfit:"black",skin:"tan",hairStyle:"spiky",headband:!1},{backend:"vrm",url:"./assets/HairSample_Male.vrm",scale:.92,dress:{tops:2369070,shadeTops:1711138,bottoms:1776932,shadeBottoms:1316379,hair:1842726,shadeHair:1250585},onReady:v=>{o&&o.root&&o.root.parent===s&&s.remove(o.root),s.add(v.root),o=v}});let a=new Mn(13626111,1.6);a.position.set(-3.2,3,-7.5),n.add(a);let l=new Mn(16774890,1.1);l.position.set(2.4,3.6,3.2),n.add(l,l.target);let c=new Mn(16771540,.62);c.position.set(-2.4,1.4,2.4),n.add(c,c.target);let h=new Mn(16777215,.3);h.position.set(-1.4,2.2,-3),n.add(h,h.target),e.dir.shadow.camera.left=-14,e.dir.shadow.camera.right=14,e.dir.shadow.camera.top=14,e.dir.shadow.camera.bottom=-14,e.dir.shadow.camera.far=45,e.dir.shadow.camera.updateProjectionMatrix(),e.dir.shadow.mapSize.set(2048,2048);let u=new Nt(58,390/844,.1,400);u.position.set(.6,2.2,4.2),u.lookAt(0,1.2,-6);let d=_0(),f={attack:!1,launcher:!1,guard:!1,substitute:!1,ultimate:!1},g=new E,_=new E,m=new E,p=null;function y(v,M){v.root.position.x=M.pos.x,v.root.position.z=M.pos.z,v.root.position.y=U0(M.pos.x,M.pos.z);let w=M.facing;v.root.rotation.y=w}function x(v,M,w,R){let U=M.action.kind;if(!v.parts){let T=M.action.t;U==="hit"?$n(v,"hit",w,{local:Math.min(.333,(T||0)*1.2)},R||.016):U==="attack"?$n(v,"attack",w,{local:Math.min(1,(T||0)*3.4)},R||.016):U==="ultimate"?$n(v,"ultimate",w,{local:Math.min(.5,(T||0)*1.8)},R||.016):U==="move"?$n(v,"walk",w,{speed:2.2},R||.016):$n(v,"idle",w,{seed:M.side==="player"?.3:1.7},R||.016);return}U==="attack"||U==="ultimate"?Sl(v.parts,Math.min(1,M.action.t/.28)):U==="hit"?ci(v.parts,w*1.6,2.2):U==="move"?Ir(v.parts,w*8,.9):ci(v.parts,w,M.side==="player"?.3:1.7)}return window.__fight=d,window.__press=f,{scene:n,camera:u,avatar:t,world:{colliders:[]},lights:e,aura:i,fight:d,dbg:()=>({hpA:d.a.hp,hpB:d.b.hp,state:d.state,winner:d.winner,sub:[d.a.subCharges,d.b.subCharges],actA:d.a.action.kind,actB:d.b.action.kind}),get rig(){return r},heading:Math.PI,camYaw:Math.PI,t:0,forceWalk:!1,tick(v,M){this.t=v;let w={move:{x:dn.x,z:-dn.y},attack:f.attack,launcher:f.launcher,guard:f.guard,substitute:f.substitute,ultimate:f.ultimate};f.attack=!1,f.launcher=!1,f.substitute=!1,f.ultimate=!1;let R=v0(d,d.b,d.a);d.tick(M,w,R);for(let S of d.drain()){if(S.type==="hit"){let P=S.who==="player"?d.a:d.b,H=new B(new vt(.3,12,10),new Ye({color:S.launch?16761963:16773577,transparent:!0,opacity:.9,depthWrite:!1}));H.position.set(P.pos.x,1.2,P.pos.z),n.add(H),setTimeout(()=>n.remove(H),90),Al("hit",{fx:"orb",element:S.launch?"fire":"neutral"})}S.type==="substitute"&&Al("sub",{fx:"clones",clones:1,element:"yin"}),S.type==="ultimate:start"&&Al("ult",{fx:"bolt",element:"lightning"})}y(r,d.a),y(o,d.b),x(r,d.a,v,M),x(o,d.b,v,M),i.position.set(d.a.pos.x,0,d.a.pos.z),i.userData.tick(v),g.set((d.a.pos.x+d.b.pos.x)/2,1.1,(d.a.pos.z+d.b.pos.z)/2);let T=Math.atan2(d.b.pos.x-d.a.pos.x,d.b.pos.z-d.a.pos.z)+2.35;_.set(g.x+Math.sin(T)*6.2,3,g.z+Math.cos(T)*6.2),u.position.lerp(_,1-Math.exp(-M*3.4)),m.set(g.x,1.15,g.z),p||(p=m.clone()),p.lerp(m,1-Math.exp(-M*5)),u.lookAt(p),e.dir.position.set(g.x-5,7,g.z+5.2),Zu(M)}}}function _b(){let n=new ji;n.background=Cr();let e=Pr(n,{key:16774358,keyIntensity:2.6}),t=new B(new Zt(9,36),new kt({color:9416306,gradientMap:null}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,n.add(t);let i=Ui.slice(0,9);i.forEach((r,o)=>{let l=$t({...r.look,headband:r.look.headband!==!1}).root,c=i.length;l.position.set((o-(c-1)/2)*1.15,0,0),l.rotation.y=0,n.add(l)});let s=new Nt(38,390/844,.1,60);return s.position.set(0,1.35,7.4),s.lookAt(0,1.02,0),{scene:n,camera:s,lights:e,world:{colliders:[],interactables:[]},heading:0,camYaw:0,t:0,tick(r){this.t=r}}}function xb(){let n=new ji;n.background=Cr(),n.fog=new ws(14280430,.018);let e=Pr(n,{key:16773330,keyIntensity:2.1}),t=13,i=11,s=4.2,r=P=>new kt({color:P,gradientMap:null}),o=new B(new Re(t,.2,i),r(12687976));o.position.y=-.1,o.receiveShadow=!0,n.add(o);let a=(P,H,W,L,O,V,N=15852486)=>{let F=new B(new Re(P,H,W),r(N));return F.position.set(L,O,V),F.castShadow=!0,F.receiveShadow=!0,n.add(F),F};a(t,s,.4,0,s/2,-i/2),a(.4,s,i,-t/2,s/2,0),a(.4,s,i,t/2,s/2,0),a(4.6,s,.4,-4.2,s/2,i/2),a(4.6,s,.4,4.2,s/2,i/2),a(3.8,1.1,.4,0,s-.55,i/2);let l=new B(new Re(t,.2,i),r(15260866));l.position.y=s,n.add(l);let c=new B(new Re(6.4,2.5,.12),r(2046766));c.position.set(0,2.35,-i/2+.3),n.add(c);let h=new B(new Re(6.6,.12,.3),r(9071166));h.position.set(0,1.06,-i/2+.42),n.add(h);let u=new B(new Re(1.5,.08,.08),r(15266792));u.position.set(-1.4,1.9,-i/2+.38),n.add(u);let d=new B(new Re(2.4,.07,.08),r(15266792));d.position.set(.9,1.6,-i/2+.38),n.add(d),[-1,1].forEach(P=>{[-2.4,1.4].forEach(H=>{let W=new B(new Re(.16,1.8,2.5),r(8215093));W.position.set(P*(t/2-.3),2.5,H),n.add(W);let L=new B(new Re(.08,1.45,2.1),r(12575989));L.position.set(P*(t/2-.42),2.5,H),n.add(L)})});let f=r(11106623),g=r(7162408),_=[-1.4,.9,3.2];[-2.6,0,2.6].forEach(P=>{_.forEach(H=>{let W=new B(new Re(1.5,.1,.75),f);W.position.set(P,.72,H),W.castShadow=!0,n.add(W),[[-.6,-.28],[.6,-.28],[-.6,.28],[.6,.28]].forEach(([L,O])=>{let V=new B(new Re(.08,.72,.08),g);V.position.set(P+L,.36,H+O),n.add(V)})})});let m=new B(new Re(2.2,.95,.9),r(9068339));m.position.set(0,.48,-i/2+1.9),m.castShadow=!0,n.add(m);let y={kakashi:[13620957,2898506,1976115],guy:[1315860,3116878,1976864],jiraya:[15263455,11549230,2764605],asuma:[2829104,3820095,2501434],orochimaru:[1776416,14209988,2764605],minato:[15910205,15265007,2767450]}[q.teacher]||[9080726,4151876,2501434],x=new Ee;x.position.set(-1.85,0,-i/2+2.3),x.rotation.y=Math.PI*.88,n.add(x);let v=$t({hair:"black",outfit:"navy",skin:"tan"});x.add(v.root),$t({hair:"black",outfit:"navy",skin:"tan"},{backend:"vrm",url:"./assets/HairSample_Male.vrm",scale:.95,dress:{tops:y[1],shadeTops:y[1],bottoms:y[2],shadeBottoms:y[2],hair:y[0],shadeHair:y[0]},onReady:P=>{v&&v.root&&v.root.parent===x&&x.remove(v.root),x.add(P.root),v=P}}),[[-4.2,3.1,1.6],[4.2,3.1,1.6],[0,3.2,-3.2]].forEach(([P,H,W])=>{let L=new on(16767392,6,12,2);L.position.set(P,H,W),n.add(L)});let M=new Ee;M.position.set(0,0,i/2-2.2),M.rotation.y=Math.PI,n.add(M);let w=$t({...q,headband:!0});M.add(w.root),$t({...q,headband:!0},{backend:"vrm",onReady:P=>{w&&w.root&&w.root.parent===M&&M.remove(w.root),M.add(P.root),w=P}});let R=new Nt(60,390/844,.1,80);R.position.set(0,2.6,i/2+1),R.lookAt(0,1.4,-2);let U=.55,T=[{minX:-t/2,maxX:t/2,minZ:-i/2-1,maxZ:-i/2+U},{minX:-t/2-1,maxX:-t/2+U,minZ:-i/2,maxZ:i/2},{minX:t/2-U,maxX:t/2+1,minZ:-i/2,maxZ:i/2},{minX:-t/2,maxX:-1.9,minZ:i/2-U,maxZ:i/2+1},{minX:1.9,maxX:t/2,minZ:i/2-U,maxZ:i/2+1},{minX:-1.2,maxX:1.2,minZ:-i/2+1.4,maxZ:-i/2+2.5}],S=[{id:"academy_exit",kind:"place",pos:new E(0,0,i/2-.9),radius:1.3,label:"\u0627\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629"},{id:"academy_board",kind:"place",pos:new E(0,0,-i/2+1.6),radius:2.6,label:"\u0628\u0635 \u0639\u0644\u0649 \u0627\u0644\u0633\u0628\u0648\u0631\u0629"},{id:"academy_sensei",kind:"place",pos:new E(0,0,-i/2+3.1),radius:1.5,label:"\u0643\u0644\u0651\u0645 \u0627\u0644\u0645\u0639\u0644\u0651\u0645"}];return{scene:n,camera:R,avatar:M,lights:e,interactables:S,world:{colliders:T,interactables:S,villagers:[],castNpcs:[]},get rig(){return w},heading:Math.PI,camYaw:Math.PI,t:0,tick(P,H){if(this.t=P,Ve){Z0(this,H,P);return}let W=ge.speed;W>.05?(M.rotation.y=Ll(M.rotation.y,Math.atan2(ge.dir.x,ge.dir.z),1-Math.exp(-H*12)),w&&w.parts?W>2.3?Nu(w.parts,P*12):Ir(w.parts,P*(6.2+W*1.4),Math.max(.45,Math.min(1,W/2.4))):w&&$n(w,W>2.3?"run":"walk",P,{speed:W},H),this.heading=M.rotation.y):w&&w.parts?ci(w.parts,P,.4):w&&$n(w,"idle",P,{seed:.4},H),v&&$n(v,"idle",P,{seed:.9},H),window.__freezeYaw!=null&&(M.rotation.y=window.__freezeYaw),M.position.x=ge.pos.x,M.position.z=ge.pos.z,this.camYaw=Ll(this.camYaw,this.heading,1-Math.exp(-H*2.2));let L=Math.sin(this.camYaw),O=Math.cos(this.camYaw);R.position.lerp(new E(ge.pos.x-L*4.1,2.5,ge.pos.z-O*4.1),1-Math.exp(-H*4)),R.lookAt(ge.pos.x+L*3.2,1.5,ge.pos.z+O*3.2),Zu(H)}}}function vb(){let n=new ji;n.background=Cr(),n.fog=new ws(13625074,.012);let e=Pr(n,{key:16774358,keyIntensity:2.7}),t=new Mn(16774890,1.1);t.position.set(2.4,3.6,3.2),n.add(t,t.target);let i=new Mn(16771540,.62);i.position.set(-2.4,1.4,2.4),n.add(i,i.target);let s=new Mn(16777215,.3);s.position.set(-1.4,2.2,-3),n.add(s,s.target);let r=new on(16774370,1.5,4.2,2);n.add(r),M0(n,12);let o=I0(n);q.activeMission?setTimeout(()=>{ju(q.activeMission.target),Bo(`\u0645\u0647\u0645\u0629 D \xB7 ${q.activeMission.title} \u2014 ${q.activeMission.place}`)},0):setTimeout(()=>Bo(""),0);let a=new Ee;a.position.set(0,0,9),a.rotation.y=Math.PI,q.phase==="child"&&a.scale.setScalar(.62),n.add(a);let l=$t(q);a.add(l.root),$t(q,{backend:"vrm",onReady:h=>{a.remove(l.root),a.add(h.root),l=h,window.__vrmReady=!0,window.__playerActor=h}});let c=new Nt(54,390/844,.1,160);return c.position.set(0,3.2,15),c.lookAt(0,1.35,4),{scene:n,camera:c,avatar:a,world:o,lights:e,get rig(){return l},heading:Math.PI,camYaw:Math.PI,t:0,forceWalk:/walk/.test(location.hash),tick(h,u){if(this.t=h,Ve){Z0(this,u,h);return}let d=ge.speed;if(d>.05||this.forceWalk){let M=Math.atan2(ge.dir.x,ge.dir.z);a.rotation.y=Ll(a.rotation.y,M,1-Math.exp(-u*12)),$n(l,d>2.3?"run":"walk",h,{speed:d},u),this.heading=a.rotation.y}else $n(l,"idle",h,{seed:.4},u);a.position.x=ge.pos.x,a.position.z=ge.pos.z,this.focus||(this.focus=new E(ge.pos.x,1.4,ge.pos.z));let f=1-Math.exp(-u*5.5);if(this.focus.x+=(ge.pos.x-this.focus.x)*f,this.focus.z+=(ge.pos.z-this.focus.z)*f,window.__camLock){Bu(o.villagers,u,h,ge.pos);return}this.camYaw=Ll(this.camYaw,this.heading,1-Math.exp(-u*2.6));let g=4.25+Math.min(.4,ge.speed*.09),_=Math.sin(this.camYaw),m=Math.cos(this.camYaw),p=new E(this.focus.x-_*g,2.12,this.focus.z-m*g);c.position.lerp(p,1-Math.exp(-u*4.5));let y=new E(this.focus.x+_*3,1.34,this.focus.z+m*3);this.look||(this.look=y.clone()),this.look.lerp(y,1-Math.exp(-u*7)),c.lookAt(this.look);{let M=c.position.clone().sub(a.position);M.y=0,M.lengthSq()>1e-4&&M.normalize().multiplyScalar(.85),r.position.set(a.position.x+M.x,1.52,a.position.z+M.z)}Bu(o.villagers,u,h,ge.pos),Ds&&(Ds.userData.ring.scale.setScalar(1+Math.sin(h*3)*.07),Ds.userData.core.position.y=1.35+Math.sin(h*2.2)*.12),Ab(),Zu(u),o.castNpcs.forEach(M=>{if(M.actor&&M.actor.kind==="vrm"){M.actor.ready&&M.actor.play&&M.actor.play("idle",h+M.spec.pos[0],{seed:.35});return}M.parts&&w0(M.spec.id,M.parts,h+M.spec.pos[0])}),o.interactables.forEach((M,w)=>{M.kind!=="scroll"||!M.obj||(M.obj.position.y=(M.obj.userData.baseY||.66)+Math.sin(h*1.8+w)*.07,M.obj.rotation.y=h*.9)}),q.chakra<q.chakraMax&&(q.chakra=Math.min(q.chakraMax,q.chakra+u*.9),ui());let x=!1;for(let M in q.cd)q.cd[M]>0&&(q.cd[M]=Math.max(0,q.cd[M]-u),x=!0);x&&en(),Pl>0&&(Pl-=u,l&&l.parts&&E0(l.parts,Math.max(0,Math.min(1,1-Pl/.62)))),q.tod=(q.tod+u/420)%1;let v=Math.max(0,Math.sin(q.tod*Math.PI*2-Math.PI/2)*.5+.5);e.dir.intensity=1.1+v*1.9,e.dir.position.set(8*Math.cos(q.tod*Math.PI*2),5+v*9,7),e.hemi.intensity=.9+v*.7,Jn.toneMappingExposure=.9+v*.25,Te("todChip")&&(Te("todChip").textContent=v>.55?"\u0646\u0647\u0627\u0631":v>.2?"\u0645\u063A\u0631\u0628":"\u0644\u064A\u0644")}}}function Ll(n,e,t){let i=(e-n+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),n+i*t}var Te=n=>document.getElementById(n);function Ur(n){q.screen=n,n==="academy"&&q.phase==="child"&&(q.phase="academy",q.rank="student",en()),document.body.dataset.screen=n,fe=n==="creator"?mb():n==="field"?gb():n==="lineup"?_b():n==="academy"?xb():vb(),document.body.dataset.screen=n==="academy"?"village":n,(n==="village"||n==="field"||n==="academy")&&(ge={pos:new E(0,0,0),dir:new E(0,0,-1),speed:0},n==="village"&&ge.pos.set(0,0,9),n==="village"&&q.phase==="child"&&!q.intro&&(q.intro=1,en(),setTimeout(()=>Ht("\u0627\u0646\u062A \u0644\u0633\u0647 \u0635\u063A\u064A\u0631\u060C \u0648\u0627\u0644\u0642\u0631\u064A\u0629 \u0643\u0628\u064A\u0631\u0629. \u0623\u0648\u0644 \u062E\u0637\u0648\u0629: \u0628\u0627\u0628 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629."),1200),setTimeout(()=>Ht("\u0631\u0648\u062D \u0644\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0627\u0644\u0644\u064A \u0641\u064A \u0646\u0635 \u0627\u0644\u0642\u0631\u064A\u0629\u060C \u0648\u0644\u0645\u0627 \u062A\u062F\u062E\u0644\u0647\u0627 \u062A\u0628\u062F\u0623 \u0631\u062D\u0644\u062A\u0643."),6200)),n==="academy"&&ge.pos.set(0,0,2.4),ui()),Fo()}function Ho(){if(q.screen!=="creator"||!fe)return;let{scene:n,character:e}=fe;n.remove(e);let t=$t(q).root;t.rotation.y=e.rotation.y,n.add(t),fe.character=t}function ui(){let n={uchiha:"\u0623\u0648\u062A\u0634\u064A\u0647\u0627",hyuga:"\u0647\u064A\u0648\u063A\u0627",nara:"\u0646\u0627\u0631\u0627",inuzuka:"\u0625\u064A\u0646\u0648\u0632\u0648\u0643\u0627",none:"\u0628\u0644\u0627 \u0639\u0634\u064A\u0631\u0629"},e={child:"\u0637\u0641\u0644",student:"\u0637\u0627\u0644\u0628 \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629",genin:"\u063A\u064A\u0646\u064A\u0646",chunin:"\u062A\u0634\u0648\u0646\u064A\u0646"};Te("hudName")&&(Te("hudName").textContent=q.name||"\u0647\u064A\u0631\u0648"),Te("hudClan")&&(Te("hudClan").textContent=n[q.clan]||"\u0628\u0644\u0627 \u0639\u0634\u064A\u0631\u0629");let t=q.phase==="child"?e.child:e[q.rank]||"\u0637\u0627\u0644\u0628 \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629";Te("hudRank")&&(Te("hudRank").textContent=t),Te("hudLevel")&&(Te("hudLevel").textContent=`\u0627\u0644\u0645\u0633\u062A\u0648\u0649 ${It(q.level)}`),Te("hudXp")&&(Te("hudXp").textContent=`${It(q.xp)}/${It(q.xpMax)}`),Te("hudXpBar")&&(Te("hudXpBar").style.width=`${q.xp/q.xpMax*100}%`),Te("hudHp")&&(Te("hudHp").textContent=`${It(q.hp)}/${It(q.hpMax)}`),Te("hudHpBar")&&(Te("hudHpBar").style.width=`${q.hp/q.hpMax*100}%`),Te("hudChakra")&&(Te("hudChakra").textContent=`${It(q.chakra)}/${It(q.chakraMax)}`),Te("hudChakraBar")&&(Te("hudChakraBar").style.width=`${q.chakra/q.chakraMax*100}%`),Te("hudRyo")&&(Te("hudRyo").textContent=It(q.ryo)),en()}var yb=["\u0660","\u0661","\u0662","\u0663","\u0664","\u0665","\u0666","\u0667","\u0668","\u0669"];function It(n){return String(n).replace(/\d/g,e=>yb[+e]).replace(/\B(?=(\d{3})+(?!\d))/g,"\u066C")}var Ve=null,Nr=null;function X0(){if(Nr)return Nr;let n=document.createElement("div");return n.id="talkBar",n.setAttribute("dir","rtl"),n.style.cssText=["position:fixed","left:10px","right:10px","bottom:10px","z-index:70","display:none","max-width:720px","margin:0 auto","padding:12px 16px 14px","border-radius:16px","border:1px solid rgba(53,208,106,.30)","background:rgba(8,11,9,.95)","box-shadow:0 12px 34px rgba(0,0,0,.55)","direction:rtl","text-align:right","font-family:Cairo,system-ui,sans-serif","color:#eaf5ec"].join(";"),n.innerHTML='<div id="talkName" style="direction:rtl;unicode-bidi:plaintext;font-weight:700;color:#35d06a;font-size:14px;padding-bottom:6px;margin-bottom:8px;border-bottom:1px solid rgba(255,255,255,.09)"></div><div id="talkLine" style="direction:rtl;unicode-bidi:plaintext;font-size:16px;line-height:1.7"></div><div style="text-align:left;margin-top:10px"><span id="talkNext" style="display:inline-block;padding:8px 20px;border-radius:999px;background:#ff8a1f;color:#141414;font-weight:700;font-size:14px">\u0643\u0645\u0651\u0644 \u2039</span></div>',document.body.appendChild(n),n.addEventListener("pointerdown",e=>{e.preventDefault(),Yu()}),Nr=n,n}function q0(n,e,t){let i=Ui.find(c=>c.id===n),s=fe&&fe.world,r=s&&s.interactables.find(c=>c.id===n);if(!i||!r||!r.obj){t&&t();return}Ve={id:n,spec:i,obj:r.obj,lines:e,i:0,onDone:t,snap:!0},ge.speed=0;let o=X0();o.style.display="block",["joystick","actionBtn"].forEach(c=>{let h=document.getElementById(c);h&&(h.style.display="none")});let a=document.querySelector(".quick");a&&(a.style.display="none");let l=document.querySelector(".hud");if(l&&(l.style.display="none"),Y0(),Di){Di=null;let c=J0();c&&c.classList.remove("show")}}function Y0(){if(!Ve)return;let n=X0();n.querySelector("#talkName").textContent=Ve.spec.name,n.querySelector("#talkLine").textContent=Ve.lines[Ve.i]||"",n.querySelector("#talkNext").textContent=Ve.i+1>=Ve.lines.length?"\u062E\u0644\u0635\u0646\u0627 \u2039":"\u0643\u0645\u0651\u0644 \u2039"}function Yu(){if(Ve){if(Ve.i+=1,Ve.i>=Ve.lines.length){let n=Ve.onDone;j0(),n&&n();return}Y0()}}function j0(){let n=Ve&&Ve.sc;n&&n.camera&&n.camera.fov!==Gu&&(n.camera.fov=Gu,n.camera.updateProjectionMatrix()),Ve=null,Nr&&(Nr.style.display="none"),["joystick","actionBtn"].forEach(i=>{let s=document.getElementById(i);s&&(s.style.display="")});let e=document.querySelector(".quick");e&&(e.style.display="");let t=document.querySelector(".hud");t&&(t.style.display="")}var Gu=60;function Z0(n,e,t){if(!Ve||!Ve.obj){j0();return}Ve.sc=n,Ve.snap&&(Gu=n.camera.fov);let i=Ve.obj.userData&&Ve.obj.userData.rig,s=i&&i.bones&&i.bones.J_Bip_C_Head,r,o;if(s)r=s.getWorldPosition(new E),o=r.y-.16;else{let d=new yn().setFromObject(Ve.obj);r=d.isEmpty()?Ve.obj.getWorldPosition(new E).setY(1.5):new E((d.min.x+d.max.x)/2,d.max.y-.16,(d.min.z+d.max.z)/2),o=d.isEmpty()?r.y-.3:d.max.y-.42}let a=new E(ge.pos.x,0,ge.pos.z),l=s?-.62:0;Ve.obj.rotation.y=Math.atan2(a.x-r.x,a.z-r.z)+l;let c=a.clone().sub(r).setY(0).normalize(),h=new E(-c.z,0,c.x),u=r.clone().addScaledVector(c,1.95).addScaledVector(h,1.4);{let d=Ve.obj.userData&&Ve.obj.userData.actor;if(d){let f=Ve.obj.rotation.y,_=Math.atan2(u.x-r.x,u.z-r.z)-f;for(;_>Math.PI;)_-=Math.PI*2;for(;_<-Math.PI;)_+=Math.PI*2;d.headYaw=Math.max(-.35,Math.min(.35,-_)*.5)}}u.y=s?r.y+.2:o+.1,Ve.snap?(n.camera.position.copy(u),Ve.snap=!1):n.camera.position.lerp(u,1-Math.exp(-e*6)),n.camera.fov!==42&&(n.camera.fov=42,n.camera.updateProjectionMatrix()),n.camera.lookAt(r.x,o,r.z),n.rig&&$n(n.rig,"idle",t,{seed:.2},e)}function $0(n){let e=Ui.find(t=>t.id===n);return e?n==="hokage"?[e.line,"\u0644\u0648 \u062C\u0627\u0647\u0632\u060C \u0627\u0641\u062A\u062D \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0647\u0645\u0627\u062A \u0648\u0627\u062E\u062A\u0627\u0631 \u0645\u0647\u0645\u0629 \u0645\u0646 \u0631\u062A\u0628\u062A\u0643."]:n==="iruka"?[e.line,"\u0627\u062F\u062E\u0644 \u0627\u0644\u0641\u0635\u0644 \u0645\u0646 \u0627\u0644\u0628\u0627\u0628\u060C \u0648\u0627\u0628\u062F\u0623 \u0628\u0623\u0648\u0644 \u062C\u0648\u062A\u0633\u0648 \u0641\u064A \u0627\u0644\u0633\u0628\u0648\u0631\u0629."]:n==="kakashi"?[e.line,"\u0645\u062A\u0623\u062E\u0631 \u0643\u0627\u0644\u0639\u0627\u062F\u0629. \u064A\u0627\u0644\u0627\u060C \u0639\u0646\u062F\u0646\u0627 \u0634\u063A\u0644."]:[e.line]:[]}var Di=null,J0=()=>Te("actionBtn"),Mb=()=>Te("actionLabel");function $n(n,e,t,i={},s=1/60){n&&(n.tick&&n.tick(s),n.parts?e==="run"?Nu(n.parts,t*12):e==="walk"?Ir(n.parts,t*(6.2+(i.speed||1)*1.4),Math.max(.45,Math.min(1,(i.speed||1)/2.4))):e==="punch"?Sl(n.parts,i.k||0):ci(n.parts,t,i.seed||0):n.play&&n.play(e,t,i))}function Eb(){if(!fe||q.screen!=="village"&&q.screen!=="academy")return;let n=null,e=1/0;fe.world.interactables.forEach(i=>{let s=i.pos||i.obj.position,r=Math.hypot(s.x-ge.pos.x,s.z-ge.pos.z);r<i.radius&&r<e&&(n=i,e=r)}),Di=n;let t=J0();t&&(n?(t.classList.add("show"),Mb().textContent=n.label):t.classList.remove("show"))}function wb(){if(Ve){Yu();return}if(Di){if(Di.kind==="npc"){let n=Di.id,e=$0(n);e.length?q0(n,e,()=>Il(n)):Il(n);return}K0(Di.id)}}function Il(n){if(n==="hokage"){Q0();return}let e=Ui.find(s=>s.id===n);if(!e)return;Te("npcName").textContent=e.name,Te("npcRole").textContent=e.role,Te("npcLine").textContent=`"${e.line}"`;let t=q.training[n]||0;Te("npcTrainCount").textContent=`${It(t)} \u062C\u0644\u0633\u0627\u062A \u062A\u062F\u0631\u064A\u0628`;let i=Te("npcJutsu");i.innerHTML="",e.teaches.length?e.teaches.forEach(s=>{let r=wn[s],o=!!q.learned[s],a=t>=r.req,l=document.createElement("div");l.className="jrow",l.innerHTML=`
        <div class="jic">${o?"\u2713":a?"!":"\u{1F512}"}</div>
        <div class="jmain">
          <div class="jname">${r.name}</div>
          <div class="jmeta">${o?"\u0627\u062A\u0639\u0644\u0645\u062A\u0647\u0627 \u0645\u0646\u0647":a?"\u062C\u0627\u0647\u0632 \u064A\u062A\u0639\u0644\u0651\u0645\u0647\u0627":`\u0641\u0627\u0636\u0644 ${It(r.req-t)} \u062C\u0644\u0633\u0627\u062A \u062A\u062F\u0631\u064A\u0628`}</div>
        </div>
        <div class="jcost">${It(r.cost)}</div>`,i.appendChild(l)}):i.innerHTML='<div class="empty">\u0645\u0634 \u0645\u062F\u0631\u0651\u0628 \u2014 \u0628\u0633 \u0639\u0646\u062F\u0647 \u0643\u0644\u0627\u0645 \u0648\u062D\u0643\u0627\u064A\u0627\u062A \u0639\u0646 \u0627\u0644\u0642\u0631\u064A\u0629.</div>',Te("trainBtn").textContent=e.teaches.length?"\u0627\u062A\u062F\u0631\u0651\u0628 \u0645\u0639\u0647":"\u0627\u062A\u0643\u0644\u0645 \u0645\u0639\u0647",Te("trainBtn").dataset.npc=n,Hs("npcSheet")}function Tb(){let n=Te("trainBtn").dataset.npc,e=Ui.find(i=>i.id===n);if(!e)return;q.training[n]=(q.training[n]||0)+1;let t=null;e.teaches.forEach(i=>{let s=wn[i];!q.learned[i]&&q.training[n]>=s.req&&(q.learned[i]="teacher",t=s)}),q.xp=Math.min(q.xpMax,q.xp+25),q.ryo+=20,en(),ui(),Il(n),Ht(t?`\u0627\u062A\u0639\u0644\u0645\u062A ${t.name} \u0645\u0646 ${e.short}`:`\u062A\u062F\u0631\u064A\u0628 +\u0661 \xB7 ${e.short} \u0634\u0627\u064A\u0641 \u062A\u0642\u062F\u0645\u0643`)}function K0(n){if(n==="hokage"){Q0();return}if(n==="arena"){Ur("field"),Ht("\u0633\u0627\u062D\u0629 \u0627\u0644\u0645\u0639\u0631\u0643\u0629 \xB7 \u0627\u062A\u062D\u0631\u0643 \u0648\u0627\u0642\u062A\u0631\u0628 \u0648\u0627\u0636\u0631\u0628");return}if(n.indexOf("scroll_")===0){let e=fe&&fe.world,t=e&&e.interactables.find(s=>s.id===n);if(!t||!t.jutsu)return;let i=wn[t.jutsu];if(!i)return;if(q.learned[t.jutsu]){Ht("\u0627\u0644\u0633\u0643\u0631\u0648\u0644 \u062F\u0647 \u062E\u062F\u062A\u0647 \u0642\u0628\u0644 \u0643\u062F\u0647");return}q.learned[t.jutsu]="scroll",q.xp=Math.min(q.xpMax,q.xp+40),en(),ui(),t.obj&&t.obj.parent&&t.obj.parent.remove(t.obj),e.interactables=e.interactables.filter(s=>s.id!==n),Ht(`\u0644\u0642\u064A\u062A \u0633\u0643\u0631\u0648\u0644 ${i.name}! \u0628\u0642\u062A \u0645\u0639\u0627\u0643`);return}if(n==="academy"){let e=q.phase==="child";e&&(q.phase="academy",q.rank="student",en()),Ur("academy"),Ht(e?"\u062F\u062E\u0644\u062A \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629. \u0645\u0646 \u0647\u0646\u0627 \u0628\u062A\u0628\u062F\u0623.":"\u062F\u062E\u0644\u062A \u0641\u0635\u0644 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629");return}if(n==="academy_sensei"){Wu();return}if(n==="village_gate"){Sb();return}if(n==="academy_exit"){Ur("village"),ge.pos.set(-9.2,0,-6.4),Ht("\u0631\u062C\u0639\u062A \u0627\u0644\u0634\u0627\u0631\u0639");return}if(n==="academy_board"){Hs("academySheet");return}if(n==="training"){q.training.self=(q.training.self||0)+1,q.xp=Math.min(q.xpMax,q.xp+30),en(),ui(),Ht("\u062A\u0645\u0631\u064A\u0646 \u0641\u064A \u0627\u0644\u0633\u0627\u062D\u0629 \xB7 +\u0663\u0660 \u062E\u0628\u0631\u0629");return}n==="shop"&&Hs("shopSheet")}function Sb(){if(q.path==="left"){Ht("\u0627\u0646\u062A \u0645\u0627\u0634\u064A \u0644\u0648\u062D\u062F\u0643. \u0627\u0644\u0633\u0643\u0631\u0648\u0644\u0627\u062A \u0641\u064A \u0627\u0644\u0633\u0627\u062D\u0629 \u0647\u064A \u0645\u062F\u0631\u0633\u062A\u0643.");return}Hs("gateSheet")}function bb(){q.path="left",en(),Dr(),Ht("\u0633\u064A\u0628\u062A \u0627\u0644\u0642\u0631\u064A\u0629. \u0645\u0646 \u0647\u0646\u0627 \u0627\u0646\u062A \u0644\u0648\u062D\u062F\u0643\u060C \u0648\u0627\u0644\u062C\u062A\u0633\u0648 \u0647\u062A\u062C\u064A\u0628\u0647 \u0628\u0646\u0641\u0633\u0643.")}function Wu(){if(q.path==="left"){Ht("\u0627\u0646\u062A \u0633\u0628\u062A \u0627\u0644\u0642\u0631\u064A\u0629\u060C \u0645\u0641\u064A\u0634 \u0645\u0639\u0644\u0651\u0645 \u0647\u064A\u0633\u062A\u0646\u0627\u0643.");return}if(!q.teacher){let n=H0();q.teacher=n.id,en(),Xu(n,!0),Ht(`\u0627\u0644\u0642\u0631\u0639\u0629 \u0648\u0642\u0639\u062A \u0639\u0644\u0649 ${n.short}`);return}Xu(zu(q.teacher),!1)}function Xu(n,e){if(!n)return;Te("teachName").textContent=n.name,Te("teachStyle").textContent=n.style,Te("teachLine").textContent=`"${n.line}"`;let t=q.training["t_"+n.id]||0;Te("teachCount").textContent=e?"\u0627\u0644\u0645\u0639\u0644\u0651\u0645 \u0628\u062A\u0627\u0639\u0643":`${It(t)} \u062C\u0644\u0633\u0629 \u062A\u062F\u0631\u064A\u0628`;let i=Te("teachTree");i.innerHTML="",n.tree.forEach(([l,c],h)=>{let u=wn[l]||{},d=!!q.learned[l],f=u.req||h+1,g=document.createElement("div");g.className="jrow"+(d?" on":""),g.innerHTML=`<div class="jic">${d?"\u2713":n.real?t>=f?"!":"\u{1F512}":"\xB7"}</div>
      <div class="jmain"><div class="jname">${c}</div>
      <div class="jmeta">${d?"\u0627\u062A\u0639\u0644\u0645\u062A\u0647\u0627":n.real?t>=f?"\u062C\u0627\u0647\u0632\u0629 \u062A\u062A\u0639\u0644\u0651\u0645":`\u0641\u0627\u0636\u0644 ${It(f-t)} \u062C\u0644\u0633\u0627\u062A`:"\u0644\u0633\u0647 \u0645\u0634 \u0645\u0641\u062A\u0648\u062D\u0629"}</div></div>
      <div class="jcost">${n.real?It(u.cost||0):""}</div>`,i.appendChild(g)});let s=Te("teachTrainBtn"),r=Te("teachNote");n.real?(s.style.display="block",s.dataset.teacher=n.id,s.textContent="\u0627\u062A\u062F\u0631\u0651\u0628 \u0645\u0639 "+n.short,r.style.display="none"):(s.style.display="none",r.style.display="block",r.textContent=`${n.short} \u0645\u0648\u062C\u0648\u062F \u0641\u064A \u0627\u0644\u0642\u0635\u0629\u060C \u0648\u0634\u062C\u0631\u062A\u0647 \u0645\u062A\u062E\u0637\u0637\u0629\u060C \u0628\u0633 \u0627\u0644\u062A\u062F\u0631\u064A\u0628 \u0645\u0639\u0627\u0647 \u0644\u0633\u0647 \u0645\u0634 \u0645\u0628\u0646\u064A. \u0644\u0648 \u0627\u0644\u0642\u0631\u0639\u0629 \u0648\u0642\u0639\u062A \u0639\u0644\u064A\u0643 \u0647\u0646\u0627\u060C \u0627\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0648\u0627\u0631\u062C\u0639 \u062A\u0627\u0646\u064A \u0648\u0627\u0646\u062A \u0647\u062A\u0644\u0627\u0642\u064A \u0645\u0639\u0644\u0651\u0645 \u062A\u0627\u0646\u064A \u2014 \u0623\u0648 \u0643\u0645\u0651\u0644 \u0628\u0627\u0644\u062C\u062A\u0633\u0648 \u0627\u0644\u0644\u064A \u0645\u0639\u0627\u0643.`);let o=n.real?s:r,a=Te("teachTree").previousElementSibling;a&&a.parentNode&&a.parentNode.insertBefore(o,a),Hs("teacherSheet")}function Rb(){let n=Te("teachTrainBtn").dataset.teacher,e=zu(n);if(!e||!e.real)return;let t="t_"+e.id;q.training[t]=(q.training[t]||0)+1;let i=null;e.teaches.forEach(s=>{let r=wn[s];r&&!q.learned[s]&&q.training[t]>=(r.req||1)&&(q.learned[s]="teacher",i=r)}),q.xp=Math.min(q.xpMax,q.xp+25),en(),ui(),Xu(e,!1),Ht(i?`\u0627\u062A\u0639\u0644\u0645\u062A ${i.name} \u0645\u0646 ${e.short}`:`\u062A\u062F\u0631\u064A\u0628 +\u0661 \xB7 ${e.short} \u0634\u0627\u064A\u0641 \u062A\u0642\u062F\u0645\u0643`)}function Q0(){eg(),Hs("hokageSheet")}function eg(){let n=Te("missionList");if(!n)return;let e=q.activeMission;n.innerHTML=ig.map((t,i)=>{let s=t.rank==="C"&&q.level<5,r=e&&e.i===i,o=(q.missions||[]).includes(i);return`<div class="mrow ${s?"locked":""} ${r?"running":""}" data-mi="${s?"":i}">
      <div class="mrank">${t.rank}</div>
      <div class="jmain"><div class="jname">${t.title}</div>
        <div class="jmeta">${t.place}${t.kind==="delivery"?" \xB7 \u062A\u0648\u0635\u064A\u0644 \u0645\u0631\u062D\u0644\u062A\u064A\u0646":""} \xB7 ${It(t.ryo)} \u0631\u064A\u0648 \xB7 ${It(t.xp)} \u062E\u0628\u0631\u0629</div></div>
      <div class="jcost">${s?`\u0645\u062D\u062A\u0627\u062C \u0645\u0633\u062A\u0648\u0649 ${It(5)}`:r?"\u0634\u063A\u0627\u0644\u0629":o?"\u062E\u0644\u0635\u062A\u0647\u0627":"\u0627\u0642\u0628\u0644"}</div>
    </div>`}).join(""),n.querySelectorAll(".mrow[data-mi]").forEach(t=>{let i=parseInt(t.dataset.mi,10);isNaN(i)||t.addEventListener("click",()=>ng(i))})}function Bo(n){let e=Te("objective");if(!e)return;let t=Te("objectiveText");t&&(t.textContent=n||""),e.classList.toggle("on",!!n)}var Ds=null;function tg(){Ds&&fe&&fe.scene&&fe.scene.remove(Ds),Ds=null}function ju(n){if(tg(),!fe||!fe.scene||!n)return;let e=new Ee;e.position.set(n[0],0,n[1]);let t=new B(new Ln(1.15,.075,10,44),new Ye({color:16747039}));t.rotation.x=-Math.PI/2,t.position.y=.07,e.add(t);let i=new B(new et(.5,.5,7,20,1,!0),new Ye({color:16761963,transparent:!0,opacity:.2,side:Lt,depthWrite:!1}));i.position.y=3.5,e.add(i);let s=new B(new vt(.17,12,10),new Ye({color:16770736}));s.position.y=1.35,e.add(s),e.userData.ring=t,e.userData.core=s,fe.scene.add(e),Ds=e}function ng(n){let e=ig[n];if(!e)return;if(e.rank==="C"&&q.level<5){Ht(`\u0627\u0644\u0645\u0647\u0645\u0629 \u062F\u064A \u0645\u062D\u062A\u0627\u062C\u0629 \u0645\u0633\u062A\u0648\u0649 ${It(5)}`);return}if(q.activeMission){Ht("\u062E\u0644\u0635 \u0627\u0644\u0645\u0647\u0645\u0629 \u0627\u0644\u0644\u064A \u0641\u064A \u0625\u064A\u062F\u0643 \u0627\u0644\u0623\u0648\u0644");return}let t=e.kind==="delivery";q.activeMission={i:n,title:e.title,place:e.place,ryo:e.ryo,xp:e.xp,kind:e.kind||"reach",stage:t?1:0,target:t?e.pickup:e.target,finalTarget:e.target,pickupPlace:e.pickupPlace||""},en(),ju(q.activeMission.target),Bo(t?`\u0645\u0647\u0645\u0629 ${e.rank} \xB7 ${e.title} \u2014 \u0627\u0633\u062A\u0644\u0645 \u0645\u0646 ${e.pickupPlace}`:`\u0645\u0647\u0645\u0629 ${e.rank} \xB7 ${e.title} \u2014 ${e.place}`),Dr(),Ht("\u0642\u0628\u0644\u062A \u0627\u0644\u0645\u0647\u0645\u0629. \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0628\u0631\u062A\u0642\u0627\u0644\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0636"),eg()}function Ab(){let n=q.activeMission;if(!(!n||!ge||!n.target)&&!(Math.hypot(n.target[0]-ge.pos.x,n.target[1]-ge.pos.z)>=2.6)){if(n.kind==="delivery"&&n.stage===1){n.stage=2,n.target=n.finalTarget,en(),ju(n.target),Bo(`\u0645\u0647\u0645\u0629 \xB7 ${n.title} \u2014 \u0648\u062F\u0651\u064A\u0647\u0627 ${n.place}`),Ht("\u062E\u062F\u062A \u0627\u0644\u0634\u062D\u0646\u0629. \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u0641\u064A "+n.place);return}Cb()}}function Cb(){let n=q.activeMission;n&&(q.ryo+=n.ryo,q.xp=Math.min(q.xpMax,q.xp+n.xp),q.missions=(q.missions||[]).concat(n.i),q.activeMission=null,tg(),Bo(""),en(),ui(),Ht(`\u062E\u0644\u0635\u062A: ${n.title} \xB7 +${It(n.ryo)} \u0631\u064A\u0648 \xB7 +${It(n.xp)} \u062E\u0628\u0631\u0629`))}var ig=[{rank:"D",title:"\u0634\u062D\u0646\u0629 \u062F\u0648\u0627 \u0644\u0644\u0645\u0633\u062A\u0634\u0641\u0649",place:"\u0627\u0644\u0645\u0633\u062A\u0634\u0641\u0649",kind:"delivery",pickup:[1.6,6.6],target:[-8.4,7],ryo:380,xp:130,pickupPlace:"\u062F\u0643\u0627\u0646 \u0627\u0644\u0639\u0637\u0627\u0631"},{rank:"D",title:"\u062A\u0648\u0635\u064A\u0644 \u0631\u0633\u0627\u0644\u0629 \u0644\u0645\u0632\u0631\u0639\u0629 \u0633\u0627\u0633\u0643\u064A",place:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0642\u0631\u064A\u0629",ryo:350,xp:120,target:[1.6,6.6]},{rank:"D",title:"\u062F\u0648\u0631\u064A\u0627\u062A \u0639\u0644\u0649 \u0633\u0648\u0631 \u0627\u0644\u0642\u0631\u064A\u0629",place:"\u0627\u0644\u0633\u0648\u0631 \u0627\u0644\u0634\u0631\u0642\u064A",ryo:300,xp:100,target:[8.6,-8]},{rank:"D",title:"\u0644\u0645\u0651 \u0627\u0644\u0642\u0637\u0637 \u0627\u0644\u0636\u0627\u064A\u0639\u0629",place:"\u0627\u0644\u062D\u0648\u0627\u0631\u064A",ryo:250,xp:90,target:[-8.4,7]},{rank:"D",title:"\u0623\u0643\u0644 \u0644\u0644\u0642\u0637\u0637 \u0627\u0644\u0636\u0627\u064A\u0639\u0629",place:"\u0627\u0644\u062D\u064A",kind:"delivery",pickup:[8.6,-8],target:[1.6,6.6],ryo:320,xp:110,pickupPlace:"\u0628\u0633\u0637\u0629 \u0627\u0644\u0633\u0648\u0642"},{rank:"C",title:"\u062D\u0631\u0627\u0633\u0629 \u0642\u0627\u0641\u0644\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",place:"\u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0635\u062D\u0631\u0627\u0648\u064A",ryo:900,xp:300},{rank:"C",title:"\u062A\u0623\u0645\u064A\u0646 \u062C\u0633\u0631 \u0627\u0644\u0642\u0631\u064A\u0629",place:"\u0627\u0644\u0646\u0647\u0631",ryo:1100,xp:360}];function Hs(n){document.querySelectorAll(".sheet-panel").forEach(e=>e.classList.remove("show")),document.body.classList.add("sheet-open"),Te("scrim").classList.add("show"),Te(n).classList.add("show")}function Dr(){document.querySelectorAll(".sheet-panel").forEach(n=>n.classList.remove("show")),document.body.classList.remove("sheet-open"),Te("scrim").classList.remove("show")}var B0=null;function Ht(n){let e=Te("toast");e&&(e.textContent=n,e.classList.add("show"),clearTimeout(B0),B0=setTimeout(()=>e.classList.remove("show"),2200))}function sg(){let n=Object.keys(wn),e=r=>"#"+r.toString(16).padStart(6,"0"),t=(r,o)=>{let a=wn[r],l=Lr[a.element]||Lr.neutral,c=Math.ceil(q.cd[r]||0),h=Ui.find(d=>d.id===a.teacher),u=a.source==="teacher"?`\u0645\u0646 ${h?h.short:"\u0645\u0639\u0644\u0651\u0645"} \xB7 ${It(Math.min(q.training[a.teacher]||0,a.req))}/${It(a.req)} \u062A\u062F\u0631\u064A\u0628`:a.source==="scroll"?`\u0633\u0643\u0631\u0648\u0644 \u0641\u064A ${a.place}`:a.source==="locked"?"\u0645\u0633\u062A\u0646\u064A\u0629 \u0634\u0643\u0644\u0647\u0627 \xB7 \u0644\u0633\u0647 \u0645\u0634 \u0628\u062A\u062A\u0639\u0644\u0645":"\u0645\u0646 \u0627\u0644\u0623\u0648\u0644";return`<div class="jrow ${o&&!c?"ok":""}" ${o?`data-cast="${r}"`:""}>
      <div class="jic" style="color:${e(l.color)};font-size:15px">\u25CF</div>
      <div class="jmain"><div class="jname">${a.name}</div>
        <div class="jmeta">${l.name} \xB7 ${u}${c?` \xB7 \u0628\u062A\u0631\u062C\u0639 \u0628\u0639\u062F ${It(c)} \u062B\u0627\u0646\u064A\u0629`:""}</div></div>
      <div class="jcost">${It(a.cost)}</div></div>`},i=n.filter(r=>q.learned[r]),s=n.filter(r=>!q.learned[r]);Te("jTeacher").innerHTML=i.map(r=>t(r,!0)).join("")||'<div class="empty">\u0644\u0633\u0647 \u0645\u0641\u064A\u0634</div>',Te("jScroll").innerHTML=s.map(r=>t(r,!1)).join("")||'<div class="empty">\u0643\u0644\u0647 \u0628\u0642\u0649 \u0645\u0639\u0627\u0643</div>',Te("jTeacher").querySelectorAll("[data-cast]").forEach(r=>{r.addEventListener("click",()=>og(r.dataset.cast))}),Hs("jutsuSheet")}var Ns=[];function rg(){let n=ge&&ge.dir&&ge.dir.lengthSq()>.01?ge.dir.clone().normalize():null;if(!n){let e=fe&&fe.heading||0;n=new E(Math.sin(e),0,Math.cos(e))}return n}function Vu(n,e,t){let i=new B(new vt(t,16,12),new Ye({color:e,transparent:!0,opacity:.34,depthWrite:!1}));return n.add(i),i}function Al(n,e){if(!fe||!fe.scene||!ge)return;let t=rg(),i=(Lr[e.element]||Lr.neutral).color,s=e.fx||"orb";if(s==="clones"){Pb(e);return}let r=new E(-t.z,0,t.x),o=new Ee;if(o.position.set(ge.pos.x+t.x*.55+r.x*.4,1.06,ge.pos.z+t.z*.55+r.z*.4),s==="rasengan"){let u=e.big?1.75:1,d=new B(new vt(.3*u,20,16),new Ye({color:15399167,transparent:!0,opacity:.97,depthWrite:!1}));o.add(d);let f=Vu(o,7324927,.5*u),g=new B(new Ln(.4*u,.035,8,34),new Ye({color:11066623,transparent:!0,opacity:.9,depthWrite:!1})),_=new B(new Ln(.48*u,.024,8,34),new Ye({color:6273279,transparent:!0,opacity:.75,depthWrite:!1}));o.add(g,_);let m=new on(9426175,22,14,2);o.add(m),fe.scene.add(o),Ns.push({kind:s,g:o,core:d,halo:f,light:m,swirlA:g,swirlB:_,d:t,t:0,life:1.7,hold:.8,speed:11});return}if(s==="bolt"){let u=new B(new vt(.34,16,12),new Ye({color:15924223,transparent:!0,opacity:.97,depthWrite:!1}));o.add(u);let d=new Ye({color:10475775,transparent:!0,opacity:.95,depthWrite:!1}),f=[];for(let m=0;m<9;m++){let p=m/9*Math.PI*2+.4,y=new B(new Re(.075,.075,.95+m%3*.4),d);y.position.set(Math.cos(p)*.5,Math.sin(p)*.36,0),y.rotation.set(Math.sin(p)*.9,p,Math.cos(p)*.7),o.add(y),f.push(y)}let g=new on(13626111,20,16,2);o.add(g);let _=new B(new Ln(.36,.05,8,30),new Ye({color:13626111,transparent:!0,opacity:.85,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=-1.1,o.add(_),fe.scene.add(o),Ns.push({kind:s,g:o,core:u,ring:_,light:g,arms:f,d:t,t:0,life:1.45,hold:.55,speed:11});return}if(s==="flame"){let u=new B(new vt(.26,16,12),new Ye({color:16757084,transparent:!0,opacity:.95,depthWrite:!1}));o.add(u);let d=Vu(o,i,.4),f=new on(16747068,16,12,2);o.add(f),fe.scene.add(o),Ns.push({kind:s,g:o,core:u,halo:d,light:f,d:t,t:0,life:1,speed:8});return}let a=new B(new vt(.24,16,12),new Ye({color:10351615,transparent:!0,opacity:.95,depthWrite:!1}));o.add(a);let l=Vu(o,s==="wave"?i:3526762,.42),c=new B(new Ln(.36,.055,8,30),new Ye({color:s==="wave"?i:10483400,transparent:!0,opacity:.9,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=-1.1,o.add(c);let h=new on(10351615,12,11,2);o.add(h),fe.scene.add(o),Ns.push({kind:s==="wave"?"wave":"orb",g:o,core:a,halo:l,ring:c,light:h,d:t,t:0,life:.9,speed:7.2})}function Pb(n){if(!fe||!fe.scene||!ge)return;let e=rg(),t=new E(-e.z,0,e.x),i=Math.max(1,Math.min(6,n.clones||2)),s=[];for(let r=0;r<i;r++){let o=r%2===0?-1:1;s.push({side:o,ring:Math.floor(r/2)})}for(let{side:r,ring:o}of s){let a=$t({...q,headband:!0}),l=a.root;l.position.set(ge.pos.x+t.x*(1.05+o*.9)*r-e.x*(.5+o*.6),0,ge.pos.z+t.z*(1.05+o*.9)*r-e.z*(.5+o*.6)),l.rotation.y=Math.atan2(e.x,e.z),fe.scene.add(l);let c=new B(new vt(.55,14,10),new Ye({color:14340850,transparent:!0,opacity:.5,depthWrite:!1}));c.position.set(l.position.x,.9,l.position.z),fe.scene.add(c),Cl.push({g:l,parts:a.parts,puff:c,t:0,life:2.6,seed:r*1.7})}}var Cl=[];function Zu(n){for(let e=Ns.length-1;e>=0;e--){let t=Ns[e];t.t+=n;let i=t.t/t.life;t.kind==="rasengan"?(t.t>t.hold&&t.g.position.addScaledVector(t.d,n*t.speed),t.swirlA.rotation.z+=n*15,t.swirlB.rotation.y+=n*12,t.swirlA.rotation.x=Math.sin(t.t*9)*.5,t.core.scale.setScalar(1+Math.sin(t.t*22)*.07+(t.t>t.hold?(t.t-t.hold)*1.1:0)),t.halo.scale.setScalar(1+Math.sin(t.t*13)*.08),t.swirlA.material.opacity=.85*(1-i),t.swirlB.material.opacity=.7*(1-i),t.core.material.opacity=.96*(1-i*.9),t.light.intensity=16*(1-i)):t.kind==="bolt"?(t.t>(t.hold||0)&&t.g.position.addScaledVector(t.d,n*t.speed),t.arms.forEach((s,r)=>{s.rotation.z+=n*(6+r*1.7),s.scale.setScalar(1+Math.sin(t.t*34+r)*.28)}),t.core.scale.setScalar(1+i*2.2),t.ring.scale.setScalar(1+i*5.5),t.ring.material.opacity=.85*(1-i),t.core.material.opacity=.95*(1-i*.85),t.light.intensity=20*(1-i)):(t.g.position.addScaledVector(t.d,n*t.speed),t.core.scale.setScalar(1+i*2.6),t.halo&&(t.halo.scale.setScalar(1+i*3.4),t.halo.material.opacity=.34*(1-i)),t.ring&&(t.ring.scale.setScalar(1+i*5.5),t.ring.material.opacity=.9*(1-i)),t.core.material.opacity=.95*(1-i*.85),t.light.intensity=12*(1-i)),i>=1&&(fe&&fe.scene&&fe.scene.remove(t.g),Ns.splice(e,1))}for(let e=Cl.length-1;e>=0;e--){let t=Cl[e];t.t+=n;let i=t.t/t.life;if(t.parts&&ci(t.parts,t.t*1.4,t.seed),t.puff&&(t.puff.material.opacity=Math.max(0,.5*(1-t.t*3.2)),t.puff.scale.setScalar(1+t.t*1.6),t.t>.4&&(fe.scene.remove(t.puff),t.puff=null)),i>.82){let s=Math.max(.001,1-(i-.82)/.18);t.g.scale.setScalar(s),t.g.position.y=-(1-s)*.4}i>=1&&(fe&&fe.scene&&fe.scene.remove(t.g),Cl.splice(e,1))}}var Pl=0;function og(n){let e=wn[n];if(!e)return;if(!q.learned[n]){Ht("\u0627\u0644\u062C\u062A\u0633\u0648 \u062F\u064A \u0645\u0634 \u0645\u062A\u0639\u0644\u0645\u0629");return}let t=q.cd[n]||0;if(t>0){Ht(`${e.name} \u0644\u0633\u0647 \u0628\u062A\u062A\u0631\u062C\u0639 \xB7 ${It(Math.ceil(t))} \u062B\u0627\u0646\u064A\u0629`);return}if(q.chakra<e.cost){Ht("\u0627\u0644\u0634\u0627\u0643ra \u0645\u0634 \u0643\u0641\u0627\u064A\u0629\u060C \u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629".replace("\u0627\u0644\u0634\u0627\u0643ra","\u0627\u0644\u0634\u0627\u0643\u0631\u0627"));return}q.chakra-=e.cost,q.cd[n]=e.cooldown||0,Pl=.62,en(),ui(),Dr(),Al(n,e),Ht(`${e.name}!`)}var hi=new Set;window.addEventListener("keydown",n=>hi.add(n.key.toLowerCase()));window.addEventListener("keyup",n=>hi.delete(n.key.toLowerCase()));var dn={active:!1,x:0,y:0,id:null},ag=()=>Te("joystick"),lg=()=>Te("knob");function F0(n){var t;let e=n.touches?n.touches[0]:n;dn.active=!0,dn.id=(t=e.identifier)!=null?t:null,qu(n)}function qu(n){if(!dn.active)return;let e=n.touches?dn.id!=null&&[...n.touches].find(c=>c.identifier===dn.id)||n.touches[0]:n,t=ag().getBoundingClientRect(),i=t.left+t.width/2,s=t.top+t.height/2,r=(e.clientX-i)/(t.width/2),o=(e.clientY-s)/(t.height/2),a=Math.hypot(r,o);a>1&&(r/=a,o/=a),dn.x=r,dn.y=o;let l=lg();l.style.transform=`translate(${r*26}px, ${o*26}px)`}function k0(){dn.active=!1,dn.x=0,dn.y=0;let n=lg();n&&(n.style.transform="translate(0,0)")}function Lb(){let n=ag();n&&(n.addEventListener("touchstart",e=>{e.preventDefault(),F0(e)},{passive:!1}),n.addEventListener("touchmove",e=>{e.preventDefault(),qu(e)},{passive:!1}),n.addEventListener("touchend",e=>{e.preventDefault(),k0()},{passive:!1}),n.addEventListener("mousedown",e=>{e.preventDefault(),F0(e)}),window.addEventListener("mousemove",e=>{dn.active&&qu(e)}),window.addEventListener("mouseup",()=>{dn.active&&k0()}))}function Ib(n){if(!ge||!fe)return;if(Ve){ge.speed=0;return}let e=dn.x,t=dn.y;(hi.has("w")||hi.has("arrowup"))&&(t=-1),(hi.has("s")||hi.has("arrowdown"))&&(t=1),(hi.has("a")||hi.has("arrowleft"))&&(e=-1),(hi.has("d")||hi.has("arrowright"))&&(e=1);let i=Math.min(1,Math.hypot(e,t)),s=i>=.12;if(s){let a=fe.camera,l=new E(ge.pos.x-a.position.x,0,ge.pos.z-a.position.z).normalize(),c=new E(l.z,0,-l.x),h=new E().addScaledVector(l,-t/i).addScaledVector(c,-e/i).normalize();ge.dir.lerp(h,1-Math.exp(-n*14)).normalize()}let r=s?3.4*i:0,o=r>ge.speed?10:6.5;if(ge.speed+=(r-ge.speed)*(1-Math.exp(-n*o)),ge.speed<.02&&(ge.speed=0),ge.speed>.001){let a=ge.speed*n,l=ge.pos.x+ge.dir.x*a,c=ge.pos.z+ge.dir.z*a;z0(l,ge.pos.z)?ge.speed*=.55:ge.pos.x=l,z0(ge.pos.x,c)?ge.speed*=.55:ge.pos.z=c,ge.pos.x=Math.max(-30,Math.min(30,ge.pos.x)),ge.pos.z=Math.max(-24,Math.min(26,ge.pos.z))}Eb()}function z0(n,e){return fe.world.colliders.some(t=>n>t.minX-.4&&n<t.maxX+.4&&e>t.minZ-.4&&e<t.maxZ+.4)}function Ub(){var r,o,a,l,c,h,u;document.querySelectorAll("[data-clan]").forEach(d=>{d.addEventListener("click",()=>{document.querySelectorAll("[data-clan]").forEach(f=>f.classList.remove("on")),d.classList.add("on"),q.clan=d.dataset.clan,Te("clanEdge").textContent=d.dataset.edge||"",Ho(),ui()})}),document.querySelectorAll("[data-hair]").forEach(d=>{d.addEventListener("click",()=>{document.querySelectorAll("[data-hair]").forEach(f=>f.classList.remove("on")),d.classList.add("on"),q.hair=d.dataset.hair,fe&&fe.applyLook&&fe.applyLook(),Ho()})}),document.querySelectorAll("[data-style]").forEach(d=>{d.addEventListener("click",()=>{document.querySelectorAll("[data-style]").forEach(f=>f.classList.remove("on")),d.classList.add("on"),q.hairStyle=d.dataset.style,Ho()})}),document.querySelectorAll("[data-skin]").forEach(d=>{d.addEventListener("click",()=>{document.querySelectorAll("[data-skin]").forEach(f=>f.classList.remove("on")),d.classList.add("on"),q.skin=d.dataset.skin,Ho()})}),document.querySelectorAll("[data-outfit]").forEach(d=>{d.addEventListener("click",()=>{document.querySelectorAll("[data-outfit]").forEach(f=>f.classList.remove("on")),d.classList.add("on"),q.outfit=d.dataset.outfit,fe&&fe.applyLook&&fe.applyLook(),Ho()})});let n=(d,f,g)=>{let _=Te(d);_&&(_.addEventListener("pointerdown",m=>{m.preventDefault(),window.__press&&(window.__press[f]=!0)}),g&&_.addEventListener("pointerup",()=>{window.__press&&(window.__press[f]=!1)}))};n("fAtk","attack"),n("fLau","launcher"),n("fSub","substitute"),n("fUlt","ultimate"),n("fGuard","guard",!0);let e=Te("arenaBtn");if(e){let d=()=>{e.style.display=document.body.dataset.screen==="village"?"flex":"none"};e.addEventListener("click",()=>Ur("field")),new MutationObserver(d).observe(document.body,{attributes:!0,attributeFilter:["data-screen"]}),d()}let t=Te("nameInput");t&&(t.value=q.name,t.addEventListener("input",()=>{q.name=t.value.trim()||"\u0647\u064A\u0631\u0648",ui()})),document.querySelectorAll("[data-go]").forEach(d=>{d.addEventListener("click",()=>Ur(d.dataset.go))}),(r=Te("actionBtn"))==null||r.addEventListener("click",wb),(o=Te("scrim"))==null||o.addEventListener("click",Dr),document.querySelectorAll("[data-close]").forEach(d=>d.addEventListener("click",Dr)),(a=Te("trainBtn"))==null||a.addEventListener("click",Tb),(l=Te("teachTrainBtn"))==null||l.addEventListener("click",Rb),(c=Te("gateLeave"))==null||c.addEventListener("click",bb),(h=Te("gateStay"))==null||h.addEventListener("click",Dr),(u=Te("jutsuTab"))==null||u.addEventListener("click",sg),document.querySelectorAll("[data-tabj]").forEach(d=>{d.addEventListener("click",()=>{document.querySelectorAll("[data-tabj]").forEach(g=>g.classList.remove("on")),d.classList.add("on");let f=d.dataset.tabj;Te("jTeacherWrap").style.display=f==="teacher"?"block":"none",Te("jScrollWrap").style.display=f==="scroll"?"block":"none"})});let i=!1,s=0;Hr.addEventListener("pointerdown",d=>{q.screen==="creator"&&(i=!0,s=d.clientX)}),window.addEventListener("pointerup",()=>{i=!1}),window.addEventListener("pointermove",d=>{i&&(W0+=(d.clientX-s)*.012,s=d.clientX)})}function Nb(){let n=window.innerWidth||Hr.clientWidth||1,t=(window.innerHeight||Hr.clientHeight||1)>=n;return document.body.dataset.orient=t?"portrait":"landscape",t}function Fo(){let n=Hr.clientWidth||390,e=Hr.clientHeight||844;Jn.setSize(n,e,!1),Lu(n,e);let t=Nb();fe&&(fe.camera.aspect=n/e,fe.camera.isPerspectiveCamera&&(fe.camera.fov=t?74:fe.camera.userData.landscapeFov||fe.camera.fov,fe.camera.userData.landscapeFov||(fe.camera.userData.landscapeFov=t?60:fe.camera.fov)),q.screen==="creator"?fe.camera.setViewOffset(n,e,0,Math.round(e*.075),n,e):fe.camera.clearViewOffset(),fe.camera.updateProjectionMatrix())}window.addEventListener("resize",Fo);window.addEventListener("orientationchange",()=>setTimeout(Fo,120));if(window.matchMedia){let n=window.matchMedia("(orientation: portrait)"),e=()=>Fo();n.addEventListener?n.addEventListener("change",e):n.addListener&&n.addListener(e)}try{localStorage.getItem("na.rotnudge")==="off"&&(document.body.dataset.rotnudge="off")}catch{}document.addEventListener("click",n=>{if(n.target&&n.target.id==="rotClose"){document.body.dataset.rotnudge="off";try{localStorage.setItem("na.rotnudge","off")}catch{}}});setTimeout(()=>{let n=document.getElementById("rotnudge");n&&(n.classList.add("show"),setTimeout(()=>n.classList.remove("show"),9e3))},1200);function cg(){window.__frames=(window.__frames||0)+1;let n=Math.min(O0.getDelta(),.05),e=O0.getElapsedTime();if(fe){if(q.screen==="village"||q.screen==="field"||q.screen==="academy"?(Ib(n),fe.tick(e,n)):fe.tick(e),q.screen==="field"&&fe&&fe.fight){let t=fe.fight,i=Te("fhpA"),s=Te("fhpB");i&&(i.style.width=Math.max(0,t.a.hp/t.a.hpMax*100)+"%"),s&&(s.style.width=Math.max(0,t.b.hp/t.b.hpMax*100)+"%")}Jn.render(fe.scene,fe.camera)}requestAnimationFrame(cg)}function Db(){let n=(location.hash||"#village").replace("#",""),[e,...t]=n.split(":");Oo(30,"\u0628\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0634\u062E\u0635\u064A\u0629\u2026"),Pp().catch(()=>{}),Ub(),Lb(),Ur(e==="field"?"field":e==="village"?"village":e==="academy"?"academy":e==="lineup"?"lineup":"creator"),window.__dbg=()=>fe&&fe.dbg?fe.dbg():"no dbg",window.__cam=()=>fe&&fe.camera,window.__talk=i=>{let s=$0(i);return s.length&&q0(i,s,()=>{}),!!Ve},window.__adv=()=>(Yu(),Ve?Ve.i:"done"),window.__talkProbe=()=>{try{if(!Ve)return"no-talk";let i=Ve.obj.getWorldPosition(new E),s=Ve.sc?Ve.sc.camera:null;return JSON.stringify({id:Ve.id,objPos:[i.x,i.y,i.z],camPos:s?[s.position.x,s.position.y,s.position.z]:null,playerPos:[ge.pos.x,ge.pos.y,ge.pos.z],objChildren:Ve.obj.children.length,objScale:Ve.obj.scale.x,rig:!!(Ve.obj.userData&&Ve.obj.userData.rig),headBone:!!(Ve.obj.userData&&Ve.obj.userData.rig&&Ve.obj.userData.rig.bones.J_Bip_C_Head),headPos:(()=>{let r=Ve.obj.userData&&Ve.obj.userData.rig,o=r&&r.bones.J_Bip_C_Head;if(!o)return null;let a=o.getWorldPosition(new E);return[a.x,a.y,a.z]})(),fov:s?s.fov:null,headKids:(()=>{let r=Ve.obj.userData&&Ve.obj.userData.rig,o=r&&r.bones.J_Bip_C_Head;return o?o.children.length:-1})()})}catch(i){return"PROBE-ERR "+i.message}},window.__headBox=i=>{let s=fe&&fe.world,r=s&&s.interactables.find(c=>c.id===(i||"hokage")),o=r&&r.obj.userData&&r.obj.userData.rig,a=o&&o.bones.J_Bip_C_Head;if(!a)return"no-head";let l=[];return a.traverse(c=>{if(!c.isMesh)return;let h=Array.isArray(c.material)?c.material[0]:c.material;(!c.geometry||!c.geometry.boundingBox)&&c.geometry&&c.geometry.computeBoundingBox();let u=c.geometry&&c.geometry.boundingBox;u&&l.push([(h&&h.name||"").slice(0,26),[u.min.x,u.min.y,u.min.z].map(d=>+d.toFixed(3)),[u.max.x,u.max.y,u.max.z].map(d=>+d.toFixed(3)),[c.position.x,c.position.y,c.position.z].map(d=>+d.toFixed(3))])}),JSON.stringify(l)},window.__mats=i=>{let s=fe&&fe.world,r=s&&s.interactables.find(l=>l.id===(i||"hokage")),o=r&&r.obj.userData&&r.obj.userData.rig;if(!o)return"no-rig";let a=[];return Object.keys(o.mats).forEach(l=>{let c=o.mats[l];a.push([l,c.color?c.color.getHexString():null,!!c.map,c.alphaTest||0,!!c.transparent])}),JSON.stringify(a)},window.__talkInfo=()=>{let i=Nr;if(!i)return"no-bar";let s=i.querySelector("#talkLine"),r=getComputedStyle(s);return JSON.stringify({dir:r.direction,bidi:r.unicodeBidi,text:s.textContent})},window.__acceptMission=ng,window.__state=()=>q,window.__freeze=(i,s)=>(window.__freezeClip=i?{name:i,local:s}:null,window.__freezeClip),window.__roll=()=>(q.teacher=null,en(),Wu(),q.teacher),window.__sensei=i=>(i&&(q.teacher=i,en()),Wu(),q.teacher),window.__playerPos=()=>ge?[ge.pos.x,ge.pos.z]:null,window.__tp=(i,s)=>{ge&&ge.pos.set(i,0,s)},window.__learn=i=>{q.learned[i]="teacher",en()},window.__cast=i=>og(i),window.__ints=()=>fe&&fe.world&&fe.world.interactables?fe.world.interactables.map(i=>[i.id,i.label]):[],window.__near=()=>Di?Di.id:null,window.__colliders=()=>fe&&fe.world?fe.world.colliders:[],/nohud/.test(n)&&(document.body.dataset.hud="off"),Oo(72,"\u0628\u0646\u0628\u0646\u064A \u0627\u0644\u0642\u0631\u064A\u0629\u2026"),Fo(),cg(),setTimeout(hb,90),t.forEach(i=>{let[s,r]=i.split("=");if(s==="npc"&&setTimeout(()=>Il(r),300),s==="panel"&&setTimeout(()=>r==="jutsu"?sg():K0(r),300),s==="pos"){let[o,a,l]=r.split(",").map(Number);ge.pos.set(o,0,a),isNaN(l)||(fe.heading=l)}})}Db();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

@pixiv/three-vrm/lib/three-vrm.module.js:
  (*!
   * @pixiv/three-vrm v3.6.1
   * VRM file loader for three.js.
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-core v3.6.1
   * The implementation of core features of VRM, for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-core is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-materials-mtoon v3.6.1
   * MToon (toon material) module for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-materials-mtoon is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-materials-hdr-emissive-multiplier v3.6.1
   * Support VRMC_hdr_emissiveMultiplier for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-materials-hdr-emissive-multiplier is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-materials-v0compat v3.6.1
   * VRM0.0 materials compatibility layer plugin for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-materials-v0compat is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-node-constraint v3.6.1
   * Node constraint module for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-node-constraint is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-springbone v3.6.1
   * Spring bone module for @pixiv/three-vrm
   *
   * Copyright (c) 2019-2026 pixiv Inc.
   * @pixiv/three-vrm-springbone is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
*/
