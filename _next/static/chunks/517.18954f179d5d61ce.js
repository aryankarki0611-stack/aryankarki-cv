"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[517],{88:(e,t,n)=>{n.d(t,{DY:()=>a,IU:()=>l,uv:()=>s});let r=[];function i(e,t,n=(e,t)=>e===t){if(e===t)return!0;if(!e||!t)return!1;let r=e.length;if(t.length!==r)return!1;for(let i=0;i<r;i++)if(!n(e[i],t[i]))return!1;return!0}function o(e,t=null,n=!1,a={}){for(let o of(null===t&&(t=[e]),r))if(i(t,o.keys,o.equal)){if(n)return;if(Object.prototype.hasOwnProperty.call(o,"error"))throw o.error;if(Object.prototype.hasOwnProperty.call(o,"response"))return a.lifespan&&a.lifespan>0&&(o.timeout&&clearTimeout(o.timeout),o.timeout=setTimeout(o.remove,a.lifespan)),o.response;if(!n)throw o.promise}let s={keys:t,equal:a.equal,remove:()=>{let e=r.indexOf(s);-1!==e&&r.splice(e,1)},promise:("object"==typeof e&&"function"==typeof e.then?e:e(...t)).then(e=>{s.response=e,a.lifespan&&a.lifespan>0&&(s.timeout=setTimeout(s.remove,a.lifespan))}).catch(e=>s.error=e)};if(r.push(s),!n)throw s.promise}let a=(e,t,n)=>o(e,t,!1,n),s=(e,t,n)=>void o(e,t,!0,n),l=e=>{if(void 0===e||0===e.length)r.splice(0,r.length);else{let t=r.find(t=>i(e,t.keys,t.equal));t&&t.remove()}}},1896:(e,t,n)=>{n.d(t,{zo:()=>s});var r=n(9031),i=n(9164),o=n(3926);let a=e=>e===Object(e)&&!Array.isArray(e)&&"function"!=typeof e;function s(e,t){let n=(0,o.D)(e=>e.gl),s=(0,o.H)(i.Tap,a(e)?Object.values(e):e);return(0,r.useLayoutEffect)(()=>{null==t||t(s)},[t]),(0,r.useEffect)(()=>{if("initTexture"in n){let e=[];Array.isArray(s)?e=s:s instanceof i.gPd?e=[s]:a(s)&&(e=Object.values(s)),e.forEach(e=>{e instanceof i.gPd&&n.initTexture(e)})}},[n,s]),(0,r.useMemo)(()=>{if(!a(e))return s;{let t={},n=0;for(let r in e)t[r]=s[n++];return t}},[e,s])}s.preload=e=>o.H.preload(i.Tap,e),s.clear=e=>o.H.clear(i.Tap,e)},1970:(e,t,n)=>{n.d(t,{A:()=>r});function r(){return(r=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(null,arguments)}},2306:(e,t,n)=>{n.d(t,{h:()=>l});var r=n(9031),i=n(5447);let o=e=>{let t,n=new Set,r=(e,r)=>{let i="function"==typeof e?e(t):e;if(!Object.is(i,t)){let e=t;t=(null!=r?r:"object"!=typeof i||null===i)?i:Object.assign({},t,i),n.forEach(n=>n(t,e))}},i=()=>t,o={setState:r,getState:i,getInitialState:()=>a,subscribe:e=>(n.add(e),()=>n.delete(e))},a=t=e(r,i,o);return o},{useSyncExternalStoreWithSelector:a}=i,s=(e,t)=>{let n=e?o(e):o,i=(e,i=t)=>(function(e,t=e=>e,n){let i=a(e.subscribe,e.getState,e.getInitialState,t,n);return r.useDebugValue(i),i})(n,e,i);return Object.assign(i,n),i},l=(e,t)=>e?s(e,t):s},3186:(e,t,n)=>{n.d(t,{o:()=>i});var r=n(9164);class i{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}new r.qUd(-1,1,1,-1,0,1);class o extends r.LoY{constructor(){super(),this.setAttribute("position",new r.qtW([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new r.qtW([0,2,0,0,2,0],2))}}new o},4297:(e,t,n)=>{n.d(t,{Hl:()=>f});var r=n(3926),i=n(9031),o=n(6419);function a(e,t){let n;return(...r)=>{window.clearTimeout(n),n=window.setTimeout(()=>e(...r),t)}}let s=["x","y","top","bottom","left","right","width","height"];var l=n(6614),u=n(3887);function c({ref:e,children:t,fallback:n,resize:l,style:f,gl:d,events:p=r.f,eventSource:h,eventPrefix:m,shadows:v,linear:y,flat:g,legacy:w,orthographic:b,frameloop:x,dpr:S,performance:E,raycaster:M,camera:_,scene:P,onPointerMissed:A,onCreated:L,...z}){i.useMemo(()=>(0,r.e)(o),[]);let O=(0,r.u)(),[C,j]=function({debounce:e,scroll:t,polyfill:n,offsetSize:r}={debounce:0,scroll:!1,offsetSize:!1}){var o,l,u;let c=n||("u"<typeof window?class{}:window.ResizeObserver);if(!c)throw Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");let[f,d]=(0,i.useState)({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),p=(0,i.useRef)({element:null,scrollContainers:null,resizeObserver:null,lastBounds:f,orientationHandler:null}),h=e?"number"==typeof e?e:e.scroll:null,m=e?"number"==typeof e?e:e.resize:null,v=(0,i.useRef)(!1);(0,i.useEffect)(()=>(v.current=!0,()=>void(v.current=!1)));let[y,g,w]=(0,i.useMemo)(()=>{let e=()=>{let e,t;if(!p.current.element)return;let{left:n,top:i,width:o,height:a,bottom:l,right:u,x:c,y:f}=p.current.element.getBoundingClientRect(),h={left:n,top:i,width:o,height:a,bottom:l,right:u,x:c,y:f};p.current.element instanceof HTMLElement&&r&&(h.height=p.current.element.offsetHeight,h.width=p.current.element.offsetWidth),Object.freeze(h),v.current&&(e=p.current.lastBounds,t=h,!s.every(n=>e[n]===t[n]))&&d(p.current.lastBounds=h)};return[e,m?a(e,m):e,h?a(e,h):e]},[d,r,h,m]);function b(){p.current.scrollContainers&&(p.current.scrollContainers.forEach(e=>e.removeEventListener("scroll",w,!0)),p.current.scrollContainers=null),p.current.resizeObserver&&(p.current.resizeObserver.disconnect(),p.current.resizeObserver=null),p.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",p.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",p.current.orientationHandler))}function x(){p.current.element&&(p.current.resizeObserver=new c(w),p.current.resizeObserver.observe(p.current.element),t&&p.current.scrollContainers&&p.current.scrollContainers.forEach(e=>e.addEventListener("scroll",w,{capture:!0,passive:!0})),p.current.orientationHandler=()=>{w()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",p.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",p.current.orientationHandler))}return o=w,l=!!t,(0,i.useEffect)(()=>{if(l)return window.addEventListener("scroll",o,{capture:!0,passive:!0}),()=>void window.removeEventListener("scroll",o,!0)},[o,l]),u=g,(0,i.useEffect)(()=>(window.addEventListener("resize",u),()=>void window.removeEventListener("resize",u)),[u]),(0,i.useEffect)(()=>{b(),x()},[t,w,g]),(0,i.useEffect)(()=>b,[]),[e=>{e&&e!==p.current.element&&(b(),p.current.element=e,p.current.scrollContainers=function e(t){let n=[];if(!t||t===document.body)return n;let{overflow:r,overflowX:i,overflowY:o}=window.getComputedStyle(t);return[r,i,o].some(e=>"auto"===e||"scroll"===e)&&n.push(t),[...n,...e(t.parentElement)]}(e),x())},f,y]}({scroll:!0,debounce:{scroll:50,resize:0},...l}),U=i.useRef(null),R=i.useRef(null);i.useImperativeHandle(e,()=>U.current);let T=(0,r.a)(A),I=i.useCallback(e=>null==T.current?void 0:T.current(e),[T]),[H,D]=i.useState(!1),[B,k]=i.useState(!1);if(H)throw H;if(B)throw B;let W=i.useRef(null),[q,F]=(0,r.b)(),N=i.useRef(null),$=()=>h?(0,r.i)(h)?h.current:h:R.current;i.useInsertionEffect(()=>()=>{let e=W.current;W.current=null,null==e||e.unmount()},[]),(0,r.c)(()=>{let e=U.current;j.width>0&&j.height>0&&e&&(W.current||(W.current=(0,r.d)(e)),W.current.configure({gl:d,scene:P,events:p,shadows:v,linear:y,flat:g,legacy:w,orthographic:b,frameloop:x,dpr:S,performance:E,raycaster:M,camera:_,size:j,onPointerMissed:I,onCreated:e=>{var t;N.current=e,null==e.events.connect||e.events.connect(null!=(t=$())?t:R.current),m&&e.setEvents({compute:(e,t)=>{let n=e[m+"X"],r=e[m+"Y"];t.pointer.set(n/t.size.width*2-1,-(2*(r/t.size.height))+1),t.raycaster.setFromCamera(t.pointer,t.camera)}}),null==L||L(e)}}).catch(k),"fulfilled"===W.current.ready.status?W.current.render((0,u.jsx)(O,{children:(0,u.jsx)(r.E,{set:k,children:(0,u.jsx)(i.Suspense,{fallback:(0,u.jsx)(r.B,{set:D}),children:null!=t?t:null})})})):"pending"===W.current.ready.status&&F(W.current.ready))}),i.useEffect(()=>{var e;let t=null==(e=N.current)?void 0:e.get(),n=$();t&&n&&t.events.connected!==n&&(null==t.events.connect||t.events.connect(n))}),i.useEffect(()=>{let e=U.current;return()=>{var t;e.isConnected||null==(t=W.current)||t.unmount()}},[]);let V=h?"none":"auto";return(0,u.jsxs)("div",{ref:R,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",pointerEvents:V,...f},...z,children:[(0,u.jsx)("div",{ref:C,style:{width:"100%",height:"100%"},children:(0,u.jsx)("canvas",{ref:U,style:{display:"block"},children:n})}),q]})}function f(e){return(0,u.jsx)(l.Af,{children:(0,u.jsx)(c,{...e})})}n(6603)},4809:(e,t,n)=>{let r,i;n.d(t,{E:()=>w});var o=n(1970),a=n(9031),s=n(2753),l=n(9164),u=n(3926);let c=new l.Pq0,f=new l.Pq0,d=new l.Pq0,p=new l.I9Y;function h(e,t,n){let r=c.setFromMatrixPosition(e.matrixWorld);r.project(t);let i=n.width/2,o=n.height/2;return[r.x*i+i,-(r.y*o)+o]}let m=e=>1e-10>Math.abs(e)?0:e;function v(e,t,n=""){let r="matrix3d(";for(let n=0;16!==n;n++)r+=m(t[n]*e.elements[n])+(15!==n?",":")");return n+r}let y=(r=[1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1],e=>v(e,r)),g=(i=e=>[1/e,1/e,1/e,1,-1/e,-1/e,-1/e,-1,1/e,1/e,1/e,1,1,1,1,1],(e,t)=>v(e,i(t),"translate(-50%,-50%)")),w=a.forwardRef(({children:e,eps:t=.001,style:n,className:r,prepend:i,center:v,fullscreen:w,portal:b,distanceFactor:x,sprite:S=!1,transform:E=!1,occlude:M,onOcclude:_,castShadow:P,receiveShadow:A,material:L,geometry:z,zIndexRange:O=[0x1000037,0],calculatePosition:C=h,as:j="div",wrapperClass:U,pointerEvents:R="auto",...T},I)=>{let{gl:H,camera:D,scene:B,size:k,raycaster:W,events:q,viewport:F}=(0,u.D)(),[N]=a.useState(()=>document.createElement(j)),$=a.useRef(null),V=a.useRef(null),G=a.useRef(0),Y=a.useRef([0,0]),Q=a.useRef(null),X=a.useRef(null),J=(null==b?void 0:b.current)||q.connected||H.domElement.parentNode,K=a.useRef(null),Z=a.useRef(!1),ee=a.useMemo(()=>{var e;return M&&"blending"!==M||Array.isArray(M)&&M.length&&(e=M[0])&&"object"==typeof e&&"current"in e},[M]);a.useLayoutEffect(()=>{let e=H.domElement;M&&"blending"===M?(e.style.zIndex=`${Math.floor(O[0]/2)}`,e.style.position="absolute",e.style.pointerEvents="none"):(e.style.zIndex=null,e.style.position=null,e.style.pointerEvents=null)},[M]),a.useLayoutEffect(()=>{if(V.current){let e=$.current=s.createRoot(N);if(B.updateMatrixWorld(),E)N.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{let e=C(V.current,D,k);N.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${e[0]}px,${e[1]}px,0);transform-origin:0 0;`}return J&&(i?J.prepend(N):J.appendChild(N)),()=>{J&&J.removeChild(N),e.unmount()}}},[J,E]),a.useLayoutEffect(()=>{U&&(N.className=U)},[U]);let et=a.useMemo(()=>E?{position:"absolute",top:0,left:0,width:k.width,height:k.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:v?"translate3d(-50%,-50%,0)":"none",...w&&{top:-k.height/2,left:-k.width/2,width:k.width,height:k.height},...n},[n,v,w,k,E]),en=a.useMemo(()=>({position:"absolute",pointerEvents:R}),[R]);a.useLayoutEffect(()=>{var t,i;Z.current=!1,E?null==(t=$.current)||t.render(a.createElement("div",{ref:Q,style:et},a.createElement("div",{ref:X,style:en},a.createElement("div",{ref:I,className:r,style:n,children:e})))):null==(i=$.current)||i.render(a.createElement("div",{ref:I,style:et,className:r,children:e}))});let er=a.useRef(!0);(0,u.F)(e=>{if(V.current){D.updateMatrixWorld(),V.current.updateWorldMatrix(!0,!1);let e=E?Y.current:C(V.current,D,k);if(E||Math.abs(G.current-D.zoom)>t||Math.abs(Y.current[0]-e[0])>t||Math.abs(Y.current[1]-e[1])>t){var n;let t,r,i,o,a=(n=V.current,t=c.setFromMatrixPosition(n.matrixWorld),r=f.setFromMatrixPosition(D.matrixWorld),i=t.sub(r),o=D.getWorldDirection(d),i.angleTo(o)>Math.PI/2),s=!1;ee&&(Array.isArray(M)?s=M.map(e=>e.current):"blending"!==M&&(s=[B]));let u=er.current;s?er.current=function(e,t,n,r){let i=c.setFromMatrixPosition(e.matrixWorld),o=i.clone();o.project(t),p.set(o.x,o.y),n.setFromCamera(p,t);let a=n.intersectObjects(r,!0);if(a.length){let e=a[0].distance;return i.distanceTo(n.ray.origin)<e}return!0}(V.current,D,W,s)&&!a:er.current=!a,u!==er.current&&(_?_(!er.current):N.style.display=er.current?"block":"none");let h=Math.floor(O[0]/2),v=M?ee?[O[0],h]:[h-1,0]:O;if(N.style.zIndex=`${function(e,t,n){if(t instanceof l.ubm||t instanceof l.qUd){let r=c.setFromMatrixPosition(e.matrixWorld),i=f.setFromMatrixPosition(t.matrixWorld),o=r.distanceTo(i),a=(n[1]-n[0])/(t.far-t.near),s=n[1]-a*t.far;return Math.round(a*o+s)}}(V.current,D,v)}`,E){let[e,t]=[k.width/2,k.height/2],n=D.projectionMatrix.elements[5]*t,{isOrthographicCamera:r,top:i,left:o,bottom:a,right:s}=D,l=y(D.matrixWorldInverse),u=r?`scale(${n})translate(${m(-(s+o)/2)}px,${m((i+a)/2)}px)`:`translateZ(${n}px)`,c=V.current.matrixWorld;S&&((c=D.matrixWorldInverse.clone().transpose().copyPosition(c).scale(V.current.scale)).elements[3]=c.elements[7]=c.elements[11]=0,c.elements[15]=1),N.style.width=k.width+"px",N.style.height=k.height+"px",N.style.perspective=r?"":`${n}px`,Q.current&&X.current&&(Q.current.style.transform=`${u}${l}translate(${e}px,${t}px)`,X.current.style.transform=g(c,1/((x||10)/400)))}else{let t=void 0===x?1:function(e,t){if(t instanceof l.qUd)return t.zoom;if(!(t instanceof l.ubm))return 1;{let n=c.setFromMatrixPosition(e.matrixWorld),r=f.setFromMatrixPosition(t.matrixWorld);return 1/(2*Math.tan(t.fov*Math.PI/180/2)*n.distanceTo(r))}}(V.current,D)*x;N.style.transform=`translate3d(${e[0]}px,${e[1]}px,0) scale(${t})`}Y.current=e,G.current=D.zoom}}if(!ee&&K.current&&!Z.current)if(E){if(Q.current){let e=Q.current.children[0];if(null!=e&&e.clientWidth&&null!=e&&e.clientHeight){let{isOrthographicCamera:t}=D;if(t||z)T.scale&&(Array.isArray(T.scale)?T.scale instanceof l.Pq0?K.current.scale.copy(T.scale.clone().divideScalar(1)):K.current.scale.set(1/T.scale[0],1/T.scale[1],1/T.scale[2]):K.current.scale.setScalar(1/T.scale));else{let t=(x||10)/400,n=e.clientWidth*t,r=e.clientHeight*t;K.current.scale.set(n,r,1)}Z.current=!0}}}else{let t=N.children[0];if(null!=t&&t.clientWidth&&null!=t&&t.clientHeight){let e=1/F.factor,n=t.clientWidth*e,r=t.clientHeight*e;K.current.scale.set(n,r,1),Z.current=!0}K.current.lookAt(e.camera.position)}});let ei=a.useMemo(()=>({vertexShader:E?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[E]);return a.createElement("group",(0,o.A)({},T,{ref:V}),M&&!ee&&a.createElement("mesh",{castShadow:P,receiveShadow:A,ref:K},z||a.createElement("planeGeometry",null),L||a.createElement("shaderMaterial",{side:l.$EB,vertexShader:ei.vertexShader,fragmentShader:ei.fragmentShader})))})},5020:(e,t,n)=>{n.d(t,{Q:()=>s});var r=n(1970),i=n(9031),o=n(9164),a=n(3926);let s=i.forwardRef(function({children:e,follow:t=!0,lockX:n=!1,lockY:s=!1,lockZ:l=!1,...u},c){let f=i.useRef(null),d=i.useRef(null),p=new o.PTz;return(0,a.F)(({camera:e})=>{if(!t||!d.current)return;let r=f.current.rotation.clone();d.current.updateMatrix(),d.current.updateWorldMatrix(!1,!1),d.current.getWorldQuaternion(p),e.getWorldQuaternion(f.current.quaternion).premultiply(p.invert()),n&&(f.current.rotation.x=r.x),s&&(f.current.rotation.y=r.y),l&&(f.current.rotation.z=r.z)}),i.useImperativeHandle(c,()=>d.current,[]),i.createElement("group",(0,r.A)({ref:d},u),i.createElement("group",{ref:f},e))})},5144:(e,t)=>{function n(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,i=e[r];if(0<o(i,t))e[r]=t,e[n]=i,n=r;else break}}function r(e){return 0===e.length?null:e[0]}function i(e){if(0===e.length)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,i=e.length,a=i>>>1;r<a;){var s=2*(r+1)-1,l=e[s],u=s+1,c=e[u];if(0>o(l,n))u<i&&0>o(c,l)?(e[r]=c,e[u]=n,r=u):(e[r]=l,e[s]=n,r=s);else if(u<i&&0>o(c,n))e[r]=c,e[u]=n,r=u;else break}}return t}function o(e,t){var n=e.sortIndex-t.sortIndex;return 0!==n?n:e.id-t.id}if(t.unstable_now=void 0,"object"==typeof performance&&"function"==typeof performance.now){var a,s=performance;t.unstable_now=function(){return s.now()}}else{var l=Date,u=l.now();t.unstable_now=function(){return l.now()-u}}var c=[],f=[],d=1,p=null,h=3,m=!1,v=!1,y=!1,g=!1,w="function"==typeof setTimeout?setTimeout:null,b="function"==typeof clearTimeout?clearTimeout:null,x="u">typeof setImmediate?setImmediate:null;function S(e){for(var t=r(f);null!==t;){if(null===t.callback)i(f);else if(t.startTime<=e)i(f),t.sortIndex=t.expirationTime,n(c,t);else break;t=r(f)}}function E(e){if(y=!1,S(e),!v)if(null!==r(c))v=!0,M||(M=!0,a());else{var t=r(f);null!==t&&j(E,t.startTime-e)}}var M=!1,_=-1,P=5,A=-1;function L(){return!!g||!(t.unstable_now()-A<P)}function z(){if(g=!1,M){var e=t.unstable_now();A=e;var n=!0;try{e:{v=!1,y&&(y=!1,b(_),_=-1),m=!0;var o=h;try{t:{for(S(e),p=r(c);null!==p&&!(p.expirationTime>e&&L());){var s=p.callback;if("function"==typeof s){p.callback=null,h=p.priorityLevel;var l=s(p.expirationTime<=e);if(e=t.unstable_now(),"function"==typeof l){p.callback=l,S(e),n=!0;break t}p===r(c)&&i(c),S(e)}else i(c);p=r(c)}if(null!==p)n=!0;else{var u=r(f);null!==u&&j(E,u.startTime-e),n=!1}}break e}finally{p=null,h=o,m=!1}}}finally{n?a():M=!1}}}if("function"==typeof x)a=function(){x(z)};else if("u">typeof MessageChannel){var O=new MessageChannel,C=O.port2;O.port1.onmessage=z,a=function(){C.postMessage(null)}}else a=function(){w(z,0)};function j(e,n){_=w(function(){e(t.unstable_now())},n)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(e){e.callback=null},t.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<e?Math.floor(1e3/e):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_next=function(e){switch(h){case 1:case 2:case 3:var t=3;break;default:t=h}var n=h;h=t;try{return e()}finally{h=n}},t.unstable_requestPaint=function(){g=!0},t.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=h;h=e;try{return t()}finally{h=n}},t.unstable_scheduleCallback=function(e,i,o){var s=t.unstable_now();switch(o="object"==typeof o&&null!==o&&"number"==typeof(o=o.delay)&&0<o?s+o:s,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=0x3fffffff;break;case 4:l=1e4;break;default:l=5e3}return l=o+l,e={id:d++,callback:i,priorityLevel:e,startTime:o,expirationTime:l,sortIndex:-1},o>s?(e.sortIndex=o,n(f,e),null===r(c)&&e===r(f)&&(y?(b(_),_=-1):y=!0,j(E,o-s))):(e.sortIndex=l,n(c,e),v||m||(v=!0,M||(M=!0,a()))),e},t.unstable_shouldYield=L,t.unstable_wrapCallback=function(e){var t=h;return function(){var n=h;h=t;try{return e.apply(this,arguments)}finally{h=n}}}},5447:(e,t,n)=>{e.exports=n(8399)},5776:(e,t,n)=>{n.d(t,{mK:()=>I,s0:()=>R});var r,i=n(3926),o=n(9031),a=n(9164),s=n(3887),l=n(1704);function u(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}new a.I9Y,new a.I9Y;function c(e,t){if(!(e instanceof t))throw TypeError("Cannot call a class as a function")}var f=function e(t,n,r){var i=this;c(this,e),u(this,"dot2",function(e,t){return i.x*e+i.y*t}),u(this,"dot3",function(e,t,n){return i.x*e+i.y*t+i.z*n}),this.x=t,this.y=n,this.z=r},d=[new f(1,1,0),new f(-1,1,0),new f(1,-1,0),new f(-1,-1,0),new f(1,0,1),new f(-1,0,1),new f(1,0,-1),new f(-1,0,-1),new f(0,1,1),new f(0,-1,1),new f(0,1,-1),new f(0,-1,-1)],p=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180],h=Array(512),m=Array(512),v=0;(v=Math.floor(v))<256&&(v|=v<<8);for(var y,g=0;g<256;g++)y=1&g?p[g]^255&v:p[g]^v>>8&255,h[g]=h[g+256]=y,m[g]=m[g+256]=d[y%12];function w(e){var t=function(e){if("number"==typeof e)e=Math.abs(e);else if("string"==typeof e){var t=e;e=0;for(var n=0;n<t.length;n++)e=(e+(n+1)*(t.charCodeAt(n)%96))%0x7fffffff}return 0===e&&(e=311),e}(e);return function(){var e=48271*t%0x7fffffff;return t=e,e/0x7fffffff}}new function e(t){var n=this;c(this,e),u(this,"seed",0),u(this,"init",function(e){n.seed=e,n.value=w(e)}),u(this,"value",w(this.seed)),this.init(t)}(Math.random());a.LoY;n(1531);var b=new WeakMap,x=0,S=["blendMode-blendFunction","blendMode-opacity-value"],E=(0,o.createContext)(null),M=e=>(2&e.getAttributes())==2,_=e=>/mainUv/.test(e.getFragmentShader()??"");function P(e){let t=new WeakMap;return{acquire(n,r){let i=t.get(n);i?(i.count++,i.forcedValue=r):t.set(n,{count:1,original:n[e],forcedValue:r})},release(n){let r=t.get(n);r&&--r.count<=0&&(n[e]===r.forcedValue&&(n[e]=r.original),t.delete(n))}}}var A=P("autoClear"),L=P("toneMapping"),z=new a.I9Y,O=(e,t)=>new l.AH(e,t),C=new WeakSet,j=new WeakSet;function U(e){C.has(e)&&(e instanceof l.Vu&&e.setEffects([]),l.oF.prototype.dispose.call(e))}var R=(0,o.memo)(function({children:e,camera:t,scene:n,resolutionScale:r,enabled:u=!0,renderPriority:c=1,autoClear:f=!0,autoRenderToScreen:d=!0,depthBuffer:p,enableNormalPass:h,stencilBuffer:m,multisampling:v=4,frameBufferType:y=a.ix0,renderPass:g=O,mergeMode:w="auto",ref:b}){let{gl:x,scene:S,camera:P}=(0,i.D)(),R=n||S,T=t||P;x.getSize(z);let[I,H]=(0,o.useState)(null),[,D]=(0,o.useReducer)(e=>e+1,0);(0,o.useEffect)(()=>{A.acquire(x,!1);let e=new l.s0(x,{depthBuffer:p,stencilBuffer:m,multisampling:v,frameBufferType:y});e.autoRenderToScreen=d,e.addPass(g(R,T));let t=null,n=null;h&&((t=new l.Xe(R,T)).enabled=!1,e.addPass(t),void 0!==r&&((n=new l.SP({normalBuffer:t.texture,resolutionScale:r})).enabled=!1,e.addPass(n))),e.setSize(z.width,z.height);let i=new Set(e.passes);return H({composer:e,normalPass:t,downSamplingPass:n}),()=>{for(let t of[...e.passes])i.has(t)||(e.removePass(t),U(t));e.dispose(),A.release(x)}},[T,x,p,m,v,y,d,g,R,h,r]);let B=(0,o.useRef)({width:-1,height:-1,pixelRatio:-1});(0,i.F)((e,t)=>{if(!u||!I)return;let{composer:n}=I;x.getSize(z);let r=x.getPixelRatio(),i=B.current;(z.width!==i.width||z.height!==i.height||r!==i.pixelRatio)&&(n.setSize(z.width,z.height),i.width=z.width,i.height=z.height,i.pixelRatio=r);let o=x.autoClear;x.autoClear=f,m&&!f&&x.clearStencil(),n.render(t),x.autoClear=o},u?c:0);let k=(0,o.useRef)(null),W=(0,o.useRef)([]),[q,F]=(0,o.useState)(0);(0,o.useLayoutEffect)(()=>{var e,t;let n,r;if(!I)return;let i=(e=k.current,t=e=>e instanceof l.Mj||e instanceof l.oF,(n=e.__r3f)?n.children.map(e=>e.object).filter(t):[]);r=W.current,!(i.length===r.length&&i.every((e,t)=>e===r[t]))&&(W.current=i,1)&&F(e=>e+1)}),(0,o.useLayoutEffect)(()=>{if(!I)return;let{composer:e,normalPass:t,downSamplingPass:n}=I,r=function(e,t,n){let r=[];for(let i=0;i<e.length;i++){let o=e[i];if(o instanceof l.Mj){let a=[o],s=M(o),u=_(o);if("none"!==n){let t;for(;(t=e[i+1])instanceof l.Mj;){let e=M(t),r=_(t);if("auto"===n&&(s&&e||s&&r||u&&e))break;a.push(t),s||=e,u||=r,i++}}let c=new l.Vu(t,...a);C.add(c),r.push(c)}else o instanceof l.oF&&r.push(o)}return r}(W.current,T,w);if(r.some(e=>j.has(e))){let e=new l.nV;C.add(e),r.push(e)}for(let t of r)e.addPass(t);return r.length&&(t&&(t.enabled=!0),n&&(n.enabled=!0)),()=>{for(let t of r)e.removePass(t),U(t);t&&(t.enabled=!1),n&&(n.enabled=!1)}},[I,q,T,w]),(0,o.useEffect)(()=>(L.acquire(x,a.y_p),x.toneMapping=a.y_p,()=>{L.release(x)}),[x]);let N=(0,o.useMemo)(()=>I?{composer:I.composer,normalPass:I.normalPass,downSamplingPass:I.downSamplingPass,resolutionScale:r,camera:T,scene:R,requestRebuild:D,autoClear:f}:null,[I,r,T,R,D,f]);return((0,o.useImperativeHandle)(b,()=>I?.composer,[I]),N)?(0,s.jsx)(E.Provider,{value:N,children:(0,s.jsx)("group",{ref:k,children:e})}):null});l.Mj;var T=(r=l.bv,function({blendFunction:e,opacity:t,ref:n,...a}){let l=b.get(r);if(!l){let e=`@react-three/postprocessing/${r.name}-${x++}`;(0,i.e)({[e]:r}),b.set(r,l=e)}let u=(0,i.D)(e=>e.camera),c=(0,o.useRef)(null),f=(0,o.useCallback)(e=>{if(c.current=e,"function"!=typeof n){n&&(n.current=e);return}let t=n(e);if("function"==typeof t)return()=>{c.current=null,t()}},[c,n]);return!function(e,t,n,r=function(e,t){let n=e;for(let e of t.split("-")){if(null==n)return;n=n[e]}return n},a=function(e,t,n){let r=t.split("-"),i=e;for(let e=0;e<r.length-1;e++){if(null==i)return;i=i[r[e]]}null!=i&&(i[r[r.length-1]]=n)}){let s=(0,o.useRef)(null),l=(0,i.D)(e=>e.invalidate);(0,o.useLayoutEffect)(()=>{let i="object"==typeof e&&null!=e&&"current"in e?e.current:e;if(!i)return;s.current?.instance!==i&&(s.current={instance:i,defaults:new Map,applied:new Map});let{defaults:o,applied:u}=s.current,c=!1;for(let e of n){if(!o.has(e)){let t=r(i,e);o.set(e,t),u.set(e,t)}let n=void 0!==t[e]?t[e]:o.get(e);Object.is(u.get(e),n)||(a(i,e,n),u.set(e,n),c=!0)}c&&l()})}(c,{"blendMode-blendFunction":e,"blendMode-opacity-value":t},S),(0,s.jsx)(l,{ref:f,camera:u,...a})});function I({blendFunction:e=0,luminanceThreshold:t,luminanceSmoothing:n,mipmapBlur:r,radius:i,levels:a,resolutionScale:l,resolutionX:u,resolutionY:c,...f}){let d=(0,o.useMemo)(()=>[{luminanceThreshold:t,luminanceSmoothing:n,mipmapBlur:r,radius:i,levels:a,resolutionScale:l,resolutionX:u,resolutionY:c}],[t,n,r,i,a,l,u,c]);return(0,s.jsx)(T,{blendFunction:e,args:d,...f})}l.Mj;l.Mj;l.Mj;l.Mj;l.Mj;l.Mj;l.Mj;l.Mj},6603:(e,t,n)=>{e.exports=n(5144)},6614:(e,t,n)=>{n.d(t,{Af:()=>u,Go:()=>h,Nz:()=>a,u5:()=>c,y3:()=>p});var r,i,o=n(9031);function a(e,t,n){if(!e)return;if(!0===n(e))return e;let r=t?e.return:e.child;for(;r;){let e=a(r,t,n);if(e)return e;r=t?null:r.sibling}}function s(e){try{return Object.defineProperties(e,{_currentRenderer:{get:()=>null,set(){}},_currentRenderer2:{get:()=>null,set(){}}})}catch(t){return e}}"u">typeof window&&((null==(r=window.document)?void 0:r.createElement)||(null==(i=window.navigator)?void 0:i.product)==="ReactNative")?o.useLayoutEffect:o.useEffect;let l=s(o.createContext(null));class u extends o.Component{render(){return o.createElement(l.Provider,{value:this._reactInternals},this.props.children)}}function c(){let e=o.useContext(l);if(null===e)throw Error("its-fine: useFiber must be called within a <FiberProvider />!");let t=o.useId();return o.useMemo(()=>{for(let n of[e,null==e?void 0:e.alternate]){if(!n)continue;let e=a(n,!1,e=>{let n=e.memoizedState;for(;n;){if(n.memoizedState===t)return!0;n=n.next}});if(e)return e}},[e,t])}let f=Symbol.for("react.context"),d=e=>null!==e&&"object"==typeof e&&"$$typeof"in e&&e.$$typeof===f;function p(){let e=function(){let e=c(),[t]=o.useState(()=>new Map);t.clear();let n=e;for(;n;){let e=n.type;d(e)&&e!==l&&!t.has(e)&&t.set(e,o.use(s(e))),n=n.return}return t}();return o.useMemo(()=>Array.from(e.keys()).reduce((t,n)=>r=>o.createElement(t,null,o.createElement(n.Provider,{...r,value:e.get(n)})),e=>o.createElement(u,{...e})),[e])}function h(){if(!o.Activity)throw Error("its-fine: useActivityBridge requires React 19.2 or later!");let e=c(),[t]=o.useState(()=>{let t,n=[],r=!1;a(e,!0,e=>{var t,i;if(e.elementType===o.Activity){let r=(null==(t=e.child)?void 0:t.tag)===22?e.child.stateNode:null;if("number"!=typeof(null==r?void 0:r._visibility))throw Error("its-fine: unsupported React Activity internals!");n.push(r)}else 22===e.tag&&(null==(i=e.return)?void 0:i.elementType)!==o.Activity&&(r=!0)});let i="hidden",s=new Set,l={mounted:!1,connected:!1,subscribe:e=>(s.add(e),()=>{s.delete(e)}),sync(e){l.mounted&&!l.connected&&r&&n.length>0?t||(t=function(e){if("function"==typeof requestAnimationFrame){let t=requestAnimationFrame(e);return()=>cancelAnimationFrame(t)}let t=setTimeout(e,16);return()=>clearTimeout(t)}(()=>{t=void 0,l.sync(!0)})):(null==t||t(),t=void 0);let o=i;if(l.mounted?l.connected?o="visible":e&&(o=n.every(e=>(1&e._visibility)!=0)?"visible":"hidden"):o="hidden",i!==o)for(let e of(i=o,s))e()},Bridge:({children:e})=>o.createElement(o.Activity,{mode:o.useSyncExternalStore(l.subscribe,()=>i,()=>"hidden")},e)};return l});return o.useInsertionEffect(()=>(t.mounted=!0,queueMicrotask(()=>t.sync(!1)),()=>{t.mounted=!1,queueMicrotask(()=>t.sync(!1))}),[t]),o.useLayoutEffect(()=>(t.connected=!0,t.sync(!1),()=>{t.connected=!1,t.sync(!0)}),[t]),t.Bridge}},6792:(e,t,n)=>{var r=n(9031),i="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},o=r.useState,a=r.useEffect,s=r.useLayoutEffect,l=r.useDebugValue;function u(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!i(e,n)}catch(e){return!0}}var c="u"<typeof window||void 0===window.document||void 0===window.document.createElement?function(e,t){return t()}:function(e,t){var n=t(),r=o({inst:{value:n,getSnapshot:t}}),i=r[0].inst,c=r[1];return s(function(){i.value=n,i.getSnapshot=t,u(i)&&c({inst:i})},[e,n,t]),a(function(){return u(i)&&c({inst:i}),e(function(){u(i)&&c({inst:i})})},[e]),l(n),n};t.useSyncExternalStore=void 0!==r.useSyncExternalStore?r.useSyncExternalStore:c},7269:(e,t,n)=>{let r,i;n.d(t,{N:()=>U});var o=n(1970),a=n(9031),s=n(9164),l=n(3926);let u=new s.NRn,c=new s.Pq0;class f extends s.CmU{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new s.qtW([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new s.qtW([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new s.LuO(t,6,1);return this.setAttribute("instanceStart",new s.eHs(n,3,0)),this.setAttribute("instanceEnd",new s.eHs(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new s.LuO(n,2*t,1);return this.setAttribute("instanceColorStart",new s.eHs(r,t,0)),this.setAttribute("instanceColorEnd",new s.eHs(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new s.XJ7(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new s.NRn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),u.setFromBufferAttribute(t),this.boundingBox.union(u))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new s.iyt),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,o=e.count;i<o;i++)c.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(c)),c.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(c));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var d=n(6419);let p=parseInt(s.sPf.replace(/\D+/g,""));class h extends s.BKk{constructor(e){super({type:"LineMaterial",uniforms:s.LlO.clone(s.LlO.merge([d.UniformsLib.common,d.UniformsLib.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new s.I9Y(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${p>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let m=p>=125?"uv1":"uv2",v=new s.IUQ,y=new s.Pq0,g=new s.Pq0,w=new s.IUQ,b=new s.IUQ,x=new s.IUQ,S=new s.Pq0,E=new s.kn4,M=new s.cZY,_=new s.Pq0,P=new s.NRn,A=new s.iyt,L=new s.IUQ;function z(e,t,n){return L.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),L.multiplyScalar(1/L.w),L.x=i/n.width,L.y=i/n.height,L.applyMatrix4(e.projectionMatrixInverse),L.multiplyScalar(1/L.w),Math.abs(Math.max(L.x,L.y))}class O extends s.eaF{constructor(e=new f,t=new h({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,o=t.count;e<o;e++,i+=2)y.fromBufferAttribute(t,e),g.fromBufferAttribute(n,e),r[i]=0===i?0:r[i-1],r[i+1]=r[i]+y.distanceTo(g);let i=new s.LuO(r,2,1);return e.setAttribute("instanceDistanceStart",new s.eHs(i,1,0)),e.setAttribute("instanceDistanceEnd",new s.eHs(i,1,1)),this}raycast(e,t){let n,o,a=this.material.worldUnits,l=e.camera;null!==l||a||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let u=void 0!==e.params.Line2&&e.params.Line2.threshold||0;r=e.ray;let c=this.matrixWorld,f=this.geometry,d=this.material;if(i=d.linewidth+u,null===f.boundingSphere&&f.computeBoundingSphere(),A.copy(f.boundingSphere).applyMatrix4(c),a)n=.5*i;else{let e=Math.max(l.near,A.distanceToPoint(r.origin));n=z(l,e,d.resolution)}if(A.radius+=n,!1!==r.intersectsSphere(A)){if(null===f.boundingBox&&f.computeBoundingBox(),P.copy(f.boundingBox).applyMatrix4(c),a)o=.5*i;else{let e=Math.max(l.near,P.distanceToPoint(r.origin));o=z(l,e,d.resolution)}P.expandByScalar(o),!1!==r.intersectsBox(P)&&(a?function(e,t){let n=e.matrixWorld,o=e.geometry,a=o.attributes.instanceStart,l=o.attributes.instanceEnd,u=Math.min(o.instanceCount,a.count);for(let o=0;o<u;o++){M.start.fromBufferAttribute(a,o),M.end.fromBufferAttribute(l,o),M.applyMatrix4(n);let u=new s.Pq0,c=new s.Pq0;r.distanceSqToSegment(M.start,M.end,c,u),c.distanceTo(u)<.5*i&&t.push({point:c,pointOnLine:u,distance:r.origin.distanceTo(c),object:e,face:null,faceIndex:o,uv:null,[m]:null})}}(this,t):function(e,t,n){let o=t.projectionMatrix,a=e.material.resolution,l=e.matrixWorld,u=e.geometry,c=u.attributes.instanceStart,f=u.attributes.instanceEnd,d=Math.min(u.instanceCount,c.count),p=-t.near;r.at(1,x),x.w=1,x.applyMatrix4(t.matrixWorldInverse),x.applyMatrix4(o),x.multiplyScalar(1/x.w),x.x*=a.x/2,x.y*=a.y/2,x.z=0,S.copy(x),E.multiplyMatrices(t.matrixWorldInverse,l);for(let t=0;t<d;t++){if(w.fromBufferAttribute(c,t),b.fromBufferAttribute(f,t),w.w=1,b.w=1,w.applyMatrix4(E),b.applyMatrix4(E),w.z>p&&b.z>p)continue;if(w.z>p){let e=w.z-b.z,t=(w.z-p)/e;w.lerp(b,t)}else if(b.z>p){let e=b.z-w.z,t=(b.z-p)/e;b.lerp(w,t)}w.applyMatrix4(o),b.applyMatrix4(o),w.multiplyScalar(1/w.w),b.multiplyScalar(1/b.w),w.x*=a.x/2,w.y*=a.y/2,b.x*=a.x/2,b.y*=a.y/2,M.start.copy(w),M.start.z=0,M.end.copy(b),M.end.z=0;let u=M.closestPointToPointParameter(S,!0);M.at(u,_);let d=s.cj9.lerp(w.z,b.z,u),h=d>=-1&&d<=1,v=S.distanceTo(_)<.5*i;if(h&&v){M.start.fromBufferAttribute(c,t),M.end.fromBufferAttribute(f,t),M.start.applyMatrix4(l),M.end.applyMatrix4(l);let i=new s.Pq0,o=new s.Pq0;r.distanceSqToSegment(M.start,M.end,o,i),n.push({point:o,pointOnLine:i,distance:r.origin.distanceTo(o),object:e,face:null,faceIndex:t,uv:null,[m]:null})}}}(this,l,t))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(v),this.material.uniforms.resolution.value.set(v.z,v.w))}}class C extends f{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(3===t)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class j extends O{constructor(e=new C,t=new h({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let U=a.forwardRef(function({points:e,color:t=0xffffff,vertexColors:n,linewidth:r,lineWidth:i,segments:u,dashed:c,...d},p){var m,v;let y=(0,l.D)(e=>e.size),g=a.useMemo(()=>u?new O:new j,[u]),[w]=a.useState(()=>new h),b=(null==n||null==(m=n[0])?void 0:m.length)===4?4:3,x=a.useMemo(()=>{let r=u?new f:new C,i=e.map(e=>{let t=Array.isArray(e);return e instanceof s.Pq0||e instanceof s.IUQ?[e.x,e.y,e.z]:e instanceof s.I9Y?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(r.setPositions(i.flat()),n){t=0xffffff;let e=n.map(e=>e instanceof s.Q1f?e.toArray():e);r.setColors(e.flat(),b)}return r},[e,u,n,b]);return a.useLayoutEffect(()=>{g.computeLineDistances()},[e,g]),a.useLayoutEffect(()=>{c?w.defines.USE_DASH="":delete w.defines.USE_DASH,w.needsUpdate=!0},[c,w]),a.useEffect(()=>()=>{x.dispose(),w.dispose()},[x]),a.createElement("primitive",(0,o.A)({object:g,ref:p},d),a.createElement("primitive",{object:x,attach:"geometry"}),a.createElement("primitive",(0,o.A)({object:w,attach:"material",color:t,vertexColors:!!n,resolution:[y.width,y.height],linewidth:null!=(v=null!=r?r:i)?v:1,dashed:c,transparent:4===b},d)))})},8399:(e,t,n)=>{var r=n(9031),i=n(8797),o="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},a=i.useSyncExternalStore,s=r.useRef,l=r.useEffect,u=r.useMemo,c=r.useDebugValue;t.useSyncExternalStoreWithSelector=function(e,t,n,r,i){var f=s(null);if(null===f.current){var d={hasValue:!1,value:null};f.current=d}else d=f.current;var p=a(e,(f=u(function(){function e(e){if(!l){if(l=!0,a=e,e=r(e),void 0!==i&&d.hasValue){var t=d.value;if(i(t,e))return s=t}return s=e}if(t=s,o(a,e))return t;var n=r(e);return void 0!==i&&i(t,n)?(a=e,t):(a=e,s=n)}var a,s,l=!1,u=void 0===n?null:n;return[function(){return e(t())},null===u?void 0:function(){return e(u())}]},[t,n,r,i]))[0],f[1]);return l(function(){d.hasValue=!0,d.value=p},[p]),c(p),p}},8797:(e,t,n)=>{e.exports=n(6792)}}]);