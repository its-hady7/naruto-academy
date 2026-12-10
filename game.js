(()=>{var tg=Object.defineProperty;var Vn=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var ng=(n,e)=>{for(var t in e)tg(n,t,{get:e[t],enumerable:!0})};function Nn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function Wt(n,e,t){return Math.max(e,Math.min(t,n))}function pu(n,e){return(n%e+e)%e}function n_(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function i_(n,e,t){return n!==e?(t-n)/(e-n):0}function Yr(n,e,t){return(1-t)*n+t*e}function s_(n,e,t,i){return Yr(n,e,1-Math.exp(-t*i))}function r_(n,e=1){return e-Math.abs(pu(n,e*2)-e)}function o_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function a_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function l_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function c_(n,e){return n+Math.random()*(e-n)}function u_(n){return n*(.5-Math.random())}function h_(n){n!==void 0&&(Ad=n);let e=Ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function d_(n){return n*qr}function f_(n){return n*hr}function bc(n){return(n&n-1)===0&&n!==0}function p_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ba(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function m_(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Qf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function g_(){let n=no("canvas");return n.style.display="block",n}function jr(n){n in Cd||(Cd[n]=!0,console.warn(n))}function rr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ql(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ra.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function jl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){us.fromArray(n,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),u=i.dot(us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function ic(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function P_(n,e,t,i,s,r,o,a){let l;if(e.side===Dt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ei,a),l===null)return null;ia.copy(a),ia.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ia);return c<t.near||c>t.far?null:{distance:c,point:ia.clone(),object:n}}function sa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Xs),n.getVertexPosition(l,qs),n.getVertexPosition(c,Ys);let u=P_(n,e,t,i,Xs,qs,Ys,na);if(u){s&&(Qo.fromBufferAttribute(s,a),ea.fromBufferAttribute(s,l),ta.fromBufferAttribute(s,c),u.uv=gs.getInterpolation(na,Xs,qs,Ys,Qo,ea,ta,new ie)),r&&(Qo.fromBufferAttribute(r,a),ea.fromBufferAttribute(r,l),ta.fromBufferAttribute(r,c),u.uv1=gs.getInterpolation(na,Xs,qs,Ys,Qo,ea,ta,new ie),u.uv2=u.uv1),o&&(Vd.fromBufferAttribute(o,a),Gd.fromBufferAttribute(o,l),Wd.fromBufferAttribute(o,c),u.normal=gs.getInterpolation(na,Xs,qs,Ys,Vd,Gd,Wd,new E),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new E,materialIndex:0};gs.getNormal(Xs,qs,Ys,h.normal),u.face=h}return u}function fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=fr(n[t]);for(let s in i)e[s]=i[s]}return e}function L_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tp(n){return n.getRenderTarget()===null?n.outputColorSpace:yt.workingColorSpace}function np(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function H_(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,u){let h=c.array,d=c.usage,f=h.byteLength,g=n.createBuffer();n.bindBuffer(u,g),n.bufferData(u,h,d),c.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,u,h){let d=u.array,f=u._updateRange,g=u.updateRanges;if(n.bindBuffer(h,c),f.count===-1&&g.length===0&&n.bufferSubData(h,0,d),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];t?n.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);if(h===void 0)i.set(c,s(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}function gy(n,e,t,i,s,r,o){let a=new ue(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(m,p){let v=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?_(a,l):x&&x.isColor&&(_(x,1),v=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ja)?(u===void 0&&(u=new H(new Se(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:fr($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=yt.getTransfer(x.colorSpace)!==Pt,(h!==x||d!==x.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new H(new tn(2,2),new Rn({name:"BackgroundMaterial",uniforms:fr($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=yt.getTransfer(x.colorSpace)!==Pt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(oa,tp(n)),i.buffers.color.setClear(oa.r,oa.g,oa.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(a,l)},render:g}}function _y(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=m(null),c=l,u=!1;function h(P,O,G,D,F){let k=!1;if(o){let W=_(D,G,O);c!==W&&(c=W,f(c.object)),k=p(P,D,G,F),k&&v(P,D,G,F)}else{let W=O.wireframe===!0;(c.geometry!==D.id||c.program!==G.id||c.wireframe!==W)&&(c.geometry=D.id,c.program=G.id,c.wireframe=W,k=!0)}F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(k||u)&&(u=!1,I(P,O,G,D),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function _(P,O,G){let D=G.wireframe===!0,F=a[P.id];F===void 0&&(F={},a[P.id]=F);let k=F[O.id];k===void 0&&(k={},F[O.id]=k);let W=k[D];return W===void 0&&(W=m(d()),k[D]=W),W}function m(P){let O=[],G=[],D=[];for(let F=0;F<s;F++)O[F]=0,G[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:D,object:P,attributes:{},index:null}}function p(P,O,G,D){let F=c.attributes,k=O.attributes,W=0,Q=G.getAttributes();for(let re in Q)if(Q[re].location>=0){let $=F[re],pe=k[re];if(pe===void 0&&(re==="instanceMatrix"&&P.instanceMatrix&&(pe=P.instanceMatrix),re==="instanceColor"&&P.instanceColor&&(pe=P.instanceColor)),$===void 0||$.attribute!==pe||pe&&$.data!==pe.data)return!0;W++}return c.attributesNum!==W||c.index!==D}function v(P,O,G,D){let F={},k=O.attributes,W=0,Q=G.getAttributes();for(let re in Q)if(Q[re].location>=0){let $=k[re];$===void 0&&(re==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),re==="instanceColor"&&P.instanceColor&&($=P.instanceColor));let pe={};pe.attribute=$,$&&$.data&&(pe.data=$.data),F[re]=pe,W++}c.attributes=F,c.attributesNum=W,c.index=D}function x(){let P=c.newAttributes;for(let O=0,G=P.length;O<G;O++)P[O]=0}function y(P){T(P,0)}function T(P,O){let G=c.newAttributes,D=c.enabledAttributes,F=c.attributeDivisors;G[P]=1,D[P]===0&&(n.enableVertexAttribArray(P),D[P]=1),F[P]!==O&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,O),F[P]=O)}function w(){let P=c.newAttributes,O=c.enabledAttributes;for(let G=0,D=O.length;G<D;G++)O[G]!==P[G]&&(n.disableVertexAttribArray(G),O[G]=0)}function R(P,O,G,D,F,k,W){W===!0?n.vertexAttribIPointer(P,O,G,F,k):n.vertexAttribPointer(P,O,G,D,F,k)}function I(P,O,G,D){if(i.isWebGL2===!1&&(P.isInstancedMesh||D.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let F=D.attributes,k=G.getAttributes(),W=O.defaultAttributeValues;for(let Q in k){let re=k[Q];if(re.location>=0){let Y=F[Q];if(Y===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){let $=Y.normalized,pe=Y.itemSize,Pe=t.get(Y);if(Pe===void 0)continue;let Te=Pe.buffer,ke=Pe.type,ye=Pe.bytesPerElement,le=i.isWebGL2===!0&&(ke===n.INT||ke===n.UNSIGNED_INT||Y.gpuType===Vf);if(Y.isInterleavedBufferAttribute){let Oe=Y.data,U=Oe.stride,ce=Y.offset;if(Oe.isInstancedInterleavedBuffer){for(let J=0;J<re.locationSize;J++)T(re.location+J,Oe.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let J=0;J<re.locationSize;J++)y(re.location+J);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let J=0;J<re.locationSize;J++)R(re.location+J,pe/re.locationSize,ke,$,U*ye,(ce+pe/re.locationSize*J)*ye,le)}else{if(Y.isInstancedBufferAttribute){for(let Oe=0;Oe<re.locationSize;Oe++)T(re.location+Oe,Y.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Oe=0;Oe<re.locationSize;Oe++)y(re.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let Oe=0;Oe<re.locationSize;Oe++)R(re.location+Oe,pe/re.locationSize,ke,$,pe*ye,pe/re.locationSize*Oe*ye,le)}}else if(W!==void 0){let $=W[Q];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(re.location,$);break;case 3:n.vertexAttrib3fv(re.location,$);break;case 4:n.vertexAttrib4fv(re.location,$);break;default:n.vertexAttrib1fv(re.location,$)}}}}w()}function M(){B();for(let P in a){let O=a[P];for(let G in O){let D=O[G];for(let F in D)g(D[F].object),delete D[F];delete O[G]}delete a[P]}}function S(P){if(a[P.id]===void 0)return;let O=a[P.id];for(let G in O){let D=O[G];for(let F in D)g(D[F].object),delete D[F];delete O[G]}delete a[P.id]}function L(P){for(let O in a){let G=a[O];if(G[P.id]===void 0)continue;let D=G[P.id];for(let F in D)g(D[F].object),delete D[F];delete G[P.id]}}function B(){X(),u=!0,c!==l&&(c=l,f(c.object))}function X(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:B,resetDefaultState:X,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:y,disableUnusedAttributes:w}}function xy(n,e,t,i){let s=i.isWebGL2,r;function o(u){r=u}function a(u,h){n.drawArrays(r,u,h),t.update(h,r,1)}function l(u,h,d){if(d===0)return;let f,g;if(s)f=n,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,u,h,d),t.update(h,r,d)}function c(u,h,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(u[g],h[g]);else{f.multiDrawArraysWEBGL(r,u,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function vy(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,y=o||e.has("OES_texture_float"),T=x&&y,w=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:y,floatVertexTextures:T,maxSamples:w}}function yy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new xi,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:i,x=v*4,y=p.clippingState||null;l.value=y,y=u(g,d,x,f);for(let T=0;T!==x;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==_;++x,y+=4)o.copy(h[x]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function My(n){let e=new WeakMap;function t(o,a){return a===Qr?o.mapping=ar:a===Tc&&(o.mapping=lr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qr||a===Tc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Pc(l.height/2);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}function Ey(n){let e=[],t=[],i=[],s=n,r=n-nr+1+Xd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-nr?l=Xd[o-n+nr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let w=0;w<f;w++){let R=w%3*2/3-1,I=w>2?0:-1,M=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];v.set(M,_*g*w),x.set(d,m*g*w);let S=[w,w,w,w,w,w];y.set(S,p*g*w)}let T=new je;T.setAttribute("position",new Ue(v,_)),T.setAttribute("uv",new Ue(x,m)),T.setAttribute("faceIndex",new Ue(y,p)),e.push(T),s>nr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function jd(n,e,t){let i=new Ei(n,e,t);return i.texture.mapping=Ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function aa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Ty(n,e,t){let i=new Float32Array(ms),s=new E(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gu(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Zd(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function $d(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function gu(){return`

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
	`}function wy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Qr||l===Tc,u=l===ar||l===lr;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new Da(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{let h=a.image;if(c&&h&&h.height>0||u&&h&&s(h)){t===null&&(t=new Da(n));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Sy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function by(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],n.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,g=h.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let x=0,y=v.length;x<y;x+=3){let T=v[x+0],w=v[x+1],R=v[x+2];d.push(T,w,w,R,R,T)}}else if(g!==void 0){let v=g.array;_=g.version;for(let x=0,y=v.length/3-1;x<y;x+=3){let T=x+0,w=x+1,R=x+2;d.push(T,w,w,R,R,T)}}else return;let m=new(Qf(d)?Ia:La)(d,1);m.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Ry(n,e,t,i){let s=i.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function u(f,g){n.drawElements(r,g,a,f*l),t.update(g,r,1)}function h(f,g,_){if(_===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,_),t.update(g,r,_)}function d(f,g,_){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,_);let p=0;for(let v=0;v<_;v++)p+=g[v];t.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function Ay(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Cy(n,e){return n[0]-e[0]}function Py(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Ly(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new Rt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=f!==void 0?f.length:0,_=r.get(u);if(_===void 0||_.count!==g){let P=function(){B.dispose(),r.delete(u),u.removeEventListener("dispose",P)};_!==void 0&&_.texture.dispose();let v=u.morphAttributes.position!==void 0,x=u.morphAttributes.normal!==void 0,y=u.morphAttributes.color!==void 0,T=u.morphAttributes.position||[],w=u.morphAttributes.normal||[],R=u.morphAttributes.color||[],I=0;v===!0&&(I=1),x===!0&&(I=2),y===!0&&(I=3);let M=u.attributes.position.count*I,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let L=new Float32Array(M*S*4*g),B=new Ca(L,M,S,g);B.type=vi,B.needsUpdate=!0;let X=I*4;for(let O=0;O<g;O++){let G=T[O],D=w[O],F=R[O],k=M*S*4*O;for(let W=0;W<G.count;W++){let Q=W*X;v===!0&&(o.fromBufferAttribute(G,W),L[k+Q+0]=o.x,L[k+Q+1]=o.y,L[k+Q+2]=o.z,L[k+Q+3]=0),x===!0&&(o.fromBufferAttribute(D,W),L[k+Q+4]=o.x,L[k+Q+5]=o.y,L[k+Q+6]=o.z,L[k+Q+7]=0),y===!0&&(o.fromBufferAttribute(F,W),L[k+Q+8]=o.x,L[k+Q+9]=o.y,L[k+Q+10]=o.z,L[k+Q+11]=F.itemSize===4?o.w:1)}}_={count:g,texture:B,size:new ie(M,S)},r.set(u,_),u.addEventListener("dispose",P)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];let p=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",p),h.getUniforms().setValue(n,"morphTargetInfluences",d),h.getUniforms().setValue(n,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let f=d===void 0?0:d.length,g=i[u.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];i[u.id]=g}for(let x=0;x<f;x++){let y=g[x];y[0]=x,y[1]=d[x]}g.sort(Py);for(let x=0;x<8;x++)x<f&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Cy);let _=u.morphAttributes.position,m=u.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let y=a[x],T=y[0],w=y[1];T!==Number.MAX_SAFE_INTEGER&&w?(_&&u.getAttribute("morphTarget"+x)!==_[T]&&u.setAttribute("morphTarget"+x,_[T]),m&&u.getAttribute("morphNormal"+x)!==m[T]&&u.setAttribute("morphNormal"+x,m[T]),s[x]=w,p+=w):(_&&u.hasAttribute("morphTarget"+x)===!0&&u.deleteAttribute("morphTarget"+x),m&&u.hasAttribute("morphNormal"+x)===!0&&u.deleteAttribute("morphNormal"+x),s[x]=0)}let v=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(n,"morphTargetBaseInfluence",v),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Iy(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function xr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Jd[s];if(r===void 0&&(r=new Float32Array(s),Jd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function el(n,e){let t=Kd[e];t===void 0&&(t=new Int32Array(e),Kd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Uy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function Oy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;tf.set(i),n.uniformMatrix2fv(this.addr,!1,tf),Yt(t,i)}}function By(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;ef.set(i),n.uniformMatrix3fv(this.addr,!1,ef),Yt(t,i)}}function Fy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Qd.set(i),n.uniformMatrix4fv(this.addr,!1,Qd),Yt(t,i)}}function ky(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function Wy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function jy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?sp:ip;t.setTexture2D(e||r,s)}function Zy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||op,s)}function $y(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ap,s)}function Jy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||rp,s)}function Ky(n){switch(n){case 5126:return Uy;case 35664:return Ny;case 35665:return Dy;case 35666:return Hy;case 35674:return Oy;case 35675:return By;case 35676:return Fy;case 5124:case 35670:return ky;case 35667:case 35671:return zy;case 35668:case 35672:return Vy;case 35669:case 35673:return Gy;case 5125:return Wy;case 36294:return Xy;case 36295:return qy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Jy}}function Qy(n,e){n.uniform1fv(this.addr,e)}function eM(n,e){let t=xr(e,this.size,2);n.uniform2fv(this.addr,t)}function tM(n,e){let t=xr(e,this.size,3);n.uniform3fv(this.addr,t)}function nM(n,e){let t=xr(e,this.size,4);n.uniform4fv(this.addr,t)}function iM(n,e){let t=xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sM(n,e){let t=xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rM(n,e){let t=xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function oM(n,e){n.uniform1iv(this.addr,e)}function aM(n,e){n.uniform2iv(this.addr,e)}function lM(n,e){n.uniform3iv(this.addr,e)}function cM(n,e){n.uniform4iv(this.addr,e)}function uM(n,e){n.uniform1uiv(this.addr,e)}function hM(n,e){n.uniform2uiv(this.addr,e)}function dM(n,e){n.uniform3uiv(this.addr,e)}function fM(n,e){n.uniform4uiv(this.addr,e)}function pM(n,e,t){let i=this.cache,s=e.length,r=el(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ip,r[o])}function mM(n,e,t){let i=this.cache,s=e.length,r=el(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||op,r[o])}function gM(n,e,t){let i=this.cache,s=e.length,r=el(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ap,r[o])}function _M(n,e,t){let i=this.cache,s=e.length,r=el(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||rp,r[o])}function xM(n){switch(n){case 5126:return Qy;case 35664:return eM;case 35665:return tM;case 35666:return nM;case 35674:return iM;case 35675:return sM;case 35676:return rM;case 5124:case 35670:return oM;case 35667:case 35671:return aM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return uM;case 36294:return hM;case 36295:return dM;case 36296:return fM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return _M}}function nf(n,e){n.seq.push(e),n.map[e.id]=e}function vM(n,e,t){let i=n.name,s=i.length;for(hc.lastIndex=0;;){let r=hc.exec(i),o=hc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nf(t,c===void 0?new Lc(a,n,e):new Ic(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Uc(a),nf(t,h)),t=h}}}function sf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function EM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function TM(n){let e=yt.getPrimaries(yt.workingColorSpace),t=yt.getPrimaries(n),i;switch(e===t?i="":e===wa&&t===Ta?i="LinearDisplayP3ToLinearSRGB":e===Ta&&t===wa&&(i="LinearSRGBToLinearDisplayP3"),n){case Xt:case Qa:return[i,"LinearTransferOETF"];case bt:case fu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function rf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+EM(n.getShaderSource(e),o)}else return s}function wM(n,e){let t=TM(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function SM(n,e){let t;switch(e){case Pg:t="Linear";break;case Lg:t="Reinhard";break;case Ig:t="OptimizedCineon";break;case Ug:t="ACESFilmic";break;case Dg:t="AgX";break;case Ng:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function bM(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ir).join(`
`)}function RM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ir).join(`
`)}function AM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function CM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ir(n){return n!==""}function of(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function af(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Nc(n){return n.replace(PM,IM)}function IM(n,e){let t=lt[e];if(t===void 0){let i=LM.get(e);if(i!==void 0)t=lt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Nc(t)}function lf(n){return n.replace(UM,NM)}function NM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cf(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function DM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ff?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===uu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function HM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ar:case lr:e="ENVMAP_TYPE_CUBE";break;case Ja:e="ENVMAP_TYPE_CUBE_UV";break}return e}function OM(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===lr&&(e="ENVMAP_MODE_REFRACTION"),e}function BM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kf:e="ENVMAP_BLENDING_MULTIPLY";break;case Ag:e="ENVMAP_BLENDING_MIX";break;case Cg:e="ENVMAP_BLENDING_ADD";break}return e}function FM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function kM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=DM(t),c=HM(t),u=OM(t),h=BM(t),d=FM(t),f=t.isWebGL2?"":bM(t),g=RM(t),_=AM(r),m=s.createProgram(),p,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ir).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ir).join(`
`),v.length>0&&(v+=`
`)):(p=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),v=[f,cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?lt.tonemapping_pars_fragment:"",t.toneMapping!==Qn?SM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,wM("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ir).join(`
`)),o=Nc(o),o=of(o,t),o=af(o,t),a=Nc(a),a=of(a,t),a=af(a,t),o=lf(o),a=lf(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=x+p+o,T=x+v+a,w=sf(s,s.VERTEX_SHADER,y),R=sf(s,s.FRAGMENT_SHADER,T);s.attachShader(m,w),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function I(B){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(m).trim(),P=s.getShaderInfoLog(w).trim(),O=s.getShaderInfoLog(R).trim(),G=!0,D=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,R);else{let F=rf(s,w,"vertex"),k=rf(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+X+`
`+F+`
`+k)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(P===""||O==="")&&(D=!1);D&&(B.diagnostics={runnable:G,programLog:X,vertexShader:{log:P,prefix:p},fragmentShader:{log:O,prefix:v}})}s.deleteShader(w),s.deleteShader(R),M=new or(s,m),S=CM(s,m)}let M;this.getUniforms=function(){return M===void 0&&I(this),M};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,yM)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=MM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=R,this}function VM(n,e,t,i,s,r,o){let a=new Pa,l=new Dc,c=[],u=s.isWebGL2,h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function m(M,S,L,B,X){let P=B.fog,O=X.geometry,G=M.isMeshStandardMaterial?B.environment:null,D=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),F=D&&D.mapping===Ja?D.image.height:null,k=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let W=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Q=W!==void 0?W.length:0,re=0;O.morphAttributes.position!==void 0&&(re=1),O.morphAttributes.normal!==void 0&&(re=2),O.morphAttributes.color!==void 0&&(re=3);let Y,$,pe,Pe;if(k){let Kt=$n[k];Y=Kt.vertexShader,$=Kt.fragmentShader}else Y=M.vertexShader,$=M.fragmentShader,l.update(M),pe=l.getVertexShaderID(M),Pe=l.getFragmentShaderID(M);let Te=n.getRenderTarget(),ke=X.isInstancedMesh===!0,ye=X.isBatchedMesh===!0,le=!!M.map,Oe=!!M.matcap,U=!!D,ce=!!M.aoMap,J=!!M.lightMap,te=!!M.bumpMap,K=!!M.normalMap,Le=!!M.displacementMap,xe=!!M.emissiveMap,A=!!M.metalnessMap,b=!!M.roughnessMap,V=M.anisotropy>0,ae=M.clearcoat>0,oe=M.iridescence>0,se=M.sheen>0,Ie=M.transmission>0,_e=V&&!!M.anisotropyMap,Re=ae&&!!M.clearcoatMap,Xe=ae&&!!M.clearcoatNormalMap,Qe=ae&&!!M.clearcoatRoughnessMap,ne=oe&&!!M.iridescenceMap,mt=oe&&!!M.iridescenceThicknessMap,ot=se&&!!M.sheenColorMap,Je=se&&!!M.sheenRoughnessMap,Fe=!!M.specularMap,Ae=!!M.specularColorMap,tt=!!M.specularIntensityMap,vt=Ie&&!!M.transmissionMap,Ct=Ie&&!!M.thicknessMap,at=!!M.gradientMap,de=!!M.alphaMap,N=M.alphaTest>0,ve=!!M.alphaHash,me=!!M.extensions,Ge=!!O.attributes.uv1,ze=!!O.attributes.uv2,Et=!!O.attributes.uv3,Mt=Qn;return M.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Mt=n.toneMapping),{isWebGL2:u,shaderID:k,shaderType:M.type,shaderName:M.name,vertexShader:Y,fragmentShader:$,defines:M.defines,customVertexShaderID:pe,customFragmentShaderID:Pe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ye,instancing:ke,instancingColor:ke&&X.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Xt,map:le,matcap:Oe,envMap:U,envMapMode:U&&D.mapping,envMapCubeUVHeight:F,aoMap:ce,lightMap:J,bumpMap:te,normalMap:K,displacementMap:d&&Le,emissiveMap:xe,normalMapObjectSpace:K&&M.normalMapType===jg,normalMapTangentSpace:K&&M.normalMapType===yo,metalnessMap:A,roughnessMap:b,anisotropy:V,anisotropyMap:_e,clearcoat:ae,clearcoatMap:Re,clearcoatNormalMap:Xe,clearcoatRoughnessMap:Qe,iridescence:oe,iridescenceMap:ne,iridescenceThicknessMap:mt,sheen:se,sheenColorMap:ot,sheenRoughnessMap:Je,specularMap:Fe,specularColorMap:Ae,specularIntensityMap:tt,transmission:Ie,transmissionMap:vt,thicknessMap:Ct,gradientMap:at,opaque:M.transparent===!1&&M.blending===Kn,alphaMap:de,alphaTest:N,alphaHash:ve,combine:M.combine,mapUv:le&&_(M.map.channel),aoMapUv:ce&&_(M.aoMap.channel),lightMapUv:J&&_(M.lightMap.channel),bumpMapUv:te&&_(M.bumpMap.channel),normalMapUv:K&&_(M.normalMap.channel),displacementMapUv:Le&&_(M.displacementMap.channel),emissiveMapUv:xe&&_(M.emissiveMap.channel),metalnessMapUv:A&&_(M.metalnessMap.channel),roughnessMapUv:b&&_(M.roughnessMap.channel),anisotropyMapUv:_e&&_(M.anisotropyMap.channel),clearcoatMapUv:Re&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qe&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Je&&_(M.sheenRoughnessMap.channel),specularMapUv:Fe&&_(M.specularMap.channel),specularColorMapUv:Ae&&_(M.specularColorMap.channel),specularIntensityMapUv:tt&&_(M.specularIntensityMap.channel),transmissionMapUv:vt&&_(M.transmissionMap.channel),thicknessMapUv:Ct&&_(M.thicknessMap.channel),alphaMapUv:de&&_(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(K||V),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Ge,vertexUv2s:ze,vertexUv3s:Et,pointsUvs:X.isPoints===!0&&!!O.attributes.uv&&(le||de),fog:!!P,useFog:M.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:X.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:re,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:le&&M.map.isVideoTexture===!0&&yt.getTransfer(M.map.colorSpace)===Pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Lt,flipSided:M.side===Dt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:me&&M.extensions.derivatives===!0,extensionFragDepth:me&&M.extensions.fragDepth===!0,extensionDrawBuffers:me&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:me&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:me&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)S.push(L),S.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(v(S,M),x(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function y(M){let S=g[M.type],L;if(S){let B=$n[S];L=mu.clone(B.uniforms)}else L=M.uniforms;return L}function T(M,S){let L;for(let B=0,X=c.length;B<X;B++){let P=c[B];if(P.cacheKey===S){L=P,++L.usedTimes;break}}return L===void 0&&(L=new kM(n,S,M,r),c.push(L)),L}function w(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),M.destroy()}}function R(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:I}}function GM(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function WM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function uf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,f,g,_,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function a(h,d,f,g,_,m){let p=o(h,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,_,m){let p=o(h,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||WM),i.length>1&&i.sort(d||uf),s.length>1&&s.sort(d||uf)}function u(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function XM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new hf,n.set(i,[o])):s>=r.length?(o=new hf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function qM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new ue};break;case"SpotLight":t={position:new E,direction:new E,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":t={color:new ue,position:new E,halfWidth:new E,halfHeight:new E};break}return n[e.id]=t,t}}}function YM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function ZM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $M(n,e){let t=new qM,i=YM(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new E);let r=new E,o=new Be,a=new Be;function l(u,h){let d=0,f=0,g=0;for(let B=0;B<9;B++)s.probe[B].set(0,0,0);let _=0,m=0,p=0,v=0,x=0,y=0,T=0,w=0,R=0,I=0,M=0;u.sort(ZM);let S=h===!0?Math.PI:1;for(let B=0,X=u.length;B<X;B++){let P=u[B],O=P.color,G=P.intensity,D=P.distance,F=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=O.r*G*S,f+=O.g*G*S,g+=O.b*G*S;else if(P.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(P.sh.coefficients[k],G);M++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity*S),P.castShadow){let W=P.shadow,Q=i.get(P);Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,s.directionalShadow[_]=Q,s.directionalShadowMap[_]=F,s.directionalShadowMatrix[_]=P.shadow.matrix,y++}s.directional[_]=k,_++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(O).multiplyScalar(G*S),k.distance=D,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,s.spot[p]=k;let W=P.shadow;if(P.map&&(s.spotLightMap[R]=P.map,R++,W.updateMatrices(P),P.castShadow&&I++),s.spotLightMatrix[p]=W.matrix,P.castShadow){let Q=i.get(P);Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,s.spotShadow[p]=Q,s.spotShadowMap[p]=F,w++}p++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(O).multiplyScalar(G),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),s.rectArea[v]=k,v++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity*S),k.distance=P.distance,k.decay=P.decay,P.castShadow){let W=P.shadow,Q=i.get(P);Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,s.pointShadow[m]=Q,s.pointShadowMap[m]=F,s.pointShadowMatrix[m]=P.shadow.matrix,T++}s.point[m]=k,m++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(G*S),k.groundColor.copy(P.groundColor).multiplyScalar(G*S),s.hemi[x]=k,x++}}v>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=he.LTC_FLOAT_1,s.rectAreaLTC2=he.LTC_FLOAT_2):(s.rectAreaLTC1=he.LTC_HALF_1,s.rectAreaLTC2=he.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=he.LTC_FLOAT_1,s.rectAreaLTC2=he.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=he.LTC_HALF_1,s.rectAreaLTC2=he.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let L=s.hash;(L.directionalLength!==_||L.pointLength!==m||L.spotLength!==p||L.rectAreaLength!==v||L.hemiLength!==x||L.numDirectionalShadows!==y||L.numPointShadows!==T||L.numSpotShadows!==w||L.numSpotMaps!==R||L.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=T,s.pointShadowMap.length=T,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=T,s.spotLightMatrix.length=w+R-I,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=M,L.directionalLength=_,L.pointLength=m,L.spotLength=p,L.rectAreaLength=v,L.hemiLength=x,L.numDirectionalShadows=y,L.numPointShadows=T,L.numSpotShadows=w,L.numSpotMaps=R,L.numLightProbes=M,s.version=jM++)}function c(u,h){let d=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let v=0,x=u.length;v<x;v++){let y=u[v];if(y.isDirectionalLight){let T=s.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),d++}else if(y.isSpotLight){let T=s.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let T=s.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),a.identity(),o.copy(y.matrixWorld),o.premultiply(p),a.extractRotation(o),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let T=s.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let T=s.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function df(n,e){let t=new $M(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(h){i.push(h)}function a(h){s.push(h)}function l(h){t.setup(i,h)}function c(h){t.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function JM(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),l;return a===void 0?(l=new df(n,e),t.set(r,[l])):o>=a.length?(l=new df(n,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:i,dispose:s}}function eE(n,e,t){let i=new io,s=new ie,r=new ie,o=new Rt,a=new Oc({depthPacking:Yg}),l=new Bc,c={},u=t.maxTextureSize,h={[ei]:Dt,[Dt]:ei,[Lt]:Lt},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:KM,fragmentShader:QM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new H(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ff;let p=this.type;this.render=function(w,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Gi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let X=p!==_i&&this.type===_i,P=p===_i&&this.type!==_i;for(let O=0,G=w.length;O<G;O++){let D=w[O],F=D.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let k=F.getFrameExtents();if(s.multiply(k),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,F.mapSize.y=r.y)),F.map===null||X===!0||P===!0){let Q=this.type!==_i?{minFilter:Ot,magFilter:Ot}:{};F.map!==null&&F.map.dispose(),F.map=new Ei(s.x,s.y,Q),F.map.texture.name=D.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let W=F.getViewportCount();for(let Q=0;Q<W;Q++){let re=F.getViewport(Q);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),B.viewport(o),F.updateMatrices(D,Q),i=F.getFrustum(),y(R,I,F.camera,D,this.type)}F.isPointLightShadow!==!0&&this.type===_i&&v(F,I),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,S,L)};function v(w,R){let I=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ei(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,I,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,I,f,_,null)}function x(w,R,I,M){let S=null,L=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)S=L;else if(S=I.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let B=S.uuid,X=R.uuid,P=c[B];P===void 0&&(P={},c[B]=P);let O=P[X];O===void 0&&(O=S.clone(),P[X]=O,R.addEventListener("dispose",T)),S=O}if(S.visible=R.visible,S.wireframe=R.wireframe,M===_i?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let B=n.properties.get(S);B.light=I}return S}function y(w,R,I,M,S){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===_i)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let X=e.update(w),P=w.material;if(Array.isArray(P)){let O=X.groups;for(let G=0,D=O.length;G<D;G++){let F=O[G],k=P[F.materialIndex];if(k&&k.visible){let W=x(w,k,M,S);w.onBeforeShadow(n,w,R,I,X,W,F),n.renderBufferDirect(I,null,X,W,w,F),w.onAfterShadow(n,w,R,I,X,W,F)}}}else if(P.visible){let O=x(w,P,M,S);w.onBeforeShadow(n,w,R,I,X,O,null),n.renderBufferDirect(I,null,X,O,w,null),w.onAfterShadow(n,w,R,I,X,O,null)}}let B=w.children;for(let X=0,P=B.length;X<P;X++)y(B[X],R,I,M,S)}function T(w){w.target.removeEventListener("dispose",T);for(let I in c){let M=c[I],S=w.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function tE(n,e,t){let i=t.isWebGL2;function s(){let N=!1,ve=new Rt,me=null,Ge=new Rt(0,0,0,0);return{setMask:function(ze){me!==ze&&!N&&(n.colorMask(ze,ze,ze,ze),me=ze)},setLocked:function(ze){N=ze},setClear:function(ze,Et,Mt,zt,Kt){Kt===!0&&(ze*=zt,Et*=zt,Mt*=zt),ve.set(ze,Et,Mt,zt),Ge.equals(ve)===!1&&(n.clearColor(ze,Et,Mt,zt),Ge.copy(ve))},reset:function(){N=!1,me=null,Ge.set(-1,0,0,0)}}}function r(){let N=!1,ve=null,me=null,Ge=null;return{setTest:function(ze){ze?ye(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(ze){ve!==ze&&!N&&(n.depthMask(ze),ve=ze)},setFunc:function(ze){if(me!==ze){switch(ze){case Mg:n.depthFunc(n.NEVER);break;case Eg:n.depthFunc(n.ALWAYS);break;case Tg:n.depthFunc(n.LESS);break;case ya:n.depthFunc(n.LEQUAL);break;case wg:n.depthFunc(n.EQUAL);break;case Sg:n.depthFunc(n.GEQUAL);break;case bg:n.depthFunc(n.GREATER);break;case Rg:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=ze}},setLocked:function(ze){N=ze},setClear:function(ze){Ge!==ze&&(n.clearDepth(ze),Ge=ze)},reset:function(){N=!1,ve=null,me=null,Ge=null}}}function o(){let N=!1,ve=null,me=null,Ge=null,ze=null,Et=null,Mt=null,zt=null,Kt=null;return{setTest:function(Tt){N||(Tt?ye(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(Tt){ve!==Tt&&!N&&(n.stencilMask(Tt),ve=Tt)},setFunc:function(Tt,Zt,Pn){(me!==Tt||Ge!==Zt||ze!==Pn)&&(n.stencilFunc(Tt,Zt,Pn),me=Tt,Ge=Zt,ze=Pn)},setOp:function(Tt,Zt,Pn){(Et!==Tt||Mt!==Zt||zt!==Pn)&&(n.stencilOp(Tt,Zt,Pn),Et=Tt,Mt=Zt,zt=Pn)},setLocked:function(Tt){N=Tt},setClear:function(Tt){Kt!==Tt&&(n.clearStencil(Tt),Kt=Tt)},reset:function(){N=!1,ve=null,me=null,Ge=null,ze=null,Et=null,Mt=null,zt=null,Kt=null}}}let a=new s,l=new r,c=new o,u=new WeakMap,h=new WeakMap,d={},f={},g=new WeakMap,_=[],m=null,p=!1,v=null,x=null,y=null,T=null,w=null,R=null,I=null,M=new ue(0,0,0),S=0,L=!1,B=null,X=null,P=null,O=null,G=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=k>=1):W.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=k>=2);let Q=null,re={},Y=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),pe=new Rt().fromArray(Y),Pe=new Rt().fromArray($);function Te(N,ve,me,Ge){let ze=new Uint8Array(4),Et=n.createTexture();n.bindTexture(N,Et),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Mt=0;Mt<me;Mt++)i&&(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)?n.texImage3D(ve,0,n.RGBA,1,1,Ge,0,n.RGBA,n.UNSIGNED_BYTE,ze):n.texImage2D(ve+Mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ze);return Et}let ke={};ke[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ke[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ye(n.DEPTH_TEST),l.setFunc(ya),xe(!1),A(qh),ye(n.CULL_FACE),K(Gi);function ye(N){d[N]!==!0&&(n.enable(N),d[N]=!0)}function le(N){d[N]!==!1&&(n.disable(N),d[N]=!1)}function Oe(N,ve){return f[N]!==ve?(n.bindFramebuffer(N,ve),f[N]=ve,i&&(N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ve),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ve)),!0):!1}function U(N,ve){let me=_,Ge=!1;if(N)if(me=g.get(ve),me===void 0&&(me=[],g.set(ve,me)),N.isWebGLMultipleRenderTargets){let ze=N.texture;if(me.length!==ze.length||me[0]!==n.COLOR_ATTACHMENT0){for(let Et=0,Mt=ze.length;Et<Mt;Et++)me[Et]=n.COLOR_ATTACHMENT0+Et;me.length=ze.length,Ge=!0}}else me[0]!==n.COLOR_ATTACHMENT0&&(me[0]=n.COLOR_ATTACHMENT0,Ge=!0);else me[0]!==n.BACK&&(me[0]=n.BACK,Ge=!0);Ge&&(t.isWebGL2?n.drawBuffers(me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(me))}function ce(N){return m!==N?(n.useProgram(N),m=N,!0):!1}let J={[ps]:n.FUNC_ADD,[og]:n.FUNC_SUBTRACT,[ag]:n.FUNC_REVERSE_SUBTRACT};if(i)J[Zh]=n.MIN,J[$h]=n.MAX;else{let N=e.get("EXT_blend_minmax");N!==null&&(J[Zh]=N.MIN_EXT,J[$h]=N.MAX_EXT)}let te={[lg]:n.ZERO,[cg]:n.ONE,[ug]:n.SRC_COLOR,[Mc]:n.SRC_ALPHA,[gg]:n.SRC_ALPHA_SATURATE,[pg]:n.DST_COLOR,[dg]:n.DST_ALPHA,[hg]:n.ONE_MINUS_SRC_COLOR,[Ec]:n.ONE_MINUS_SRC_ALPHA,[mg]:n.ONE_MINUS_DST_COLOR,[fg]:n.ONE_MINUS_DST_ALPHA,[_g]:n.CONSTANT_COLOR,[xg]:n.ONE_MINUS_CONSTANT_COLOR,[vg]:n.CONSTANT_ALPHA,[yg]:n.ONE_MINUS_CONSTANT_ALPHA};function K(N,ve,me,Ge,ze,Et,Mt,zt,Kt,Tt){if(N===Gi){p===!0&&(le(n.BLEND),p=!1);return}if(p===!1&&(ye(n.BLEND),p=!0),N!==rg){if(N!==v||Tt!==L){if((x!==ps||w!==ps)&&(n.blendEquation(n.FUNC_ADD),x=ps,w=ps),Tt)switch(N){case Kn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mi:n.blendFunc(n.ONE,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Kn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,T=null,R=null,I=null,M.set(0,0,0),S=0,v=N,L=Tt}return}ze=ze||ve,Et=Et||me,Mt=Mt||Ge,(ve!==x||ze!==w)&&(n.blendEquationSeparate(J[ve],J[ze]),x=ve,w=ze),(me!==y||Ge!==T||Et!==R||Mt!==I)&&(n.blendFuncSeparate(te[me],te[Ge],te[Et],te[Mt]),y=me,T=Ge,R=Et,I=Mt),(zt.equals(M)===!1||Kt!==S)&&(n.blendColor(zt.r,zt.g,zt.b,Kt),M.copy(zt),S=Kt),v=N,L=!1}function Le(N,ve){N.side===Lt?le(n.CULL_FACE):ye(n.CULL_FACE);let me=N.side===Dt;ve&&(me=!me),xe(me),N.blending===Kn&&N.transparent===!1?K(Gi):K(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),a.setMask(N.colorWrite);let Ge=N.stencilWrite;c.setTest(Ge),Ge&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),V(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(N){B!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),B=N)}function A(N){N!==ig?(ye(n.CULL_FACE),N!==X&&(N===qh?n.cullFace(n.BACK):N===sg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),X=N}function b(N){N!==P&&(F&&n.lineWidth(N),P=N)}function V(N,ve,me){N?(ye(n.POLYGON_OFFSET_FILL),(O!==ve||G!==me)&&(n.polygonOffset(ve,me),O=ve,G=me)):le(n.POLYGON_OFFSET_FILL)}function ae(N){N?ye(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function oe(N){N===void 0&&(N=n.TEXTURE0+D-1),Q!==N&&(n.activeTexture(N),Q=N)}function se(N,ve,me){me===void 0&&(Q===null?me=n.TEXTURE0+D-1:me=Q);let Ge=re[me];Ge===void 0&&(Ge={type:void 0,texture:void 0},re[me]=Ge),(Ge.type!==N||Ge.texture!==ve)&&(Q!==me&&(n.activeTexture(me),Q=me),n.bindTexture(N,ve||ke[N]),Ge.type=N,Ge.texture=ve)}function Ie(){let N=re[Q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _e(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Xe(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Qe(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Je(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Fe(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(N){pe.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),pe.copy(N))}function vt(N){Pe.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Pe.copy(N))}function Ct(N,ve){let me=h.get(ve);me===void 0&&(me=new WeakMap,h.set(ve,me));let Ge=me.get(N);Ge===void 0&&(Ge=n.getUniformBlockIndex(ve,N.name),me.set(N,Ge))}function at(N,ve){let Ge=h.get(ve).get(N);u.get(ve)!==Ge&&(n.uniformBlockBinding(ve,Ge,N.__bindingPointIndex),u.set(ve,Ge))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Q=null,re={},f={},g=new WeakMap,_=[],m=null,p=!1,v=null,x=null,y=null,T=null,w=null,R=null,I=null,M=new ue(0,0,0),S=0,L=!1,B=null,X=null,P=null,O=null,G=null,pe.set(0,0,n.canvas.width,n.canvas.height),Pe.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ye,disable:le,bindFramebuffer:Oe,drawBuffers:U,useProgram:ce,setBlending:K,setMaterial:Le,setFlipSided:xe,setCullFace:A,setLineWidth:b,setPolygonOffset:V,setScissorTest:ae,activeTexture:oe,bindTexture:se,unbindTexture:Ie,compressedTexImage2D:_e,compressedTexImage3D:Re,texImage2D:Fe,texImage3D:Ae,updateUBOMapping:Ct,uniformBlockBinding:at,texStorage2D:ot,texStorage3D:Je,texSubImage2D:Xe,texSubImage3D:Qe,compressedTexSubImage2D:ne,compressedTexSubImage3D:mt,scissor:tt,viewport:vt,reset:de}}function nE(n,e,t,i,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return f?new OffscreenCanvas(A,b):no("canvas")}function _(A,b,V,ae){let oe=1;if((A.width>ae||A.height>ae)&&(oe=ae/Math.max(A.width,A.height)),oe<1||b===!0)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap){let se=b?ba:Math.floor,Ie=se(oe*A.width),_e=se(oe*A.height);h===void 0&&(h=g(Ie,_e));let Re=V?g(Ie,_e):h;return Re.width=Ie,Re.height=_e,Re.getContext("2d").drawImage(A,0,0,Ie,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Ie+"x"+_e+")."),Re}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return bc(A.width)&&bc(A.height)}function p(A){return a?!1:A.wrapS!==Sn||A.wrapT!==Sn||A.minFilter!==Ot&&A.minFilter!==fn}function v(A,b){return A.generateMipmaps&&b&&A.minFilter!==Ot&&A.minFilter!==fn}function x(A){n.generateMipmap(A)}function y(A,b,V,ae,oe=!1){if(a===!1)return b;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let se=b;if(b===n.RED&&(V===n.FLOAT&&(se=n.R32F),V===n.HALF_FLOAT&&(se=n.R16F),V===n.UNSIGNED_BYTE&&(se=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(se=n.R8UI),V===n.UNSIGNED_SHORT&&(se=n.R16UI),V===n.UNSIGNED_INT&&(se=n.R32UI),V===n.BYTE&&(se=n.R8I),V===n.SHORT&&(se=n.R16I),V===n.INT&&(se=n.R32I)),b===n.RG&&(V===n.FLOAT&&(se=n.RG32F),V===n.HALF_FLOAT&&(se=n.RG16F),V===n.UNSIGNED_BYTE&&(se=n.RG8)),b===n.RGBA){let Ie=oe?Ea:yt.getTransfer(ae);V===n.FLOAT&&(se=n.RGBA32F),V===n.HALF_FLOAT&&(se=n.RGBA16F),V===n.UNSIGNED_BYTE&&(se=Ie===Pt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function T(A,b,V){return v(A,V)===!0||A.isFramebufferTexture&&A.minFilter!==Ot&&A.minFilter!==fn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function w(A){return A===Ot||A===Ma||A===Xr?n.NEAREST:n.LINEAR}function R(A){let b=A.target;b.removeEventListener("dispose",R),M(b),b.isVideoTexture&&u.delete(b)}function I(A){let b=A.target;b.removeEventListener("dispose",I),L(b)}function M(A){let b=i.get(A);if(b.__webglInit===void 0)return;let V=A.source,ae=d.get(V);if(ae){let oe=ae[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(A),Object.keys(ae).length===0&&d.delete(V)}i.remove(A)}function S(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let V=A.source,ae=d.get(V);delete ae[b.__cacheKey],o.memory.textures--}function L(A){let b=A.texture,V=i.get(A),ae=i.get(b);if(ae.__webglTexture!==void 0&&(n.deleteTexture(ae.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(V.__webglFramebuffer[oe]))for(let se=0;se<V.__webglFramebuffer[oe].length;se++)n.deleteFramebuffer(V.__webglFramebuffer[oe][se]);else n.deleteFramebuffer(V.__webglFramebuffer[oe]);V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer[oe])}else{if(Array.isArray(V.__webglFramebuffer))for(let oe=0;oe<V.__webglFramebuffer.length;oe++)n.deleteFramebuffer(V.__webglFramebuffer[oe]);else n.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&n.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let oe=0;oe<V.__webglColorRenderbuffer.length;oe++)V.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(V.__webglColorRenderbuffer[oe]);V.__webglDepthRenderbuffer&&n.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let oe=0,se=b.length;oe<se;oe++){let Ie=i.get(b[oe]);Ie.__webglTexture&&(n.deleteTexture(Ie.__webglTexture),o.memory.textures--),i.remove(b[oe])}i.remove(b),i.remove(A)}let B=0;function X(){B=0}function P(){let A=B;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),B+=1,A}function O(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function G(A,b){let V=i.get(A);if(A.isVideoTexture&&Le(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){let ae=A.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(V,A,b);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function D(A,b){let V=i.get(A);if(A.version>0&&V.__version!==A.version){pe(V,A,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function F(A,b){let V=i.get(A);if(A.version>0&&V.__version!==A.version){pe(V,A,b);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function k(A,b){let V=i.get(A);if(A.version>0&&V.__version!==A.version){Pe(V,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}let W={[ys]:n.REPEAT,[Sn]:n.CLAMP_TO_EDGE,[eo]:n.MIRRORED_REPEAT},Q={[Ot]:n.NEAREST,[Ma]:n.NEAREST_MIPMAP_NEAREST,[Xr]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[hu]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},re={[Zg]:n.NEVER,[t_]:n.ALWAYS,[$g]:n.LESS,[Jf]:n.LEQUAL,[Jg]:n.EQUAL,[e_]:n.GEQUAL,[Kg]:n.GREATER,[Qg]:n.NOTEQUAL};function Y(A,b,V){if(V?(n.texParameteri(A,n.TEXTURE_WRAP_S,W[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,W[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,W[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Q[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Q[b.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==Sn||b.wrapT!==Sn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,w(b.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,w(b.minFilter)),b.minFilter!==Ot&&b.minFilter!==fn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,re[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===Ot||b.minFilter!==Xr&&b.minFilter!==Xi||b.type===vi&&e.has("OES_texture_float_linear")===!1||a===!1&&b.type===to&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(A,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function $(A,b){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",R));let ae=b.source,oe=d.get(ae);oe===void 0&&(oe={},d.set(ae,oe));let se=O(b);if(se!==A.__cacheKey){oe[se]===void 0&&(oe[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),oe[se].usedTimes++;let Ie=oe[A.__cacheKey];Ie!==void 0&&(oe[A.__cacheKey].usedTimes--,Ie.usedTimes===0&&S(b)),A.__cacheKey=se,A.__webglTexture=oe[se].texture}return V}function pe(A,b,V){let ae=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ae=n.TEXTURE_3D);let oe=$(A,b),se=b.source;t.bindTexture(ae,A.__webglTexture,n.TEXTURE0+V);let Ie=i.get(se);if(se.version!==Ie.__version||oe===!0){t.activeTexture(n.TEXTURE0+V);let _e=yt.getPrimaries(yt.workingColorSpace),Re=b.colorSpace===Un?null:yt.getPrimaries(b.colorSpace),Xe=b.colorSpace===Un||_e===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let Qe=p(b)&&m(b.image)===!1,ne=_(b.image,Qe,!1,s.maxTextureSize);ne=xe(b,ne);let mt=m(ne)||a,ot=r.convert(b.format,b.colorSpace),Je=r.convert(b.type),Fe=y(b.internalFormat,ot,Je,b.colorSpace,b.isVideoTexture);Y(ae,b,mt);let Ae,tt=b.mipmaps,vt=a&&b.isVideoTexture!==!0&&Fe!==jf,Ct=Ie.__version===void 0||oe===!0,at=T(b,ne,mt);if(b.isDepthTexture)Fe=n.DEPTH_COMPONENT,a?b.type===vi?Fe=n.DEPTH_COMPONENT32F:b.type===zi?Fe=n.DEPTH_COMPONENT24:b.type===_s?Fe=n.DEPTH24_STENCIL8:Fe=n.DEPTH_COMPONENT16:b.type===vi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===xs&&Fe===n.DEPTH_COMPONENT&&b.type!==du&&b.type!==zi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=zi,Je=r.convert(b.type)),b.format===cr&&Fe===n.DEPTH_COMPONENT&&(Fe=n.DEPTH_STENCIL,b.type!==_s&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=_s,Je=r.convert(b.type))),Ct&&(vt?t.texStorage2D(n.TEXTURE_2D,1,Fe,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Fe,ne.width,ne.height,0,ot,Je,null));else if(b.isDataTexture)if(tt.length>0&&mt){vt&&Ct&&t.texStorage2D(n.TEXTURE_2D,at,Fe,tt[0].width,tt[0].height);for(let de=0,N=tt.length;de<N;de++)Ae=tt[de],vt?t.texSubImage2D(n.TEXTURE_2D,de,0,0,Ae.width,Ae.height,ot,Je,Ae.data):t.texImage2D(n.TEXTURE_2D,de,Fe,Ae.width,Ae.height,0,ot,Je,Ae.data);b.generateMipmaps=!1}else vt?(Ct&&t.texStorage2D(n.TEXTURE_2D,at,Fe,ne.width,ne.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,ot,Je,ne.data)):t.texImage2D(n.TEXTURE_2D,0,Fe,ne.width,ne.height,0,ot,Je,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){vt&&Ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,Fe,tt[0].width,tt[0].height,ne.depth);for(let de=0,N=tt.length;de<N;de++)Ae=tt[de],b.format!==_n?ot!==null?vt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Ae.width,Ae.height,ne.depth,ot,Ae.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,Fe,Ae.width,Ae.height,ne.depth,0,Ae.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Ae.width,Ae.height,ne.depth,ot,Je,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,Fe,Ae.width,Ae.height,ne.depth,0,ot,Je,Ae.data)}else{vt&&Ct&&t.texStorage2D(n.TEXTURE_2D,at,Fe,tt[0].width,tt[0].height);for(let de=0,N=tt.length;de<N;de++)Ae=tt[de],b.format!==_n?ot!==null?vt?t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,Ae.width,Ae.height,ot,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,de,Fe,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?t.texSubImage2D(n.TEXTURE_2D,de,0,0,Ae.width,Ae.height,ot,Je,Ae.data):t.texImage2D(n.TEXTURE_2D,de,Fe,Ae.width,Ae.height,0,ot,Je,Ae.data)}else if(b.isDataArrayTexture)vt?(Ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,Fe,ne.width,ne.height,ne.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ot,Je,ne.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,ne.width,ne.height,ne.depth,0,ot,Je,ne.data);else if(b.isData3DTexture)vt?(Ct&&t.texStorage3D(n.TEXTURE_3D,at,Fe,ne.width,ne.height,ne.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ot,Je,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,ne.width,ne.height,ne.depth,0,ot,Je,ne.data);else if(b.isFramebufferTexture){if(Ct)if(vt)t.texStorage2D(n.TEXTURE_2D,at,Fe,ne.width,ne.height);else{let de=ne.width,N=ne.height;for(let ve=0;ve<at;ve++)t.texImage2D(n.TEXTURE_2D,ve,Fe,de,N,0,ot,Je,null),de>>=1,N>>=1}}else if(tt.length>0&&mt){vt&&Ct&&t.texStorage2D(n.TEXTURE_2D,at,Fe,tt[0].width,tt[0].height);for(let de=0,N=tt.length;de<N;de++)Ae=tt[de],vt?t.texSubImage2D(n.TEXTURE_2D,de,0,0,ot,Je,Ae):t.texImage2D(n.TEXTURE_2D,de,Fe,ot,Je,Ae);b.generateMipmaps=!1}else vt?(Ct&&t.texStorage2D(n.TEXTURE_2D,at,Fe,ne.width,ne.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,Je,ne)):t.texImage2D(n.TEXTURE_2D,0,Fe,ot,Je,ne);v(b,mt)&&x(ae),Ie.__version=se.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Pe(A,b,V){if(b.image.length!==6)return;let ae=$(A,b),oe=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);let se=i.get(oe);if(oe.version!==se.__version||ae===!0){t.activeTexture(n.TEXTURE0+V);let Ie=yt.getPrimaries(yt.workingColorSpace),_e=b.colorSpace===Un?null:yt.getPrimaries(b.colorSpace),Re=b.colorSpace===Un||Ie===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Xe=b.isCompressedTexture||b.image[0].isCompressedTexture,Qe=b.image[0]&&b.image[0].isDataTexture,ne=[];for(let de=0;de<6;de++)!Xe&&!Qe?ne[de]=_(b.image[de],!1,!0,s.maxCubemapSize):ne[de]=Qe?b.image[de].image:b.image[de],ne[de]=xe(b,ne[de]);let mt=ne[0],ot=m(mt)||a,Je=r.convert(b.format,b.colorSpace),Fe=r.convert(b.type),Ae=y(b.internalFormat,Je,Fe,b.colorSpace),tt=a&&b.isVideoTexture!==!0,vt=se.__version===void 0||ae===!0,Ct=T(b,mt,ot);Y(n.TEXTURE_CUBE_MAP,b,ot);let at;if(Xe){tt&&vt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,Ae,mt.width,mt.height);for(let de=0;de<6;de++){at=ne[de].mipmaps;for(let N=0;N<at.length;N++){let ve=at[N];b.format!==_n?Je!==null?tt?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,0,0,ve.width,ve.height,Je,ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,Ae,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,0,0,ve.width,ve.height,Je,Fe,ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N,Ae,ve.width,ve.height,0,Je,Fe,ve.data)}}}else{at=b.mipmaps,tt&&vt&&(at.length>0&&Ct++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,Ae,ne[0].width,ne[0].height));for(let de=0;de<6;de++)if(Qe){tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ne[de].width,ne[de].height,Je,Fe,ne[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ae,ne[de].width,ne[de].height,0,Je,Fe,ne[de].data);for(let N=0;N<at.length;N++){let me=at[N].image[de].image;tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,0,0,me.width,me.height,Je,Fe,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,Ae,me.width,me.height,0,Je,Fe,me.data)}}else{tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Je,Fe,ne[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ae,Je,Fe,ne[de]);for(let N=0;N<at.length;N++){let ve=at[N];tt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,0,0,Je,Fe,ve.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,N+1,Ae,Je,Fe,ve.image[de])}}}v(b,ot)&&x(n.TEXTURE_CUBE_MAP),se.__version=oe.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Te(A,b,V,ae,oe,se){let Ie=r.convert(V.format,V.colorSpace),_e=r.convert(V.type),Re=y(V.internalFormat,Ie,_e,V.colorSpace);if(!i.get(b).__hasExternalTextures){let Qe=Math.max(1,b.width>>se),ne=Math.max(1,b.height>>se);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,se,Re,Qe,ne,b.depth,0,Ie,_e,null):t.texImage2D(oe,se,Re,Qe,ne,0,Ie,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),K(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,oe,i.get(V).__webglTexture,0,te(b)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,oe,i.get(V).__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(A,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer&&!b.stencilBuffer){let ae=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(V||K(b)){let oe=b.depthTexture;oe&&oe.isDepthTexture&&(oe.type===vi?ae=n.DEPTH_COMPONENT32F:oe.type===zi&&(ae=n.DEPTH_COMPONENT24));let se=te(b);K(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,ae,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,se,ae,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,ae,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(b.depthBuffer&&b.stencilBuffer){let ae=te(b);V&&K(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,n.DEPTH24_STENCIL8,b.width,b.height):K(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{let ae=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let oe=0;oe<ae.length;oe++){let se=ae[oe],Ie=r.convert(se.format,se.colorSpace),_e=r.convert(se.type),Re=y(se.internalFormat,Ie,_e,se.colorSpace),Xe=te(b);V&&K(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,Re,b.width,b.height):K(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe,Re,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Re,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);let ae=i.get(b.depthTexture).__webglTexture,oe=te(b);if(b.depthTexture.format===xs)K(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(b.depthTexture.format===cr)K(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function le(A){let b=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");ye(b.__webglFramebuffer,A)}else if(V){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]=n.createRenderbuffer(),ke(b.__webglDepthbuffer[ae],A,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),ke(b.__webglDepthbuffer,A,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(A,b,V){let ae=i.get(A);b!==void 0&&Te(ae.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&le(A)}function U(A){let b=A.texture,V=i.get(A),ae=i.get(b);A.addEventListener("dispose",I),A.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=b.version,o.memory.textures++);let oe=A.isWebGLCubeRenderTarget===!0,se=A.isWebGLMultipleRenderTargets===!0,Ie=m(A)||a;if(oe){V.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(a&&b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[_e]=[];for(let Re=0;Re<b.mipmaps.length;Re++)V.__webglFramebuffer[_e][Re]=n.createFramebuffer()}else V.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let _e=0;_e<b.mipmaps.length;_e++)V.__webglFramebuffer[_e]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(se)if(s.drawBuffers){let _e=A.texture;for(let Re=0,Xe=_e.length;Re<Xe;Re++){let Qe=i.get(_e[Re]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&K(A)===!1){let _e=se?b:[b];V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Re=0;Re<_e.length;Re++){let Xe=_e[Re];V.__webglColorRenderbuffer[Re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Re]);let Qe=r.convert(Xe.format,Xe.colorSpace),ne=r.convert(Xe.type),mt=y(Xe.internalFormat,Qe,ne,Xe.colorSpace,A.isXRRenderTarget===!0),ot=te(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,mt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,V.__webglColorRenderbuffer[Re])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),Y(n.TEXTURE_CUBE_MAP,b,Ie);for(let _e=0;_e<6;_e++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let Re=0;Re<b.mipmaps.length;Re++)Te(V.__webglFramebuffer[_e][Re],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Re);else Te(V.__webglFramebuffer[_e],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);v(b,Ie)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){let _e=A.texture;for(let Re=0,Xe=_e.length;Re<Xe;Re++){let Qe=_e[Re],ne=i.get(Qe);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),Y(n.TEXTURE_2D,Qe,Ie),Te(V.__webglFramebuffer,A,Qe,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,0),v(Qe,Ie)&&x(n.TEXTURE_2D)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?_e=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(_e,ae.__webglTexture),Y(_e,b,Ie),a&&b.mipmaps&&b.mipmaps.length>0)for(let Re=0;Re<b.mipmaps.length;Re++)Te(V.__webglFramebuffer[Re],A,b,n.COLOR_ATTACHMENT0,_e,Re);else Te(V.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,_e,0);v(b,Ie)&&x(_e),t.unbindTexture()}A.depthBuffer&&le(A)}function ce(A){let b=m(A)||a,V=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ae=0,oe=V.length;ae<oe;ae++){let se=V[ae];if(v(se,b)){let Ie=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,_e=i.get(se).__webglTexture;t.bindTexture(Ie,_e),x(Ie),t.unbindTexture()}}}function J(A){if(a&&A.samples>0&&K(A)===!1){let b=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],V=A.width,ae=A.height,oe=n.COLOR_BUFFER_BIT,se=[],Ie=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(A),Re=A.isWebGLMultipleRenderTargets===!0;if(Re)for(let Xe=0;Xe<b.length;Xe++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Xe=0;Xe<b.length;Xe++){se.push(n.COLOR_ATTACHMENT0+Xe),A.depthBuffer&&se.push(Ie);let Qe=_e.__ignoreDepthValues!==void 0?_e.__ignoreDepthValues:!1;if(Qe===!1&&(A.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),Re&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Xe]),Qe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ie]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ie])),Re){let ne=i.get(b[Xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,V,ae,0,0,V,ae,oe,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Re)for(let Xe=0;Xe<b.length;Xe++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Xe]);let Qe=i.get(b[Xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}}function te(A){return Math.min(s.maxSamples,A.samples)}function K(A){let b=i.get(A);return a&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Le(A){let b=o.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function xe(A,b){let V=A.colorSpace,ae=A.format,oe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Sc||V!==Xt&&V!==Un&&(yt.getTransfer(V)===Pt?a===!1?e.has("EXT_sRGB")===!0&&ae===_n?(A.format=Sc,A.minFilter=fn,A.generateMipmaps=!1):b=Ra.sRGBToLinear(b):(ae!==_n||oe!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}this.allocateTextureUnit=P,this.resetTextureUnits=X,this.setTexture2D=G,this.setTexture2DArray=D,this.setTexture3D=F,this.setTextureCube=k,this.rebindTextures=Oe,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=K}function iE(n,e,t){let i=t.isWebGL2;function s(r,o=Un){let a,l=yt.getTransfer(o);if(r===Wi)return n.UNSIGNED_BYTE;if(r===Gf)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Wf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Og)return n.BYTE;if(r===Bg)return n.SHORT;if(r===du)return n.UNSIGNED_SHORT;if(r===Vf)return n.INT;if(r===zi)return n.UNSIGNED_INT;if(r===vi)return n.FLOAT;if(r===to)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Fg)return n.ALPHA;if(r===_n)return n.RGBA;if(r===kg)return n.LUMINANCE;if(r===zg)return n.LUMINANCE_ALPHA;if(r===xs)return n.DEPTH_COMPONENT;if(r===cr)return n.DEPTH_STENCIL;if(r===Sc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Vg)return n.RED;if(r===Xf)return n.RED_INTEGER;if(r===Gg)return n.RG;if(r===qf)return n.RG_INTEGER;if(r===Yf)return n.RGBA_INTEGER;if(r===Bl||r===Fl||r===kl||r===zl)if(l===Pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Bl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Fl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===kl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===zl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Bl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Fl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===kl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===zl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Kh||r===Qh||r===ed||r===td)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Kh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Qh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ed)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===td)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===jf)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===nd||r===id)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===nd)return l===Pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===id)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===sd||r===rd||r===od||r===ad||r===ld||r===cd||r===ud||r===hd||r===dd||r===fd||r===pd||r===md||r===gd||r===_d)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===sd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===rd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===od)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ad)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ld)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===cd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ud)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===hd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===dd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===fd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===pd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===md)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===gd)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_d)return l===Pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Vl||r===xd||r===vd)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Vl)return l===Pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===xd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===vd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Wg||r===yd||r===Md||r===Ed)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Vl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===yd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Md)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ed)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===_s?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}function rE(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,tp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Dt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Dt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function oE(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,x){let y=x.program;i.uniformBlockBinding(v,y)}function c(v,x){let y=s[v.id];y===void 0&&(g(v),y=u(v),s[v.id]=y,v.addEventListener("dispose",m));let T=x.program;i.updateUBOMapping(v,T);let w=e.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function u(v){let x=h();v.__bindingPointIndex=x;let y=n.createBuffer(),T=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=s[v.id],y=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,R=y.length;w<R;w++){let I=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,S=I.length;M<S;M++){let L=I[M];if(f(L,w,M,T)===!0){let B=L.__offset,X=Array.isArray(L.value)?L.value:[L.value],P=0;for(let O=0;O<X.length;O++){let G=X[O],D=_(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,B+P,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,P),P+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,x,y,T){let w=v.value,R=x+"_"+y;if(T[R]===void 0)return typeof w=="number"||typeof w=="boolean"?T[R]=w:T[R]=w.clone(),!0;{let I=T[R];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return T[R]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(v){let x=v.uniforms,y=0,T=16;for(let R=0,I=x.length;R<I;R++){let M=Array.isArray(x[R])?x[R]:[x[R]];for(let S=0,L=M.length;S<L;S++){let B=M[S],X=Array.isArray(B.value)?B.value:[B.value];for(let P=0,O=X.length;P<O;P++){let G=X[P],D=_(G),F=y%T;F!==0&&T-F<D.boundary&&(y+=T-F),B.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=D.storage}}}let w=y%T;return w>0&&(y+=T-w),v.__size=y,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}function ua(n,e,t,i,s,r){er.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(kr.x=r*er.x-s*er.y,kr.y=s*er.x+r*er.y):kr.copy(er),n.copy(e),n.x+=kr.x,n.y+=kr.y,n.applyMatrix4(lp)}function Cf(n,e,t,i,s,r,o){let a=Vc.distanceSqToPoint(n);if(a<t){let l=new E;Vc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}function _u(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}function Pf(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function uE(n,e){let t=1-n;return t*t*e}function hE(n,e){return 2*(1-n)*n*e}function dE(n,e){return n*n*e}function $r(n,e,t,i){return uE(n,e)+hE(n,t)+dE(n,i)}function fE(n,e){let t=1-n;return t*t*t*e}function pE(n,e){let t=1-n;return 3*t*t*n*e}function mE(n,e){return 3*(1-n)*n*n*e}function gE(n,e){return n*n*n*e}function Jr(n,e,t,i,s){return fE(n,e)+pE(n,t)+mE(n,i)+gE(n,s)}function cp(n,e,t,i,s){let r,o;if(s===UE(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Lf(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Lf(r,n[r],n[r+1],o);return o&&tl(o,o.next)&&(fo(o),o=o.next),o}function ws(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(tl(t,t.next)||Nt(t.prev,t,t.next)===0)){if(fo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function uo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&RE(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?vE(n,i,s,r):xE(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),fo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=yE(ws(n),e,t),uo(n,e,t,i,s,r,2)):o===2&&ME(n,e,t,i,s,r):uo(ws(n),e,t,i,s,r,1);break}}}function xE(n){let e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&sr(s,a,r,l,o,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vE(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,_=a>l?a>c?a:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,p=Kc(f,g,e,t,i),v=Kc(_,m,e,t,i),x=n.prevZ,y=n.nextZ;for(;x&&x.z>=p&&y&&y.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&sr(a,u,l,h,c,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&sr(a,u,l,h,c,d,y.x,y.y)&&Nt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&sr(a,u,l,h,c,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&sr(a,u,l,h,c,d,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function yE(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!tl(s,r)&&up(s,i,i.next,r)&&ho(s,r)&&ho(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),fo(i),fo(i.next),i=n=r),i=i.next}while(i!==n);return ws(i)}function ME(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&PE(o,a)){let l=hp(o,a);o=ws(o,o.next),l=ws(l,l.next),uo(o,e,t,i,s,r,0),uo(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function EE(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=cp(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(CE(c));for(s.sort(TE),r=0;r<s.length;r++)t=wE(s[r],t);return t}function TE(n,e){return n.x-e.x}function wE(n,e){let t=SE(n,e);if(!t)return e;let i=hp(t,n);return ws(i,i.next),ws(t,t.next)}function SE(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&sr(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),ho(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&bE(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function bE(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function RE(n,e,t,i){let s=n;do s.z===0&&(s.z=Kc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,AE(s)}function AE(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function Kc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function CE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function sr(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function PE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!LE(n,e)&&(ho(n,e)&&ho(e,n)&&IE(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||tl(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function tl(n,e){return n.x===e.x&&n.y===e.y}function up(n,e,t,i){let s=xa(Nt(n,e,t)),r=xa(Nt(n,e,i)),o=xa(Nt(t,i,n)),a=xa(Nt(t,i,e));return!!(s!==r&&o!==a||s===0&&_a(n,t,e)||r===0&&_a(n,i,e)||o===0&&_a(t,n,i)||a===0&&_a(t,e,i))}function _a(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function xa(n){return n>0?1:n<0?-1:0}function LE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&up(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ho(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function IE(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function hp(n,e){let t=new Qc(n.i,n.x,n.y),i=new Qc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Lf(n,e,t,i){let s=new Qc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function UE(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function If(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Uf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function DE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function va(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function HE(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function OE(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Nf(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function dp(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}function BE(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return Ai;case"color":return Ga;case"quaternion":return ii;case"bool":case"boolean":return es;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function FE(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=BE(n.type);if(n.times===void 0){let t=[],i=[];dp(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}function Bf(){return(typeof performance=="undefined"?Date:performance).now()}var ig,qh,sg,Ff,uu,_i,ei,Dt,Lt,Gi,Kn,Mi,Yh,jh,rg,ps,og,ag,Zh,$h,lg,cg,ug,hg,Mc,Ec,dg,fg,pg,mg,gg,_g,xg,vg,yg,Mg,Eg,Tg,ya,wg,Sg,bg,Rg,kf,Ag,Cg,Qn,Pg,Lg,Ig,Ug,Ng,Dg,Jh,Hg,zf,ar,lr,Qr,Tc,Ja,ys,Sn,eo,Ot,Ma,Xr,fn,hu,Xi,Wi,Og,Bg,du,Vf,zi,vi,to,Gf,Wf,_s,Fg,_n,kg,zg,xs,cr,Vg,Xf,Gg,qf,Yf,Bl,Fl,kl,zl,Kh,Qh,ed,td,jf,nd,id,sd,rd,od,ad,ld,cd,ud,hd,dd,fd,pd,md,gd,_d,Vl,xd,vd,Wg,yd,Md,Ed,ur,Ms,Gl,Td,wd,Sd,Xg,Zf,Ka,vo,$f,vs,qg,Yg,yo,jg,Un,bt,Xt,fu,Qa,Ea,Pt,Ta,wa,Ds,bd,Zg,$g,Jg,Jf,Kg,Qg,e_,t_,wc,Kf,Rd,Sc,yi,Sa,qi,rn,Ad,qr,hr,ht,ie,Ye,Wl,Cd,Pd,Ld,ko,__,yt,Hs,Ra,x_,Aa,v_,Qt,Rt,Rc,Ei,Ca,Ac,Ee,E,Yl,Id,xn,hi,Gn,zo,Os,Bs,Fs,Hi,Oi,cs,Dr,Vo,Go,us,y_,Hr,Zl,bn,di,$l,Wo,Bi,Jl,Xo,Kl,dr,Be,ks,Wn,M_,E_,Fi,qo,Tn,Ud,Nd,Ti,Pa,T_,Dd,zs,fi,Yo,Or,w_,S_,Hd,Od,Bd,b_,R_,pt,Xn,pi,Ql,mi,Vs,Gs,Fd,ec,tc,nc,jo,gs,ep,ki,Zo,ue,on,A_,en,We,Vt,$o,Ue,La,Ia,dt,C_,In,sc,Ws,wn,Br,Jt,je,kd,hs,Jo,zd,Xs,qs,Ys,rc,Ko,Qo,ea,ta,Vd,Gd,Wd,na,ia,H,Se,mu,I_,U_,Rn,Ua,Ut,js,Zs,Cc,Na,Pc,oc,N_,D_,xi,ds,ra,io,tn,O_,B_,F_,k_,z_,V_,G_,W_,X_,q_,Y_,j_,Z_,$_,J_,K_,Q_,ex,tx,nx,ix,sx,rx,ox,ax,lx,cx,ux,hx,dx,fx,px,mx,gx,_x,xx,vx,yx,Mx,Ex,Tx,wx,Sx,bx,Rx,Ax,Cx,Px,Lx,Ix,Ux,Nx,Dx,Hx,Ox,Bx,Fx,kx,zx,Vx,Gx,Wx,Xx,qx,Yx,jx,Zx,$x,Jx,Kx,Qx,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,uv,hv,dv,fv,pv,mv,gv,_v,xv,vv,yv,Mv,Ev,Tv,wv,Sv,bv,Rv,Av,Cv,Pv,Lv,Iv,Uv,Nv,Dv,Hv,Ov,Bv,Fv,kv,zv,Vv,Gv,Wv,Xv,qv,Yv,jv,Zv,$v,Jv,Kv,Qv,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,uy,hy,dy,fy,py,my,lt,he,$n,oa,pr,nr,Xd,ms,ac,qd,lc,cc,uc,fs,$s,Yd,Da,Ha,ip,sp,rp,op,ap,Jd,Kd,Qd,ef,tf,Lc,Ic,Uc,hc,or,yM,MM,PM,LM,UM,zM,Dc,Hc,jM,Oc,Bc,KM,QM,Fc,Me,sE,Zr,kc,so,zc,Es,Yi,wi,hn,ti,ro,Js,Fr,Ks,Qs,er,kr,lp,la,zr,ca,ff,dc,pf,Oa,mf,gf,_f,aE,xf,ha,fc,vf,pc,ji,oo,ao,yf,lE,ni,Ts,tr,Mf,da,Ef,cE,Vr,Gr,Si,an,Tf,wf,Sf,mc,fa,Zi,bf,Rf,An,Ba,bi,Af,Vc,pa,ma,$i,Ji,Dn,lo,Gc,ga,gc,_c,xc,Wc,Fa,Xc,ka,qc,za,Yc,Va,jc,Zc,co,$c,mr,jt,et,pn,Jc,gr,_E,Kr,po,NE,Ki,Ss,gt,Cn,qn,Hn,Bt,Qi,eu,tu,nu,On,es,Ga,Ri,iu,ii,ts,Ai,Wa,Vi,su,kE,Ci,gi,ru,mo,go,Xa,_r,qa,vc,Df,Hf,_o,ou,Ya,Of,Wr,yc,au,nn,lu,vn,ns,ja,Za,xu,zE,vu,VE,GE,WE,XE,qE,YE,jE,cu,At,Tb,xo,$a,be=Vn(()=>{ig=0,qh=1,sg=2,Ff=1,uu=2,_i=3,ei=0,Dt=1,Lt=2,Gi=0,Kn=1,Mi=2,Yh=3,jh=4,rg=5,ps=100,og=101,ag=102,Zh=103,$h=104,lg=200,cg=201,ug=202,hg=203,Mc=204,Ec=205,dg=206,fg=207,pg=208,mg=209,gg=210,_g=211,xg=212,vg=213,yg=214,Mg=0,Eg=1,Tg=2,ya=3,wg=4,Sg=5,bg=6,Rg=7,kf=0,Ag=1,Cg=2,Qn=0,Pg=1,Lg=2,Ig=3,Ug=4,Ng=5,Dg=6,Jh="attached",Hg="detached",zf=300,ar=301,lr=302,Qr=303,Tc=304,Ja=306,ys=1e3,Sn=1001,eo=1002,Ot=1003,Ma=1004,Xr=1005,fn=1006,hu=1007,Xi=1008,Wi=1009,Og=1010,Bg=1011,du=1012,Vf=1013,zi=1014,vi=1015,to=1016,Gf=1017,Wf=1018,_s=1020,Fg=1021,_n=1023,kg=1024,zg=1025,xs=1026,cr=1027,Vg=1028,Xf=1029,Gg=1030,qf=1031,Yf=1033,Bl=33776,Fl=33777,kl=33778,zl=33779,Kh=35840,Qh=35841,ed=35842,td=35843,jf=36196,nd=37492,id=37496,sd=37808,rd=37809,od=37810,ad=37811,ld=37812,cd=37813,ud=37814,hd=37815,dd=37816,fd=37817,pd=37818,md=37819,gd=37820,_d=37821,Vl=36492,xd=36494,vd=36495,Wg=36283,yd=36284,Md=36285,Ed=36286,ur=2300,Ms=2301,Gl=2302,Td=2400,wd=2401,Sd=2402,Xg=2500,Zf=0,Ka=1,vo=2,$f=3e3,vs=3001,qg=3200,Yg=3201,yo=0,jg=1,Un="",bt="srgb",Xt="srgb-linear",fu="display-p3",Qa="display-p3-linear",Ea="linear",Pt="srgb",Ta="rec709",wa="p3",Ds=7680,bd=519,Zg=512,$g=513,Jg=514,Jf=515,Kg=516,Qg=517,e_=518,t_=519,wc=35044,Kf=35048,Rd="300 es",Sc=1035,yi=2e3,Sa=2001,qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ad=1234567,qr=Math.PI/180,hr=180/Math.PI;ht={DEG2RAD:qr,RAD2DEG:hr,generateUUID:Nn,clamp:Wt,euclideanModulo:pu,mapLinear:n_,inverseLerp:i_,lerp:Yr,damp:s_,pingpong:r_,smoothstep:o_,smootherstep:a_,randInt:l_,randFloat:c_,randFloatSpread:u_,seededRandom:h_,degToRad:d_,radToDeg:f_,isPowerOfTwo:bc,ceilPowerOfTwo:p_,floorPowerOfTwo:ba,setQuaternionFromProperEuler:m_,normalize:wt,denormalize:Jn},ie=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],v=s[1],x=s[4],y=s[7],T=s[2],w=s[5],R=s[8];return r[0]=o*_+a*v+l*T,r[3]=o*m+a*x+l*w,r[6]=o*p+a*y+l*R,r[1]=c*_+u*v+h*T,r[4]=c*m+u*x+h*w,r[7]=c*p+u*y+h*R,r[2]=d*_+f*v+g*T,r[5]=d*m+f*x+g*w,r[8]=d*p+f*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wl.makeScale(e,t)),this}rotate(e){return this.premultiply(Wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new Ye;Cd={};Pd=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ld=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ko={[Xt]:{transfer:Ea,primaries:Ta,toReference:n=>n,fromReference:n=>n},[bt]:{transfer:Pt,primaries:Ta,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Qa]:{transfer:Ea,primaries:wa,toReference:n=>n.applyMatrix3(Ld),fromReference:n=>n.applyMatrix3(Pd)},[fu]:{transfer:Pt,primaries:wa,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Ld),fromReference:n=>n.applyMatrix3(Pd).convertLinearToSRGB()}},__=new Set([Xt,Qa]),yt={enabled:!0,_workingColorSpace:Xt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!__.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=ko[e].toReference,s=ko[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return ko[n].primaries},getTransfer:function(n){return n===Un?Ea:ko[n].transfer}};Ra=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hs===void 0&&(Hs=no("canvas")),Hs.width=e.width,Hs.height=e.height;let i=Hs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=no("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rr(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rr(t[i]/255)*255):t[i]=rr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},x_=0,Aa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=Nn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ql(s[o].image)):r.push(ql(s[o]))}else r=ql(s);i.url=r}return t||(e.images[this.uuid]=i),i}};v_=0,Qt=class n extends qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Sn,s=Sn,r=fn,o=Xi,a=_n,l=Wi,c=n.DEFAULT_ANISOTROPY,u=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=Nn(),this.name="",this.source=new Aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(jr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===vs?bt:Un),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ys:e.x=e.x-Math.floor(e.x);break;case Sn:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ys:e.y=e.y-Math.floor(e.y);break;case Sn:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return jr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===bt?vs:$f}set encoding(e){jr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===vs?bt:Un}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=zf;Qt.DEFAULT_ANISOTROPY=1;Rt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(f+1)/2,T=(p+1)/2,w=(u+d)/4,R=(h+_)/4,I=(g+m)/4;return x>y&&x>T?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=w/i,r=R/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=I/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=R/r,s=I/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rc=class extends qi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(jr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===vs?bt:Un),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Qt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Aa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends Rc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ca=class extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ac=class extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ee=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==d||c!==f||u!==g){let m=1-a,p=l*d+c*f+u*g+h*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let T=Math.sqrt(x),w=Math.atan2(T,p*v);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}let y=a*v;if(l=l*m+d*y,c=c*m+f*y,u=u*m+g*y,h=h*m+_*y,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yl.copy(this).projectOnVector(e),this.sub(Yl)}reflect(e){return this.sub(Yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new E,Id=new Ee,xn=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zo.copy(i.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Vo.subVectors(this.max,Dr),Os.subVectors(e.a,Dr),Bs.subVectors(e.b,Dr),Fs.subVectors(e.c,Dr),Hi.subVectors(Bs,Os),Oi.subVectors(Fs,Bs),cs.subVectors(Os,Fs);let t=[0,-Hi.z,Hi.y,0,-Oi.z,Oi.y,0,-cs.z,cs.y,Hi.z,0,-Hi.x,Oi.z,0,-Oi.x,cs.z,0,-cs.x,-Hi.y,Hi.x,0,-Oi.y,Oi.x,0,-cs.y,cs.x,0];return!jl(t,Os,Bs,Fs,Vo)||(t=[1,0,0,0,1,0,0,0,1],!jl(t,Os,Bs,Fs,Vo))?!1:(Go.crossVectors(Hi,Oi),t=[Go.x,Go.y,Go.z],jl(t,Os,Bs,Fs,Vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hi=[new E,new E,new E,new E,new E,new E,new E,new E],Gn=new E,zo=new xn,Os=new E,Bs=new E,Fs=new E,Hi=new E,Oi=new E,cs=new E,Dr=new E,Vo=new E,Go=new E,us=new E;y_=new xn,Hr=new E,Zl=new E,bn=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):y_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);let t=Hr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Hr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Zl)),this.expandByPoint(Hr.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new E,$l=new E,Wo=new E,Bi=new E,Jl=new E,Xo=new E,Kl=new E,dr=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){$l.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub($l);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wo),a=Bi.dot(this.direction),l=-Bi.dot(Wo),c=Bi.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy($l).addScaledVector(Wo,d),f}intersectSphere(e,t){di.subVectors(e.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,s,r){Jl.subVectors(t,e),Xo.subVectors(i,e),Kl.crossVectors(Jl,Xo);let o=this.direction.dot(Kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,e);let l=a*this.direction.dot(Xo.crossVectors(Bi,Xo));if(l<0)return null;let c=a*this.direction.dot(Jl.cross(Bi));if(c<0||l+c>o)return null;let u=-a*Bi.dot(Kl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,g,_,m)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(M_,e,E_)}lookAt(e,t,i){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Fi.crossVectors(i,Tn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Fi.crossVectors(i,Tn)),Fi.normalize(),qo.crossVectors(Tn,Fi),s[0]=Fi.x,s[4]=qo.x,s[8]=Tn.x,s[1]=Fi.y,s[5]=qo.y,s[9]=Tn.y,s[2]=Fi.z,s[6]=qo.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],x=i[7],y=i[11],T=i[15],w=s[0],R=s[4],I=s[8],M=s[12],S=s[1],L=s[5],B=s[9],X=s[13],P=s[2],O=s[6],G=s[10],D=s[14],F=s[3],k=s[7],W=s[11],Q=s[15];return r[0]=o*w+a*S+l*P+c*F,r[4]=o*R+a*L+l*O+c*k,r[8]=o*I+a*B+l*G+c*W,r[12]=o*M+a*X+l*D+c*Q,r[1]=u*w+h*S+d*P+f*F,r[5]=u*R+h*L+d*O+f*k,r[9]=u*I+h*B+d*G+f*W,r[13]=u*M+h*X+d*D+f*Q,r[2]=g*w+_*S+m*P+p*F,r[6]=g*R+_*L+m*O+p*k,r[10]=g*I+_*B+m*G+p*W,r[14]=g*M+_*X+m*D+p*Q,r[3]=v*w+x*S+y*P+T*F,r[7]=v*R+x*L+y*O+T*k,r[11]=v*I+x*B+y*G+T*W,r[15]=v*M+x*X+y*D+T*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+i*o*f+r*a*u-i*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-i*o*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=h*m*c-_*d*c+_*l*f-a*m*f-h*l*p+a*d*p,x=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,y=u*_*c-g*h*c+g*a*f-o*_*f-u*a*p+o*h*p,T=g*h*l-u*_*l-g*a*d+o*_*d+u*a*m-o*h*m,w=t*v+i*x+s*y+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=v*R,e[1]=(_*d*r-h*m*r-_*s*f+i*m*f+h*s*p-i*d*p)*R,e[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*R,e[3]=(h*l*r-a*d*r-h*s*c+i*d*c+a*s*f-i*l*f)*R,e[4]=x*R,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*R,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*R,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*R,e[8]=y*R,e[9]=(g*h*r-u*_*r-g*i*f+t*_*f+u*i*p-t*h*p)*R,e[10]=(o*_*r-g*a*r+g*i*c-t*_*c-o*i*p+t*a*p)*R,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*f-t*a*f)*R,e[12]=T*R,e[13]=(u*_*s-g*h*s+g*i*d-t*_*d-u*i*m+t*h*m)*R,e[14]=(g*a*s-o*_*s-g*i*l+t*_*l+o*i*m-t*a*m)*R,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,_=o*u,m=o*h,p=a*h,v=l*c,x=l*u,y=l*h,T=i.x,w=i.y,R=i.z;return s[0]=(1-(_+p))*T,s[1]=(f+y)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(d+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+x)*R,s[9]=(m-v)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),a=ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);let c=1/r,u=1/o,h=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=h,Wn.elements[9]*=h,Wn.elements[10]*=h,t.setFromRotationMatrix(Wn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=yi){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(a===yi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Sa)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=yi){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(o-r),d=(t+e)*c,f=(i+s)*u,g,_;if(a===yi)g=(o+r)*h,_=-2*h;else if(a===Sa)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ks=new E,Wn=new Be,M_=new E(0,0,0),E_=new E(1,1,1),Fi=new E,qo=new E,Tn=new E,Ud=new Be,Nd=new Ee,Ti=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ud,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";Pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T_=0,Dd=new E,zs=new Ee,fi=new Be,Yo=new E,Or=new E,w_=new E,S_=new Ee,Hd=new E(1,0,0),Od=new E(0,1,0),Bd=new E(0,0,1),b_={type:"added"},R_={type:"removed"},pt=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new E,t=new Ti,i=new Ee,s=new E(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ye}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Hd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return Dd.copy(e).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yo.copy(e):Yo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Or,Yo,this.up):fi.lookAt(Yo,Or,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(fi),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(b_)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R_)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,w_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,S_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};pt.DEFAULT_UP=new E(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Xn=new E,pi=new E,Ql=new E,mi=new E,Vs=new E,Gs=new E,Fd=new E,ec=new E,tc=new E,nc=new E,jo=!1,gs=class n{constructor(e=new E,t=new E,i=new E){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Xn.subVectors(s,t),pi.subVectors(i,t),Ql.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(pi),l=Xn.dot(Ql),c=pi.dot(pi),u=pi.dot(Ql),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getUV(e,t,i,s,r,o,a,l){return jo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),jo=!0),this.getInterpolation(e,t,i,s,r,o,a,l)}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static isFrontFacing(e,t,i,s){return Xn.subVectors(i,t),pi.subVectors(e,t),Xn.cross(pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Xn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return jo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),jo=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,i),Gs.subVectors(r,i),ec.subVectors(e,i);let l=Vs.dot(ec),c=Gs.dot(ec);if(l<=0&&c<=0)return t.copy(i);tc.subVectors(e,s);let u=Vs.dot(tc),h=Gs.dot(tc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Vs,o);nc.subVectors(e,r);let f=Vs.dot(nc),g=Gs.dot(nc);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Gs,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Fd.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Fd,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(i).addScaledVector(Vs,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Zo={h:0,s:0,l:0};ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=pu(e,1),t=Wt(t,0,1),i=Wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ic(o,r,e+1/3),this.g=ic(o,r,e),this.b=ic(o,r,e-1/3)}return yt.toWorkingColorSpace(this,s),this}setStyle(e,t=bt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let i=ep[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=Xl(e.r),this.g=Xl(e.g),this.b=Xl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return yt.fromWorkingColorSpace(on.copy(this),e),Math.round(Wt(on.r*255,0,255))*65536+Math.round(Wt(on.g*255,0,255))*256+Math.round(Wt(on.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.fromWorkingColorSpace(on.copy(this),t);let i=on.r,s=on.g,r=on.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=bt){yt.fromWorkingColorSpace(on.copy(this),e);let t=on.r,i=on.g,s=on.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Zo);let i=Yr(ki.h,Zo.h,t),s=Yr(ki.s,Zo.s,t),r=Yr(ki.l,Zo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new ue;ue.NAMES=ep;A_=0,en=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=Kn,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Ec,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Kn&&(i.blending=this.blending),this.side!==ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ec&&(i.blendDst=this.blendDst),this.blendEquation!==ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ya&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},We=class extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vt=new E,$o=new ie,Ue=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$o.fromBufferAttribute(this,t),$o.applyMatrix3(e),this.setXY(t,$o.x,$o.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wc&&(e.usage=this.usage),e}},La=class extends Ue{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ia=class extends Ue{constructor(e,t,i){super(new Uint32Array(e),t,i)}},dt=class extends Ue{constructor(e,t,i){super(new Float32Array(e),t,i)}},C_=0,In=new Be,sc=new pt,Ws=new E,wn=new xn,Br=new xn,Jt=new E,je=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?Ia:La)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new dt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new E,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(wn.min,Br.min),wn.expandByPoint(Jt),Jt.addVectors(wn.max,Br.max),wn.expandByPoint(Jt)):(wn.expandByPoint(Br.min),wn.expandByPoint(Br.max))}wn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Jt.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(e,c),Jt.add(Ws)),s=Math.max(s,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let S=0;S<a;S++)c[S]=new E,u[S]=new E;let h=new E,d=new E,f=new E,g=new ie,_=new ie,m=new ie,p=new E,v=new E;function x(S,L,B){h.fromArray(s,S*3),d.fromArray(s,L*3),f.fromArray(s,B*3),g.fromArray(o,S*2),_.fromArray(o,L*2),m.fromArray(o,B*2),d.sub(h),f.sub(h),_.sub(g),m.sub(g);let X=1/(_.x*m.y-m.x*_.y);isFinite(X)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar(X),v.copy(f).multiplyScalar(_.x).addScaledVector(d,-m.x).multiplyScalar(X),c[S].add(p),c[L].add(p),c[B].add(p),u[S].add(v),u[L].add(v),u[B].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:i.length}]);for(let S=0,L=y.length;S<L;++S){let B=y[S],X=B.start,P=B.count;for(let O=X,G=X+P;O<G;O+=3)x(i[O+0],i[O+1],i[O+2])}let T=new E,w=new E,R=new E,I=new E;function M(S){R.fromArray(r,S*3),I.copy(R);let L=c[S];T.copy(L),T.sub(R.multiplyScalar(R.dot(L))).normalize(),w.crossVectors(I,L);let X=w.dot(u[S])<0?-1:1;l[S*4]=T.x,l[S*4+1]=T.y,l[S*4+2]=T.z,l[S*4+3]=X}for(let S=0,L=y.length;S<L;++S){let B=y[S],X=B.start,P=B.count;for(let O=X,G=X+P;O<G;O+=3)M(i[O+0]),M(i[O+1]),M(i[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ue(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new E,r=new E,o=new E,a=new E,l=new E,c=new E,u=new E,h=new E;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Ue(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kd=new Be,hs=new dr,Jo=new bn,zd=new E,Xs=new E,qs=new E,Ys=new E,rc=new E,Ko=new E,Qo=new ie,ea=new ie,ta=new ie,Vd=new E,Gd=new E,Wd=new E,na=new E,ia=new E,H=class extends pt{constructor(e=new je,t=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(rc.fromBufferAttribute(h,e),o?Ko.addScaledVector(rc,u):Ko.addScaledVector(rc.sub(t),u))}t.add(Ko)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(Jo.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Jo,zd)===null||hs.origin.distanceToSquared(zd)>(e.far-e.near)**2))&&(kd.copy(r).invert(),hs.copy(e.ray).applyMatrix4(kd),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,T=x;y<T;y+=3){let w=a.getX(y),R=a.getX(y+1),I=a.getX(y+2);s=sa(this,p,e,i,c,u,h,w,R,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);s=sa(this,o,e,i,c,u,h,v,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,T=x;y<T;y+=3){let w=y,R=y+1,I=y+2;s=sa(this,p,e,i,c,u,h,w,R,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=m,x=m+1,y=m+2;s=sa(this,o,e,i,c,u,h,v,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Se=class n extends je{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function g(_,m,p,v,x,y,T,w,R,I,M){let S=y/R,L=T/I,B=y/2,X=T/2,P=w/2,O=R+1,G=I+1,D=0,F=0,k=new E;for(let W=0;W<G;W++){let Q=W*L-X;for(let re=0;re<O;re++){let Y=re*S-B;k[_]=Y*v,k[m]=Q*x,k[p]=P,c.push(k.x,k.y,k.z),k[_]=0,k[m]=0,k[p]=w>0?1:-1,u.push(k.x,k.y,k.z),h.push(re/R),h.push(1-W/I),D+=1}}for(let W=0;W<I;W++)for(let Q=0;Q<R;Q++){let re=d+Q+O*W,Y=d+Q+O*(W+1),$=d+(Q+1)+O*(W+1),pe=d+(Q+1)+O*W;l.push(re,Y,pe),l.push(Y,$,pe),F+=6}a.addGroup(f,F,M),f+=F,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};mu={clone:fr,merge:dn},I_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I_,this.fragmentShader=U_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=L_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ua=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ut=class extends Ua{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,Zs=1,Cc=class extends pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(js,Zs,e,t);s.layers=this.layers,this.add(s);let r=new Ut(js,Zs,e,t);r.layers=this.layers,this.add(r);let o=new Ut(js,Zs,e,t);o.layers=this.layers,this.add(o);let a=new Ut(js,Zs,e,t);a.layers=this.layers,this.add(a);let l=new Ut(js,Zs,e,t);l.layers=this.layers,this.add(l);let c=new Ut(js,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Na=class extends Qt{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ar,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pc=class extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(jr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===vs?bt:Un),this.texture=new Na(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Se(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:Gi});r.uniforms.tEquirect.value=t;let o=new H(s,r),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=fn),new Cc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},oc=new E,N_=new E,D_=new Ye,xi=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=oc.subVectors(i,t).cross(N_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(oc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||D_.getNormalMatrix(e),s=this.coplanarPoint(oc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new bn,ra=new E,io=class{constructor(e=new xi,t=new xi,i=new xi,s=new xi,r=new xi,o=new xi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],v=s[13],x=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,m-f,y-p).normalize(),i[1].setComponents(l+r,d+c,m+f,y+p).normalize(),i[2].setComponents(l+o,d+u,m+g,y+v).normalize(),i[3].setComponents(l-o,d-u,m-g,y-v).normalize(),i[4].setComponents(l-a,d-h,m-_,y-x).normalize(),t===yi)i[5].setComponents(l+a,d+h,m+_,y+x).normalize();else if(t===Sa)i[5].setComponents(a,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ra.x=s.normal.x>0?e.max.x:e.min.x,ra.y=s.normal.y>0?e.max.y:e.min.y,ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};tn=class n extends je{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let v=p*d-o;for(let x=0;x<c;x++){let y=x*h-r;g.push(y,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let x=v+c*p,y=v+c*(p+1),T=v+1+c*(p+1),w=v+1+c*p;f.push(x,y,w),f.push(y,T,w)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},O_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B_=`#ifdef USE_ALPHAHASH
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
#endif`,F_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,V_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G_=`#ifdef USE_AOMAP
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
#endif`,W_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X_=`#ifdef USE_BATCHING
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
#endif`,q_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$_=`#ifdef USE_IRIDESCENCE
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
#endif`,J_=`#ifdef USE_BUMPMAP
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
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ox=`#define PI 3.141592653589793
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
} // validated`,ax=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lx=`vec3 transformedNormal = objectNormal;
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
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",px=`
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
}`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wx=`#ifdef USE_GRADIENTMAP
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
}`,Sx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cx=`uniform bool receiveShadow;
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
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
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
#endif`,Hx=`struct PhysicalMaterial {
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
}`,Ox=`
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Gx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yx=`#if defined( USE_POINTS_UV )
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
#endif`,jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$x=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jx=`#ifdef USE_MORPHNORMALS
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
#endif`,Kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Qx=`#ifdef USE_MORPHTARGETS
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
#endif`,ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rv=`#ifdef USE_NORMALMAP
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
#endif`,ov=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,av=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_v=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`float getShadowMask() {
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
}`,Ev=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tv=`#ifdef USE_SKINNING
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
#endif`,wv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sv=`#ifdef USE_SKINNING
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
#endif`,bv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pv=`#ifdef USE_TRANSMISSION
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
#endif`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ov=`uniform sampler2D t2D;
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`#include <common>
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
}`,Gv=`#if DEPTH_PACKING == 3200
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
}`,Wv=`#define DISTANCE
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
}`,Xv=`#define DISTANCE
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
}`,qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`uniform float scale;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,Jv=`uniform vec3 diffuse;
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
}`,Kv=`#define LAMBERT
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
}`,ey=`#define MATCAP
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
}`,ty=`#define MATCAP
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
}`,ny=`#define NORMAL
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
}`,iy=`#define NORMAL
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
}`,sy=`#define PHONG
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
}`,ry=`#define PHONG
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
}`,oy=`#define STANDARD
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
}`,ay=`#define STANDARD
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
}`,ly=`#define TOON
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
}`,cy=`#define TOON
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
}`,uy=`uniform float size;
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
}`,hy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,fy=`uniform vec3 color;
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
}`,py=`uniform float rotation;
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
}`,my=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:O_,alphahash_pars_fragment:B_,alphamap_fragment:F_,alphamap_pars_fragment:k_,alphatest_fragment:z_,alphatest_pars_fragment:V_,aomap_fragment:G_,aomap_pars_fragment:W_,batching_pars_vertex:X_,batching_vertex:q_,begin_vertex:Y_,beginnormal_vertex:j_,bsdfs:Z_,iridescence_fragment:$_,bumpmap_pars_fragment:J_,clipping_planes_fragment:K_,clipping_planes_pars_fragment:Q_,clipping_planes_pars_vertex:ex,clipping_planes_vertex:tx,color_fragment:nx,color_pars_fragment:ix,color_pars_vertex:sx,color_vertex:rx,common:ox,cube_uv_reflection_fragment:ax,defaultnormal_vertex:lx,displacementmap_pars_vertex:cx,displacementmap_vertex:ux,emissivemap_fragment:hx,emissivemap_pars_fragment:dx,colorspace_fragment:fx,colorspace_pars_fragment:px,envmap_fragment:mx,envmap_common_pars_fragment:gx,envmap_pars_fragment:_x,envmap_pars_vertex:xx,envmap_physical_pars_fragment:Px,envmap_vertex:vx,fog_vertex:yx,fog_pars_vertex:Mx,fog_fragment:Ex,fog_pars_fragment:Tx,gradientmap_pars_fragment:wx,lightmap_fragment:Sx,lightmap_pars_fragment:bx,lights_lambert_fragment:Rx,lights_lambert_pars_fragment:Ax,lights_pars_begin:Cx,lights_toon_fragment:Lx,lights_toon_pars_fragment:Ix,lights_phong_fragment:Ux,lights_phong_pars_fragment:Nx,lights_physical_fragment:Dx,lights_physical_pars_fragment:Hx,lights_fragment_begin:Ox,lights_fragment_maps:Bx,lights_fragment_end:Fx,logdepthbuf_fragment:kx,logdepthbuf_pars_fragment:zx,logdepthbuf_pars_vertex:Vx,logdepthbuf_vertex:Gx,map_fragment:Wx,map_pars_fragment:Xx,map_particle_fragment:qx,map_particle_pars_fragment:Yx,metalnessmap_fragment:jx,metalnessmap_pars_fragment:Zx,morphcolor_vertex:$x,morphnormal_vertex:Jx,morphtarget_pars_vertex:Kx,morphtarget_vertex:Qx,normal_fragment_begin:ev,normal_fragment_maps:tv,normal_pars_fragment:nv,normal_pars_vertex:iv,normal_vertex:sv,normalmap_pars_fragment:rv,clearcoat_normal_fragment_begin:ov,clearcoat_normal_fragment_maps:av,clearcoat_pars_fragment:lv,iridescence_pars_fragment:cv,opaque_fragment:uv,packing:hv,premultiplied_alpha_fragment:dv,project_vertex:fv,dithering_fragment:pv,dithering_pars_fragment:mv,roughnessmap_fragment:gv,roughnessmap_pars_fragment:_v,shadowmap_pars_fragment:xv,shadowmap_pars_vertex:vv,shadowmap_vertex:yv,shadowmask_pars_fragment:Mv,skinbase_vertex:Ev,skinning_pars_vertex:Tv,skinning_vertex:wv,skinnormal_vertex:Sv,specularmap_fragment:bv,specularmap_pars_fragment:Rv,tonemapping_fragment:Av,tonemapping_pars_fragment:Cv,transmission_fragment:Pv,transmission_pars_fragment:Lv,uv_pars_fragment:Iv,uv_pars_vertex:Uv,uv_vertex:Nv,worldpos_vertex:Dv,background_vert:Hv,background_frag:Ov,backgroundCube_vert:Bv,backgroundCube_frag:Fv,cube_vert:kv,cube_frag:zv,depth_vert:Vv,depth_frag:Gv,distanceRGBA_vert:Wv,distanceRGBA_frag:Xv,equirect_vert:qv,equirect_frag:Yv,linedashed_vert:jv,linedashed_frag:Zv,meshbasic_vert:$v,meshbasic_frag:Jv,meshlambert_vert:Kv,meshlambert_frag:Qv,meshmatcap_vert:ey,meshmatcap_frag:ty,meshnormal_vert:ny,meshnormal_frag:iy,meshphong_vert:sy,meshphong_frag:ry,meshphysical_vert:oy,meshphysical_frag:ay,meshtoon_vert:ly,meshtoon_frag:cy,points_vert:uy,points_frag:hy,shadow_vert:dy,shadow_frag:fy,sprite_vert:py,sprite_frag:my},he={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},$n={basic:{uniforms:dn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:dn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ue(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:dn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:dn([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:dn([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new ue(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:dn([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:dn([he.points,he.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:dn([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:dn([he.common,he.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:dn([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:dn([he.sprite,he.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:dn([he.common,he.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:dn([he.lights,he.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};$n.physical={uniforms:dn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};oa={r:0,b:0,g:0};pr=class extends Ua{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nr=4,Xd=[.125,.215,.35,.446,.526,.582],ms=20,ac=new pr,qd=new ue,lc=null,cc=0,uc=0,fs=(1+Math.sqrt(5))/2,$s=1/fs,Yd=[new E(1,1,1),new E(-1,1,1),new E(1,1,-1),new E(-1,1,-1),new E(0,fs,$s),new E(0,fs,-$s),new E($s,0,fs),new E(-$s,0,fs),new E(fs,$s,0),new E(-fs,$s,0)],Da=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lc,cc,uc),e.scissorTest=!1,aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:to,format:_n,colorSpace:Xt,depthBuffer:!1},s=jd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ey(r)),this._blurMaterial=Ty(r,e,t)}return s}_compileMaterial(e){let t=new H(this._lodPlanes[0],e);this._renderer.compile(t,ac)}_sceneToCubeUV(e,t,i,s){let a=new Ut(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(qd),u.toneMapping=Qn,u.autoClear=!1;let f=new We({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),g=new H(new Se,f),_=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(qd),_=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;aa(s,v*x,p>2?x:0,x,x),u.setRenderTarget(s),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ar||e.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new H(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;aa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ac)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Yd[(s-1)%Yd.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new H(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ms-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):ms;m>ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ms}`);let p=[],v=0;for(let R=0;R<ms;++R){let I=R/_,M=Math.exp(-I*I/2);p.push(M),R===0?v+=M:R<m&&(v+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;let y=this._sizeLods[s],T=3*y*(s>x-nr?s-x+nr:0),w=4*(this._cubeSize-y);aa(t,T,w,3*y,2*y),l.setRenderTarget(t),l.render(h,ac)}};Ha=class extends Qt{constructor(e,t,i,s,r,o,a,l,c,u){if(u=u!==void 0?u:xs,u!==xs&&u!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===xs&&(i=zi),i===void 0&&u===cr&&(i=_s),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ot,this.minFilter=l!==void 0?l:Ot,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ip=new Qt,sp=new Ha(1,1);sp.compareFunction=Jf;rp=new Ca,op=new Ac,ap=new Na,Jd=[],Kd=[],Qd=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);Lc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ky(t.type)}},Ic=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xM(t.type)}},Uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},hc=/(\w+)(\])?(\[|\.)?/g;or=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);vM(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};yM=37297,MM=0;PM=/^[ \t]*#include +<([\w\d./]+)>/gm;LM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);UM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;zM=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hc(e),t.set(e,i)),i}},Hc=class{constructor(e){this.id=zM++,this.code=e,this.usedTimes=0}};jM=0;Oc=class extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bc=class extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},KM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QM=`uniform sampler2D shadow_pass;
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
}`;Fc=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Me=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sE={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sE)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Me;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},kc=class extends qi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,_=t.getContextAttributes(),m=null,p=null,v=[],x=[],y=new ie,T=null,w=new Ut;w.layers.enable(1),w.viewport=new Rt;let R=new Ut;R.layers.enable(2),R.viewport=new Rt;let I=[w,R],M=new Fc;M.layers.enable(1),M.layers.enable(2);let S=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=v[Y];return $===void 0&&($=new Zr,v[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=v[Y];return $===void 0&&($=new Zr,v[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=v[Y];return $===void 0&&($=new Zr,v[Y]=$),$.getHandSpace()};function B(Y){let $=x.indexOf(Y.inputSource);if($===-1)return;let pe=v[$];pe!==void 0&&(pe.update(Y.inputSource,Y.frame,c||o),pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",P);for(let Y=0;Y<v.length;Y++){let $=x[Y];$!==null&&(x[Y]=null,v[Y].disconnect($))}S=null,L=null,e.setRenderTarget(m),f=null,d=null,h=null,s=null,p=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",X),s.addEventListener("inputsourceschange",P),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Ei(f.framebufferWidth,f.framebufferHeight,{format:_n,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let $=null,pe=null,Pe=null;_.depth&&(Pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=_.stencil?cr:xs,pe=_.stencil?_s:zi);let Te={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new Ei(d.textureWidth,d.textureHeight,{format:_n,type:Wi,depthTexture:new Ha(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let ke=e.properties.get(p);ke.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(Y){for(let $=0;$<Y.removed.length;$++){let pe=Y.removed[$],Pe=x.indexOf(pe);Pe>=0&&(x[Pe]=null,v[Pe].disconnect(pe))}for(let $=0;$<Y.added.length;$++){let pe=Y.added[$],Pe=x.indexOf(pe);if(Pe===-1){for(let ke=0;ke<v.length;ke++)if(ke>=x.length){x.push(pe),Pe=ke;break}else if(x[ke]===null){x[ke]=pe,Pe=ke;break}if(Pe===-1)break}let Te=v[Pe];Te&&Te.connect(pe)}}let O=new E,G=new E;function D(Y,$,pe){O.setFromMatrixPosition($.matrixWorld),G.setFromMatrixPosition(pe.matrixWorld);let Pe=O.distanceTo(G),Te=$.projectionMatrix.elements,ke=pe.projectionMatrix.elements,ye=Te[14]/(Te[10]-1),le=Te[14]/(Te[10]+1),Oe=(Te[9]+1)/Te[5],U=(Te[9]-1)/Te[5],ce=(Te[8]-1)/Te[0],J=(ke[8]+1)/ke[0],te=ye*ce,K=ye*J,Le=Pe/(-ce+J),xe=Le*-ce;$.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(xe),Y.translateZ(Le),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();let A=ye+Le,b=le+Le,V=te-xe,ae=K+(Pe-xe),oe=Oe*le/b*A,se=U*le/b*A;Y.projectionMatrix.makePerspective(V,ae,oe,se,A,b),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function F(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;M.near=R.near=w.near=Y.near,M.far=R.far=w.far=Y.far,(S!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,L=M.far);let $=Y.parent,pe=M.cameras;F(M,$);for(let Pe=0;Pe<pe.length;Pe++)F(pe[Pe],$);pe.length===2?D(M,w,R):M.projectionMatrix.copy(w.projectionMatrix),k(Y,M,$)};function k(Y,$,pe){pe===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=hr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)};let W=null;function Q(Y,$){if(u=$.getViewerPose(c||o),g=$,u!==null){let pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let Pe=!1;pe.length!==M.cameras.length&&(M.cameras.length=0,Pe=!0);for(let Te=0;Te<pe.length;Te++){let ke=pe[Te],ye=null;if(f!==null)ye=f.getViewport(ke);else{let Oe=h.getViewSubImage(d,ke);ye=Oe.viewport,Te===0&&(e.setRenderTargetTextures(p,Oe.colorTexture,d.ignoreDepthValues?void 0:Oe.depthStencilTexture),e.setRenderTarget(p))}let le=I[Te];le===void 0&&(le=new Ut,le.layers.enable(Te),le.viewport=new Rt,I[Te]=le),le.matrix.fromArray(ke.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(ke.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(ye.x,ye.y,ye.width,ye.height),Te===0&&(M.matrix.copy(le.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Pe===!0&&M.cameras.push(le)}}for(let pe=0;pe<v.length;pe++){let Pe=x[pe],Te=v[pe];Pe!==null&&Te!==void 0&&Te.update(Pe,$,c||o)}W&&W(Y,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let re=new np;re.setAnimationLoop(Q),this.setAnimationLoop=function(Y){W=Y},this.dispose=function(){}}};so=class{constructor(e={}){let{canvas:t=g_(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this._useLegacyLights=!1,this.toneMapping=Qn,this.toneMappingExposure=1;let x=this,y=!1,T=0,w=0,R=null,I=-1,M=null,S=new Rt,L=new Rt,B=null,X=new ue(0),P=0,O=t.width,G=t.height,D=1,F=null,k=null,W=new Rt(0,0,O,G),Q=new Rt(0,0,O,G),re=!1,Y=new io,$=!1,pe=!1,Pe=null,Te=new Be,ke=new ie,ye=new E,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Oe(){return R===null?D:1}let U=i;function ce(C,z){for(let j=0;j<C.length;j++){let Z=C[j],q=t.getContext(Z,z);if(q!==null)return q}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",N,!1),t.addEventListener("webglcontextcreationerror",ve,!1),U===null){let z=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&z.shift(),U=ce(z,C),U===null)throw ce(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let J,te,K,Le,xe,A,b,V,ae,oe,se,Ie,_e,Re,Xe,Qe,ne,mt,ot,Je,Fe,Ae,tt,vt;function Ct(){J=new Sy(U),te=new vy(U,J,e),J.init(te),Ae=new iE(U,J,te),K=new tE(U,J,te),Le=new Ay(U),xe=new GM,A=new nE(U,J,K,xe,te,Ae,Le),b=new My(x),V=new wy(x),ae=new H_(U,te),tt=new _y(U,J,ae,te),oe=new by(U,ae,Le,tt),se=new Iy(U,oe,ae,Le),ot=new Ly(U,te,A),Qe=new yy(xe),Ie=new VM(x,b,V,J,te,tt,Qe),_e=new rE(x,xe),Re=new XM,Xe=new JM(J,te),mt=new gy(x,b,V,K,se,d,l),ne=new eE(x,se,te),vt=new oE(U,Le,te,K),Je=new xy(U,J,Le,te),Fe=new Ry(U,J,Le,te),Le.programs=Ie.programs,x.capabilities=te,x.extensions=J,x.properties=xe,x.renderLists=Re,x.shadowMap=ne,x.state=K,x.info=Le}Ct();let at=new kc(x,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=J.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=J.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(C){C!==void 0&&(D=C,this.setSize(O,G,!1))},this.getSize=function(C){return C.set(O,G)},this.setSize=function(C,z,j=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,G=z,t.width=Math.floor(C*D),t.height=Math.floor(z*D),j===!0&&(t.style.width=C+"px",t.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(O*D,G*D).floor()},this.setDrawingBufferSize=function(C,z,j){O=C,G=z,D=j,t.width=Math.floor(C*j),t.height=Math.floor(z*j),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(S)},this.getViewport=function(C){return C.copy(W)},this.setViewport=function(C,z,j,Z){C.isVector4?W.set(C.x,C.y,C.z,C.w):W.set(C,z,j,Z),K.viewport(S.copy(W).multiplyScalar(D).floor())},this.getScissor=function(C){return C.copy(Q)},this.setScissor=function(C,z,j,Z){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,z,j,Z),K.scissor(L.copy(Q).multiplyScalar(D).floor())},this.getScissorTest=function(){return re},this.setScissorTest=function(C){K.setScissorTest(re=C)},this.setOpaqueSort=function(C){F=C},this.setTransparentSort=function(C){k=C},this.getClearColor=function(C){return C.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(C=!0,z=!0,j=!0){let Z=0;if(C){let q=!1;if(R!==null){let we=R.texture.format;q=we===Yf||we===qf||we===Xf}if(q){let we=R.texture.type,De=we===Wi||we===zi||we===du||we===_s||we===Gf||we===Wf,qe=mt.getClearColor(),Ke=mt.getClearAlpha(),ct=qe.r,nt=qe.g,rt=qe.b;De?(f[0]=ct,f[1]=nt,f[2]=rt,f[3]=Ke,U.clearBufferuiv(U.COLOR,0,f)):(g[0]=ct,g[1]=nt,g[2]=rt,g[3]=Ke,U.clearBufferiv(U.COLOR,0,g))}else Z|=U.COLOR_BUFFER_BIT}z&&(Z|=U.DEPTH_BUFFER_BIT),j&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",N,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Re.dispose(),Xe.dispose(),xe.dispose(),b.dispose(),V.dispose(),se.dispose(),tt.dispose(),vt.dispose(),Ie.dispose(),at.dispose(),at.removeEventListener("sessionstart",Kt),at.removeEventListener("sessionend",Tt),Pe&&(Pe.dispose(),Pe=null),Zt.stop()};function de(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let C=Le.autoReset,z=ne.enabled,j=ne.autoUpdate,Z=ne.needsUpdate,q=ne.type;Ct(),Le.autoReset=C,ne.enabled=z,ne.autoUpdate=j,ne.needsUpdate=Z,ne.type=q}function ve(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function me(C){let z=C.target;z.removeEventListener("dispose",me),Ge(z)}function Ge(C){ze(C),xe.remove(C)}function ze(C){let z=xe.get(C).programs;z!==void 0&&(z.forEach(function(j){Ie.releaseProgram(j)}),C.isShaderMaterial&&Ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,j,Z,q,we){z===null&&(z=le);let De=q.isMesh&&q.matrixWorld.determinant()<0,qe=Il(C,z,j,Z,q);K.setMaterial(Z,De);let Ke=j.index,ct=1;if(Z.wireframe===!0){if(Ke=oe.getWireframeAttribute(j),Ke===void 0)return;ct=2}let nt=j.drawRange,rt=j.attributes.position,kt=nt.start*ct,En=(nt.start+nt.count)*ct;we!==null&&(kt=Math.max(kt,we.start*ct),En=Math.min(En,(we.start+we.count)*ct)),Ke!==null?(kt=Math.max(kt,0),En=Math.min(En,Ke.count)):rt!=null&&(kt=Math.max(kt,0),En=Math.min(En,rt.count));let $t=En-kt;if($t<0||$t===1/0)return;tt.setup(q,Z,qe,j,Ke);let ui,It=Je;if(Ke!==null&&(ui=ae.get(Ke),It=Fe,It.setIndex(ui)),q.isMesh)Z.wireframe===!0?(K.setLineWidth(Z.wireframeLinewidth*Oe()),It.setMode(U.LINES)):It.setMode(U.TRIANGLES);else if(q.isLine){let ut=Z.linewidth;ut===void 0&&(ut=1),K.setLineWidth(ut*Oe()),q.isLineSegments?It.setMode(U.LINES):q.isLineLoop?It.setMode(U.LINE_LOOP):It.setMode(U.LINE_STRIP)}else q.isPoints?It.setMode(U.POINTS):q.isSprite&&It.setMode(U.TRIANGLES);if(q.isBatchedMesh)It.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)It.renderInstances(kt,$t,q.count);else if(j.isInstancedBufferGeometry){let ut=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Nl=Math.min(j.instanceCount,ut);It.renderInstances(kt,$t,Nl)}else It.render(kt,$t)};function Et(C,z,j){C.transparent===!0&&C.side===Lt&&C.forceSinglePass===!1?(C.side=Dt,C.needsUpdate=!0,Di(C,z,j),C.side=ei,C.needsUpdate=!0,Di(C,z,j),C.side=Lt):Di(C,z,j)}this.compile=function(C,z,j=null){j===null&&(j=C),m=Xe.get(j),m.init(),v.push(m),j.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),C!==j&&C.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights(x._useLegacyLights);let Z=new Set;return C.traverse(function(q){let we=q.material;if(we)if(Array.isArray(we))for(let De=0;De<we.length;De++){let qe=we[De];Et(qe,j,q),Z.add(qe)}else Et(we,j,q),Z.add(we)}),v.pop(),m=null,Z},this.compileAsync=function(C,z,j=null){let Z=this.compile(C,z,j);return new Promise(q=>{function we(){if(Z.forEach(function(De){xe.get(De).currentProgram.isReady()&&Z.delete(De)}),Z.size===0){q(C);return}setTimeout(we,10)}J.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Mt=null;function zt(C){Mt&&Mt(C)}function Kt(){Zt.stop()}function Tt(){Zt.start()}let Zt=new np;Zt.setAnimationLoop(zt),typeof self!="undefined"&&Zt.setContext(self),this.setAnimationLoop=function(C){Mt=C,at.setAnimationLoop(C),C===null?Zt.stop():Zt.start()},at.addEventListener("sessionstart",Kt),at.addEventListener("sessionend",Tt),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(z),z=at.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,z,R),m=Xe.get(C,v.length),m.init(),v.push(m),Te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Y.setFromProjectionMatrix(Te),pe=this.localClippingEnabled,$=Qe.init(this.clippingPlanes,pe),_=Re.get(C,p.length),_.init(),p.push(_),Pn(C,z,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(F,k),this.info.render.frame++,$===!0&&Qe.beginShadows();let j=m.state.shadowsArray;if(ne.render(j,C,z),$===!0&&Qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),mt.render(_,C),m.setupLights(x._useLegacyLights),z.isArrayCamera){let Z=z.cameras;for(let q=0,we=Z.length;q<we;q++){let De=Z[q];Oo(_,C,De,De.viewport)}}else Oo(_,C,z);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(x,C,z),tt.resetDefaultState(),I=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function Pn(C,z,j,Z){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){Z&&ye.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Te);let De=se.update(C),qe=C.material;qe.visible&&_.push(C,De,qe,j,ye.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){let De=se.update(C),qe=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ye.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ye.copy(De.boundingSphere.center)),ye.applyMatrix4(C.matrixWorld).applyMatrix4(Te)),Array.isArray(qe)){let Ke=De.groups;for(let ct=0,nt=Ke.length;ct<nt;ct++){let rt=Ke[ct],kt=qe[rt.materialIndex];kt&&kt.visible&&_.push(C,De,kt,j,ye.z,rt)}}else qe.visible&&_.push(C,De,qe,j,ye.z,null)}}let we=C.children;for(let De=0,qe=we.length;De<qe;De++)Pn(we[De],z,j,Z)}function Oo(C,z,j,Z){let q=C.opaque,we=C.transmissive,De=C.transparent;m.setupLightsView(j),$===!0&&Qe.setGlobalState(x.clippingPlanes,j),we.length>0&&Ll(q,we,z,j),Z&&K.viewport(S.copy(Z)),q.length>0&&Ns(q,z,j),we.length>0&&Ns(we,z,j),De.length>0&&Ns(De,z,j),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Ll(C,z,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;let we=te.isWebGL2;Pe===null&&(Pe=new Ei(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")?to:Wi,minFilter:Xi,samples:we?4:0})),x.getDrawingBufferSize(ke),we?Pe.setSize(ke.x,ke.y):Pe.setSize(ba(ke.x),ba(ke.y));let De=x.getRenderTarget();x.setRenderTarget(Pe),x.getClearColor(X),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();let qe=x.toneMapping;x.toneMapping=Qn,Ns(C,j,Z),A.updateMultisampleRenderTarget(Pe),A.updateRenderTargetMipmap(Pe);let Ke=!1;for(let ct=0,nt=z.length;ct<nt;ct++){let rt=z[ct],kt=rt.object,En=rt.geometry,$t=rt.material,ui=rt.group;if($t.side===Lt&&kt.layers.test(Z.layers)){let It=$t.side;$t.side=Dt,$t.needsUpdate=!0,Bo(kt,j,Z,En,$t,ui),$t.side=It,$t.needsUpdate=!0,Ke=!0}}Ke===!0&&(A.updateMultisampleRenderTarget(Pe),A.updateRenderTargetMipmap(Pe)),x.setRenderTarget(De),x.setClearColor(X,P),x.toneMapping=qe}function Ns(C,z,j){let Z=z.isScene===!0?z.overrideMaterial:null;for(let q=0,we=C.length;q<we;q++){let De=C[q],qe=De.object,Ke=De.geometry,ct=Z===null?De.material:Z,nt=De.group;qe.layers.test(j.layers)&&Bo(qe,z,j,Ke,ct,nt)}}function Bo(C,z,j,Z,q,we){C.onBeforeRender(x,z,j,Z,q,we),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(x,z,j,Z,C,we),q.transparent===!0&&q.side===Lt&&q.forceSinglePass===!1?(q.side=Dt,q.needsUpdate=!0,x.renderBufferDirect(j,z,Z,q,C,we),q.side=ei,q.needsUpdate=!0,x.renderBufferDirect(j,z,Z,q,C,we),q.side=Lt):x.renderBufferDirect(j,z,Z,q,C,we),C.onAfterRender(x,z,j,Z,q,we)}function Di(C,z,j){z.isScene!==!0&&(z=le);let Z=xe.get(C),q=m.state.lights,we=m.state.shadowsArray,De=q.state.version,qe=Ie.getParameters(C,q.state,we,z,j),Ke=Ie.getProgramCacheKey(qe),ct=Z.programs;Z.environment=C.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(C.isMeshStandardMaterial?V:b).get(C.envMap||Z.environment),ct===void 0&&(C.addEventListener("dispose",me),ct=new Map,Z.programs=ct);let nt=ct.get(Ke);if(nt!==void 0){if(Z.currentProgram===nt&&Z.lightsStateVersion===De)return Fo(C,qe),nt}else qe.uniforms=Ie.getUniforms(C),C.onBuild(j,qe,x),C.onBeforeCompile(qe,x),nt=Ie.acquireProgram(qe,Ke),ct.set(Ke,nt),Z.uniforms=qe.uniforms;let rt=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(rt.clippingPlanes=Qe.uniform),Fo(C,qe),Z.needsLights=Ul(C),Z.lightsStateVersion=De,Z.needsLights&&(rt.ambientLightColor.value=q.state.ambient,rt.lightProbe.value=q.state.probe,rt.directionalLights.value=q.state.directional,rt.directionalLightShadows.value=q.state.directionalShadow,rt.spotLights.value=q.state.spot,rt.spotLightShadows.value=q.state.spotShadow,rt.rectAreaLights.value=q.state.rectArea,rt.ltc_1.value=q.state.rectAreaLTC1,rt.ltc_2.value=q.state.rectAreaLTC2,rt.pointLights.value=q.state.point,rt.pointLightShadows.value=q.state.pointShadow,rt.hemisphereLights.value=q.state.hemi,rt.directionalShadowMap.value=q.state.directionalShadowMap,rt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,rt.spotShadowMap.value=q.state.spotShadowMap,rt.spotLightMatrix.value=q.state.spotLightMatrix,rt.spotLightMap.value=q.state.spotLightMap,rt.pointShadowMap.value=q.state.pointShadowMap,rt.pointShadowMatrix.value=q.state.pointShadowMatrix),Z.currentProgram=nt,Z.uniformsList=null,nt}function Ur(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=or.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function Fo(C,z){let j=xe.get(C);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function Il(C,z,j,Z,q){z.isScene!==!0&&(z=le),A.resetTextureUnits();let we=z.fog,De=Z.isMeshStandardMaterial?z.environment:null,qe=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xt,Ke=(Z.isMeshStandardMaterial?V:b).get(Z.envMap||De),ct=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,nt=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),rt=!!j.morphAttributes.position,kt=!!j.morphAttributes.normal,En=!!j.morphAttributes.color,$t=Qn;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&($t=x.toneMapping);let ui=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,It=ui!==void 0?ui.length:0,ut=xe.get(Z),Nl=m.state.lights;if($===!0&&(pe===!0||C!==M)){let Ln=C===M&&Z.id===I;Qe.setState(Z,C,Ln)}let Ht=!1;Z.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==Nl.state.version||ut.outputColorSpace!==qe||q.isBatchedMesh&&ut.batching===!1||!q.isBatchedMesh&&ut.batching===!0||q.isInstancedMesh&&ut.instancing===!1||!q.isInstancedMesh&&ut.instancing===!0||q.isSkinnedMesh&&ut.skinning===!1||!q.isSkinnedMesh&&ut.skinning===!0||q.isInstancedMesh&&ut.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ut.instancingColor===!1&&q.instanceColor!==null||ut.envMap!==Ke||Z.fog===!0&&ut.fog!==we||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==Qe.numPlanes||ut.numIntersection!==Qe.numIntersection)||ut.vertexAlphas!==ct||ut.vertexTangents!==nt||ut.morphTargets!==rt||ut.morphNormals!==kt||ut.morphColors!==En||ut.toneMapping!==$t||te.isWebGL2===!0&&ut.morphTargetsCount!==It)&&(Ht=!0):(Ht=!0,ut.__version=Z.version);let as=ut.currentProgram;Ht===!0&&(as=Di(Z,z,q));let Wh=!1,Nr=!1,Dl=!1,sn=as.getUniforms(),ls=ut.uniforms;if(K.useProgram(as.program)&&(Wh=!0,Nr=!0,Dl=!0),Z.id!==I&&(I=Z.id,Nr=!0),Wh||M!==C){sn.setValue(U,"projectionMatrix",C.projectionMatrix),sn.setValue(U,"viewMatrix",C.matrixWorldInverse);let Ln=sn.map.cameraPosition;Ln!==void 0&&Ln.setValue(U,ye.setFromMatrixPosition(C.matrixWorld)),te.logarithmicDepthBuffer&&sn.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&sn.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Nr=!0,Dl=!0)}if(q.isSkinnedMesh){sn.setOptional(U,q,"bindMatrix"),sn.setOptional(U,q,"bindMatrixInverse");let Ln=q.skeleton;Ln&&(te.floatVertexTextures?(Ln.boneTexture===null&&Ln.computeBoneTexture(),sn.setValue(U,"boneTexture",Ln.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(sn.setOptional(U,q,"batchingTexture"),sn.setValue(U,"batchingTexture",q._matricesTexture,A));let Hl=j.morphAttributes;if((Hl.position!==void 0||Hl.normal!==void 0||Hl.color!==void 0&&te.isWebGL2===!0)&&ot.update(q,j,as),(Nr||ut.receiveShadow!==q.receiveShadow)&&(ut.receiveShadow=q.receiveShadow,sn.setValue(U,"receiveShadow",q.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ls.envMap.value=Ke,ls.flipEnvMap.value=Ke.isCubeTexture&&Ke.isRenderTargetTexture===!1?-1:1),Nr&&(sn.setValue(U,"toneMappingExposure",x.toneMappingExposure),ut.needsLights&&Gh(ls,Dl),we&&Z.fog===!0&&_e.refreshFogUniforms(ls,we),_e.refreshMaterialUniforms(ls,Z,D,G,Pe),or.upload(U,Ur(ut),ls,A)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(or.upload(U,Ur(ut),ls,A),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&sn.setValue(U,"center",q.center),sn.setValue(U,"modelViewMatrix",q.modelViewMatrix),sn.setValue(U,"normalMatrix",q.normalMatrix),sn.setValue(U,"modelMatrix",q.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Ln=Z.uniformsGroups;for(let Ol=0,eg=Ln.length;Ol<eg;Ol++)if(te.isWebGL2){let Xh=Ln[Ol];vt.update(Xh,as),vt.bind(Xh,as)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return as}function Gh(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function Ul(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,z,j){xe.get(C.texture).__webglTexture=z,xe.get(C.depthTexture).__webglTexture=j;let Z=xe.get(C);Z.__hasExternalTextures=!0,Z.__hasExternalTextures&&(Z.__autoAllocateDepthBuffer=j===void 0,Z.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,z){let j=xe.get(C);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,j=0){R=C,T=z,w=j;let Z=!0,q=null,we=!1,De=!1;if(C){let Ke=xe.get(C);Ke.__useDefaultFramebuffer!==void 0?(K.bindFramebuffer(U.FRAMEBUFFER,null),Z=!1):Ke.__webglFramebuffer===void 0?A.setupRenderTarget(C):Ke.__hasExternalTextures&&A.rebindTextures(C,xe.get(C.texture).__webglTexture,xe.get(C.depthTexture).__webglTexture);let ct=C.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(De=!0);let nt=xe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(nt[z])?q=nt[z][j]:q=nt[z],we=!0):te.isWebGL2&&C.samples>0&&A.useMultisampledRTT(C)===!1?q=xe.get(C).__webglMultisampledFramebuffer:Array.isArray(nt)?q=nt[j]:q=nt,S.copy(C.viewport),L.copy(C.scissor),B=C.scissorTest}else S.copy(W).multiplyScalar(D).floor(),L.copy(Q).multiplyScalar(D).floor(),B=re;if(K.bindFramebuffer(U.FRAMEBUFFER,q)&&te.drawBuffers&&Z&&K.drawBuffers(C,q),K.viewport(S),K.scissor(L),K.setScissorTest(B),we){let Ke=xe.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ke.__webglTexture,j)}else if(De){let Ke=xe.get(C.texture),ct=z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ke.__webglTexture,j||0,ct)}I=-1},this.readRenderTargetPixels=function(C,z,j,Z,q,we,De){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=xe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(qe=qe[De]),qe){K.bindFramebuffer(U.FRAMEBUFFER,qe);try{let Ke=C.texture,ct=Ke.format,nt=Ke.type;if(ct!==_n&&Ae.convert(ct)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let rt=nt===to&&(J.has("EXT_color_buffer_half_float")||te.isWebGL2&&J.has("EXT_color_buffer_float"));if(nt!==Wi&&Ae.convert(nt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(nt===vi&&(te.isWebGL2||J.has("OES_texture_float")||J.has("WEBGL_color_buffer_float")))&&!rt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-Z&&j>=0&&j<=C.height-q&&U.readPixels(z,j,Z,q,Ae.convert(ct),Ae.convert(nt),we)}finally{let Ke=R!==null?xe.get(R).__webglFramebuffer:null;K.bindFramebuffer(U.FRAMEBUFFER,Ke)}}},this.copyFramebufferToTexture=function(C,z,j=0){let Z=Math.pow(2,-j),q=Math.floor(z.image.width*Z),we=Math.floor(z.image.height*Z);A.setTexture2D(z,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,C.x,C.y,q,we),K.unbindTexture()},this.copyTextureToTexture=function(C,z,j,Z=0){let q=z.image.width,we=z.image.height,De=Ae.convert(j.format),qe=Ae.convert(j.type);A.setTexture2D(j,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,j.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,j.unpackAlignment),z.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Z,C.x,C.y,q,we,De,qe,z.image.data):z.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Z,C.x,C.y,z.mipmaps[0].width,z.mipmaps[0].height,De,z.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,Z,C.x,C.y,De,qe,z.image),Z===0&&j.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),K.unbindTexture()},this.copyTextureToTexture3D=function(C,z,j,Z,q=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let we=C.max.x-C.min.x+1,De=C.max.y-C.min.y+1,qe=C.max.z-C.min.z+1,Ke=Ae.convert(Z.format),ct=Ae.convert(Z.type),nt;if(Z.isData3DTexture)A.setTexture3D(Z,0),nt=U.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)A.setTexture2DArray(Z,0),nt=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Z.unpackAlignment);let rt=U.getParameter(U.UNPACK_ROW_LENGTH),kt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),En=U.getParameter(U.UNPACK_SKIP_PIXELS),$t=U.getParameter(U.UNPACK_SKIP_ROWS),ui=U.getParameter(U.UNPACK_SKIP_IMAGES),It=j.isCompressedTexture?j.mipmaps[q]:j.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,It.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,It.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,C.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,C.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,C.min.z),j.isDataTexture||j.isData3DTexture?U.texSubImage3D(nt,q,z.x,z.y,z.z,we,De,qe,Ke,ct,It.data):j.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(nt,q,z.x,z.y,z.z,we,De,qe,Ke,It.data)):U.texSubImage3D(nt,q,z.x,z.y,z.z,we,De,qe,Ke,ct,It),U.pixelStorei(U.UNPACK_ROW_LENGTH,rt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,kt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,En),U.pixelStorei(U.UNPACK_SKIP_ROWS,$t),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ui),q===0&&Z.generateMipmaps&&U.generateMipmap(nt),K.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?A.setTextureCube(C,0):C.isData3DTexture?A.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?A.setTexture2DArray(C,0):A.setTexture2D(C,0),K.unbindTexture()},this.resetState=function(){T=0,w=0,R=null,K.reset(),tt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===fu?"display-p3":"srgb",t.unpackColorSpace=yt.workingColorSpace===Qa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===bt?vs:$f}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===vs?bt:Xt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},zc=class extends so{};zc.prototype.isWebGL1Renderer=!0;Es=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Yi=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},wi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new E,ti=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ue(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ro=class extends en{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fr=new E,Ks=new E,Qs=new E,er=new ie,kr=new ie,lp=new Be,la=new E,zr=new E,ca=new E,ff=new ie,dc=new ie,pf=new ie,Oa=class extends pt{constructor(e=new ro){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new je;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new wi(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new ti(i,3,0,!1)),Js.setAttribute("uv",new ti(i,2,3,!1))}this.geometry=Js,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),lp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Qs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ua(la.set(-.5,-.5,0),Qs,o,Ks,s,r),ua(zr.set(.5,-.5,0),Qs,o,Ks,s,r),ua(ca.set(.5,.5,0),Qs,o,Ks,s,r),ff.set(0,0),dc.set(1,0),pf.set(1,1);let a=e.ray.intersectTriangle(la,zr,ca,!1,Fr);if(a===null&&(ua(zr.set(-.5,.5,0),Qs,o,Ks,s,r),dc.set(0,1),a=e.ray.intersectTriangle(la,ca,zr,!1,Fr),a===null))return;let l=e.ray.origin.distanceTo(Fr);l<e.near||l>e.far||t.push({distance:l,point:Fr.clone(),uv:gs.getInterpolation(Fr,la,zr,ca,ff,dc,pf,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};mf=new E,gf=new Rt,_f=new Rt,aE=new E,xf=new Be,ha=new E,fc=new bn,vf=new Be,pc=new dr,ji=class extends H{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jh,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ha),this.boundingBox.expandByPoint(ha)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ha),this.boundingSphere.expandByPoint(ha)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fc.copy(this.boundingSphere),fc.applyMatrix4(s),e.ray.intersectsSphere(fc)!==!1&&(vf.copy(s).invert(),pc.copy(e.ray).applyMatrix4(vf),!(this.boundingBox!==null&&pc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Rt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;gf.fromBufferAttribute(s.attributes.skinIndex,e),_f.fromBufferAttribute(s.attributes.skinWeight,e),mf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=_f.getComponent(r);if(o!==0){let a=gf.getComponent(r);xf.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(aE.copy(mf).applyMatrix4(xf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},oo=class extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ao=class extends Qt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Ot,u=Ot,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yf=new Be,lE=new Be,ni=class n{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Be;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:lE;yf.multiplyMatrices(a,t[r]),yf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ao(t,e,e,_n,vi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new oo),this.bones.push(o),this.boneInverses.push(new Be().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Ts=class extends Ue{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new Be,Mf=new Be,da=[],Ef=new xn,cE=new Be,Vr=new H,Gr=new bn,Si=class extends H{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cE)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,tr),Ef.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(Ef)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,tr),Gr.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(i),e.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Mf.multiplyMatrices(i,tr),Vr.matrixWorld=Mf,Vr.raycast(e,da);for(let o=0,a=da.length;o<a;o++){let l=da[o];l.instanceId=r,l.object=this,t.push(l)}da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tf=new E,wf=new E,Sf=new Be,mc=new dr,fa=new bn,Zi=class extends pt{constructor(e=new je,t=new an){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Tf.fromBufferAttribute(t,s-1),wf.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Tf.distanceTo(wf);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;Sf.copy(s).invert(),mc.copy(e.ray).applyMatrix4(Sf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new E,u=new E,h=new E,d=new E,f=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){let p=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let x=p,y=v-1;x<y;x+=f){let T=g.getX(x),w=g.getX(x+1);if(c.fromBufferAttribute(m,T),u.fromBufferAttribute(m,w),mc.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let I=e.ray.origin.distanceTo(d);I<e.near||I>e.far||t.push({distance:I,point:h.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let x=p,y=v-1;x<y;x+=f){if(c.fromBufferAttribute(m,x),u.fromBufferAttribute(m,x+1),mc.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(d);w<e.near||w>e.far||t.push({distance:w,point:h.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},bf=new E,Rf=new E,An=class extends Zi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)bf.fromBufferAttribute(t,s),Rf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+bf.distanceTo(Rf);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ba=class extends Zi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},bi=class extends en{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Af=new Be,Vc=new dr,pa=new bn,ma=new E,$i=class extends pt{constructor(e=new je,t=new bi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;Af.copy(s).invert(),Vc.copy(e.ray).applyMatrix4(Af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);ma.fromBufferAttribute(h,m),Cf(ma,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f;g<_;g++)ma.fromBufferAttribute(h,g),Cf(ma,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Ji=class extends Qt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ie:new E);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new E,s=[],r=[],o=[],a=new E,l=new Be;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new E)}r[0]=new E,o[0]=new E;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Wt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Wt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},lo=class extends Dn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let i=t||new ie,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gc=class extends lo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};ga=new E,gc=new _u,_c=new _u,xc=new _u,Wc=class extends Dn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new E){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ga.subVectors(s[0],s[1]).add(s[0]),c=ga);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),gc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,_,m),_c.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,_,m),xc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(gc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),_c.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),xc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(gc.calc(l),_c.calc(l),xc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new E().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Fa=class extends Dn{constructor(e=new ie,t=new ie,i=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ie){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(e,s.x,r.x,o.x,a.x),Jr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xc=class extends Dn{constructor(e=new E,t=new E,i=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new E){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(e,s.x,r.x,o.x,a.x),Jr(e,s.y,r.y,o.y,a.y),Jr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ka=class extends Dn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qc=class extends Dn{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Dn{constructor(e=new ie,t=new ie,i=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ie){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set($r(e,s.x,r.x,o.x),$r(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends Dn{constructor(e=new E,t=new E,i=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new E){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set($r(e,s.x,r.x,o.x),$r(e,s.y,r.y,o.y),$r(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Pf(a,l.x,c.x,u.x,h.x),Pf(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},jc=Object.freeze({__proto__:null,ArcCurve:Gc,CatmullRomCurve3:Wc,CubicBezierCurve:Fa,CubicBezierCurve3:Xc,EllipseCurve:lo,LineCurve:ka,LineCurve3:qc,QuadraticBezierCurve:za,QuadraticBezierCurve3:Yc,SplineCurve:Va}),Zc=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new jc[s.type]().fromJSON(s))}return this}},co=class extends Zc{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ka(this.currentPoint.clone(),new ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new za(this.currentPoint.clone(),new ie(e,t),new ie(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Fa(this.currentPoint.clone(),new ie(e,t),new ie(i,s),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Va(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new lo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$c=class n extends je{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Wt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new E,d=new ie,f=new E,g=new E,_=new E,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=t;v++){let x=i+v*u*s,y=Math.sin(x),T=Math.cos(x);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*y,h.y=e[w].y,h.z=e[w].x*T,o.push(h.x,h.y,h.z),d.x=v/t,d.y=w/(e.length-1),a.push(d.x,d.y);let R=l[3*w+0]*y,I=l[3*w+1],M=l[3*w+0]*T;c.push(R,I,M)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){let y=x+v*e.length,T=y,w=y+e.length,R=y+e.length+1,I=y+1;r.push(T,w,I),r.push(R,I,w)}this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("uv",new dt(a,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},mr=class n extends $c{constructor(e=1,t=1,i=4,s=8){let r=new co;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},jt=class n extends je{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new E,u=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},et=class n extends je{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,_=[],m=i/2,p=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function v(){let y=new E,T=new E,w=0,R=(t-e)/i;for(let I=0;I<=r;I++){let M=[],S=I/r,L=S*(t-e)+e;for(let B=0;B<=s;B++){let X=B/s,P=X*l+a,O=Math.sin(P),G=Math.cos(P);T.x=L*O,T.y=-S*i+m,T.z=L*G,h.push(T.x,T.y,T.z),y.set(O,R,G).normalize(),d.push(y.x,y.y,y.z),f.push(X,1-S),M.push(g++)}_.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let S=_[M][I],L=_[M+1][I],B=_[M+1][I+1],X=_[M][I+1];u.push(S,L,X),u.push(L,B,X),w+=6}c.addGroup(p,w,0),p+=w}function x(y){let T=g,w=new ie,R=new E,I=0,M=y===!0?e:t,S=y===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let L=g;for(let B=0;B<=s;B++){let P=B/s*l+a,O=Math.cos(P),G=Math.sin(P);R.x=M*G,R.y=m*S,R.z=M*O,h.push(R.x,R.y,R.z),d.push(0,S,0),w.x=O*.5+.5,w.y=G*.5*S+.5,f.push(w.x,w.y),g++}for(let B=0;B<s;B++){let X=T+B,P=L+B;y===!0?u.push(P,P+1,X):u.push(P+1,P,X),I+=3}c.addGroup(p,I,y===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pn=class n extends et{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jc=class n extends je{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new E,y=new E,T=new E;for(let w=0;w<t.length;w+=3)f(t[w+0],x),f(t[w+1],y),f(t[w+2],T),l(x,y,T,v)}function l(v,x,y,T){let w=T+1,R=[];for(let I=0;I<=w;I++){R[I]=[];let M=v.clone().lerp(y,I/w),S=x.clone().lerp(y,I/w),L=w-I;for(let B=0;B<=L;B++)B===0&&I===w?R[I][B]=M:R[I][B]=M.clone().lerp(S,B/L)}for(let I=0;I<w;I++)for(let M=0;M<2*(w-I)-1;M++){let S=Math.floor(M/2);M%2===0?(d(R[I][S+1]),d(R[I+1][S]),d(R[I][S])):(d(R[I][S+1]),d(R[I+1][S+1]),d(R[I+1][S]))}}function c(v){let x=new E;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(v),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function u(){let v=new E;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let y=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(y,1-T)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let x=o[v+0],y=o[v+2],T=o[v+4],w=Math.max(x,y,T),R=Math.min(x,y,T);w>.9&&R<.1&&(x<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,x){let y=v*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){let v=new E,x=new E,y=new E,T=new E,w=new ie,R=new ie,I=new ie;for(let M=0,S=0;M<r.length;M+=9,S+=6){v.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),w.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),I.set(o[S+4],o[S+5]),T.copy(v).add(x).add(y).divideScalar(3);let L=m(T);_(w,S+0,v,L),_(R,S+2,x,L),_(I,S+4,y,L)}}function _(v,x,y,T){T<0&&v.x===1&&(o[x]=v.x-1),y.x===0&&y.z===0&&(o[x]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},gr=class extends co{constructor(e){super(e),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new co().fromJSON(s))}return this}},_E={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=cp(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(i&&(r=EE(n,e,r,t)),n.length>80*t){a=c=n[0],l=u=n[1];for(let g=t;g<s;g+=t)h=n[g],d=n[g+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return uo(r,o,t,a,l,f,0),o}};Kr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];If(e),Uf(i,e);let o=e.length;t.forEach(If);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Uf(i,t[l]);let a=_E.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};po=class n extends je{constructor(e=new gr([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:NE,x,y=!1,T,w,R,I;p&&(x=p.getSpacedPoints(u),y=!0,d=!1,T=p.computeFrenetFrames(u,!1),w=new E,R=new E,I=new E),d||(m=0,f=0,g=0,_=0);let M=a.extractPoints(c),S=M.shape,L=M.holes;if(!Kr.isClockWise(S)){S=S.reverse();for(let U=0,ce=L.length;U<ce;U++){let J=L[U];Kr.isClockWise(J)&&(L[U]=J.reverse())}}let X=Kr.triangulateShape(S,L),P=S;for(let U=0,ce=L.length;U<ce;U++){let J=L[U];S=S.concat(J)}function O(U,ce,J){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(ce,J)}let G=S.length,D=X.length;function F(U,ce,J){let te,K,Le,xe=U.x-ce.x,A=U.y-ce.y,b=J.x-U.x,V=J.y-U.y,ae=xe*xe+A*A,oe=xe*V-A*b;if(Math.abs(oe)>Number.EPSILON){let se=Math.sqrt(ae),Ie=Math.sqrt(b*b+V*V),_e=ce.x-A/se,Re=ce.y+xe/se,Xe=J.x-V/Ie,Qe=J.y+b/Ie,ne=((Xe-_e)*V-(Qe-Re)*b)/(xe*V-A*b);te=_e+xe*ne-U.x,K=Re+A*ne-U.y;let mt=te*te+K*K;if(mt<=2)return new ie(te,K);Le=Math.sqrt(mt/2)}else{let se=!1;xe>Number.EPSILON?b>Number.EPSILON&&(se=!0):xe<-Number.EPSILON?b<-Number.EPSILON&&(se=!0):Math.sign(A)===Math.sign(V)&&(se=!0),se?(te=-A,K=xe,Le=Math.sqrt(ae)):(te=xe,K=A,Le=Math.sqrt(ae/2))}return new ie(te/Le,K/Le)}let k=[];for(let U=0,ce=P.length,J=ce-1,te=U+1;U<ce;U++,J++,te++)J===ce&&(J=0),te===ce&&(te=0),k[U]=F(P[U],P[J],P[te]);let W=[],Q,re=k.concat();for(let U=0,ce=L.length;U<ce;U++){let J=L[U];Q=[];for(let te=0,K=J.length,Le=K-1,xe=te+1;te<K;te++,Le++,xe++)Le===K&&(Le=0),xe===K&&(xe=0),Q[te]=F(J[te],J[Le],J[xe]);W.push(Q),re=re.concat(Q)}for(let U=0;U<m;U++){let ce=U/m,J=f*Math.cos(ce*Math.PI/2),te=g*Math.sin(ce*Math.PI/2)+_;for(let K=0,Le=P.length;K<Le;K++){let xe=O(P[K],k[K],te);Te(xe.x,xe.y,-J)}for(let K=0,Le=L.length;K<Le;K++){let xe=L[K];Q=W[K];for(let A=0,b=xe.length;A<b;A++){let V=O(xe[A],Q[A],te);Te(V.x,V.y,-J)}}}let Y=g+_;for(let U=0;U<G;U++){let ce=d?O(S[U],re[U],Y):S[U];y?(R.copy(T.normals[0]).multiplyScalar(ce.x),w.copy(T.binormals[0]).multiplyScalar(ce.y),I.copy(x[0]).add(R).add(w),Te(I.x,I.y,I.z)):Te(ce.x,ce.y,0)}for(let U=1;U<=u;U++)for(let ce=0;ce<G;ce++){let J=d?O(S[ce],re[ce],Y):S[ce];y?(R.copy(T.normals[U]).multiplyScalar(J.x),w.copy(T.binormals[U]).multiplyScalar(J.y),I.copy(x[U]).add(R).add(w),Te(I.x,I.y,I.z)):Te(J.x,J.y,h/u*U)}for(let U=m-1;U>=0;U--){let ce=U/m,J=f*Math.cos(ce*Math.PI/2),te=g*Math.sin(ce*Math.PI/2)+_;for(let K=0,Le=P.length;K<Le;K++){let xe=O(P[K],k[K],te);Te(xe.x,xe.y,h+J)}for(let K=0,Le=L.length;K<Le;K++){let xe=L[K];Q=W[K];for(let A=0,b=xe.length;A<b;A++){let V=O(xe[A],Q[A],te);y?Te(V.x,V.y+x[u-1].y,x[u-1].x+J):Te(V.x,V.y,h+J)}}}$(),pe();function $(){let U=s.length/3;if(d){let ce=0,J=G*ce;for(let te=0;te<D;te++){let K=X[te];ke(K[2]+J,K[1]+J,K[0]+J)}ce=u+m*2,J=G*ce;for(let te=0;te<D;te++){let K=X[te];ke(K[0]+J,K[1]+J,K[2]+J)}}else{for(let ce=0;ce<D;ce++){let J=X[ce];ke(J[2],J[1],J[0])}for(let ce=0;ce<D;ce++){let J=X[ce];ke(J[0]+G*u,J[1]+G*u,J[2]+G*u)}}i.addGroup(U,s.length/3-U,0)}function pe(){let U=s.length/3,ce=0;Pe(P,ce),ce+=P.length;for(let J=0,te=L.length;J<te;J++){let K=L[J];Pe(K,ce),ce+=K.length}i.addGroup(U,s.length/3-U,1)}function Pe(U,ce){let J=U.length;for(;--J>=0;){let te=J,K=J-1;K<0&&(K=U.length-1);for(let Le=0,xe=u+m*2;Le<xe;Le++){let A=G*Le,b=G*(Le+1),V=ce+te+A,ae=ce+K+A,oe=ce+K+b,se=ce+te+b;ye(V,ae,oe,se)}}}function Te(U,ce,J){l.push(U),l.push(ce),l.push(J)}function ke(U,ce,J){le(U),le(ce),le(J);let te=s.length/3,K=v.generateTopUV(i,s,te-3,te-2,te-1);Oe(K[0]),Oe(K[1]),Oe(K[2])}function ye(U,ce,J,te){le(U),le(ce),le(te),le(ce),le(J),le(te);let K=s.length/3,Le=v.generateSideWallUV(i,s,K-6,K-3,K-2,K-1);Oe(Le[0]),Oe(Le[1]),Oe(Le[3]),Oe(Le[1]),Oe(Le[2]),Oe(Le[3])}function le(U){s.push(l[U*3+0]),s.push(l[U*3+1]),s.push(l[U*3+2])}function Oe(U){r.push(U.x),r.push(U.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return DE(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jc[s.type]().fromJSON(s)),new n(i,e.options)}},NE={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ie(r,o),new ie(a,l),new ie(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-h),new ie(d,1-g),new ie(_,1-p)]:[new ie(a,1-l),new ie(u,1-h),new ie(f,1-g),new ie(m,1-p)]}};Ki=class n extends Jc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ss=class n extends je{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new E,g=new ie;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let v=p+m,x=v,y=v+i+1,T=v+i+2,w=v+1;a.push(x,y,w),a.push(y,T,w)}}this.setIndex(a),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},gt=class n extends je{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new E,d=new E,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let v=[],x=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let w=T/t;h.x=-e*Math.cos(s+w*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(s+w*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(w+y,1-x),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let x=u[p][v+1],y=u[p][v],T=u[p+1][v],w=u[p+1][v+1];(p!==0||o>0)&&f.push(x,y,w),(p!==i-1||l<Math.PI)&&f.push(y,T,w)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Cn=class n extends je{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new E,h=new E,d=new E;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(_,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},qn=class extends en{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hn=class extends qn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Bt=class extends en{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ue(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};Qi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eu=class extends Qi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Td,endingEnd:Td}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wd:r=e,a=2*t-i;break;case Sd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case wd:o=e,l=2*i-t;break;case Sd:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+v*o[c+T]+x*o[l+T]+y*o[h+T];return r}},tu=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},nu=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=va(t,this.TimeBufferType),this.values=va(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:va(e.times,Array),values:va(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case Ms:t=this.InterpolantFactoryMethodLinear;break;case Gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return Ms;case this.InterpolantFactoryMethodSmooth:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&HE(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Gl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,f=h+i;for(let g=0;g!==i;++g){let _=t[h+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Ms;es=class extends On{};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=ur;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;Ga=class extends On{};Ga.prototype.ValueTypeName="color";Ri=class extends On{};Ri.prototype.ValueTypeName="number";iu=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ee.slerpFlat(r,0,o,c-a,o,c,l);return r}},ii=class extends On{InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}};ii.prototype.ValueTypeName="quaternion";ii.prototype.DefaultInterpolation=Ms;ii.prototype.InterpolantFactoryMethodSmooth=void 0;ts=class extends On{};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=ur;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;Ai=class extends On{};Ai.prototype.ValueTypeName="vector";Wa=class{constructor(e,t=-1,i,s=Xg){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Nn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(FE(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=i.length;r!==o;++r)t.push(On.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=OE(l);l=Nf(l,1,u),c=Nf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ri(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,d,f,g,_){if(f.length!==0){let m=[],p=[];dp(f,m,p,g),m.length!==0&&_.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){let x=d[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}s.push(new Ri(".morphTargetInfluence["+_+"]",m,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";i(Ai,f+".position",d,"pos",s),i(ii,f+".quaternion",d,"rot",s),i(Ai,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Vi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},su=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},kE=new su,Ci=class{constructor(e){this.manager=e!==void 0?e:kE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";gi={},ru=class extends Error{constructor(e,t){super(e),this.response=t}},mo=class extends Ci{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Vi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(gi[e]!==void 0){gi[e].push({onLoad:t,onProgress:i,onError:s});return}gi[e]=[],gi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let u=gi[e],h=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){v();function v(){h.read().then(({done:x,value:y})=>{if(x)p.close();else{_+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let w=0,R=u.length;w<R;w++){let I=u[w];I.onProgress&&I.onProgress(T)}p.enqueue(y),v()}})}}});return new Response(m)}else throw new ru(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Vi.add(e,c);let u=gi[e];delete gi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=gi[e];if(u===void 0)throw this.manager.itemError(e),c;delete gi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},go=class extends Ci{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Vi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=no("img");function l(){u(),Vi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},Xa=class extends Ci{constructor(e){super(e)}load(e,t,i,s){let r=new Qt,o=new go(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},_r=class extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},qa=class extends _r{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vc=new Be,Df=new E,Hf=new E,_o=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new io,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Df.setFromMatrixPosition(e.matrixWorld),t.position.copy(Df),Hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hf),t.updateMatrixWorld(),vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ou=class extends _o{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=hr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ya=class extends _r{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ou}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Of=new Be,Wr=new E,yc=new E,au=class extends _o{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Wr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Wr),yc.copy(i.position),yc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(yc),i.updateMatrixWorld(),s.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Of.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Of)}},nn=class extends _r{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},lu=class extends _o{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vn=class extends _r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new lu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ns=class{static decodeText(e){if(typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ja=class extends Ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Vi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Vi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Vi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Vi.add(e,l),r.manager.itemStart(e)}},Za=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Bf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};xu="\\[\\]\\.:\\/",zE=new RegExp("["+xu+"]","g"),vu="[^"+xu+"]",VE="[^"+xu.replace("\\.","")+"]",GE=/((?:WC+[\/:])*)/.source.replace("WC",vu),WE=/(WCOD+)?/.source.replace("WCOD",VE),XE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),qE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),YE=new RegExp("^"+GE+WE+XE+qE+"$"),jE=["material","materials","bones","map"],cu=class{constructor(e,t,i){let s=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zE,"")}static parseTrackName(e){let t=YE.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jE.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=cu;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Tb=new Float32Array(1),xo=class{constructor(e,t,i,s,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=s,this.count=r,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},$a=class extends An{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new je;s.setAttribute("position",new dt(t,3)),s.setAttribute("color",new dt(i,3));let r=new an({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){let s=new ue,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});function Yn(){if(yu)return yu;let n=new Uint8Array([70,70,70,255,140,140,140,255,205,205,205,255,255,255,255,255]),e=new ao(n,4,1,_n);return e.minFilter=Ot,e.magFilter=Ot,e.generateMipmaps=!1,e.needsUpdate=!0,yu=e,e}function _t(n,e={}){return new Bt({color:n,gradientMap:Yn(),...e})}function JE(n,e=1.05,t=!1){if(!n.geometry)return null;let i=new H(n.geometry,t?$E:ZE);return i.scale.copy(n.scale).multiplyScalar(e),i.position.copy(n.position),i.rotation.copy(n.rotation),i.castShadow=!1,i.receiveShadow=!1,i.raycast=()=>{},i.userData.isOutline=!0,n.add(i),i.position.set(0,0,0),i.rotation.set(0,0,0),i}function mn(n,e=1.05,t=!1,i=0){let s=[];n.traverse(r=>{!r.isMesh||r.userData.isOutline||r.material&&r.material.isMeshBasicMaterial||i>0&&(r.geometry.boundingSphere||r.geometry.computeBoundingSphere(),r.geometry.boundingSphere.radius*Math.max(r.scale.x,r.scale.y,r.scale.z)<i)||s.push(r)}),s.forEach(r=>JE(r,e,t))}function Bn(n,e=1){return new We({color:n,transparent:e<1,opacity:e})}function yn(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Ji(i);return s.colorSpace=bt,s.anisotropy=4,s}var yu,ZE,$E,vr=Vn(()=>{be();yu=null;ZE=new We({color:1055252,side:Dt}),$E=new We({color:1780256,side:Dt})});function Mu(n,e){let t=new ue(n);return t.multiplyScalar(e),t.getHex()}function nl(n,e,t,i,s=6){let r=new gr;r.moveTo(-n,0),r.bezierCurveTo(-n*1.15,e*.35,-n*.85+i,e*.72,i,e),r.bezierCurveTo(n*.85+i,e*.72,n*1.15,e*.35,n,0),r.lineTo(-n,0);let o=new po(r,{depth:t,bevelEnabled:!0,bevelSize:t*.35,bevelThickness:t*.35,bevelSegments:2,curveSegments:s,steps:1});return o.center(),o}function fp(n,e,t={}){var v;let i=new Me,s=_t(n),r=_t(Mu(n,.93)),o=new H(new gt(.101,22,18),s);o.scale.set(.9,1.06,1),o.position.set(0,.012,-.004),i.add(o);let a=new H(new gt(.09,20,16),s);a.scale.set(.8,1.02,.85),a.position.set(0,-.012,.008),i.add(a);for(let x of[1,-1]){let y=new H(new gt(.036,12,10),s);y.scale.set(1,.85,.85),y.position.set(x*.05,-.026,.048),i.add(y)}let l=new H(new gt(.072,16,12),s);l.scale.set(.74,.68,.82),l.position.set(0,-.052,.016),i.add(l);let c=new H(new gt(.032,12,10),s);c.scale.set(.82,.78,.95),c.position.set(0,-.088,.046),i.add(c);for(let x of[1,-1]){let y=new H(new gt(.026,10,8),r);y.scale.set(.45,1,.72),y.position.set(x*.098,-.008,-.006),i.add(y)}let u=.092,h=Bn(16645631),d=Bn(1710626),f=Bn((v=t.eyeColor)!=null?v:3111503),g=x=>{let y=new Me,T=new H(new jt(.03,18),h);T.scale.set(1,1.22,1);let w=new H(new jt(.0205,16),f);w.position.set(0,-.003,.002);let R=new H(new jt(.0105,12),d);R.position.set(0,-.003,.004);let I=new H(new jt(.0058,10),Bn(16777215));I.position.set(.0065,.0075,.005);let M=new H(new Se(.056,.0095,.004),d);M.position.set(0,.03,.003),M.rotation.z=x*.13;let S=new H(new Se(.046,.0045,.003),d);S.position.set(0,-.03,.003),S.rotation.z=x*-.05;let L=new H(new Se(.012,.007,.004),d);return L.position.set(x*.028,.026,.003),L.rotation.z=x*.5,y.add(T,w,R,I,M,S,L),y.position.set(x*.04,-.012,u),y.rotation.y=x*-.12,y};i.add(g(1),g(-1));let _=Bn(e===15777870?13212212:2366486);for(let x of[1,-1]){let y=new H(new Se(.05,.009,.004),_);y.position.set(x*.044,.038,u+.001),y.rotation.z=x*.16,i.add(y)}let m=new H(new jt(.006,10),Bn(Mu(n,.8)));m.position.set(0,-.03,u+.006),i.add(m);let p=new H(new Se(.03,.006,.004),Bn(10114114));if(p.position.set(0,-.062,u+.004),i.add(p),t.whiskers){let x=Bn(11565654);for(let y of[1,-1])for(let T=0;T<3;T++){let w=new H(new Se(.026,.0035,.002),x);w.position.set(y*.062,-.034-T*.012,u+.002),i.add(w)}}if(t.mask){let x=_t(2305082),y=new H(new et(.086,.07,.085,14),x);y.position.set(0,-.048,.014),i.add(y)}if(t.scar){let x=new H(new Se(.005,.05,.002),Bn(10772556));x.position.set(.004,-.02,u+.004),x.rotation.z=.3,i.add(x)}return i}function pp(n,e="spiky"){let t=new Me,i=_t(n),s=_t(Mu(n,.78)),r=new H(new gt(.111,22,18),i);r.scale.set(.96,1.12,1.02),r.position.set(0,.014,-.014),t.add(r);let o=(u,h,d,f,g,_,m,p,v)=>{let x=new H(new pn(m,p,5),i);return x.position.set(u,h,d),x.rotation.set(f,g,_),t.add(x),x};o(0,.135,-.01,-.35,0,0,.062,.13,0),o(.055,.125,-.02,-.45,0,-.35,.05,.11,0),o(-.055,.125,-.02,-.45,0,.35,.05,.11,0),o(.03,.115,-.075,-.95,0,-.2,.055,.13,0),o(-.035,.115,-.075,-.95,0,.2,.055,.13,0),o(0,.07,-.108,-1.4,0,0,.05,.1,0);let a=new H(new gt(.098,18,12),i);a.scale.set(1,.42,.62),a.position.set(0,.082,.03),t.add(a);let l={a:nl(.024,.07,.017,.007),b:nl(.03,.1,.019,.011),c:nl(.036,.13,.022,.014),d:nl(.042,.16,.025,.017)},c=(u,h,d,f,g,_,m,p=i)=>{let v=new H(u,p);return v.position.set(h,d,f),v.rotation.set(g,_,m),t.add(v),v};if(e==="long"){let u=new H(new gt(.1,14,12),i);u.scale.set(.98,1.5,.72),u.position.set(0,-.12,-.045),t.add(u);for(let h=-2;h<=2;h++)c(l.d,h*.042,-.02,.062,1.72,0,h*.1);for(let h of[1,-1])c(l.c,h*.085,-.05,.02,.2,0,h*.12),c(l.c,h*.075,.06,-.03,-.5,0,h*.4)}else if(e==="bowl"){let u=new H(new gt(.108,18,14,0,Math.PI*2,0,Math.PI*.62),i);u.position.set(0,.006,0),u.scale.set(1.02,.96,1.02),t.add(u);for(let h=-3;h<=3;h++)c(l.a,h*.026,.02,.088,1.6,0,0)}else{let u=[[0,.098,.01,.55,0,0,l.d],[.05,.092,.008,.6,0,-.25,l.c],[-.05,.092,.008,.6,0,.25,l.c],[.088,.062,0,.95,0,-.5,l.c],[-.088,.062,0,.95,0,.5,l.c],[.03,.085,-.06,1.3,0,-.15,l.d],[-.035,.085,-.06,1.3,0,.15,l.d]];u.push([.075,.075,-.05,.9,0,-.35,l.d],[-.075,.075,-.05,.9,0,.35,l.d],[0,.055,-.095,1.15,0,0,l.d],[.045,.06,-.085,1.1,0,-.2,l.c],[-.045,.06,-.085,1.1,0,.2,l.c]),u.forEach(([h,d,f,g,_,m,p])=>c(p,h,d,f,g,_,m));for(let h=0;h<7;h++){let d=1.35+h*.62,f=Math.sin(d)*.086,g=Math.cos(d)*.086-.012;c(l.c,f,0-Math.abs(Math.cos(d))*.02,g,-.3-Math.abs(Math.cos(d))*.35,d,0,s)}c(l.a,.058,.086,.062,1.55,0,-.25),c(l.b,.026,.09,.072,1.62,0,-.1),c(l.a,-.008,.092,.076,1.68,0,.06),c(l.b,-.042,.088,.068,1.6,0,.2),c(l.a,-.072,.08,.05,1.5,0,.35),c(l.c,.088,.01,.03,.05,0,-.28,s),c(l.c,-.088,.01,.03,.05,0,.28,s)}return t}var mp=Vn(()=>{be();vr()});function Mo(n,e){let t=new ue(n);return t.multiplyScalar(e),t.getHex()}function Eu(n={}){var c,u,h;let e=(c=n.brimR)!=null?c:.2,t=(u=n.coneR)!=null?u:.155,i=(h=n.coneH)!=null?h:.24,s=new Me,r=new H(new et(e,e*1.05,.022,22),_t(15921382));s.add(r);let o=new H(new pn(t,i,20),_t(11942446));o.position.y=i/2+.01,s.add(o);let a=new H(new et(t*1.04,t*1.04,.05,20),_t(15921382));a.position.y=.055,s.add(a);let l=new H(new tn(t*.45,t*.45),new We({map:yn(96,96,d=>{d.clearRect(0,0,96,96),d.fillStyle="#b63a2e",d.font="bold 74px Cairo, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText("\u706B",48,52)}),transparent:!0}));return l.position.set(0,.055,-t*1.045),l.rotation.y=Math.PI,s.add(l),s.position.y=.145,s.rotation.z=.04,s}function yp(){let n=new Me,e=_t(14080738),t=_t(10726328),i=(r,o,a,l,c,u,h)=>{let d=new H(new gt(1,16,12),h||e);return d.scale.set(r,o,a),d.position.set(l,c,u),n.add(d),d};i(.098,.062,.058,0,-.036,.052),i(.058,.062,.048,0,-.086,.062),i(.038,.04,.038,0,-.126,.058,t);for(let r of[-1,1])i(.036,.052,.044,r*.062,-.02,.058);for(let r of[-1,1])i(.026,.062,.042,r*.092,.03,.03,t);for(let r of[-1,1]){let o=i(.034,.012,.014,r*.028,.032,.096,t);o.rotation.z=-r*.34}for(let r of[-1,1]){let o=new H(new Se(.056,.017,.016),t);o.position.set(r*.044,.14,.098),o.rotation.z=-r*.12,n.add(o);let a=new H(new Se(.022,.014,.014),t);a.position.set(r*.072,.132,.086),a.rotation.z=-r*.55,n.add(a)}let s=new We({color:1774352,side:Dt});for(let r of n.children.slice()){if(r.scale.x<.05)continue;let o=new H(r.geometry,s);o.position.copy(r.position),o.rotation.copy(r.rotation),o.scale.copy(r.scale).multiplyScalar(1.16),n.add(o)}return n}function Mp(n){var pe,Pe,Te,ke;let e=(pe=gp[n.skin])!=null?pe:gp.light,t=(Pe=_p[n.hair])!=null?Pe:_p.black,i=(Te=xp[n.outfit])!=null?Te:xp.green,s=(ke=vp[n.clan])!=null?ke:vp.none,r=n.hairStyle||"spiky",o=new Me,a=new Me;o.add(a);let l=_t(e),c=_t(Mo(e,.92)),u=_t(t),h=_t(Mo(t,.7)),d=_t(i),f=_t(Mo(i,.74)),g=_t(Mo(i,1.16)),_=_t(Mo(i,.52)),m=_t(3092536),p=_t(13819618),v=_t(3100532),x=_t(2112088),y=_t(14472639),T=(ye,le=a)=>(le.add(ye),ye),w=ye=>{let le=new Me,Oe=new H(new mr(.057,.2,3,9),_);Oe.position.y=-.15;let U=new H(new gt(.053,10,8),_);U.position.y=-.29;let ce=new H(new et(.052,.038,.27,10),_);ce.position.y=-.43;let J=new H(new et(.043,.043,.11,10),y);J.position.y=-.555;let te=new H(new Se(.098,.052,.2),m);te.position.set(0,-.648,.036);let K=new H(new Se(.104,.018,.21),_t(1908260));K.position.set(0,-.672,.036),le.add(Oe,U,ce,J,te,K);for(let Le=0;Le<2;Le++){let xe=new H(new Se(.1,.016,.03),_t(3816261));xe.position.set(0,-.63,0+Le*.05),le.add(xe)}return le.position.set(ye*.07,.7,0),a.add(le),le},R=w(1),I=w(-1),M=T(new H(new et(.108,.094,.13,12),f));M.position.y=.705;let S=T(new H(new et(.132,.104,.42,14),d));S.position.y=.96,T(new H(new Se(.062,.15,.012),f)).position.set(0,1.09,.116),T(new H(new Se(.008,.34,.008),f)).position.set(0,.95,.122);for(let ye of[1,-1]){let le=T(new H(new Se(.075,.14,.016),g));le.position.set(ye*.048,1.13,.098),le.rotation.set(.12,0,ye*.42)}T(new H(new Se(.15,.3,.016),g)).position.set(0,.99,.104);for(let ye of[1,-1]){let le=T(new H(new Se(.016,.4,.02),f));le.position.set(ye*.098,.96,.06),le.rotation.z=ye*.06}let P=T(new H(new et(.106,.106,.035,14),f));P.position.y=.75;let O=T(new H(new et(.112,.112,.05,14),_t(4015699)));O.position.y=.782,T(new H(new Se(.046,.036,.014),p)).position.set(0,.782,.108);for(let[ye,le,Oe]of[[1,.86,.3],[-1,.86,-.3],[1,1,.16],[-1,1,-.16]]){let U=T(new H(new Se(.014,.075,.006),f));U.position.set(ye*(.03+Math.abs(le-1.05)*.2),le,.118),U.rotation.z=Oe}let D=T(new H(new jt(.04,14),Bn(s.crest)));D.position.set(0,1,-.122),D.rotation.y=Math.PI;let F=ye=>{let le=new Me,Oe=new H(new gt(.05,10,8),d);Oe.scale.set(1,.8,1);let U=new H(new mr(.042,.34,3,8),d);U.position.y=-.19;let ce=new H(new et(.047,.047,.06,8),f);ce.position.y=-.375;let J=new H(new gt(.045,10,8),l);J.position.y=-.44,J.scale.set(.95,1.1,.85);let te=new H(new mr(.014,.028,2,6),l);return te.position.set(ye*-.03,-.425,.028),te.rotation.z=ye*.7,le.add(Oe,U,ce,J,te),le.position.set(ye*.138,1.13,0),le.rotation.set(.14,0,ye*.13),a.add(le),le},k=F(1),W=F(-1),Q=T(new H(new et(.038,.046,.07,10),c));Q.position.y=1.175;let re=new Me;re.position.y=1.29,re.scale.setScalar(1.06),a.add(re),re.add(fp(e,t,{eyeColor:n.eyeColor,whiskers:n.whiskers,mask:n.mask,scar:n.scar}));let Y=pp(t,r);if(n.hairScale&&Y.scale.setScalar(n.hairScale),n.hairTilt&&Y.rotation.set(n.hairTilt[0]||0,n.hairTilt[1]||0,n.hairTilt[2]||0),re.add(Y),n.highCollar){let ye=new H(new et(.082,.075,.13,16,1,!0),f);ye.position.set(0,.02,0),re.add(ye);let le=new H(new Cn(.082,.009,6,18),d);le.rotation.x=Math.PI/2,le.position.y=.082,re.add(le)}n.kageHat&&re.add(Eu());let $=null;if(n.headband){$=new Me;let ye=new H(new et(.108,.108,.042,20,1,!0),v);ye.position.y=.08,$.add(ye);let le=new H(new Cn(.108,.008,6,22),x);le.rotation.x=Math.PI/2,le.position.y=.101,$.add(le);let Oe=le.clone();Oe.position.y=.059,$.add(Oe);let U=new H(new Se(.092,.05,.012),p);U.position.set(0,.08,.1),$.add(U);let ce=yn(96,96,te=>{te.clearRect(0,0,96,96),te.strokeStyle="#26463a",te.lineWidth=9,te.lineJoin="round",te.beginPath(),te.arc(48,60,24,Math.PI*.86,Math.PI*2.1),te.stroke(),te.beginPath(),te.moveTo(48,22),te.lineTo(48,62),te.stroke()}),J=new H(new tn(.048,.048),new We({map:ce,transparent:!0}));J.position.set(0,.08,.107),$.add(J);for(let te of[1,-1]){let K=new H(new Se(.032,.095,.011),v);K.position.set(te*.085,.014,-.086),K.rotation.set(.28,te*.22,te*.34),$.add(K)}n.bandTilt&&($.rotation.z=n.bandTilt,$.position.y=.012,$.rotation.x=-.06),re.add($)}return o.traverse(ye=>{ye.isMesh&&(ye.castShadow=!0,ye.receiveShadow=!1)}),mn(o,1.045,!1,.045),{root:o,parts:{body:a,headGroup:re,armL:k,armR:W,legL:R,legR:I,torso:S,hairGroup:Y,band:$},materials:{skin:l,hair:u,cloth:d,clothDark:f}}}var gp,_p,xp,vp,Eo=Vn(()=>{be();vr();mp();gp={light:16241326,tan:14723702,brown:12549967,deep:9394743},_p={black:1776418,brown:4862752,gold:15777870,red:11549228,white:15329774,pink:15239076,navy:2896983,silver:12766160},xp={green:3116878,navy:3360619,red:9185834,purple:5911941,orange:14251286,black:2829108},vp={uchiha:{color:14174266,crest:16738908},hyuga:{color:13621468,crest:10993865},nara:{color:3960402,crest:6137210},inuzuka:{color:11690794,crest:14715461},none:{color:7043696,crest:9151380}}});function Tu(n,e){if(e===Zf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===vo||e===Ka){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===vo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Ep=Vn(()=>{be()});function KE(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function tT(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new qn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),n.DefaultMaterial}function bs(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ss(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function nT(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function iT(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sT(n){let e,t=n.extensions&&n.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bu(t.attributes):e=n.indices+":"+bu(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+bu(n.targets[i]);return e}function bu(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function $u(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function rT(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}function aT(n,e,t){let i=e.attributes,s=new xn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),a.normalized){let u=$u(yr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new E,l=new E;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=$u(yr[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new bn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function bp(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Zu[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return yt.workingColorSpace!==Xt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`),ss(n,e),aT(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?nT(n,e.targets,t):n})}var il,ft,Ru,Au,Cu,Pu,Lu,Iu,Uu,Nu,Du,Hu,Ou,Bu,Fu,ku,zu,Vu,Gu,Rp,To,Tp,Wu,Xu,qu,Yu,sl,QE,ju,Fn,yr,wp,Sp,wu,Zu,is,eT,Su,oT,Ju,Ap=Vn(()=>{be();Ep();il=class extends Ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Gu(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ns.extractUrlBase(e);o=ns.resolveURL(c,this.path)}else o=ns.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new mo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Rp){try{o[ft.KHR_BINARY_GLTF]=new Wu(e)}catch(h){s&&s(h);return}r=JSON.parse(o[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ju(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ft.KHR_MATERIALS_UNLIT:o[h]=new Au;break;case ft.KHR_DRACO_MESH_COMPRESSION:o[h]=new Xu(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:o[h]=new qu;break;case ft.KHR_MESH_QUANTIZATION:o[h]=new Yu;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ru=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ue(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Xt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new vn(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new nn(u),c.distance=h;break;case"spot":c=new Ya(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ss(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},Au=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return We}extendParams(e,t,i){let s=[];e.color=new ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,bt))}return Promise.all(s)}},Cu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Pu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Iu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Xt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,bt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Uu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Nu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ue().setRGB(a[0],a[1],a[2],Xt),Promise.all(r)}},Du=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ue().setRGB(a[0],a[1],a[2],Xt),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,bt)),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Fu=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ku=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},zu=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Vu=class{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Gu=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Fn.TRIANGLES&&c.mode!==Fn.TRIANGLE_STRIP&&c.mode!==Fn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let _=new Be,m=new E,p=new Ee,v=new E(1,1,1),x=new Si(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,_.compose(m,p,v));for(let y in l)if(y==="_COLOR_0"){let T=l[y];x.instanceColor=new Ts(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);pt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Rp="glTF",To=12,Tp={JSON:1313821514,BIN:5130562},Wu=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,To),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-To,r=new DataView(e,To),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Tp.JSON){let c=new Uint8Array(e,To+o,a);this.content=i.decode(c)}else if(l===Tp.BIN){let c=To+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Zu[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Zu[u]||u.toLowerCase();if(o[u]!==void 0){let d=i.accessors[e.attributes[u]],f=yr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}h(f)},a,c,Xt,d)})})}},qu=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Yu=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},sl=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(i-t)/u,d=h*h,f=d*h,g=e*c,_=g-c,m=-2*f+3*d,p=f-d,v=1-m,x=p-d+h;for(let y=0;y!==a;y++){let T=o[_+y+a],w=o[_+y+l]*u,R=o[g+y+a],I=o[g+y]*u;r[y]=v*T+x*w+m*R+p*I}return r}},QE=new Ee,ju=class extends sl{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return QE.fromArray(r).normalize().toArray(r),r}},Fn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},yr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wp={9728:Ot,9729:fn,9984:Ma,9985:hu,9986:Xr,9987:Xi},Sp={33071:Sn,33648:eo,10497:ys},wu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},eT={CUBICSPLINE:void 0,LINEAR:Ms,STEP:ur},Su={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};oT=new Be,Ju=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new KE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=!1,r=-1;typeof navigator!="undefined"&&(i=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap=="undefined"||i||s&&r<98?this.textureLoader=new Xa(this.options.manager):this.textureLoader=new ja(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return bs(r,a,s),ss(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(ns.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=wu[s.type],a=yr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ue(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=wu[s.type],c=yr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(f&&f!==h){let p=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,x=t.cache.get(v);x||(_=new c(a,p*f,s.count*f/u),x=new wi(_,f/u),t.cache.add(v,x)),m=new ti(x,l,d%f/u,g)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),m=new Ue(_,l,g);if(s.sparse!==void 0){let p=wu.SCALAR,v=yr[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,T=new v(o[1],x,s.sparse.count*p),w=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new Ue(m.array.slice(),m.itemSize,m.normalized));for(let R=0,I=T.length;R<I;R++){let M=T[R];if(m.setX(M,w[R*l]),l>=2&&m.setY(M,w[R*l+1]),l>=3&&m.setZ(M,w[R*l+2]),l>=4&&m.setW(M,w[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=wp[d.magFilter]||fn,u.minFilter=wp[d.minFilter]||Xi,u.wrapS=Sp[d.wrapS]||ys,u.wrapT=Sp[d.wrapT]||ys,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Qt(_);m.needsUpdate=!0,d(m)}),t.load(ns.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),h.userData.mimeType=o.mimeType||rT(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new bi,en.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new an,en.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return qn}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let h=s[ft.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ue(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Xt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,bt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Lt);let u=r.alphaMode||Su.OPAQUE;if(u===Su.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Su.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==We&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==We&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==We){let h=r.emissiveFactor;a.emissive=new ue().setRGB(h[0],h[1],h[2],Xt)}return r.emissiveTexture!==void 0&&o!==We&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,bt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ss(h,r),t.associations.set(h,{materials:e}),r.extensions&&bs(s,h,r),h})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return bp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=sT(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=bp(new je,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?tT(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let _=u[f],m=o[f],p,v=c[f];if(m.mode===Fn.TRIANGLES||m.mode===Fn.TRIANGLE_STRIP||m.mode===Fn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ji(_,v):new H(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Fn.TRIANGLE_STRIP?p.geometry=Tu(p.geometry,Ka):m.mode===Fn.TRIANGLE_FAN&&(p.geometry=Tu(p.geometry,vo));else if(m.mode===Fn.LINES)p=new An(_,v);else if(m.mode===Fn.LINE_STRIP)p=new Zi(_,v);else if(m.mode===Fn.LINE_LOOP)p=new Ba(_,v);else if(m.mode===Fn.POINTS)p=new $i(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&iT(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ss(p,r),m.extensions&&bs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&bs(s,h[0],r),h[0];let d=new Me;r.extensions&&bs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Ut(ht.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new pr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ss(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Be;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ni(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],_=f.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],_=h[3],m=h[4],p=[];for(let v=0,x=d.length;v<x;v++){let y=d[v],T=f[v],w=g[v],R=_[v],I=m[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=i._createAnimationTracks(y,T,w,R,I);if(M)for(let S=0;S<M.length;S++)p.push(M[S])}return new Wa(r,void 0,p)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,oT)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new oo:c.length>1?u=new Me:c.length===1?u=c[0]:u=new pt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ss(u,r),r.extensions&&bs(i,u,r),r.matrix!==void 0){let h=new Be;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Me;i.name&&(r.name=s.createUniqueName(i.name)),ss(r,i),i.extensions&&bs(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof en||d instanceof Qt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];is[r.path]===is.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(is[r.path]){case is.weights:c=Ri;break;case is.rotation:c=ii;break;case is.position:case is.scale:c=Ai;break;default:i.itemSize===1?c=Ri:c=Ai;break}let u=s.interpolation!==void 0?eT[s.interpolation]:Ms,h=this._getArrayFromAccessor(i);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+is[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=$u(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof ii?ju:sl;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function mm(n,e,t){var i,s;let r=n.parser.json,o=(i=r.nodes)==null?void 0:i[e];if(o==null)return console.warn(`extractPrimitivesInternal: Attempt to use nodes[${e}] of glTF but the node doesn't exist`),null;let a=o.mesh;if(a==null)return null;let l=(s=r.meshes)==null?void 0:s[a];if(l==null)return console.warn(`extractPrimitivesInternal: Attempt to use meshes[${a}] of glTF but the mesh doesn't exist`),null;let c=l.primitives.length,u=[];return t.traverse(h=>{u.length<c&&h.isMesh&&u.push(h)}),u}function Pp(n,e){return xt(this,null,function*(){let t=yield n.parser.getDependency("node",e);return mm(n,e,t)})}function Lp(n){return xt(this,null,function*(){let e=yield n.parser.getDependencies("node"),t=new Map;return e.forEach((i,s)=>{let r=mm(n,s,i);r!=null&&t.set(s,r)}),t})}function gm(n){return Math.max(Math.min(n,1),0)}function wm(n){return n.invert?n.invert():n.inverse(),n}function gh(n,e){return n.matrixWorld.decompose(ST,e,bT),e}function ul(n){return[Math.atan2(-n.z,n.x),Math.atan2(n.y,Math.sqrt(n.x*n.x+n.z*n.z))]}function Yp(n){let e=Math.round(n/2/Math.PI);return n-2*Math.PI*e}function HT(n,e){return typeof n!="string"||n===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(n)&&(e=e.replace(/(^https?:\/\/[^/]+).*/i,"$1")),/^(https?:)?\/\//i.test(n)||/^data:.*,.*$/i.test(n)||/^blob:.*$/i.test(n)?n:e+n)}function XT(n,e){parseInt("160",10)>=152?n.colorSpace=e:n.encoding=WT[e]}function nh(n){return parseInt("160",10)>=152?n.colorSpace:$T[n.encoding]}function Er(n){return Math.pow(n,2.2)}function rm(n,e){return e.set(n.elements[12],n.elements[13],n.elements[14])}function hw(n,e){return n.decompose(cw,e,uw),e}function gl(n){return n.invert?n.invert():n.inverse(),n}function vw(n,e){let t=[n],i=n.parent;for(;i!==null;)t.unshift(i),i=i.parent;t.forEach(s=>{e(s)})}function qw(n,e,t){let i=e.elements;n.copy(e),t&&(n.elements[12]=i[0]*t.x+i[4]*t.y+i[8]*t.z+i[12],n.elements[13]=i[1]*t.x+i[5]*t.y+i[9]*t.z+i[13],n.elements[14]=i[2]*t.x+i[6]*t.y+i[10]*t.z+i[14])}function jw(n){return n.invert?n.invert():n.getInverse(Yw.copy(n)),n}function Kw(n,e){return n.matrixWorld.decompose($w,e,Jw),e}function eS(n,e){let t=[],i=n;for(;i!==null;)t.unshift(i),i=i.parent;t.forEach(s=>{e(s)})}function vh(n,e){n.children.forEach(t=>{e(t)||vh(t,e)})}function tS(n){var e;let t=new Map;for(let i of n){let s=i;do{let r=((e=t.get(s))!=null?e:0)+1;if(r===n.size)return s;t.set(s,r),s=s.parent}while(s!==null)}return null}function oS(n){let e=new Set;return n.traverse(t=>{if(!t.isMesh)return;let i=t;e.add(i)}),e}function fm(n,e,t){if(e.size===1){let o=e.values().next().value;if(o.weight===1)return n[o.index]}let i=new Float32Array(n[0].count*3),s=0;if(t)s=1;else for(let o of e)s+=o.weight;for(let o of e){let a=n[o.index],l=o.weight/s;for(let c=0;c<a.count;c++)i[c*3+0]+=a.getX(c)*l,i[c*3+1]+=a.getY(c)*l,i[c*3+2]+=a.getZ(c)*l}return new Ue(i,3)}function aS(n){var e;let t=oS(n.scene),i=new Map,s=(e=n.expressionManager)==null?void 0:e.expressionMap;if(s!=null)for(let[r,o]of Object.entries(s)){let a=new Set;for(let l of o.binds)if(l instanceof ml){if(l.weight!==0)for(let c of l.primitives){let u=i.get(c);u==null&&(u=new Map,i.set(c,u));let h=u.get(r);h==null&&(h=new Set,u.set(r,h)),h.add(l)}a.add(l)}for(let l of a)o.deleteBind(l)}for(let r of t){let o=i.get(r);if(o==null)continue;let a=r.geometry.morphAttributes;r.geometry.morphAttributes={};let l=r.geometry.clone();r.geometry=l;let c=l.morphTargetsRelative,u=a.position!=null,h=a.normal!=null,d={},f={},g=[];if(u||h){u&&(d.position=[]),h&&(d.normal=[]);let _=0;for(let[m,p]of o)u&&(d.position[_]=fm(a.position,p,c)),h&&(d.normal[_]=fm(a.normal,p,c)),s==null||s[m].addBind(new ml({index:_,weight:1,primitives:[r]})),f[m]=_,g.push(0),_++}l.morphAttributes=d,r.morphTargetDictionary=f,r.morphTargetInfluences=g}}function _l(n,e,t){if(n.getComponent)return n.getComponent(e,t);{let i=n.array[e*n.itemSize+t];return n.normalized&&(i=ht.denormalize(i,n.array)),i}}function km(n,e,t,i){n.setComponent?n.setComponent(e,t,i):(n.normalized&&(i=ht.normalize(i,n.array)),n.array[e*n.itemSize+t]=i)}function lS(n){var e;let t=cS(n),i=new Set;for(let h of t)i.has(h.geometry)&&(h.geometry=mS(h.geometry)),i.add(h.geometry);let s=new Map;for(let h of i){let d=h.getAttribute("skinIndex"),f=(e=s.get(d))!=null?e:new Map;s.set(d,f);let g=h.getAttribute("skinWeight"),_=uS(d,g);f.set(g,_)}let r=new Map;for(let h of t){let d=hS(h,s);r.set(h,d)}let o=[];for(let[h,d]of r){let f=!1;for(let g of o)if(dS(d,g.boneInverseMap)){f=!0,g.meshes.add(h);for(let[m,p]of d)g.boneInverseMap.set(m,p);break}f||o.push({boneInverseMap:d,meshes:new Set([h])})}let a=new Map,l=new fh,c=new fh,u=new fh;for(let h of o){let{boneInverseMap:d,meshes:f}=h,g=Array.from(d.keys()),_=Array.from(d.values()),m=new ni(g,_),p=c.getOrCreate(m);for(let v of f){let x=v.geometry.getAttribute("skinIndex"),y=l.getOrCreate(x),T=v.skeleton.bones,w=T.map(M=>u.getOrCreate(M)).join(","),R=`${y};${p};${w}`,I=a.get(R);I==null&&(I=x.clone(),fS(I,T,g),a.set(R,I)),v.geometry.setAttribute("skinIndex",I)}for(let v of f)v.bind(m,new Be)}}function cS(n){let e=new Set;return n.traverse(t=>{if(!t.isSkinnedMesh)return;let i=t;e.add(i)}),e}function uS(n,e){let t=new Set;for(let i=0;i<n.count;i++)for(let s=0;s<n.itemSize;s++){let r=_l(n,i,s);_l(e,i,s)!==0&&t.add(r)}return t}function hS(n,e){let t=new Map,i=n.skeleton,s=n.geometry,r=s.getAttribute("skinIndex"),o=s.getAttribute("skinWeight"),a=e.get(r),l=a==null?void 0:a.get(o);if(!l)throw new Error("Unreachable. attributeUsedIndexSetMap does not know the skin index attribute or the skin weight attribute.");for(let c of l)t.set(i.bones[c],i.boneInverses[c]);return t}function dS(n,e){for(let[t,i]of n.entries()){let s=e.get(t);if(s!=null&&!pS(i,s))return!1}return!0}function fS(n,e,t){let i=new Map;for(let r of e)i.set(r,i.size);let s=new Map;for(let[r,o]of t.entries()){let a=i.get(o);s.set(a,r)}for(let r=0;r<n.count;r++)for(let o=0;o<n.itemSize;o++){let a=_l(n,r,o),l=s.get(a);km(n,r,o,l)}n.needsUpdate=!0}function pS(n,e,t){if(t=t||1e-4,n.elements.length!=e.elements.length)return!1;for(let i=0,s=n.elements.length;i<s;i++)if(Math.abs(n.elements[i]-e.elements[i])>t)return!1;return!0}function mS(n){var e,t,i,s;let r=new je;r.name=n.name,r.setIndex(n.index);for(let[o,a]of Object.entries(n.attributes))r.setAttribute(o,a);for(let[o,a]of Object.entries(n.morphAttributes)){let l=o;r.morphAttributes[l]=a.concat()}r.morphTargetsRelative=n.morphTargetsRelative,r.groups=[];for(let o of n.groups)r.addGroup(o.start,o.count,o.materialIndex);return r.boundingSphere=(t=(e=n.boundingSphere)==null?void 0:e.clone())!=null?t:null,r.boundingBox=(s=(i=n.boundingBox)==null?void 0:i.clone())!=null?s:null,r.drawRange.start=n.drawRange.start,r.drawRange.count=n.drawRange.count,r.userData=n.userData,r}function pm(n){if(Object.values(n).forEach(e=>{e!=null&&e.isTexture&&e.dispose()}),n.isShaderMaterial){let e=n.uniforms;e&&Object.values(e).forEach(t=>{let i=t.value;i!=null&&i.isTexture&&i.dispose()})}n.dispose()}function gS(n){let e=n.geometry;e&&e.dispose();let t=n.skeleton;t&&t.dispose();let i=n.material;i&&(Array.isArray(i)?i.forEach(s=>pm(s)):i&&pm(i))}function _S(n){n.traverse(gS)}function xS(n,e){var t,i;console.warn("VRMUtils.removeUnnecessaryJoints: removeUnnecessaryJoints is deprecated. Use combineSkeletons instead. combineSkeletons contributes more to the performance improvement. This function will be removed in the next major version.");let s=(t=e==null?void 0:e.experimentalSameBoneCounts)!=null?t:!1,r=[];n.traverse(l=>{l.type==="SkinnedMesh"&&r.push(l)});let o=new Map,a=0;for(let l of r){let u=l.geometry.getAttribute("skinIndex");if(o.has(u))continue;let h=new Map,d=new Map;for(let f=0;f<u.count;f++)for(let g=0;g<u.itemSize;g++){let _=_l(u,f,g),m=h.get(_);m==null&&(m=h.size,h.set(_,m),d.set(m,_)),km(u,f,g,m)}u.needsUpdate=!0,o.set(u,d),a=Math.max(a,h.size)}for(let l of r){let u=l.geometry.getAttribute("skinIndex"),h=o.get(u),d=[],f=[],g=s?a:h.size;for(let m=0;m<g;m++){let p=(i=h.get(m))!=null?i:0;d.push(l.skeleton.bones[p]),f.push(l.skeleton.boneInverses[p])}let _=new ni(d,f);l.bind(_,new Be)}}function vS(n,e){let t=n.position.count,i=new Array(t),s=0,r=e.array;for(let o=0;o<r.length;o++){let a=r[o];i[a]||(i[a]=!0,s++)}return{isVertexUsed:i,vertexCount:t,verticesUsed:s}}function yS(n){let e=[],t=[],i=0;for(let s=0;s<n.length;s++)if(n[s]){let r=i++;e[s]=r,t[r]=s}return{originalIndexNewIndexMap:e,newIndexOriginalIndexMap:t}}function MS(n,e){var t,i,s,r;e.name=n.name,e.morphTargetsRelative=n.morphTargetsRelative,n.groups.forEach(o=>{e.addGroup(o.start,o.count,o.materialIndex)}),e.boundingBox=(i=(t=n.boundingBox)==null?void 0:t.clone())!=null?i:null,e.boundingSphere=(r=(s=n.boundingSphere)==null?void 0:s.clone())!=null?r:null,e.setDrawRange(n.drawRange.start,n.drawRange.count),e.userData=n.userData}function ES(n,e,t){let i=e.array,s=new i.constructor(i.length);for(let r=0;r<i.length;r++){let o=i[r];s[r]=t[o]}n.setIndex(new Ue(s,e.itemSize,e.normalized))}function xl(n,e,t){let i=n.constructor,s=new i(e.length*t),r=!0;for(let o=0;o<e.length;o++){let l=e[o]*t,c=o*t;for(let u=0;u<t;u++){let h=n[l+u];s[c+u]=h,r=r&&h===0}}return[s,r]}function TS(n){var e;let t=new Map,i=[];for(let[s,r]of Object.entries(n))if(r.isInterleavedBufferAttribute){let o=r,a=o.data,l=(e=t.get(a))!=null?e:[];t.set(a,l),l.push([s,o])}else{let o=r;i.push([s,o])}return[t,i]}function wS(n,e,t){let[i,s]=TS(e);for(let[r,o]of i){let a=r.array,{stride:l}=r,[c,u]=xl(a,t,l),h=new wi(c,l);h.setUsage(r.usage);for(let[d,f]of o){let{itemSize:g,offset:_,normalized:m}=f,p=new ti(h,g,_,m);n.setAttribute(d,p)}}for(let[r,o]of s){let a=o.array,{itemSize:l,normalized:c}=o,[u,h]=xl(a,t,l);n.setAttribute(r,new Ue(u,l,c))}}function SS(n){var e;let t=new Map,i=[];for(let[s,r]of Object.entries(n)){let o=s;for(let a=0;a<r.length;a++){let l=r[a];if(l.isInterleavedBufferAttribute){let c=l,u=c.data,h=(e=t.get(u))!=null?e:[];t.set(u,h),h.push([o,a,c])}else{let c=l;i.push([o,a,c])}}}return[t,i]}function bS(n,e,t){var i,s;let r=!0,[o,a]=SS(e),l={};for(let[c,u]of o){let h=c.array,{stride:d}=c,[f,g]=xl(h,t,d);r=r&&g;let _=new wi(f,d);_.setUsage(c.usage);for(let[m,p,v]of u){let{itemSize:x,offset:y,normalized:T}=v,w=new ti(_,x,y,T);(i=l[m])!=null||(l[m]=[]),l[m][p]=w}}for(let[c,u,h]of a){let d=h,f=d.array,{itemSize:g,normalized:_}=d,[m,p]=xl(f,t,g);r=r&&p,(s=l[c])!=null||(l[c]=[]),l[c][u]=new Ue(m,g,_)}n.morphAttributes=r?{}:l}function RS(n){let e=new Map;n.traverse(t=>{if(!t.isMesh)return;let i=t,s=i.geometry,r=s.index;if(r==null)return;let o=e.get(s);if(o!=null){i.geometry=o;return}let{isVertexUsed:a,vertexCount:l,verticesUsed:c}=vS(s.attributes,r);if(c===l)return;let{originalIndexNewIndexMap:u,newIndexOriginalIndexMap:h}=yS(a),d=new je;MS(s,d),e.set(s,d),ES(d,r,u),wS(d,s.attributes,h),bS(d,s.morphAttributes,h),i.geometry=d}),Array.from(e.keys()).forEach(t=>{t.dispose()})}function AS(n){var e;((e=n.meta)==null?void 0:e.metaVersion)==="0"&&(n.scene.rotation.y=Math.PI)}var rl,xt,Cp,ph,Ip,wo,lT,cT,xm,Up,ml,Np,ym,Dp,uT,Em,hT,yh,Hp,dT,fT,Op,Bp,pT,Fp,Ku,mT,Rs,As,mh,Qu,gT,_T,kp,zp,xT,vT,Vp,yT,Gp,MT,ol,Wp,So,Xp,qp,ET,TT,wT,ST,bT,jp,RT,AT,CT,PT,eh,Zp,LT,th,Rm,IT,UT,si,Mr,kn,hl,_h,$p,NT,al,DT,OT,BT,FT,kT,zT,Jp,VT,GT,Kp,Qp,Ls,WT,qT,YT,jT,ZT,em,$T,JT,KT,Cm,QT,ew,Pm,tw,nw,iw,sw,tm,rw,ow,nm,ri,im,aw,lw,sm,rs,ih,cw,uw,Mh,dw,fw,pw,mw,gw,_w,xw,yw,Mw,Ew,Tw,ww,Sw,bw,Rw,Aw,Lm,Cw,ll,Eh,sh,Cs,Im,rh,om,Um,Pw,Nm,oi,Lw,Iw,Uw,Nw,oh,Dw,Hw,Ow,Bw,Fw,kw,ah,Th,zw,Dm,fl,gn,Vw,Gw,Hm,jn,Ww,am,Om,Ze,Xw,lm,cm,lh,ch,Yw,Zw,$w,Jw,uh,Tr,bo,cl,hh,um,Ro,Ps,Qw,hm,dm,dh,nS,iS,sS,Bm,rS,Fm,fh,Pi,zm=Vn(()=>{be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();be();rl=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),xt=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),Cp=class extends pt{constructor(n){super(),this.weight=0,this.isBinary=!1,this.overrideBlink="none",this.overrideLookAt="none",this.overrideMouth="none",this._binds=[],this.name=`VRMExpression_${n}`,this.expressionName=n,this.type="VRMExpression",this.visible=!1}get binds(){return this._binds}get overrideBlinkAmount(){return this.overrideBlink==="block"?0<this.outputWeight?1:0:this.overrideBlink==="blend"?this.outputWeight:0}get overrideLookAtAmount(){return this.overrideLookAt==="block"?0<this.outputWeight?1:0:this.overrideLookAt==="blend"?this.outputWeight:0}get overrideMouthAmount(){return this.overrideMouth==="block"?0<this.outputWeight?1:0:this.overrideMouth==="blend"?this.outputWeight:0}get outputWeight(){return this.isBinary?this.weight>.5?1:0:this.weight}addBind(n){this._binds.push(n)}deleteBind(n){let e=this._binds.indexOf(n);e>=0&&this._binds.splice(e,1)}applyWeight(n){var e;let t=this.outputWeight;t*=(e=n==null?void 0:n.multiplier)!=null?e:1,this.isBinary&&t<1&&(t=0),this._binds.forEach(i=>i.applyWeight(t))}clearAppliedWeight(){this._binds.forEach(n=>n.clearAppliedWeight())}};ph={Aa:"aa",Ih:"ih",Ou:"ou",Ee:"ee",Oh:"oh",Blink:"blink",Happy:"happy",Angry:"angry",Sad:"sad",Relaxed:"relaxed",LookUp:"lookUp",Surprised:"surprised",LookDown:"lookDown",LookLeft:"lookLeft",LookRight:"lookRight",BlinkLeft:"blinkLeft",BlinkRight:"blinkRight",Neutral:"neutral"};Ip=class _m{constructor(){this.blinkExpressionNames=["blink","blinkLeft","blinkRight"],this.lookAtExpressionNames=["lookLeft","lookRight","lookUp","lookDown"],this.mouthExpressionNames=["aa","ee","ih","oh","ou"],this._expressions=[],this._expressionMap={}}get expressions(){return this._expressions.concat()}get expressionMap(){return Object.assign({},this._expressionMap)}get presetExpressionMap(){let e={},t=new Set(Object.values(ph));return Object.entries(this._expressionMap).forEach(([i,s])=>{t.has(i)&&(e[i]=s)}),e}get customExpressionMap(){let e={},t=new Set(Object.values(ph));return Object.entries(this._expressionMap).forEach(([i,s])=>{t.has(i)||(e[i]=s)}),e}copy(e){return this._expressions.concat().forEach(i=>{this.unregisterExpression(i)}),e._expressions.forEach(i=>{this.registerExpression(i)}),this.blinkExpressionNames=e.blinkExpressionNames.concat(),this.lookAtExpressionNames=e.lookAtExpressionNames.concat(),this.mouthExpressionNames=e.mouthExpressionNames.concat(),this}clone(){return new _m().copy(this)}getExpression(e){var t;return(t=this._expressionMap[e])!=null?t:null}registerExpression(e){this._expressions.push(e),this._expressionMap[e.expressionName]=e}unregisterExpression(e){let t=this._expressions.indexOf(e);t===-1&&console.warn("VRMExpressionManager: The specified expressions is not registered"),this._expressions.splice(t,1),delete this._expressionMap[e.expressionName]}getValue(e){var t;let i=this.getExpression(e);return(t=i==null?void 0:i.weight)!=null?t:null}setValue(e,t){let i=this.getExpression(e);i&&(i.weight=gm(t))}resetValues(){this._expressions.forEach(e=>{e.weight=0})}getExpressionTrackName(e){let t=this.getExpression(e);return t?`${t.name}.weight`:null}update(){let e=this._calculateWeightMultipliers();this._expressions.forEach(t=>{t.clearAppliedWeight()}),this._expressions.forEach(t=>{let i=1,s=t.expressionName;this.blinkExpressionNames.indexOf(s)!==-1&&(i*=e.blink),this.lookAtExpressionNames.indexOf(s)!==-1&&(i*=e.lookAt),this.mouthExpressionNames.indexOf(s)!==-1&&(i*=e.mouth),t.applyWeight({multiplier:i})})}_calculateWeightMultipliers(){let e=1,t=1,i=1;return this._expressions.forEach(s=>{e-=s.overrideBlinkAmount,t-=s.overrideLookAtAmount,i-=s.overrideMouthAmount}),e=Math.max(0,e),t=Math.max(0,t),i=Math.max(0,i),{blink:e,lookAt:t,mouth:i}}},wo={Color:"color",EmissionColor:"emissionColor",ShadeColor:"shadeColor",MatcapColor:"matcapColor",RimColor:"rimColor",OutlineColor:"outlineColor"},lT={_Color:wo.Color,_EmissionColor:wo.EmissionColor,_ShadeColor:wo.ShadeColor,_RimColor:wo.RimColor,_OutlineColor:wo.OutlineColor},cT=new ue,xm=class vm{constructor({material:e,type:t,targetValue:i,targetAlpha:s}){this.material=e,this.type=t,this.targetValue=i,this.targetAlpha=s!=null?s:1;let r=this._initColorBindState(),o=this._initAlphaBindState();this._state={color:r,alpha:o}}applyWeight(e){let{color:t,alpha:i}=this._state;if(t!=null){let{propertyName:s,deltaValue:r}=t,o=this.material[s];o!=null&&o.add(cT.copy(r).multiplyScalar(e))}if(i!=null){let{propertyName:s,deltaValue:r}=i;this.material[s]!=null&&(this.material[s]+=r*e)}}clearAppliedWeight(){let{color:e,alpha:t}=this._state;if(e!=null){let{propertyName:i,initialValue:s}=e,r=this.material[i];r!=null&&r.copy(s)}if(t!=null){let{propertyName:i,initialValue:s}=t;this.material[i]!=null&&(this.material[i]=s)}}_initColorBindState(){var e,t,i;let{material:s,type:r,targetValue:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a==null?void 0:a[r])==null?void 0:e[0])!=null?t:null;if(l==null)return console.warn(`Tried to add a material color bind to the material ${(i=s.name)!=null?i:"(no name)"}, the type ${r} but the material or the type is not supported.`),null;let u=s[l].clone(),h=new ue(o.r-u.r,o.g-u.g,o.b-u.b);return{propertyName:l,initialValue:u,deltaValue:h}}_initAlphaBindState(){var e,t,i;let{material:s,type:r,targetAlpha:o}=this,a=this._getPropertyNameMap(),l=(t=(e=a==null?void 0:a[r])==null?void 0:e[1])!=null?t:null;if(l==null&&o!==1)return console.warn(`Tried to add a material alpha bind to the material ${(i=s.name)!=null?i:"(no name)"}, the type ${r} but the material or the type does not support alpha.`),null;if(l==null)return null;let c=s[l],u=o-c;return{propertyName:l,initialValue:c,deltaValue:u}}_getPropertyNameMap(){var e,t;return(t=(e=Object.entries(vm._propertyNameMapMap).find(([i])=>this.material[i]===!0))==null?void 0:e[1])!=null?t:null}};xm._propertyNameMapMap={isMeshStandardMaterial:{color:["color","opacity"],emissionColor:["emissive",null]},isMeshBasicMaterial:{color:["color","opacity"]},isMToonMaterial:{color:["color","opacity"],emissionColor:["emissive",null],outlineColor:["outlineColorFactor",null],matcapColor:["matcapFactor",null],rimColor:["parametricRimColorFactor",null],shadeColor:["shadeColorFactor",null]}};Up=xm,ml=class{constructor({primitives:n,index:e,weight:t}){this.primitives=n,this.index=e,this.weight=t}applyWeight(n){this.primitives.forEach(e=>{var t;((t=e.morphTargetInfluences)==null?void 0:t[this.index])!=null&&(e.morphTargetInfluences[this.index]+=this.weight*n)})}clearAppliedWeight(){this.primitives.forEach(n=>{var e;((e=n.morphTargetInfluences)==null?void 0:e[this.index])!=null&&(n.morphTargetInfluences[this.index]=0)})}},Np=new ie,ym=class Mm{constructor({material:e,scale:t,offset:i}){var s,r;this.material=e,this.scale=t,this.offset=i;let o=(s=Object.entries(Mm._propertyNamesMap).find(([a])=>e[a]===!0))==null?void 0:s[1];o==null?(console.warn(`Tried to add a texture transform bind to the material ${(r=e.name)!=null?r:"(no name)"} but the material is not supported.`),this._properties=[]):(this._properties=[],o.forEach(a=>{var l;let c=(l=e[a])==null?void 0:l.clone();if(!c)return null;e[a]=c;let u=c.offset.clone(),h=c.repeat.clone(),d=i.clone().sub(u),f=t.clone().sub(h);this._properties.push({name:a,initialOffset:u,deltaOffset:d,initialScale:h,deltaScale:f})}))}applyWeight(e){this._properties.forEach(t=>{let i=this.material[t.name];i!==void 0&&(i.offset.add(Np.copy(t.deltaOffset).multiplyScalar(e)),i.repeat.add(Np.copy(t.deltaScale).multiplyScalar(e)))})}clearAppliedWeight(){this._properties.forEach(e=>{let t=this.material[e.name];t!==void 0&&(t.offset.copy(e.initialOffset),t.repeat.copy(e.initialScale))})}};ym._propertyNamesMap={isMeshStandardMaterial:["map","emissiveMap","bumpMap","normalMap","displacementMap","roughnessMap","metalnessMap","alphaMap"],isMeshBasicMaterial:["map","specularMap","alphaMap"],isMToonMaterial:["map","normalMap","emissiveMap","shadeMultiplyTexture","rimMultiplyTexture","outlineWidthMultiplyTexture","uvAnimationMaskTexture"]};Dp=ym,uT=new Set(["1.0","1.0-beta"]),Em=class Tm{get name(){return"VRMExpressionLoaderPlugin"}constructor(e){this.parser=e}afterRoot(e){return xt(this,null,function*(){e.userData.vrmExpressionManager=yield this._import(e)})}_import(e){return xt(this,null,function*(){let t=yield this._v1Import(e);if(t)return t;let i=yield this._v0Import(e);return i||null})}_v1Import(e){return xt(this,null,function*(){var t,i;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(i=s.extensions)==null?void 0:i.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!uT.has(a))return console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.expressions;if(!l)return null;let c=new Set(Object.values(ph)),u=new Map;l.preset!=null&&Object.entries(l.preset).forEach(([d,f])=>{if(f!=null){if(!c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${d}" detected. Ignoring the expression`);return}u.set(d,f)}}),l.custom!=null&&Object.entries(l.custom).forEach(([d,f])=>{if(c.has(d)){console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${d}". Ignoring the expression`);return}u.set(d,f)});let h=new Ip;return yield Promise.all(Array.from(u.entries()).map(d=>xt(this,[d],function*([f,g]){var _,m,p,v,x,y,T;let w=new Cp(f);if(e.scene.add(w),w.isBinary=(_=g.isBinary)!=null?_:!1,w.overrideBlink=(m=g.overrideBlink)!=null?m:"none",w.overrideLookAt=(p=g.overrideLookAt)!=null?p:"none",w.overrideMouth=(v=g.overrideMouth)!=null?v:"none",(x=g.morphTargetBinds)==null||x.forEach(R=>xt(this,null,function*(){var I;if(R.node===void 0||R.index===void 0)return;let M=yield Pp(e,R.node),S=R.index;if(!M.every(L=>Array.isArray(L.morphTargetInfluences)&&S<L.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${g.name} attempts to index morph #${S} but not found.`);return}w.addBind(new ml({primitives:M,index:S,weight:(I=R.weight)!=null?I:1}))})),g.materialColorBinds||g.textureTransformBinds){let R=[];e.scene.traverse(I=>{let M=I.material;M&&(Array.isArray(M)?R.push(...M):R.push(M))}),(y=g.materialColorBinds)==null||y.forEach(I=>xt(this,null,function*(){R.filter(S=>{var L;let B=(L=this.parser.associations.get(S))==null?void 0:L.materials;return I.material===B}).forEach(S=>{w.addBind(new Up({material:S,type:I.type,targetValue:new ue().fromArray(I.targetValue),targetAlpha:I.targetValue[3]}))})})),(T=g.textureTransformBinds)==null||T.forEach(I=>xt(this,null,function*(){R.filter(S=>{var L;let B=(L=this.parser.associations.get(S))==null?void 0:L.materials;return I.material===B}).forEach(S=>{var L,B;w.addBind(new Dp({material:S,offset:new ie().fromArray((L=I.offset)!=null?L:[0,0]),scale:new ie().fromArray((B=I.scale)!=null?B:[1,1])}))})}))}h.registerExpression(w)}))),h})}_v0Import(e){return xt(this,null,function*(){var t;let i=this.parser.json,s=(t=i.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.blendShapeMaster;if(!r)return null;let o=new Ip,a=r.blendShapeGroups;if(!a)return o;let l=new Set;return yield Promise.all(a.map(c=>xt(this,null,function*(){var u;let h=c.presetName,d=h!=null&&Tm.v0v1PresetNameMap[h]||null,f=d!=null?d:c.name;if(f==null){console.warn("VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression");return}if(l.has(f)){console.warn(`VRMExpressionLoaderPlugin: An expression preset ${h} has duplicated entries. Ignoring the expression`);return}l.add(f);let g=new Cp(f);e.scene.add(g),g.isBinary=(u=c.isBinary)!=null?u:!1,c.binds&&c.binds.forEach(m=>xt(this,null,function*(){var p;if(m.mesh===void 0||m.index===void 0)return;let v=[];if((p=i.nodes)==null||p.forEach((y,T)=>{y.mesh===m.mesh&&v.push(T)}),v.length===0){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to bind a morph target to the mesh #${m.mesh} but the mesh is not found or not used in the scene. Ignoring the bind.`);return}let x=m.index;yield Promise.all(v.map(y=>xt(this,null,function*(){var T;let w=yield Pp(e,y);if(!w.every(R=>Array.isArray(R.morphTargetInfluences)&&x<R.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to index ${x}th morph but not found.`);return}g.addBind(new ml({primitives:w,index:x,weight:.01*((T=m.weight)!=null?T:100)}))})))}));let _=c.materialValues;_&&_.length!==0&&_.forEach(m=>{if(m.materialName===void 0||m.propertyName===void 0||m.targetValue===void 0)return;let p=[];e.scene.traverse(x=>{if(x.material){let y=x.material;Array.isArray(y)?p.push(...y.filter(T=>(T.name===m.materialName||T.name===m.materialName+" (Outline)")&&p.indexOf(T)===-1)):y.name===m.materialName&&p.indexOf(y)===-1&&p.push(y)}});let v=m.propertyName;p.forEach(x=>{if(v==="_MainTex_ST"){let T=new ie(m.targetValue[0],m.targetValue[1]),w=new ie(m.targetValue[2],m.targetValue[3]);w.y=1-w.y-T.y,g.addBind(new Dp({material:x,scale:T,offset:w}));return}let y=lT[v];if(y){g.addBind(new Up({material:x,type:y,targetValue:new ue().fromArray(m.targetValue),targetAlpha:m.targetValue[3]}));return}console.warn(v+" is not supported")})}),o.registerExpression(g)}))),o})}};Em.v0v1PresetNameMap={a:"aa",e:"ee",i:"ih",o:"oh",u:"ou",blink:"blink",joy:"happy",angry:"angry",sorrow:"sad",fun:"relaxed",lookup:"lookUp",lookdown:"lookDown",lookleft:"lookLeft",lookright:"lookRight",blink_l:"blinkLeft",blink_r:"blinkRight",neutral:"neutral"};hT=Em,yh=class wr{constructor(e,t){this._firstPersonOnlyLayer=wr.DEFAULT_FIRSTPERSON_ONLY_LAYER,this._thirdPersonOnlyLayer=wr.DEFAULT_THIRDPERSON_ONLY_LAYER,this._initializedLayers=!1,this.humanoid=e,this.meshAnnotations=t}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMFirstPerson: humanoid must be same in order to copy");return this.meshAnnotations=e.meshAnnotations.map(t=>({meshes:t.meshes.concat(),type:t.type})),this}clone(){return new wr(this.humanoid,this.meshAnnotations).copy(this)}get firstPersonOnlyLayer(){return this._firstPersonOnlyLayer}get thirdPersonOnlyLayer(){return this._thirdPersonOnlyLayer}setup({firstPersonOnlyLayer:e=wr.DEFAULT_FIRSTPERSON_ONLY_LAYER,thirdPersonOnlyLayer:t=wr.DEFAULT_THIRDPERSON_ONLY_LAYER}={}){this._initializedLayers||(this._firstPersonOnlyLayer=e,this._thirdPersonOnlyLayer=t,this.meshAnnotations.forEach(i=>{i.meshes.forEach(s=>{i.type==="firstPersonOnly"?(s.layers.set(this._firstPersonOnlyLayer),s.traverse(r=>r.layers.set(this._firstPersonOnlyLayer))):i.type==="thirdPersonOnly"?(s.layers.set(this._thirdPersonOnlyLayer),s.traverse(r=>r.layers.set(this._thirdPersonOnlyLayer))):i.type==="auto"&&this._createHeadlessModel(s)})}),this._initializedLayers=!0)}_excludeTriangles(e,t,i,s){let r=0;if(t!=null&&t.length>0)for(let o=0;o<e.length;o+=3){let a=e[o],l=e[o+1],c=e[o+2],u=t[a],h=i[a];if(u[0]>0&&s.includes(h[0])||u[1]>0&&s.includes(h[1])||u[2]>0&&s.includes(h[2])||u[3]>0&&s.includes(h[3]))continue;let d=t[l],f=i[l];if(d[0]>0&&s.includes(f[0])||d[1]>0&&s.includes(f[1])||d[2]>0&&s.includes(f[2])||d[3]>0&&s.includes(f[3]))continue;let g=t[c],_=i[c];g[0]>0&&s.includes(_[0])||g[1]>0&&s.includes(_[1])||g[2]>0&&s.includes(_[2])||g[3]>0&&s.includes(_[3])||(e[r++]=a,e[r++]=l,e[r++]=c)}return r}_createErasedMesh(e,t){let i=new ji(e.geometry.clone(),e.material);i.name=`${e.name}(erase)`,i.frustumCulled=e.frustumCulled,i.layers.set(this._firstPersonOnlyLayer);let s=i.geometry,r=s.getAttribute("skinIndex"),o=r instanceof xo?[]:r.array,a=[];for(let _=0;_<o.length;_+=4)a.push([o[_],o[_+1],o[_+2],o[_+3]]);let l=s.getAttribute("skinWeight"),c=l instanceof xo?[]:l.array,u=[];for(let _=0;_<c.length;_+=4)u.push([c[_],c[_+1],c[_+2],c[_+3]]);let h=s.getIndex();if(!h)throw new Error("The geometry doesn't have an index buffer");let d=Array.from(h.array),f=this._excludeTriangles(d,u,a,t),g=[];for(let _=0;_<f;_++)g[_]=d[_];return s.setIndex(g),e.onBeforeRender&&(i.onBeforeRender=e.onBeforeRender),i.bind(new ni(e.skeleton.bones,e.skeleton.boneInverses),new Be),i}_createHeadlessModelForSkinnedMesh(e,t){let i=[];if(t.skeleton.bones.forEach((r,o)=>{this._isEraseTarget(r)&&i.push(o)}),!i.length){t.layers.enable(this._thirdPersonOnlyLayer),t.layers.enable(this._firstPersonOnlyLayer);return}t.layers.set(this._thirdPersonOnlyLayer);let s=this._createErasedMesh(t,i);e.add(s)}_createHeadlessModel(e){if(e.type==="Group")if(e.layers.set(this._thirdPersonOnlyLayer),this._isEraseTarget(e))e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer));else{let t=new Me;t.name=`_headless_${e.name}`,t.layers.set(this._firstPersonOnlyLayer),e.parent.add(t),e.children.filter(i=>i.type==="SkinnedMesh").forEach(i=>{let s=i;this._createHeadlessModelForSkinnedMesh(t,s)})}else if(e.type==="SkinnedMesh"){let t=e;this._createHeadlessModelForSkinnedMesh(e.parent,t)}else this._isEraseTarget(e)&&(e.layers.set(this._thirdPersonOnlyLayer),e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer)))}_isEraseTarget(e){return e===this.humanoid.getRawBoneNode("head")?!0:e.parent?this._isEraseTarget(e.parent):!1}};yh.DEFAULT_FIRSTPERSON_ONLY_LAYER=9;yh.DEFAULT_THIRDPERSON_ONLY_LAYER=10;Hp=yh,dT=new Set(["1.0","1.0-beta"]),fT=class{get name(){return"VRMFirstPersonLoaderPlugin"}constructor(n){this.parser=n}afterRoot(n){return xt(this,null,function*(){let e=n.userData.vrmHumanoid;if(e!==null){if(e===void 0)throw new Error("VRMFirstPersonLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");n.userData.vrmFirstPerson=yield this._import(n,e)}})}_import(n,e){return xt(this,null,function*(){if(e==null)return null;let t=yield this._v1Import(n,e);if(t)return t;let i=yield this._v0Import(n,e);return i||null})}_v1Import(n,e){return xt(this,null,function*(){var t,i;let s=this.parser.json;if(!(((t=s.extensionsUsed)==null?void 0:t.indexOf("VRMC_vrm"))!==-1))return null;let o=(i=s.extensions)==null?void 0:i.VRMC_vrm;if(!o)return null;let a=o.specVersion;if(!dT.has(a))return console.warn(`VRMFirstPersonLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.firstPerson,c=[],u=yield Lp(n);return Array.from(u.entries()).forEach(([h,d])=>{var f,g;let _=(f=l==null?void 0:l.meshAnnotations)==null?void 0:f.find(m=>m.node===h);c.push({meshes:d,type:(g=_==null?void 0:_.type)!=null?g:"auto"})}),new Hp(e,c)})}_v0Import(n,e){return xt(this,null,function*(){var t;let i=this.parser.json,s=(t=i.extensions)==null?void 0:t.VRM;if(!s)return null;let r=s.firstPerson;if(!r)return null;let o=[],a=yield Lp(n);return Array.from(a.entries()).forEach(([l,c])=>{let u=i.nodes[l],h=r.meshAnnotations?r.meshAnnotations.find(d=>d.mesh===u.mesh):void 0;o.push({meshes:c,type:this._convertV0FlagToV1Type(h==null?void 0:h.firstPersonFlag)})}),new Hp(e,o)})}_convertV0FlagToV1Type(n){return n==="FirstPersonOnly"?"firstPersonOnly":n==="ThirdPersonOnly"?"thirdPersonOnly":n==="Both"?"both":"auto"}},Op=new E,Bp=new E,pT=new Ee,Fp=class extends Me{constructor(n){super(),this.vrmHumanoid=n,this._boneAxesMap=new Map,Object.values(n.humanBones).forEach(e=>{let t=new $a(1);t.matrixAutoUpdate=!1,t.material.depthTest=!1,t.material.depthWrite=!1,this.add(t),this._boneAxesMap.set(e,t)})}dispose(){Array.from(this._boneAxesMap.values()).forEach(n=>{n.geometry.dispose(),n.material.dispose()})}updateMatrixWorld(n){Array.from(this._boneAxesMap.entries()).forEach(([e,t])=>{e.node.updateWorldMatrix(!0,!1),e.node.matrixWorld.decompose(Op,pT,Bp);let i=Op.set(.1,.1,.1).divide(Bp);t.matrix.copy(e.node.matrixWorld).scale(i)}),super.updateMatrixWorld(n)}},Ku=["hips","spine","chest","upperChest","neck","head","leftEye","rightEye","jaw","leftUpperLeg","leftLowerLeg","leftFoot","leftToes","rightUpperLeg","rightLowerLeg","rightFoot","rightToes","leftShoulder","leftUpperArm","leftLowerArm","leftHand","rightShoulder","rightUpperArm","rightLowerArm","rightHand","leftThumbMetacarpal","leftThumbProximal","leftThumbDistal","leftIndexProximal","leftIndexIntermediate","leftIndexDistal","leftMiddleProximal","leftMiddleIntermediate","leftMiddleDistal","leftRingProximal","leftRingIntermediate","leftRingDistal","leftLittleProximal","leftLittleIntermediate","leftLittleDistal","rightThumbMetacarpal","rightThumbProximal","rightThumbDistal","rightIndexProximal","rightIndexIntermediate","rightIndexDistal","rightMiddleProximal","rightMiddleIntermediate","rightMiddleDistal","rightRingProximal","rightRingIntermediate","rightRingDistal","rightLittleProximal","rightLittleIntermediate","rightLittleDistal"],mT={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck",leftEye:"head",rightEye:"head",jaw:"head",leftUpperLeg:"hips",leftLowerLeg:"leftUpperLeg",leftFoot:"leftLowerLeg",leftToes:"leftFoot",rightUpperLeg:"hips",rightLowerLeg:"rightUpperLeg",rightFoot:"rightLowerLeg",rightToes:"rightFoot",leftShoulder:"upperChest",leftUpperArm:"leftShoulder",leftLowerArm:"leftUpperArm",leftHand:"leftLowerArm",rightShoulder:"upperChest",rightUpperArm:"rightShoulder",rightLowerArm:"rightUpperArm",rightHand:"rightLowerArm",leftThumbMetacarpal:"leftHand",leftThumbProximal:"leftThumbMetacarpal",leftThumbDistal:"leftThumbProximal",leftIndexProximal:"leftHand",leftIndexIntermediate:"leftIndexProximal",leftIndexDistal:"leftIndexIntermediate",leftMiddleProximal:"leftHand",leftMiddleIntermediate:"leftMiddleProximal",leftMiddleDistal:"leftMiddleIntermediate",leftRingProximal:"leftHand",leftRingIntermediate:"leftRingProximal",leftRingDistal:"leftRingIntermediate",leftLittleProximal:"leftHand",leftLittleIntermediate:"leftLittleProximal",leftLittleDistal:"leftLittleIntermediate",rightThumbMetacarpal:"rightHand",rightThumbProximal:"rightThumbMetacarpal",rightThumbDistal:"rightThumbProximal",rightIndexProximal:"rightHand",rightIndexIntermediate:"rightIndexProximal",rightIndexDistal:"rightIndexIntermediate",rightMiddleProximal:"rightHand",rightMiddleIntermediate:"rightMiddleProximal",rightMiddleDistal:"rightMiddleIntermediate",rightRingProximal:"rightHand",rightRingIntermediate:"rightRingProximal",rightRingDistal:"rightRingIntermediate",rightLittleProximal:"rightHand",rightLittleIntermediate:"rightLittleProximal",rightLittleDistal:"rightLittleIntermediate"};Rs=new E,As=new Ee,mh=class{constructor(n){this.humanBones=n,this.restPose=this.getAbsolutePose()}getAbsolutePose(){let n={};return Object.keys(this.humanBones).forEach(e=>{let t=e,i=this.getBoneNode(t);i&&(Rs.copy(i.position),As.copy(i.quaternion),n[t]={position:Rs.toArray(),rotation:As.toArray()})}),n}getPose(){let n={};return Object.keys(this.humanBones).forEach(e=>{let t=e,i=this.getBoneNode(t);if(!i)return;Rs.set(0,0,0),As.identity();let s=this.restPose[t];s!=null&&s.position&&Rs.fromArray(s.position).negate(),s!=null&&s.rotation&&wm(As.fromArray(s.rotation)),Rs.add(i.position),As.premultiply(i.quaternion),n[t]={position:Rs.toArray(),rotation:As.toArray()}}),n}setPose(n){Object.entries(n).forEach(([e,t])=>{let i=e,s=this.getBoneNode(i);if(!s)return;let r=this.restPose[i];r&&(t!=null&&t.position&&(s.position.fromArray(t.position),r.position&&s.position.add(Rs.fromArray(r.position))),t!=null&&t.rotation&&(s.quaternion.fromArray(t.rotation),r.rotation&&s.quaternion.multiply(As.fromArray(r.rotation))))})}resetPose(){Object.entries(this.restPose).forEach(([n,e])=>{let t=this.getBoneNode(n);t&&(e!=null&&e.position&&t.position.fromArray(e.position),e!=null&&e.rotation&&t.quaternion.fromArray(e.rotation))})}getBone(n){var e;return(e=this.humanBones[n])!=null?e:void 0}getBoneNode(n){var e,t;return(t=(e=this.humanBones[n])==null?void 0:e.node)!=null?t:null}},Qu=new E,gT=new Ee,_T=new E,kp=class Sm extends mh{static _setupTransforms(e){let t=new pt;t.name="VRMHumanoidRig";let i={},s={},r={},o={};Ku.forEach(l=>{var c;let u=e.getBoneNode(l);if(u){let h=new E,d=new Ee;u.updateWorldMatrix(!0,!1),u.matrixWorld.decompose(h,d,Qu),i[l]=h,s[l]=d,r[l]=u.quaternion.clone();let f=new Ee;(c=u.parent)==null||c.matrixWorld.decompose(Qu,f,Qu),o[l]=f}});let a={};return Ku.forEach(l=>{var c;let u=e.getBoneNode(l);if(u){let h=i[l],d=l,f;for(;f==null&&(d=mT[d],d!=null);)f=i[d];let g=new pt;g.name="Normalized_"+u.name,(d?(c=a[d])==null?void 0:c.node:t).add(g),g.position.copy(h),f&&g.position.sub(f),a[l]={node:g}}}),{rigBones:a,root:t,parentWorldRotations:o,boneRotations:r}}constructor(e){let{rigBones:t,root:i,parentWorldRotations:s,boneRotations:r}=Sm._setupTransforms(e);super(t),this.original=e,this.root=i,this._parentWorldRotations=s,this._boneRotations=r}update(){Ku.forEach(e=>{let t=this.original.getBoneNode(e);if(t!=null){let i=this.getBoneNode(e),s=this._parentWorldRotations[e],r=gT.copy(s).invert(),o=this._boneRotations[e];if(t.quaternion.copy(i.quaternion).multiply(s).premultiply(r).multiply(o),e==="hips"){let a=i.getWorldPosition(_T);t.parent.updateWorldMatrix(!0,!1);let l=t.parent.matrixWorld,c=a.applyMatrix4(l.invert());t.position.copy(c)}}})}},zp=class bm{get restPose(){return console.warn("VRMHumanoid: restPose is deprecated. Use either rawRestPose or normalizedRestPose instead."),this.rawRestPose}get rawRestPose(){return this._rawHumanBones.restPose}get normalizedRestPose(){return this._normalizedHumanBones.restPose}get humanBones(){return this._rawHumanBones.humanBones}get rawHumanBones(){return this._rawHumanBones.humanBones}get normalizedHumanBones(){return this._normalizedHumanBones.humanBones}get normalizedHumanBonesRoot(){return this._normalizedHumanBones.root}constructor(e,t){var i;this.autoUpdateHumanBones=(i=t==null?void 0:t.autoUpdateHumanBones)!=null?i:!0,this._rawHumanBones=new mh(e),this._normalizedHumanBones=new kp(this._rawHumanBones)}copy(e){return this.autoUpdateHumanBones=e.autoUpdateHumanBones,this._rawHumanBones=new mh(e.humanBones),this._normalizedHumanBones=new kp(this._rawHumanBones),this}clone(){return new bm(this.humanBones,{autoUpdateHumanBones:this.autoUpdateHumanBones}).copy(this)}getAbsolutePose(){return console.warn("VRMHumanoid: getAbsolutePose() is deprecated. Use either getRawAbsolutePose() or getNormalizedAbsolutePose() instead."),this.getRawAbsolutePose()}getRawAbsolutePose(){return this._rawHumanBones.getAbsolutePose()}getNormalizedAbsolutePose(){return this._normalizedHumanBones.getAbsolutePose()}getPose(){return console.warn("VRMHumanoid: getPose() is deprecated. Use either getRawPose() or getNormalizedPose() instead."),this.getRawPose()}getRawPose(){return this._rawHumanBones.getPose()}getNormalizedPose(){return this._normalizedHumanBones.getPose()}setPose(e){return console.warn("VRMHumanoid: setPose() is deprecated. Use either setRawPose() or setNormalizedPose() instead."),this.setRawPose(e)}setRawPose(e){return this._rawHumanBones.setPose(e)}setNormalizedPose(e){return this._normalizedHumanBones.setPose(e)}resetPose(){return console.warn("VRMHumanoid: resetPose() is deprecated. Use either resetRawPose() or resetNormalizedPose() instead."),this.resetRawPose()}resetRawPose(){return this._rawHumanBones.resetPose()}resetNormalizedPose(){return this._normalizedHumanBones.resetPose()}getBone(e){return console.warn("VRMHumanoid: getBone() is deprecated. Use either getRawBone() or getNormalizedBone() instead."),this.getRawBone(e)}getRawBone(e){return this._rawHumanBones.getBone(e)}getNormalizedBone(e){return this._normalizedHumanBones.getBone(e)}getBoneNode(e){return console.warn("VRMHumanoid: getBoneNode() is deprecated. Use either getRawBoneNode() or getNormalizedBoneNode() instead."),this.getRawBoneNode(e)}getRawBoneNode(e){return this._rawHumanBones.getBoneNode(e)}getNormalizedBoneNode(e){return this._normalizedHumanBones.getBoneNode(e)}update(){this.autoUpdateHumanBones&&this._normalizedHumanBones.update()}},xT={Hips:"hips",Spine:"spine",Head:"head",LeftUpperLeg:"leftUpperLeg",LeftLowerLeg:"leftLowerLeg",LeftFoot:"leftFoot",RightUpperLeg:"rightUpperLeg",RightLowerLeg:"rightLowerLeg",RightFoot:"rightFoot",LeftUpperArm:"leftUpperArm",LeftLowerArm:"leftLowerArm",LeftHand:"leftHand",RightUpperArm:"rightUpperArm",RightLowerArm:"rightLowerArm",RightHand:"rightHand"},vT=new Set(["1.0","1.0-beta"]),Vp={leftThumbProximal:"leftThumbMetacarpal",leftThumbIntermediate:"leftThumbProximal",rightThumbProximal:"rightThumbMetacarpal",rightThumbIntermediate:"rightThumbProximal"},yT=class{get name(){return"VRMHumanoidLoaderPlugin"}constructor(n,e){this.parser=n,this.helperRoot=e==null?void 0:e.helperRoot,this.autoUpdateHumanBones=e==null?void 0:e.autoUpdateHumanBones}afterRoot(n){return xt(this,null,function*(){n.userData.vrmHumanoid=yield this._import(n)})}_import(n){return xt(this,null,function*(){let e=yield this._v1Import(n);if(e)return e;let t=yield this._v0Import(n);return t||null})}_v1Import(n){return xt(this,null,function*(){var e,t;let i=this.parser.json;if(!(((e=i.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let r=(t=i.extensions)==null?void 0:t.VRMC_vrm;if(!r)return null;let o=r.specVersion;if(!vT.has(o))return console.warn(`VRMHumanoidLoaderPlugin: Unknown VRMC_vrm specVersion "${o}"`),null;let a=r.humanoid;if(!a)return null;let l=a.humanBones.leftThumbIntermediate!=null||a.humanBones.rightThumbIntermediate!=null,c={};a.humanBones!=null&&(yield Promise.all(Object.entries(a.humanBones).map(h=>xt(this,[h],function*([d,f]){let g=d,_=f.node;if(l){let p=Vp[g];p!=null&&(g=p)}let m=yield this.parser.getDependency("node",_);if(m==null){console.warn(`A glTF node bound to the humanoid bone ${g} (index = ${_}) does not exist`);return}c[g]={node:m}}))));let u=new zp(this._ensureRequiredBonesExist(c),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(n.scene.add(u.normalizedHumanBonesRoot),this.helperRoot){let h=new Fp(u);this.helperRoot.add(h),h.renderOrder=this.helperRoot.renderOrder}return u})}_v0Import(n){return xt(this,null,function*(){var e;let i=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!i)return null;let s=i.humanoid;if(!s)return null;let r={};s.humanBones!=null&&(yield Promise.all(s.humanBones.map(a=>xt(this,null,function*(){let l=a.bone,c=a.node;if(l==null||c==null)return;if(c<0){console.warn(`A glTF node index for the humanoid bone ${l} is negative (${c}), ignoring this bone.`);return}let u=yield this.parser.getDependency("node",c);if(u==null){console.warn(`A glTF node bound to the humanoid bone ${l} (index = ${c}) does not exist`);return}let h=Vp[l],d=h!=null?h:l;if(r[d]!=null){console.warn(`Multiple bone entries for ${d} detected (index = ${c}), ignoring duplicated entries.`);return}r[d]={node:u}}))));let o=new zp(this._ensureRequiredBonesExist(r),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(n.scene.add(o.normalizedHumanBonesRoot),this.helperRoot){let a=new Fp(o);this.helperRoot.add(a),a.renderOrder=this.helperRoot.renderOrder}return o})}_ensureRequiredBonesExist(n){let e=Object.values(xT).filter(t=>n[t]==null);if(e.length>0)throw new Error(`VRMHumanoidLoaderPlugin: These humanoid bones are required but not exist: ${e.join(", ")}`);return n}},Gp=class extends je{constructor(){super(),this._currentTheta=0,this._currentRadius=0,this.theta=0,this.radius=0,this._currentTheta=0,this._currentRadius=0,this._attrPos=new Ue(new Float32Array(195),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(189),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentTheta!==this.theta&&(this._currentTheta=this.theta,n=!0),this._currentRadius!==this.radius&&(this._currentRadius=this.radius,n=!0),n&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,0,0,0);for(let n=0;n<64;n++){let e=n/63*this._currentTheta;this._attrPos.setXYZ(n+1,this._currentRadius*Math.sin(e),0,this._currentRadius*Math.cos(e))}this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<63;n++)this._attrIndex.setXYZ(n*3,0,n+1,n+2);this._attrIndex.needsUpdate=!0}},MT=class extends je{constructor(){super(),this.radius=0,this._currentRadius=0,this.tail=new E,this._currentTail=new E,this._attrPos=new Ue(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentRadius!==this.radius&&(this._currentRadius=this.radius,n=!0),this._currentTail.equals(this.tail)||(this._currentTail.copy(this.tail),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},ol=new Ee,Wp=new Ee,So=new E,Xp=new E,qp=Math.sqrt(2)/2,ET=new Ee(0,0,-qp,qp),TT=new E(0,1,0),wT=class extends Me{constructor(n){super(),this.matrixAutoUpdate=!1,this.vrmLookAt=n;{let e=new Gp;e.radius=.5;let t=new We({color:65280,transparent:!0,opacity:.5,side:Lt,depthTest:!1,depthWrite:!1});this._meshPitch=new H(e,t),this.add(this._meshPitch)}{let e=new Gp;e.radius=.5;let t=new We({color:16711680,transparent:!0,opacity:.5,side:Lt,depthTest:!1,depthWrite:!1});this._meshYaw=new H(e,t),this.add(this._meshYaw)}{let e=new MT;e.radius=.1;let t=new an({color:16777215,depthTest:!1,depthWrite:!1});this._lineTarget=new An(e,t),this._lineTarget.frustumCulled=!1,this.add(this._lineTarget)}}dispose(){this._meshYaw.geometry.dispose(),this._meshYaw.material.dispose(),this._meshPitch.geometry.dispose(),this._meshPitch.material.dispose(),this._lineTarget.geometry.dispose(),this._lineTarget.material.dispose()}updateMatrixWorld(n){let e=ht.DEG2RAD*this.vrmLookAt.yaw;this._meshYaw.geometry.theta=e,this._meshYaw.geometry.update();let t=ht.DEG2RAD*this.vrmLookAt.pitch;this._meshPitch.geometry.theta=t,this._meshPitch.geometry.update(),this.vrmLookAt.getLookAtWorldPosition(So),this.vrmLookAt.getLookAtWorldQuaternion(ol),ol.multiply(this.vrmLookAt.getFaceFrontQuaternion(Wp)),this._meshYaw.position.copy(So),this._meshYaw.quaternion.copy(ol),this._meshPitch.position.copy(So),this._meshPitch.quaternion.copy(ol),this._meshPitch.quaternion.multiply(Wp.setFromAxisAngle(TT,e)),this._meshPitch.quaternion.multiply(ET);let{target:i,autoUpdate:s}=this.vrmLookAt;i!=null&&s&&(i.getWorldPosition(Xp).sub(So),this._lineTarget.geometry.tail.copy(Xp),this._lineTarget.geometry.update(),this._lineTarget.position.copy(So)),super.updateMatrixWorld(n)}},ST=new E,bT=new E;jp=new E(0,0,1),RT=new E,AT=new E,CT=new E,PT=new Ee,eh=new Ee,Zp=new Ee,LT=new Ee,th=new Ti,Rm=class Am{constructor(e,t){this.offsetFromHeadBone=new E,this.autoUpdate=!0,this.faceFront=new E(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new Ee)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn("VRMLookAt: euler is deprecated. use getEuler() instead."),this.getEuler(new Ti)}getEuler(e){return e.set(ht.DEG2RAD*this._pitch,ht.DEG2RAD*this._yaw,0,"YXZ")}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMLookAt: humanoid must be same in order to copy");return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new Am(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let t=this.humanoid.getRawBoneNode("head");return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){let t=this.humanoid.getRawBoneNode("head");return gh(t,e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(jp)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[t,i]=ul(this.faceFront);return th.set(0,.5*Math.PI+t,i,"YZX"),e.setFromEuler(th).premultiply(LT.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(eh),this.getFaceFrontQuaternion(Zp),e.copy(jp).applyQuaternion(eh).applyQuaternion(Zp).applyEuler(this.getEuler(th))}lookAt(e){let t=PT.copy(this._restHeadWorldQuaternion).multiply(wm(this.getLookAtWorldQuaternion(eh))),i=this.getLookAtWorldPosition(AT),s=CT.copy(e).sub(i).applyQuaternion(t).normalize(),[r,o]=ul(this.faceFront),[a,l]=ul(s),c=Yp(a-r),u=Yp(o-l);this._yaw=ht.RAD2DEG*c,this._pitch=ht.RAD2DEG*u,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition(RT)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};Rm.EULER_ORDER="YXZ";IT=Rm,UT=new E(0,0,1),si=new Ee,Mr=new Ee,kn=new Ti(0,0,0,"YXZ"),hl=class{constructor(n,e,t,i,s){this.humanoid=n,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=s,this.faceFront=new E(0,0,1),this._restQuatLeftEye=new Ee,this._restQuatRightEye=new Ee,this._restLeftEyeParentWorldQuat=new Ee,this._restRightEyeParentWorldQuat=new Ee;let r=this.humanoid.getRawBoneNode("leftEye"),o=this.humanoid.getRawBoneNode("rightEye");r&&(this._restQuatLeftEye.copy(r.quaternion),gh(r.parent,this._restLeftEyeParentWorldQuat)),o&&(this._restQuatRightEye.copy(o.quaternion),gh(o.parent,this._restRightEyeParentWorldQuat))}applyYawPitch(n,e){let t=this.humanoid.getRawBoneNode("leftEye"),i=this.humanoid.getRawBoneNode("rightEye"),s=this.humanoid.getNormalizedBoneNode("leftEye"),r=this.humanoid.getNormalizedBoneNode("rightEye");t&&(e<0?kn.x=-ht.DEG2RAD*this.rangeMapVerticalDown.map(-e):kn.x=ht.DEG2RAD*this.rangeMapVerticalUp.map(e),n<0?kn.y=-ht.DEG2RAD*this.rangeMapHorizontalInner.map(-n):kn.y=ht.DEG2RAD*this.rangeMapHorizontalOuter.map(n),si.setFromEuler(kn),this._getWorldFaceFrontQuat(Mr),s.quaternion.copy(Mr).multiply(si).multiply(Mr.invert()),si.copy(this._restLeftEyeParentWorldQuat),t.quaternion.copy(s.quaternion).multiply(si).premultiply(si.invert()).multiply(this._restQuatLeftEye)),i&&(e<0?kn.x=-ht.DEG2RAD*this.rangeMapVerticalDown.map(-e):kn.x=ht.DEG2RAD*this.rangeMapVerticalUp.map(e),n<0?kn.y=-ht.DEG2RAD*this.rangeMapHorizontalOuter.map(-n):kn.y=ht.DEG2RAD*this.rangeMapHorizontalInner.map(n),si.setFromEuler(kn),this._getWorldFaceFrontQuat(Mr),r.quaternion.copy(Mr).multiply(si).multiply(Mr.invert()),si.copy(this._restRightEyeParentWorldQuat),i.quaternion.copy(r.quaternion).multiply(si).premultiply(si.invert()).multiply(this._restQuatRightEye))}lookAt(n){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=ht.RAD2DEG*n.y,t=ht.RAD2DEG*n.x;this.applyYawPitch(e,t)}_getWorldFaceFrontQuat(n){if(this.faceFront.distanceToSquared(UT)<.01)return n.identity();let[e,t]=ul(this.faceFront);return kn.set(0,.5*Math.PI+e,t,"YZX"),n.setFromEuler(kn)}};hl.type="bone";_h=class{constructor(n,e,t,i,s){this.expressions=n,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=s}applyYawPitch(n,e){e<0?(this.expressions.setValue("lookDown",0),this.expressions.setValue("lookUp",this.rangeMapVerticalUp.map(-e))):(this.expressions.setValue("lookUp",0),this.expressions.setValue("lookDown",this.rangeMapVerticalDown.map(e))),n<0?(this.expressions.setValue("lookLeft",0),this.expressions.setValue("lookRight",this.rangeMapHorizontalOuter.map(-n))):(this.expressions.setValue("lookRight",0),this.expressions.setValue("lookLeft",this.rangeMapHorizontalOuter.map(n)))}lookAt(n){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=ht.RAD2DEG*n.y,t=ht.RAD2DEG*n.x;this.applyYawPitch(e,t)}};_h.type="expression";$p=class{constructor(n,e){this.inputMaxValue=n,this.outputScale=e}map(n){return this.outputScale*gm(n/this.inputMaxValue)}},NT=new Set(["1.0","1.0-beta"]),al=.01,DT=class{get name(){return"VRMLookAtLoaderPlugin"}constructor(n,e){this.parser=n,this.helperRoot=e==null?void 0:e.helperRoot}afterRoot(n){return xt(this,null,function*(){let e=n.userData.vrmHumanoid;if(e===null)return;if(e===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");let t=n.userData.vrmExpressionManager;if(t!==null){if(t===void 0)throw new Error("VRMLookAtLoaderPlugin: vrmExpressionManager is undefined. VRMExpressionLoaderPlugin have to be used first");n.userData.vrmLookAt=yield this._import(n,e,t)}})}_import(n,e,t){return xt(this,null,function*(){if(e==null||t==null)return null;let i=yield this._v1Import(n,e,t);if(i)return i;let s=yield this._v0Import(n,e,t);return s||null})}_v1Import(n,e,t){return xt(this,null,function*(){var i,s,r;let o=this.parser.json;if(!(((i=o.extensionsUsed)==null?void 0:i.indexOf("VRMC_vrm"))!==-1))return null;let l=(s=o.extensions)==null?void 0:s.VRMC_vrm;if(!l)return null;let c=l.specVersion;if(!NT.has(c))return console.warn(`VRMLookAtLoaderPlugin: Unknown VRMC_vrm specVersion "${c}"`),null;let u=l.lookAt;if(!u)return null;let h=u.type==="expression"?1:10,d=this._v1ImportRangeMap(u.rangeMapHorizontalInner,h),f=this._v1ImportRangeMap(u.rangeMapHorizontalOuter,h),g=this._v1ImportRangeMap(u.rangeMapVerticalDown,h),_=this._v1ImportRangeMap(u.rangeMapVerticalUp,h),m;u.type==="expression"?m=new _h(t,d,f,g,_):m=new hl(e,d,f,g,_);let p=this._importLookAt(e,m);return p.offsetFromHeadBone.fromArray((r=u.offsetFromHeadBone)!=null?r:[0,.06,0]),p})}_v1ImportRangeMap(n,e){var t,i;let s=(t=n==null?void 0:n.inputMaxValue)!=null?t:90,r=(i=n==null?void 0:n.outputScale)!=null?i:e;return s<al&&(console.warn("VRMLookAtLoaderPlugin: inputMaxValue of a range map is too small. Consider reviewing the range map!"),s=al),new $p(s,r)}_v0Import(n,e,t){return xt(this,null,function*(){var i,s,r,o;let l=(i=this.parser.json.extensions)==null?void 0:i.VRM;if(!l)return null;let c=l.firstPerson;if(!c)return null;let u=c.lookAtTypeName==="BlendShape"?1:10,h=this._v0ImportDegreeMap(c.lookAtHorizontalInner,u),d=this._v0ImportDegreeMap(c.lookAtHorizontalOuter,u),f=this._v0ImportDegreeMap(c.lookAtVerticalDown,u),g=this._v0ImportDegreeMap(c.lookAtVerticalUp,u),_;c.lookAtTypeName==="BlendShape"?_=new _h(t,h,d,f,g):_=new hl(e,h,d,f,g);let m=this._importLookAt(e,_);return c.firstPersonBoneOffset?m.offsetFromHeadBone.set((s=c.firstPersonBoneOffset.x)!=null?s:0,(r=c.firstPersonBoneOffset.y)!=null?r:.06,-((o=c.firstPersonBoneOffset.z)!=null?o:0)):m.offsetFromHeadBone.set(0,.06,0),m.faceFront.set(0,0,-1),_ instanceof hl&&_.faceFront.set(0,0,-1),m})}_v0ImportDegreeMap(n,e){var t,i;let s=n==null?void 0:n.curve;JSON.stringify(s)!=="[0,0,0,1,1,1,1,0]"&&console.warn("Curves of LookAtDegreeMap defined in VRM 0.0 are not supported");let r=(t=n==null?void 0:n.xRange)!=null?t:90,o=(i=n==null?void 0:n.yRange)!=null?i:e;return r<al&&(console.warn("VRMLookAtLoaderPlugin: xRange of a degree map is too small. Consider reviewing the degree map!"),r=al),new $p(r,o)}_importLookAt(n,e){let t=new IT(n,e);if(this.helperRoot){let i=new wT(t);this.helperRoot.add(i),i.renderOrder=this.helperRoot.renderOrder}return t}};OT=new Set(["1.0","1.0-beta"]),BT=class{get name(){return"VRMMetaLoaderPlugin"}constructor(n,e){var t,i,s;this.parser=n,this.needThumbnailImage=(t=e==null?void 0:e.needThumbnailImage)!=null?t:!1,this.acceptLicenseUrls=(i=e==null?void 0:e.acceptLicenseUrls)!=null?i:["https://vrm.dev/licenses/1.0/"],this.acceptV0Meta=(s=e==null?void 0:e.acceptV0Meta)!=null?s:!0}afterRoot(n){return xt(this,null,function*(){n.userData.vrmMeta=yield this._import(n)})}_import(n){return xt(this,null,function*(){let e=yield this._v1Import(n);if(e!=null)return e;let t=yield this._v0Import(n);return t!=null?t:null})}_v1Import(n){return xt(this,null,function*(){var e,t,i;let s=this.parser.json;if(!(((e=s.extensionsUsed)==null?void 0:e.indexOf("VRMC_vrm"))!==-1))return null;let o=(t=s.extensions)==null?void 0:t.VRMC_vrm;if(o==null)return null;let a=o.specVersion;if(!OT.has(a))return console.warn(`VRMMetaLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let l=o.meta;if(!l)return null;let c=l.licenseUrl;if(!new Set(this.acceptLicenseUrls).has(c))throw new Error(`VRMMetaLoaderPlugin: The license url "${c}" is not accepted`);let h;return this.needThumbnailImage&&l.thumbnailImage!=null&&(h=(i=yield this._extractGLTFImage(l.thumbnailImage))!=null?i:void 0),{metaVersion:"1",name:l.name,version:l.version,authors:l.authors,copyrightInformation:l.copyrightInformation,contactInformation:l.contactInformation,references:l.references,thirdPartyLicenses:l.thirdPartyLicenses,thumbnailImage:h,licenseUrl:l.licenseUrl,avatarPermission:l.avatarPermission,allowExcessivelyViolentUsage:l.allowExcessivelyViolentUsage,allowExcessivelySexualUsage:l.allowExcessivelySexualUsage,commercialUsage:l.commercialUsage,allowPoliticalOrReligiousUsage:l.allowPoliticalOrReligiousUsage,allowAntisocialOrHateUsage:l.allowAntisocialOrHateUsage,creditNotation:l.creditNotation,allowRedistribution:l.allowRedistribution,modification:l.modification,otherLicenseUrl:l.otherLicenseUrl}})}_v0Import(n){return xt(this,null,function*(){var e;let i=(e=this.parser.json.extensions)==null?void 0:e.VRM;if(!i)return null;let s=i.meta;if(!s)return null;if(!this.acceptV0Meta)throw new Error("VRMMetaLoaderPlugin: Attempted to load VRM0.0 meta but acceptV0Meta is false");let r;return this.needThumbnailImage&&s.texture!=null&&s.texture!==-1&&(r=yield this.parser.getDependency("texture",s.texture)),{metaVersion:"0",allowedUserName:s.allowedUserName,author:s.author,commercialUssageName:s.commercialUssageName,contactInformation:s.contactInformation,licenseName:s.licenseName,otherLicenseUrl:s.otherLicenseUrl,otherPermissionUrl:s.otherPermissionUrl,reference:s.reference,sexualUssageName:s.sexualUssageName,texture:r!=null?r:void 0,title:s.title,version:s.version,violentUssageName:s.violentUssageName}})}_extractGLTFImage(n){return xt(this,null,function*(){var e;let i=(e=this.parser.json.images)==null?void 0:e[n];if(i==null)return console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${n}] of glTF as a thumbnail but the image doesn't exist`),null;let s=i.uri;if(i.bufferView!=null){let o=yield this.parser.getDependency("bufferView",i.bufferView),a=new Blob([o],{type:i.mimeType});s=URL.createObjectURL(a)}return s==null?(console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${n}] of glTF as a thumbnail but the image couldn't load properly`),null):yield new go().loadAsync(HT(s,this.parser.options.path)).catch(o=>(console.error(o),console.warn("VRMMetaLoaderPlugin: Failed to load a thumbnail image"),null))})}},FT=class{constructor(n){this.scene=n.scene,this.meta=n.meta,this.humanoid=n.humanoid,this.expressionManager=n.expressionManager,this.firstPerson=n.firstPerson,this.lookAt=n.lookAt}update(n){this.humanoid.update(),this.lookAt&&this.lookAt.update(n),this.expressionManager&&this.expressionManager.update()}},kT=class extends FT{constructor(n){super(n),this.materials=n.materials,this.springBoneManager=n.springBoneManager,this.nodeConstraintManager=n.nodeConstraintManager}update(n){super.update(n),this.nodeConstraintManager&&this.nodeConstraintManager.update(),this.springBoneManager&&this.springBoneManager.update(n),this.materials&&this.materials.forEach(e=>{e.update&&e.update(n)})}},zT=Object.defineProperty,Jp=Object.getOwnPropertySymbols,VT=Object.prototype.hasOwnProperty,GT=Object.prototype.propertyIsEnumerable,Kp=(n,e,t)=>e in n?zT(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,Qp=(n,e)=>{for(var t in e||(e={}))VT.call(e,t)&&Kp(n,t,e[t]);if(Jp)for(var t of Jp(e))GT.call(e,t)&&Kp(n,t,e[t]);return n},Ls=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),WT={"":3e3,srgb:3001};qT=class{get pending(){return Promise.all(this._pendings)}constructor(n,e){this._parser=n,this._materialParams=e,this._pendings=[]}assignPrimitive(n,e){e!=null&&(this._materialParams[n]=e)}assignColor(n,e,t){if(e!=null){let i=new ue().fromArray(e);t&&i.convertSRGBToLinear(),this._materialParams[n]=i}}assignTexture(n,e,t){return Ls(this,null,function*(){let i=Ls(this,null,function*(){if(e!=null){let s=yield this._parser.assignTexture(this._materialParams,n,e);if(s==null){console.warn("GLTFMToonMaterialParamsAssignHelper: Failed to load texture. The rendering result may be wrong");return}t&&XT(s,"srgb")}});return this._pendings.push(i),i})}assignTextureByIndex(n,e,t){return Ls(this,null,function*(){return this.assignTexture(n,e!=null?{index:e}:void 0,t)})}},YT=`// #define PHONG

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

}`,jT=`// #define PHONG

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
`,ZT={None:"none",Normal:"normal",LitShadeRate:"litShadeRate",UV:"uv"},em={None:"none",WorldCoordinates:"worldCoordinates",ScreenCoordinates:"screenCoordinates"},$T={3e3:"",3001:"srgb"};JT=class extends Rn{constructor(n={}){var e;super({vertexShader:YT,fragmentShader:jT}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=yo,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=ZT.None,this._outlineWidthMode=em.None,this._isOutline=!1,n.transparentWithZWrite&&(n.depthWrite=!0),delete n.transparentWithZWrite,n.fog=!0,n.lights=!0,n.clipping=!0,this.uniforms=mu.merge([he.common,he.normalmap,he.emissivemap,he.fog,he.lights,{litFactor:{value:new ue(1,1,1)},mapUvTransform:{value:new Ye},colorAlpha:{value:1},normalMapUvTransform:{value:new Ye},shadeColorFactor:{value:new ue(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new Ye},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new Ye},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new ue(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new Ye},parametricRimColorFactor:{value:new ue(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new Ye},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new ue(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new Ye},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new Ye},outlineWidthFactor:{value:0},outlineColorFactor:{value:new ue(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new Ye},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},(e=n.uniforms)!=null?e:{}]),this.setValues(n),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([t,i])=>`${t}:${i}`),this.matcapTexture?`matcapTextureColorSpace:${nh(this.matcapTexture)}`:"",this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${nh(this.shadeMultiplyTexture)}`:"",this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${nh(this.rimMultiplyTexture)}`:""].join(","),this.onBeforeCompile=t=>{let i=parseInt("160",10),s=Object.entries(Qp(Qp({},this._generateDefines()),this.defines)).filter(([r,o])=>!!o).map(([r,o])=>`#define ${r} ${o}`).join(`
`)+`
`;t.vertexShader=s+t.vertexShader,t.fragmentShader=s+t.fragmentShader,i<154&&(t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","#include <encodings_fragment>"))}}get color(){return this.uniforms.litFactor.value}set color(n){this.uniforms.litFactor.value=n}get map(){return this.uniforms.map.value}set map(n){this.uniforms.map.value=n}get normalMap(){return this.uniforms.normalMap.value}set normalMap(n){this.uniforms.normalMap.value=n}get normalScale(){return this.uniforms.normalScale.value}set normalScale(n){this.uniforms.normalScale.value=n}get emissive(){return this.uniforms.emissive.value}set emissive(n){this.uniforms.emissive.value=n}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(n){this.uniforms.emissiveIntensity.value=n}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(n){this.uniforms.emissiveMap.value=n}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(n){this.uniforms.shadeColorFactor.value=n}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(n){this.uniforms.shadeMultiplyTexture.value=n}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(n){this.uniforms.shadingShiftFactor.value=n}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(n){this.uniforms.shadingShiftTexture.value=n}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(n){this.uniforms.shadingShiftTextureScale.value=n}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(n){this.uniforms.shadingToonyFactor.value=n}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(n){this.uniforms.giEqualizationFactor.value=n}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(n){this.uniforms.matcapFactor.value=n}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(n){this.uniforms.matcapTexture.value=n}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(n){this.uniforms.parametricRimColorFactor.value=n}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(n){this.uniforms.rimMultiplyTexture.value=n}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(n){this.uniforms.rimLightingMixFactor.value=n}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(n){this.uniforms.parametricRimFresnelPowerFactor.value=n}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(n){this.uniforms.parametricRimLiftFactor.value=n}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(n){this.uniforms.outlineWidthMultiplyTexture.value=n}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(n){this.uniforms.outlineWidthFactor.value=n}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(n){this.uniforms.outlineColorFactor.value=n}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(n){this.uniforms.outlineLightingMixFactor.value=n}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(n){this.uniforms.uvAnimationMaskTexture.value=n}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(n){this.uniforms.uvAnimationScrollXOffset.value=n}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(n){this.uniforms.uvAnimationScrollYOffset.value=n}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(n){this.uniforms.uvAnimationRotationPhase.value=n}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(n){this._ignoreVertexColor=n,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(n){this._v0CompatShade=n,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(n){this._debugMode=n,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(n){this._outlineWidthMode=n,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(n){this._isOutline=n,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(n){this._uploadUniformsWorkaround(),this._updateUVAnimation(n)}copy(n){return super.copy(n),this.map=n.map,this.normalMap=n.normalMap,this.emissiveMap=n.emissiveMap,this.shadeMultiplyTexture=n.shadeMultiplyTexture,this.shadingShiftTexture=n.shadingShiftTexture,this.matcapTexture=n.matcapTexture,this.rimMultiplyTexture=n.rimMultiplyTexture,this.outlineWidthMultiplyTexture=n.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=n.uvAnimationMaskTexture,this.normalMapType=n.normalMapType,this.uvAnimationScrollXSpeedFactor=n.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=n.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=n.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=n.ignoreVertexColor,this.v0CompatShade=n.v0CompatShade,this.debugMode=n.debugMode,this.outlineWidthMode=n.outlineWidthMode,this.isOutline=n.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(n){this.uniforms.uvAnimationScrollXOffset.value+=n*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=n*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=n*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){let n=parseInt("160",10),e=this.outlineWidthMultiplyTexture!==null,t=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:n,OUTLINE:this._isOutline,MTOON_USE_UV:e||t,MTOON_UVS_VERTEX_ONLY:e&&!t,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode==="normal",DEBUG_LITSHADERATE:this._debugMode==="litShadeRate",DEBUG_UV:this._debugMode==="uv",OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===em.ScreenCoordinates}}_updateTextureMatrix(n,e){n.value&&(n.value.matrixAutoUpdate&&n.value.updateMatrix(),e.value.copy(n.value.matrix))}},KT=new Set(["1.0","1.0-beta"]),Cm=class dl{get name(){return dl.EXTENSION_NAME}constructor(e,t={}){var i,s,r,o;this.parser=e,this.materialType=(i=t.materialType)!=null?i:JT,this.renderOrderOffset=(s=t.renderOrderOffset)!=null?s:0,this.v0CompatShade=(r=t.v0CompatShade)!=null?r:!1,this.debugMode=(o=t.debugMode)!=null?o:"none",this._mToonMaterialSet=new Set}beforeRoot(){return Ls(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(e){return Ls(this,null,function*(){e.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(e){return this._getMToonExtension(e)?this.materialType:null}extendMaterialParams(e,t){let i=this._getMToonExtension(e);return i?this._extendMaterialParams(i,t):null}loadMesh(e){return Ls(this,null,function*(){var t;let i=this.parser,r=(t=i.json.meshes)==null?void 0:t[e];if(r==null)throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${e}] of glTF but the mesh doesn't exist`);let o=r.primitives,a=yield i.loadMesh(e);if(o.length===1){let l=a,c=o[0].material;c!=null&&this._setupPrimitive(l,c)}else{let l=a;for(let c=0;c<o.length;c++){let u=l.children[c],h=o[c].material;h!=null&&this._setupPrimitive(u,h)}}return a})}_removeUnlitExtensionIfMToonExists(){let i=this.parser.json.materials;i==null||i.map((s,r)=>{var o;this._getMToonExtension(r)&&((o=s.extensions)!=null&&o.KHR_materials_unlit)&&delete s.extensions.KHR_materials_unlit})}_getMToonExtension(e){var t,i;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(i=o.extensions)==null?void 0:i[dl.EXTENSION_NAME];if(a==null)return;let l=a.specVersion;if(!KT.has(l)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${dl.EXTENSION_NAME} specVersion "${l}"`);return}return a}_extendMaterialParams(e,t){return Ls(this,null,function*(){var i;delete t.metalness,delete t.roughness;let s=new qT(this.parser,t);s.assignPrimitive("transparentWithZWrite",e.transparentWithZWrite),s.assignColor("shadeColorFactor",e.shadeColorFactor),s.assignTexture("shadeMultiplyTexture",e.shadeMultiplyTexture,!0),s.assignPrimitive("shadingShiftFactor",e.shadingShiftFactor),s.assignTexture("shadingShiftTexture",e.shadingShiftTexture,!0),s.assignPrimitive("shadingShiftTextureScale",(i=e.shadingShiftTexture)==null?void 0:i.scale),s.assignPrimitive("shadingToonyFactor",e.shadingToonyFactor),s.assignPrimitive("giEqualizationFactor",e.giEqualizationFactor),s.assignColor("matcapFactor",e.matcapFactor),s.assignTexture("matcapTexture",e.matcapTexture,!0),s.assignColor("parametricRimColorFactor",e.parametricRimColorFactor),s.assignTexture("rimMultiplyTexture",e.rimMultiplyTexture,!0),s.assignPrimitive("rimLightingMixFactor",e.rimLightingMixFactor),s.assignPrimitive("parametricRimFresnelPowerFactor",e.parametricRimFresnelPowerFactor),s.assignPrimitive("parametricRimLiftFactor",e.parametricRimLiftFactor),s.assignPrimitive("outlineWidthMode",e.outlineWidthMode),s.assignPrimitive("outlineWidthFactor",e.outlineWidthFactor),s.assignTexture("outlineWidthMultiplyTexture",e.outlineWidthMultiplyTexture,!1),s.assignColor("outlineColorFactor",e.outlineColorFactor),s.assignPrimitive("outlineLightingMixFactor",e.outlineLightingMixFactor),s.assignTexture("uvAnimationMaskTexture",e.uvAnimationMaskTexture,!1),s.assignPrimitive("uvAnimationScrollXSpeedFactor",e.uvAnimationScrollXSpeedFactor),s.assignPrimitive("uvAnimationScrollYSpeedFactor",e.uvAnimationScrollYSpeedFactor),s.assignPrimitive("uvAnimationRotationSpeedFactor",e.uvAnimationRotationSpeedFactor),s.assignPrimitive("v0CompatShade",this.v0CompatShade),s.assignPrimitive("debugMode",this.debugMode),yield s.pending})}_setupPrimitive(e,t){let i=this._getMToonExtension(t);if(i){let s=this._parseRenderOrder(i);e.renderOrder=s+this.renderOrderOffset,this._generateOutline(e),this._addToMaterialSet(e);return}}_shouldGenerateOutline(e){return typeof e.outlineWidthMode=="string"&&e.outlineWidthMode!=="none"&&typeof e.outlineWidthFactor=="number"&&e.outlineWidthFactor>0}_generateOutline(e){let t=e.material;if(!(t instanceof en)||!this._shouldGenerateOutline(t))return;e.material=[t];let i=t.clone();i.name+=" (Outline)",i.isOutline=!0,i.side=Dt,e.material.push(i);let s=e.geometry,r=s.index?s.index.count:s.attributes.position.count/3;s.addGroup(0,r,0),s.addGroup(0,r,1)}_addToMaterialSet(e){let t=e.material,i=new Set;Array.isArray(t)?t.forEach(s=>i.add(s)):i.add(t);for(let s of i)this._mToonMaterialSet.add(s)}_parseRenderOrder(e){var t;return(e.transparentWithZWrite?0:19)+((t=e.renderQueueOffsetNumber)!=null?t:0)}};Cm.EXTENSION_NAME="VRMC_materials_mtoon";QT=Cm,ew=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),Pm=class xh{get name(){return xh.EXTENSION_NAME}constructor(e){this.parser=e}extendMaterialParams(e,t){return ew(this,null,function*(){let i=this._getHDREmissiveMultiplierExtension(e);if(i==null)return;console.warn("VRMMaterialsHDREmissiveMultiplierLoaderPlugin: `VRMC_materials_hdr_emissiveMultiplier` is archived. Use `KHR_materials_emissive_strength` instead.");let s=i.emissiveMultiplier;t.emissiveIntensity=s})}_getHDREmissiveMultiplierExtension(e){var t,i;let o=(t=this.parser.json.materials)==null?void 0:t[e];if(o==null){console.warn(`VRMMaterialsHDREmissiveMultiplierLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let a=(i=o.extensions)==null?void 0:i[xh.EXTENSION_NAME];if(a!=null)return a}};Pm.EXTENSION_NAME="VRMC_materials_hdr_emissiveMultiplier";tw=Pm,nw=Object.defineProperty,iw=Object.defineProperties,sw=Object.getOwnPropertyDescriptors,tm=Object.getOwnPropertySymbols,rw=Object.prototype.hasOwnProperty,ow=Object.prototype.propertyIsEnumerable,nm=(n,e,t)=>e in n?nw(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,ri=(n,e)=>{for(var t in e||(e={}))rw.call(e,t)&&nm(n,t,e[t]);if(tm)for(var t of tm(e))ow.call(e,t)&&nm(n,t,e[t]);return n},im=(n,e)=>iw(n,sw(e)),aw=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())});lw=class{get name(){return"VRMMaterialsV0CompatPlugin"}constructor(n){var e;this.parser=n,this._renderQueueMapTransparent=new Map,this._renderQueueMapTransparentZWrite=new Map;let t=this.parser.json;t.extensionsUsed=(e=t.extensionsUsed)!=null?e:[],t.extensionsUsed.indexOf("KHR_texture_transform")===-1&&t.extensionsUsed.push("KHR_texture_transform")}beforeRoot(){return aw(this,null,function*(){var n;let e=this.parser.json,t=(n=e.extensions)==null?void 0:n.VRM,i=t==null?void 0:t.materialProperties;i&&(this._populateRenderQueueMap(i),i.forEach((s,r)=>{var o,a;let l=(o=e.materials)==null?void 0:o[r];if(l==null){console.warn(`VRMMaterialsV0CompatPlugin: Attempt to use materials[${r}] of glTF but the material doesn't exist`);return}if(s.shader==="VRM/MToon"){let c=this._parseV0MToonProperties(s,l);e.materials[r]=c}else if((a=s.shader)!=null&&a.startsWith("VRM/Unlit")){let c=this._parseV0UnlitProperties(s,l);e.materials[r]=c}else s.shader==="VRM_USE_GLTFSHADER"||console.warn(`VRMMaterialsV0CompatPlugin: Unknown shader: ${s.shader}`)}))})}_parseV0MToonProperties(n,e){var t,i,s,r,o,a,l,c,u,h,d,f,g,_,m,p,v,x,y,T,w,R,I,M,S,L,B,X,P,O,G,D,F,k,W,Q,re,Y,$,pe,Pe,Te,ke,ye,le,Oe,U,ce,J,te,K,Le,xe,A,b;let V=(i=(t=n.keywordMap)==null?void 0:t._ALPHABLEND_ON)!=null?i:!1,oe=((s=n.floatProperties)==null?void 0:s._ZWrite)===1&&V,se=this._v0ParseRenderQueue(n),Ie=(o=(r=n.keywordMap)==null?void 0:r._ALPHATEST_ON)!=null?o:!1,_e=V?"BLEND":Ie?"MASK":"OPAQUE",Re=Ie?(l=(a=n.floatProperties)==null?void 0:a._Cutoff)!=null?l:.5:void 0,Qe=((u=(c=n.floatProperties)==null?void 0:c._CullMode)!=null?u:2)===0,ne=this._portTextureTransform(n),mt=((d=(h=n.vectorProperties)==null?void 0:h._Color)!=null?d:[1,1,1,1]).map((De,qe)=>qe===3?De:Er(De)),ot=(f=n.textureProperties)==null?void 0:f._MainTex,Je=ot!=null?{index:ot,extensions:ri({},ne)}:void 0,Fe=(_=(g=n.floatProperties)==null?void 0:g._BumpScale)!=null?_:1,Ae=(m=n.textureProperties)==null?void 0:m._BumpMap,tt=Ae!=null?{index:Ae,scale:Fe,extensions:ri({},ne)}:void 0,vt=((v=(p=n.vectorProperties)==null?void 0:p._EmissionColor)!=null?v:[0,0,0,1]).map(Er),Ct=(x=n.textureProperties)==null?void 0:x._EmissionMap,at=Ct!=null?{index:Ct,extensions:ri({},ne)}:void 0,de=((T=(y=n.vectorProperties)==null?void 0:y._ShadeColor)!=null?T:[.97,.81,.86,1]).map(Er),N=(w=n.textureProperties)==null?void 0:w._ShadeTexture,ve=N!=null?{index:N,extensions:ri({},ne)}:void 0,me=(I=(R=n.floatProperties)==null?void 0:R._ShadeShift)!=null?I:0,Ge=(S=(M=n.floatProperties)==null?void 0:M._ShadeToony)!=null?S:.9;Ge=ht.lerp(Ge,1,.5+.5*me),me=-me-(1-Ge);let ze=(B=(L=n.floatProperties)==null?void 0:L._IndirectLightIntensity)!=null?B:.1,Et=ze?1-ze:void 0,Mt=(X=n.textureProperties)==null?void 0:X._SphereAdd,zt=Mt!=null?[1,1,1]:void 0,Kt=Mt!=null?{index:Mt}:void 0,Tt=(O=(P=n.floatProperties)==null?void 0:P._RimLightingMix)!=null?O:0,Zt=(G=n.textureProperties)==null?void 0:G._RimTexture,Pn=Zt!=null?{index:Zt,extensions:ri({},ne)}:void 0,Oo=((F=(D=n.vectorProperties)==null?void 0:D._RimColor)!=null?F:[0,0,0,1]).map(Er),Ll=(W=(k=n.floatProperties)==null?void 0:k._RimFresnelPower)!=null?W:1,Ns=(re=(Q=n.floatProperties)==null?void 0:Q._RimLift)!=null?re:0,Bo=["none","worldCoordinates","screenCoordinates"][($=(Y=n.floatProperties)==null?void 0:Y._OutlineWidthMode)!=null?$:0],Di=(Pe=(pe=n.floatProperties)==null?void 0:pe._OutlineWidth)!=null?Pe:0;Di=.01*Di;let Ur=(Te=n.textureProperties)==null?void 0:Te._OutlineWidthTexture,Fo=Ur!=null?{index:Ur,extensions:ri({},ne)}:void 0,Il=((ye=(ke=n.vectorProperties)==null?void 0:ke._OutlineColor)!=null?ye:[0,0,0]).map(Er),Ul=((Oe=(le=n.floatProperties)==null?void 0:le._OutlineColorMode)!=null?Oe:0)===1?(ce=(U=n.floatProperties)==null?void 0:U._OutlineLightingMix)!=null?ce:1:0,C=(J=n.textureProperties)==null?void 0:J._UvAnimMaskTexture,z=C!=null?{index:C,extensions:ri({},ne)}:void 0,j=(K=(te=n.floatProperties)==null?void 0:te._UvAnimScrollX)!=null?K:0,Z=(xe=(Le=n.floatProperties)==null?void 0:Le._UvAnimScrollY)!=null?xe:0;Z!=null&&(Z=-Z);let q=(b=(A=n.floatProperties)==null?void 0:A._UvAnimRotation)!=null?b:0,we={specVersion:"1.0",transparentWithZWrite:oe,renderQueueOffsetNumber:se,shadeColorFactor:de,shadeMultiplyTexture:ve,shadingShiftFactor:me,shadingToonyFactor:Ge,giEqualizationFactor:Et,matcapFactor:zt,matcapTexture:Kt,rimLightingMixFactor:Tt,rimMultiplyTexture:Pn,parametricRimColorFactor:Oo,parametricRimFresnelPowerFactor:Ll,parametricRimLiftFactor:Ns,outlineWidthMode:Bo,outlineWidthFactor:Di,outlineWidthMultiplyTexture:Fo,outlineColorFactor:Il,outlineLightingMixFactor:Ul,uvAnimationMaskTexture:z,uvAnimationScrollXSpeedFactor:j,uvAnimationScrollYSpeedFactor:Z,uvAnimationRotationSpeedFactor:q};return im(ri({},e),{pbrMetallicRoughness:{baseColorFactor:mt,baseColorTexture:Je},normalTexture:tt,emissiveTexture:at,emissiveFactor:vt,alphaMode:_e,alphaCutoff:Re,doubleSided:Qe,extensions:{VRMC_materials_mtoon:we}})}_parseV0UnlitProperties(n,e){var t,i,s,r,o;let a=n.shader==="VRM/UnlitTransparentZWrite",l=n.shader==="VRM/UnlitTransparent"||a,c=this._v0ParseRenderQueue(n),u=n.shader==="VRM/UnlitCutout",h=l?"BLEND":u?"MASK":"OPAQUE",d=u?(i=(t=n.floatProperties)==null?void 0:t._Cutoff)!=null?i:.5:void 0,f=this._portTextureTransform(n),g=((r=(s=n.vectorProperties)==null?void 0:s._Color)!=null?r:[1,1,1,1]).map(Er),_=(o=n.textureProperties)==null?void 0:o._MainTex,m=_!=null?{index:_,extensions:ri({},f)}:void 0,p={specVersion:"1.0",transparentWithZWrite:a,renderQueueOffsetNumber:c,shadeColorFactor:g,shadeMultiplyTexture:m};return im(ri({},e),{pbrMetallicRoughness:{baseColorFactor:g,baseColorTexture:m},alphaMode:h,alphaCutoff:d,extensions:{VRMC_materials_mtoon:p}})}_portTextureTransform(n){var e,t,i,s,r;let o=(e=n.vectorProperties)==null?void 0:e._MainTex;if(o==null)return{};let a=[(t=o==null?void 0:o[0])!=null?t:0,(i=o==null?void 0:o[1])!=null?i:0],l=[(s=o==null?void 0:o[2])!=null?s:1,(r=o==null?void 0:o[3])!=null?r:1];return a[1]=1-l[1]-a[1],{KHR_texture_transform:{offset:a,scale:l}}}_v0ParseRenderQueue(n){var e,t;let i=n.shader==="VRM/UnlitTransparentZWrite",s=((e=n.keywordMap)==null?void 0:e._ALPHABLEND_ON)!=null||n.shader==="VRM/UnlitTransparent"||i,r=((t=n.floatProperties)==null?void 0:t._ZWrite)===1||i,o=0;if(s){let a=n.renderQueue;a!=null&&(r?o=this._renderQueueMapTransparentZWrite.get(a):o=this._renderQueueMapTransparent.get(a))}return o}_populateRenderQueueMap(n){let e=new Set,t=new Set;n.forEach(i=>{var s,r;let o=i.shader==="VRM/UnlitTransparentZWrite",a=((s=i.keywordMap)==null?void 0:s._ALPHABLEND_ON)!=null||i.shader==="VRM/UnlitTransparent"||o,l=((r=i.floatProperties)==null?void 0:r._ZWrite)===1||o;if(a){let c=i.renderQueue;c!=null&&(l?t.add(c):e.add(c))}}),e.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${e.size} render queues for Transparent materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),t.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${t.size} render queues for TransparentZWrite materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),Array.from(e).sort().forEach((i,s)=>{let r=Math.min(Math.max(s-e.size+1,-9),0);this._renderQueueMapTransparent.set(i,r)}),Array.from(t).sort().forEach((i,s)=>{let r=Math.min(Math.max(s,0),9);this._renderQueueMapTransparentZWrite.set(i,r)})}},sm=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),rs=new E,ih=class extends Me{constructor(n){super(),this._attrPosition=new Ue(new Float32Array([0,0,0,0,0,0]),3),this._attrPosition.setUsage(Kf);let e=new je;e.setAttribute("position",this._attrPosition);let t=new an({color:16711935,depthTest:!1,depthWrite:!1});this._line=new Zi(e,t),this.add(this._line),this.constraint=n}updateMatrixWorld(n){rs.setFromMatrixPosition(this.constraint.destination.matrixWorld),this._attrPosition.setXYZ(0,rs.x,rs.y,rs.z),this.constraint.source&&rs.setFromMatrixPosition(this.constraint.source.matrixWorld),this._attrPosition.setXYZ(1,rs.x,rs.y,rs.z),this._attrPosition.needsUpdate=!0,super.updateMatrixWorld(n)}};cw=new E,uw=new E;Mh=class{constructor(n,e){this.destination=n,this.source=e,this.weight=1}},dw=new E,fw=new E,pw=new E,mw=new Ee,gw=new Ee,_w=new Ee,xw=class extends Mh{get aimAxis(){return this._aimAxis}set aimAxis(n){this._aimAxis=n,this._v3AimAxis.set(n==="PositiveX"?1:n==="NegativeX"?-1:0,n==="PositiveY"?1:n==="NegativeY"?-1:0,n==="PositiveZ"?1:n==="NegativeZ"?-1:0)}get dependencies(){let n=new Set([this.source]);return this.destination.parent&&n.add(this.destination.parent),n}constructor(n,e){super(n,e),this._aimAxis="PositiveX",this._v3AimAxis=new E(1,0,0),this._dstRestQuat=new Ee}setInitState(){this._dstRestQuat.copy(this.destination.quaternion)}update(){this.destination.updateWorldMatrix(!0,!1),this.source.updateWorldMatrix(!0,!1);let n=mw.identity(),e=gw.identity();this.destination.parent&&(hw(this.destination.parent.matrixWorld,n),gl(e.copy(n)));let t=dw.copy(this._v3AimAxis).applyQuaternion(this._dstRestQuat).applyQuaternion(n),i=rm(this.source.matrixWorld,fw).sub(rm(this.destination.matrixWorld,pw)).normalize(),s=_w.setFromUnitVectors(t,i).premultiply(e).multiply(n).multiply(this._dstRestQuat);this.destination.quaternion.copy(this._dstRestQuat).slerp(s,this.weight)}};yw=class{constructor(){this._constraints=new Set,this._objectConstraintsMap=new Map}get constraints(){return this._constraints}addConstraint(n){this._constraints.add(n);let e=this._objectConstraintsMap.get(n.destination);e==null&&(e=new Set,this._objectConstraintsMap.set(n.destination,e)),e.add(n)}deleteConstraint(n){this._constraints.delete(n),this._objectConstraintsMap.get(n.destination).delete(n)}setInitState(){let n=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,n,e,i=>i.setInitState())}update(){let n=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,n,e,i=>i.update())}_processConstraint(n,e,t,i){if(t.has(n))return;if(e.has(n))throw new Error("VRMNodeConstraintManager: Circular dependency detected while updating constraints");e.add(n);let s=n.dependencies;for(let r of s)vw(r,o=>{let a=this._objectConstraintsMap.get(o);if(a)for(let l of a)this._processConstraint(l,e,t,i)});i(n),t.add(n)}},Mw=new Ee,Ew=new Ee,Tw=class extends Mh{get dependencies(){return new Set([this.source])}constructor(n,e){super(n,e),this._dstRestQuat=new Ee,this._invSrcRestQuat=new Ee}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),gl(this._invSrcRestQuat.copy(this.source.quaternion))}update(){let n=Mw.copy(this._invSrcRestQuat).multiply(this.source.quaternion),e=Ew.copy(this._dstRestQuat).multiply(n);this.destination.quaternion.copy(this._dstRestQuat).slerp(e,this.weight)}},ww=new E,Sw=new Ee,bw=new Ee,Rw=class extends Mh{get rollAxis(){return this._rollAxis}set rollAxis(n){this._rollAxis=n,this._v3RollAxis.set(n==="X"?1:0,n==="Y"?1:0,n==="Z"?1:0)}get dependencies(){return new Set([this.source])}constructor(n,e){super(n,e),this._rollAxis="X",this._v3RollAxis=new E(1,0,0),this._dstRestQuat=new Ee,this._invDstRestQuat=new Ee,this._invSrcRestQuatMulDstRestQuat=new Ee}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),gl(this._invDstRestQuat.copy(this._dstRestQuat)),gl(this._invSrcRestQuatMulDstRestQuat.copy(this.source.quaternion)).multiply(this._dstRestQuat)}update(){let n=Sw.copy(this._invDstRestQuat).multiply(this.source.quaternion).multiply(this._invSrcRestQuatMulDstRestQuat),e=ww.copy(this._v3RollAxis).applyQuaternion(n),i=bw.setFromUnitVectors(e,this._v3RollAxis).premultiply(this._dstRestQuat).multiply(n);this.destination.quaternion.copy(this._dstRestQuat).slerp(i,this.weight)}},Aw=new Set(["1.0","1.0-beta"]),Lm=class Ao{get name(){return Ao.EXTENSION_NAME}constructor(e,t){this.parser=e,this.helperRoot=t==null?void 0:t.helperRoot}afterRoot(e){return sm(this,null,function*(){e.userData.vrmNodeConstraintManager=yield this._import(e)})}_import(e){return sm(this,null,function*(){var t;let i=this.parser.json;if(!(((t=i.extensionsUsed)==null?void 0:t.indexOf(Ao.EXTENSION_NAME))!==-1))return null;let r=new yw,o=yield this.parser.getDependencies("node");return o.forEach((a,l)=>{var c;let u=i.nodes[l],h=(c=u==null?void 0:u.extensions)==null?void 0:c[Ao.EXTENSION_NAME];if(h==null)return;let d=h.specVersion;if(!Aw.has(d)){console.warn(`VRMNodeConstraintLoaderPlugin: Unknown ${Ao.EXTENSION_NAME} specVersion "${d}"`);return}let f=h.constraint;if(f.roll!=null){let g=this._importRollConstraint(a,o,f.roll);r.addConstraint(g)}else if(f.aim!=null){let g=this._importAimConstraint(a,o,f.aim);r.addConstraint(g)}else if(f.rotation!=null){let g=this._importRotationConstraint(a,o,f.rotation);r.addConstraint(g)}}),e.scene.updateMatrixWorld(),r.setInitState(),r})}_importRollConstraint(e,t,i){let{source:s,rollAxis:r,weight:o}=i,a=t[s],l=new Rw(e,a);if(r!=null&&(l.rollAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new ih(l);this.helperRoot.add(c)}return l}_importAimConstraint(e,t,i){let{source:s,aimAxis:r,weight:o}=i,a=t[s],l=new xw(e,a);if(r!=null&&(l.aimAxis=r),o!=null&&(l.weight=o),this.helperRoot){let c=new ih(l);this.helperRoot.add(c)}return l}_importRotationConstraint(e,t,i){let{source:s,weight:r}=i,o=t[s],a=new Tw(e,o);if(r!=null&&(a.weight=r),this.helperRoot){let l=new ih(a);this.helperRoot.add(l)}return a}};Lm.EXTENSION_NAME="VRMC_node_constraint";Cw=Lm,ll=(n,e,t)=>new Promise((i,s)=>{var r=l=>{try{a(t.next(l))}catch(c){s(c)}},o=l=>{try{a(t.throw(l))}catch(c){s(c)}},a=l=>l.done?i(l.value):Promise.resolve(l.value).then(r,o);a((t=t.apply(n,e)).next())}),Eh=class{},sh=new E,Cs=new E,Im=class extends Eh{get type(){return"capsule"}constructor(n){var e,t,i,s;super(),this.offset=(e=n==null?void 0:n.offset)!=null?e:new E(0,0,0),this.tail=(t=n==null?void 0:n.tail)!=null?t:new E(0,0,0),this.radius=(i=n==null?void 0:n.radius)!=null?i:0,this.inside=(s=n==null?void 0:n.inside)!=null?s:!1}calculateCollision(n,e,t,i){sh.setFromMatrixPosition(n),Cs.subVectors(this.tail,this.offset).applyMatrix4(n),Cs.sub(sh);let s=Cs.lengthSq();i.copy(e).sub(sh);let r=Cs.dot(i);r<=0||(s<=r||Cs.multiplyScalar(r/s),i.sub(Cs));let o=i.length(),a=this.inside?this.radius-t-o:o-t-this.radius;return a<0&&(i.multiplyScalar(1/o),this.inside&&i.negate()),a}},rh=new E,om=new Ye,Um=class extends Eh{get type(){return"plane"}constructor(n){var e,t;super(),this.offset=(e=n==null?void 0:n.offset)!=null?e:new E(0,0,0),this.normal=(t=n==null?void 0:n.normal)!=null?t:new E(0,0,1)}calculateCollision(n,e,t,i){i.setFromMatrixPosition(n),i.negate().add(e),om.getNormalMatrix(n),rh.copy(this.normal).applyNormalMatrix(om).normalize();let s=i.dot(rh)-t;return i.copy(rh),s}},Pw=new E,Nm=class extends Eh{get type(){return"sphere"}constructor(n){var e,t,i;super(),this.offset=(e=n==null?void 0:n.offset)!=null?e:new E(0,0,0),this.radius=(t=n==null?void 0:n.radius)!=null?t:0,this.inside=(i=n==null?void 0:n.inside)!=null?i:!1}calculateCollision(n,e,t,i){i.subVectors(e,Pw.setFromMatrixPosition(n));let s=i.length(),r=this.inside?this.radius-t-s:s-t-this.radius;return r<0&&(i.multiplyScalar(1/s),this.inside&&i.negate()),r}},oi=new E,Lw=class extends je{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new E,this._currentTail=new E,this._shape=n,this._attrPos=new Ue(new Float32Array(396),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(264),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0);let t=oi.copy(this._shape.tail).divideScalar(this.worldScale);this._currentTail.distanceToSquared(t)>1e-10&&(this._currentTail.copy(t),n=!0),n&&this._buildPosition()}_buildPosition(){oi.copy(this._currentTail).sub(this._currentOffset);let n=oi.length()/this._currentRadius;for(let i=0;i<=16;i++){let s=i/16*Math.PI;this._attrPos.setXYZ(i,-Math.sin(s),-Math.cos(s),0),this._attrPos.setXYZ(17+i,n+Math.sin(s),Math.cos(s),0),this._attrPos.setXYZ(34+i,-Math.sin(s),0,-Math.cos(s)),this._attrPos.setXYZ(51+i,n+Math.sin(s),0,Math.cos(s))}for(let i=0;i<32;i++){let s=i/16*Math.PI;this._attrPos.setXYZ(68+i,0,Math.sin(s),Math.cos(s)),this._attrPos.setXYZ(100+i,n,Math.sin(s),Math.cos(s))}let e=Math.atan2(oi.y,Math.sqrt(oi.x*oi.x+oi.z*oi.z)),t=-Math.atan2(oi.z,oi.x);this.rotateZ(e),this.rotateY(t),this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<34;n++){let e=(n+1)%34;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(68+n*2,34+n,34+e)}for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(136+n*2,68+n,68+e),this._attrIndex.setXY(200+n*2,100+n,100+e)}this._attrIndex.needsUpdate=!0}},Iw=class extends je{constructor(n){super(),this.worldScale=1,this._currentOffset=new E,this._currentNormal=new E,this._shape=n,this._attrPos=new Ue(new Float32Array(18),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(10),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1;this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0),this._currentNormal.equals(this._shape.normal)||(this._currentNormal.copy(this._shape.normal),n=!0),n&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,-.5,-.5,0),this._attrPos.setXYZ(1,.5,-.5,0),this._attrPos.setXYZ(2,.5,.5,0),this._attrPos.setXYZ(3,-.5,.5,0),this._attrPos.setXYZ(4,0,0,0),this._attrPos.setXYZ(5,0,0,.25),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this.lookAt(this._currentNormal),this._attrPos.needsUpdate=!0}_buildIndex(){this._attrIndex.setXY(0,0,1),this._attrIndex.setXY(2,1,2),this._attrIndex.setXY(4,2,3),this._attrIndex.setXY(6,3,0),this._attrIndex.setXY(8,4,5),this._attrIndex.needsUpdate=!0}},Uw=class extends je{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new E,this._shape=n,this._attrPos=new Ue(new Float32Array(288),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(192),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.needsUpdate=!0}},Nw=new E,oh=class extends Me{constructor(n){if(super(),this.matrixAutoUpdate=!1,this.collider=n,this.collider.shape instanceof Nm)this._geometry=new Uw(this.collider.shape);else if(this.collider.shape instanceof Im)this._geometry=new Lw(this.collider.shape);else if(this.collider.shape instanceof Um)this._geometry=new Iw(this.collider.shape);else throw new Error("VRMSpringBoneColliderHelper: Unknown collider shape type detected");let e=new an({color:16711935,depthTest:!1,depthWrite:!1});this._line=new An(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.collider.updateWorldMatrix(!0,!1),this.matrix.copy(this.collider.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=Nw.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(n)}},Dw=class extends je{constructor(n){super(),this.worldScale=1,this._currentRadius=0,this._currentTail=new E,this._springBone=n,this._attrPos=new Ue(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let n=!1,e=this._springBone.settings.hitRadius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,n=!0),this._currentTail.equals(this._springBone.initialLocalChildPosition)||(this._currentTail.copy(this._springBone.initialLocalChildPosition),n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<32;n++){let e=n/16*Math.PI;this._attrPos.setXYZ(n,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+n,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+n,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<32;n++){let e=(n+1)%32;this._attrIndex.setXY(n*2,n,e),this._attrIndex.setXY(64+n*2,32+n,32+e),this._attrIndex.setXY(128+n*2,64+n,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},Hw=new E,Ow=class extends Me{constructor(n){super(),this.matrixAutoUpdate=!1,this.springBone=n,this._geometry=new Dw(this.springBone);let e=new an({color:16776960,depthTest:!1,depthWrite:!1});this._line=new An(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.springBone.bone.updateWorldMatrix(!0,!1),this.matrix.copy(this.springBone.bone.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=Hw.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(n)}},Bw=new E(1,0,0),Fw=new E(0,1,0),kw=new E(0,-1,0),ah=new Ee,Th=class{get internalTotalRotationCache(){return this._totalRotationCache}constructor(){this.rotation=new Ee,this._totalRotationCache=new Ee,this._totalRotationInvCache=new Ee}internalPrecalcRotation(n,e){e.equals(kw)?ah.setFromAxisAngle(Bw,Math.PI):ah.setFromUnitVectors(Fw,e),this._totalRotationCache.copy(n).multiply(ah).multiply(this.rotation),this._totalRotationInvCache.copy(this._totalRotationCache).invert()}},zw=Math.sqrt(Number.EPSILON),Dm=class extends Th{constructor(n){var e,t;super(),this.angle=ht.clamp((e=n==null?void 0:n.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=n==null?void 0:n.rotation)!=null?t:new Ee}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=Math.cos(this.angle),t=!1;if(n.y<e){t=!0;let i=1-n.y*n.y;if(i<zw)n.x=0,n.z=Math.sqrt(1-e*e);else{let s=Math.sqrt((1-e*e)/i);n.x*=s,n.z*=s}n.y=e}return n.applyQuaternion(this._totalRotationCache),t}},fl=4,gn=4*fl,Vw=class extends je{constructor(n){super(),this._limit=n,this._currentAngle=n.angle,this._attrPos=new Ue(new Float32Array(3*(gn+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(2*(gn+4)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,n=!0),n&&this._buildPosition()}_buildPosition(){let n=Math.cos(this._currentAngle),e=Math.sin(this._currentAngle);for(let t=0;t<gn;t++){let i=2*Math.PI*(t/gn);this._attrPos.setXYZ(t,e*Math.cos(i),n,e*Math.sin(i))}this._attrPos.setXYZ(gn,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<gn;n++){let e=(n+1)%gn;this._attrIndex.setXY(n*2,n,e)}this._attrIndex.setXY(gn*2,gn,0),this._attrIndex.setXY(gn*2+2,gn,fl),this._attrIndex.setXY(gn*2+4,gn,2*fl),this._attrIndex.setXY(gn*2+6,gn,3*fl),this._attrIndex.needsUpdate=!0}},Gw=Math.sqrt(Number.EPSILON),Hm=class extends Th{constructor(n){var e,t;super(),this.angle=ht.clamp((e=n==null?void 0:n.angle)!=null?e:Math.PI,0,Math.PI),this.rotation=(t=n==null?void 0:n.rotation)!=null?t:new Ee}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=!1,t=n.y*n.y+n.z*n.z;if(t<Gw)e=!0,n.set(0,1,0);else{if(n.x!==0){e=!0;let s=1/Math.sqrt(t);n.set(0,n.y*s,n.z*s)}let i=Math.cos(this.angle);if(n.y<i){e=!0;let s=Math.sqrt(1-i*i),r=n.z<0?-1:1;n.y=i,n.z=s*r}}return n.applyQuaternion(this._totalRotationCache),e}},jn=17,Ww=class extends je{constructor(n){super(),this._limit=n,this._currentAngle=n.angle,this._attrPos=new Ue(new Float32Array(3*(jn+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(2*(jn+1)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<jn;n++){let e=this._currentAngle*(2*(n/(jn-1))-1);this._attrPos.setXYZ(n,0,Math.cos(e),Math.sin(e))}this._attrPos.setXYZ(jn,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<jn-1;n++)this._attrIndex.setXY(n*2,n,n+1);this._attrIndex.setXY(jn*2-2,jn-1,jn),this._attrIndex.setXY(jn*2,jn,0),this._attrIndex.needsUpdate=!0}},am=Math.sqrt(Number.EPSILON),Om=class extends Th{constructor(n){var e,t,i;super(),this.pitch=ht.clamp((e=n==null?void 0:n.pitch)!=null?e:Math.PI,0,Math.PI),this.yaw=ht.clamp((t=n==null?void 0:n.yaw)!=null?t:Math.PI/2,0,Math.PI/2),this.rotation=(i=n==null?void 0:n.rotation)!=null?i:new Ee}calculateLimit(n){n.applyQuaternion(this._totalRotationInvCache);let e=!1,t;n.y<-1+am?t=Math.PI:Math.abs(n.x)>1-am?t=0:t=Math.atan2(n.z,n.y);let i=Math.asin(ht.clamp(n.x,-1,1));Math.abs(t)>this.pitch&&(e=!0,t=this.pitch*Math.sign(t)),Math.abs(i)>this.yaw&&(e=!0,i=this.yaw*Math.sign(i));let s=Math.cos(i),r=Math.sin(i);return n.set(r,s*Math.cos(t),s*Math.sin(t)),n.applyQuaternion(this._totalRotationCache),e}},Ze=17,Xw=class extends je{constructor(n){super(),this._limit=n,this._currentPitch=n.pitch,this._currentYaw=n.yaw,this._attrPos=new Ue(new Float32Array(3*(Ze+4*(Ze-1)+1)),3),this.setAttribute("position",this._attrPos),this._attrIndex=new Ue(new Uint16Array(2*(5*(Ze-1)+6)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let n=!1;this._currentPitch!==this._limit.pitch&&(this._currentPitch=this._limit.pitch,n=!0),this._currentYaw!==this._limit.yaw&&(this._currentYaw=this._limit.yaw,n=!0),n&&this._buildPosition()}_buildPosition(){for(let n=0;n<Ze;n++){let e=this._currentPitch*(2*(n/(Ze-1))-1);this._attrPos.setXYZ(n,0,Math.cos(e),Math.sin(e))}{let n=Math.cos(this._currentYaw),e=Math.sin(this._currentYaw);for(let t=0;t<Ze-1;t++){let i=this._currentPitch*(2*(t/(Ze-1))-1),s=Math.cos(i),r=Math.sin(i);this._attrPos.setXYZ(Ze+t,e,n*s,n*r),this._attrPos.setXYZ(Ze+2*(Ze-1)+t,-e,n*s,-n*r)}}{let n=Math.cos(this._currentPitch),e=Math.sin(this._currentPitch);for(let t=0;t<Ze-1;t++){let i=this._currentYaw*(2*(t/(Ze-1))-1),s=Math.cos(i),r=Math.sin(i);this._attrPos.setXYZ(Ze+Ze-1+t,-r,s*n,s*e),this._attrPos.setXYZ(Ze+3*(Ze-1)+t,r,s*n,-s*e)}}this._attrPos.setXYZ(Ze+4*(Ze-1),0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let n=0;n<Ze-1;n++)this._attrIndex.setXY(n*2,n,n+1);for(let n=0;n<4*(Ze-1);n++){let e=(n+1)%(4*(Ze-1));this._attrIndex.setXY(2*(Ze-1+n),Ze+n,Ze+e)}this._attrIndex.setXY(2*(5*(Ze-1)),Ze+4*(Ze-1),0),this._attrIndex.setXY(2*(5*(Ze-1)+1),Ze+4*(Ze-1),Ze-1),this._attrIndex.setXY(2*(5*(Ze-1)+2),Ze+4*(Ze-1),Ze),this._attrIndex.setXY(2*(5*(Ze-1)+3),Ze+4*(Ze-1),Ze+(Ze-1)),this._attrIndex.setXY(2*(5*(Ze-1)+4),Ze+4*(Ze-1),Ze+2*(Ze-1)),this._attrIndex.setXY(2*(5*(Ze-1)+5),Ze+4*(Ze-1),Ze+3*(Ze-1)),this._attrIndex.needsUpdate=!0}},lm=new E,cm=new E,lh=class extends Me{constructor(n,e){if(super(),this.matrixAutoUpdate=!1,this.limit=n,this.joint=e,this.limit instanceof Dm)this._geometry=new Vw(this.limit);else if(this.limit instanceof Hm)this._geometry=new Ww(this.limit);else if(this.limit instanceof Om)this._geometry=new Xw(this.limit);else throw new Error("VRMSpringBoneLimitHelper: Unknown limit type detected");let t=new an({color:65535,depthTest:!1,depthWrite:!1});this._line=new An(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(n){this.joint.bone.updateWorldMatrix(!0,!1),this.joint.bone.getWorldPosition(lm),cm.setScalar(.5*this.joint.worldSpaceBoneLength),this.matrix.compose(lm,this.limit.internalTotalRotationCache,cm),this._geometry.update(),super.updateMatrixWorld(n)}},ch=class extends pt{constructor(n){super(),this.colliderMatrix=new Be,this.shape=n}updateWorldMatrix(n,e){super.updateWorldMatrix(n,e),qw(this.colliderMatrix,this.matrixWorld,this.shape.offset)}};Yw=new Be;Zw=class{constructor(n){this._inverseCache=new Be,this._shouldUpdateInverse=!0,this.matrix=n;let e={set:(t,i,s)=>(this._shouldUpdateInverse=!0,t[i]=s,!0)};this._originalElements=n.elements,n.elements=new Proxy(n.elements,e)}get inverse(){return this._shouldUpdateInverse&&(jw(this._inverseCache.copy(this.matrix)),this._shouldUpdateInverse=!1),this._inverseCache}revert(){this.matrix.elements=this._originalElements}},$w=new E,Jw=new E;uh=new Be,Tr=new E,bo=new E,cl=new Ee,hh=new Be,um=new Be,Ro=new E,Ps=new E,Qw=class{constructor(n,e,t={},i=[]){this._currentTail=new E,this._prevTail=new E,this._boneAxis=new E,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new Be,this._initialLocalRotation=new Ee,this._initialLocalChildPosition=new E;var s,r,o,a,l,c;this.bone=n,this.bone.matrixAutoUpdate=!1,this.child=e,this.settings={hitRadius:(s=t.hitRadius)!=null?s:0,stiffness:(r=t.stiffness)!=null?r:1,gravityPower:(o=t.gravityPower)!=null?o:0,gravityDir:(l=(a=t.gravityDir)==null?void 0:a.clone())!=null?l:new E(0,-1,0),dragForce:(c=t.dragForce)!=null?c:.4},this.limit=null,this.colliderGroups=i}get worldSpaceBoneLength(){return this._worldSpaceBoneLength}get dependencies(){let n=new Set,e=this.bone.parent;e&&n.add(e);for(let t=0;t<this.colliderGroups.length;t++)for(let i=0;i<this.colliderGroups[t].colliders.length;i++)n.add(this.colliderGroups[t].colliders[i]);return n}get center(){return this._center}set center(n){var e;(e=this._center)!=null&&e.userData.inverseCacheProxy&&(this._center.userData.inverseCacheProxy.revert(),delete this._center.userData.inverseCacheProxy),this._center=n,this._center&&(this._center.userData.inverseCacheProxy||(this._center.userData.inverseCacheProxy=new Zw(this._center.matrixWorld)))}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:uh}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);let n=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(n),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);let n=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(n),this._prevTail.copy(this._currentTail)}update(n){var e;if(n<=0)return;this._calcWorldSpaceBoneLength(),hh.copy(this._parentMatrixWorld).multiply(this._initialLocalMatrix),um.copy(hh).invert(),Ro.setFromMatrixPosition(this.bone.matrixWorld),this.limit&&(this.bone.parent?Kw(this.bone.parent,cl):cl.identity(),cl.multiply(this._initialLocalRotation).normalize(),this.limit.internalPrecalcRotation(cl,this._boneAxis));let t=bo.copy(this._boneAxis).transformDirection(hh);Ps.copy(this._currentTail).add(Tr.subVectors(this._currentTail,this._prevTail).multiplyScalar(1-this.settings.dragForce)).applyMatrix4(this._getMatrixCenterToWorld()).addScaledVector(t,this.settings.stiffness*n).addScaledVector(this.settings.gravityDir,this.settings.gravityPower*n),Ps.sub(Ro).normalize(),(e=this.limit)==null||e.calculateLimit(Ps),Ps.multiplyScalar(this._worldSpaceBoneLength).add(Ro),this._collision(Ps),this._prevTail.copy(this._currentTail),this._currentTail.copy(Ps).applyMatrix4(this._getMatrixWorldToCenter()),this.bone.quaternion.setFromUnitVectors(this._boneAxis,Tr.copy(Ps).applyMatrix4(um).normalize()).premultiply(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(n){var e;for(let t=0;t<this.colliderGroups.length;t++)for(let i=0;i<this.colliderGroups[t].colliders.length;i++){let s=this.colliderGroups[t].colliders[i],r=s.shape.calculateCollision(s.colliderMatrix,n,this.settings.hitRadius,Tr);r<0&&(n.addScaledVector(Tr,-r),n.sub(Ro).normalize(),(e=this.limit)==null||e.calculateLimit(n),n.multiplyScalar(this._worldSpaceBoneLength).add(Ro))}}_calcWorldSpaceBoneLength(){Tr.setFromMatrixPosition(this.bone.matrixWorld),this.child?bo.setFromMatrixPosition(this.child.matrixWorld):(bo.copy(this._initialLocalChildPosition),bo.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=Tr.sub(bo).length()}_getMatrixCenterToWorld(){return this._center?this._center.matrixWorld:uh}_getMatrixWorldToCenter(){return this._center?this._center.userData.inverseCacheProxy.inverse:uh}};hm=class{constructor(){this._joints=new Set,this._sortedJoints=[],this._hasWarnedCircularDependency=!1,this._ancestors=[],this._objectSpringBonesMap=new Map,this._isSortedJointsDirty=!1,this._relevantChildrenUpdated=this._relevantChildrenUpdated.bind(this)}get joints(){return this._joints}get springBones(){return console.warn("VRMSpringBoneManager: springBones is deprecated. use joints instead."),this._joints}get colliderGroups(){let n=new Set;return this._joints.forEach(e=>{e.colliderGroups.forEach(t=>{n.add(t)})}),Array.from(n)}get colliders(){let n=new Set;return this.colliderGroups.forEach(e=>{e.colliders.forEach(t=>{n.add(t)})}),Array.from(n)}addJoint(n){this._joints.add(n);let e=this._objectSpringBonesMap.get(n.bone);e==null&&(e=new Set,this._objectSpringBonesMap.set(n.bone,e)),e.add(n),this._isSortedJointsDirty=!0}addSpringBone(n){console.warn("VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead."),this.addJoint(n)}deleteJoint(n){this._joints.delete(n),this._objectSpringBonesMap.get(n.bone).delete(n),this._isSortedJointsDirty=!0}deleteSpringBone(n){console.warn("VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead."),this.deleteJoint(n)}setInitState(){this._sortJoints();for(let n=0;n<this._sortedJoints.length;n++){let e=this._sortedJoints[n];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.setInitState()}}reset(){this._sortJoints();for(let n=0;n<this._sortedJoints.length;n++){let e=this._sortedJoints[n];e.bone.updateMatrix(),e.bone.updateWorldMatrix(!1,!1),e.reset()}}update(n){this._sortJoints();for(let e=0;e<this._ancestors.length;e++)this._ancestors[e].updateWorldMatrix(e===0,!1);for(let e=0;e<this._sortedJoints.length;e++){let t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.update(n),vh(t.bone,this._relevantChildrenUpdated)}}_sortJoints(){if(!this._isSortedJointsDirty)return;let n=[],e=new Set,t=new Set,i=new Set;for(let r of this._joints)this._insertJointSort(r,e,t,n,i);this._sortedJoints=n;let s=tS(i);this._ancestors=[],s&&(this._ancestors.push(s),vh(s,r=>{var o,a;return((a=(o=this._objectSpringBonesMap.get(r))==null?void 0:o.size)!=null?a:0)>0?!0:(this._ancestors.push(r),!1)})),this._isSortedJointsDirty=!1}_insertJointSort(n,e,t,i,s){if(t.has(n))return;if(e.has(n)){this._hasWarnedCircularDependency||(console.warn("VRMSpringBoneManager: Circular dependency detected"),this._hasWarnedCircularDependency=!0);return}e.add(n);let r=n.dependencies;for(let o of r){let a=!1,l=null;eS(o,c=>{let u=this._objectSpringBonesMap.get(c);if(u)for(let h of u)a=!0,this._insertJointSort(h,e,t,i,s);else a||(l=c)}),l&&s.add(l)}i.push(n),t.add(n)}_relevantChildrenUpdated(n){var e,t;return((t=(e=this._objectSpringBonesMap.get(n))==null?void 0:e.size)!=null?t:0)>0?!0:(n.updateWorldMatrix(!1,!1),!1)}},dm="VRMC_springBone_extended_collider",dh="VRMC_springBone_limit",nS=new Set(["1.0","1.0-beta"]),iS=new Set(["1.0"]),sS=new Set(["1.0","1.0-draft"]),Bm=class Sr{get name(){return Sr.EXTENSION_NAME}constructor(e,t){var i,s;this.parser=e,this.jointHelperRoot=t==null?void 0:t.jointHelperRoot,this.colliderHelperRoot=t==null?void 0:t.colliderHelperRoot,this.limitHelperRoot=t==null?void 0:t.limitHelperRoot,this.useExtendedColliders=(i=t==null?void 0:t.useExtendedColliders)!=null?i:!0,this.useLimits=(s=t==null?void 0:t.useLimits)!=null?s:!0}afterRoot(e){return ll(this,null,function*(){e.userData.vrmSpringBoneManager=yield this._import(e)})}_import(e){return ll(this,null,function*(){let t=yield this._v1Import(e);if(t!=null)return t;let i=yield this._v0Import(e);return i!=null?i:null})}_v1Import(e){return ll(this,null,function*(){var t,i,s,r,o;let a=e.parser.json;if(!(((t=a.extensionsUsed)==null?void 0:t.indexOf(Sr.EXTENSION_NAME))!==-1))return null;let c=new hm,u=yield e.parser.getDependencies("node"),h=(i=a.extensions)==null?void 0:i[Sr.EXTENSION_NAME];if(!h)return null;let d=h.specVersion;if(!nS.has(d))return console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Sr.EXTENSION_NAME} specVersion "${d}"`),null;let f=(s=h.colliders)==null?void 0:s.map((_,m)=>{var p,v,x,y,T,w,R,I,M,S,L,B,X,P,O;let G=u[_.node];if(G==null)return console.warn(`VRMSpringBoneLoaderPlugin: The collider #${m} attempted to reference a node #${_.node} but not found. Skipping the collider`),null;let D=_.shape,F=(p=_.extensions)==null?void 0:p[dm];if(this.useExtendedColliders&&F!=null){let k=F.specVersion;if(!iS.has(k))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${dm} specVersion "${k}". Fallbacking to the ${Sr.EXTENSION_NAME} definition`);else{let W=F.shape;if(W.sphere)return this._importSphereCollider(G,{offset:new E().fromArray((v=W.sphere.offset)!=null?v:[0,0,0]),radius:(x=W.sphere.radius)!=null?x:0,inside:(y=W.sphere.inside)!=null?y:!1});if(W.capsule)return this._importCapsuleCollider(G,{offset:new E().fromArray((T=W.capsule.offset)!=null?T:[0,0,0]),radius:(w=W.capsule.radius)!=null?w:0,tail:new E().fromArray((R=W.capsule.tail)!=null?R:[0,0,0]),inside:(I=W.capsule.inside)!=null?I:!1});if(W.plane)return this._importPlaneCollider(G,{offset:new E().fromArray((M=W.plane.offset)!=null?M:[0,0,0]),normal:new E().fromArray((S=W.plane.normal)!=null?S:[0,0,1])})}}if(D.sphere)return this._importSphereCollider(G,{offset:new E().fromArray((L=D.sphere.offset)!=null?L:[0,0,0]),radius:(B=D.sphere.radius)!=null?B:0,inside:!1});if(D.capsule)return this._importCapsuleCollider(G,{offset:new E().fromArray((X=D.capsule.offset)!=null?X:[0,0,0]),radius:(P=D.capsule.radius)!=null?P:0,tail:new E().fromArray((O=D.capsule.tail)!=null?O:[0,0,0]),inside:!1});console.warn(`VRMSpringBoneLoaderPlugin: The collider #${m} has no valid shape. Skipping the collider`)}),g=(r=h.colliderGroups)==null?void 0:r.map((_,m)=>{var p;return{colliders:((p=_.colliders)!=null?p:[]).map(x=>{let y=f==null?void 0:f[x];return y==null?(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${m} attempted to reference a collider #${x} but not found. Skipping the collider`),null):y}).filter(x=>x!=null),name:_.name}});return(o=h.springs)==null||o.forEach((_,m)=>{var p;let v=_.joints;if(v==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring #${m} has no joints. Skipping the spring`);return}let x=(p=_.colliderGroups)==null?void 0:p.map(w=>{let R=g==null?void 0:g[w];return R==null?(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${m} attempted to reference a collider group #${w} but not found. Skipping the collider group`),null):R}).filter(w=>w!=null),y=_.center!=null?u[_.center]:void 0,T;v.forEach(w=>{if(T){let R=T.node,I=u[R],M=w.node,S=u[M],L={hitRadius:T.hitRadius,dragForce:T.dragForce,gravityPower:T.gravityPower,stiffness:T.stiffness,gravityDir:T.gravityDir!=null?new E().fromArray(T.gravityDir):void 0},B=this._importJoint(I,S,L,x);y&&(B.center=y);let X=this._tryImportLimitFromSchema(B,T);X&&(B.limit=X),c.addJoint(B)}T=w})}),c.setInitState(),c})}_v0Import(e){return ll(this,null,function*(){var t,i,s;let r=e.parser.json;if(!(((t=r.extensionsUsed)==null?void 0:t.indexOf("VRM"))!==-1))return null;let a=(i=r.extensions)==null?void 0:i.VRM,l=a==null?void 0:a.secondaryAnimation;if(!l)return null;let c=l==null?void 0:l.boneGroups;if(!c)return null;let u=new hm,h=yield e.parser.getDependencies("node"),d=(s=l.colliderGroups)==null?void 0:s.map((f,g)=>{var _;let m=h[f.node];return m==null?(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${g} attempted to reference a node #${f.node} but not found. Skipping the collider group`),null):{colliders:((_=f.colliders)!=null?_:[]).map((v,x)=>{var y,T,w;let R=new E(0,0,0);return v.offset&&R.set((y=v.offset.x)!=null?y:0,(T=v.offset.y)!=null?T:0,v.offset.z?-v.offset.z:0),this._importSphereCollider(m,{offset:R,radius:(w=v.radius)!=null?w:0,inside:!1})})}});return c==null||c.forEach((f,g)=>{let _=f.bones;_&&_.forEach(m=>{var p,v,x,y;let T=h[m];if(T==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring bone group #${g} attempted to reference a node #${m} but not found. Skipping the node`);return}let w=new E;f.gravityDir?w.set((p=f.gravityDir.x)!=null?p:0,(v=f.gravityDir.y)!=null?v:0,(x=f.gravityDir.z)!=null?x:0):w.set(0,-1,0);let R=f.center!=null?h[f.center]:void 0,I={hitRadius:f.hitRadius,dragForce:f.dragForce,gravityPower:f.gravityPower,stiffness:f.stiffiness,gravityDir:w},M=(y=f.colliderGroups)==null?void 0:y.map(S=>{let L=d==null?void 0:d[S];return L==null?(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${g} attempted to reference a collider group #${S} but not found. Skipping the collider group`),null):L}).filter(S=>S!=null);T.traverse(S=>{var L;let B=(L=S.children[0])!=null?L:null,X=this._importJoint(S,B,I,M);R&&(X.center=R),u.addJoint(X)})})}),e.scene.updateMatrixWorld(),u.setInitState(),u})}_importJoint(e,t,i,s){let r=new Qw(e,t,i,s);if(this.jointHelperRoot){let o=new Ow(r);this.jointHelperRoot.add(o),o.renderOrder=this.jointHelperRoot.renderOrder}return r}_importSphereCollider(e,t){let i=new Nm(t),s=new ch(i);if(e.add(s),this.colliderHelperRoot){let r=new oh(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importCapsuleCollider(e,t){let i=new Im(t),s=new ch(i);if(e.add(s),this.colliderHelperRoot){let r=new oh(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importPlaneCollider(e,t){let i=new Um(t),s=new ch(i);if(e.add(s),this.colliderHelperRoot){let r=new oh(s);this.colliderHelperRoot.add(r),r.renderOrder=this.colliderHelperRoot.renderOrder}return s}_importLimitCone(e,t){let i=new Dm(t);if(this.limitHelperRoot){let s=new lh(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_importLimitHinge(e,t){let i=new Hm(t);if(this.limitHelperRoot){let s=new lh(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_importLimitSpherical(e,t){let i=new Om(t);if(this.limitHelperRoot){let s=new lh(i,e);this.limitHelperRoot.add(s),s.renderOrder=this.limitHelperRoot.renderOrder}return i}_tryImportLimitFromSchema(e,t){var i,s,r,o;if(!this.useLimits)return;let a=(i=t.extensions)==null?void 0:i[dh];if(a!=null){let l=a.specVersion;if(!sS.has(l))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${dh} specVersion "${l}". Ignoring the limit`);else{l==="1.0-draft"&&console.warn(`VRMSpringBoneLoaderPlugin: Using a draft spec version of ${dh}: 1.0-draft. Some behaviors may be different. Consider updating the model file.`);let c=a.limit;if(c.cone)return this._importLimitCone(e,{angle:c.cone.angle,rotation:new Ee().fromArray((s=c.cone.rotation)!=null?s:[0,0,0,1])});if(c.hinge)return this._importLimitHinge(e,{angle:c.hinge.angle,rotation:new Ee().fromArray((r=c.hinge.rotation)!=null?r:[0,0,0,1])});if(c.spherical)return this._importLimitSpherical(e,{pitch:c.spherical.pitch,yaw:c.spherical.yaw,rotation:new Ee().fromArray((o=c.spherical.rotation)!=null?o:[0,0,0,1])});console.warn("VRMSpringBoneLoaderPlugin: Unknown limit type. Ignoring the limit");return}}}};Bm.EXTENSION_NAME="VRMC_springBone";rS=Bm,Fm=class{get name(){return"VRMLoaderPlugin"}constructor(n,e){var t,i,s,r,o,a,l,c,u,h;this.parser=n;let d=e==null?void 0:e.helperRoot,f=e==null?void 0:e.autoUpdateHumanBones;this.expressionPlugin=(t=e==null?void 0:e.expressionPlugin)!=null?t:new hT(n),this.firstPersonPlugin=(i=e==null?void 0:e.firstPersonPlugin)!=null?i:new fT(n),this.humanoidPlugin=(s=e==null?void 0:e.humanoidPlugin)!=null?s:new yT(n,{helperRoot:d,autoUpdateHumanBones:f}),this.lookAtPlugin=(r=e==null?void 0:e.lookAtPlugin)!=null?r:new DT(n,{helperRoot:d}),this.metaPlugin=(o=e==null?void 0:e.metaPlugin)!=null?o:new BT(n),this.mtoonMaterialPlugin=(a=e==null?void 0:e.mtoonMaterialPlugin)!=null?a:new QT(n),this.materialsHDREmissiveMultiplierPlugin=(l=e==null?void 0:e.materialsHDREmissiveMultiplierPlugin)!=null?l:new tw(n),this.materialsV0CompatPlugin=(c=e==null?void 0:e.materialsV0CompatPlugin)!=null?c:new lw(n),this.springBonePlugin=(u=e==null?void 0:e.springBonePlugin)!=null?u:new rS(n,{colliderHelperRoot:d,jointHelperRoot:d}),this.nodeConstraintPlugin=(h=e==null?void 0:e.nodeConstraintPlugin)!=null?h:new Cw(n,{helperRoot:d})}beforeRoot(){return rl(this,null,function*(){yield this.materialsV0CompatPlugin.beforeRoot(),yield this.mtoonMaterialPlugin.beforeRoot()})}loadMesh(n){return rl(this,null,function*(){return yield this.mtoonMaterialPlugin.loadMesh(n)})}getMaterialType(n){let e=this.mtoonMaterialPlugin.getMaterialType(n);return e!=null?e:null}extendMaterialParams(n,e){return rl(this,null,function*(){yield this.materialsHDREmissiveMultiplierPlugin.extendMaterialParams(n,e),yield this.mtoonMaterialPlugin.extendMaterialParams(n,e)})}afterRoot(n){return rl(this,null,function*(){yield this.metaPlugin.afterRoot(n),yield this.humanoidPlugin.afterRoot(n),yield this.expressionPlugin.afterRoot(n),yield this.lookAtPlugin.afterRoot(n),yield this.firstPersonPlugin.afterRoot(n),yield this.springBonePlugin.afterRoot(n),yield this.nodeConstraintPlugin.afterRoot(n),yield this.mtoonMaterialPlugin.afterRoot(n);let e=n.userData.vrmMeta,t=n.userData.vrmHumanoid;if(e&&t){let i=new kT({scene:n.scene,expressionManager:n.userData.vrmExpressionManager,firstPerson:n.userData.vrmFirstPerson,humanoid:t,lookAt:n.userData.vrmLookAt,meta:e,materials:n.userData.vrmMToonMaterials,springBoneManager:n.userData.vrmSpringBoneManager,nodeConstraintManager:n.userData.vrmNodeConstraintManager});n.userData.vrm=i}})}};fh=class{constructor(){this._objectIndexMap=new Map,this._index=0}get(n){return this._objectIndexMap.get(n)}getOrCreate(n){let e=this._objectIndexMap.get(n);return e==null&&(e=this._index,this._objectIndexMap.set(n,e),this._index++),e}};Pi=class{constructor(){}};Pi.combineMorphs=aS;Pi.combineSkeletons=lS;Pi.deepDispose=_S;Pi.removeUnnecessaryJoints=xS;Pi.removeUnnecessaryVertices=RS;Pi.rotateVRM0=AS;});function Vm(n){let e=new Map,t=new Map,i=n.clone();return Gm(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Gm(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Gm(n.children[i],e.children[i],t)}var Wm=Vn(()=>{});function qm(n="./assets/HairSample_Male.vrm"){return new Promise((e,t)=>{let i=new il;i.register(s=>new Fm(s)),i.load(n,s=>{let r=s.userData.vrm;Pi.removeUnnecessaryJoints(r.scene),Pi.rotateVRM0(r),r.scene.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.frustumCulled=!1)}),os.ready=!0,os.scene=r.scene,os.vrm=r,os.waiters.forEach(o=>o(r.scene)),os.waiters.length=0,e(r)},void 0,t)})}function Xm(n,e){for(let[t,i]of Object.entries(PS)){let s=e[t];s!=null&&Object.keys(n).forEach(r=>{i.some(o=>r.includes(o))&&n[r].color.setHex(s)})}}function wh(n={}){if(!os.scene)return null;let e=Vm(os.scene),t={};e.traverse(o=>{if(!o.isMesh)return;let a=Array.isArray(o.material)?o.material:[o.material];o.material=Array.isArray(o.material)?a.map(c=>c.clone()):a[0].clone(),(Array.isArray(o.material)?o.material:[o.material]).forEach(c=>{c.name&&(t[c.name]=c)}),o.castShadow=!0,o.frustumCulled=!1});let i={};e.traverse(o=>{o.isBone&&(i[o.name]=o)});let s=new Map;return Object.values(i).forEach(o=>s.set(o,o.quaternion.clone())),Xm(t,n),{root:e,bones:i,rest:s,mats:t,vrm:os.vrm,applyLook:o=>Xm(t,o),byName:o=>i[CS[o]]}}var CS,os,PS,Ym=Vn(()=>{Ap();zm();Wm();CS={hips:"J_Bip_C_Hips",spine:"J_Bip_C_Spine",chest:"J_Bip_C_Chest",upperChest:"J_Bip_C_UpperChest",neck:"J_Bip_C_Neck",head:"J_Bip_C_Head",leftShoulder:"J_Bip_L_Shoulder",rightShoulder:"J_Bip_R_Shoulder",leftUpperArm:"J_Bip_L_UpperArm",rightUpperArm:"J_Bip_R_UpperArm",leftLowerArm:"J_Bip_L_LowerArm",rightLowerArm:"J_Bip_R_LowerArm",leftHand:"J_Bip_L_Hand",rightHand:"J_Bip_R_Hand",leftUpperLeg:"J_Bip_L_UpperLeg",rightUpperLeg:"J_Bip_R_UpperLeg",leftLowerLeg:"J_Bip_L_LowerLeg",rightLowerLeg:"J_Bip_R_LowerLeg",leftFoot:"J_Bip_L_Foot",rightFoot:"J_Bip_R_Foot"},os={ready:!1,scene:null,waiters:[]};PS={hair:["Hair"],tops:["Tops"],bottoms:["Bottoms"],shoes:["Shoes"],iris:["EyeIris"],skin:["Face_00_SKIN","Body_00_SKIN"]}});function Co(n){n.rest.forEach((e,t)=>t.quaternion.copy(e))}function st(n,e,t,i){if(!i)return;let s=n.byName?n.byName(e):n.bones[e];if(!s)return;let r=n.rest.get(s);jm.copy(t).applyQuaternion(LS.copy(r).invert()).normalize(),s.quaternion.multiply(new Ee().setFromAxisAngle(jm,i))}function Po(n,e=1.25){st(n,"leftUpperArm",it.z,e),st(n,"rightUpperArm",it.z,-e),st(n,"leftLowerArm",it.z,.12),st(n,"rightLowerArm",it.z,-.12)}function Zm(n,e,t=0){Co(n),Po(n,1.22);let i=Math.sin(e*1.5+t);return st(n,"chest",it.x,i*.025),st(n,"spine",it.y,Math.sin(e*.5+t)*.05),st(n,"head",it.y,Math.sin(e*.6+t)*.16),st(n,"head",it.x,Math.sin(e*.9+t)*.04),st(n,"leftUpperArm",it.x,Math.sin(e*1.1+t)*.05),st(n,"rightUpperArm",it.x,-Math.sin(e*1.1+t)*.05),0}function $m(n,e,t=1){Co(n),Po(n,1.2);let i=Math.sin(e),s=Math.cos(e);return st(n,"leftUpperLeg",it.x,-i*.55*t),st(n,"rightUpperLeg",it.x,i*.55*t),st(n,"leftLowerLeg",it.x,Math.max(0,i)*.55*t),st(n,"rightLowerLeg",it.x,Math.max(0,-i)*.55*t),st(n,"leftFoot",it.x,-Math.max(0,i)*.25*t),st(n,"rightFoot",it.x,-Math.max(0,-i)*.25*t),st(n,"leftUpperArm",it.x,i*.42*t),st(n,"rightUpperArm",it.x,-i*.42*t),st(n,"leftLowerArm",it.x,-.15-Math.max(0,i)*.25),st(n,"rightLowerArm",it.x,-.15-Math.max(0,-i)*.25),st(n,"chest",it.y,i*.08*t),st(n,"hips",it.z,s*.03*t),Math.abs(Math.sin(e))*.035*t}function Jm(n,e){Co(n),Po(n,1.05);let t=Math.sin(e);return st(n,"leftUpperLeg",it.x,-t*.95),st(n,"rightUpperLeg",it.x,t*.95),st(n,"leftLowerLeg",it.x,Math.max(0,t)*1.15),st(n,"rightLowerLeg",it.x,Math.max(0,-t)*1.15),st(n,"leftUpperArm",it.x,t*.8),st(n,"rightUpperArm",it.x,-t*.8),st(n,"leftLowerArm",it.x,-.9),st(n,"rightLowerArm",it.x,-.9),st(n,"spine",it.x,.16),st(n,"chest",it.y,t*.12),Math.abs(Math.sin(e))*.06}function Km(n,e){Co(n),Po(n,1.15);let t=Math.min(1,e/.3),i=e<.3?0:Math.min(1,(e-.3)/.35)*(1-Math.max(0,(e-.65)/.35));return st(n,"chest",it.y,t*.35-i*.55),st(n,"rightUpperArm",it.x,-1.45*i+t*.2),st(n,"rightLowerArm",it.x,-.9*(1-i)*t),st(n,"leftUpperArm",it.x,.5*i),st(n,"leftLowerArm",it.x,-.7),0}function Qm(n,e){Co(n),Po(n,1);let t=Math.min(1,e/.5);return st(n,"leftUpperArm",it.x,-1.1*t),st(n,"rightUpperArm",it.x,-1.1*t),st(n,"leftLowerArm",it.x,-.8*t),st(n,"rightLowerArm",it.x,-.8*t),st(n,"chest",it.x,-.05*t),0}var it,LS,jm,e0=Vn(()=>{be();it={x:new E(1,0,0),y:new E(0,1,0),z:new E(0,0,1)},LS=new Ee,jm=new E});var i0={};ng(i0,{createActor:()=>Mn,preloadVrm:()=>NS,registerActorBackend:()=>bh,setInkViewport:()=>Rh});function bh(n,e){Sh[n]=e}function IS(n,e){let t=e.headband!==void 0?e.headband:n.headband!==!1,i=Mp({...n,headband:t});return{kind:"primitives",root:i.root,parts:i.parts,materials:i.materials,dispose(){i.root.parent&&i.root.parent.remove(i.root)}}}function t0(n=US){if(!vl.promise){window.__vrmState="loading";let e=performance.now();vl.promise=qm(n).then(t=>(vl.avatar=wh({}),window.__vrmState="ok "+Math.round(performance.now()-e)+"ms",t)).catch(t=>{throw window.__vrmState="fail: "+(t&&t.message?t.message:String(t)),t})}return vl.promise}function NS(n){return t0(n)}function Rh(n,e){n>0&&e>0&&n0.uViewport.value.set(n,e)}function HS(n,e){var i,s;let t=(r,o,a)=>{r in n&&(n[r]=a),o in n&&(n[o]=a)};t("shadingToony","shadingToonyFactor",(i=e.toony)!=null?i:.98),t("shadingShift","shadingShiftFactor",(s=e.shift)!=null?s:-.05),t("rimLightingMix","rimLightingMixFactor",0),n.needsUpdate=!0}function OS(n,e,t,i,s={}){var o;let r=(a,l)=>{n.map&&(n.map=null,n.needsUpdate=!0),n.color&&n.color.copy&&n.color.copy(new ue(a)),yl(n,new ue(l))};if(/tops/i.test(e))r(t.tops,i.tops);else if(/bottoms/i.test(e))r(t.bottoms,i.bottoms);else if(/hair/i.test(e)){let a=s.hair;a!=null?(n.map&&n.map.image?(n.map=BS(n.map),n.needsUpdate=!0):n.map&&(n.map=null,n.needsUpdate=!0),n.color&&n.color.setHex&&n.color.setHex(a),yl(n,new ue((o=s.shadeHair)!=null?o:FS(a,.74)))):n.color&&yl(n,n.color.clone().multiplyScalar(.68))}else/skin|body|face|arm|leg/i.test(e)&&n.color&&yl(n,n.color.clone().multiplyScalar(.82))}function BS(n){if(n.__white)return n.__white;let e=n.image,t=e.width||e.videoWidth||256,i=e.height||e.videoHeight||256,s=document.createElement("canvas");s.width=t,s.height=i;let r=s.getContext("2d");r.drawImage(e,0,0,t,i),r.globalCompositeOperation="source-in",r.fillStyle="#ffffff",r.fillRect(0,0,t,i);let o=new Ji(s);return o.flipY=n.flipY,o.wrapS=n.wrapS,o.wrapT=n.wrapT,o.colorSpace=n.colorSpace,o.needsUpdate=!0,n.__white=o,o}function FS(n,e){return new ue(n).multiplyScalar(e).getHex()}function kS(n,e){var a,l,c,u;let t=e.outline!==!1,i=e.dress||{},s={tops:(a=i.tops)!=null?a:14507802,bottoms:(l=i.bottoms)!=null?l:2764605},r={tops:(c=i.shadeTops)!=null?c:12077071,bottoms:(u=i.shadeBottoms)!=null?u:2501692},o=[];if(n.traverse(h=>{if(!h.isMesh)return;h.castShadow=!1,h.frustumCulled=!1;let d=Array.isArray(h.material)?h.material:[h.material];if(d.every(g=>g&&/Outline/i.test(g.name||""))){h.visible=!1;return}d.forEach(g=>{g&&g.isMToonMaterial&&(HS(g,e),OS(g,g.name||"",s,r,i))}),o.push(h)}),t)for(let h of o){if(!h.isSkinnedMesh||!h.visible)continue;let d=new ji(h.geometry,DS);d.bind(h.skeleton,h.bindMatrix),d.frustumCulled=!1,d.renderOrder=1,h.parent.add(d)}}function zS(n,e){let t=new Me,i={kind:"vrm",stoop:e.stoop||0,headYaw:0,root:t,parts:null,rig:null,ready:!1,tick(){},play(s,r,o={}){var c,u,h;let a=this.rig;if(!a)return;s==="idle"?Zm(a,r,o.seed||0):s==="walk"?$m(a,r,(c=o.amount)!=null?c:1):s==="run"?Jm(a,r):s==="punch"?Km(a,(u=o.k)!=null?u:0):s==="cast"&&Qm(a,(h=o.k)!=null?h:0);let l=a.bones&&a.bones.J_Bip_C_Head;if(l&&(l.rotation.x+=.1),this.headYaw&&(l.rotation.y+=this.headYaw),this.stoop){let d=a.bones&&a.bones.J_Bip_C_Spine,f=a.bones&&a.bones.J_Bip_C_Chest;d&&(d.rotation.x+=this.stoop*.55),f&&(f.rotation.x+=this.stoop*.45),l&&(l.rotation.x+=this.stoop*.18)}},dispose(){t.parent&&t.parent.remove(t)}};return t0(e.url).then(()=>{var o;let s=wh(n||{});if(!s)return;let r=s.root;r.scale.setScalar((o=e.scale)!=null?o:.92),r.rotation.y=0,kS(r,e),t.add(r),i.rig=s,i.ready=!0,e.onReady&&e.onReady(i)}).catch(s=>{console.warn("vrm backend failed",s),e.onFail&&e.onFail(s)}),i}function Mn(n,e={}){let t=e.backend||"primitives",s=(Sh[t]||Sh.primitives)(n,e);return s.backendName=t,s}var Sh,US,vl,n0,DS,yl,Ml=Vn(()=>{be();Eo();Ym();e0();Sh={};bh("primitives",IS);US="./assets/HairSample_Male.vrm",vl={promise:null,avatar:null};n0={uPx:{value:1.9},uViewport:{value:new ie(844,390)},uColor:{value:new ue(1774352)}},DS=new Rn({uniforms:n0,vertexShader:`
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
    }`,fragmentShader:"uniform vec3 uColor; void main(){ gl_FragColor = vec4(uColor, 1.0); }",side:Dt});yl=(n,e)=>{for(let t of["shadeColorFactor","shadeColor"])n[t]&&n[t].copy&&n[t].copy(e)};bh("vrm",zS)});be();Eo();Ml();var St=n=>n/60,a0={light1:{startup:St(6),active:St(4),recovery:St(10),damage:34,hitstun:St(20),reach:1.9,arc:1.1,chain:"light2",chainAt:[St(10),St(16)],hitstop:St(4),push:.35},light2:{startup:St(5),active:St(4),recovery:St(11),damage:38,hitstun:St(21),reach:1.95,arc:1.1,chain:"light3",chainAt:[St(11),St(17)],hitstop:St(4),push:.4},light3:{startup:St(7),active:St(5),recovery:St(18),damage:52,hitstun:St(30),reach:2,arc:1.2,chain:null,chainAt:[0,0],hitstop:St(6),push:1.1,launch:!0},launcher:{startup:St(9),active:St(5),recovery:St(22),damage:46,hitstun:St(34),reach:2.1,arc:1,chain:null,chainAt:[0,0],hitstop:St(6),push:.8,launch:!0}},Gt={hpMax:1e3,chakraMax:100,chakraRegen:9,subCharges:2,subRecharge:7,subWindowFrom:St(0),subWindowTo:St(30),subCost:25,subBehind:2.2,ultimateCost:100,ultimateDamage:240,ultimateLength:2.6,guardChip:.18,moveSpeed:3.2,hitstopScale:1};function s0(n,e,t={}){var i,s,r,o,a;return{id:n,side:e,hp:(i=t.hp)!=null?i:Gt.hpMax,hpMax:Gt.hpMax,chakra:(s=t.chakra)!=null?s:20,chakraMax:Gt.chakraMax,pos:{x:(r=t.x)!=null?r:0,z:(o=t.z)!=null?o:0},facing:(a=t.facing)!=null?a:0,action:{kind:"idle",t:0,move:null,hit:!1,connected:!1},comboStep:0,subCharges:Gt.subCharges,subTimer:0,guarding:!1,invuln:0,hitstun:0,hitstop:0,launched:!1}}function l0(n={}){var t,i;let e={state:"fight",t:0,timer:(t=n.timer)!=null?t:99,a:s0("player","player",{x:-2.4,facing:Math.PI/2,chakra:(i=n.chakra)!=null?i:20}),b:s0("enemy","enemy",{x:2.4,facing:-Math.PI/2}),events:[],ultimate:null,winner:null};return e.emit=(s,r={})=>{e.events.push({type:s,...r})},e.drain=()=>e.events.splice(0,e.events.length),e.tick=(s,r,o)=>{if(s=Math.min(s,.05),e.state==="ko")return;if(Math.max(e.a.hitstop,e.b.hitstop)>0){e.a.hitstop=Math.max(0,e.a.hitstop-s),e.b.hitstop=Math.max(0,e.b.hitstop-s);return}if(e.state==="ultimate"){e.ultimate.t+=s;let l=e.ultimate;if(!l.hit&&l.t>l.hitAt){l.hit=!0;let c=u=>u==="player"?e.a:e.b;c0(e,c(l.by),c(l.target),{damage:Gt.ultimateDamage,hitstun:St(45),push:1.6,launch:!0,hitstop:St(10)},"ultimate")}l.t>=Gt.ultimateLength&&(e.state="fight",e.ultimate=null,e.emit("ultimate:end")),e.t+=s;return}e.t+=s,e.timer=Math.max(0,e.timer-s),o0(e,e.a,r,e.b,s),o0(e,e.b,o,e.a,s),VS(e.a,e.b),r0(e.a,e.b),r0(e.b,e.a);for(let l of[e.a,e.b])l.chakra=Math.min(l.chakraMax,l.chakra+Gt.chakraRegen*s),l.subCharges<Gt.subCharges&&(l.subTimer+=s,l.subTimer>=Gt.subRecharge&&(l.subTimer=0,l.subCharges+=1));(e.a.hp<=0||e.b.hp<=0)&&(e.state="ko",e.winner=e.a.hp<=0?e.b.side:e.a.side,e.emit("ko",{winner:e.winner}))},e.availableUltimate=s=>s.chakra>=Gt.ultimateCost&&e.state==="fight",e}function r0(n,e){if(n.action.kind==="attack"||n.action.kind==="hit"||n.hitstun>0)return;let i=Math.atan2(e.pos.x-n.pos.x,e.pos.z-n.pos.z)-n.facing;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;n.facing+=i*.25}function VS(n,e){let t=e.pos.x-n.pos.x,i=e.pos.z-n.pos.z,s=Math.hypot(t,i)||1e-4,r=1.5;if(s<r){let o=(r-s)/2,a=t/s,l=i/s;n.pos.x-=a*o,n.pos.z-=l*o,e.pos.x+=a*o,e.pos.z+=l*o}}function GS(n,e,t){let i=e.pos.x-n.pos.x,s=e.pos.z-n.pos.z;if(Math.hypot(i,s)>t.reach)return!1;let a=Math.atan2(i,s)-n.facing;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;return Math.abs(a)<=t.arc/2+.25}function Ah(n,e,t){let i=a0[t];e.action={kind:"attack",t:0,move:t,hit:!1,connected:!1},e.comboStep=t.startsWith("light")?Number(t.slice(-1)):0,n.emit("attack",{who:e.side,move:t})}function c0(n,e,t,i,s="move"){let r=t.guarding&&!i.launch,o=Math.round(i.damage*(r?Gt.guardChip:1));if(t.hp=Math.max(0,t.hp-o),t.hitstop=i.hitstop||0,e.hitstop=i.hitstop||0,!r){t.hitstun=Math.max(t.hitstun,i.hitstun),t.action={kind:"hit",t:0,move:null,hit:!1,connected:!1},t.launched=!!i.launch;let a=t.pos.x-e.pos.x,l=t.pos.z-e.pos.z,c=Math.hypot(a,l)||1;t.pos.x+=a/c*(i.push||0),t.pos.z+=l/c*(i.push||0),t.chakra=Math.min(t.chakraMax,t.chakra+6)}e.chakra=Math.min(e.chakraMax,e.chakra+7),n.emit("hit",{who:e.side,target:t.side,damage:o,guarded:r,tag:s,launch:!!i.launch})}function WS(n,e,t){if(e.subCharges<=0||e.hitstun<=Gt.subWindowFrom||e.hitstun>Gt.subWindowTo||e.chakra<Gt.subCost)return!1;e.subCharges-=1,e.chakra-=Gt.subCost,e.hitstun=0,e.invuln=.45,e.action={kind:"sub",t:0,move:null,hit:!1,connected:!1};let i=t.facing+Math.PI;return e.pos.x=t.pos.x+Math.sin(i)*Gt.subBehind,e.pos.z=t.pos.z+Math.cos(i)*Gt.subBehind,e.facing=Math.atan2(t.pos.x-e.pos.x,t.pos.z-e.pos.z),t.action.connected=!0,n.emit("substitute",{who:e.side,attacker:t.side}),!0}function o0(n,e,t,i,s){let r=t||{};if(e.invuln=Math.max(0,e.invuln-s),e.hitstun>0&&(e.hitstun=Math.max(0,e.hitstun-s)),e.hitstun>0||e.action.kind==="hit"){if(r.substitute&&WS(n,e,i))return;e.hitstun<=0&&e.action.kind==="hit"&&(e.action={kind:"idle",t:0,move:null,hit:!1,connected:!1});return}if(r.ultimate&&n.state==="fight"&&e.chakra>=Gt.ultimateCost){e.chakra=0,n.state="ultimate",n.ultimate={by:e.side,target:i.side,t:0,hit:!1,hitAt:.9},e.action={kind:"ultimate",t:0,move:null,hit:!1,connected:!1},n.emit("ultimate:start",{who:e.side,target:i.side});return}if(e.guarding=!!r.guard&&e.action.kind!=="attack",e.action.kind==="attack"){let c=a0[e.action.move],u=e.action.t+=s,h=c.startup,d=c.startup+c.active,f=d+c.recovery;if(!e.action.hit&&u>=h&&u<=d&&GS(e,i,c)&&i.invuln<=0&&(e.action.hit=!0,c0(n,e,i,c)),c.chain&&u>=c.chainAt[0]&&u<=c.chainAt[1]&&r.attack){Ah(n,e,c.chain);return}u>=f&&(e.action={kind:"idle",t:0,move:null,hit:!1,connected:!1},e.comboStep=0);return}if(e.action.kind==="sub"){e.action.t+=s,e.action.t>.35&&(e.action={kind:"idle",t:0,move:null,hit:!1,connected:!1});return}if(r.attack){Ah(n,e,e.comboStep>=1&&e.comboStep<3?`light${e.comboStep+1}`:"light1");return}if(r.launcher){Ah(n,e,"launcher");return}let o=r.move&&r.move.x||0,a=r.move&&r.move.z||0,l=Math.min(1,Math.hypot(o,a));if(l>.12&&!e.guarding){let c=Gt.moveSpeed*l*s;e.pos.x+=o*c,e.pos.z+=a*c,e.action={kind:"move",t:0,move:null,hit:!1,connected:!1}}else e.action={kind:e.guarding?"guard":"idle",t:0,move:null,hit:!1,connected:!1}}function u0(n,e,t){let i=t.pos.x-e.pos.x,s=t.pos.z-e.pos.z,r=Math.hypot(i,s),o=Math.atan2(i,s),a=Math.abs((o-e.facing+Math.PI*3)%(Math.PI*2)-Math.PI)<.9,l={move:{x:0,z:0},attack:!1,launcher:!1,guard:!1,substitute:!1,ultimate:!1};if(e.hitstun>0)return l.substitute=e.subCharges>0&&Math.random()<.06,l;if(n.state==="fight"&&e.chakra>=Gt.ultimateCost&&r<3.4&&Math.random()<.02)return l.ultimate=!0,l;if(t.action.kind==="attack"&&r<2.4&&Math.random()<.09)return l.guard=!0,l;if(r>2){let c=i/(r||1),u=s/(r||1);return l.move.x=c,l.move.z=u,l}return a&&Math.random()<.16&&(Math.random()<.18?l.launcher=!0:l.attack=!0),l}be();function br(){let n=document.createElement("canvas");n.width=64,n.height=256;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"#2f7fd0"),t.addColorStop(.28,"#63a9e2"),t.addColorStop(.44,"#a8d2ef"),t.addColorStop(.5,"#dfeffa"),t.addColorStop(.56,"#eef7fb"),t.addColorStop(.75,"#e4f1f6"),t.addColorStop(1,"#cfe0d6"),e.fillStyle=t,e.fillRect(0,0,64,256);let i=new Ji(n);return i.mapping=Qr,i.colorSpace=bt,i}function Rr(n,{key:e=16773327,keyIntensity:t=2.4}={}){let i=new qa(14479359,9085034,1.55);n.add(i);let s=new vn(e,t);s.position.set(3.4,6.2,4.2),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),s.shadow.camera.near=1,s.shadow.camera.far=22,s.shadow.camera.left=-6,s.shadow.camera.right=6,s.shadow.camera.top=6,s.shadow.camera.bottom=-6,s.shadow.bias=-9e-4,s.shadow.normalBias=.02,n.add(s);let r=new nn(16767392,6,16,2);r.position.set(-3.2,2.8,-3.4),n.add(r);let o=new nn(12575743,4,14,2);return o.position.set(3,1.8,-2.2),n.add(o),{hemi:i,dir:s,rim:r,fill:o}}function h0(n=60,e=5){let t=new je,i=new Float32Array(n*3);for(let o=0;o<n;o++){let a=Math.random()*Math.PI*2,l=Math.pow(Math.random(),.6)*e;i[o*3]=Math.cos(a)*l,i[o*3+1]=Math.random()*3.4+.15,i[o*3+2]=Math.sin(a)*l}t.setAttribute("position",new Ue(i,3));let s=new bi({color:16777215,size:.06,transparent:!0,opacity:.55,blending:Mi,depthWrite:!1}),r=new $i(t,s);return r.userData.spin=!0,r}function d0(n,e=10){let t=new We({color:16777215,transparent:!0,opacity:.92}),i=new Me;for(let s=0;s<e;s++){let r=new Me,o=s/e*Math.PI*2+Math.random(),a=55+Math.random()*45;r.position.set(Math.cos(o)*a,24+Math.random()*16,Math.sin(o)*a);let l=3+Math.floor(Math.random()*3);for(let c=0;c<l;c++){let u=3.5+Math.random()*3.5,h=new H(new gt(u,10,8),t);h.position.set((c-l/2)*u*1.15,Math.random()*1.4,Math.random()*2.2),h.scale.y=.55,r.add(h)}i.add(r)}return n.add(i),i}be();Ml();Eo();Eo();var Ar={neutral:{name:"\u0645\u062D\u0627\u064A\u062F",color:9429929},wind:{name:"\u0631\u064A\u062D",color:10483400},lightning:{name:"\u0628\u0631\u0642",color:10475775},fire:{name:"\u0646\u0627\u0631",color:16747068},water:{name:"\u0645\u0627\u0621",color:4962559},earth:{name:"\u0623\u0631\u0636",color:13081187},wood:{name:"\u062E\u0634\u0628",color:6137210},ice:{name:"\u062C\u0644\u064A\u062F",color:13233407},ink:{name:"\u062D\u0628\u0631",color:7303055},yin:{name:"\u0638\u0644",color:11111648},uchiha:{name:"\u0623\u0648\u062A\u0634\u064A\u0647\u0627",color:14174266}};var zn={rasengan:{name:"\u0631\u0627\u0633\u064A\u0646\u063A\u0627\u0646",element:"wind",cost:30,cooldown:7,fx:"rasengan",power:45,wave:1,free:!0,source:"free",desc:"\u0643\u0648\u0631\u0629 \u0634\u0627\u0643\u0631\u0627 \u0628\u062A\u0644\u0641 \u0641\u064A \u0625\u064A\u062F\u0643\u060C \u0628\u062A\u0636\u0631\u0628 \u0628\u0636\u0631\u0628\u0629 \u0648\u0627\u062D\u062F\u0629 \u0642\u0631\u064A\u0628\u0629."},chidori:{name:"\u0634\u064A\u062F\u0648\u0631\u064A",element:"lightning",cost:30,cooldown:7,fx:"bolt",power:40,wave:1,free:!0,source:"free",desc:"\u0623\u0644\u0641 \u0637\u0627\u0626\u0631 \u0628\u064A\u0635\u064A\u062D \u0641\u064A \u0625\u064A\u062F\u0643. \u0628\u0631\u0642 \u0623\u0632\u0631\u0642 \u0641\u064A \u0643\u0641\u0643 \u0628\u064A\u062A\u0646\u0637\u0637 \u0639\u0644\u0649 \u0627\u0644\u0644\u064A \u0642\u062F\u0627\u0645\u0643."},bunshin:{name:"\u0634\u0627\u062F\u0648 \u0643\u0644\u0648\u0646",element:"yin",cost:25,cooldown:10,fx:"clones",clones:2,power:20,wave:1,free:!0,source:"free",desc:"\u0646\u0633\u062E \u0645\u0646\u0643 \u0628\u062A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u062F\u062E\u0627\u0646 \u0648\u062A\u0642\u0641 \u0645\u0639\u0627\u0643. \u0628\u062A\u0636\u0631\u0628\u0648\u0627 \u0645\u0639 \u0628\u0639\u0636."},henge:{name:"\u062A\u062D\u0648\u0644",element:"neutral",cost:10,cooldown:4,fx:"orb",power:8,wave:2,source:"teacher",teacher:"iruka",req:2,desc:"\u062A\u0627\u062E\u062F \u0634\u0643\u0644 \u062D\u062F \u062A\u0627\u0646\u064A \u0648\u062A\u0644\u062E\u0628\u0637 \u0627\u0644\u062E\u0635\u0645."},kawari:{name:"\u0627\u0633\u062A\u0628\u062F\u0627\u0644",element:"neutral",cost:15,cooldown:6,fx:"orb",power:0,wave:2,source:"teacher",teacher:"iruka",req:4,desc:"\u062A\u0633\u062A\u0628\u062F\u0644 \u0646\u0641\u0633\u0643 \u0628\u062C\u0630\u0639 \u0634\u062C\u0631\u0629 \u0648\u062A\u062A\u0641\u0627\u062F\u0649 \u0627\u0644\u0636\u0631\u0628\u0629."},leaf_whirlwind:{name:"\u0625\u0639\u0635\u0627\u0631 \u0627\u0644\u0648\u0631\u0642\u0629",element:"wind",cost:20,cooldown:5,fx:"wave",power:18,wave:2,source:"teacher",teacher:"lee",req:3,desc:"\u0636\u0631\u0628\u0629 \u0631\u062C\u0644 \u062F\u0648\u0651\u0627\u0631\u0629 \u0645\u0646 \u0627\u0644\u062A\u0627\u064A\u062C\u062A\u0633\u0648 \u0627\u0644\u062E\u0627\u0644\u0635."},chakra_walk:{name:"\u0627\u0644\u0645\u0634\u064A \u0639\u0644\u0649 \u0627\u0644\u0634\u062C\u0631",element:"neutral",cost:12,cooldown:3,fx:"orb",power:0,wave:2,source:"teacher",teacher:"kakashi",req:5,desc:"\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0634\u0627\u0643\u0631\u0627 \u0641\u064A \u0627\u0644\u0642\u062F\u0645\u064A\u0646 \u0648\u0627\u0644\u062A\u062D\u0631\u0643 \u0639\u0644\u0649 \u0623\u064A \u0633\u0637\u062D."},chakra_sphere:{name:"\u0643\u0631\u0629 \u0627\u0644\u0634\u0627\u0643\u0631\u0627",element:"neutral",cost:25,cooldown:5,fx:"orb",power:34,wave:2,source:"scroll",place:"\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629",desc:"\u0634\u0627\u0643\u0631\u0627 \u0628\u062A\u0644\u0641 \u0641\u064A \u0625\u064A\u062F\u0643 \u0644\u062D\u062F \u0645\u0627 \u062A\u0628\u0642\u0649 \u0643\u0648\u0631\u0629."},fireball:{name:"\u063A\u0648\u0643\u0627\u0643\u064A\u0648",element:"fire",cost:20,cooldown:5,fx:"flame",power:28,wave:2,source:"scroll",place:"\u062D\u0627\u0631\u0629 \u0623\u0648\u062A\u0634\u064A\u0647\u0627",desc:"\u0646\u0627\u0631 \u0645\u0646 \u0627\u0644\u0641\u0645 \u0639\u0644\u0649 \u0634\u0643\u0644 \u0643\u0648\u0631\u0629 \u0643\u0628\u064A\u0631\u0629."},shadow_seal:{name:"\u062E\u062A\u0645 \u0627\u0644\u0638\u0644",element:"yin",cost:30,cooldown:8,fx:"wave",power:26,wave:2,source:"scroll",place:"\u063A\u0627\u0628\u0629 \u0627\u0644\u062A\u062F\u0631\u064A\u0628",desc:"\u062E\u062A\u0645 \u0628\u064A\u0642\u0641\u0644 \u062D\u0631\u0643\u0629 \u0627\u0644\u062E\u0635\u0645 \u0644\u062D\u0638\u0629."},multi_shadow_clone:{name:"\u0645\u0648\u0644\u062A\u064A \u0634\u0627\u062F\u0648 \u0643\u0644\u0648\u0646",element:"yin",cost:40,cooldown:14,fx:"clones",clones:5,power:26,wave:3,source:"locked",desc:"\u0639\u0634\u0631\u0627\u062A \u0627\u0644\u0646\u0633\u062E \u0645\u0631\u0629 \u0648\u0627\u062D\u062F\u0629."},clone_jutsu:{name:"\u0627\u0633\u062A\u0646\u0633\u0627\u062E",element:"neutral",cost:18,cooldown:8,fx:"clones",clones:1,power:10,wave:3,source:"locked",desc:"\u0646\u0633\u062E\u0629 \u0639\u0627\u062F\u064A\u0629 \u0645\u0646 \u063A\u064A\u0631 \u0634\u0627\u0643\u0631\u0627 \u0643\u062A\u064A\u0631."},chou_oodama_rasengan:{name:"\u062A\u0634\u0648 \u0623\u0648\u062F\u0627\u0645\u0627 \u0631\u0627\u0633\u064A\u0646\u063A\u0627\u0646",element:"wind",cost:45,cooldown:12,fx:"rasengan",big:!0,power:60,wave:3,source:"locked",desc:"\u0631\u0627\u0633\u064A\u0646\u063A\u0627\u0646 \u0628\u062D\u062C\u0645 \u0623\u0643\u0628\u0631 \u0645\u0646 \u062C\u0633\u0645\u0643."},rasenshuriken:{name:"\u0631\u0627\u0633\u064A\u0646 \u0634\u0648\u0631\u064A\u0643\u0646",element:"wind",cost:55,cooldown:16,fx:null,power:70,wave:3,source:"locked",desc:"\u0643\u0648\u0631\u0629 \u0634\u0627\u0643\u0631\u0627 \u0639\u0644\u0649 \u0634\u0643\u0644 \u0634\u0648\u0631\u064A\u0643\u0646."},daitoppa:{name:"\u062F\u064A\u0627\u062A\u0648\u0628\u0627",element:"wind",cost:22,cooldown:6,fx:null,power:24,wave:3,source:"locked",desc:"\u0639\u0627\u0635\u0641\u0629 \u0631\u064A\u062D \u0645\u0646 \u0627\u0644\u0641\u0645."},chidori_nagashi:{name:"\u062A\u0634\u064A\u062F\u0648\u0631\u064A \u0646\u0627\u062C\u0627\u0634\u064A",element:"lightning",cost:35,cooldown:9,fx:null,power:42,wave:3,source:"locked",desc:"\u0628\u0631\u0642 \u0628\u064A\u0646\u062A\u0634\u0631 \u062D\u0648\u0627\u0644\u064A\u0646 \u062C\u0633\u0645\u0643 \u0643\u0644\u0647."},kirin:{name:"\u0643\u064A\u0631\u064A\u0646",element:"lightning",cost:60,cooldown:18,fx:null,power:80,wave:3,source:"locked",desc:"\u0635\u0627\u0639\u0642\u0629 \u0628\u062A\u0646\u0632\u0644 \u0645\u0646 \u0627\u0644\u0633\u0645\u0627."},jibaku:{name:"\u062C\u064A\u0628\u0627\u0643\u0648",element:"lightning",cost:30,cooldown:8,fx:null,power:34,wave:3,source:"locked",desc:"\u0633\u064A\u0641 \u0628\u0631\u0642 \u0641\u064A \u0625\u064A\u062F\u0643."},katon_endan:{name:"\u0643\u0627\u062A\u0648\u0646 \u0625\u0646\u062F\u0646",element:"fire",cost:26,cooldown:7,fx:null,power:32,wave:3,source:"locked",desc:"\u062D\u0644\u0642\u0629 \u0646\u0627\u0631 \u0628\u062A\u0644\u0641 \u062D\u0648\u0627\u0644\u064A\u0646 \u0627\u0644\u0644\u064A \u0642\u062F\u0627\u0645\u0643."},amaterasu:{name:"\u0623\u0645\u0627\u062A\u064A\u0631\u0627\u0633\u0648",element:"fire",cost:50,cooldown:15,fx:null,power:65,wave:3,source:"locked",desc:"\u0646\u0627\u0631 \u0633\u0648\u062F\u0629 \u0645\u0627\u0628\u062A\u0637\u0641\u064A\u0634."},suiryuudan:{name:"\u0633\u0648\u064A\u0648\u0631\u064A\u0648\u062F\u0627\u0646",element:"water",cost:34,cooldown:9,fx:null,power:44,wave:3,source:"locked",desc:"\u062A\u0646\u064A\u0646 \u0645\u0627\u0621 \u0628\u064A\u0637\u0644\u0639 \u0645\u0646 \u0625\u064A\u062F\u0643."},suidama:{name:"\u0633\u0648\u064A\u062F\u0627\u0645\u0627",element:"water",cost:20,cooldown:5,fx:null,power:22,wave:3,source:"locked",desc:"\u0643\u0648\u0631\u0629 \u0645\u0627\u0621 \u0645\u0636\u063A\u0648\u0637\u0629."},doryuuhedan:{name:"\u062F\u0648\u0631\u064A\u0648\u0647\u062F\u0627\u0646",element:"earth",cost:34,cooldown:9,fx:null,power:42,wave:3,source:"locked",desc:"\u062A\u0646\u064A\u0646 \u0637\u064A\u0646 \u0628\u064A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0623\u0631\u0636."},doryuudan:{name:"\u062F\u0648\u062A\u0633\u0648\u062A\u0633\u0648\u0645\u0648",element:"earth",cost:24,cooldown:7,fx:null,power:26,wave:3,source:"locked",desc:"\u062D\u064A\u0637\u0629 \u0623\u0648 \u0639\u0645\u0648\u062F \u0637\u064A\u0646 \u0628\u064A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0623\u0631\u0636."},mokuton:{name:"\u0645\u0648\u0643\u0648\u062A\u0648\u0646",element:"wood",cost:40,cooldown:12,fx:null,power:50,wave:3,source:"locked",desc:"\u062E\u0634\u0628 \u0628\u064A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0623\u0631\u0636 \u0648\u064A\u0644\u0641 \u0627\u0644\u062E\u0635\u0645."},hyouton:{name:"\u0647\u064A\u0648\u062A\u0648\u0646",element:"ice",cost:38,cooldown:11,fx:null,power:46,wave:3,source:"locked",desc:"\u0645\u0633\u0627\u0645\u064A\u0631 \u062C\u0644\u064A\u062F \u0628\u062A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0623\u0631\u0636."},choujuu_giga:{name:"\u062A\u0634\u0648\u062C\u0648 \u062C\u064A\u0643\u0627",element:"ink",cost:28,cooldown:8,fx:null,power:30,wave:3,source:"locked",desc:"\u0648\u062D\u0648\u0634 \u062D\u0628\u0631 \u0628\u062A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0648\u0631\u0642."},susanoo:{name:"\u0633\u0648\u0633\u0627\u0646\u0648",element:"uchiha",cost:70,cooldown:20,fx:null,power:90,wave:3,source:"locked",desc:"\u0647\u064A\u0643\u0644 \u0636\u062E\u0645 \u0645\u0646 \u0627\u0644\u0634\u0627\u0643\u0631\u0627 \u062D\u0648\u0627\u0644\u064A\u0643."},kamui:{name:"\u0643\u0627\u0645\u0648\u064A",element:"uchiha",cost:45,cooldown:14,fx:null,power:55,wave:3,source:"locked",desc:"\u062F\u0648\u0627\u0645\u0629 \u0628\u062A\u0634\u0641\u0637 \u0627\u0644\u0644\u064A \u0642\u062F\u0627\u0645\u0643 \u0644\u0645\u0643\u0627\u0646 \u062A\u0627\u0646\u064A."},tsukuyomi:{name:"\u062A\u0633\u0648\u0643\u0648\u064A\u0648\u0645\u064A",element:"uchiha",cost:50,cooldown:16,fx:null,power:60,wave:3,source:"locked",desc:"\u062C\u064A\u0646\u062C\u062A\u0633\u0648 \u0628\u064A\u0633\u062D\u0628 \u0627\u0644\u062E\u0635\u0645 \u0644\u0639\u0627\u0644\u0645 \u062A\u0627\u0646\u064A."},kuchiyose:{name:"\u0643\u0648\u062A\u0634\u064A\u0633\u064A \u0646\u0648 \u062C\u062A\u0633\u0648",element:"yin",cost:40,cooldown:14,fx:null,power:48,wave:3,source:"locked",desc:"\u0628\u062A\u0633\u062A\u062F\u0639\u064A \u0645\u062E\u0644\u0648\u0642 \u0636\u062E\u0645."},edo_tensei:{name:"\u0625\u064A\u062F\u0648 \u062A\u064A\u0646\u0633\u064A",element:"yin",cost:65,cooldown:22,fx:null,power:75,wave:3,source:"locked",desc:"\u0628\u062A\u0631\u062C\u0651\u0639 \u0627\u0644\u0645\u0648\u062A\u0649 \u0644\u0644\u062D\u064A\u0627\u0629."}},Ch=Object.keys(zn).filter(n=>zn[n].free),X1=Object.keys(zn).filter(n=>!zn[n].fx);var Li=[{id:"hokage",name:"\u0647\u064A\u0631\u0648\u0632\u0646 \u0633\u0627\u0631\u0627\u062A\u0648\u0628\u064A",role:"\u0627\u0644\u0647\u0648\u0643\u0627\u062C\u064A \u0627\u0644\u062B\u0627\u0644\u062B",short:"\u0627\u0644\u0647\u0648\u0643\u0627\u062C\u064A",look:{hair:"white",hairStyle:"bowl",outfit:"red",skin:"light",headband:!1,hairScale:1,kageHat:!0},vrm:{scale:.9,stoop:.52,hat:!0,oldFace:!0,dress:{tops:16053744,shadeTops:13226196,bottoms:10691367,shadeBottoms:7608347,hair:15922422,shadeHair:12896978}},pos:[3.4,-8.4],face:-.4,line:"\u0627\u0644\u0645\u0647\u0645\u0627\u062A \u0645\u0634 \u0634\u063A\u0644\u0629\u060C \u062F\u064A \u062E\u062F\u0645\u0629 \u0644\u0644\u0642\u0631\u064A\u0629. \u0627\u0628\u062F\u0623 \u0628\u0627\u0644\u0640 D\u060C \u0648\u0644\u0645\u0627 \u062A\u062B\u0628\u062A \u0646\u0641\u0633\u0643 \u0647\u0641\u062A\u062D\u0644\u0643 \u0627\u0644\u0640 C.",teaches:[]},{id:"iruka",name:"\u0625\u064A\u0631\u0648\u0643\u0627 \u0623\u0648\u0645\u064A\u0646\u0648",role:"\u0645\u0639\u0644\u0651\u0645 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629",short:"\u0625\u064A\u0631\u0648\u0643\u0627",look:{hair:"brown",hairStyle:"spiky",outfit:"navy",skin:"tan",scar:!0,headband:!0,hairScale:1.05},pos:[-11.4,-3.6],face:2.2,line:"\u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0645\u0634 \u0627\u0645\u062A\u062D\u0627\u0646 \u0648\u0627\u062D\u062F\u060C \u062F\u064A \u062A\u062F\u0631\u064A\u0628 \u0643\u0644 \u064A\u0648\u0645. \u0627\u0628\u0642\u0649 \u0647\u0646\u0627 \u0648\u0627\u062A\u0639\u0644\u0645.",teaches:["henge","kawari"]},{id:"naruto",name:"\u0646\u0627\u0631\u0648\u062A\u0648 \u0623\u0648\u0632\u0648\u0645\u0627\u0643\u064A",role:"\u0632\u0645\u064A\u0644 \xB7 \u0645\u0634\u0627\u063A\u0628 \u0627\u0644\u062F\u0641\u0639\u0629",short:"\u0646\u0627\u0631\u0648\u062A\u0648",look:{hair:"gold",hairStyle:"spiky",outfit:"orange",skin:"light",whiskers:!0,headband:!0,hairScale:1.22,hairTilt:[-.12,0,0]},pos:[5.2,1.6],face:-2.3,line:"\u0647\u062A\u0642\u062F\u0651\u0631 \u062A\u0628\u0642\u0649 \u0647\u0648\u0643\u0627\u062C\u064A\u061F \u0623\u0646\u0627 \u0647\u0628\u0642\u0649 \u0647\u0648\u0643\u0627\u062C\u064A! \u0627\u062A\u062D\u062F\u0627\u0643 \u0641\u064A \u062A\u062F\u0631\u064A\u0628.",teaches:[]},{id:"sasuke",name:"\u0633\u0627\u0633\u0643\u064A \u0623\u0648\u062A\u0634\u064A\u0647\u0627",role:"\u0632\u0645\u064A\u0644 \xB7 \u0627\u0644\u0623\u0648\u0644 \u0639\u0644\u0649 \u0627\u0644\u062F\u0641\u0639\u0629",short:"\u0633\u0627\u0633\u0643\u064A",look:{hair:"black",hairStyle:"spiky",outfit:"navy",skin:"light",headband:!0,hairScale:1.14,hairTilt:[.1,0,0],highCollar:!0},pos:[11.2,.4],face:-1.9,line:"\u0645\u0634 \u0643\u0644 \u062D\u0627\u062C\u0629 \u0628\u062A\u062A\u0639\u0644\u0651\u0645 \u0645\u0646 \u0645\u0639\u0644\u0651\u0645. \u0628\u0639\u0636 \u0627\u0644\u062D\u0627\u062C\u0627\u062A \u0628\u062A\u0644\u0627\u0642\u064A\u0647\u0627 \u0644\u0648\u062D\u062F\u0643.",teaches:[]},{id:"sakura",name:"\u0633\u0627\u0643\u0648\u0631\u0627 \u0647\u0627\u0631\u0648\u0646\u0648",role:"\u0632\u0645\u064A\u0644\u0629 \xB7 \u062A\u062D\u0643\u0645 \u0634\u0627\u0643\u0631\u0627 \u062F\u0642\u064A\u0642",short:"\u0633\u0627\u0643\u0648\u0631\u0627",look:{hair:"pink",hairStyle:"long",outfit:"red",skin:"light",headband:!0,hairScale:1.08},pos:[-11.4,-5.2],face:1.4,line:"\u0644\u0648 \u0631\u0643\u0651\u0632\u062A \u0634\u0627\u0643\u0631\u0627\u0643 \u0641\u064A \u0625\u064A\u062F\u0643 \u0645\u0634 \u0647\u062A\u062A\u0628\u0647\u062F\u0644 \u0641\u064A \u0627\u0644\u062A\u0645\u0631\u064A\u0646 \u0632\u064A \u0646\u0627\u0631\u0648\u062A\u0648.",teaches:[]},{id:"shikamaru",name:"\u0634\u064A\u0643\u0627\u0645\u0627\u0631\u0648 \u0646\u0627\u0631\u0627",role:"\u0632\u0645\u064A\u0644 \xB7 \u0623\u0630\u0643\u0649 \u0648\u0627\u062D\u062F \u0641\u064A \u0627\u0644\u062F\u0641\u0639\u0629",short:"\u0634\u064A\u0643\u0627\u0645\u0627\u0631\u0648",look:{hair:"black",hairStyle:"long",outfit:"green",skin:"tan",headband:!0,hairScale:1.02},pos:[-13.2,3.4],face:.4,line:"\u0643\u0644 \u062D\u0627\u062C\u0629 \u0644\u064A\u0647\u0627 \u062E\u0637\u0629. \u062D\u062A\u0649 \u0627\u0644\u062E\u0646\u0627\u0642. \u0628\u0633 \u0645\u0634 \u062F\u0644\u0648\u0642\u062A\u064A\u060C \u0623\u0646\u0627 \u062A\u0639\u0628\u0627\u0646.",teaches:[]},{id:"hinata",name:"\u0647\u064A\u0646\u0627\u062A\u0627 \u0647\u064A\u0648\u063A\u0627",role:"\u0632\u0645\u064A\u0644\u0629 \xB7 \u0639\u064A\u0646 \u0627\u0644\u0647\u064A\u0648\u063A\u0627",short:"\u0647\u064A\u0646\u0627\u062A\u0627",look:{hair:"navy",hairStyle:"long",outfit:"purple",skin:"light",headband:!0,hairScale:1.06},pos:[-5.4,-6.4],face:1.1,line:"\u0623\u0646\u0627... \u0628\u0634\u0648\u0641 \u0627\u0644\u0634\u0627\u0643\u0631\u0627 \u0628\u062A\u0627\u0639\u062A\u0643 \u0648\u0647\u064A \u0628\u062A\u062A\u062D\u0631\u0643. \u0644\u0648 \u0631\u0643\u0651\u0632\u062A \u0647\u062A\u0634\u0648\u0641\u0647\u0627 \u0643\u0645\u0627\u0646.",teaches:[]},{id:"lee",name:"\u0631\u0648\u0643 \u0644\u064A",role:"\u0645\u062F\u0631\u0651\u0628 \u0627\u0644\u062A\u0627\u064A\u062C\u062A\u0633\u0648",short:"\u0631\u0648\u0643 \u0644\u064A",look:{hair:"black",hairStyle:"bowl",outfit:"green",skin:"tan",headband:!0,hairScale:1.04},pos:[14.4,3],face:-2.9,line:"\u0645\u0641\u064A\u0634 \u062C\u062A\u0633\u0648 \u064A\u0639\u0648\u0651\u0636 \u0639\u0646 \u0645\u064A\u0629 \u0636\u0631\u0628\u0629 \u0643\u0644 \u064A\u0648\u0645! \u062A\u0639\u0627\u0644 \u0646\u062F\u0631\u0628.",teaches:["leaf_whirlwind"]},{id:"kakashi",name:"\u0643\u0627\u0643\u0627\u0634\u064A \u0647\u0627\u062A\u0627\u0643\u064A",role:"\u062C\u0648\u0646\u064A\u0646 \xB7 \u0642\u0627\u0626\u062F \u0627\u0644\u0641\u0631\u0642",short:"\u0643\u0627\u0643\u0627\u0634\u064A",look:{hair:"silver",hairStyle:"spiky",outfit:"navy",skin:"light",mask:!0,headband:!0,hairScale:1.26,hairTilt:[-.2,0,.12],bandTilt:.22},pos:[7.6,-6.2],face:-2,line:"\u0627\u0644\u0644\u064A \u0628\u064A\u062A\u0639\u0644\u0645 \u0645\u0646 \u0643\u062A\u0627\u0628 \u0648\u0627\u062D\u062F \u0628\u064A\u0641\u0636\u0644 \u0646\u0633\u062E\u0629 \u0645\u0646 \u0627\u0644\u0643\u062A\u0627\u0628. \u0627\u0644\u0634\u0627\u0643\u0631\u0627 \u0628\u062A\u0627\u0639\u062A\u0643 \u0627\u0646\u062A.",teaches:["chakra_walk"]}];vr();var Ii=(n,e,t)=>n+(e-n)*t;function ai(n,e,t=0){if(!n)return;let i=Math.sin(e*1.6+t);n.body.position.y=i*.012,n.body.rotation.z=Math.sin(e*.7+t)*.02,n.torso.rotation.x=Math.sin(e*1.6+t)*.018,n.headGroup.rotation.y=Math.sin(e*.6+t)*.22,n.headGroup.rotation.z=Math.sin(e*.9+t)*.03,n.armL.rotation.z=.11+i*.02,n.armR.rotation.z=-.11-i*.02,n.armL.rotation.x=Math.sin(e*1.1+t)*.05,n.armR.rotation.x=-Math.sin(e*1.1+t)*.05}function Cr(n,e,t=1){if(!n)return;let i=Math.sin(e),s=Math.cos(e);n.legL.rotation.x=i*.62*t,n.legR.rotation.x=-i*.62*t,n.legL.rotation.z=Math.abs(s)*.03*t,n.legR.rotation.z=-Math.abs(s)*.03*t,n.armL.rotation.x=-i*.5*t,n.armR.rotation.x=i*.5*t,n.armL.rotation.z=.1+Math.abs(s)*.03,n.armR.rotation.z=-.1-Math.abs(s)*.03,n.body.position.y=Math.abs(Math.sin(e))*.035*t,n.body.rotation.y=i*.09*t,n.torso.rotation.z=-i*.04*t,n.headGroup.rotation.y=-i*.06}function Ph(n,e){if(!n)return;let t=Math.sin(e),i=Math.cos(e);n.legL.rotation.x=t*.95,n.legR.rotation.x=-t*.95,n.armL.rotation.x=-t*.85,n.armR.rotation.x=t*.85,n.armL.rotation.z=.16,n.armR.rotation.z=-.16,n.body.position.y=Math.abs(Math.sin(e))*.06,n.body.rotation.x=.18,n.body.rotation.y=t*.12,n.torso.rotation.z=-t*.05,n.headGroup.rotation.x=-.12}function El(n,e){if(!n)return;let t=Math.min(1,e/.3),i=e<.3?0:Math.min(1,(e-.3)/.35),s=e<.65?0:Math.min(1,(e-.65)/.35),r=i*(1-s);n.armR.rotation.x=Ii(-1.9*t,-.05,r),n.armR.rotation.z=Ii(-.5*t,-.06,r),n.armL.rotation.x=Ii(.5*t,.9,r),n.armL.rotation.z=.3,n.body.rotation.y=Ii(.35*t,-.35,r),n.torso.rotation.y=Ii(.25*t,-.4,r),n.body.position.z=r*.1,n.legL.rotation.x=-.15-r*.2,n.legR.rotation.x=.1+r*.25,n.headGroup.rotation.y=-r*.1}function f0(n,e){if(!n)return;let t=Math.min(1,e/.45),i=e<.45?0:Math.min(1,(e-.45)/.4);n.armL.rotation.x=Ii(0,-1.35,t)+i*.3,n.armR.rotation.x=Ii(0,-1.35,t)+i*.3,n.armL.rotation.z=Ii(.1,.55,t)-i*.25,n.armR.rotation.z=Ii(-.1,-.55,t)+i*.25,n.body.rotation.x=-.06*t+i*.12,n.torso.rotation.x=i*.1,n.legL.rotation.x=-.2*t,n.legR.rotation.x=.2*t,n.headGroup.rotation.x=-.06*t}function p0(n,e,t){if(!e)return;let i=Math.sin(t);switch(n){case"naruto":{e.body.position.y=Math.abs(Math.sin(t*2.4))*.03,e.armL.rotation.set(-2.5,0,.5+i*.05),e.armR.rotation.set(-2.5,0,-.5-i*.05),e.headGroup.rotation.y=Math.sin(t*.8)*.3,e.torso.rotation.x=.05;break}case"sasuke":{e.armL.rotation.set(-1.15,0,.85),e.armR.rotation.set(-1.15,0,-.85),e.body.rotation.z=.03+i*.008,e.body.position.y=Math.sin(t*1.2)*.008,e.headGroup.rotation.x=.08,e.headGroup.rotation.y=Math.sin(t*.5)*.16;break}case"sakura":{e.armL.rotation.set(-.35,0,.95),e.armR.rotation.set(-.35,0,-.95),e.body.rotation.z=Math.sin(t*1.1)*.03,e.headGroup.rotation.y=Math.sin(t*.7)*.25,e.headGroup.rotation.z=Math.sin(t*1.3)*.04;break}case"shikamaru":{e.armL.rotation.set(-.2,0,.3),e.armR.rotation.set(-.2,0,-.3),e.torso.rotation.x=.12,e.headGroup.rotation.x=.1,e.body.position.y=-.015+Math.sin(t*1.4)*.008;break}case"hinata":{e.armL.rotation.set(-.9,0,.5),e.armR.rotation.set(-.9,0,-.5),e.body.rotation.y=Math.sin(t*.6)*.06,e.headGroup.rotation.x=.06,e.headGroup.rotation.y=Math.sin(t*.45)*.2;break}case"lee":{let s=t*1.6%1;El(e,s),e.body.position.y=Math.abs(Math.sin(t*3.2))*.02;break}case"kakashi":{e.armL.rotation.set(-1.5,0,.35),e.armR.rotation.set(-1.1,0,-.45),e.headGroup.rotation.x=.14,e.body.rotation.z=Math.sin(t*.8)*.015,e.body.position.y=Math.sin(t*1.1)*.008;break}default:{e.armL.rotation.set(-1,0,.6),e.armR.rotation.set(-1,0,-.6),e.headGroup.rotation.x=.05+Math.sin(t*.9)*.05,e.body.position.y=Math.sin(t*1.3)*.01;break}}}var Ne={grass:9154908,grassDark:7641419,dirt:14269838,dirtDark:12887672,stone:13222829,plaster:15984591,plasterWarm:15719611,wood:9396024,woodDark:7030054,roofTeal:4161420,roofRed:11754046,roofBrown:8215100,glass:12575986,cloth:16183261};function $e(n){return _t(n)}function ln(n,e,t,i,s,r,o,a){let l=new H(new Se(n,e,t),$e(i));return l.position.set(s,r,o),l.castShadow=!0,l.receiveShadow=!0,a&&a.add(l),l}function Lo(n,e,t,i,s,r=.62){let o=new Me,a=e/2+.55,l=a*Math.tan(r),c=a/Math.cos(r),u=$e(i);for(let d of[1,-1]){let f=new H(new Se(n+1,.2,c),u);f.position.set(0,t+l/2,d*a/2),f.rotation.x=d*r,f.castShadow=!0,f.receiveShadow=!0,o.add(f);for(let _=1;_<=4;_++){let m=new H(new Se(n+1,.055,.07),$e(m0(i,.82))),p=_/5*c-c/2;m.position.set(0,t+l/2+Math.cos(r)*.11-Math.sin(r)*p*d,d*a/2+Math.cos(r)*p*d),m.rotation.x=d*r,o.add(m)}let g=new H(new Se(n+1.05,.16,.2),$e(Ne.woodDark));g.position.set(0,t-.02,d*(a+.02)),g.rotation.x=d*r,o.add(g)}let h=new H(new et(.17,.17,n+1.1,10),$e(m0(i,.88)));h.rotation.z=Math.PI/2,h.position.set(0,t+l,0),h.castShadow=!0,o.add(h);for(let d of[1,-1]){let f=new H(new Se(.14,l*.62,e*.62),$e(Ne.plasterWarm));f.position.set(d*(n/2-.03),t+l*.3,0),o.add(f)}return s.add(o),o}function m0(n,e){let t=new ue(n);return t.multiplyScalar(e),t.getHex()}function Uh(n,e,t,i,s=0,r=.9,o=.8){let a=new Me;a.position.set(e,t,i),a.rotation.y=s;let l=new H(new tn(r,o),new We({color:Ne.glass}));a.add(l);let c=$e(Ne.woodDark),u=new H(new Se(r+.14,.08,.1),c);u.position.y=o/2;let h=u.clone();h.position.y=-o/2;let d=new H(new Se(.08,o,.1),c);d.position.x=-r/2;let f=d.clone();f.position.x=r/2;let g=new H(new Se(.05,o,.06),c);a.add(u,h,d,f,g);for(let _ of[-1,1]){let m=new H(new Se(r*.34,o*1.02,.06),$e(Ne.wood));m.position.set(_*(r*.66),0,.02),m.rotation.y=_*.5,a.add(m)}return n.add(a),a}function E0(n,e=1.5,t=1){let i=yn(256,160,s=>{s.fillStyle="#20415f",s.fillRect(0,0,256,160),s.fillStyle="#f3e7cf",s.font="bold 58px Cairo, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(n,128,84),s.fillStyle="#20415f";for(let r=1;r<3;r++)s.fillRect(r*85,0,4,160)});return new H(new tn(e,t),new We({map:i,side:Lt}))}function XS(n){let e=yn(320,140,t=>{t.fillStyle="#f3e7cf",t.fillRect(0,0,320,140),t.strokeStyle="#8f5f38",t.lineWidth=10,t.strokeRect(6,6,308,128),t.fillStyle="#3b2a1c",t.font="bold 62px Cairo, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(n,160,74)});return new H(new tn(2.1,.92),new We({map:e}))}function g0({w:n=6,h:e=3,d:t=5,wall:i=Ne.plaster,tile:s=Ne.roofTeal,x:r=0,z:o=0,ry:a=0,windows:l=2,sign:c=null,twoFloors:u=!1}){let h=new Me;h.position.set(r,0,o),h.rotation.y=a;let d=ln(n+.35,.34,t+.35,Ne.stone,0,.17,0,h);d.receiveShadow=!0;let f=e,g=ln(n,f,t,i,0,.34+f/2,0,h),_=$e(Ne.wood);for(let T of[-1,1])for(let w of[-1,1]){let R=new H(new Se(.2,f,.2),_);R.position.set(T*(n/2-.02),.34+f/2,w*(t/2-.02)),R.castShadow=!0,h.add(R)}let m=new H(new Se(n+.1,.18,t+.1),_);m.position.y=.34+f-.02,h.add(m);let p=new H(new Se(n+.06,.14,t+.06),$e(Ne.woodDark));if(p.position.y=.34+f*.55,h.add(p),u){let T=ln(n*.88,e*.9,t*.88,i,0,.34+f+e*.45,0,h);Lo(n*.95,t*.95,.34+f+e*.95,s,h,.45);for(let w=0;w<2;w++)Uh(h,(w-.5)*n*.4,.34+f+e*.45,t*.45,0,.8,.7)}else Lo(n,t,.34+f+.34,s,h,.45);let v=ln(1.7,2.15,.12,Ne.woodDark,0,1.4,t/2+.03,h),x=ln(1.42,1.95,.1,Ne.wood,0,1.36,t/2+.09,h),y=new H(new gt(.05,8,8),$e(14270586));y.position.set(.45,1.3,t/2+.16),h.add(y);for(let T=0;T<l;T++){let w=(T-(l-1)/2)*(n/(l+.5));Math.abs(w)<1.2||Uh(h,w,.34+f*.66,t/2+.06,0,.85,.78)}if(c){let T=XS(c);T.position.set(0,.34+f+.05,t/2+.16),h.add(T);let w=E0("",1.6,.55);w.position.set(0,2.05,t/2+.2),h.add(w)}return h}function qS(n,e){let t=new Me;t.position.set(n,0,e),ln(7.4,.4,6.4,Ne.stone,0,.2,0,t),ln(7,3.1,6,Ne.plasterWarm,0,1.75,0,t),ln(5.6,2.5,5,Ne.plaster,0,4.55,0,t),ln(4.2,2.1,4,Ne.plaster,0,6.85,0,t);let i=$e(Ne.woodDark);for(let l of[-1,1])for(let c of[-1,1]){let u=new H(new Se(.22,3.1,.22),i);u.position.set(l*3.4,1.75,c*2.9),t.add(u)}Lo(7.6,6.4,3.85,Ne.roofRed,t,.5),Lo(6.1,5.4,6.05,Ne.roofRed,t,.5),Lo(4.7,4.3,8.2,Ne.roofRed,t,.5);let s=yn(160,320,l=>{l.fillStyle="#a8231c",l.fillRect(0,0,160,320),l.fillStyle="#f3e7cf",l.font="bold 130px serif",l.textAlign="center",l.textBaseline="middle",l.fillText("\u706B",80,150),l.fillRect(0,296,160,10)}),r=new H(new tn(1.35,2.7),new We({map:s,side:Lt}));r.position.set(0,5,2.62),t.add(r);let o=ln(1.9,2.4,.16,Ne.woodDark,0,1.6,3.02,t),a=E0("\u0645\u0643\u062A\u0628 \u0627\u0644\u0647\u0648\u0643\u0627\u062C\u064A",2,.7);a.position.set(0,2.55,3.14),t.add(a);for(let[l,c,u]of[[-2.2,2.3,3.02],[2.2,2.3,3.02],[-1.6,4.6,2.52],[1.6,4.6,2.52]])Uh(t,l,c,u,0,.9,.8);return t}function _0(n,e,t,i=16747039,s=13213786){let r=new Me;r.position.set(n,0,e),r.rotation.y=t,ln(2.6,.95,1.4,Ne.wood,0,.48,0,r);let o=ln(2.7,.1,1.5,14201978,0,.98,0,r);for(let h of[-1.2,1.2])for(let d of[-.6,.6]){let f=new H(new et(.06,.07,2.2,6),$e(Ne.woodDark));f.position.set(h,1.35,d),f.castShadow=!0,r.add(f)}let a=yn(128,64,h=>{h.fillStyle="#ffffff",h.fillRect(0,0,128,64),h.fillStyle="#"+i.toString(16).padStart(6,"0");for(let d=0;d<8;d+=2)h.fillRect(d*16,0,16,64)}),l=new H(new Se(3.1,.1,1.9),new Bt({map:a}));l.position.y=2.45,l.rotation.z=.05,l.castShadow=!0,r.add(l);let c=new H(new Se(3.1,.22,.04),new Bt({map:a}));c.position.set(0,2.32,.94),r.add(c);for(let h=0;h<5;h++){let d=new H(new Ki(.13,0),$e(s));d.position.set(-.9+h*.45,1.06,.1),d.castShadow=!0,r.add(d)}let u=ln(.5,.5,.5,Ne.wood,1,.25,.9,r);return r}function YS(n,e){let t=new Me;t.position.set(n,0,e);let i=new H(new et(.16,.18,2.2,8),$e(Ne.woodDark));i.position.y=1.1,i.castShadow=!0,t.add(i);let s=new H(new et(.19,.19,.16,8),$e(12866367));return s.position.y=1.55,t.add(s),t}function jS(n,e,t,i){let s=new Me;s.position.set(n,0,e);let r=new H(new et(.07,.08,4.4,7),$e(Ne.woodDark));r.position.y=2.2,r.castShadow=!0,s.add(r);let o=yn(96,224,l=>{l.fillStyle=t,l.fillRect(0,0,96,224),l.fillStyle="#f7f0dd",l.font="bold 70px serif",l.textAlign="center",l.textBaseline="middle",l.fillText(i,48,112)}),a=new H(new tn(.85,2),new We({map:o,side:Lt}));return a.position.set(0,3.1,.1),s.add(a),s}function ZS(n,e){let t=new Me;t.position.set(n,0,e);let i=new H(new et(.95,1,.85,14),$e(Ne.stone));i.position.y=.42,i.castShadow=!0,i.receiveShadow=!0,t.add(i);let s=new H(new et(.72,.72,.9,14),$e(2374218));s.position.y=.46,t.add(s);for(let l of[-1,1]){let c=new H(new Se(.14,1.9,.14),$e(Ne.woodDark));c.position.set(l*.9,1.7,0),c.castShadow=!0,t.add(c)}let r=new H(new Se(2.1,.14,.14),$e(Ne.woodDark));r.position.y=2.55,t.add(r);let o=new H(new pn(1.5,.6,4),$e(Ne.roofTeal));o.position.y=2.95,o.rotation.y=Math.PI/4,o.castShadow=!0,t.add(o);let a=new H(new et(.22,.19,.32,10),$e(Ne.wood));return a.position.set(0,1.7,0),t.add(a),mn(t,1.045,!1,.15),t}function x0(n,e,t=.5,i=0){let s=new Me;s.position.set(n,0,e),s.rotation.y=i;let r=new H(new Se(t,t,t),$e(Ne.wood));r.position.y=t/2,r.castShadow=!0,s.add(r);let o=$e(Ne.woodDark);for(let a of[t*.28,t*.75]){let l=new H(new Se(t*1.02,.05,t*1.02),o);l.position.y=a,s.add(l)}return mn(s,1.06),s}function Lh(n,e){let t=new Me;t.position.set(n,0,e);let i=new H(new et(.28,.26,.78,12),$e(11040319));i.position.y=.39,i.castShadow=!0,t.add(i);for(let s of[.2,.58]){let r=new H(new et(.29,.29,.06,12),$e(7030054));r.position.y=s,t.add(r)}return mn(t,1.05),t}function $S(n,e,t){let i=new Me;i.position.set(n,0,e),i.rotation.y=t;let s=new H(new Se(2,.16,1.1),$e(Ne.wood));s.position.y=.62,s.castShadow=!0,i.add(s);for(let o of[-1,1]){let a=new H(new Se(2,.34,.1),$e(Ne.woodDark));a.position.set(0,.84,o*.5),i.add(a);let l=new H(new et(.42,.42,.1,12),$e(Ne.woodDark));l.position.set(.55,.42,o*.62),l.rotation.x=Math.PI/2,l.castShadow=!0,i.add(l)}let r=new H(new Se(.1,.1,1.3),$e(Ne.woodDark));return r.position.set(-1.2,.7,0),i.add(r),mn(i,1.05),i}function v0(n,e,t){let i=new Me;i.position.set(n,0,e),i.rotation.y=t;for(let o of[-1,1]){let a=new H(new et(.05,.06,2.4,7),$e(Ne.woodDark));a.position.set(o*1.6,1.2,0),i.add(a)}let s=new H(new et(.015,.015,3.2,5),$e(14472639));return s.rotation.z=Math.PI/2,s.position.y=2.25,i.add(s),[15984591,9418968,14725280,14212264].forEach((o,a)=>{let l=new H(new tn(.55,.8),new Bt({color:o,side:Lt}));l.position.set(-1.1+a*.72,1.85,.01),i.add(l)}),i}function Ih(n,e,t,i){let s=new Me;s.position.set(n,0,e),s.rotation.y=t;let r=new H(new Se(.14,2,.14),$e(Ne.woodDark));r.position.y=1,r.castShadow=!0,s.add(r);let o=yn(160,96,l=>{l.fillStyle="#f3e7cf",l.fillRect(0,0,160,96),l.strokeStyle="#8f5f38",l.lineWidth=8,l.strokeRect(4,4,152,88),l.fillStyle="#3b2a1c",l.font="bold 56px serif",l.textAlign="center",l.textBaseline="middle",l.fillText(i,80,50)}),a=new H(new tn(.8,.5),new We({map:o,side:Lt}));return a.position.set(0,1.7,.06),s.add(a),s}var y0=[{jutsu:"fireball",label:"\u0643\u0631\u0629 \u0627\u0644\u0644\u0647\u0628",pos:[9.8,-7]},{jutsu:"chakra_sphere",label:"\u0643\u0631\u0629 \u0627\u0644\u0634\u0627\u0643\u0631\u0627",pos:[-8,6]},{jutsu:"shadow_seal",label:"\u062E\u062A\u0645 \u0627\u0644\u0638\u0644",pos:[2.6,5.6]}];function T0(n){let e=[],t=[],i=[],s=[],r=[],o=new H(new jt(48,64),$e(Ne.grass));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o);let a=(D,F,k,W)=>{let Q=new H(new tn(D,F),$e(Ne.dirt));return Q.rotation.x=-Math.PI/2,Q.position.set(k,.02,W),Q.receiveShadow=!0,n.add(Q),Q};a(6,46,0,-4),a(38,5.4,0,-6);let l=new H(new jt(6.6,44),$e(Ne.stone));l.rotation.x=-Math.PI/2,l.position.set(0,.03,-5.5),l.receiveShadow=!0,n.add(l);for(let D=0;D<5;D++){let F=new H(new Ss(1.1+D*1.1,1.16+D*1.1,40),$e(11841176));F.rotation.x=-Math.PI/2,F.position.set(0,.035,-5.5),n.add(F)}let c=new pn(.1,.34,4),u=$e(Ne.grassDark),h=new Si(c,u,420),d=new pt,f=0;for(;f<420;){let D=Math.random()*Math.PI*2,F=6+Math.random()*40,k=Math.cos(D)*F,W=Math.sin(D)*F-4;Math.abs(k)<5&&W>-28&&W<20||(d.position.set(k,.15,W),d.rotation.y=Math.random()*3,d.scale.setScalar(.7+Math.random()*.9),d.updateMatrix(),h.setMatrixAt(f++,d.matrix))}h.castShadow=!1,n.add(h);let g=new gt(.07,6,5),_=new Si(g,$e(15782474),90);for(let D=0;D<90;D++){let F=Math.random()*Math.PI*2,k=8+Math.random()*30;d.position.set(Math.cos(F)*k,.09,Math.sin(F)*k-4),d.scale.setScalar(.8+Math.random()),d.updateMatrix(),_.setMatrixAt(D,d.matrix)}n.add(_);let m=g0({w:9.5,h:3.6,d:6,x:-13.5,z:-14,ry:.4,windows:4,sign:"\u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629",tile:Ne.roofTeal});n.add(m),e.push({minX:-19.4,maxX:-7.6,minZ:-18.6,maxZ:-9.4,label:"\u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629",enter:"academy"});let p=new Me,v=$e(14241838),x=new H(new et(.18,.22,4.2,10),v);x.position.set(-2.2,2.1,0),x.castShadow=!0;let y=x.clone();y.position.x=2.2,p.add(x,y);let T=ln(5.4,.3,.42,14241838,0,4.15,0,p),w=ln(6.2,.22,.5,14241838,0,4.5,0,p),R=ln(4.4,.2,.32,14241838,0,3.45,0,p);p.position.set(-9.2,0,-8.6),p.rotation.y=.4,n.add(p),mn(p,1.05);let I=qS(13.5,-14);n.add(I),e.push({minX:9.4,maxX:17.6,minZ:-18,maxZ:-10.2,label:"\u0645\u0643\u062A\u0628 \u0627\u0644\u0647\u0648\u0643\u0627\u062C\u064A",enter:"hokage"}),[{w:6,h:3,d:5,x:-14,z:2,ry:1.55,windows:2,tile:Ne.roofRed,twoFloors:!0},{w:5.4,h:2.9,d:4.6,x:-20,z:-4,ry:1.55,windows:2,tile:Ne.roofBrown},{w:6.2,h:3.1,d:5,x:15,z:-3.5,ry:-1.55,windows:2,tile:Ne.roofTeal},{w:5.6,h:3.4,d:4.8,x:21,z:3.5,ry:-1.55,windows:2,tile:Ne.roofRed,twoFloors:!0},{w:7,h:3.2,d:5.2,x:3,z:-22,ry:.1,windows:3,tile:Ne.roofTeal},{w:6.4,h:3,d:5,x:-4.5,z:-23.5,ry:-.15,windows:2,tile:Ne.roofBrown},{w:6,h:3.1,d:4.8,x:-18,z:-22,ry:.5,windows:2,tile:Ne.roofRed},{w:5.8,h:3,d:4.6,x:20,z:-22,ry:-.5,windows:2,tile:Ne.roofTeal},{w:6,h:3,d:4.8,x:-15,z:12,ry:1.4,windows:2,tile:Ne.roofBrown},{w:6.2,h:3.2,d:5,x:15,z:13,ry:-1.4,windows:2,tile:Ne.roofRed}].forEach(D=>{let F=g0(D);n.add(F),mn(F,1.04,!1,.2),e.push({minX:D.x-D.w/2-.6,maxX:D.x+D.w/2+.6,minZ:D.z-D.d/2-.6,maxZ:D.z+D.d/2+.6,label:"\u0628\u064A\u062A",enter:null})}),mn(m,1.04,!1,.2),mn(I,1.04,!1,.2);let S=_0(7.4,-1.2,-.5,16747039,13213786),L=_0(-7.6,-2.6,.6,3526762,10465464);n.add(S,L),mn(S,1.04,!1,.1),mn(L,1.04,!1,.1),e.push({minX:6,maxX:8.8,minZ:-2.2,maxZ:-.2,label:"\u0627\u0644\u0633\u0648\u0642",enter:"shop"}),e.push({minX:-8.9,maxX:-6.3,minZ:-3.6,maxZ:-1.6,label:"\u0645\u062A\u062C\u0631 \u0627\u0644\u0623\u062F\u0648\u0627\u062A",enter:"shop"}),n.add(ZS(-2.6,-5.4)),n.add(x0(6.2,-.1,.55,.3),x0(6.7,.5,.42,.9),Lh(5.6,-.5),Lh(-6.6,-1.9),Lh(-7,-1.4)),n.add($S(-8.6,1.6,.7)),n.add(v0(-16.4,6.6,.2),v0(17.6,8.4,-.3)),n.add(Ih(-3.4,-9.4,.3,"\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629"),Ih(3.4,-9.4,-.3,"\u0647\u0648\u0643\u0627\u062C\u064A"),Ih(-3.4,3.2,.2,"\u0633\u0648\u0642"));let B=new H(new jt(6.6,34),$e(Ne.dirtDark));B.rotation.x=-Math.PI/2,B.position.set(14.5,.025,5),B.receiveShadow=!0,n.add(B);for(let[D,F]of[[11.8,2.6],[14.6,1.8],[17,3.6],[13.4,6.6],[16.4,7.2]]){let k=YS(D,F);n.add(k),mn(k,1.05)}for(let D=0;D<10;D++){let F=new H(new Se(.14,1.15,.14),$e(Ne.woodDark));F.position.set(8.8+D*1.4,.57,10.2),F.castShadow=!0,n.add(F)}[[-4.6,6,"#d9502e","\u5FCD"],[4.6,6,"#2f7d4c","\u6728"],[-4.6,-2,"#d9502e","\u706B"],[4.6,-2,"#2f7d4c","\u5FCD"]].forEach(([D,F,k,W])=>{n.add(jS(D,F,k,W))});let X=[[-22,8,1.3],[-20,-10,1.1],[24,-6,1.2],[22,10,1.25],[-24,-18,1.2],[-6,10,1],[6,12,1.05],[-11,7,.95],[11,9.5,1],[26,-1,1.15],[-8,-27,1.1],[8,-27,1.15],[0,16,1],[-16,18,1.1],[18,19,1.05]],P=[5147196,6200390,4487734,6989905];X.forEach(([D,F,k],W)=>{let Q=M0(k,P[W%P.length]);Q.position.set(D,0,F),Q.rotation.y=Math.random()*Math.PI,n.add(Q)});for(let D=0;D<26;D++){let F=D/26*Math.PI*2,k=34+Math.random()*8,W=M0(1.2+Math.random()*.5,P[D%P.length]);W.position.set(Math.cos(F)*k,0,Math.sin(F)*k-4),n.add(W)}[[-3.8,2.6],[3.8,2.6],[-3.8,-9.6],[3.8,-9.6],[-10.2,-4.6],[10.2,-4.6]].forEach(([D,F])=>{n.add(JS(D,F))}),Li.forEach(D=>{var Q;let F=D.vrm?{backend:"vrm",url:"./assets/HairSample_Male.vrm",scale:(Q=D.vrm.scale)!=null?Q:.92,stoop:D.vrm.stoop||0,dress:D.vrm.dress,onReady:re=>{let Y=re.rig&&re.rig.bones&&re.rig.bones.J_Bip_C_Head;if(Y&&D.vrm.hat){let $=Eu({brimR:.215,coneR:.145,coneH:.3});$.scale.setScalar(.92),$.position.set(0,.15,.005),$.rotation.x=-.16,$.rotation.z=.03,Y.add($)}if(Y&&D.vrm.oldFace){let $=yp();$.scale.setScalar(.92),$.rotation.y=Math.PI,Y.add($)}re.root.userData.rig=re.rig}}:{},k=Mn(D.look,F),W=k.root;W.position.set(D.pos[0],0,D.pos[1]),W.rotation.y=D.face,W.userData.npcId=D.id,W.userData.parts=k.parts,W.userData.actor=k,n.add(W),i.push({spec:D,obj:W,parts:k.parts,actor:k,baseY:0}),s.push({id:D.id,kind:"npc",obj:W,radius:2.6,label:`\u0627\u062A\u0643\u0644\u0645 \u0645\u0639 ${D.short}`})});let O=[{hair:"brown",outfit:"navy",skin:"tan"},{hair:"black",outfit:"green",skin:"light"},{hair:"red",outfit:"purple",skin:"brown"},{hair:"gold",outfit:"red",skin:"light"},{hair:"white",outfit:"black",skin:"deep"},{hair:"brown",outfit:"orange",skin:"light"},{hair:"black",outfit:"navy",skin:"tan"}],G=[[-2.4,3.6],[2.6,1.2],[-4.6,-6.2],[4.2,-8.4],[-1.2,-11.6],[9.4,2.2],[-9.6,-1.2],[11.4,-4.4],[1.6,-6.4],[-2,-8.2]];return O.forEach((D,F)=>{let k=Mn(D,{headband:!1}),W=k.root,[Q,re]=G[F%G.length];W.position.set(Q,0,re),W.rotation.y=Math.random()*Math.PI*2,n.add(W),t.push({obj:W,parts:k.parts,target:new E((Math.random()-.5)*26,0,-6+(Math.random()-.5)*26),wait:Math.random()*1.2,speed:.5+Math.random()*.4})}),s.push({id:"academy",kind:"place",pos:new E(-9.2,0,-8.6),radius:3.2,label:"\u0627\u062F\u062E\u0644 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629"}),s.push({id:"training",kind:"place",pos:new E(14.5,0,5),radius:4,label:"\u0633\u0627\u062D\u0629 \u0627\u0644\u062A\u062F\u0631\u064A\u0628"}),s.push({id:"shop",kind:"place",pos:new E(7.4,0,-1.2),radius:2.8,label:"\u0627\u0644\u0633\u0648\u0642"}),s.push({id:"arena",kind:"place",pos:new E(13.4,0,4.4),radius:3,label:"\u0627\u062F\u062E\u0644 \u0633\u0627\u062D\u0629 \u0627\u0644\u0645\u0639\u0631\u0643\u0629"}),y0.forEach(D=>{let F=new Me,k=new H(new et(.11,.11,.44,12),_t(15260864));k.rotation.z=Math.PI/2,F.add(k);for(let Q of[1,-1]){let re=new H(new et(.125,.125,.05,12),_t(9059114));re.rotation.z=Math.PI/2,re.position.x=Q*.23,F.add(re)}let W=new H(new Ss(.4,.5,24),new We({color:16761963,transparent:!0,opacity:.55,side:Lt,depthWrite:!1}));W.rotation.x=-Math.PI/2,W.position.y=-.62,F.add(W),F.position.set(D.pos[0],.66,D.pos[1]),F.userData.baseY=.66,n.add(F),s.push({id:`scroll_${D.jutsu}`,kind:"scroll",pos:new E(D.pos[0],0,D.pos[1]),radius:2.2,label:`\u062E\u062F \u0627\u0644\u0633\u0643\u0631\u0648\u0644: ${D.label}`,jutsu:D.jutsu,obj:F})}),r.push(...y0),{colliders:e,villagers:t,castNpcs:i,interactables:s,scrolls:r}}function M0(n=1,e=5147196){let t=new Me,i=new H(new et(.16*n,.24*n,2.2*n,7),$e(Ne.woodDark));i.position.y=1.1*n,i.castShadow=!0,t.add(i);let s=$e(e);return[[0,2.6,0,1.15],[.7,2.2,.3,.8],[-.65,2.35,-.2,.75],[.1,3.1,-.35,.7]].forEach(([o,a,l,c])=>{let u=new H(new Ki(c*n,1),s);u.position.set(o*n,a*n,l*n),u.castShadow=!0,t.add(u)}),mn(t,1.045,!1,.2),t}function JS(n,e){let t=new Me;t.position.set(n,0,e);let i=new H(new et(.06,.07,2.6,7),$e(Ne.woodDark));i.position.y=1.3,i.castShadow=!0,t.add(i);let s=new H(new Se(.5,.08,.08),$e(Ne.woodDark));s.position.set(.2,2.55,0),t.add(s);let r=new H(new Se(.26,.34,.26),new We({color:16767392}));r.position.set(.42,2.35,0),t.add(r);let o=new H(new pn(.22,.14,4),$e(Ne.woodDark));return o.position.set(.42,2.6,0),o.rotation.y=Math.PI/4,t.add(o),t}function Nh(n,e,t,i){n.forEach(s=>{let r=s.obj;if(r.position.distanceTo(i)<3.2){let a=Math.atan2(i.x-r.position.x,i.z-r.position.z);r.rotation.y+=(a-r.rotation.y)*Math.min(1,e*4),s.wait=1.2,ai(s.parts,t+r.position.x);return}if(s.wait-=e,s.wait<=0){let a=s.target.x-r.position.x,l=s.target.z-r.position.z,c=Math.hypot(a,l);if(c<.4)s.target.set((Math.random()-.5)*26,0,-5.5+(Math.random()-.5)*26),s.wait=1+Math.random()*3;else{let u=a/c,h=l/c;r.position.x+=u*s.speed*e,r.position.z+=h*s.speed*e;let d=Math.atan2(u,h);r.rotation.y+=(d-r.rotation.y)*Math.min(1,e*6),s.parts&&Cr(s.parts,t*7.5+r.position.z,1)}}else s.parts&&ai(s.parts,t+r.position.x)})}be();vr();function Tl(n,e){let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Dh(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Tl(t,i),c=Tl(t+1,i),u=Tl(t,i+1),h=Tl(t+1,i+1);return l*(1-o)*(1-a)+c*o*(1-a)+u*(1-o)*a+h*o*a}function wl(n,e){return Dh(n,e)*.55+Dh(n*2.1+5.2,e*2.1+1.3)*.3+Dh(n*4.3+9.1,e*4.3+7.7)*.15}function w0(n,e){let t=Math.hypot(n,e),i=Math.min(1,Math.max(0,(t-16)/40)),s=wl(n*.045,e*.045),r=wl(n*.16+20,e*.16-11);return(s-.5)*7*i+(r-.5)*1.2*i}function S0(n){let i=new tn(320,320,150,150);i.rotateX(-Math.PI/2);let s=i.attributes.position,r=new Float32Array(s.count*3),o=new ue(3958313),a=new ue(6132544),l=new ue(9290327),c=new ue;for(let L=0;L<s.count;L++){let B=s.getX(L),X=s.getZ(L),P=Math.hypot(B,X),O=wl(B*.045,X*.045),G=wl(B*.16+20,X*.16-11),D=Math.min(1,Math.max(0,(P-16)/40));s.setY(L,(O-.5)*7*D+(G-.5)*1.2*D);let F=Math.min(1,Math.max(0,(O*.72+G*.28-.5)*2.1+.5));F<.5?c.copy(o).lerp(a,F/.5):c.copy(a).lerp(l,(F-.5)/.5);let k=Math.max(0,G-.62)*.9;c.lerp(new ue(11120746),k*.5),r[L*3]=c.r,r[L*3+1]=c.g,r[L*3+2]=c.b}i.setAttribute("color",new Ue(r,3)),i.computeVertexNormals();let u=new Bt({vertexColors:!0,gradientMap:Yn()}),h=new H(i,u);h.receiveShadow=!0,n.add(h);let d=620,f=new Si(new pn(.075,.34,4),new Bt({color:16777215,gradientMap:Yn()}),d),g=new pt,_=[6132800,7055433,8173909,8831580,5540411],m=0;for(let L=0;L<34&&m<d;L++){let B=Math.random()*Math.PI*2,X=6+Math.pow(Math.random(),.6)*70,P=Math.cos(B)*X,O=Math.sin(B)*X,G=8+Math.floor(Math.random()*14);for(let D=0;D<G&&m<d;D++,m++)g.position.set(P+(Math.random()-.5)*4.2,.1,O+(Math.random()-.5)*4.2),g.rotation.set((Math.random()-.5)*.45,Math.random()*3,(Math.random()-.5)*.45),g.scale.setScalar(.35+Math.random()*.55),g.updateMatrix(),f.setMatrixAt(m,g.matrix),f.setColorAt(m,new ue(_[Math.floor(Math.random()*_.length)]))}f.count=m,n.add(f);let p=new Bt({color:10135469,flatShading:!0,gradientMap:Yn()}),v=new Bt({color:8885146,flatShading:!0,gradientMap:Yn()}),x=L=>{let B=new Ki(L,1).toNonIndexed(),X=B.attributes.position;for(let O=0;O<X.count;O+=3){let G=(Math.random()-.5)*L*.3,D=(Math.random()-.5)*L*.22,F=(Math.random()-.5)*L*.3;for(let k=0;k<3;k++)X.setXYZ(O+k,X.getX(O+k)+G,X.getY(O+k)*.72+D,X.getZ(O+k)+F)}B.computeVertexNormals();let P=new H(B,Math.random()>.5?p:v);return P.position.y=L*.34,P.castShadow=!0,P.receiveShadow=!0,P};[[-13,-9,1.5],[11,-19,1.9],[-24,-22,2.3],[21,-12,1.2],[-7,-31,1.7],[16,6,1.1],[-18,3,1.3]].forEach(([L,B,X])=>{let P=x(X);P.position.x=L,P.position.z=B,P.rotation.y=Math.random()*3,n.add(P)});let y=new Bt({color:4619062,flatShading:!0,gradientMap:Yn()});for(let L=0;L<26;L++){let B=Math.random()*Math.PI*2,X=10+Math.random()*70,P=new Me,O=2+Math.floor(Math.random()*3);for(let G=0;G<O;G++){let D=new H(new Ki(.5+Math.random()*.5,0),y);D.position.set((Math.random()-.5)*1.1,.35+Math.random()*.2,(Math.random()-.5)*1.1),D.scale.y=.75,D.castShadow=!0,P.add(D)}P.position.set(Math.cos(B)*X,0,Math.sin(B)*X),n.add(P)}let T=new Bt({color:4928807,flatShading:!0,gradientMap:Yn()}),w=new Bt({color:5980721,flatShading:!0,gradientMap:Yn()}),R=(L,B,X,P,O,G)=>{let D=L.clone().addScaledVector(B,X),F=L.clone().add(D).multiplyScalar(.5),k=new et(P*.62,P,X,O>2?7:5),W=new H(k,Math.random()>.5?T:w);if(W.position.copy(F),W.quaternion.setFromUnitVectors(new E(0,1,0),B.clone().normalize()),W.castShadow=!0,G.add(W),O<=0||P<.028)return;let Q=(O>2,2+Math.floor(Math.random()*2));for(let re=0;re<Q;re++){let Y=.45+Math.random()*.55,$=Math.random()*Math.PI*2,pe=B.clone().add(new E(Math.cos($)*Y,.25+Math.random()*.5,Math.sin($)*Y)).normalize();R(D,pe,X*(.62+Math.random()*.16),P*.62,O-1,G)}},I=L=>{let B=new Me,X=new E((Math.random()-.5)*.18,1,(Math.random()-.5)*.18).normalize();return R(new E(0,0,0),X,L*1.5,L*.16,4,B),B};[[-7,-20,2],[12,-27,2.3],[-23,-7,1.7],[25,-16,2.1],[5,-38,1.9],[-30,-30,1.6],[30,-34,1.8],[-2,22,1.5],[22,18,1.6]].forEach(([L,B,X])=>{let P=I(X);P.position.set(L,0,B),P.rotation.y=Math.random()*3,n.add(P)});let M=new Bt({color:8232128,flatShading:!0,gradientMap:Yn()}),S=new Bt({color:10467538,flatShading:!0,gradientMap:Yn()});for(let L=0;L<22;L++){let B=L/22*Math.PI*2+Math.random()*.12,X=165+Math.random()*45,P=20+Math.random()*22,O=new H(new pn(40+Math.random()*30,P,5),M);O.position.set(Math.cos(B)*X,P/2-12,Math.sin(B)*X),O.rotation.y=Math.random()*3,n.add(O)}for(let L=0;L<18;L++){let B=L/18*Math.PI*2+Math.random()*.2,X=235+Math.random()*60,P=26+Math.random()*26,O=new H(new pn(52+Math.random()*34,P,5),S);O.position.set(Math.cos(B)*X,P/2-16,Math.sin(B)*X),O.rotation.y=Math.random()*3,n.add(O)}return{colliders:[]}}be();vr();function b0(n=7649535){let e=new Me,t=yn(128,256,(p,v,x)=>{let y=p.createLinearGradient(0,x,0,0);y.addColorStop(0,"rgba(198,228,255,0.95)"),y.addColorStop(.14,"rgba(132,186,255,0.9)"),y.addColorStop(.42,"rgba(72,142,255,0.62)"),y.addColorStop(.72,"rgba(44,108,255,0.26)"),y.addColorStop(1,"rgba(28,84,255,0.0)"),p.fillStyle=y,p.fillRect(0,0,v,x),p.globalCompositeOperation="destination-out";for(let w=0;w<26;w++){let R=Math.random()*v,I=1+Math.random()*3,M=.12+Math.random()*.35,S=p.createLinearGradient(0,x,0,0);S.addColorStop(0,`rgba(0,0,0,${M})`),S.addColorStop(.7,`rgba(0,0,0,${M*.5})`),S.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=S,p.fillRect(R,0,I,x)}p.globalCompositeOperation="destination-in";let T=p.createLinearGradient(0,0,v,0);T.addColorStop(0,"rgba(0,0,0,0)"),T.addColorStop(.22,"rgba(0,0,0,0.65)"),T.addColorStop(.5,"rgba(0,0,0,1)"),T.addColorStop(.78,"rgba(0,0,0,0.65)"),T.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=T,p.fillRect(0,0,v,x)}),i=yn(128,256,(p,v,x)=>{let y=p.createLinearGradient(0,x,0,0);y.addColorStop(0,"rgba(205,235,255,0.95)"),y.addColorStop(.18,"rgba(140,195,255,0.85)"),y.addColorStop(.5,"rgba(80,150,255,0.45)"),y.addColorStop(.8,"rgba(50,110,255,0.12)"),y.addColorStop(1,"rgba(40,95,255,0)"),p.fillStyle=y,p.fillRect(0,0,v,x);let T=p.createLinearGradient(0,0,v,0);T.addColorStop(0,"rgba(0,0,0,0)"),T.addColorStop(.2,"rgba(0,0,0,0.55)"),T.addColorStop(.42,"rgba(0,0,0,1)"),T.addColorStop(.58,"rgba(0,0,0,1)"),T.addColorStop(.8,"rgba(0,0,0,0.55)"),T.addColorStop(1,"rgba(0,0,0,0)"),p.globalCompositeOperation="destination-in",p.fillStyle=T,p.fillRect(0,0,v,x)}),s=(p,v,x,y,T,w)=>{let R=new ro({map:i,transparent:!0,opacity:x,depthWrite:!1,blending:T||Kn,color:w||n}),I=new Oa(R);return I.scale.set(p,v,1),I.position.y=y,I.raycast=()=>{},I},r=s(1.55,2.9,.34,1.45,Kn,7649535),o=s(1.05,2.6,.5,1.3,Kn,10473727),a=s(.5,2.1,.55,1.05,Mi,14086143);e.add(r,o,a);let l=new H(new jt(.8,40),new We({color:5223679,transparent:!0,opacity:.16,depthWrite:!1,blending:Mi}));l.rotation.x=-Math.PI/2,l.position.y=.02,e.add(l);let c=new H(new Ss(.08,.3,32),new We({color:16754237,transparent:!0,opacity:.45,depthWrite:!1,blending:Mi,side:Lt}));c.rotation.x=-Math.PI/2,c.position.y=.035,e.add(c);let u=46,h=new je,d=new Float32Array(u*3),f=new Float32Array(u);for(let p=0;p<u;p++){let v=Math.random()*Math.PI*2,x=.1+Math.random()*.55;d[p*3]=Math.cos(v)*x,d[p*3+1]=Math.random()*2.4,d[p*3+2]=Math.sin(v)*x,f[p]=.35+Math.random()*.85}h.setAttribute("position",new Ue(d,3));let g=yn(32,32,p=>{let v=p.createRadialGradient(16,16,0,16,16,16);v.addColorStop(0,"rgba(255,255,255,1)"),v.addColorStop(.45,"rgba(190,230,255,0.6)"),v.addColorStop(1,"rgba(120,190,255,0)"),p.fillStyle=v,p.fillRect(0,0,32,32)}),_=new $i(h,new bi({map:g,color:14217983,size:.045,transparent:!0,opacity:.8,blending:Mi,depthWrite:!1,sizeAttenuation:!0}));e.add(_);let m=new nn(10475775,.9,3.4,2);return m.position.y=.9,e.add(m),e.userData.tick=p=>{let v=1+Math.sin(p*3.1)*.04;o.scale.set(1.05*v,2.6*(1+Math.sin(p*2.2)*.04),1),r.scale.set(1.55*v*1.03,2.9*(1+Math.sin(p*1.7+1)*.05),1),a.scale.set(.5*(1+Math.sin(p*4.2)*.06),2.1*(1+Math.sin(p*3.4)*.04),1),l.material.opacity=.14+Math.sin(p*2.6)*.05,l.scale.setScalar(1+Math.sin(p*2.6)*.05),c.material.opacity=.38+Math.sin(p*3.8)*.12,c.rotation.z=p*.8,m.intensity=.85+Math.sin(p*3.4)*.2;let x=h.attributes.position.array;for(let y=0;y<u;y++)if(x[y*3+1]+=f[y]*.016,x[y*3+1]>1.9){x[y*3+1]=.02;let T=Math.random()*Math.PI*2,w=.1+Math.random()*.55;x[y*3]=Math.cos(T)*w,x[y*3+2]=Math.sin(T)*w}h.attributes.position.needsUpdate=!0},e}var Ir=document.getElementById("stage"),Zn=null;try{Zn=new so({antialias:!0,powerPreference:"high-performance"})}catch{Zn=null}if(!Zn){let n=document.getElementById("boot");throw n&&(n.classList.add("failed"),n.innerHTML=`<div class="btitle">\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0634 \u0642\u0627\u062F\u0631 \u064A\u0634\u063A\u0651\u0644 \u0627\u0644\u0644\u0639\u0628\u0629</div>
      <div class="bfail"><div>\u0627\u0644\u0644\u0639\u0628\u0629 \u0645\u062D\u062A\u0627\u062C\u0629 WebGL\u060C \u0648\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u062F\u0647 \u0645\u0634 \u0634\u063A\u0651\u0627\u0644\u0647.</div>
      <div>\u0627\u0641\u062A\u062D \u0627\u0644\u0644\u064A\u0646\u0643 \u0641\u064A \u0643\u0631\u0648\u0645 \u0623\u0648 \u0633\u0641\u0627\u0631\u064A \u0646\u0641\u0633\u0647\u060C \u0645\u0634 \u0645\u0646 \u062C\u0648\u0651\u0647 \u0648\u0627\u062A\u0633\u0627\u0628.</div>
      <div>\u0648\u0644\u0648 \u0641\u0627\u0636\u0644 \u0646\u0641\u0633 \u0627\u0644\u0645\u0634\u0643\u0644\u0629: \u0627\u0639\u0645\u0644\u0647 \u062A\u062D\u062F\u064A\u062B \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u062A\u0635\u0641\u062D.</div></div>
      <button class="bretry" onclick="location.reload()">\u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A</button>`),new Error("webgl unavailable")}Zn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Zn.shadowMap.enabled=!/noshadow/.test(location.hash);Zn.shadowMap.type=uu;Zn.toneMapping=Qn;Ir.appendChild(Zn.domElement);var R0=new Za,RR=new URLSearchParams(location.search);function Uo(n,e){let t=document.getElementById("boot");if(!t)return;let i=t.querySelector(".bprog i"),s=t.querySelector(".bpct"),r=t.querySelector(".btip");i&&(i.style.width=Math.max(2,Math.min(100,n))+"%"),s&&(s.textContent=Math.round(n)+"%"),r&&e&&(r.textContent=e)}function KS(n,e){let t=document.getElementById("boot");t&&(t.classList.add("failed"),t.innerHTML=`<div class="btitle">${n}</div><div class="bfail">${e.map(i=>`<div>${i}</div>`).join("")}</div>
    <button class="bretry" onclick="location.reload()">\u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A</button>`)}window.__boot=Uo;window.__bootFail=KS;function QS(){Uo(100,"\u064A\u0644\u0627 \u0628\u064A\u0646\u0627");let n=document.getElementById("boot");n&&setTimeout(()=>{n.classList.add("off"),setTimeout(()=>n.remove(),600)},260)}Uo(8,"\u0628\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0642\u0631\u064A\u0629\u2026");setTimeout(()=>{Promise.resolve().then(()=>(Ml(),i0)).then(n=>n.preloadVrm()).catch(()=>{})},60);var eb={black:1973798,brown:5453855,gold:15910205,red:11811372,white:15329774,pink:15239076,navy:2896983,silver:12766160},tb={green:3116878,navy:3360619,red:9185834,purple:5911941,orange:14971163,black:2829108},nb={light:16777215,tan:15913910,brown:14199170,deep:11566940};function ib(n){var e,t,i;return{hair:(e=eb[n.hair])!=null?e:1973798,tops:(t=tb[n.outfit])!=null?t:3116878,bottoms:2501434,shoes:1776674,iris:4161488,skin:(i=nb[n.skin])!=null?i:16777215}}var I0="naruto3d.v1",U0={name:"\u0647\u064A\u0631\u0648",clan:"uchiha",hair:"black",hairStyle:"spiky",outfit:"green",skin:"light",level:3,xp:320,xpMax:700,ryo:1240,hp:88,hpMax:100,chakra:42,chakraMax:60,rank:"student",learned:{},training:{},missions:[],activeMission:null,tod:.32},ee={...U0};try{let n=localStorage.getItem(I0);n&&(ee={...U0,...JSON.parse(n)})}catch{}Ch.forEach(n=>{ee.learned[n]||(ee.learned[n]="free")});(!ee.cd||typeof ee.cd!="object")&&(ee.cd={});var ci=()=>{try{localStorage.setItem(I0,JSON.stringify(ee))}catch{}},fe=null,N0=0,ge=null;function sb(){let n=new Yi;n.background=br(),n.fog=new Es(14479349,.028);let e=Rr(n),t=new H(new jt(9,40),new Bt({color:9416306,gradientMap:null}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,n.add(t);let i=new H(new et(1.25,1.4,.16,24),new qn({color:13222573,roughness:.9}));i.position.y=-.08,i.receiveShadow=!0,i.castShadow=!0,n.add(i);let s=new H(new Cn(1.28,.022,8,48),new qn({color:3526762,emissive:3526762,emissiveIntensity:1.5,roughness:.5}));s.rotation.x=-Math.PI/2,s.position.y=.012,n.add(s);let r=new H(new Cn(1.9,.012,8,60),new qn({color:16747039,emissive:16747039,emissiveIntensity:1.1,roughness:.6}));r.rotation.x=-Math.PI/2,r.position.y=.005,n.add(r);let o=h0(70,3.4);n.add(o);let a=new nn(16777215,5,9,2);a.position.set(.6,1.9,3.4),n.add(a);let l=new Ut(34,390/844,.1,60);l.position.set(0,1.32,5.3),l.lookAt(0,.92,0);let c=new Me;n.add(c);let u=Mn(ee);return c.add(u.root),{scene:n,camera:l,character:c,motes:o,get avatar(){return u},applyLook(){u&&u.applyLook(ib(ee))},tick(h){c.rotation.y=N0+Math.sin(h*.4)*.06,u&&u.parts&&ai(u.parts,h,.5),o.rotation.y=h*.05,s.material.emissiveIntensity=1.2+Math.sin(h*2)*.35}}}function rb(){let n=new Yi;n.background=br(),n.fog=new Es(14478583,.0078);let e=Rr(n,{key:16773842,keyIntensity:2.5});S0(n),n.add(e.dir.target);let t=new Me;t.position.set(0,0,0),t.rotation.y=Math.PI,n.add(t);let i=b0();n.add(i);let s=new Me;s.position.set(2.4,0,-3.9),n.add(s);let r=Mn({...ee,headband:!0});t.add(r.root);let o=r,a=Mn({hair:"black",outfit:"black",skin:"tan",hairStyle:"spiky",headband:!1});a.root.scale.setScalar(.96),s.add(a.root);let l=a,c=new vn(13626111,1.6);c.position.set(-3.2,3,-7.5),n.add(c);let u=new vn(16774890,1.1);u.position.set(2.4,3.6,3.2),n.add(u,u.target);let h=new vn(16771540,.62);h.position.set(-2.4,1.4,2.4),n.add(h,h.target);let d=new vn(16777215,.3);d.position.set(-1.4,2.2,-3),n.add(d,d.target),e.dir.shadow.camera.left=-14,e.dir.shadow.camera.right=14,e.dir.shadow.camera.top=14,e.dir.shadow.camera.bottom=-14,e.dir.shadow.camera.far=45,e.dir.shadow.camera.updateProjectionMatrix(),e.dir.shadow.mapSize.set(2048,2048);let f=new Ut(58,390/844,.1,400);f.position.set(.6,2.2,4.2),f.lookAt(0,1.2,-6);let g=l0(),_={attack:!1,launcher:!1,guard:!1,substitute:!1,ultimate:!1},m=new E,p=new E,v=new E,x=null;function y(w,R){w.root.position.x=R.pos.x,w.root.position.z=R.pos.z,w.root.position.y=w0(R.pos.x,R.pos.z);let I=R.facing;w.root.rotation.y=I}function T(w,R,I){if(!w.parts)return;let M=R.action.kind;M==="attack"||M==="ultimate"?El(w.parts,Math.min(1,R.action.t/.28)):M==="hit"?ai(w.parts,I*1.6,2.2):M==="move"?Cr(w.parts,I*8,.9):ai(w.parts,I,R.side==="player"?.3:1.7)}return window.__fight=g,window.__press=_,{scene:n,camera:f,avatar:t,world:{colliders:[]},lights:e,aura:i,fight:g,dbg:()=>({hpA:g.a.hp,hpB:g.b.hp,state:g.state,winner:g.winner,sub:[g.a.subCharges,g.b.subCharges],actA:g.a.action.kind,actB:g.b.action.kind}),get rig(){return o},heading:Math.PI,camYaw:Math.PI,t:0,forceWalk:!1,tick(w,R){this.t=w;let I={move:{x:un.x,z:-un.y},attack:_.attack,launcher:_.launcher,guard:_.guard,substitute:_.substitute,ultimate:_.ultimate};_.attack=!1,_.launcher=!1,_.substitute=!1,_.ultimate=!1;let M=u0(g,g.b,g.a);g.tick(R,I,M);for(let B of g.drain()){if(B.type==="hit"){let X=B.who==="player"?g.a:g.b,P=new H(new gt(.3,12,10),new We({color:B.launch?16761963:16773577,transparent:!0,opacity:.9,depthWrite:!1}));P.position.set(X.pos.x,1.2,X.pos.z),n.add(P),setTimeout(()=>n.remove(P),90),Sl("hit",{fx:"orb",element:B.launch?"fire":"neutral"})}B.type==="substitute"&&Sl("sub",{fx:"clones",clones:1,element:"yin"}),B.type==="ultimate:start"&&Sl("ult",{fx:"bolt",element:"lightning"})}y(o,g.a),y(l,g.b),T(o,g.a,w),T(l,g.b,w),i.position.set(g.a.pos.x,0,g.a.pos.z),i.userData.tick(w),m.set((g.a.pos.x+g.b.pos.x)/2,1.1,(g.a.pos.z+g.b.pos.z)/2);let L=Math.atan2(g.b.pos.x-g.a.pos.x,g.b.pos.z-g.a.pos.z)+2.35;p.set(m.x+Math.sin(L)*6.2,3,m.z+Math.cos(L)*6.2),f.position.lerp(p,1-Math.exp(-R*3.4)),v.set(m.x,1.15,m.z),x||(x=v.clone()),x.lerp(v,1-Math.exp(-R*5)),f.lookAt(x),e.dir.position.set(m.x-5,7,m.z+5.2),Vh(R)}}}function ob(){let n=new Yi;n.background=br();let e=Rr(n,{key:16774358,keyIntensity:2.6}),t=new H(new jt(9,36),new Bt({color:9416306,gradientMap:null}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,n.add(t);let i=Li.slice(0,9);i.forEach((r,o)=>{let l=Mn({...r.look,headband:r.look.headband!==!1}).root,c=i.length;l.position.set((o-(c-1)/2)*1.15,0,0),l.rotation.y=0,n.add(l)});let s=new Ut(38,390/844,.1,60);return s.position.set(0,1.35,7.4),s.lookAt(0,1.02,0),{scene:n,camera:s,lights:e,world:{colliders:[],interactables:[]},heading:0,camYaw:0,t:0,tick(r){this.t=r}}}function ab(){let n=new Yi;n.background=br(),n.fog=new Es(14280430,.018);let e=Rr(n,{key:16773330,keyIntensity:2.1}),t=13,i=11,s=4.2,r=I=>new Bt({color:I,gradientMap:null}),o=new H(new Se(t,.2,i),r(12687976));o.position.y=-.1,o.receiveShadow=!0,n.add(o);let a=(I,M,S,L,B,X,P=15852486)=>{let O=new H(new Se(I,M,S),r(P));return O.position.set(L,B,X),O.castShadow=!0,O.receiveShadow=!0,n.add(O),O};a(t,s,.4,0,s/2,-i/2),a(.4,s,i,-t/2,s/2,0),a(.4,s,i,t/2,s/2,0),a(4.6,s,.4,-4.2,s/2,i/2),a(4.6,s,.4,4.2,s/2,i/2),a(3.8,1.1,.4,0,s-.55,i/2);let l=new H(new Se(t,.2,i),r(15260866));l.position.y=s,n.add(l);let c=new H(new Se(6.4,2.5,.12),r(2046766));c.position.set(0,2.35,-i/2+.3),n.add(c);let u=new H(new Se(6.6,.12,.3),r(9071166));u.position.set(0,1.06,-i/2+.42),n.add(u);let h=new H(new Se(1.5,.08,.08),r(15266792));h.position.set(-1.4,1.9,-i/2+.38),n.add(h);let d=new H(new Se(2.4,.07,.08),r(15266792));d.position.set(.9,1.6,-i/2+.38),n.add(d),[-1,1].forEach(I=>{[-2.4,1.4].forEach(M=>{let S=new H(new Se(.16,1.8,2.5),r(8215093));S.position.set(I*(t/2-.3),2.5,M),n.add(S);let L=new H(new Se(.08,1.45,2.1),r(12575989));L.position.set(I*(t/2-.42),2.5,M),n.add(L)})});let f=r(11106623),g=r(7162408),_=[-1.4,.9,3.2];[-2.6,0,2.6].forEach(I=>{_.forEach(M=>{let S=new H(new Se(1.5,.1,.75),f);S.position.set(I,.72,M),S.castShadow=!0,n.add(S),[[-.6,-.28],[.6,-.28],[-.6,.28],[.6,.28]].forEach(([L,B])=>{let X=new H(new Se(.08,.72,.08),g);X.position.set(I+L,.36,M+B),n.add(X)})})});let m=new H(new Se(2.2,.95,.9),r(9068339));m.position.set(0,.48,-i/2+1.9),m.castShadow=!0,n.add(m),[[-4.2,3.1,1.6],[4.2,3.1,1.6],[0,3.2,-3.2]].forEach(([I,M,S])=>{let L=new nn(16767392,6,12,2);L.position.set(I,M,S),n.add(L)});let p=new Me;p.position.set(0,0,i/2-2.2),p.rotation.y=Math.PI,n.add(p);let v=Mn({...ee,headband:!0});p.add(v.root);let x=v,y=new Ut(60,390/844,.1,80);y.position.set(0,2.6,i/2+1),y.lookAt(0,1.4,-2);let T=.55,w=[{minX:-t/2,maxX:t/2,minZ:-i/2-1,maxZ:-i/2+T},{minX:-t/2-1,maxX:-t/2+T,minZ:-i/2,maxZ:i/2},{minX:t/2-T,maxX:t/2+1,minZ:-i/2,maxZ:i/2},{minX:-t/2,maxX:-1.9,minZ:i/2-T,maxZ:i/2+1},{minX:1.9,maxX:t/2,minZ:i/2-T,maxZ:i/2+1},{minX:-1.2,maxX:1.2,minZ:-i/2+1.4,maxZ:-i/2+2.5}],R=[{id:"academy_exit",kind:"place",pos:new E(0,0,i/2-.9),radius:1.3,label:"\u0627\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629"},{id:"academy_board",kind:"place",pos:new E(0,0,-i/2+1.6),radius:2.6,label:"\u0628\u0635 \u0639\u0644\u0649 \u0627\u0644\u0633\u0628\u0648\u0631\u0629"}];return{scene:n,camera:y,avatar:p,lights:e,interactables:R,world:{colliders:w,interactables:R,villagers:[],castNpcs:[]},get rig(){return x},heading:Math.PI,camYaw:Math.PI,t:0,tick(I,M){if(this.t=I,Ve){F0(this,M,I);return}let S=ge.speed;S>.05?(p.rotation.y=Al(p.rotation.y,Math.atan2(ge.dir.x,ge.dir.z),1-Math.exp(-M*12)),x&&x.parts&&(S>2.3?Ph(x.parts,I*12):Cr(x.parts,I*(6.2+S*1.4),Math.max(.45,Math.min(1,S/2.4)))),this.heading=p.rotation.y):x&&x.parts&&ai(x.parts,I,.4),p.position.x=ge.pos.x,p.position.z=ge.pos.z,this.camYaw=Al(this.camYaw,this.heading,1-Math.exp(-M*2.2));let L=Math.sin(this.camYaw),B=Math.cos(this.camYaw);y.position.lerp(new E(ge.pos.x-L*4.1,2.5,ge.pos.z-B*4.1),1-Math.exp(-M*4)),y.lookAt(ge.pos.x+L*3.2,1.5,ge.pos.z+B*3.2),Vh(M)}}}function lb(){let n=new Yi;n.background=br(),n.fog=new Es(13625074,.012);let e=Rr(n,{key:16774358,keyIntensity:2.7}),t=new vn(16774890,1.1);t.position.set(2.4,3.6,3.2),n.add(t,t.target);let i=new vn(16771540,.62);i.position.set(-2.4,1.4,2.4),n.add(i,i.target);let s=new vn(16777215,.3);s.position.set(-1.4,2.2,-3),n.add(s,s.target);let r=new nn(16774370,1.5,4.2,2);n.add(r),d0(n,12);let o=T0(n);ee.activeMission?setTimeout(()=>{zh(ee.activeMission.target),No(`\u0645\u0647\u0645\u0629 D \xB7 ${ee.activeMission.title} \u2014 ${ee.activeMission.place}`)},0):setTimeout(()=>No(""),0);let a=new Me;a.position.set(0,0,9),a.rotation.y=Math.PI,n.add(a);let l=Mn(ee);a.add(l.root),Mn(ee,{backend:"vrm",onReady:u=>{a.remove(l.root),a.add(u.root),l=u,window.__vrmReady=!0,window.__playerActor=u}});let c=new Ut(54,390/844,.1,160);return c.position.set(0,3.2,15),c.lookAt(0,1.35,4),{scene:n,camera:c,avatar:a,world:o,lights:e,get rig(){return l},heading:Math.PI,camYaw:Math.PI,t:0,forceWalk:/walk/.test(location.hash),tick(u,h){if(this.t=u,Ve){F0(this,h,u);return}let d=ge.speed;if(d>.05||this.forceWalk){let T=Math.atan2(ge.dir.x,ge.dir.z);a.rotation.y=Al(a.rotation.y,T,1-Math.exp(-h*12)),Bh(l,d>2.3?"run":"walk",u,{speed:d},h),this.heading=a.rotation.y}else Bh(l,"idle",u,{seed:.4},h);a.position.x=ge.pos.x,a.position.z=ge.pos.z,this.focus||(this.focus=new E(ge.pos.x,1.4,ge.pos.z));let f=1-Math.exp(-h*5.5);if(this.focus.x+=(ge.pos.x-this.focus.x)*f,this.focus.z+=(ge.pos.z-this.focus.z)*f,window.__camLock){Nh(o.villagers,h,u,ge.pos);return}this.camYaw=Al(this.camYaw,this.heading,1-Math.exp(-h*2.6));let g=4.25+Math.min(.4,ge.speed*.09),_=Math.sin(this.camYaw),m=Math.cos(this.camYaw),p=new E(this.focus.x-_*g,2.12,this.focus.z-m*g);c.position.lerp(p,1-Math.exp(-h*4.5));let v=new E(this.focus.x+_*3,1.34,this.focus.z+m*3);this.look||(this.look=v.clone()),this.look.lerp(v,1-Math.exp(-h*7)),c.lookAt(this.look);{let T=c.position.clone().sub(a.position);T.y=0,T.lengthSq()>1e-4&&T.normalize().multiplyScalar(.85),r.position.set(a.position.x+T.x,1.52,a.position.z+T.z)}Nh(o.villagers,h,u,ge.pos),Us&&(Us.userData.ring.scale.setScalar(1+Math.sin(u*3)*.07),Us.userData.core.position.y=1.35+Math.sin(u*2.2)*.12),pb(),Vh(h),o.castNpcs.forEach(T=>{if(T.actor&&T.actor.kind==="vrm"){T.actor.ready&&T.actor.play&&T.actor.play("idle",u+T.spec.pos[0],{seed:.35});return}T.parts&&p0(T.spec.id,T.parts,u+T.spec.pos[0])}),o.interactables.forEach((T,w)=>{T.kind!=="scroll"||!T.obj||(T.obj.position.y=(T.obj.userData.baseY||.66)+Math.sin(u*1.8+w)*.07,T.obj.rotation.y=u*.9)}),ee.chakra<ee.chakraMax&&(ee.chakra=Math.min(ee.chakraMax,ee.chakra+h*.9),Ni());let x=!1;for(let T in ee.cd)ee.cd[T]>0&&(ee.cd[T]=Math.max(0,ee.cd[T]-h),x=!0);x&&ci(),Rl>0&&(Rl-=h,l&&l.parts&&f0(l.parts,Math.max(0,Math.min(1,1-Rl/.62)))),ee.tod=(ee.tod+h/420)%1;let y=Math.max(0,Math.sin(ee.tod*Math.PI*2-Math.PI/2)*.5+.5);e.dir.intensity=1.1+y*1.9,e.dir.position.set(8*Math.cos(ee.tod*Math.PI*2),5+y*9,7),e.hemi.intensity=.9+y*.7,Zn.toneMappingExposure=.9+y*.25,He("todChip")&&(He("todChip").textContent=y>.55?"\u0646\u0647\u0627\u0631":y>.2?"\u0645\u063A\u0631\u0628":"\u0644\u064A\u0644")}}}function Al(n,e,t){let i=(e-n+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),n+i*t}var He=n=>document.getElementById(n);function Pr(n){ee.screen=n,document.body.dataset.screen=n,fe=n==="creator"?sb():n==="field"?rb():n==="lineup"?ob():n==="academy"?ab():lb(),document.body.dataset.screen=n==="academy"?"village":n,(n==="village"||n==="field"||n==="academy")&&(ge={pos:new E(0,0,0),dir:new E(0,0,-1),speed:0},n==="village"&&ge.pos.set(0,0,9),n==="academy"&&ge.pos.set(0,0,2.4),Ni()),Ho()}function Io(){if(ee.screen!=="creator"||!fe)return;let{scene:n,character:e}=fe;n.remove(e);let t=Mn(ee).root;t.rotation.y=e.rotation.y,n.add(t),fe.character=t}function Ni(){let n={uchiha:"\u0623\u0648\u062A\u0634\u064A\u0647\u0627",hyuga:"\u0647\u064A\u0648\u063A\u0627",nara:"\u0646\u0627\u0631\u0627",inuzuka:"\u0625\u064A\u0646\u0648\u0632\u0648\u0643\u0627",none:"\u0628\u0644\u0627 \u0639\u0634\u064A\u0631\u0629"},e={student:"\u0637\u0627\u0644\u0628 \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629",genin:"\u063A\u064A\u0646\u064A\u0646",chunin:"\u062A\u0634\u0648\u0646\u064A\u0646"};He("hudName")&&(He("hudName").textContent=ee.name||"\u0647\u064A\u0631\u0648"),He("hudClan")&&(He("hudClan").textContent=n[ee.clan]||"\u0628\u0644\u0627 \u0639\u0634\u064A\u0631\u0629"),He("hudRank")&&(He("hudRank").textContent=e[ee.rank]||"\u0637\u0627\u0644\u0628 \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629"),He("hudLevel")&&(He("hudLevel").textContent=`\u0627\u0644\u0645\u0633\u062A\u0648\u0649 ${Ft(ee.level)}`),He("hudXp")&&(He("hudXp").textContent=`${Ft(ee.xp)}/${Ft(ee.xpMax)}`),He("hudXpBar")&&(He("hudXpBar").style.width=`${ee.xp/ee.xpMax*100}%`),He("hudHp")&&(He("hudHp").textContent=`${Ft(ee.hp)}/${Ft(ee.hpMax)}`),He("hudHpBar")&&(He("hudHpBar").style.width=`${ee.hp/ee.hpMax*100}%`),He("hudChakra")&&(He("hudChakra").textContent=`${Ft(ee.chakra)}/${Ft(ee.chakraMax)}`),He("hudChakraBar")&&(He("hudChakraBar").style.width=`${ee.chakra/ee.chakraMax*100}%`),He("hudRyo")&&(He("hudRyo").textContent=Ft(ee.ryo)),ci()}var cb=["\u0660","\u0661","\u0662","\u0663","\u0664","\u0665","\u0666","\u0667","\u0668","\u0669"];function Ft(n){return String(n).replace(/\d/g,e=>cb[+e]).replace(/\B(?=(\d{3})+(?!\d))/g,"\u066C")}var Ve=null,Lr=null;function D0(){if(Lr)return Lr;let n=document.createElement("div");return n.id="talkBar",n.setAttribute("dir","rtl"),n.style.cssText=["position:fixed","left:10px","right:10px","bottom:10px","z-index:70","display:none","max-width:720px","margin:0 auto","padding:12px 16px 14px","border-radius:16px","border:1px solid rgba(53,208,106,.30)","background:rgba(8,11,9,.95)","box-shadow:0 12px 34px rgba(0,0,0,.55)","direction:rtl","text-align:right","font-family:Cairo,system-ui,sans-serif","color:#eaf5ec"].join(";"),n.innerHTML='<div id="talkName" style="direction:rtl;unicode-bidi:plaintext;font-weight:700;color:#35d06a;font-size:14px;padding-bottom:6px;margin-bottom:8px;border-bottom:1px solid rgba(255,255,255,.09)"></div><div id="talkLine" style="direction:rtl;unicode-bidi:plaintext;font-size:16px;line-height:1.7"></div><div style="text-align:left;margin-top:10px"><span id="talkNext" style="display:inline-block;padding:8px 20px;border-radius:999px;background:#ff8a1f;color:#141414;font-weight:700;font-size:14px">\u0643\u0645\u0651\u0644 \u2039</span></div>',document.body.appendChild(n),n.addEventListener("pointerdown",e=>{e.preventDefault(),kh()}),Lr=n,n}function H0(n,e,t){let i=Li.find(c=>c.id===n),s=fe&&fe.world,r=s&&s.interactables.find(c=>c.id===n);if(!i||!r||!r.obj){t&&t();return}Ve={id:n,spec:i,obj:r.obj,lines:e,i:0,onDone:t,snap:!0},ge.speed=0;let o=D0();o.style.display="block",["joystick","actionBtn"].forEach(c=>{let u=document.getElementById(c);u&&(u.style.display="none")});let a=document.querySelector(".quick");a&&(a.style.display="none");let l=document.querySelector(".hud");if(l&&(l.style.display="none"),O0(),Ui){Ui=null;let c=z0();c&&c.classList.remove("show")}}function O0(){if(!Ve)return;let n=D0();n.querySelector("#talkName").textContent=Ve.spec.name,n.querySelector("#talkLine").textContent=Ve.lines[Ve.i]||"",n.querySelector("#talkNext").textContent=Ve.i+1>=Ve.lines.length?"\u062E\u0644\u0635\u0646\u0627 \u2039":"\u0643\u0645\u0651\u0644 \u2039"}function kh(){if(Ve){if(Ve.i+=1,Ve.i>=Ve.lines.length){let n=Ve.onDone;B0(),n&&n();return}O0()}}function B0(){let n=Ve&&Ve.sc;n&&n.camera&&n.camera.fov!==Oh&&(n.camera.fov=Oh,n.camera.updateProjectionMatrix()),Ve=null,Lr&&(Lr.style.display="none"),["joystick","actionBtn"].forEach(i=>{let s=document.getElementById(i);s&&(s.style.display="")});let e=document.querySelector(".quick");e&&(e.style.display="");let t=document.querySelector(".hud");t&&(t.style.display="")}var Oh=60;function F0(n,e,t){if(!Ve||!Ve.obj){B0();return}Ve.sc=n,Ve.snap&&(Oh=n.camera.fov);let i=Ve.obj.userData&&Ve.obj.userData.rig,s=i&&i.bones&&i.bones.J_Bip_C_Head,r,o;if(s)r=s.getWorldPosition(new E),o=r.y-.16;else{let d=new xn().setFromObject(Ve.obj);r=d.isEmpty()?Ve.obj.getWorldPosition(new E).setY(1.5):new E((d.min.x+d.max.x)/2,d.max.y-.16,(d.min.z+d.max.z)/2),o=d.isEmpty()?r.y-.3:d.max.y-.42}let a=new E(ge.pos.x,0,ge.pos.z),l=s?-.62:0;Ve.obj.rotation.y=Math.atan2(a.x-r.x,a.z-r.z)+l;let c=a.clone().sub(r).setY(0).normalize(),u=new E(-c.z,0,c.x),h=r.clone().addScaledVector(c,1.95).addScaledVector(u,1.4);{let d=Ve.obj.userData&&Ve.obj.userData.actor;if(d){let f=Ve.obj.rotation.y,_=Math.atan2(h.x-r.x,h.z-r.z)-f;for(;_>Math.PI;)_-=Math.PI*2;for(;_<-Math.PI;)_+=Math.PI*2;d.headYaw=Math.max(-.35,Math.min(.35,-_)*.5)}}h.y=s?r.y+.2:o+.1,Ve.snap?(n.camera.position.copy(h),Ve.snap=!1):n.camera.position.lerp(h,1-Math.exp(-e*6)),n.camera.fov!==42&&(n.camera.fov=42,n.camera.updateProjectionMatrix()),n.camera.lookAt(r.x,o,r.z),n.rig&&Bh(n.rig,"idle",t,{seed:.2},e)}function k0(n){let e=Li.find(t=>t.id===n);return e?n==="hokage"?[e.line,"\u0644\u0648 \u062C\u0627\u0647\u0632\u060C \u0627\u0641\u062A\u062D \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0647\u0645\u0627\u062A \u0648\u0627\u062E\u062A\u0627\u0631 \u0645\u0647\u0645\u0629 \u0645\u0646 \u0631\u062A\u0628\u062A\u0643."]:n==="iruka"?[e.line,"\u0627\u062F\u062E\u0644 \u0627\u0644\u0641\u0635\u0644 \u0645\u0646 \u0627\u0644\u0628\u0627\u0628\u060C \u0648\u0627\u0628\u062F\u0623 \u0628\u0623\u0648\u0644 \u062C\u0648\u062A\u0633\u0648 \u0641\u064A \u0627\u0644\u0633\u0628\u0648\u0631\u0629."]:n==="kakashi"?[e.line,"\u0645\u062A\u0623\u062E\u0631 \u0643\u0627\u0644\u0639\u0627\u062F\u0629. \u064A\u0627\u0644\u0627\u060C \u0639\u0646\u062F\u0646\u0627 \u0634\u063A\u0644."]:[e.line]:[]}var Ui=null,z0=()=>He("actionBtn"),ub=()=>He("actionLabel");function Bh(n,e,t,i={},s=1/60){n&&(n.tick&&n.tick(s),n.parts?e==="run"?Ph(n.parts,t*12):e==="walk"?Cr(n.parts,t*(6.2+(i.speed||1)*1.4),Math.max(.45,Math.min(1,(i.speed||1)/2.4))):e==="punch"?El(n.parts,i.k||0):ai(n.parts,t,i.seed||0):n.play&&n.play(e,t,i))}function hb(){if(!fe||ee.screen!=="village"&&ee.screen!=="academy")return;let n=null,e=1/0;fe.world.interactables.forEach(i=>{let s=i.pos||i.obj.position,r=Math.hypot(s.x-ge.pos.x,s.z-ge.pos.z);r<i.radius&&r<e&&(n=i,e=r)}),Ui=n;let t=z0();t&&(n?(t.classList.add("show"),ub().textContent=n.label):t.classList.remove("show"))}function db(){if(Ve){kh();return}if(Ui){if(Ui.kind==="npc"){let n=Ui.id,e=k0(n);e.length?H0(n,e,()=>Cl(n)):Cl(n);return}V0(Ui.id)}}function Cl(n){if(n==="hokage"){G0();return}let e=Li.find(s=>s.id===n);if(!e)return;He("npcName").textContent=e.name,He("npcRole").textContent=e.role,He("npcLine").textContent=`"${e.line}"`;let t=ee.training[n]||0;He("npcTrainCount").textContent=`${Ft(t)} \u062C\u0644\u0633\u0627\u062A \u062A\u062F\u0631\u064A\u0628`;let i=He("npcJutsu");i.innerHTML="",e.teaches.length?e.teaches.forEach(s=>{let r=zn[s],o=!!ee.learned[s],a=t>=r.req,l=document.createElement("div");l.className="jrow",l.innerHTML=`
        <div class="jic">${o?"\u2713":a?"!":"\u{1F512}"}</div>
        <div class="jmain">
          <div class="jname">${r.name}</div>
          <div class="jmeta">${o?"\u0627\u062A\u0639\u0644\u0645\u062A\u0647\u0627 \u0645\u0646\u0647":a?"\u062C\u0627\u0647\u0632 \u064A\u062A\u0639\u0644\u0651\u0645\u0647\u0627":`\u0645\u062D\u062A\u0627\u062C ${Ft(r.req-t)} \u062C\u0644\u0633\u0629 \u062A\u062F\u0631\u064A\u0628 \u0643\u0645\u0627\u0646`}</div>
        </div>
        <div class="jcost">${Ft(r.cost)}</div>`,i.appendChild(l)}):i.innerHTML='<div class="empty">\u0645\u0634 \u0645\u062F\u0631\u0651\u0628 \u2014 \u0628\u0633 \u0639\u0646\u062F\u0647 \u0643\u0644\u0627\u0645 \u0648\u062D\u0643\u0627\u064A\u0627\u062A \u0639\u0646 \u0627\u0644\u0642\u0631\u064A\u0629.</div>',He("trainBtn").textContent=e.teaches.length?"\u0627\u062A\u062F\u0631\u0651\u0628 \u0645\u0639\u0647":"\u0627\u062A\u0643\u0644\u0645 \u0645\u0639\u0647",He("trainBtn").dataset.npc=n,Do("npcSheet")}function fb(){let n=He("trainBtn").dataset.npc,e=Li.find(i=>i.id===n);if(!e)return;ee.training[n]=(ee.training[n]||0)+1;let t=null;e.teaches.forEach(i=>{let s=zn[i];!ee.learned[i]&&ee.training[n]>=s.req&&(ee.learned[i]="teacher",t=s)}),ee.xp=Math.min(ee.xpMax,ee.xp+25),ee.ryo+=20,ci(),Ni(),Cl(n),cn(t?`\u0627\u062A\u0639\u0644\u0645\u062A ${t.name} \u0645\u0646 ${e.short}`:`\u062A\u062F\u0631\u064A\u0628 +\u0661 \xB7 ${e.short} \u0634\u0627\u064A\u0641 \u062A\u0642\u062F\u0645\u0643`)}function V0(n){if(n==="hokage"){G0();return}if(n==="arena"){Pr("field"),cn("\u0633\u0627\u062D\u0629 \u0627\u0644\u0645\u0639\u0631\u0643\u0629 \xB7 \u0627\u062A\u062D\u0631\u0643 \u0648\u0627\u0642\u062A\u0631\u0628 \u0648\u0627\u0636\u0631\u0628");return}if(n.indexOf("scroll_")===0){let e=fe&&fe.world,t=e&&e.interactables.find(s=>s.id===n);if(!t||!t.jutsu)return;let i=zn[t.jutsu];if(!i)return;if(ee.learned[t.jutsu]){cn("\u0627\u0644\u0633\u0643\u0631\u0648\u0644 \u062F\u0647 \u062E\u062F\u062A\u0647 \u0642\u0628\u0644 \u0643\u062F\u0647");return}ee.learned[t.jutsu]="scroll",ee.xp=Math.min(ee.xpMax,ee.xp+40),ci(),Ni(),t.obj&&t.obj.parent&&t.obj.parent.remove(t.obj),e.interactables=e.interactables.filter(s=>s.id!==n),cn(`\u0644\u0642\u064A\u062A \u0633\u0643\u0631\u0648\u0644 ${i.name}! \u0628\u0642\u062A \u0645\u0639\u0627\u0643`);return}if(n==="academy"){Pr("academy"),cn("\u062F\u062E\u0644\u062A \u0641\u0635\u0644 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629");return}if(n==="academy_exit"){Pr("village"),ge.pos.set(-9.2,0,-6.4),cn("\u0631\u062C\u0639\u062A \u0627\u0644\u0634\u0627\u0631\u0639");return}if(n==="academy_board"){Do("academySheet");return}if(n==="training"){ee.training.self=(ee.training.self||0)+1,ee.xp=Math.min(ee.xpMax,ee.xp+30),ci(),Ni(),cn("\u062A\u0645\u0631\u064A\u0646 \u0641\u064A \u0627\u0644\u0633\u0627\u062D\u0629 \xB7 +\u0663\u0660 \u062E\u0628\u0631\u0629");return}n==="shop"&&Do("shopSheet")}function G0(){W0(),Do("hokageSheet")}function W0(){let n=He("missionList");if(!n)return;let e=ee.activeMission;n.innerHTML=Y0.map((t,i)=>{let s=t.rank==="C"&&ee.level<5,r=e&&e.i===i,o=(ee.missions||[]).includes(i);return`<div class="mrow ${s?"locked":""} ${r?"running":""}" data-mi="${s?"":i}">
      <div class="mrank">${t.rank}</div>
      <div class="jmain"><div class="jname">${t.title}</div>
        <div class="jmeta">${t.place}${t.kind==="delivery"?" \xB7 \u062A\u0648\u0635\u064A\u0644 \u0645\u0631\u062D\u0644\u062A\u064A\u0646":""} \xB7 ${Ft(t.ryo)} \u0631\u064A\u0648 \xB7 ${Ft(t.xp)} \u062E\u0628\u0631\u0629</div></div>
      <div class="jcost">${s?`\u0645\u062D\u062A\u0627\u062C \u0645\u0633\u062A\u0648\u0649 ${Ft(5)}`:r?"\u0634\u063A\u0627\u0644\u0629":o?"\u062E\u0644\u0635\u062A\u0647\u0627":"\u0627\u0642\u0628\u0644"}</div>
    </div>`}).join(""),n.querySelectorAll(".mrow[data-mi]").forEach(t=>{let i=parseInt(t.dataset.mi,10);isNaN(i)||t.addEventListener("click",()=>q0(i))})}function No(n){let e=He("objective");if(!e)return;let t=He("objectiveText");t&&(t.textContent=n||""),e.classList.toggle("on",!!n)}var Us=null;function X0(){Us&&fe&&fe.scene&&fe.scene.remove(Us),Us=null}function zh(n){if(X0(),!fe||!fe.scene||!n)return;let e=new Me;e.position.set(n[0],0,n[1]);let t=new H(new Cn(1.15,.075,10,44),new We({color:16747039}));t.rotation.x=-Math.PI/2,t.position.y=.07,e.add(t);let i=new H(new et(.5,.5,7,20,1,!0),new We({color:16761963,transparent:!0,opacity:.2,side:Lt,depthWrite:!1}));i.position.y=3.5,e.add(i);let s=new H(new gt(.17,12,10),new We({color:16770736}));s.position.y=1.35,e.add(s),e.userData.ring=t,e.userData.core=s,fe.scene.add(e),Us=e}function q0(n){let e=Y0[n];if(!e)return;if(e.rank==="C"&&ee.level<5){cn(`\u0627\u0644\u0645\u0647\u0645\u0629 \u062F\u064A \u0645\u062D\u062A\u0627\u062C\u0629 \u0645\u0633\u062A\u0648\u0649 ${Ft(5)}`);return}if(ee.activeMission){cn("\u062E\u0644\u0635 \u0627\u0644\u0645\u0647\u0645\u0629 \u0627\u0644\u0644\u064A \u0641\u064A \u0625\u064A\u062F\u0643 \u0627\u0644\u0623\u0648\u0644");return}let t=e.kind==="delivery";ee.activeMission={i:n,title:e.title,place:e.place,ryo:e.ryo,xp:e.xp,kind:e.kind||"reach",stage:t?1:0,target:t?e.pickup:e.target,finalTarget:e.target,pickupPlace:e.pickupPlace||""},ci(),zh(ee.activeMission.target),No(t?`\u0645\u0647\u0645\u0629 ${e.rank} \xB7 ${e.title} \u2014 \u0627\u0633\u062A\u0644\u0645 \u0645\u0646 ${e.pickupPlace}`:`\u0645\u0647\u0645\u0629 ${e.rank} \xB7 ${e.title} \u2014 ${e.place}`),Pl(),cn("\u0642\u0628\u0644\u062A \u0627\u0644\u0645\u0647\u0645\u0629. \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0628\u0631\u062A\u0642\u0627\u0644\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0636"),W0()}function pb(){let n=ee.activeMission;if(!(!n||!ge||!n.target)&&!(Math.hypot(n.target[0]-ge.pos.x,n.target[1]-ge.pos.z)>=2.6)){if(n.kind==="delivery"&&n.stage===1){n.stage=2,n.target=n.finalTarget,ci(),zh(n.target),No(`\u0645\u0647\u0645\u0629 \xB7 ${n.title} \u2014 \u0648\u062F\u0651\u064A\u0647\u0627 ${n.place}`),cn("\u062E\u062F\u062A \u0627\u0644\u0634\u062D\u0646\u0629. \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629 \u0641\u064A "+n.place);return}mb()}}function mb(){let n=ee.activeMission;n&&(ee.ryo+=n.ryo,ee.xp=Math.min(ee.xpMax,ee.xp+n.xp),ee.missions=(ee.missions||[]).concat(n.i),ee.activeMission=null,X0(),No(""),ci(),Ni(),cn(`\u062E\u0644\u0635\u062A: ${n.title} \xB7 +${Ft(n.ryo)} \u0631\u064A\u0648 \xB7 +${Ft(n.xp)} \u062E\u0628\u0631\u0629`))}var Y0=[{rank:"D",title:"\u0634\u062D\u0646\u0629 \u062F\u0648\u0627 \u0644\u0644\u0645\u0633\u062A\u0634\u0641\u0649",place:"\u0627\u0644\u0645\u0633\u062A\u0634\u0641\u0649",kind:"delivery",pickup:[1.6,6.6],target:[-8.4,7],ryo:380,xp:130,pickupPlace:"\u062F\u0643\u0627\u0646 \u0627\u0644\u0639\u0637\u0627\u0631"},{rank:"D",title:"\u062A\u0648\u0635\u064A\u0644 \u0631\u0633\u0627\u0644\u0629 \u0644\u0645\u0632\u0631\u0639\u0629 \u0633\u0627\u0633\u0643\u064A",place:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0642\u0631\u064A\u0629",ryo:350,xp:120,target:[1.6,6.6]},{rank:"D",title:"\u062F\u0648\u0631\u064A\u0627\u062A \u0639\u0644\u0649 \u0633\u0648\u0631 \u0627\u0644\u0642\u0631\u064A\u0629",place:"\u0627\u0644\u0633\u0648\u0631 \u0627\u0644\u0634\u0631\u0642\u064A",ryo:300,xp:100,target:[8.6,-8]},{rank:"D",title:"\u0644\u0645\u0651 \u0627\u0644\u0642\u0637\u0637 \u0627\u0644\u0636\u0627\u064A\u0639\u0629",place:"\u0627\u0644\u062D\u0648\u0627\u0631\u064A",ryo:250,xp:90,target:[-8.4,7]},{rank:"D",title:"\u0623\u0643\u0644 \u0644\u0644\u0642\u0637\u0637 \u0627\u0644\u0636\u0627\u064A\u0639\u0629",place:"\u0627\u0644\u062D\u064A",kind:"delivery",pickup:[8.6,-8],target:[1.6,6.6],ryo:320,xp:110,pickupPlace:"\u0628\u0633\u0637\u0629 \u0627\u0644\u0633\u0648\u0642"},{rank:"C",title:"\u062D\u0631\u0627\u0633\u0629 \u0642\u0627\u0641\u0644\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",place:"\u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0635\u062D\u0631\u0627\u0648\u064A",ryo:900,xp:300},{rank:"C",title:"\u062A\u0623\u0645\u064A\u0646 \u062C\u0633\u0631 \u0627\u0644\u0642\u0631\u064A\u0629",place:"\u0627\u0644\u0646\u0647\u0631",ryo:1100,xp:360}];function Do(n){document.querySelectorAll(".sheet-panel").forEach(e=>e.classList.remove("show")),He("scrim").classList.add("show"),He(n).classList.add("show")}function Pl(){document.querySelectorAll(".sheet-panel").forEach(n=>n.classList.remove("show")),He("scrim").classList.remove("show")}var A0=null;function cn(n){let e=He("toast");e&&(e.textContent=n,e.classList.add("show"),clearTimeout(A0),A0=setTimeout(()=>e.classList.remove("show"),2200))}function j0(){let n=Object.keys(zn),e=r=>"#"+r.toString(16).padStart(6,"0"),t=(r,o)=>{let a=zn[r],l=Ar[a.element]||Ar.neutral,c=Math.ceil(ee.cd[r]||0),u=Li.find(d=>d.id===a.teacher),h=a.source==="teacher"?`\u0645\u0646 ${u?u.short:"\u0645\u0639\u0644\u0651\u0645"} \xB7 ${Ft(Math.min(ee.training[a.teacher]||0,a.req))}/${Ft(a.req)} \u062A\u062F\u0631\u064A\u0628`:a.source==="scroll"?`\u0633\u0643\u0631\u0648\u0644 \u0641\u064A ${a.place}`:a.source==="locked"?"\u0645\u0633\u062A\u0646\u064A\u0629 \u0634\u0643\u0644\u0647\u0627 \xB7 \u0644\u0633\u0647 \u0645\u0634 \u0628\u062A\u062A\u0639\u0644\u0645":"\u0645\u0646 \u0627\u0644\u0623\u0648\u0644";return`<div class="jrow ${o&&!c?"ok":""}" ${o?`data-cast="${r}"`:""}>
      <div class="jic" style="color:${e(l.color)};font-size:15px">\u25CF</div>
      <div class="jmain"><div class="jname">${a.name}</div>
        <div class="jmeta">${l.name} \xB7 ${h}${c?` \xB7 \u0628\u062A\u0631\u062C\u0639 \u0628\u0639\u062F ${Ft(c)} \u062B\u0627\u0646\u064A\u0629`:""}</div></div>
      <div class="jcost">${Ft(a.cost)}</div></div>`},i=n.filter(r=>ee.learned[r]),s=n.filter(r=>!ee.learned[r]);He("jTeacher").innerHTML=i.map(r=>t(r,!0)).join("")||'<div class="empty">\u0644\u0633\u0647 \u0645\u0641\u064A\u0634</div>',He("jScroll").innerHTML=s.map(r=>t(r,!1)).join("")||'<div class="empty">\u0643\u0644\u0647 \u0628\u0642\u0649 \u0645\u0639\u0627\u0643</div>',He("jTeacher").querySelectorAll("[data-cast]").forEach(r=>{r.addEventListener("click",()=>$0(r.dataset.cast))}),Do("jutsuSheet")}var Is=[];function Z0(){let n=ge&&ge.dir&&ge.dir.lengthSq()>.01?ge.dir.clone().normalize():null;if(!n){let e=fe&&fe.heading||0;n=new E(Math.sin(e),0,Math.cos(e))}return n}function Hh(n,e,t){let i=new H(new gt(t,16,12),new We({color:e,transparent:!0,opacity:.34,depthWrite:!1}));return n.add(i),i}function Sl(n,e){if(!fe||!fe.scene||!ge)return;let t=Z0(),i=(Ar[e.element]||Ar.neutral).color,s=e.fx||"orb";if(s==="clones"){gb(e);return}let r=new E(-t.z,0,t.x),o=new Me;if(o.position.set(ge.pos.x+t.x*.55+r.x*.4,1.06,ge.pos.z+t.z*.55+r.z*.4),s==="rasengan"){let h=e.big?1.75:1,d=new H(new gt(.3*h,20,16),new We({color:15399167,transparent:!0,opacity:.97,depthWrite:!1}));o.add(d);let f=Hh(o,7324927,.5*h),g=new H(new Cn(.4*h,.035,8,34),new We({color:11066623,transparent:!0,opacity:.9,depthWrite:!1})),_=new H(new Cn(.48*h,.024,8,34),new We({color:6273279,transparent:!0,opacity:.75,depthWrite:!1}));o.add(g,_);let m=new nn(9426175,22,14,2);o.add(m),fe.scene.add(o),Is.push({kind:s,g:o,core:d,halo:f,light:m,swirlA:g,swirlB:_,d:t,t:0,life:1.7,hold:.8,speed:11});return}if(s==="bolt"){let h=new H(new gt(.34,16,12),new We({color:15924223,transparent:!0,opacity:.97,depthWrite:!1}));o.add(h);let d=new We({color:10475775,transparent:!0,opacity:.95,depthWrite:!1}),f=[];for(let m=0;m<9;m++){let p=m/9*Math.PI*2+.4,v=new H(new Se(.075,.075,.95+m%3*.4),d);v.position.set(Math.cos(p)*.5,Math.sin(p)*.36,0),v.rotation.set(Math.sin(p)*.9,p,Math.cos(p)*.7),o.add(v),f.push(v)}let g=new nn(13626111,20,16,2);o.add(g);let _=new H(new Cn(.36,.05,8,30),new We({color:13626111,transparent:!0,opacity:.85,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=-1.1,o.add(_),fe.scene.add(o),Is.push({kind:s,g:o,core:h,ring:_,light:g,arms:f,d:t,t:0,life:1.45,hold:.55,speed:11});return}if(s==="flame"){let h=new H(new gt(.26,16,12),new We({color:16757084,transparent:!0,opacity:.95,depthWrite:!1}));o.add(h);let d=Hh(o,i,.4),f=new nn(16747068,16,12,2);o.add(f),fe.scene.add(o),Is.push({kind:s,g:o,core:h,halo:d,light:f,d:t,t:0,life:1,speed:8});return}let a=new H(new gt(.24,16,12),new We({color:10351615,transparent:!0,opacity:.95,depthWrite:!1}));o.add(a);let l=Hh(o,s==="wave"?i:3526762,.42),c=new H(new Cn(.36,.055,8,30),new We({color:s==="wave"?i:10483400,transparent:!0,opacity:.9,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=-1.1,o.add(c);let u=new nn(10351615,12,11,2);o.add(u),fe.scene.add(o),Is.push({kind:s==="wave"?"wave":"orb",g:o,core:a,halo:l,ring:c,light:u,d:t,t:0,life:.9,speed:7.2})}function gb(n){if(!fe||!fe.scene||!ge)return;let e=Z0(),t=new E(-e.z,0,e.x),i=Math.max(1,Math.min(6,n.clones||2)),s=[];for(let r=0;r<i;r++){let o=r%2===0?-1:1;s.push({side:o,ring:Math.floor(r/2)})}for(let{side:r,ring:o}of s){let a=Mn({...ee,headband:!0}),l=a.root;l.position.set(ge.pos.x+t.x*(1.05+o*.9)*r-e.x*(.5+o*.6),0,ge.pos.z+t.z*(1.05+o*.9)*r-e.z*(.5+o*.6)),l.rotation.y=Math.atan2(e.x,e.z),fe.scene.add(l);let c=new H(new gt(.55,14,10),new We({color:14340850,transparent:!0,opacity:.5,depthWrite:!1}));c.position.set(l.position.x,.9,l.position.z),fe.scene.add(c),bl.push({g:l,parts:a.parts,puff:c,t:0,life:2.6,seed:r*1.7})}}var bl=[];function Vh(n){for(let e=Is.length-1;e>=0;e--){let t=Is[e];t.t+=n;let i=t.t/t.life;t.kind==="rasengan"?(t.t>t.hold&&t.g.position.addScaledVector(t.d,n*t.speed),t.swirlA.rotation.z+=n*15,t.swirlB.rotation.y+=n*12,t.swirlA.rotation.x=Math.sin(t.t*9)*.5,t.core.scale.setScalar(1+Math.sin(t.t*22)*.07+(t.t>t.hold?(t.t-t.hold)*1.1:0)),t.halo.scale.setScalar(1+Math.sin(t.t*13)*.08),t.swirlA.material.opacity=.85*(1-i),t.swirlB.material.opacity=.7*(1-i),t.core.material.opacity=.96*(1-i*.9),t.light.intensity=16*(1-i)):t.kind==="bolt"?(t.t>(t.hold||0)&&t.g.position.addScaledVector(t.d,n*t.speed),t.arms.forEach((s,r)=>{s.rotation.z+=n*(6+r*1.7),s.scale.setScalar(1+Math.sin(t.t*34+r)*.28)}),t.core.scale.setScalar(1+i*2.2),t.ring.scale.setScalar(1+i*5.5),t.ring.material.opacity=.85*(1-i),t.core.material.opacity=.95*(1-i*.85),t.light.intensity=20*(1-i)):(t.g.position.addScaledVector(t.d,n*t.speed),t.core.scale.setScalar(1+i*2.6),t.halo&&(t.halo.scale.setScalar(1+i*3.4),t.halo.material.opacity=.34*(1-i)),t.ring&&(t.ring.scale.setScalar(1+i*5.5),t.ring.material.opacity=.9*(1-i)),t.core.material.opacity=.95*(1-i*.85),t.light.intensity=12*(1-i)),i>=1&&(fe&&fe.scene&&fe.scene.remove(t.g),Is.splice(e,1))}for(let e=bl.length-1;e>=0;e--){let t=bl[e];t.t+=n;let i=t.t/t.life;if(t.parts&&ai(t.parts,t.t*1.4,t.seed),t.puff&&(t.puff.material.opacity=Math.max(0,.5*(1-t.t*3.2)),t.puff.scale.setScalar(1+t.t*1.6),t.t>.4&&(fe.scene.remove(t.puff),t.puff=null)),i>.82){let s=Math.max(.001,1-(i-.82)/.18);t.g.scale.setScalar(s),t.g.position.y=-(1-s)*.4}i>=1&&(fe&&fe.scene&&fe.scene.remove(t.g),bl.splice(e,1))}}var Rl=0;function $0(n){let e=zn[n];if(!e)return;if(!ee.learned[n]){cn("\u0627\u0644\u062C\u062A\u0633\u0648 \u062F\u064A \u0645\u0634 \u0645\u062A\u0639\u0644\u0645\u0629");return}let t=ee.cd[n]||0;if(t>0){cn(`${e.name} \u0644\u0633\u0647 \u0628\u062A\u062A\u0631\u062C\u0639 \xB7 ${Ft(Math.ceil(t))} \u062B\u0627\u0646\u064A\u0629`);return}if(ee.chakra<e.cost){cn("\u0627\u0644\u0634\u0627\u0643ra \u0645\u0634 \u0643\u0641\u0627\u064A\u0629\u060C \u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629".replace("\u0627\u0644\u0634\u0627\u0643ra","\u0627\u0644\u0634\u0627\u0643\u0631\u0627"));return}ee.chakra-=e.cost,ee.cd[n]=e.cooldown||0,Rl=.62,ci(),Ni(),Pl(),Sl(n,e),cn(`${e.name}!`)}var li=new Set;window.addEventListener("keydown",n=>li.add(n.key.toLowerCase()));window.addEventListener("keyup",n=>li.delete(n.key.toLowerCase()));var un={active:!1,x:0,y:0,id:null},J0=()=>He("joystick"),K0=()=>He("knob");function C0(n){var t;let e=n.touches?n.touches[0]:n;un.active=!0,un.id=(t=e.identifier)!=null?t:null,Fh(n)}function Fh(n){if(!un.active)return;let e=n.touches?un.id!=null&&[...n.touches].find(c=>c.identifier===un.id)||n.touches[0]:n,t=J0().getBoundingClientRect(),i=t.left+t.width/2,s=t.top+t.height/2,r=(e.clientX-i)/(t.width/2),o=(e.clientY-s)/(t.height/2),a=Math.hypot(r,o);a>1&&(r/=a,o/=a),un.x=r,un.y=o;let l=K0();l.style.transform=`translate(${r*26}px, ${o*26}px)`}function P0(){un.active=!1,un.x=0,un.y=0;let n=K0();n&&(n.style.transform="translate(0,0)")}function _b(){let n=J0();n&&(n.addEventListener("touchstart",e=>{e.preventDefault(),C0(e)},{passive:!1}),n.addEventListener("touchmove",e=>{e.preventDefault(),Fh(e)},{passive:!1}),n.addEventListener("touchend",e=>{e.preventDefault(),P0()},{passive:!1}),n.addEventListener("mousedown",e=>{e.preventDefault(),C0(e)}),window.addEventListener("mousemove",e=>{un.active&&Fh(e)}),window.addEventListener("mouseup",()=>{un.active&&P0()}))}function xb(n){if(!ge||!fe)return;if(Ve){ge.speed=0;return}let e=un.x,t=un.y;(li.has("w")||li.has("arrowup"))&&(t=-1),(li.has("s")||li.has("arrowdown"))&&(t=1),(li.has("a")||li.has("arrowleft"))&&(e=-1),(li.has("d")||li.has("arrowright"))&&(e=1);let i=Math.min(1,Math.hypot(e,t)),s=i>=.12;if(s){let a=fe.camera,l=new E(ge.pos.x-a.position.x,0,ge.pos.z-a.position.z).normalize(),c=new E(l.z,0,-l.x),u=new E().addScaledVector(l,-t/i).addScaledVector(c,-e/i).normalize();ge.dir.lerp(u,1-Math.exp(-n*14)).normalize()}let r=s?3.4*i:0,o=r>ge.speed?10:6.5;if(ge.speed+=(r-ge.speed)*(1-Math.exp(-n*o)),ge.speed<.02&&(ge.speed=0),ge.speed>.001){let a=ge.speed*n,l=ge.pos.x+ge.dir.x*a,c=ge.pos.z+ge.dir.z*a;L0(l,ge.pos.z)?ge.speed*=.55:ge.pos.x=l,L0(ge.pos.x,c)?ge.speed*=.55:ge.pos.z=c,ge.pos.x=Math.max(-30,Math.min(30,ge.pos.x)),ge.pos.z=Math.max(-24,Math.min(26,ge.pos.z))}hb()}function L0(n,e){return fe.world.colliders.some(t=>n>t.minX-.4&&n<t.maxX+.4&&e>t.minZ-.4&&e<t.maxZ+.4)}function vb(){var r,o,a,l;document.querySelectorAll("[data-clan]").forEach(c=>{c.addEventListener("click",()=>{document.querySelectorAll("[data-clan]").forEach(u=>u.classList.remove("on")),c.classList.add("on"),ee.clan=c.dataset.clan,He("clanEdge").textContent=c.dataset.edge||"",Io(),Ni()})}),document.querySelectorAll("[data-hair]").forEach(c=>{c.addEventListener("click",()=>{document.querySelectorAll("[data-hair]").forEach(u=>u.classList.remove("on")),c.classList.add("on"),ee.hair=c.dataset.hair,fe&&fe.applyLook&&fe.applyLook(),Io()})}),document.querySelectorAll("[data-style]").forEach(c=>{c.addEventListener("click",()=>{document.querySelectorAll("[data-style]").forEach(u=>u.classList.remove("on")),c.classList.add("on"),ee.hairStyle=c.dataset.style,Io()})}),document.querySelectorAll("[data-skin]").forEach(c=>{c.addEventListener("click",()=>{document.querySelectorAll("[data-skin]").forEach(u=>u.classList.remove("on")),c.classList.add("on"),ee.skin=c.dataset.skin,Io()})}),document.querySelectorAll("[data-outfit]").forEach(c=>{c.addEventListener("click",()=>{document.querySelectorAll("[data-outfit]").forEach(u=>u.classList.remove("on")),c.classList.add("on"),ee.outfit=c.dataset.outfit,fe&&fe.applyLook&&fe.applyLook(),Io()})});let n=(c,u,h)=>{let d=He(c);d&&(d.addEventListener("pointerdown",f=>{f.preventDefault(),window.__press&&(window.__press[u]=!0)}),h&&d.addEventListener("pointerup",()=>{window.__press&&(window.__press[u]=!1)}))};n("fAtk","attack"),n("fLau","launcher"),n("fSub","substitute"),n("fUlt","ultimate"),n("fGuard","guard",!0);let e=He("arenaBtn");if(e){let c=()=>{e.style.display=document.body.dataset.screen==="village"?"flex":"none"};e.addEventListener("click",()=>Pr("field")),new MutationObserver(c).observe(document.body,{attributes:!0,attributeFilter:["data-screen"]}),c()}let t=He("nameInput");t&&(t.value=ee.name,t.addEventListener("input",()=>{ee.name=t.value.trim()||"\u0647\u064A\u0631\u0648",Ni()})),document.querySelectorAll("[data-go]").forEach(c=>{c.addEventListener("click",()=>Pr(c.dataset.go))}),(r=He("actionBtn"))==null||r.addEventListener("click",db),(o=He("scrim"))==null||o.addEventListener("click",Pl),document.querySelectorAll("[data-close]").forEach(c=>c.addEventListener("click",Pl)),(a=He("trainBtn"))==null||a.addEventListener("click",fb),(l=He("jutsuTab"))==null||l.addEventListener("click",j0),document.querySelectorAll("[data-tabj]").forEach(c=>{c.addEventListener("click",()=>{document.querySelectorAll("[data-tabj]").forEach(h=>h.classList.remove("on")),c.classList.add("on");let u=c.dataset.tabj;He("jTeacherWrap").style.display=u==="teacher"?"block":"none",He("jScrollWrap").style.display=u==="scroll"?"block":"none"})});let i=!1,s=0;Ir.addEventListener("pointerdown",c=>{ee.screen==="creator"&&(i=!0,s=c.clientX)}),window.addEventListener("pointerup",()=>{i=!1}),window.addEventListener("pointermove",c=>{i&&(N0+=(c.clientX-s)*.012,s=c.clientX)})}function yb(){let n=window.innerWidth||Ir.clientWidth||1,t=(window.innerHeight||Ir.clientHeight||1)>=n;return document.body.dataset.orient=t?"portrait":"landscape",t}function Ho(){let n=Ir.clientWidth||390,e=Ir.clientHeight||844;Zn.setSize(n,e,!1),Rh(n,e);let t=yb();fe&&(fe.camera.aspect=n/e,fe.camera.isPerspectiveCamera&&(fe.camera.fov=t?74:fe.camera.userData.landscapeFov||fe.camera.fov,fe.camera.userData.landscapeFov||(fe.camera.userData.landscapeFov=t?60:fe.camera.fov)),ee.screen==="creator"?fe.camera.setViewOffset(n,e,0,Math.round(e*.075),n,e):fe.camera.clearViewOffset(),fe.camera.updateProjectionMatrix())}window.addEventListener("resize",Ho);window.addEventListener("orientationchange",()=>setTimeout(Ho,120));if(window.matchMedia){let n=window.matchMedia("(orientation: portrait)"),e=()=>Ho();n.addEventListener?n.addEventListener("change",e):n.addListener&&n.addListener(e)}try{localStorage.getItem("na.rotnudge")==="off"&&(document.body.dataset.rotnudge="off")}catch{}document.addEventListener("click",n=>{if(n.target&&n.target.id==="rotClose"){document.body.dataset.rotnudge="off";try{localStorage.setItem("na.rotnudge","off")}catch{}}});setTimeout(()=>{let n=document.getElementById("rotnudge");n&&(n.classList.add("show"),setTimeout(()=>n.classList.remove("show"),9e3))},1200);function Q0(){window.__frames=(window.__frames||0)+1;let n=Math.min(R0.getDelta(),.05),e=R0.getElapsedTime();if(fe){if(ee.screen==="village"||ee.screen==="field"||ee.screen==="academy"?(xb(n),fe.tick(e,n)):fe.tick(e),ee.screen==="field"&&fe&&fe.fight){let t=fe.fight,i=He("fhpA"),s=He("fhpB");i&&(i.style.width=Math.max(0,t.a.hp/t.a.hpMax*100)+"%"),s&&(s.style.width=Math.max(0,t.b.hp/t.b.hpMax*100)+"%")}Zn.render(fe.scene,fe.camera)}requestAnimationFrame(Q0)}function Mb(){let n=(location.hash||"#village").replace("#",""),[e,...t]=n.split(":");Uo(30,"\u0628\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0634\u062E\u0635\u064A\u0629\u2026"),vb(),_b(),Pr(e==="field"?"field":e==="village"?"village":e==="academy"?"academy":e==="lineup"?"lineup":"creator"),window.__dbg=()=>fe&&fe.dbg?fe.dbg():"no dbg",window.__cam=()=>fe&&fe.camera,window.__talk=i=>{let s=k0(i);return s.length&&H0(i,s,()=>{}),!!Ve},window.__adv=()=>(kh(),Ve?Ve.i:"done"),window.__talkProbe=()=>{try{if(!Ve)return"no-talk";let i=Ve.obj.getWorldPosition(new E),s=Ve.sc?Ve.sc.camera:null;return JSON.stringify({id:Ve.id,objPos:[i.x,i.y,i.z],camPos:s?[s.position.x,s.position.y,s.position.z]:null,playerPos:[ge.pos.x,ge.pos.y,ge.pos.z],objChildren:Ve.obj.children.length,objScale:Ve.obj.scale.x,rig:!!(Ve.obj.userData&&Ve.obj.userData.rig),headBone:!!(Ve.obj.userData&&Ve.obj.userData.rig&&Ve.obj.userData.rig.bones.J_Bip_C_Head),headPos:(()=>{let r=Ve.obj.userData&&Ve.obj.userData.rig,o=r&&r.bones.J_Bip_C_Head;if(!o)return null;let a=o.getWorldPosition(new E);return[a.x,a.y,a.z]})(),fov:s?s.fov:null,headKids:(()=>{let r=Ve.obj.userData&&Ve.obj.userData.rig,o=r&&r.bones.J_Bip_C_Head;return o?o.children.length:-1})()})}catch(i){return"PROBE-ERR "+i.message}},window.__headBox=i=>{let s=fe&&fe.world,r=s&&s.interactables.find(c=>c.id===(i||"hokage")),o=r&&r.obj.userData&&r.obj.userData.rig,a=o&&o.bones.J_Bip_C_Head;if(!a)return"no-head";let l=[];return a.traverse(c=>{if(!c.isMesh)return;let u=Array.isArray(c.material)?c.material[0]:c.material;(!c.geometry||!c.geometry.boundingBox)&&c.geometry&&c.geometry.computeBoundingBox();let h=c.geometry&&c.geometry.boundingBox;h&&l.push([(u&&u.name||"").slice(0,26),[h.min.x,h.min.y,h.min.z].map(d=>+d.toFixed(3)),[h.max.x,h.max.y,h.max.z].map(d=>+d.toFixed(3)),[c.position.x,c.position.y,c.position.z].map(d=>+d.toFixed(3))])}),JSON.stringify(l)},window.__mats=i=>{let s=fe&&fe.world,r=s&&s.interactables.find(l=>l.id===(i||"hokage")),o=r&&r.obj.userData&&r.obj.userData.rig;if(!o)return"no-rig";let a=[];return Object.keys(o.mats).forEach(l=>{let c=o.mats[l];a.push([l,c.color?c.color.getHexString():null,!!c.map,c.alphaTest||0,!!c.transparent])}),JSON.stringify(a)},window.__talkInfo=()=>{let i=Lr;if(!i)return"no-bar";let s=i.querySelector("#talkLine"),r=getComputedStyle(s);return JSON.stringify({dir:r.direction,bidi:r.unicodeBidi,text:s.textContent})},window.__acceptMission=q0,window.__state=()=>ee,window.__playerPos=()=>ge?[ge.pos.x,ge.pos.z]:null,window.__tp=(i,s)=>{ge&&ge.pos.set(i,0,s)},window.__learn=i=>{ee.learned[i]="teacher",ci()},window.__cast=i=>$0(i),window.__ints=()=>fe&&fe.world&&fe.world.interactables?fe.world.interactables.map(i=>[i.id,i.label]):[],window.__near=()=>Ui?Ui.id:null,window.__colliders=()=>fe&&fe.world?fe.world.colliders:[],/nohud/.test(n)&&(document.body.dataset.hud="off"),Uo(72,"\u0628\u0646\u0628\u0646\u064A \u0627\u0644\u0642\u0631\u064A\u0629\u2026"),Ho(),Q0(),setTimeout(QS,90),t.forEach(i=>{let[s,r]=i.split("=");if(s==="npc"&&setTimeout(()=>Cl(r),300),s==="panel"&&setTimeout(()=>r==="jutsu"?j0():V0(r),300),s==="pos"){let[o,a,l]=r.split(",").map(Number);ge.pos.set(o,0,a),isNaN(l)||(fe.heading=l)}})}Mb();})();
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
