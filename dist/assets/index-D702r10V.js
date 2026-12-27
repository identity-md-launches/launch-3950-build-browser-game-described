(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var sv={exports:{}},mc={},ov={exports:{}},rt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tl=Symbol.for("react.element"),Ry=Symbol.for("react.portal"),Cy=Symbol.for("react.fragment"),Py=Symbol.for("react.strict_mode"),Ly=Symbol.for("react.profiler"),Ny=Symbol.for("react.provider"),Iy=Symbol.for("react.context"),Dy=Symbol.for("react.forward_ref"),Uy=Symbol.for("react.suspense"),Fy=Symbol.for("react.memo"),Oy=Symbol.for("react.lazy"),bm=Symbol.iterator;function zy(t){return t===null||typeof t!="object"?null:(t=bm&&t[bm]||t["@@iterator"],typeof t=="function"?t:null)}var av={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},lv=Object.assign,uv={};function No(t,e,n){this.props=t,this.context=e,this.refs=uv,this.updater=n||av}No.prototype.isReactComponent={};No.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};No.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function cv(){}cv.prototype=No.prototype;function Wd(t,e,n){this.props=t,this.context=e,this.refs=uv,this.updater=n||av}var Xd=Wd.prototype=new cv;Xd.constructor=Wd;lv(Xd,No.prototype);Xd.isPureReactComponent=!0;var Rm=Array.isArray,fv=Object.prototype.hasOwnProperty,qd={current:null},hv={key:!0,ref:!0,__self:!0,__source:!0};function dv(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)fv.call(e,i)&&!hv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:tl,type:t,key:s,ref:o,props:r,_owner:qd.current}}function ky(t,e){return{$$typeof:tl,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Yd(t){return typeof t=="object"&&t!==null&&t.$$typeof===tl}function By(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Cm=/\/+/g;function Hc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?By(""+t.key):e.toString(36)}function mu(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case tl:case Ry:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Hc(o,0):i,Rm(r)?(n="",t!=null&&(n=t.replace(Cm,"$&/")+"/"),mu(r,e,n,"",function(u){return u})):r!=null&&(Yd(r)&&(r=ky(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Cm,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Rm(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Hc(s,a);o+=mu(s,e,n,l,r)}else if(l=zy(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Hc(s,a++),o+=mu(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function hl(t,e,n){if(t==null)return t;var i=[],r=0;return mu(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Hy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var zn={current:null},gu={transition:null},Gy={ReactCurrentDispatcher:zn,ReactCurrentBatchConfig:gu,ReactCurrentOwner:qd};function pv(){throw Error("act(...) is not supported in production builds of React.")}rt.Children={map:hl,forEach:function(t,e,n){hl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return hl(t,function(){e++}),e},toArray:function(t){return hl(t,function(e){return e})||[]},only:function(t){if(!Yd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};rt.Component=No;rt.Fragment=Cy;rt.Profiler=Ly;rt.PureComponent=Wd;rt.StrictMode=Py;rt.Suspense=Uy;rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Gy;rt.act=pv;rt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=lv({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=qd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)fv.call(e,l)&&!hv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:tl,type:t.type,key:r,ref:s,props:i,_owner:o}};rt.createContext=function(t){return t={$$typeof:Iy,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Ny,_context:t},t.Consumer=t};rt.createElement=dv;rt.createFactory=function(t){var e=dv.bind(null,t);return e.type=t,e};rt.createRef=function(){return{current:null}};rt.forwardRef=function(t){return{$$typeof:Dy,render:t}};rt.isValidElement=Yd;rt.lazy=function(t){return{$$typeof:Oy,_payload:{_status:-1,_result:t},_init:Hy}};rt.memo=function(t,e){return{$$typeof:Fy,type:t,compare:e===void 0?null:e}};rt.startTransition=function(t){var e=gu.transition;gu.transition={};try{t()}finally{gu.transition=e}};rt.unstable_act=pv;rt.useCallback=function(t,e){return zn.current.useCallback(t,e)};rt.useContext=function(t){return zn.current.useContext(t)};rt.useDebugValue=function(){};rt.useDeferredValue=function(t){return zn.current.useDeferredValue(t)};rt.useEffect=function(t,e){return zn.current.useEffect(t,e)};rt.useId=function(){return zn.current.useId()};rt.useImperativeHandle=function(t,e,n){return zn.current.useImperativeHandle(t,e,n)};rt.useInsertionEffect=function(t,e){return zn.current.useInsertionEffect(t,e)};rt.useLayoutEffect=function(t,e){return zn.current.useLayoutEffect(t,e)};rt.useMemo=function(t,e){return zn.current.useMemo(t,e)};rt.useReducer=function(t,e,n){return zn.current.useReducer(t,e,n)};rt.useRef=function(t){return zn.current.useRef(t)};rt.useState=function(t){return zn.current.useState(t)};rt.useSyncExternalStore=function(t,e,n){return zn.current.useSyncExternalStore(t,e,n)};rt.useTransition=function(){return zn.current.useTransition()};rt.version="18.3.1";ov.exports=rt;var da=ov.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vy=da,Wy=Symbol.for("react.element"),Xy=Symbol.for("react.fragment"),qy=Object.prototype.hasOwnProperty,Yy=Vy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,$y={key:!0,ref:!0,__self:!0,__source:!0};function mv(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)qy.call(e,i)&&!$y.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Wy,type:t,key:s,ref:o,props:r,_owner:Yy.current}}mc.Fragment=Xy;mc.jsx=mv;mc.jsxs=mv;sv.exports=mc;var gv=sv.exports;const vu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Zy="arcade-sdk",Ky="arcade-host",vv=2,Jf=/^[a-z][a-z0-9-]{1,23}$/,_v=4096;let _u={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:vu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Pm=!1,Qf=new Set,jf="",eh=null,pa=!1,th=null,ra=!1,xu="",sa=null;function rs(t){window.parent!==window&&window.parent.postMessage({ns:Zy,v:vv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Ky||e.v!==vv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Qf=new Set(e.owned.filter(n=>typeof n=="string"&&Jf.test(n))),typeof e.saved=="string"&&e.saved.length<=_v&&(jf=e.saved),ra=e.store===!0,xu=typeof e.coin=="string"&&Jf.test(e.coin)?e.coin:"",sa==null||sa(),sa=null):e.type==="continue"&&pa&&eh?(pa=!1,eh()):e.type==="pause"&&th&&th())});function Jy(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);sa=()=>{window.clearTimeout(n),e()},rs({type:"hello"})})}const gn={ready(){Pm||(Pm=!0,rs({type:"ready"}))},gameplayStart(){pa=!1,rs({type:"gameplayStart"})},gameOver(t,e){pa=!e,rs({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){_u=t},owns(t){return Qf.has(t)},setOwnedForPreview(t){Qf=new Set(t.filter(e=>Jf.test(e)))},onContinue(t){eh=t},onPause(t){th=t},hasStore(){return ra},hasContinue(){return ra&&xu!==""},openStore(){ra&&rs({type:"store"})},offerContinue(){ra&&xu&&pa&&rs({type:"store",item:xu})},loadSaved(){return jf},save(t){t.length>_v||(jf=t,rs({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({..._u,stats:{..._u.stats},camera:[..._u.camera]}),writable:!1,configurable:!1});var xv={exports:{}},ri={},yv={exports:{}},Mv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(F,N){var D=F.length;F.push(N);e:for(;0<D;){var k=D-1>>>1,Q=F[k];if(0<r(Q,N))F[k]=N,F[D]=Q,D=k;else break e}}function n(F){return F.length===0?null:F[0]}function i(F){if(F.length===0)return null;var N=F[0],D=F.pop();if(D!==N){F[0]=D;e:for(var k=0,Q=F.length,fe=Q>>>1;k<fe;){var q=2*(k+1)-1,oe=F[q],ce=q+1,de=F[ce];if(0>r(oe,D))ce<Q&&0>r(de,oe)?(F[k]=de,F[ce]=D,k=ce):(F[k]=oe,F[q]=D,k=q);else if(ce<Q&&0>r(de,D))F[k]=de,F[ce]=D,k=ce;else break e}}return N}function r(F,N){var D=F.sortIndex-N.sortIndex;return D!==0?D:F.id-N.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],f=1,h=null,c=3,g=!1,x=!1,w=!1,_=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function v(F){for(var N=n(u);N!==null;){if(N.callback===null)i(u);else if(N.startTime<=F)i(u),N.sortIndex=N.expirationTime,e(l,N);else break;N=n(u)}}function M(F){if(w=!1,v(F),!x)if(n(l)!==null)x=!0,X(E);else{var N=n(u);N!==null&&W(M,N.startTime-F)}}function E(F,N){x=!1,w&&(w=!1,d(y),y=-1),g=!0;var D=c;try{for(v(N),h=n(l);h!==null&&(!(h.expirationTime>N)||F&&!b());){var k=h.callback;if(typeof k=="function"){h.callback=null,c=h.priorityLevel;var Q=k(h.expirationTime<=N);N=t.unstable_now(),typeof Q=="function"?h.callback=Q:h===n(l)&&i(l),v(N)}else i(l);h=n(l)}if(h!==null)var fe=!0;else{var q=n(u);q!==null&&W(M,q.startTime-N),fe=!1}return fe}finally{h=null,c=D,g=!1}}var S=!1,m=null,y=-1,R=5,T=-1;function b(){return!(t.unstable_now()-T<R)}function P(){if(m!==null){var F=t.unstable_now();T=F;var N=!0;try{N=m(!0,F)}finally{N?U():(S=!1,m=null)}}else S=!1}var U;if(typeof p=="function")U=function(){p(P)};else if(typeof MessageChannel<"u"){var I=new MessageChannel,V=I.port2;I.port1.onmessage=P,U=function(){V.postMessage(null)}}else U=function(){_(P,0)};function X(F){m=F,S||(S=!0,U())}function W(F,N){y=_(function(){F(t.unstable_now())},N)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(F){F.callback=null},t.unstable_continueExecution=function(){x||g||(x=!0,X(E))},t.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<F?Math.floor(1e3/F):5},t.unstable_getCurrentPriorityLevel=function(){return c},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(F){switch(c){case 1:case 2:case 3:var N=3;break;default:N=c}var D=c;c=N;try{return F()}finally{c=D}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(F,N){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var D=c;c=F;try{return N()}finally{c=D}},t.unstable_scheduleCallback=function(F,N,D){var k=t.unstable_now();switch(typeof D=="object"&&D!==null?(D=D.delay,D=typeof D=="number"&&0<D?k+D:k):D=k,F){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=D+Q,F={id:f++,callback:N,priorityLevel:F,startTime:D,expirationTime:Q,sortIndex:-1},D>k?(F.sortIndex=D,e(u,F),n(l)===null&&F===n(u)&&(w?(d(y),y=-1):w=!0,W(M,D-k))):(F.sortIndex=Q,e(l,F),x||g||(x=!0,X(E))),F},t.unstable_shouldYield=b,t.unstable_wrapCallback=function(F){var N=c;return function(){var D=c;c=N;try{return F.apply(this,arguments)}finally{c=D}}}})(Mv);yv.exports=Mv;var Qy=yv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jy=da,ni=Qy;function xe(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Sv=new Set,Ra={};function Es(t,e){go(t,e),go(t+"Capture",e)}function go(t,e){for(Ra[t]=e,t=0;t<e.length;t++)Sv.add(e[t])}var dr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nh=Object.prototype.hasOwnProperty,eM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Lm={},Nm={};function tM(t){return nh.call(Nm,t)?!0:nh.call(Lm,t)?!1:eM.test(t)?Nm[t]=!0:(Lm[t]=!0,!1)}function nM(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function iM(t,e,n,i){if(e===null||typeof e>"u"||nM(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function kn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var dn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){dn[t]=new kn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];dn[e]=new kn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){dn[t]=new kn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){dn[t]=new kn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){dn[t]=new kn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){dn[t]=new kn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){dn[t]=new kn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){dn[t]=new kn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){dn[t]=new kn(t,5,!1,t.toLowerCase(),null,!1,!1)});var $d=/[\-:]([a-z])/g;function Zd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace($d,Zd);dn[e]=new kn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace($d,Zd);dn[e]=new kn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace($d,Zd);dn[e]=new kn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){dn[t]=new kn(t,1,!1,t.toLowerCase(),null,!1,!1)});dn.xlinkHref=new kn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){dn[t]=new kn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Kd(t,e,n,i){var r=dn.hasOwnProperty(e)?dn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(iM(e,n,r,i)&&(n=null),i||r===null?tM(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var vr=jy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,dl=Symbol.for("react.element"),qs=Symbol.for("react.portal"),Ys=Symbol.for("react.fragment"),Jd=Symbol.for("react.strict_mode"),ih=Symbol.for("react.profiler"),wv=Symbol.for("react.provider"),Ev=Symbol.for("react.context"),Qd=Symbol.for("react.forward_ref"),rh=Symbol.for("react.suspense"),sh=Symbol.for("react.suspense_list"),jd=Symbol.for("react.memo"),Ar=Symbol.for("react.lazy"),Tv=Symbol.for("react.offscreen"),Im=Symbol.iterator;function Bo(t){return t===null||typeof t!="object"?null:(t=Im&&t[Im]||t["@@iterator"],typeof t=="function"?t:null)}var zt=Object.assign,Gc;function oa(t){if(Gc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Gc=e&&e[1]||""}return`
`+Gc+t}var Vc=!1;function Wc(t,e){if(!t||Vc)return"";Vc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Vc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?oa(t):""}function rM(t){switch(t.tag){case 5:return oa(t.type);case 16:return oa("Lazy");case 13:return oa("Suspense");case 19:return oa("SuspenseList");case 0:case 2:case 15:return t=Wc(t.type,!1),t;case 11:return t=Wc(t.type.render,!1),t;case 1:return t=Wc(t.type,!0),t;default:return""}}function oh(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ys:return"Fragment";case qs:return"Portal";case ih:return"Profiler";case Jd:return"StrictMode";case rh:return"Suspense";case sh:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Ev:return(t.displayName||"Context")+".Consumer";case wv:return(t._context.displayName||"Context")+".Provider";case Qd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case jd:return e=t.displayName||null,e!==null?e:oh(t.type)||"Memo";case Ar:e=t._payload,t=t._init;try{return oh(t(e))}catch{}}return null}function sM(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return oh(e);case 8:return e===Jd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Vr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Av(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function oM(t){var e=Av(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function pl(t){t._valueTracker||(t._valueTracker=oM(t))}function bv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Av(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function ku(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function ah(t,e){var n=e.checked;return zt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Dm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Vr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Rv(t,e){e=e.checked,e!=null&&Kd(t,"checked",e,!1)}function lh(t,e){Rv(t,e);var n=Vr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?uh(t,e.type,n):e.hasOwnProperty("defaultValue")&&uh(t,e.type,Vr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Um(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function uh(t,e,n){(e!=="number"||ku(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var aa=Array.isArray;function oo(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Vr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function ch(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(xe(91));return zt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Fm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(xe(92));if(aa(n)){if(1<n.length)throw Error(xe(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Vr(n)}}function Cv(t,e){var n=Vr(e.value),i=Vr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Om(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Pv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function fh(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Pv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var ml,Lv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(ml=ml||document.createElement("div"),ml.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=ml.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ca(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ma={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},aM=["Webkit","ms","Moz","O"];Object.keys(ma).forEach(function(t){aM.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ma[e]=ma[t]})});function Nv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ma.hasOwnProperty(t)&&ma[t]?(""+e).trim():e+"px"}function Iv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Nv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var lM=zt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function hh(t,e){if(e){if(lM[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(xe(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(xe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(xe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(xe(62))}}function dh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ph=null;function ep(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var mh=null,ao=null,lo=null;function zm(t){if(t=rl(t)){if(typeof mh!="function")throw Error(xe(280));var e=t.stateNode;e&&(e=yc(e),mh(t.stateNode,t.type,e))}}function Dv(t){ao?lo?lo.push(t):lo=[t]:ao=t}function Uv(){if(ao){var t=ao,e=lo;if(lo=ao=null,zm(t),e)for(t=0;t<e.length;t++)zm(e[t])}}function Fv(t,e){return t(e)}function Ov(){}var Xc=!1;function zv(t,e,n){if(Xc)return t(e,n);Xc=!0;try{return Fv(t,e,n)}finally{Xc=!1,(ao!==null||lo!==null)&&(Ov(),Uv())}}function Pa(t,e){var n=t.stateNode;if(n===null)return null;var i=yc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(xe(231,e,typeof n));return n}var gh=!1;if(dr)try{var Ho={};Object.defineProperty(Ho,"passive",{get:function(){gh=!0}}),window.addEventListener("test",Ho,Ho),window.removeEventListener("test",Ho,Ho)}catch{gh=!1}function uM(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(f){this.onError(f)}}var ga=!1,Bu=null,Hu=!1,vh=null,cM={onError:function(t){ga=!0,Bu=t}};function fM(t,e,n,i,r,s,o,a,l){ga=!1,Bu=null,uM.apply(cM,arguments)}function hM(t,e,n,i,r,s,o,a,l){if(fM.apply(this,arguments),ga){if(ga){var u=Bu;ga=!1,Bu=null}else throw Error(xe(198));Hu||(Hu=!0,vh=u)}}function Ts(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function kv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function km(t){if(Ts(t)!==t)throw Error(xe(188))}function dM(t){var e=t.alternate;if(!e){if(e=Ts(t),e===null)throw Error(xe(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return km(r),t;if(s===i)return km(r),e;s=s.sibling}throw Error(xe(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(xe(189))}}if(n.alternate!==i)throw Error(xe(190))}if(n.tag!==3)throw Error(xe(188));return n.stateNode.current===n?t:e}function Bv(t){return t=dM(t),t!==null?Hv(t):null}function Hv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Hv(t);if(e!==null)return e;t=t.sibling}return null}var Gv=ni.unstable_scheduleCallback,Bm=ni.unstable_cancelCallback,pM=ni.unstable_shouldYield,mM=ni.unstable_requestPaint,Ht=ni.unstable_now,gM=ni.unstable_getCurrentPriorityLevel,tp=ni.unstable_ImmediatePriority,Vv=ni.unstable_UserBlockingPriority,Gu=ni.unstable_NormalPriority,vM=ni.unstable_LowPriority,Wv=ni.unstable_IdlePriority,gc=null,Wi=null;function _M(t){if(Wi&&typeof Wi.onCommitFiberRoot=="function")try{Wi.onCommitFiberRoot(gc,t,void 0,(t.current.flags&128)===128)}catch{}}var Pi=Math.clz32?Math.clz32:MM,xM=Math.log,yM=Math.LN2;function MM(t){return t>>>=0,t===0?32:31-(xM(t)/yM|0)|0}var gl=64,vl=4194304;function la(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Vu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=la(a):(s&=o,s!==0&&(i=la(s)))}else o=n&~r,o!==0?i=la(o):s!==0&&(i=la(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Pi(e),r=1<<n,i|=t[n],e&=~r;return i}function SM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Pi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=SM(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function _h(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Xv(){var t=gl;return gl<<=1,!(gl&4194240)&&(gl=64),t}function qc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function nl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Pi(e),t[e]=n}function EM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Pi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function np(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Pi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var xt=0;function qv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Yv,ip,$v,Zv,Kv,xh=!1,_l=[],Ur=null,Fr=null,Or=null,La=new Map,Na=new Map,Cr=[],TM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Hm(t,e){switch(t){case"focusin":case"focusout":Ur=null;break;case"dragenter":case"dragleave":Fr=null;break;case"mouseover":case"mouseout":Or=null;break;case"pointerover":case"pointerout":La.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Na.delete(e.pointerId)}}function Go(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=rl(e),e!==null&&ip(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function AM(t,e,n,i,r){switch(e){case"focusin":return Ur=Go(Ur,t,e,n,i,r),!0;case"dragenter":return Fr=Go(Fr,t,e,n,i,r),!0;case"mouseover":return Or=Go(Or,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return La.set(s,Go(La.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Na.set(s,Go(Na.get(s)||null,t,e,n,i,r)),!0}return!1}function Jv(t){var e=as(t.target);if(e!==null){var n=Ts(e);if(n!==null){if(e=n.tag,e===13){if(e=kv(n),e!==null){t.blockedOn=e,Kv(t.priority,function(){$v(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function yu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=yh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);ph=i,n.target.dispatchEvent(i),ph=null}else return e=rl(n),e!==null&&ip(e),t.blockedOn=n,!1;e.shift()}return!0}function Gm(t,e,n){yu(t)&&n.delete(e)}function bM(){xh=!1,Ur!==null&&yu(Ur)&&(Ur=null),Fr!==null&&yu(Fr)&&(Fr=null),Or!==null&&yu(Or)&&(Or=null),La.forEach(Gm),Na.forEach(Gm)}function Vo(t,e){t.blockedOn===e&&(t.blockedOn=null,xh||(xh=!0,ni.unstable_scheduleCallback(ni.unstable_NormalPriority,bM)))}function Ia(t){function e(r){return Vo(r,t)}if(0<_l.length){Vo(_l[0],t);for(var n=1;n<_l.length;n++){var i=_l[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ur!==null&&Vo(Ur,t),Fr!==null&&Vo(Fr,t),Or!==null&&Vo(Or,t),La.forEach(e),Na.forEach(e),n=0;n<Cr.length;n++)i=Cr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Cr.length&&(n=Cr[0],n.blockedOn===null);)Jv(n),n.blockedOn===null&&Cr.shift()}var uo=vr.ReactCurrentBatchConfig,Wu=!0;function RM(t,e,n,i){var r=xt,s=uo.transition;uo.transition=null;try{xt=1,rp(t,e,n,i)}finally{xt=r,uo.transition=s}}function CM(t,e,n,i){var r=xt,s=uo.transition;uo.transition=null;try{xt=4,rp(t,e,n,i)}finally{xt=r,uo.transition=s}}function rp(t,e,n,i){if(Wu){var r=yh(t,e,n,i);if(r===null)nf(t,e,i,Xu,n),Hm(t,i);else if(AM(r,t,e,n,i))i.stopPropagation();else if(Hm(t,i),e&4&&-1<TM.indexOf(t)){for(;r!==null;){var s=rl(r);if(s!==null&&Yv(s),s=yh(t,e,n,i),s===null&&nf(t,e,i,Xu,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else nf(t,e,i,null,n)}}var Xu=null;function yh(t,e,n,i){if(Xu=null,t=ep(i),t=as(t),t!==null)if(e=Ts(t),e===null)t=null;else if(n=e.tag,n===13){if(t=kv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Xu=t,null}function Qv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(gM()){case tp:return 1;case Vv:return 4;case Gu:case vM:return 16;case Wv:return 536870912;default:return 16}default:return 16}}var Nr=null,sp=null,Mu=null;function jv(){if(Mu)return Mu;var t,e=sp,n=e.length,i,r="value"in Nr?Nr.value:Nr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Mu=r.slice(t,1<i?1-i:void 0)}function Su(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function xl(){return!0}function Vm(){return!1}function si(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?xl:Vm,this.isPropagationStopped=Vm,this}return zt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=xl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=xl)},persist:function(){},isPersistent:xl}),e}var Io={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},op=si(Io),il=zt({},Io,{view:0,detail:0}),PM=si(il),Yc,$c,Wo,vc=zt({},il,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ap,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Wo&&(Wo&&t.type==="mousemove"?(Yc=t.screenX-Wo.screenX,$c=t.screenY-Wo.screenY):$c=Yc=0,Wo=t),Yc)},movementY:function(t){return"movementY"in t?t.movementY:$c}}),Wm=si(vc),LM=zt({},vc,{dataTransfer:0}),NM=si(LM),IM=zt({},il,{relatedTarget:0}),Zc=si(IM),DM=zt({},Io,{animationName:0,elapsedTime:0,pseudoElement:0}),UM=si(DM),FM=zt({},Io,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),OM=si(FM),zM=zt({},Io,{data:0}),Xm=si(zM),kM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},BM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},HM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function GM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=HM[t])?!!e[t]:!1}function ap(){return GM}var VM=zt({},il,{key:function(t){if(t.key){var e=kM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Su(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?BM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ap,charCode:function(t){return t.type==="keypress"?Su(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Su(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),WM=si(VM),XM=zt({},vc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qm=si(XM),qM=zt({},il,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ap}),YM=si(qM),$M=zt({},Io,{propertyName:0,elapsedTime:0,pseudoElement:0}),ZM=si($M),KM=zt({},vc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),JM=si(KM),QM=[9,13,27,32],lp=dr&&"CompositionEvent"in window,va=null;dr&&"documentMode"in document&&(va=document.documentMode);var jM=dr&&"TextEvent"in window&&!va,e_=dr&&(!lp||va&&8<va&&11>=va),Ym=" ",$m=!1;function t_(t,e){switch(t){case"keyup":return QM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function n_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var $s=!1;function eS(t,e){switch(t){case"compositionend":return n_(e);case"keypress":return e.which!==32?null:($m=!0,Ym);case"textInput":return t=e.data,t===Ym&&$m?null:t;default:return null}}function tS(t,e){if($s)return t==="compositionend"||!lp&&t_(t,e)?(t=jv(),Mu=sp=Nr=null,$s=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return e_&&e.locale!=="ko"?null:e.data;default:return null}}var nS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!nS[t.type]:e==="textarea"}function i_(t,e,n,i){Dv(i),e=qu(e,"onChange"),0<e.length&&(n=new op("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var _a=null,Da=null;function iS(t){p_(t,0)}function _c(t){var e=Js(t);if(bv(e))return t}function rS(t,e){if(t==="change")return e}var r_=!1;if(dr){var Kc;if(dr){var Jc="oninput"in document;if(!Jc){var Km=document.createElement("div");Km.setAttribute("oninput","return;"),Jc=typeof Km.oninput=="function"}Kc=Jc}else Kc=!1;r_=Kc&&(!document.documentMode||9<document.documentMode)}function Jm(){_a&&(_a.detachEvent("onpropertychange",s_),Da=_a=null)}function s_(t){if(t.propertyName==="value"&&_c(Da)){var e=[];i_(e,Da,t,ep(t)),zv(iS,e)}}function sS(t,e,n){t==="focusin"?(Jm(),_a=e,Da=n,_a.attachEvent("onpropertychange",s_)):t==="focusout"&&Jm()}function oS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return _c(Da)}function aS(t,e){if(t==="click")return _c(e)}function lS(t,e){if(t==="input"||t==="change")return _c(e)}function uS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ni=typeof Object.is=="function"?Object.is:uS;function Ua(t,e){if(Ni(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!nh.call(e,r)||!Ni(t[r],e[r]))return!1}return!0}function Qm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function jm(t,e){var n=Qm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Qm(n)}}function o_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?o_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function a_(){for(var t=window,e=ku();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=ku(t.document)}return e}function up(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function cS(t){var e=a_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&o_(n.ownerDocument.documentElement,n)){if(i!==null&&up(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=jm(n,s);var o=jm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var fS=dr&&"documentMode"in document&&11>=document.documentMode,Zs=null,Mh=null,xa=null,Sh=!1;function e0(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Sh||Zs==null||Zs!==ku(i)||(i=Zs,"selectionStart"in i&&up(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),xa&&Ua(xa,i)||(xa=i,i=qu(Mh,"onSelect"),0<i.length&&(e=new op("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Zs)))}function yl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ks={animationend:yl("Animation","AnimationEnd"),animationiteration:yl("Animation","AnimationIteration"),animationstart:yl("Animation","AnimationStart"),transitionend:yl("Transition","TransitionEnd")},Qc={},l_={};dr&&(l_=document.createElement("div").style,"AnimationEvent"in window||(delete Ks.animationend.animation,delete Ks.animationiteration.animation,delete Ks.animationstart.animation),"TransitionEvent"in window||delete Ks.transitionend.transition);function xc(t){if(Qc[t])return Qc[t];if(!Ks[t])return t;var e=Ks[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in l_)return Qc[t]=e[n];return t}var u_=xc("animationend"),c_=xc("animationiteration"),f_=xc("animationstart"),h_=xc("transitionend"),d_=new Map,t0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qr(t,e){d_.set(t,e),Es(e,[t])}for(var jc=0;jc<t0.length;jc++){var ef=t0[jc],hS=ef.toLowerCase(),dS=ef[0].toUpperCase()+ef.slice(1);qr(hS,"on"+dS)}qr(u_,"onAnimationEnd");qr(c_,"onAnimationIteration");qr(f_,"onAnimationStart");qr("dblclick","onDoubleClick");qr("focusin","onFocus");qr("focusout","onBlur");qr(h_,"onTransitionEnd");go("onMouseEnter",["mouseout","mouseover"]);go("onMouseLeave",["mouseout","mouseover"]);go("onPointerEnter",["pointerout","pointerover"]);go("onPointerLeave",["pointerout","pointerover"]);Es("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Es("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Es("onBeforeInput",["compositionend","keypress","textInput","paste"]);Es("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Es("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Es("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ua="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),pS=new Set("cancel close invalid load scroll toggle".split(" ").concat(ua));function n0(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,hM(i,e,void 0,t),t.currentTarget=null}function p_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;n0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;n0(r,a,u),s=l}}}if(Hu)throw t=vh,Hu=!1,vh=null,t}function bt(t,e){var n=e[bh];n===void 0&&(n=e[bh]=new Set);var i=t+"__bubble";n.has(i)||(m_(e,t,2,!1),n.add(i))}function tf(t,e,n){var i=0;e&&(i|=4),m_(n,t,i,e)}var Ml="_reactListening"+Math.random().toString(36).slice(2);function Fa(t){if(!t[Ml]){t[Ml]=!0,Sv.forEach(function(n){n!=="selectionchange"&&(pS.has(n)||tf(n,!1,t),tf(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ml]||(e[Ml]=!0,tf("selectionchange",!1,e))}}function m_(t,e,n,i){switch(Qv(e)){case 1:var r=RM;break;case 4:r=CM;break;default:r=rp}n=r.bind(null,e,n,t),r=void 0,!gh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function nf(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=as(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}zv(function(){var u=s,f=ep(n),h=[];e:{var c=d_.get(t);if(c!==void 0){var g=op,x=t;switch(t){case"keypress":if(Su(n)===0)break e;case"keydown":case"keyup":g=WM;break;case"focusin":x="focus",g=Zc;break;case"focusout":x="blur",g=Zc;break;case"beforeblur":case"afterblur":g=Zc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=Wm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=NM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=YM;break;case u_:case c_:case f_:g=UM;break;case h_:g=ZM;break;case"scroll":g=PM;break;case"wheel":g=JM;break;case"copy":case"cut":case"paste":g=OM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=qm}var w=(e&4)!==0,_=!w&&t==="scroll",d=w?c!==null?c+"Capture":null:c;w=[];for(var p=u,v;p!==null;){v=p;var M=v.stateNode;if(v.tag===5&&M!==null&&(v=M,d!==null&&(M=Pa(p,d),M!=null&&w.push(Oa(p,M,v)))),_)break;p=p.return}0<w.length&&(c=new g(c,x,null,n,f),h.push({event:c,listeners:w}))}}if(!(e&7)){e:{if(c=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",c&&n!==ph&&(x=n.relatedTarget||n.fromElement)&&(as(x)||x[pr]))break e;if((g||c)&&(c=f.window===f?f:(c=f.ownerDocument)?c.defaultView||c.parentWindow:window,g?(x=n.relatedTarget||n.toElement,g=u,x=x?as(x):null,x!==null&&(_=Ts(x),x!==_||x.tag!==5&&x.tag!==6)&&(x=null)):(g=null,x=u),g!==x)){if(w=Wm,M="onMouseLeave",d="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(w=qm,M="onPointerLeave",d="onPointerEnter",p="pointer"),_=g==null?c:Js(g),v=x==null?c:Js(x),c=new w(M,p+"leave",g,n,f),c.target=_,c.relatedTarget=v,M=null,as(f)===u&&(w=new w(d,p+"enter",x,n,f),w.target=v,w.relatedTarget=_,M=w),_=M,g&&x)t:{for(w=g,d=x,p=0,v=w;v;v=Cs(v))p++;for(v=0,M=d;M;M=Cs(M))v++;for(;0<p-v;)w=Cs(w),p--;for(;0<v-p;)d=Cs(d),v--;for(;p--;){if(w===d||d!==null&&w===d.alternate)break t;w=Cs(w),d=Cs(d)}w=null}else w=null;g!==null&&i0(h,c,g,w,!1),x!==null&&_!==null&&i0(h,_,x,w,!0)}}e:{if(c=u?Js(u):window,g=c.nodeName&&c.nodeName.toLowerCase(),g==="select"||g==="input"&&c.type==="file")var E=rS;else if(Zm(c))if(r_)E=lS;else{E=oS;var S=sS}else(g=c.nodeName)&&g.toLowerCase()==="input"&&(c.type==="checkbox"||c.type==="radio")&&(E=aS);if(E&&(E=E(t,u))){i_(h,E,n,f);break e}S&&S(t,c,u),t==="focusout"&&(S=c._wrapperState)&&S.controlled&&c.type==="number"&&uh(c,"number",c.value)}switch(S=u?Js(u):window,t){case"focusin":(Zm(S)||S.contentEditable==="true")&&(Zs=S,Mh=u,xa=null);break;case"focusout":xa=Mh=Zs=null;break;case"mousedown":Sh=!0;break;case"contextmenu":case"mouseup":case"dragend":Sh=!1,e0(h,n,f);break;case"selectionchange":if(fS)break;case"keydown":case"keyup":e0(h,n,f)}var m;if(lp)e:{switch(t){case"compositionstart":var y="onCompositionStart";break e;case"compositionend":y="onCompositionEnd";break e;case"compositionupdate":y="onCompositionUpdate";break e}y=void 0}else $s?t_(t,n)&&(y="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(y="onCompositionStart");y&&(e_&&n.locale!=="ko"&&($s||y!=="onCompositionStart"?y==="onCompositionEnd"&&$s&&(m=jv()):(Nr=f,sp="value"in Nr?Nr.value:Nr.textContent,$s=!0)),S=qu(u,y),0<S.length&&(y=new Xm(y,t,null,n,f),h.push({event:y,listeners:S}),m?y.data=m:(m=n_(n),m!==null&&(y.data=m)))),(m=jM?eS(t,n):tS(t,n))&&(u=qu(u,"onBeforeInput"),0<u.length&&(f=new Xm("onBeforeInput","beforeinput",null,n,f),h.push({event:f,listeners:u}),f.data=m))}p_(h,e)})}function Oa(t,e,n){return{instance:t,listener:e,currentTarget:n}}function qu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Pa(t,n),s!=null&&i.unshift(Oa(t,s,r)),s=Pa(t,e),s!=null&&i.push(Oa(t,s,r))),t=t.return}return i}function Cs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function i0(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Pa(n,s),l!=null&&o.unshift(Oa(n,l,a))):r||(l=Pa(n,s),l!=null&&o.push(Oa(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var mS=/\r\n?/g,gS=/\u0000|\uFFFD/g;function r0(t){return(typeof t=="string"?t:""+t).replace(mS,`
`).replace(gS,"")}function Sl(t,e,n){if(e=r0(e),r0(t)!==e&&n)throw Error(xe(425))}function Yu(){}var wh=null,Eh=null;function Th(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ah=typeof setTimeout=="function"?setTimeout:void 0,vS=typeof clearTimeout=="function"?clearTimeout:void 0,s0=typeof Promise=="function"?Promise:void 0,_S=typeof queueMicrotask=="function"?queueMicrotask:typeof s0<"u"?function(t){return s0.resolve(null).then(t).catch(xS)}:Ah;function xS(t){setTimeout(function(){throw t})}function rf(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Ia(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Ia(e)}function zr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function o0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Do=Math.random().toString(36).slice(2),Bi="__reactFiber$"+Do,za="__reactProps$"+Do,pr="__reactContainer$"+Do,bh="__reactEvents$"+Do,yS="__reactListeners$"+Do,MS="__reactHandles$"+Do;function as(t){var e=t[Bi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[pr]||n[Bi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=o0(t);t!==null;){if(n=t[Bi])return n;t=o0(t)}return e}t=n,n=t.parentNode}return null}function rl(t){return t=t[Bi]||t[pr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Js(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(xe(33))}function yc(t){return t[za]||null}var Rh=[],Qs=-1;function Yr(t){return{current:t}}function Pt(t){0>Qs||(t.current=Rh[Qs],Rh[Qs]=null,Qs--)}function Et(t,e){Qs++,Rh[Qs]=t.current,t.current=e}var Wr={},Cn=Yr(Wr),Vn=Yr(!1),ms=Wr;function vo(t,e){var n=t.type.contextTypes;if(!n)return Wr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Wn(t){return t=t.childContextTypes,t!=null}function $u(){Pt(Vn),Pt(Cn)}function a0(t,e,n){if(Cn.current!==Wr)throw Error(xe(168));Et(Cn,e),Et(Vn,n)}function g_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(xe(108,sM(t)||"Unknown",r));return zt({},n,i)}function Zu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Wr,ms=Cn.current,Et(Cn,t),Et(Vn,Vn.current),!0}function l0(t,e,n){var i=t.stateNode;if(!i)throw Error(xe(169));n?(t=g_(t,e,ms),i.__reactInternalMemoizedMergedChildContext=t,Pt(Vn),Pt(Cn),Et(Cn,t)):Pt(Vn),Et(Vn,n)}var rr=null,Mc=!1,sf=!1;function v_(t){rr===null?rr=[t]:rr.push(t)}function SS(t){Mc=!0,v_(t)}function $r(){if(!sf&&rr!==null){sf=!0;var t=0,e=xt;try{var n=rr;for(xt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}rr=null,Mc=!1}catch(r){throw rr!==null&&(rr=rr.slice(t+1)),Gv(tp,$r),r}finally{xt=e,sf=!1}}return null}var js=[],eo=0,Ku=null,Ju=0,li=[],ui=0,gs=null,or=1,ar="";function ss(t,e){js[eo++]=Ju,js[eo++]=Ku,Ku=t,Ju=e}function __(t,e,n){li[ui++]=or,li[ui++]=ar,li[ui++]=gs,gs=t;var i=or;t=ar;var r=32-Pi(i)-1;i&=~(1<<r),n+=1;var s=32-Pi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,or=1<<32-Pi(e)+r|n<<r|i,ar=s+t}else or=1<<s|n<<r|i,ar=t}function cp(t){t.return!==null&&(ss(t,1),__(t,1,0))}function fp(t){for(;t===Ku;)Ku=js[--eo],js[eo]=null,Ju=js[--eo],js[eo]=null;for(;t===gs;)gs=li[--ui],li[ui]=null,ar=li[--ui],li[ui]=null,or=li[--ui],li[ui]=null}var ti=null,ei=null,It=!1,Ei=null;function x_(t,e){var n=ci(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function u0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,ti=t,ei=zr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,ti=t,ei=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=gs!==null?{id:or,overflow:ar}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ci(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,ti=t,ei=null,!0):!1;default:return!1}}function Ch(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ph(t){if(It){var e=ei;if(e){var n=e;if(!u0(t,e)){if(Ch(t))throw Error(xe(418));e=zr(n.nextSibling);var i=ti;e&&u0(t,e)?x_(i,n):(t.flags=t.flags&-4097|2,It=!1,ti=t)}}else{if(Ch(t))throw Error(xe(418));t.flags=t.flags&-4097|2,It=!1,ti=t}}}function c0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;ti=t}function wl(t){if(t!==ti)return!1;if(!It)return c0(t),It=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Th(t.type,t.memoizedProps)),e&&(e=ei)){if(Ch(t))throw y_(),Error(xe(418));for(;e;)x_(t,e),e=zr(e.nextSibling)}if(c0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(xe(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ei=zr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ei=null}}else ei=ti?zr(t.stateNode.nextSibling):null;return!0}function y_(){for(var t=ei;t;)t=zr(t.nextSibling)}function _o(){ei=ti=null,It=!1}function hp(t){Ei===null?Ei=[t]:Ei.push(t)}var wS=vr.ReactCurrentBatchConfig;function Xo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(xe(309));var i=n.stateNode}if(!i)throw Error(xe(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(xe(284));if(!n._owner)throw Error(xe(290,t))}return t}function El(t,e){throw t=Object.prototype.toString.call(e),Error(xe(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function f0(t){var e=t._init;return e(t._payload)}function M_(t){function e(d,p){if(t){var v=d.deletions;v===null?(d.deletions=[p],d.flags|=16):v.push(p)}}function n(d,p){if(!t)return null;for(;p!==null;)e(d,p),p=p.sibling;return null}function i(d,p){for(d=new Map;p!==null;)p.key!==null?d.set(p.key,p):d.set(p.index,p),p=p.sibling;return d}function r(d,p){return d=Gr(d,p),d.index=0,d.sibling=null,d}function s(d,p,v){return d.index=v,t?(v=d.alternate,v!==null?(v=v.index,v<p?(d.flags|=2,p):v):(d.flags|=2,p)):(d.flags|=1048576,p)}function o(d){return t&&d.alternate===null&&(d.flags|=2),d}function a(d,p,v,M){return p===null||p.tag!==6?(p=hf(v,d.mode,M),p.return=d,p):(p=r(p,v),p.return=d,p)}function l(d,p,v,M){var E=v.type;return E===Ys?f(d,p,v.props.children,M,v.key):p!==null&&(p.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ar&&f0(E)===p.type)?(M=r(p,v.props),M.ref=Xo(d,p,v),M.return=d,M):(M=Cu(v.type,v.key,v.props,null,d.mode,M),M.ref=Xo(d,p,v),M.return=d,M)}function u(d,p,v,M){return p===null||p.tag!==4||p.stateNode.containerInfo!==v.containerInfo||p.stateNode.implementation!==v.implementation?(p=df(v,d.mode,M),p.return=d,p):(p=r(p,v.children||[]),p.return=d,p)}function f(d,p,v,M,E){return p===null||p.tag!==7?(p=ds(v,d.mode,M,E),p.return=d,p):(p=r(p,v),p.return=d,p)}function h(d,p,v){if(typeof p=="string"&&p!==""||typeof p=="number")return p=hf(""+p,d.mode,v),p.return=d,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case dl:return v=Cu(p.type,p.key,p.props,null,d.mode,v),v.ref=Xo(d,null,p),v.return=d,v;case qs:return p=df(p,d.mode,v),p.return=d,p;case Ar:var M=p._init;return h(d,M(p._payload),v)}if(aa(p)||Bo(p))return p=ds(p,d.mode,v,null),p.return=d,p;El(d,p)}return null}function c(d,p,v,M){var E=p!==null?p.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return E!==null?null:a(d,p,""+v,M);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case dl:return v.key===E?l(d,p,v,M):null;case qs:return v.key===E?u(d,p,v,M):null;case Ar:return E=v._init,c(d,p,E(v._payload),M)}if(aa(v)||Bo(v))return E!==null?null:f(d,p,v,M,null);El(d,v)}return null}function g(d,p,v,M,E){if(typeof M=="string"&&M!==""||typeof M=="number")return d=d.get(v)||null,a(p,d,""+M,E);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case dl:return d=d.get(M.key===null?v:M.key)||null,l(p,d,M,E);case qs:return d=d.get(M.key===null?v:M.key)||null,u(p,d,M,E);case Ar:var S=M._init;return g(d,p,v,S(M._payload),E)}if(aa(M)||Bo(M))return d=d.get(v)||null,f(p,d,M,E,null);El(p,M)}return null}function x(d,p,v,M){for(var E=null,S=null,m=p,y=p=0,R=null;m!==null&&y<v.length;y++){m.index>y?(R=m,m=null):R=m.sibling;var T=c(d,m,v[y],M);if(T===null){m===null&&(m=R);break}t&&m&&T.alternate===null&&e(d,m),p=s(T,p,y),S===null?E=T:S.sibling=T,S=T,m=R}if(y===v.length)return n(d,m),It&&ss(d,y),E;if(m===null){for(;y<v.length;y++)m=h(d,v[y],M),m!==null&&(p=s(m,p,y),S===null?E=m:S.sibling=m,S=m);return It&&ss(d,y),E}for(m=i(d,m);y<v.length;y++)R=g(m,d,y,v[y],M),R!==null&&(t&&R.alternate!==null&&m.delete(R.key===null?y:R.key),p=s(R,p,y),S===null?E=R:S.sibling=R,S=R);return t&&m.forEach(function(b){return e(d,b)}),It&&ss(d,y),E}function w(d,p,v,M){var E=Bo(v);if(typeof E!="function")throw Error(xe(150));if(v=E.call(v),v==null)throw Error(xe(151));for(var S=E=null,m=p,y=p=0,R=null,T=v.next();m!==null&&!T.done;y++,T=v.next()){m.index>y?(R=m,m=null):R=m.sibling;var b=c(d,m,T.value,M);if(b===null){m===null&&(m=R);break}t&&m&&b.alternate===null&&e(d,m),p=s(b,p,y),S===null?E=b:S.sibling=b,S=b,m=R}if(T.done)return n(d,m),It&&ss(d,y),E;if(m===null){for(;!T.done;y++,T=v.next())T=h(d,T.value,M),T!==null&&(p=s(T,p,y),S===null?E=T:S.sibling=T,S=T);return It&&ss(d,y),E}for(m=i(d,m);!T.done;y++,T=v.next())T=g(m,d,y,T.value,M),T!==null&&(t&&T.alternate!==null&&m.delete(T.key===null?y:T.key),p=s(T,p,y),S===null?E=T:S.sibling=T,S=T);return t&&m.forEach(function(P){return e(d,P)}),It&&ss(d,y),E}function _(d,p,v,M){if(typeof v=="object"&&v!==null&&v.type===Ys&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case dl:e:{for(var E=v.key,S=p;S!==null;){if(S.key===E){if(E=v.type,E===Ys){if(S.tag===7){n(d,S.sibling),p=r(S,v.props.children),p.return=d,d=p;break e}}else if(S.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ar&&f0(E)===S.type){n(d,S.sibling),p=r(S,v.props),p.ref=Xo(d,S,v),p.return=d,d=p;break e}n(d,S);break}else e(d,S);S=S.sibling}v.type===Ys?(p=ds(v.props.children,d.mode,M,v.key),p.return=d,d=p):(M=Cu(v.type,v.key,v.props,null,d.mode,M),M.ref=Xo(d,p,v),M.return=d,d=M)}return o(d);case qs:e:{for(S=v.key;p!==null;){if(p.key===S)if(p.tag===4&&p.stateNode.containerInfo===v.containerInfo&&p.stateNode.implementation===v.implementation){n(d,p.sibling),p=r(p,v.children||[]),p.return=d,d=p;break e}else{n(d,p);break}else e(d,p);p=p.sibling}p=df(v,d.mode,M),p.return=d,d=p}return o(d);case Ar:return S=v._init,_(d,p,S(v._payload),M)}if(aa(v))return x(d,p,v,M);if(Bo(v))return w(d,p,v,M);El(d,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,p!==null&&p.tag===6?(n(d,p.sibling),p=r(p,v),p.return=d,d=p):(n(d,p),p=hf(v,d.mode,M),p.return=d,d=p),o(d)):n(d,p)}return _}var xo=M_(!0),S_=M_(!1),Qu=Yr(null),ju=null,to=null,dp=null;function pp(){dp=to=ju=null}function mp(t){var e=Qu.current;Pt(Qu),t._currentValue=e}function Lh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function co(t,e){ju=t,dp=to=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Gn=!0),t.firstContext=null)}function di(t){var e=t._currentValue;if(dp!==t)if(t={context:t,memoizedValue:e,next:null},to===null){if(ju===null)throw Error(xe(308));to=t,ju.dependencies={lanes:0,firstContext:t}}else to=to.next=t;return e}var ls=null;function gp(t){ls===null?ls=[t]:ls.push(t)}function w_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,gp(e)):(n.next=r.next,r.next=n),e.interleaved=n,mr(t,i)}function mr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var br=!1;function vp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function E_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function cr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function kr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ft&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,mr(t,n)}return r=i.interleaved,r===null?(e.next=e,gp(i)):(e.next=r.next,r.next=e),i.interleaved=e,mr(t,n)}function wu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,np(t,n)}}function h0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function ec(t,e,n,i){var r=t.updateQueue;br=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var f=t.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=u:a.next=u,f.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,f=u=l=null,a=s;do{var c=a.lane,g=a.eventTime;if((i&c)===c){f!==null&&(f=f.next={eventTime:g,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var x=t,w=a;switch(c=e,g=n,w.tag){case 1:if(x=w.payload,typeof x=="function"){h=x.call(g,h,c);break e}h=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=w.payload,c=typeof x=="function"?x.call(g,h,c):x,c==null)break e;h=zt({},h,c);break e;case 2:br=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,c=r.effects,c===null?r.effects=[a]:c.push(a))}else g={eventTime:g,lane:c,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(u=f=g,l=h):f=f.next=g,o|=c;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;c=a,a=c.next,c.next=null,r.lastBaseUpdate=c,r.shared.pending=null}}while(!0);if(f===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);_s|=o,t.lanes=o,t.memoizedState=h}}function d0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(xe(191,r));r.call(i)}}}var sl={},Xi=Yr(sl),ka=Yr(sl),Ba=Yr(sl);function us(t){if(t===sl)throw Error(xe(174));return t}function _p(t,e){switch(Et(Ba,e),Et(ka,t),Et(Xi,sl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:fh(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=fh(e,t)}Pt(Xi),Et(Xi,e)}function yo(){Pt(Xi),Pt(ka),Pt(Ba)}function T_(t){us(Ba.current);var e=us(Xi.current),n=fh(e,t.type);e!==n&&(Et(ka,t),Et(Xi,n))}function xp(t){ka.current===t&&(Pt(Xi),Pt(ka))}var Ut=Yr(0);function tc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var of=[];function yp(){for(var t=0;t<of.length;t++)of[t]._workInProgressVersionPrimary=null;of.length=0}var Eu=vr.ReactCurrentDispatcher,af=vr.ReactCurrentBatchConfig,vs=0,Ot=null,Kt=null,nn=null,nc=!1,ya=!1,Ha=0,ES=0;function vn(){throw Error(xe(321))}function Mp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ni(t[n],e[n]))return!1;return!0}function Sp(t,e,n,i,r,s){if(vs=s,Ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Eu.current=t===null||t.memoizedState===null?RS:CS,t=n(i,r),ya){s=0;do{if(ya=!1,Ha=0,25<=s)throw Error(xe(301));s+=1,nn=Kt=null,e.updateQueue=null,Eu.current=PS,t=n(i,r)}while(ya)}if(Eu.current=ic,e=Kt!==null&&Kt.next!==null,vs=0,nn=Kt=Ot=null,nc=!1,e)throw Error(xe(300));return t}function wp(){var t=Ha!==0;return Ha=0,t}function Oi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?Ot.memoizedState=nn=t:nn=nn.next=t,nn}function pi(){if(Kt===null){var t=Ot.alternate;t=t!==null?t.memoizedState:null}else t=Kt.next;var e=nn===null?Ot.memoizedState:nn.next;if(e!==null)nn=e,Kt=t;else{if(t===null)throw Error(xe(310));Kt=t,t={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},nn===null?Ot.memoizedState=nn=t:nn=nn.next=t}return nn}function Ga(t,e){return typeof e=="function"?e(t):e}function lf(t){var e=pi(),n=e.queue;if(n===null)throw Error(xe(311));n.lastRenderedReducer=t;var i=Kt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var f=u.lane;if((vs&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var h={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Ot.lanes|=f,_s|=f}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ni(i,e.memoizedState)||(Gn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ot.lanes|=s,_s|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function uf(t){var e=pi(),n=e.queue;if(n===null)throw Error(xe(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Ni(s,e.memoizedState)||(Gn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function A_(){}function b_(t,e){var n=Ot,i=pi(),r=e(),s=!Ni(i.memoizedState,r);if(s&&(i.memoizedState=r,Gn=!0),i=i.queue,Ep(P_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||nn!==null&&nn.memoizedState.tag&1){if(n.flags|=2048,Va(9,C_.bind(null,n,i,r,e),void 0,null),rn===null)throw Error(xe(349));vs&30||R_(n,e,r)}return r}function R_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function C_(t,e,n,i){e.value=n,e.getSnapshot=i,L_(e)&&N_(t)}function P_(t,e,n){return n(function(){L_(e)&&N_(t)})}function L_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ni(t,n)}catch{return!0}}function N_(t){var e=mr(t,1);e!==null&&Li(e,t,1,-1)}function p0(t){var e=Oi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:t},e.queue=t,t=t.dispatch=bS.bind(null,Ot,t),[e.memoizedState,t]}function Va(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function I_(){return pi().memoizedState}function Tu(t,e,n,i){var r=Oi();Ot.flags|=t,r.memoizedState=Va(1|e,n,void 0,i===void 0?null:i)}function Sc(t,e,n,i){var r=pi();i=i===void 0?null:i;var s=void 0;if(Kt!==null){var o=Kt.memoizedState;if(s=o.destroy,i!==null&&Mp(i,o.deps)){r.memoizedState=Va(e,n,s,i);return}}Ot.flags|=t,r.memoizedState=Va(1|e,n,s,i)}function m0(t,e){return Tu(8390656,8,t,e)}function Ep(t,e){return Sc(2048,8,t,e)}function D_(t,e){return Sc(4,2,t,e)}function U_(t,e){return Sc(4,4,t,e)}function F_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function O_(t,e,n){return n=n!=null?n.concat([t]):null,Sc(4,4,F_.bind(null,e,t),n)}function Tp(){}function z_(t,e){var n=pi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Mp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function k_(t,e){var n=pi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Mp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function B_(t,e,n){return vs&21?(Ni(n,e)||(n=Xv(),Ot.lanes|=n,_s|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Gn=!0),t.memoizedState=n)}function TS(t,e){var n=xt;xt=n!==0&&4>n?n:4,t(!0);var i=af.transition;af.transition={};try{t(!1),e()}finally{xt=n,af.transition=i}}function H_(){return pi().memoizedState}function AS(t,e,n){var i=Hr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},G_(t))V_(e,n);else if(n=w_(t,e,n,i),n!==null){var r=Fn();Li(n,t,i,r),W_(n,e,i)}}function bS(t,e,n){var i=Hr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(G_(t))V_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Ni(a,o)){var l=e.interleaved;l===null?(r.next=r,gp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=w_(t,e,r,i),n!==null&&(r=Fn(),Li(n,t,i,r),W_(n,e,i))}}function G_(t){var e=t.alternate;return t===Ot||e!==null&&e===Ot}function V_(t,e){ya=nc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function W_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,np(t,n)}}var ic={readContext:di,useCallback:vn,useContext:vn,useEffect:vn,useImperativeHandle:vn,useInsertionEffect:vn,useLayoutEffect:vn,useMemo:vn,useReducer:vn,useRef:vn,useState:vn,useDebugValue:vn,useDeferredValue:vn,useTransition:vn,useMutableSource:vn,useSyncExternalStore:vn,useId:vn,unstable_isNewReconciler:!1},RS={readContext:di,useCallback:function(t,e){return Oi().memoizedState=[t,e===void 0?null:e],t},useContext:di,useEffect:m0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Tu(4194308,4,F_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Tu(4194308,4,t,e)},useInsertionEffect:function(t,e){return Tu(4,2,t,e)},useMemo:function(t,e){var n=Oi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Oi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=AS.bind(null,Ot,t),[i.memoizedState,t]},useRef:function(t){var e=Oi();return t={current:t},e.memoizedState=t},useState:p0,useDebugValue:Tp,useDeferredValue:function(t){return Oi().memoizedState=t},useTransition:function(){var t=p0(!1),e=t[0];return t=TS.bind(null,t[1]),Oi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ot,r=Oi();if(It){if(n===void 0)throw Error(xe(407));n=n()}else{if(n=e(),rn===null)throw Error(xe(349));vs&30||R_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,m0(P_.bind(null,i,s,t),[t]),i.flags|=2048,Va(9,C_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Oi(),e=rn.identifierPrefix;if(It){var n=ar,i=or;n=(i&~(1<<32-Pi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ha++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=ES++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},CS={readContext:di,useCallback:z_,useContext:di,useEffect:Ep,useImperativeHandle:O_,useInsertionEffect:D_,useLayoutEffect:U_,useMemo:k_,useReducer:lf,useRef:I_,useState:function(){return lf(Ga)},useDebugValue:Tp,useDeferredValue:function(t){var e=pi();return B_(e,Kt.memoizedState,t)},useTransition:function(){var t=lf(Ga)[0],e=pi().memoizedState;return[t,e]},useMutableSource:A_,useSyncExternalStore:b_,useId:H_,unstable_isNewReconciler:!1},PS={readContext:di,useCallback:z_,useContext:di,useEffect:Ep,useImperativeHandle:O_,useInsertionEffect:D_,useLayoutEffect:U_,useMemo:k_,useReducer:uf,useRef:I_,useState:function(){return uf(Ga)},useDebugValue:Tp,useDeferredValue:function(t){var e=pi();return Kt===null?e.memoizedState=t:B_(e,Kt.memoizedState,t)},useTransition:function(){var t=uf(Ga)[0],e=pi().memoizedState;return[t,e]},useMutableSource:A_,useSyncExternalStore:b_,useId:H_,unstable_isNewReconciler:!1};function Si(t,e){if(t&&t.defaultProps){e=zt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Nh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:zt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var wc={isMounted:function(t){return(t=t._reactInternals)?Ts(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Fn(),r=Hr(t),s=cr(i,r);s.payload=e,n!=null&&(s.callback=n),e=kr(t,s,r),e!==null&&(Li(e,t,r,i),wu(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Fn(),r=Hr(t),s=cr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=kr(t,s,r),e!==null&&(Li(e,t,r,i),wu(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Fn(),i=Hr(t),r=cr(n,i);r.tag=2,e!=null&&(r.callback=e),e=kr(t,r,i),e!==null&&(Li(e,t,i,n),wu(e,t,i))}};function g0(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ua(n,i)||!Ua(r,s):!0}function X_(t,e,n){var i=!1,r=Wr,s=e.contextType;return typeof s=="object"&&s!==null?s=di(s):(r=Wn(e)?ms:Cn.current,i=e.contextTypes,s=(i=i!=null)?vo(t,r):Wr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=wc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function v0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&wc.enqueueReplaceState(e,e.state,null)}function Ih(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},vp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=di(s):(s=Wn(e)?ms:Cn.current,r.context=vo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Nh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&wc.enqueueReplaceState(r,r.state,null),ec(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Mo(t,e){try{var n="",i=e;do n+=rM(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function cf(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Dh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var LS=typeof WeakMap=="function"?WeakMap:Map;function q_(t,e,n){n=cr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){sc||(sc=!0,Wh=i),Dh(t,e)},n}function Y_(t,e,n){n=cr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Dh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Dh(t,e),typeof i!="function"&&(Br===null?Br=new Set([this]):Br.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function _0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new LS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=XS.bind(null,t,e,n),e.then(t,t))}function x0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function y0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=cr(-1,1),e.tag=2,kr(n,e,1))),n.lanes|=1),t)}var NS=vr.ReactCurrentOwner,Gn=!1;function Dn(t,e,n,i){e.child=t===null?S_(e,null,n,i):xo(e,t.child,n,i)}function M0(t,e,n,i,r){n=n.render;var s=e.ref;return co(e,r),i=Sp(t,e,n,i,s,r),n=wp(),t!==null&&!Gn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,gr(t,e,r)):(It&&n&&cp(e),e.flags|=1,Dn(t,e,i,r),e.child)}function S0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Ip(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,$_(t,e,s,i,r)):(t=Cu(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Ua,n(o,i)&&t.ref===e.ref)return gr(t,e,r)}return e.flags|=1,t=Gr(s,i),t.ref=e.ref,t.return=e,e.child=t}function $_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Ua(s,i)&&t.ref===e.ref)if(Gn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Gn=!0);else return e.lanes=t.lanes,gr(t,e,r)}return Uh(t,e,n,i,r)}function Z_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Et(io,Kn),Kn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Et(io,Kn),Kn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Et(io,Kn),Kn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Et(io,Kn),Kn|=i;return Dn(t,e,r,n),e.child}function K_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Uh(t,e,n,i,r){var s=Wn(n)?ms:Cn.current;return s=vo(e,s),co(e,r),n=Sp(t,e,n,i,s,r),i=wp(),t!==null&&!Gn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,gr(t,e,r)):(It&&i&&cp(e),e.flags|=1,Dn(t,e,n,r),e.child)}function w0(t,e,n,i,r){if(Wn(n)){var s=!0;Zu(e)}else s=!1;if(co(e,r),e.stateNode===null)Au(t,e),X_(e,n,i),Ih(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=di(u):(u=Wn(n)?ms:Cn.current,u=vo(e,u));var f=n.getDerivedStateFromProps,h=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&v0(e,o,i,u),br=!1;var c=e.memoizedState;o.state=c,ec(e,i,o,r),l=e.memoizedState,a!==i||c!==l||Vn.current||br?(typeof f=="function"&&(Nh(e,n,f,i),l=e.memoizedState),(a=br||g0(e,n,a,i,c,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,E_(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:Si(e.type,a),o.props=u,h=e.pendingProps,c=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=di(l):(l=Wn(n)?ms:Cn.current,l=vo(e,l));var g=n.getDerivedStateFromProps;(f=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||c!==l)&&v0(e,o,i,l),br=!1,c=e.memoizedState,o.state=c,ec(e,i,o,r);var x=e.memoizedState;a!==h||c!==x||Vn.current||br?(typeof g=="function"&&(Nh(e,n,g,i),x=e.memoizedState),(u=br||g0(e,n,u,i,c,x,l)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,x,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,x,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=x),o.props=i,o.state=x,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),i=!1)}return Fh(t,e,n,i,s,r)}function Fh(t,e,n,i,r,s){K_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&l0(e,n,!1),gr(t,e,s);i=e.stateNode,NS.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=xo(e,t.child,null,s),e.child=xo(e,null,a,s)):Dn(t,e,a,s),e.memoizedState=i.state,r&&l0(e,n,!0),e.child}function J_(t){var e=t.stateNode;e.pendingContext?a0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&a0(t,e.context,!1),_p(t,e.containerInfo)}function E0(t,e,n,i,r){return _o(),hp(r),e.flags|=256,Dn(t,e,n,i),e.child}var Oh={dehydrated:null,treeContext:null,retryLane:0};function zh(t){return{baseLanes:t,cachePool:null,transitions:null}}function Q_(t,e,n){var i=e.pendingProps,r=Ut.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Et(Ut,r&1),t===null)return Ph(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Ac(o,i,0,null),t=ds(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=zh(n),e.memoizedState=Oh,t):Ap(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return IS(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Gr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Gr(a,s):(s=ds(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?zh(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Oh,i}return s=t.child,t=s.sibling,i=Gr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Ap(t,e){return e=Ac({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Tl(t,e,n,i){return i!==null&&hp(i),xo(e,t.child,null,n),t=Ap(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function IS(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=cf(Error(xe(422))),Tl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Ac({mode:"visible",children:i.children},r,0,null),s=ds(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&xo(e,t.child,null,o),e.child.memoizedState=zh(o),e.memoizedState=Oh,s);if(!(e.mode&1))return Tl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(xe(419)),i=cf(s,i,void 0),Tl(t,e,o,i)}if(a=(o&t.childLanes)!==0,Gn||a){if(i=rn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,mr(t,r),Li(i,t,r,-1))}return Np(),i=cf(Error(xe(421))),Tl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=qS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ei=zr(r.nextSibling),ti=e,It=!0,Ei=null,t!==null&&(li[ui++]=or,li[ui++]=ar,li[ui++]=gs,or=t.id,ar=t.overflow,gs=e),e=Ap(e,i.children),e.flags|=4096,e)}function T0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Lh(t.return,e,n)}function ff(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function j_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Dn(t,e,i.children,n),i=Ut.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&T0(t,n,e);else if(t.tag===19)T0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Et(Ut,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&tc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),ff(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&tc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}ff(e,!0,n,null,s);break;case"together":ff(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Au(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function gr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),_s|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(xe(153));if(e.child!==null){for(t=e.child,n=Gr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Gr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function DS(t,e,n){switch(e.tag){case 3:J_(e),_o();break;case 5:T_(e);break;case 1:Wn(e.type)&&Zu(e);break;case 4:_p(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Et(Qu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Et(Ut,Ut.current&1),e.flags|=128,null):n&e.child.childLanes?Q_(t,e,n):(Et(Ut,Ut.current&1),t=gr(t,e,n),t!==null?t.sibling:null);Et(Ut,Ut.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return j_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Et(Ut,Ut.current),i)break;return null;case 22:case 23:return e.lanes=0,Z_(t,e,n)}return gr(t,e,n)}var ex,kh,tx,nx;ex=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};kh=function(){};tx=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,us(Xi.current);var s=null;switch(n){case"input":r=ah(t,r),i=ah(t,i),s=[];break;case"select":r=zt({},r,{value:void 0}),i=zt({},i,{value:void 0}),s=[];break;case"textarea":r=ch(t,r),i=ch(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Yu)}hh(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ra.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ra.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&bt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};nx=function(t,e,n,i){n!==i&&(e.flags|=4)};function qo(t,e){if(!It)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function _n(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function US(t,e,n){var i=e.pendingProps;switch(fp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _n(e),null;case 1:return Wn(e.type)&&$u(),_n(e),null;case 3:return i=e.stateNode,yo(),Pt(Vn),Pt(Cn),yp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(wl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ei!==null&&(Yh(Ei),Ei=null))),kh(t,e),_n(e),null;case 5:xp(e);var r=us(Ba.current);if(n=e.type,t!==null&&e.stateNode!=null)tx(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(xe(166));return _n(e),null}if(t=us(Xi.current),wl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Bi]=e,i[za]=s,t=(e.mode&1)!==0,n){case"dialog":bt("cancel",i),bt("close",i);break;case"iframe":case"object":case"embed":bt("load",i);break;case"video":case"audio":for(r=0;r<ua.length;r++)bt(ua[r],i);break;case"source":bt("error",i);break;case"img":case"image":case"link":bt("error",i),bt("load",i);break;case"details":bt("toggle",i);break;case"input":Dm(i,s),bt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},bt("invalid",i);break;case"textarea":Fm(i,s),bt("invalid",i)}hh(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Sl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Sl(i.textContent,a,t),r=["children",""+a]):Ra.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&bt("scroll",i)}switch(n){case"input":pl(i),Um(i,s,!0);break;case"textarea":pl(i),Om(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Yu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Pv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Bi]=e,t[za]=i,ex(t,e,!1,!1),e.stateNode=t;e:{switch(o=dh(n,i),n){case"dialog":bt("cancel",t),bt("close",t),r=i;break;case"iframe":case"object":case"embed":bt("load",t),r=i;break;case"video":case"audio":for(r=0;r<ua.length;r++)bt(ua[r],t);r=i;break;case"source":bt("error",t),r=i;break;case"img":case"image":case"link":bt("error",t),bt("load",t),r=i;break;case"details":bt("toggle",t),r=i;break;case"input":Dm(t,i),r=ah(t,i),bt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=zt({},i,{value:void 0}),bt("invalid",t);break;case"textarea":Fm(t,i),r=ch(t,i),bt("invalid",t);break;default:r=i}hh(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Iv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Lv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ca(t,l):typeof l=="number"&&Ca(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ra.hasOwnProperty(s)?l!=null&&s==="onScroll"&&bt("scroll",t):l!=null&&Kd(t,s,l,o))}switch(n){case"input":pl(t),Um(t,i,!1);break;case"textarea":pl(t),Om(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Vr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?oo(t,!!i.multiple,s,!1):i.defaultValue!=null&&oo(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Yu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return _n(e),null;case 6:if(t&&e.stateNode!=null)nx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(xe(166));if(n=us(Ba.current),us(Xi.current),wl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Bi]=e,(s=i.nodeValue!==n)&&(t=ti,t!==null))switch(t.tag){case 3:Sl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Sl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Bi]=e,e.stateNode=i}return _n(e),null;case 13:if(Pt(Ut),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(It&&ei!==null&&e.mode&1&&!(e.flags&128))y_(),_o(),e.flags|=98560,s=!1;else if(s=wl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(xe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(xe(317));s[Bi]=e}else _o(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;_n(e),s=!1}else Ei!==null&&(Yh(Ei),Ei=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ut.current&1?Jt===0&&(Jt=3):Np())),e.updateQueue!==null&&(e.flags|=4),_n(e),null);case 4:return yo(),kh(t,e),t===null&&Fa(e.stateNode.containerInfo),_n(e),null;case 10:return mp(e.type._context),_n(e),null;case 17:return Wn(e.type)&&$u(),_n(e),null;case 19:if(Pt(Ut),s=e.memoizedState,s===null)return _n(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)qo(s,!1);else{if(Jt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=tc(t),o!==null){for(e.flags|=128,qo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Et(Ut,Ut.current&1|2),e.child}t=t.sibling}s.tail!==null&&Ht()>So&&(e.flags|=128,i=!0,qo(s,!1),e.lanes=4194304)}else{if(!i)if(t=tc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),qo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!It)return _n(e),null}else 2*Ht()-s.renderingStartTime>So&&n!==1073741824&&(e.flags|=128,i=!0,qo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ht(),e.sibling=null,n=Ut.current,Et(Ut,i?n&1|2:n&1),e):(_n(e),null);case 22:case 23:return Lp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Kn&1073741824&&(_n(e),e.subtreeFlags&6&&(e.flags|=8192)):_n(e),null;case 24:return null;case 25:return null}throw Error(xe(156,e.tag))}function FS(t,e){switch(fp(e),e.tag){case 1:return Wn(e.type)&&$u(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return yo(),Pt(Vn),Pt(Cn),yp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return xp(e),null;case 13:if(Pt(Ut),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(xe(340));_o()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Pt(Ut),null;case 4:return yo(),null;case 10:return mp(e.type._context),null;case 22:case 23:return Lp(),null;case 24:return null;default:return null}}var Al=!1,Mn=!1,OS=typeof WeakSet=="function"?WeakSet:Set,Ie=null;function no(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){kt(t,e,i)}else n.current=null}function Bh(t,e,n){try{n()}catch(i){kt(t,e,i)}}var A0=!1;function zS(t,e){if(wh=Wu,t=a_(),up(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,f=0,h=t,c=null;t:for(;;){for(var g;h!==n||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(g=h.firstChild)!==null;)c=h,h=g;for(;;){if(h===t)break t;if(c===n&&++u===r&&(a=o),c===s&&++f===i&&(l=o),(g=h.nextSibling)!==null)break;h=c,c=h.parentNode}h=g}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Eh={focusedElem:t,selectionRange:n},Wu=!1,Ie=e;Ie!==null;)if(e=Ie,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ie=t;else for(;Ie!==null;){e=Ie;try{var x=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var w=x.memoizedProps,_=x.memoizedState,d=e.stateNode,p=d.getSnapshotBeforeUpdate(e.elementType===e.type?w:Si(e.type,w),_);d.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var v=e.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(xe(163))}}catch(M){kt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Ie=t;break}Ie=e.return}return x=A0,A0=!1,x}function Ma(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Bh(e,n,s)}r=r.next}while(r!==i)}}function Ec(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Hh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function ix(t){var e=t.alternate;e!==null&&(t.alternate=null,ix(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Bi],delete e[za],delete e[bh],delete e[yS],delete e[MS])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function rx(t){return t.tag===5||t.tag===3||t.tag===4}function b0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||rx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Gh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Yu));else if(i!==4&&(t=t.child,t!==null))for(Gh(t,e,n),t=t.sibling;t!==null;)Gh(t,e,n),t=t.sibling}function Vh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Vh(t,e,n),t=t.sibling;t!==null;)Vh(t,e,n),t=t.sibling}var an=null,wi=!1;function yr(t,e,n){for(n=n.child;n!==null;)sx(t,e,n),n=n.sibling}function sx(t,e,n){if(Wi&&typeof Wi.onCommitFiberUnmount=="function")try{Wi.onCommitFiberUnmount(gc,n)}catch{}switch(n.tag){case 5:Mn||no(n,e);case 6:var i=an,r=wi;an=null,yr(t,e,n),an=i,wi=r,an!==null&&(wi?(t=an,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):an.removeChild(n.stateNode));break;case 18:an!==null&&(wi?(t=an,n=n.stateNode,t.nodeType===8?rf(t.parentNode,n):t.nodeType===1&&rf(t,n),Ia(t)):rf(an,n.stateNode));break;case 4:i=an,r=wi,an=n.stateNode.containerInfo,wi=!0,yr(t,e,n),an=i,wi=r;break;case 0:case 11:case 14:case 15:if(!Mn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Bh(n,e,o),r=r.next}while(r!==i)}yr(t,e,n);break;case 1:if(!Mn&&(no(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){kt(n,e,a)}yr(t,e,n);break;case 21:yr(t,e,n);break;case 22:n.mode&1?(Mn=(i=Mn)||n.memoizedState!==null,yr(t,e,n),Mn=i):yr(t,e,n);break;default:yr(t,e,n)}}function R0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new OS),e.forEach(function(i){var r=YS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function _i(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:an=a.stateNode,wi=!1;break e;case 3:an=a.stateNode.containerInfo,wi=!0;break e;case 4:an=a.stateNode.containerInfo,wi=!0;break e}a=a.return}if(an===null)throw Error(xe(160));sx(s,o,r),an=null,wi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){kt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)ox(e,t),e=e.sibling}function ox(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(_i(e,t),Di(t),i&4){try{Ma(3,t,t.return),Ec(3,t)}catch(w){kt(t,t.return,w)}try{Ma(5,t,t.return)}catch(w){kt(t,t.return,w)}}break;case 1:_i(e,t),Di(t),i&512&&n!==null&&no(n,n.return);break;case 5:if(_i(e,t),Di(t),i&512&&n!==null&&no(n,n.return),t.flags&32){var r=t.stateNode;try{Ca(r,"")}catch(w){kt(t,t.return,w)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Rv(r,s),dh(a,o);var u=dh(a,s);for(o=0;o<l.length;o+=2){var f=l[o],h=l[o+1];f==="style"?Iv(r,h):f==="dangerouslySetInnerHTML"?Lv(r,h):f==="children"?Ca(r,h):Kd(r,f,h,u)}switch(a){case"input":lh(r,s);break;case"textarea":Cv(r,s);break;case"select":var c=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var g=s.value;g!=null?oo(r,!!s.multiple,g,!1):c!==!!s.multiple&&(s.defaultValue!=null?oo(r,!!s.multiple,s.defaultValue,!0):oo(r,!!s.multiple,s.multiple?[]:"",!1))}r[za]=s}catch(w){kt(t,t.return,w)}}break;case 6:if(_i(e,t),Di(t),i&4){if(t.stateNode===null)throw Error(xe(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(w){kt(t,t.return,w)}}break;case 3:if(_i(e,t),Di(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ia(e.containerInfo)}catch(w){kt(t,t.return,w)}break;case 4:_i(e,t),Di(t);break;case 13:_i(e,t),Di(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Cp=Ht())),i&4&&R0(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(Mn=(u=Mn)||f,_i(e,t),Mn=u):_i(e,t),Di(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!f&&t.mode&1)for(Ie=t,f=t.child;f!==null;){for(h=Ie=f;Ie!==null;){switch(c=Ie,g=c.child,c.tag){case 0:case 11:case 14:case 15:Ma(4,c,c.return);break;case 1:no(c,c.return);var x=c.stateNode;if(typeof x.componentWillUnmount=="function"){i=c,n=c.return;try{e=i,x.props=e.memoizedProps,x.state=e.memoizedState,x.componentWillUnmount()}catch(w){kt(i,n,w)}}break;case 5:no(c,c.return);break;case 22:if(c.memoizedState!==null){P0(h);continue}}g!==null?(g.return=c,Ie=g):P0(h)}f=f.sibling}e:for(f=null,h=t;;){if(h.tag===5){if(f===null){f=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Nv("display",o))}catch(w){kt(t,t.return,w)}}}else if(h.tag===6){if(f===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(w){kt(t,t.return,w)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;f===h&&(f=null),h=h.return}f===h&&(f=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:_i(e,t),Di(t),i&4&&R0(t);break;case 21:break;default:_i(e,t),Di(t)}}function Di(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(rx(n)){var i=n;break e}n=n.return}throw Error(xe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ca(r,""),i.flags&=-33);var s=b0(t);Vh(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=b0(t);Gh(t,a,o);break;default:throw Error(xe(161))}}catch(l){kt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function kS(t,e,n){Ie=t,ax(t)}function ax(t,e,n){for(var i=(t.mode&1)!==0;Ie!==null;){var r=Ie,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Al;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Mn;a=Al;var u=Mn;if(Al=o,(Mn=l)&&!u)for(Ie=r;Ie!==null;)o=Ie,l=o.child,o.tag===22&&o.memoizedState!==null?L0(r):l!==null?(l.return=o,Ie=l):L0(r);for(;s!==null;)Ie=s,ax(s),s=s.sibling;Ie=r,Al=a,Mn=u}C0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ie=s):C0(t)}}function C0(t){for(;Ie!==null;){var e=Ie;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Mn||Ec(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Mn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Si(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&d0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}d0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var h=f.dehydrated;h!==null&&Ia(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(xe(163))}Mn||e.flags&512&&Hh(e)}catch(c){kt(e,e.return,c)}}if(e===t){Ie=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ie=n;break}Ie=e.return}}function P0(t){for(;Ie!==null;){var e=Ie;if(e===t){Ie=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ie=n;break}Ie=e.return}}function L0(t){for(;Ie!==null;){var e=Ie;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Ec(4,e)}catch(l){kt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){kt(e,r,l)}}var s=e.return;try{Hh(e)}catch(l){kt(e,s,l)}break;case 5:var o=e.return;try{Hh(e)}catch(l){kt(e,o,l)}}}catch(l){kt(e,e.return,l)}if(e===t){Ie=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ie=a;break}Ie=e.return}}var BS=Math.ceil,rc=vr.ReactCurrentDispatcher,bp=vr.ReactCurrentOwner,hi=vr.ReactCurrentBatchConfig,ft=0,rn=null,Yt=null,fn=0,Kn=0,io=Yr(0),Jt=0,Wa=null,_s=0,Tc=0,Rp=0,Sa=null,Bn=null,Cp=0,So=1/0,ir=null,sc=!1,Wh=null,Br=null,bl=!1,Ir=null,oc=0,wa=0,Xh=null,bu=-1,Ru=0;function Fn(){return ft&6?Ht():bu!==-1?bu:bu=Ht()}function Hr(t){return t.mode&1?ft&2&&fn!==0?fn&-fn:wS.transition!==null?(Ru===0&&(Ru=Xv()),Ru):(t=xt,t!==0||(t=window.event,t=t===void 0?16:Qv(t.type)),t):1}function Li(t,e,n,i){if(50<wa)throw wa=0,Xh=null,Error(xe(185));nl(t,n,i),(!(ft&2)||t!==rn)&&(t===rn&&(!(ft&2)&&(Tc|=n),Jt===4&&Pr(t,fn)),Xn(t,i),n===1&&ft===0&&!(e.mode&1)&&(So=Ht()+500,Mc&&$r()))}function Xn(t,e){var n=t.callbackNode;wM(t,e);var i=Vu(t,t===rn?fn:0);if(i===0)n!==null&&Bm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Bm(n),e===1)t.tag===0?SS(N0.bind(null,t)):v_(N0.bind(null,t)),_S(function(){!(ft&6)&&$r()}),n=null;else{switch(qv(i)){case 1:n=tp;break;case 4:n=Vv;break;case 16:n=Gu;break;case 536870912:n=Wv;break;default:n=Gu}n=mx(n,lx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function lx(t,e){if(bu=-1,Ru=0,ft&6)throw Error(xe(327));var n=t.callbackNode;if(fo()&&t.callbackNode!==n)return null;var i=Vu(t,t===rn?fn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=ac(t,i);else{e=i;var r=ft;ft|=2;var s=cx();(rn!==t||fn!==e)&&(ir=null,So=Ht()+500,hs(t,e));do try{VS();break}catch(a){ux(t,a)}while(!0);pp(),rc.current=s,ft=r,Yt!==null?e=0:(rn=null,fn=0,e=Jt)}if(e!==0){if(e===2&&(r=_h(t),r!==0&&(i=r,e=qh(t,r))),e===1)throw n=Wa,hs(t,0),Pr(t,i),Xn(t,Ht()),n;if(e===6)Pr(t,i);else{if(r=t.current.alternate,!(i&30)&&!HS(r)&&(e=ac(t,i),e===2&&(s=_h(t),s!==0&&(i=s,e=qh(t,s))),e===1))throw n=Wa,hs(t,0),Pr(t,i),Xn(t,Ht()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(xe(345));case 2:os(t,Bn,ir);break;case 3:if(Pr(t,i),(i&130023424)===i&&(e=Cp+500-Ht(),10<e)){if(Vu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Fn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Ah(os.bind(null,t,Bn,ir),e);break}os(t,Bn,ir);break;case 4:if(Pr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Pi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Ht()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*BS(i/1960))-i,10<i){t.timeoutHandle=Ah(os.bind(null,t,Bn,ir),i);break}os(t,Bn,ir);break;case 5:os(t,Bn,ir);break;default:throw Error(xe(329))}}}return Xn(t,Ht()),t.callbackNode===n?lx.bind(null,t):null}function qh(t,e){var n=Sa;return t.current.memoizedState.isDehydrated&&(hs(t,e).flags|=256),t=ac(t,e),t!==2&&(e=Bn,Bn=n,e!==null&&Yh(e)),t}function Yh(t){Bn===null?Bn=t:Bn.push.apply(Bn,t)}function HS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Ni(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Pr(t,e){for(e&=~Rp,e&=~Tc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Pi(e),i=1<<n;t[n]=-1,e&=~i}}function N0(t){if(ft&6)throw Error(xe(327));fo();var e=Vu(t,0);if(!(e&1))return Xn(t,Ht()),null;var n=ac(t,e);if(t.tag!==0&&n===2){var i=_h(t);i!==0&&(e=i,n=qh(t,i))}if(n===1)throw n=Wa,hs(t,0),Pr(t,e),Xn(t,Ht()),n;if(n===6)throw Error(xe(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,os(t,Bn,ir),Xn(t,Ht()),null}function Pp(t,e){var n=ft;ft|=1;try{return t(e)}finally{ft=n,ft===0&&(So=Ht()+500,Mc&&$r())}}function xs(t){Ir!==null&&Ir.tag===0&&!(ft&6)&&fo();var e=ft;ft|=1;var n=hi.transition,i=xt;try{if(hi.transition=null,xt=1,t)return t()}finally{xt=i,hi.transition=n,ft=e,!(ft&6)&&$r()}}function Lp(){Kn=io.current,Pt(io)}function hs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,vS(n)),Yt!==null)for(n=Yt.return;n!==null;){var i=n;switch(fp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&$u();break;case 3:yo(),Pt(Vn),Pt(Cn),yp();break;case 5:xp(i);break;case 4:yo();break;case 13:Pt(Ut);break;case 19:Pt(Ut);break;case 10:mp(i.type._context);break;case 22:case 23:Lp()}n=n.return}if(rn=t,Yt=t=Gr(t.current,null),fn=Kn=e,Jt=0,Wa=null,Rp=Tc=_s=0,Bn=Sa=null,ls!==null){for(e=0;e<ls.length;e++)if(n=ls[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}ls=null}return t}function ux(t,e){do{var n=Yt;try{if(pp(),Eu.current=ic,nc){for(var i=Ot.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}nc=!1}if(vs=0,nn=Kt=Ot=null,ya=!1,Ha=0,bp.current=null,n===null||n.return===null){Jt=1,Wa=e,Yt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=fn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=a,h=f.tag;if(!(f.mode&1)&&(h===0||h===11||h===15)){var c=f.alternate;c?(f.updateQueue=c.updateQueue,f.memoizedState=c.memoizedState,f.lanes=c.lanes):(f.updateQueue=null,f.memoizedState=null)}var g=x0(o);if(g!==null){g.flags&=-257,y0(g,o,a,s,e),g.mode&1&&_0(s,u,e),e=g,l=u;var x=e.updateQueue;if(x===null){var w=new Set;w.add(l),e.updateQueue=w}else x.add(l);break e}else{if(!(e&1)){_0(s,u,e),Np();break e}l=Error(xe(426))}}else if(It&&a.mode&1){var _=x0(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),y0(_,o,a,s,e),hp(Mo(l,a));break e}}s=l=Mo(l,a),Jt!==4&&(Jt=2),Sa===null?Sa=[s]:Sa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=q_(s,l,e);h0(s,d);break e;case 1:a=l;var p=s.type,v=s.stateNode;if(!(s.flags&128)&&(typeof p.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Br===null||!Br.has(v)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=Y_(s,a,e);h0(s,M);break e}}s=s.return}while(s!==null)}hx(n)}catch(E){e=E,Yt===n&&n!==null&&(Yt=n=n.return);continue}break}while(!0)}function cx(){var t=rc.current;return rc.current=ic,t===null?ic:t}function Np(){(Jt===0||Jt===3||Jt===2)&&(Jt=4),rn===null||!(_s&268435455)&&!(Tc&268435455)||Pr(rn,fn)}function ac(t,e){var n=ft;ft|=2;var i=cx();(rn!==t||fn!==e)&&(ir=null,hs(t,e));do try{GS();break}catch(r){ux(t,r)}while(!0);if(pp(),ft=n,rc.current=i,Yt!==null)throw Error(xe(261));return rn=null,fn=0,Jt}function GS(){for(;Yt!==null;)fx(Yt)}function VS(){for(;Yt!==null&&!pM();)fx(Yt)}function fx(t){var e=px(t.alternate,t,Kn);t.memoizedProps=t.pendingProps,e===null?hx(t):Yt=e,bp.current=null}function hx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=FS(n,e),n!==null){n.flags&=32767,Yt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Jt=6,Yt=null;return}}else if(n=US(n,e,Kn),n!==null){Yt=n;return}if(e=e.sibling,e!==null){Yt=e;return}Yt=e=t}while(e!==null);Jt===0&&(Jt=5)}function os(t,e,n){var i=xt,r=hi.transition;try{hi.transition=null,xt=1,WS(t,e,n,i)}finally{hi.transition=r,xt=i}return null}function WS(t,e,n,i){do fo();while(Ir!==null);if(ft&6)throw Error(xe(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(xe(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(EM(t,s),t===rn&&(Yt=rn=null,fn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||bl||(bl=!0,mx(Gu,function(){return fo(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=hi.transition,hi.transition=null;var o=xt;xt=1;var a=ft;ft|=4,bp.current=null,zS(t,n),ox(n,t),cS(Eh),Wu=!!wh,Eh=wh=null,t.current=n,kS(n),mM(),ft=a,xt=o,hi.transition=s}else t.current=n;if(bl&&(bl=!1,Ir=t,oc=r),s=t.pendingLanes,s===0&&(Br=null),_M(n.stateNode),Xn(t,Ht()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(sc)throw sc=!1,t=Wh,Wh=null,t;return oc&1&&t.tag!==0&&fo(),s=t.pendingLanes,s&1?t===Xh?wa++:(wa=0,Xh=t):wa=0,$r(),null}function fo(){if(Ir!==null){var t=qv(oc),e=hi.transition,n=xt;try{if(hi.transition=null,xt=16>t?16:t,Ir===null)var i=!1;else{if(t=Ir,Ir=null,oc=0,ft&6)throw Error(xe(331));var r=ft;for(ft|=4,Ie=t.current;Ie!==null;){var s=Ie,o=s.child;if(Ie.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Ie=u;Ie!==null;){var f=Ie;switch(f.tag){case 0:case 11:case 15:Ma(8,f,s)}var h=f.child;if(h!==null)h.return=f,Ie=h;else for(;Ie!==null;){f=Ie;var c=f.sibling,g=f.return;if(ix(f),f===u){Ie=null;break}if(c!==null){c.return=g,Ie=c;break}Ie=g}}}var x=s.alternate;if(x!==null){var w=x.child;if(w!==null){x.child=null;do{var _=w.sibling;w.sibling=null,w=_}while(w!==null)}}Ie=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ie=o;else e:for(;Ie!==null;){if(s=Ie,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ma(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Ie=d;break e}Ie=s.return}}var p=t.current;for(Ie=p;Ie!==null;){o=Ie;var v=o.child;if(o.subtreeFlags&2064&&v!==null)v.return=o,Ie=v;else e:for(o=p;Ie!==null;){if(a=Ie,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Ec(9,a)}}catch(E){kt(a,a.return,E)}if(a===o){Ie=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Ie=M;break e}Ie=a.return}}if(ft=r,$r(),Wi&&typeof Wi.onPostCommitFiberRoot=="function")try{Wi.onPostCommitFiberRoot(gc,t)}catch{}i=!0}return i}finally{xt=n,hi.transition=e}}return!1}function I0(t,e,n){e=Mo(n,e),e=q_(t,e,1),t=kr(t,e,1),e=Fn(),t!==null&&(nl(t,1,e),Xn(t,e))}function kt(t,e,n){if(t.tag===3)I0(t,t,n);else for(;e!==null;){if(e.tag===3){I0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Br===null||!Br.has(i))){t=Mo(n,t),t=Y_(e,t,1),e=kr(e,t,1),t=Fn(),e!==null&&(nl(e,1,t),Xn(e,t));break}}e=e.return}}function XS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Fn(),t.pingedLanes|=t.suspendedLanes&n,rn===t&&(fn&n)===n&&(Jt===4||Jt===3&&(fn&130023424)===fn&&500>Ht()-Cp?hs(t,0):Rp|=n),Xn(t,e)}function dx(t,e){e===0&&(t.mode&1?(e=vl,vl<<=1,!(vl&130023424)&&(vl=4194304)):e=1);var n=Fn();t=mr(t,e),t!==null&&(nl(t,e,n),Xn(t,n))}function qS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),dx(t,n)}function YS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(xe(314))}i!==null&&i.delete(e),dx(t,n)}var px;px=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Vn.current)Gn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Gn=!1,DS(t,e,n);Gn=!!(t.flags&131072)}else Gn=!1,It&&e.flags&1048576&&__(e,Ju,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Au(t,e),t=e.pendingProps;var r=vo(e,Cn.current);co(e,n),r=Sp(null,e,i,t,r,n);var s=wp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Wn(i)?(s=!0,Zu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,vp(e),r.updater=wc,e.stateNode=r,r._reactInternals=e,Ih(e,i,t,n),e=Fh(null,e,i,!0,s,n)):(e.tag=0,It&&s&&cp(e),Dn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Au(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=ZS(i),t=Si(i,t),r){case 0:e=Uh(null,e,i,t,n);break e;case 1:e=w0(null,e,i,t,n);break e;case 11:e=M0(null,e,i,t,n);break e;case 14:e=S0(null,e,i,Si(i.type,t),n);break e}throw Error(xe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Si(i,r),Uh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Si(i,r),w0(t,e,i,r,n);case 3:e:{if(J_(e),t===null)throw Error(xe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,E_(t,e),ec(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Mo(Error(xe(423)),e),e=E0(t,e,i,n,r);break e}else if(i!==r){r=Mo(Error(xe(424)),e),e=E0(t,e,i,n,r);break e}else for(ei=zr(e.stateNode.containerInfo.firstChild),ti=e,It=!0,Ei=null,n=S_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(_o(),i===r){e=gr(t,e,n);break e}Dn(t,e,i,n)}e=e.child}return e;case 5:return T_(e),t===null&&Ph(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Th(i,r)?o=null:s!==null&&Th(i,s)&&(e.flags|=32),K_(t,e),Dn(t,e,o,n),e.child;case 6:return t===null&&Ph(e),null;case 13:return Q_(t,e,n);case 4:return _p(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=xo(e,null,i,n):Dn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Si(i,r),M0(t,e,i,r,n);case 7:return Dn(t,e,e.pendingProps,n),e.child;case 8:return Dn(t,e,e.pendingProps.children,n),e.child;case 12:return Dn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Et(Qu,i._currentValue),i._currentValue=o,s!==null)if(Ni(s.value,o)){if(s.children===r.children&&!Vn.current){e=gr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=cr(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Lh(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(xe(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Lh(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Dn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,co(e,n),r=di(r),i=i(r),e.flags|=1,Dn(t,e,i,n),e.child;case 14:return i=e.type,r=Si(i,e.pendingProps),r=Si(i.type,r),S0(t,e,i,r,n);case 15:return $_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Si(i,r),Au(t,e),e.tag=1,Wn(i)?(t=!0,Zu(e)):t=!1,co(e,n),X_(e,i,r),Ih(e,i,r,n),Fh(null,e,i,!0,t,n);case 19:return j_(t,e,n);case 22:return Z_(t,e,n)}throw Error(xe(156,e.tag))};function mx(t,e){return Gv(t,e)}function $S(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ci(t,e,n,i){return new $S(t,e,n,i)}function Ip(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ZS(t){if(typeof t=="function")return Ip(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Qd)return 11;if(t===jd)return 14}return 2}function Gr(t,e){var n=t.alternate;return n===null?(n=ci(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Cu(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Ip(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Ys:return ds(n.children,r,s,e);case Jd:o=8,r|=8;break;case ih:return t=ci(12,n,e,r|2),t.elementType=ih,t.lanes=s,t;case rh:return t=ci(13,n,e,r),t.elementType=rh,t.lanes=s,t;case sh:return t=ci(19,n,e,r),t.elementType=sh,t.lanes=s,t;case Tv:return Ac(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case wv:o=10;break e;case Ev:o=9;break e;case Qd:o=11;break e;case jd:o=14;break e;case Ar:o=16,i=null;break e}throw Error(xe(130,t==null?t:typeof t,""))}return e=ci(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ds(t,e,n,i){return t=ci(7,t,i,e),t.lanes=n,t}function Ac(t,e,n,i){return t=ci(22,t,i,e),t.elementType=Tv,t.lanes=n,t.stateNode={isHidden:!1},t}function hf(t,e,n){return t=ci(6,t,null,e),t.lanes=n,t}function df(t,e,n){return e=ci(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function KS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qc(0),this.expirationTimes=qc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Dp(t,e,n,i,r,s,o,a,l){return t=new KS(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ci(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},vp(s),t}function JS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:qs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function gx(t){if(!t)return Wr;t=t._reactInternals;e:{if(Ts(t)!==t||t.tag!==1)throw Error(xe(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Wn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(xe(171))}if(t.tag===1){var n=t.type;if(Wn(n))return g_(t,n,e)}return e}function vx(t,e,n,i,r,s,o,a,l){return t=Dp(n,i,!0,t,r,s,o,a,l),t.context=gx(null),n=t.current,i=Fn(),r=Hr(n),s=cr(i,r),s.callback=e??null,kr(n,s,r),t.current.lanes=r,nl(t,r,i),Xn(t,i),t}function bc(t,e,n,i){var r=e.current,s=Fn(),o=Hr(r);return n=gx(n),e.context===null?e.context=n:e.pendingContext=n,e=cr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=kr(r,e,o),t!==null&&(Li(t,r,o,s),wu(t,r,o)),o}function lc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function D0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Up(t,e){D0(t,e),(t=t.alternate)&&D0(t,e)}function QS(){return null}var _x=typeof reportError=="function"?reportError:function(t){console.error(t)};function Fp(t){this._internalRoot=t}Rc.prototype.render=Fp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(xe(409));bc(t,e,null,null)};Rc.prototype.unmount=Fp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;xs(function(){bc(null,t,null,null)}),e[pr]=null}};function Rc(t){this._internalRoot=t}Rc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Zv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Cr.length&&e!==0&&e<Cr[n].priority;n++);Cr.splice(n,0,t),n===0&&Jv(t)}};function Op(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Cc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function U0(){}function jS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=lc(o);s.call(u)}}var o=vx(e,i,t,0,null,!1,!1,"",U0);return t._reactRootContainer=o,t[pr]=o.current,Fa(t.nodeType===8?t.parentNode:t),xs(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=lc(l);a.call(u)}}var l=Dp(t,0,!1,null,null,!1,!1,"",U0);return t._reactRootContainer=l,t[pr]=l.current,Fa(t.nodeType===8?t.parentNode:t),xs(function(){bc(e,l,n,i)}),l}function Pc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=lc(o);a.call(l)}}bc(e,o,t,r)}else o=jS(n,e,t,r,i);return lc(o)}Yv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=la(e.pendingLanes);n!==0&&(np(e,n|1),Xn(e,Ht()),!(ft&6)&&(So=Ht()+500,$r()))}break;case 13:xs(function(){var i=mr(t,1);if(i!==null){var r=Fn();Li(i,t,1,r)}}),Up(t,1)}};ip=function(t){if(t.tag===13){var e=mr(t,134217728);if(e!==null){var n=Fn();Li(e,t,134217728,n)}Up(t,134217728)}};$v=function(t){if(t.tag===13){var e=Hr(t),n=mr(t,e);if(n!==null){var i=Fn();Li(n,t,e,i)}Up(t,e)}};Zv=function(){return xt};Kv=function(t,e){var n=xt;try{return xt=t,e()}finally{xt=n}};mh=function(t,e,n){switch(e){case"input":if(lh(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=yc(i);if(!r)throw Error(xe(90));bv(i),lh(i,r)}}}break;case"textarea":Cv(t,n);break;case"select":e=n.value,e!=null&&oo(t,!!n.multiple,e,!1)}};Fv=Pp;Ov=xs;var e1={usingClientEntryPoint:!1,Events:[rl,Js,yc,Dv,Uv,Pp]},Yo={findFiberByHostInstance:as,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},t1={bundleType:Yo.bundleType,version:Yo.version,rendererPackageName:Yo.rendererPackageName,rendererConfig:Yo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:vr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Bv(t),t===null?null:t.stateNode},findFiberByHostInstance:Yo.findFiberByHostInstance||QS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Rl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Rl.isDisabled&&Rl.supportsFiber)try{gc=Rl.inject(t1),Wi=Rl}catch{}}ri.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=e1;ri.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Op(e))throw Error(xe(200));return JS(t,e,null,n)};ri.createRoot=function(t,e){if(!Op(t))throw Error(xe(299));var n=!1,i="",r=_x;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Dp(t,1,!1,null,null,n,!1,i,r),t[pr]=e.current,Fa(t.nodeType===8?t.parentNode:t),new Fp(e)};ri.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(xe(188)):(t=Object.keys(t).join(","),Error(xe(268,t)));return t=Bv(e),t=t===null?null:t.stateNode,t};ri.flushSync=function(t){return xs(t)};ri.hydrate=function(t,e,n){if(!Cc(e))throw Error(xe(200));return Pc(null,t,e,!0,n)};ri.hydrateRoot=function(t,e,n){if(!Op(t))throw Error(xe(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=_x;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=vx(e,null,t,1,n??null,r,!1,s,o),t[pr]=e.current,Fa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Rc(e)};ri.render=function(t,e,n){if(!Cc(e))throw Error(xe(200));return Pc(null,t,e,!1,n)};ri.unmountComponentAtNode=function(t){if(!Cc(t))throw Error(xe(40));return t._reactRootContainer?(xs(function(){Pc(null,null,t,!1,function(){t._reactRootContainer=null,t[pr]=null})}),!0):!1};ri.unstable_batchedUpdates=Pp;ri.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Cc(n))throw Error(xe(200));if(t==null||t._reactInternals===void 0)throw Error(xe(38));return Pc(t,e,n,!1,i)};ri.version="18.3.1-next-f1338f8080-20240426";function xx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xx)}catch(t){console.error(t)}}xx(),xv.exports=ri;var n1=xv.exports,yx,F0=n1;yx=F0.createRoot,F0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zp="187",i1=0,O0=1,r1=2,Pu=1,Mx=2,ca=3,ys=0,On=1,Qn=2,ps=0,Ea=1,wo=2,z0=3,k0=4,s1=5,Xs=100,o1=101,a1=102,l1=103,u1=104,c1=200,f1=201,h1=202,d1=203,Sx=204,wx=205,p1=206,m1=207,g1=208,v1=209,_1=210,x1=211,y1=212,M1=213,S1=214,$h=0,Zh=1,Kh=2,Xa=3,Jh=4,Qh=5,jh=6,ed=7,Lc=0,w1=1,E1=2,fr=0,kp=1,Bp=2,Hp=3,Nc=4,Gp=5,Vp=6,Wp=7,Ex=300,Eo=301,qa=302,pf=303,mf=304,Ms=1e3,lr=1001,td=1002,un=1003,T1=1004,Cl=1005,cn=1006,gf=1007,ur=1008,jn=1009,Tx=1010,Ax=1011,Ya=1012,Xp=1013,qi=1014,bi=1015,Tn=1016,qp=1017,Yp=1018,To=1020,bx=35902,Rx=35899,Cx=1021,Px=1022,Gi=1023,Xr=1026,Dr=1027,Ic=1028,$p=1029,Ss=1030,Zp=1031,Kp=1033,Lu=33776,Nu=33777,Iu=33778,Du=33779,nd=35840,id=35841,rd=35842,sd=35843,od=36196,ad=37492,ld=37496,ud=37488,cd=37489,uc=37490,fd=37491,hd=37808,dd=37809,pd=37810,md=37811,gd=37812,vd=37813,_d=37814,xd=37815,yd=37816,Md=37817,Sd=37818,wd=37819,Ed=37820,Td=37821,Ad=36492,bd=36494,Rd=36495,Cd=36283,Pd=36284,cc=36285,Ld=36286,A1=3200,Ao=0,b1=1,Lr="",Jn="srgb",fc="srgb-linear",hc="linear",gt="srgb",vf=7680,R1=519,C1=512,P1=513,L1=514,Lx=515,N1=516,I1=517,Nx=518,Ix=519,D1=35044,B0="300 es",Ri=2e3,$a=2001;function U1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function dc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function F1(){const t=dc("canvas");return t.style.display="block",t}const H0={};function G0(...t){const e="THREE."+t.shift();console.log(e,...t)}function Dx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Xe(...t){t=Dx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function dt(...t){t=Dx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Uu(...t){const e=t.join(" ");e in H0||(H0[e]=!0,Xe(...t))}function O1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const z1={[$h]:$h,[Kh]:jh,[Jh]:Jh,[Xa]:Qh,[Zh]:Zh,[jh]:Kh,[ed]:ed,[Qh]:Xa};class As{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_f=Math.PI/180,Nd=180/Math.PI;function Uo(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[t&255]+xn[t>>8&255]+xn[t>>16&255]+xn[t>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[n&63|128]+xn[n>>8&255]+"-"+xn[n>>16&255]+xn[n>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function nt(t,e,n){return Math.max(e,Math.min(n,t))}function k1(t,e){return(t%e+e)%e}function xf(t,e,n){return(1-n)*t+n*e}function B1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Jp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function H1(t,e){if(e.constructor===Float32Array)return t;const n=Jp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function G1(t,e){if(e.constructor===Float32Array)return t;const n=Jp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const vm=class vm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=nt(this.x,e.x,n.x),this.y=nt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=nt(this.x,e,n),this.y=nt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vm.prototype.isVector2=!0;let Se=vm;class $i{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],f=i[r+2],h=i[r+3],c=s[o+0],g=s[o+1],x=s[o+2],w=s[o+3];if(h!==w||l!==c||u!==g||f!==x){let _=l*c+u*g+f*x+h*w;_<0&&(c=-c,g=-g,x=-x,w=-w,_=-_);let d=1-a;if(_<.9995){const p=Math.acos(_),v=Math.sin(p);d=Math.sin(d*p)/v,a=Math.sin(a*p)/v,l=l*d+c*a,u=u*d+g*a,f=f*d+x*a,h=h*d+w*a}else{l=l*d+c*a,u=u*d+g*a,f=f*d+x*a,h=h*d+w*a;const p=1/Math.sqrt(l*l+u*u+f*f+h*h);l*=p,u*=p,f*=p,h*=p}}e[n]=l,e[n+1]=u,e[n+2]=f,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],f=i[r+3],h=s[o],c=s[o+1],g=s[o+2],x=s[o+3];return e[n]=a*x+f*h+l*g-u*c,e[n+1]=l*x+f*c+u*h-a*g,e[n+2]=u*x+f*g+a*c-l*h,e[n+3]=f*x-a*h-l*c-u*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),f=a(r/2),h=a(s/2),c=l(i/2),g=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=c*f*h+u*g*x,this._y=u*g*h-c*f*x,this._z=u*f*x+c*g*h,this._w=u*f*h-c*g*x;break;case"YXZ":this._x=c*f*h+u*g*x,this._y=u*g*h-c*f*x,this._z=u*f*x-c*g*h,this._w=u*f*h+c*g*x;break;case"ZXY":this._x=c*f*h-u*g*x,this._y=u*g*h+c*f*x,this._z=u*f*x+c*g*h,this._w=u*f*h-c*g*x;break;case"ZYX":this._x=c*f*h-u*g*x,this._y=u*g*h+c*f*x,this._z=u*f*x-c*g*h,this._w=u*f*h+c*g*x;break;case"YZX":this._x=c*f*h+u*g*x,this._y=u*g*h+c*f*x,this._z=u*f*x-c*g*h,this._w=u*f*h-c*g*x;break;case"XZY":this._x=c*f*h-u*g*x,this._y=u*g*h-c*f*x,this._z=u*f*x+c*g*h,this._w=u*f*h+c*g*x;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],f=n[6],h=n[10],c=i+a+h;if(c>0){const g=.5/Math.sqrt(c+1);this._w=.25/g,this._x=(f-l)*g,this._y=(s-u)*g,this._z=(o-r)*g}else if(i>a&&i>h){const g=2*Math.sqrt(1+i-a-h);this._w=(f-l)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+u)/g}else if(a>h){const g=2*Math.sqrt(1+a-i-h);this._w=(s-u)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(l+f)/g}else{const g=2*Math.sqrt(1+h-i-a);this._w=(o-r)/g,this._x=(s+u)/g,this._y=(l+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,f=n._w;return this._x=i*f+o*a+r*u-s*l,this._y=r*f+o*l+s*a-i*u,this._z=s*f+o*u+i*l-r*a,this._w=o*f-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),f=Math.sin(u);l=Math.sin(l*u)/f,n=Math.sin(n*u)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const _m=class _m{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(V0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(V0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),f=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*u+o*h-a*f,this.y=i+l*f+a*u-s*h,this.z=r+l*h+s*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=nt(this.x,e.x,n.x),this.y=nt(this.y,e.y,n.y),this.z=nt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=nt(this.x,e,n),this.y=nt(this.y,e,n),this.z=nt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yf.copy(this).projectOnVector(e),this.sub(yf)}reflect(e){return this.sub(yf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_m.prototype.isVector3=!0;let O=_m;const yf=new O,V0=new $i,xm=class xm{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],f=i[4],h=i[7],c=i[2],g=i[5],x=i[8],w=r[0],_=r[3],d=r[6],p=r[1],v=r[4],M=r[7],E=r[2],S=r[5],m=r[8];return s[0]=o*w+a*p+l*E,s[3]=o*_+a*v+l*S,s[6]=o*d+a*M+l*m,s[1]=u*w+f*p+h*E,s[4]=u*_+f*v+h*S,s[7]=u*d+f*M+h*m,s[2]=c*w+g*p+x*E,s[5]=c*_+g*v+x*S,s[8]=c*d+g*M+x*m,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8];return n*o*f-n*a*u-i*s*f+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],h=f*o-a*u,c=a*l-f*s,g=u*s-o*l,x=n*h+i*c+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/x;return e[0]=h*w,e[1]=(r*u-f*i)*w,e[2]=(a*i-r*o)*w,e[3]=c*w,e[4]=(f*n-r*l)*w,e[5]=(r*s-a*n)*w,e[6]=g*w,e[7]=(i*l-u*n)*w,e[8]=(o*n-i*s)*w,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return Uu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mf.makeScale(e,n)),this}rotate(e){return Uu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mf.makeRotation(-e)),this}translate(e,n){return Uu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};xm.prototype.isMatrix3=!0;let Ye=xm;const Mf=new Ye,W0=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),X0=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V1(){const t={enabled:!0,workingColorSpace:fc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===gt&&(r.r=hr(r.r),r.g=hr(r.g),r.b=hr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(r.r=ho(r.r),r.g=ho(r.g),r.b=ho(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Lr?hc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[fc]:{primaries:e,whitePoint:i,transfer:hc,toXYZ:W0,fromXYZ:X0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:W0,fromXYZ:X0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),t}const lt=V1();function hr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ho(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ps;class W1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ps===void 0&&(Ps=dc("canvas")),Ps.width=e.width,Ps.height=e.height;const r=Ps.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ps}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=dc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=hr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(hr(n[i]/255)*255):n[i]=hr(n[i]);return{data:n,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let X1=0;class Qp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Uo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Sf(r[o].image)):s.push(Sf(r[o]))}else s=Sf(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Sf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?W1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let q1=0;const wf=new O;class An extends As{constructor(e=An.DEFAULT_IMAGE,n=An.DEFAULT_MAPPING,i=lr,r=lr,s=cn,o=ur,a=Gi,l=jn,u=An.DEFAULT_ANISOTROPY,f=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=Uo(),this.name="",this.source=new Qp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wf).x}get height(){return this.source.getSize(wf).y}get depth(){return this.source.getSize(wf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Xe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Xe(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ex)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case lr:e.x=e.x<0?0:1;break;case td:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case lr:e.y=e.y<0?0:1;break;case td:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Ex;An.DEFAULT_ANISOTROPY=1;const ym=class ym{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],f=l[4],h=l[8],c=l[1],g=l[5],x=l[9],w=l[2],_=l[6],d=l[10];if(Math.abs(f-c)<.01&&Math.abs(h-w)<.01&&Math.abs(x-_)<.01){if(Math.abs(f+c)<.1&&Math.abs(h+w)<.1&&Math.abs(x+_)<.1&&Math.abs(u+g+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const v=(u+1)/2,M=(g+1)/2,E=(d+1)/2,S=(f+c)/4,m=(h+w)/4,y=(x+_)/4;return v>M&&v>E?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=S/i,s=m/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=S/r,s=y/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=m/s,r=y/s),this.set(i,r,s,n),this}let p=Math.sqrt((_-x)*(_-x)+(h-w)*(h-w)+(c-f)*(c-f));return Math.abs(p)<.001&&(p=1),this.x=(_-x)/p,this.y=(h-w)/p,this.z=(c-f)/p,this.w=Math.acos((u+g+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=nt(this.x,e.x,n.x),this.y=nt(this.y,e.y,n.y),this.z=nt(this.z,e.z,n.z),this.w=nt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=nt(this.x,e,n),this.y=nt(this.y,e,n),this.z=nt(this.z,e,n),this.w=nt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ym.prototype.isVector4=!0;let Rt=ym;class Y1 extends As{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Rt(0,0,e,n),this.scissorTest=!1,this.viewport=new Rt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new An({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Qp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends Y1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Ux extends An{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $1 extends An{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const pc=class pc{constructor(e,n,i,r,s,o,a,l,u,f,h,c,g,x,w,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,f,h,c,g,x,w,_)}set(e,n,i,r,s,o,a,l,u,f,h,c,g,x,w,_){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=f,d[10]=h,d[14]=c,d[3]=g,d[7]=x,d[11]=w,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ls.setFromMatrixColumn(e,0).length(),s=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const c=o*f,g=o*h,x=a*f,w=a*h;n[0]=l*f,n[4]=-l*h,n[8]=u,n[1]=g+x*u,n[5]=c-w*u,n[9]=-a*l,n[2]=w-c*u,n[6]=x+g*u,n[10]=o*l}else if(e.order==="YXZ"){const c=l*f,g=l*h,x=u*f,w=u*h;n[0]=c+w*a,n[4]=x*a-g,n[8]=o*u,n[1]=o*h,n[5]=o*f,n[9]=-a,n[2]=g*a-x,n[6]=w+c*a,n[10]=o*l}else if(e.order==="ZXY"){const c=l*f,g=l*h,x=u*f,w=u*h;n[0]=c-w*a,n[4]=-o*h,n[8]=x+g*a,n[1]=g+x*a,n[5]=o*f,n[9]=w-c*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const c=o*f,g=o*h,x=a*f,w=a*h;n[0]=l*f,n[4]=x*u-g,n[8]=c*u+w,n[1]=l*h,n[5]=w*u+c,n[9]=g*u-x,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const c=o*l,g=o*u,x=a*l,w=a*u;n[0]=l*f,n[4]=w-c*h,n[8]=x*h+g,n[1]=h,n[5]=o*f,n[9]=-a*f,n[2]=-u*f,n[6]=g*h+x,n[10]=c-w*h}else if(e.order==="XZY"){const c=o*l,g=o*u,x=a*l,w=a*u;n[0]=l*f,n[4]=-h,n[8]=u*f,n[1]=c*h+w,n[5]=o*f,n[9]=g*h-x,n[2]=x*h-g,n[6]=a*f,n[10]=w*h+c}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z1,e,K1)}lookAt(e,n,i){const r=this.elements;return $n.subVectors(e,n),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Mr.crossVectors(i,$n),Mr.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Mr.crossVectors(i,$n)),Mr.normalize(),Pl.crossVectors($n,Mr),r[0]=Mr.x,r[4]=Pl.x,r[8]=$n.x,r[1]=Mr.y,r[5]=Pl.y,r[9]=$n.y,r[2]=Mr.z,r[6]=Pl.z,r[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],f=i[1],h=i[5],c=i[9],g=i[13],x=i[2],w=i[6],_=i[10],d=i[14],p=i[3],v=i[7],M=i[11],E=i[15],S=r[0],m=r[4],y=r[8],R=r[12],T=r[1],b=r[5],P=r[9],U=r[13],I=r[2],V=r[6],X=r[10],W=r[14],F=r[3],N=r[7],D=r[11],k=r[15];return s[0]=o*S+a*T+l*I+u*F,s[4]=o*m+a*b+l*V+u*N,s[8]=o*y+a*P+l*X+u*D,s[12]=o*R+a*U+l*W+u*k,s[1]=f*S+h*T+c*I+g*F,s[5]=f*m+h*b+c*V+g*N,s[9]=f*y+h*P+c*X+g*D,s[13]=f*R+h*U+c*W+g*k,s[2]=x*S+w*T+_*I+d*F,s[6]=x*m+w*b+_*V+d*N,s[10]=x*y+w*P+_*X+d*D,s[14]=x*R+w*U+_*W+d*k,s[3]=p*S+v*T+M*I+E*F,s[7]=p*m+v*b+M*V+E*N,s[11]=p*y+v*P+M*X+E*D,s[15]=p*R+v*U+M*W+E*k,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],f=e[2],h=e[6],c=e[10],g=e[14],x=e[3],w=e[7],_=e[11],d=e[15],p=l*g-u*c,v=a*g-u*h,M=a*c-l*h,E=o*g-u*f,S=o*c-l*f,m=o*h-a*f;return n*(w*p-_*v+d*M)-i*(x*p-_*E+d*S)+r*(x*v-w*E+d*m)-s*(x*M-w*S+_*m)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],f=e[10];return n*(o*f-a*u)-i*(s*f-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],h=e[9],c=e[10],g=e[11],x=e[12],w=e[13],_=e[14],d=e[15],p=n*a-i*o,v=n*l-r*o,M=n*u-s*o,E=i*l-r*a,S=i*u-s*a,m=r*u-s*l,y=f*w-h*x,R=f*_-c*x,T=f*d-g*x,b=h*_-c*w,P=h*d-g*w,U=c*d-g*_,I=p*U-v*P+M*b+E*T-S*R+m*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/I;return e[0]=(a*U-l*P+u*b)*V,e[1]=(r*P-i*U-s*b)*V,e[2]=(w*m-_*S+d*E)*V,e[3]=(c*S-h*m-g*E)*V,e[4]=(l*T-o*U-u*R)*V,e[5]=(n*U-r*T+s*R)*V,e[6]=(_*M-x*m-d*v)*V,e[7]=(f*m-c*M+g*v)*V,e[8]=(o*P-a*T+u*y)*V,e[9]=(i*T-n*P-s*y)*V,e[10]=(x*S-w*M+d*p)*V,e[11]=(h*M-f*S-g*p)*V,e[12]=(a*R-o*b-l*y)*V,e[13]=(n*b-i*R+r*y)*V,e[14]=(w*v-x*E-_*p)*V,e[15]=(f*E-h*v+c*p)*V,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,f=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,f*a+i,f*l-r*o,0,u*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,f=o+o,h=a+a,c=s*u,g=s*f,x=s*h,w=o*f,_=o*h,d=a*h,p=l*u,v=l*f,M=l*h,E=i.x,S=i.y,m=i.z;return r[0]=(1-(w+d))*E,r[1]=(g+M)*E,r[2]=(x-v)*E,r[3]=0,r[4]=(g-M)*S,r[5]=(1-(c+d))*S,r[6]=(_+p)*S,r[7]=0,r[8]=(x+v)*m,r[9]=(_-p)*m,r[10]=(1-(c+w))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Ls.set(r[0],r[1],r[2]).length();const a=Ls.set(r[4],r[5],r[6]).length(),l=Ls.set(r[8],r[9],r[10]).length();s<0&&(o=-o),xi.copy(this);const u=1/o,f=1/a,h=1/l;return xi.elements[0]*=u,xi.elements[1]*=u,xi.elements[2]*=u,xi.elements[4]*=f,xi.elements[5]*=f,xi.elements[6]*=f,xi.elements[8]*=h,xi.elements[9]*=h,xi.elements[10]*=h,n.setFromRotationMatrix(xi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Ri,l=!1){const u=this.elements,f=2*s/(n-e),h=2*s/(i-r),c=(n+e)/(n-e),g=(i+r)/(i-r);let x,w;if(l)x=s/(o-s),w=o*s/(o-s);else if(a===Ri)x=-(o+s)/(o-s),w=-2*o*s/(o-s);else if(a===$a)x=-o/(o-s),w=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=h,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=w,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ri,l=!1){const u=this.elements,f=2/(n-e),h=2/(i-r),c=-(n+e)/(n-e),g=-(i+r)/(i-r);let x,w;if(l)x=1/(o-s),w=o/(o-s);else if(a===Ri)x=-2/(o-s),w=-(o+s)/(o-s);else if(a===$a)x=-1/(o-s),w=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=h,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=x,u[14]=w,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};pc.prototype.isMatrix4=!0;let ut=pc;const Ls=new O,xi=new ut,Z1=new O(0,0,0),K1=new O(1,1,1),Mr=new O,Pl=new O,$n=new O,q0=new ut,Y0=new $i;class ii{constructor(e=0,n=0,i=0,r=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],f=r[9],h=r[2],c=r[6],g=r[10];switch(n){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(c,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return q0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(q0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Y0.setFromEuler(this),this.setFromQuaternion(Y0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class Fx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let J1=0;const $0=new O,Ns=new $i,Qi=new ut,Ll=new O,$o=new O,Q1=new O,j1=new $i,Z0=new O(1,0,0),K0=new O(0,1,0),J0=new O(0,0,1),Q0={type:"added"},ew={type:"removed"},Is={type:"childadded",child:null},Ef={type:"childremoved",child:null};class sn extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=Uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new O,n=new ii,i=new $i,r=new O(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ye}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(Z0,e)}rotateY(e){return this.rotateOnAxis(K0,e)}rotateZ(e){return this.rotateOnAxis(J0,e)}translateOnAxis(e,n){return $0.copy(e).applyQuaternion(this.quaternion),this.position.add($0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Z0,e)}translateY(e){return this.translateOnAxis(K0,e)}translateZ(e){return this.translateOnAxis(J0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ll.copy(e):Ll.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt($o,Ll,this.up):Qi.lookAt(Ll,$o,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Ns.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Q0),Is.child=e,this.dispatchEvent(Is),Is.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(ew),Ef.child=e,this.dispatchEvent(Ef),Ef.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Q0),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,e,Q1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,j1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),f=o(e.images),h=o(e.shapes),c=o(e.skeletons),g=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),c.length>0&&(i.skeletons=c),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){const l=[];for(const u in a){const f=a[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}sn.DEFAULT_UP=new O(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class wn extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tw={type:"move"};class Tf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const w of e.hand.values()){const _=n.getJointPose(w,i),d=this._getHandJoint(u,w);_!==null&&(d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius),d.visible=_!==null}const f=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],c=f.position.distanceTo(h.position),g=.02,x=.005;u.inputState.pinching&&c>g+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&c<=g-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Nl={h:0,s:0,l:0};function Af(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Le{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=lt.workingColorSpace){return this.r=e,this.g=n,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=lt.workingColorSpace){if(e=k1(e,1),n=nt(n,0,1),i=nt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Af(o,s,e+1/3),this.g=Af(o,s,e),this.b=Af(o,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,n=Jn){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Jn){const i=Ox[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return lt.workingToColorSpace(yn.copy(this),e),Math.round(nt(yn.r*255,0,255))*65536+Math.round(nt(yn.g*255,0,255))*256+Math.round(nt(yn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=lt.workingColorSpace){lt.workingToColorSpace(yn.copy(this),n);const i=yn.r,r=yn.g,s=yn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const f=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,n=lt.workingColorSpace){return lt.workingToColorSpace(yn.copy(this),n),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Jn){lt.workingToColorSpace(yn.copy(this),e);const n=yn.r,i=yn.g,r=yn.b;return e!==Jn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+n,Sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Sr),e.getHSL(Nl);const i=xf(Sr.h,Nl.h,n),r=xf(Sr.s,Nl.s,n),s=xf(Sr.l,Nl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Le;Le.NAMES=Ox;class jp{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=n}clone(){return new jp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class em extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const yi=new O,ji=new O,bf=new O,er=new O,Ds=new O,Us=new O,j0=new O,Rf=new O,Cf=new O,Pf=new O,Lf=new Rt,Nf=new Rt,If=new Rt;class Ai{constructor(e=new O,n=new O,i=new O){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),yi.subVectors(e,n),r.cross(yi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){yi.subVectors(r,n),ji.subVectors(i,n),bf.subVectors(e,n);const o=yi.dot(yi),a=yi.dot(ji),l=yi.dot(bf),u=ji.dot(ji),f=ji.dot(bf),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const c=1/h,g=(u*l-a*f)*c,x=(o*f-a*l)*c;return s.set(1-g-x,x,g)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,er.x),l.addScaledVector(o,er.y),l.addScaledVector(a,er.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Lf.setScalar(0),Nf.setScalar(0),If.setScalar(0),Lf.fromBufferAttribute(e,n),Nf.fromBufferAttribute(e,i),If.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Lf,s.x),o.addScaledVector(Nf,s.y),o.addScaledVector(If,s.z),o}static isFrontFacing(e,n,i,r){return yi.subVectors(i,n),ji.subVectors(e,n),yi.cross(ji).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),yi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ai.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Ai.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Ds.subVectors(r,i),Us.subVectors(s,i),Rf.subVectors(e,i);const l=Ds.dot(Rf),u=Us.dot(Rf);if(l<=0&&u<=0)return n.copy(i);Cf.subVectors(e,r);const f=Ds.dot(Cf),h=Us.dot(Cf);if(f>=0&&h<=f)return n.copy(r);const c=l*h-f*u;if(c<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),n.copy(i).addScaledVector(Ds,o);Pf.subVectors(e,s);const g=Ds.dot(Pf),x=Us.dot(Pf);if(x>=0&&g<=x)return n.copy(s);const w=g*u-l*x;if(w<=0&&u>=0&&x<=0)return a=u/(u-x),n.copy(i).addScaledVector(Us,a);const _=f*x-g*h;if(_<=0&&h-f>=0&&g-x>=0)return j0.subVectors(s,r),a=(h-f)/(h-f+(g-x)),n.copy(r).addScaledVector(j0,a);const d=1/(_+w+c);return o=w*d,a=c*d,n.copy(i).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zr{constructor(e=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Mi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Mi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Mi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(s,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Il.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Il.copy(i.boundingBox)),Il.applyMatrix4(e.matrixWorld),this.union(Il)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zo),Dl.subVectors(this.max,Zo),Fs.subVectors(e.a,Zo),Os.subVectors(e.b,Zo),zs.subVectors(e.c,Zo),wr.subVectors(Os,Fs),Er.subVectors(zs,Os),Qr.subVectors(Fs,zs);let n=[0,-wr.z,wr.y,0,-Er.z,Er.y,0,-Qr.z,Qr.y,wr.z,0,-wr.x,Er.z,0,-Er.x,Qr.z,0,-Qr.x,-wr.y,wr.x,0,-Er.y,Er.x,0,-Qr.y,Qr.x,0];return!Df(n,Fs,Os,zs,Dl)||(n=[1,0,0,0,1,0,0,0,1],!Df(n,Fs,Os,zs,Dl))?!1:(Ul.crossVectors(wr,Er),n=[Ul.x,Ul.y,Ul.z],Df(n,Fs,Os,zs,Dl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const tr=[new O,new O,new O,new O,new O,new O,new O,new O],Mi=new O,Il=new Zr,Fs=new O,Os=new O,zs=new O,wr=new O,Er=new O,Qr=new O,Zo=new O,Dl=new O,Ul=new O,jr=new O;function Df(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){jr.fromArray(t,s);const a=r.x*Math.abs(jr.x)+r.y*Math.abs(jr.y)+r.z*Math.abs(jr.z),l=e.dot(jr),u=n.dot(jr),f=i.dot(jr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>a)return!1}return!0}const qt=new O,Fl=new Se;let nw=0;class hn extends As{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nw++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=D1,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=e!==void 0?Jp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Fl.fromBufferAttribute(this,n),Fl.applyMatrix3(e),this.setXY(n,Fl.x,Fl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix3(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix4(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyNormalMatrix(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.transformDirection(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):H1(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):G1(e,this.array)}}class zx extends hn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class kx extends hn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Ve extends hn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const iw=new Zr,Ko=new O,Uf=new O;class Fo{constructor(e=new O,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):iw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ko.subVectors(e,this.center);const n=Ko.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ko,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ko.copy(e.center).add(Uf)),this.expandByPoint(Ko.copy(e.center).sub(Uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let rw=0;const ai=new ut,Ff=new sn,ks=new O,Zn=new Zr,Jo=new Zr,tn=new O;class Lt extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rw++}),this.uuid=Uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(U1(e)?kx:zx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,n,i){return ai.makeTranslation(e,n,i),this.applyMatrix4(ai),this}scale(e,n,i){return ai.makeScale(e,n,i),this.applyMatrix4(ai),this}lookAt(e){return Ff.lookAt(e),Ff.updateMatrix(),this.applyMatrix4(Ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Zn.min,Jo.min),Zn.expandByPoint(tn),tn.addVectors(Zn.max,Jo.max),Zn.expandByPoint(tn)):(Zn.expandByPoint(Jo.min),Zn.expandByPoint(Jo.max))}Zn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(tn));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)tn.fromBufferAttribute(a,u),l&&(ks.fromBufferAttribute(e,u),tn.add(ks)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new O,l[R]=new O;const f=new O,h=new O,c=new O,g=new Se,x=new Se,w=new Se,_=new O,d=new O;function p(R,T,b){u[R]=u[T]=u[b]=1,f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,T),c.fromBufferAttribute(i,b),g.fromBufferAttribute(s,R),x.fromBufferAttribute(s,T),w.fromBufferAttribute(s,b),h.sub(f),c.sub(f),x.sub(g),w.sub(g);const P=1/(x.x*w.y-w.x*x.y);isFinite(P)&&(_.copy(h).multiplyScalar(w.y).addScaledVector(c,-x.y).multiplyScalar(P),d.copy(c).multiplyScalar(x.x).addScaledVector(h,-w.x).multiplyScalar(P),a[R].add(_),a[T].add(_),a[b].add(_),l[R].add(d),l[T].add(d),l[b].add(d))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,T=v.length;R<T;++R){const b=v[R],P=b.start,U=b.count;for(let I=P,V=P+U;I<V;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const M=new O,E=new O,S=new O,m=new O;function y(R){S.fromBufferAttribute(r,R),m.copy(S);const T=a[R];M.copy(T),M.sub(S.multiplyScalar(S.dot(T))).normalize(),E.crossVectors(m,T);const P=E.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,T=i.count;R<T;++R)u[R]&&y(R);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new hn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let c=0,g=i.count;c<g;c++)i.setXYZ(c,0,0,0);const r=new O,s=new O,o=new O,a=new O,l=new O,u=new O,f=new O,h=new O;if(e)for(let c=0,g=e.count;c<g;c+=3){const x=e.getX(c+0),w=e.getX(c+1),_=e.getX(c+2);r.fromBufferAttribute(n,x),s.fromBufferAttribute(n,w),o.fromBufferAttribute(n,_),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,w),u.fromBufferAttribute(i,_),a.add(f),l.add(f),u.add(f),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let c=0,g=n.count;c<g;c+=3)r.fromBufferAttribute(n,c+0),s.fromBufferAttribute(n,c+1),o.fromBufferAttribute(n,c+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),i.setXYZ(c+0,f.x,f.y,f.z),i.setXYZ(c+1,f.x,f.y,f.z),i.setXYZ(c+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)tn.fromBufferAttribute(e,n),tn.normalize(),e.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){const u=a.array,f=a.itemSize,h=a.normalized,c=new u.constructor(l.length*f);let g=0,x=0;for(let w=0,_=l.length;w<_;w++){a.isInterleavedBufferAttribute?g=l[w]*a.data.stride+a.offset:g=l[w]*f;for(let d=0;d<f;d++)c[x++]=u[g++]}return new hn(c,f,h)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Lt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let f=0,h=u.length;f<h;f++){const c=u[f],g=e(c,i);l.push(g)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let h=0,c=u.length;h<c;h++){const g=u[h];f.push(g.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(n))}const s=e.morphAttributes;for(const u in s){const f=[],h=s[u];for(let c=0,g=h.length;c<g;c++)f.push(h[c].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,f=o.length;u<f;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Of=new O,sw=new O,ow=new Ye;class sr{constructor(e=new O(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Of.subVectors(i,n).cross(sw.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Of),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||ow.getNormalMatrix(e),r=this.coplanarPoint(Of).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let aw=0;class _r extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:aw++}),this.uuid=Uo(),this.name="",this.type="Material",this.blending=Ea,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sx,this.blendDst=wx,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=R1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vf,this.stencilZFail=vf,this.stencilZPass=vf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Xe(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Xe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new sr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const nr=new O,zf=new O,Ol=new O,zl=new O;class Bx{constructor(e=new O,n=new O(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=nr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,n),nr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){zf.copy(e).add(n).multiplyScalar(.5),Ol.copy(n).sub(e).normalize(),zl.copy(this.origin).sub(zf);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Ol),a=zl.dot(this.direction),l=-zl.dot(Ol),u=zl.lengthSq(),f=Math.abs(1-o*o);let h,c,g,x;if(f>0)if(h=o*l-a,c=o*a-l,x=s*f,h>=0)if(c>=-x)if(c<=x){const w=1/f;h*=w,c*=w,g=h*(h+o*c+2*a)+c*(o*h+c+2*l)+u}else c=s,h=Math.max(0,-(o*c+a)),g=-h*h+c*(c+2*l)+u;else c=-s,h=Math.max(0,-(o*c+a)),g=-h*h+c*(c+2*l)+u;else c<=-x?(h=Math.max(0,-(-o*s+a)),c=h>0?-s:Math.min(Math.max(-s,-l),s),g=-h*h+c*(c+2*l)+u):c<=x?(h=0,c=Math.min(Math.max(-s,-l),s),g=c*(c+2*l)+u):(h=Math.max(0,-(o*s+a)),c=h>0?s:Math.min(Math.max(-s,-l),s),g=-h*h+c*(c+2*l)+u);else c=o>0?-s:s,h=Math.max(0,-(o*c+a)),g=-h*h+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(zf).addScaledVector(Ol,c),g}intersectSphere(e,n){if(e.radius<0)return null;nr.subVectors(e.center,this.origin);const i=nr.dot(this.direction),r=nr.dot(nr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,c=this.origin;return u>=0?(i=(e.min.x-c.x)*u,r=(e.max.x-c.x)*u):(i=(e.max.x-c.x)*u,r=(e.min.x-c.x)*u),f>=0?(s=(e.min.y-c.y)*f,o=(e.max.y-c.y)*f):(s=(e.max.y-c.y)*f,o=(e.min.y-c.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-c.z)*h,l=(e.max.z-c.z)*h):(a=(e.max.z-c.z)*h,l=(e.min.z-c.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,f=a.z,h=e.x-o.x,c=e.y-o.y,g=e.z-o.z,x=n.x-o.x,w=n.y-o.y,_=n.z-o.z,d=i.x-o.x,p=i.y-o.y,v=i.z-o.z,M=Math.abs(l),E=Math.abs(u),S=Math.abs(f);let m,y,R,T,b,P,U,I,V,X,W,F;if(M>=E&&M>=S?(R=l,P=h,V=x,F=d,l>=0?(m=u,y=f,T=c,b=g,U=w,I=_,X=p,W=v):(m=f,y=u,T=g,b=c,U=_,I=w,X=v,W=p)):E>=S?(R=u,P=c,V=w,F=p,u>=0?(m=f,y=l,T=g,b=h,U=_,I=x,X=v,W=d):(m=l,y=f,T=h,b=g,U=x,I=_,X=d,W=v)):(R=f,P=g,V=_,F=v,f>=0?(m=l,y=u,T=h,b=c,U=x,I=w,X=d,W=p):(m=u,y=l,T=c,b=h,U=w,I=x,X=p,W=d)),R===0)return null;const N=m/R,D=y/R,k=1/R,Q=T-N*P,fe=b-D*P,q=U-N*V,oe=I-D*V,ce=X-N*F,de=W-D*F,pe=ce*oe-de*q,Ne=Q*de-fe*ce,Je=q*fe-oe*Q;if(r){if(pe<0||Ne<0||Je<0)return null}else if((pe<0||Ne<0||Je<0)&&(pe>0||Ne>0||Je>0))return null;const He=pe+Ne+Je;if(He===0)return null;const tt=k*(pe*P+Ne*V+Je*F);return(He>0?tt<0:tt>0)?null:this.at(tt/He,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ol extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const eg=new ut,es=new Bx,kl=new Fo,tg=new O,Bl=new O,Hl=new O,Gl=new O,kf=new O,Vl=new O,ng=new O,Wl=new O;class vt extends sn{constructor(e=new Lt,n=new ol){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Vl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=a[l],h=s[l];f!==0&&(kf.fromBufferAttribute(h,e),o?Vl.addScaledVector(kf,f):Vl.addScaledVector(kf.sub(n),f))}n.add(Vl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(s),es.copy(e.ray).recast(e.near),!(kl.containsPoint(es.origin)===!1&&(es.intersectSphere(kl,tg)===null||es.origin.distanceToSquared(tg)>(e.far-e.near)**2))&&(eg.copy(s).invert(),es.copy(e.ray).applyMatrix4(eg),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,es)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,c=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,w=c.length;x<w;x++){const _=c[x],d=o[_.materialIndex],p=Math.max(_.start,g.start),v=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let M=p,E=v;M<E;M+=3){const S=a.getX(M),m=a.getX(M+1),y=a.getX(M+2);r=Xl(this,d,e,i,u,f,h,S,m,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const x=Math.max(0,g.start),w=Math.min(a.count,g.start+g.count);for(let _=x,d=w;_<d;_+=3){const p=a.getX(_),v=a.getX(_+1),M=a.getX(_+2);r=Xl(this,o,e,i,u,f,h,p,v,M),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,w=c.length;x<w;x++){const _=c[x],d=o[_.materialIndex],p=Math.max(_.start,g.start),v=Math.min(l.count,Math.min(_.start+_.count,g.start+g.count));for(let M=p,E=v;M<E;M+=3){const S=M,m=M+1,y=M+2;r=Xl(this,d,e,i,u,f,h,S,m,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const x=Math.max(0,g.start),w=Math.min(l.count,g.start+g.count);for(let _=x,d=w;_<d;_+=3){const p=_,v=_+1,M=_+2;r=Xl(this,o,e,i,u,f,h,p,v,M),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}}}function lw(t,e,n,i,r,s,o,a){let l;if(e.side===On?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ys,a),l===null)return null;Wl.copy(a),Wl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Wl);return u<n.near||u>n.far?null:{distance:u,point:Wl.clone(),object:t}}function Xl(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,Bl),t.getVertexPosition(l,Hl),t.getVertexPosition(u,Gl);const f=lw(t,e,n,i,Bl,Hl,Gl,ng);if(f){const h=new O;Ai.getBarycoord(ng,Bl,Hl,Gl,h),r&&(f.uv=Ai.getInterpolatedAttribute(r,a,l,u,h,new Se)),s&&(f.uv1=Ai.getInterpolatedAttribute(s,a,l,u,h,new Se)),o&&(f.normal=Ai.getInterpolatedAttribute(o,a,l,u,h,new O),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const c={a,b:l,c:u,normal:new O,materialIndex:0};Ai.getNormal(Bl,Hl,Gl,c.normal),f.face=c,f.barycoord=h}return f}class Dc extends An{constructor(e=null,n=1,i=1,r,s,o,a,l,u=un,f=un,h,c){super(null,o,a,l,u,f,r,s,h,c),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ig extends hn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Bs=new ut,rg=new ut,ql=[],sg=new Zr,uw=new ut,Qo=new vt,jo=new Fo;class tm extends vt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new ig(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,uw)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Zr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Bs),sg.copy(e.boundingBox).applyMatrix4(Bs),this.boundingBox.union(sg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Bs),jo.copy(e.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(jo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(i),e.ray.intersectsSphere(jo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Bs),rg.multiplyMatrices(i,Bs),Qo.matrixWorld=rg,Qo.raycast(e,ql);for(let o=0,a=ql.length;o<a;o++){const l=ql[o];l.instanceId=s,l.object=this,n.push(l)}ql.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new ig(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Dc(new Float32Array(r*this.count),r,this.count,Ic,bi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ts=new Fo,cw=new Se(.5,.5),Yl=new O;class Za{constructor(e=new sr,n=new sr,i=new sr,r=new sr,s=new sr,o=new sr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ri,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],f=s[4],h=s[5],c=s[6],g=s[7],x=s[8],w=s[9],_=s[10],d=s[11],p=s[12],v=s[13],M=s[14],E=s[15];if(r[0].setComponents(u-o,g-f,d-x,E-p).normalize(),r[1].setComponents(u+o,g+f,d+x,E+p).normalize(),r[2].setComponents(u+a,g+h,d+w,E+v).normalize(),r[3].setComponents(u-a,g-h,d-w,E-v).normalize(),i)r[4].setComponents(l,c,_,M).normalize(),r[5].setComponents(u-l,g-c,d-_,E-M).normalize();else if(r[4].setComponents(u-l,g-c,d-_,E-M).normalize(),n===Ri)r[5].setComponents(u+l,g+c,d+_,E+M).normalize();else if(n===$a)r[5].setComponents(l,c,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);const n=cw.distanceTo(e.center);return ts.radius=.7071067811865476+n,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Yl.x=r.normal.x>0?e.max.x:e.min.x,Yl.y=r.normal.y>0?e.max.y:e.min.y,Yl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const og=new ut;class nm{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];og.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Za),i[r].setFromProjectionMatrix(og,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Za),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new nm().copy(this)}}class Hx extends _r{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ag=new ut,Id=new Bx,$l=new Fo,Zl=new O;class Gx extends sn{constructor(e=new Lt,n=new Hx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$l.copy(i.boundingSphere),$l.applyMatrix4(r),$l.radius+=s,e.ray.intersectsSphere($l)===!1)return;ag.copy(r).invert(),Id.copy(e.ray).applyMatrix4(ag);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const c=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=c,w=g;x<w;x++){const _=u.getX(x);Zl.fromBufferAttribute(h,_),lg(Zl,_,l,r,e,n,this)}}else{const c=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=c,w=g;x<w;x++)Zl.fromBufferAttribute(h,x),lg(Zl,x,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function lg(t,e,n,i,r,s,o){const a=Id.distanceSqToPoint(t);if(a<n){const l=new O;Id.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Vx extends An{constructor(e=[],n=Eo,i,r,s,o,a,l,u,f){super(e,n,i,r,s,o,a,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fw extends An{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bo extends An{constructor(e,n,i=qi,r,s,o,a=un,l=un,u,f=Xr,h=1){if(f!==Xr&&f!==Dr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:n,depth:h};super(c,r,s,o,a,l,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Wx extends bo{constructor(e,n=qi,i=Eo,r,s,o=un,a=un,l,u=Xr){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,n,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Xx extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bs extends Lt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],f=[],h=[];let c=0,g=0;x("z","y","x",-1,-1,i,n,e,o,s,0),x("z","y","x",1,-1,i,n,-e,o,s,1),x("x","z","y",1,1,e,i,n,r,o,2),x("x","z","y",1,-1,e,i,-n,r,o,3),x("x","y","z",1,-1,e,n,i,r,s,4),x("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(h,2));function x(w,_,d,p,v,M,E,S,m,y,R){const T=M/m,b=E/y,P=M/2,U=E/2,I=S/2,V=m+1,X=y+1;let W=0,F=0;const N=new O;for(let D=0;D<X;D++){const k=D*b-U;for(let Q=0;Q<V;Q++){const fe=Q*T-P;N[w]=fe*p,N[_]=k*v,N[d]=I,u.push(N.x,N.y,N.z),N[w]=0,N[_]=0,N[d]=S>0?1:-1,f.push(N.x,N.y,N.z),h.push(Q/m),h.push(1-D/y),W+=1}}for(let D=0;D<y;D++)for(let k=0;k<m;k++){const Q=c+k+V*D,fe=c+k+V*(D+1),q=c+(k+1)+V*(D+1),oe=c+(k+1)+V*D;l.push(Q,fe,oe),l.push(fe,q,oe),F+=6}a.addGroup(g,F,R),g+=F,c+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Uc extends Lt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new O,f=new Se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,c=3;h<=n;h++,c+=3){const g=i+h/n*r;u.x=e*Math.cos(g),u.y=e*Math.sin(g),o.push(u.x,u.y,u.z),a.push(0,0,1),f.x=(o[c]/e+1)/2,f.y=(o[c+1]/e+1)/2,l.push(f.x,f.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class al extends Lt{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],c=[],g=[];let x=0;const w=[],_=i/2;let d=0;p(),o===!1&&(e>0&&v(!0),n>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(g,2));function p(){const M=new O,E=new O;let S=0;const m=(n-e)/i;for(let y=0;y<=s;y++){const R=[],T=y/s,b=T*(n-e)+e;for(let P=0;P<=r;P++){const U=P/r,I=U*l+a,V=Math.sin(I),X=Math.cos(I);E.x=b*V,E.y=-T*i+_,E.z=b*X,h.push(E.x,E.y,E.z),M.set(V,m,X).normalize(),c.push(M.x,M.y,M.z),g.push(U,1-T),R.push(x++)}w.push(R)}for(let y=0;y<r;y++)for(let R=0;R<s;R++){const T=w[R][y],b=w[R+1][y],P=w[R+1][y+1],U=w[R][y+1];(e>0||R!==0)&&(f.push(T,b,U),S+=3),(n>0||R!==s-1)&&(f.push(b,P,U),S+=3)}u.addGroup(d,S,0),d+=S}function v(M){const E=x,S=new Se,m=new O;let y=0;const R=M===!0?e:n,T=M===!0?1:-1;for(let P=1;P<=r;P++)h.push(0,_*T,0),c.push(0,T,0),g.push(.5,.5),x++;const b=x;for(let P=0;P<=r;P++){const I=P/r*l+a,V=Math.cos(I),X=Math.sin(I);m.x=R*X,m.y=_*T,m.z=R*V,h.push(m.x,m.y,m.z),c.push(0,T,0),S.x=V*.5+.5,S.y=X*.5*T+.5,g.push(S.x,S.y),x++}for(let P=0;P<r;P++){const U=E+P,I=b+P;M===!0?f.push(I,I+1,U):f.push(I+1,I,U),y+=3}u.addGroup(d,y,M===!0?1:2),d+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class im extends Lt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),u(i),f(),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(s.slice(),3)),this.setAttribute("uv",new Ve(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(p){const v=new O,M=new O,E=new O;for(let S=0;S<n.length;S+=3)g(n[S+0],v),g(n[S+1],M),g(n[S+2],E),l(v,M,E,p)}function l(p,v,M,E){const S=E+1,m=[];for(let y=0;y<=S;y++){m[y]=[];const R=p.clone().lerp(M,y/S),T=v.clone().lerp(M,y/S),b=S-y;for(let P=0;P<=b;P++)P===0&&y===S?m[y][P]=R:m[y][P]=R.clone().lerp(T,P/b)}for(let y=0;y<S;y++)for(let R=0;R<2*(S-y)-1;R++){const T=Math.floor(R/2);R%2===0?(c(m[y][T+1]),c(m[y+1][T]),c(m[y][T])):(c(m[y][T+1]),c(m[y+1][T+1]),c(m[y+1][T]))}}function u(p){const v=new O;for(let M=0;M<s.length;M+=3)v.x=s[M+0],v.y=s[M+1],v.z=s[M+2],v.normalize().multiplyScalar(p),s[M+0]=v.x,s[M+1]=v.y,s[M+2]=v.z}function f(){const p=new O;for(let v=0;v<s.length;v+=3){p.x=s[v+0],p.y=s[v+1],p.z=s[v+2];const M=_(p)/2/Math.PI+.5,E=d(p)/Math.PI+.5;o.push(M,1-E)}x(),h()}function h(){for(let p=0;p<o.length;p+=6){const v=o[p+0],M=o[p+2],E=o[p+4],S=Math.max(v,M,E),m=Math.min(v,M,E);S>.9&&m<.1&&(v<.2&&(o[p+0]+=1),M<.2&&(o[p+2]+=1),E<.2&&(o[p+4]+=1))}}function c(p){s.push(p.x,p.y,p.z)}function g(p,v){const M=p*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function x(){const p=new O,v=new O,M=new O,E=new O,S=new Se,m=new Se,y=new Se;for(let R=0,T=0;R<s.length;R+=9,T+=6){p.set(s[R+0],s[R+1],s[R+2]),v.set(s[R+3],s[R+4],s[R+5]),M.set(s[R+6],s[R+7],s[R+8]),S.set(o[T+0],o[T+1]),m.set(o[T+2],o[T+3]),y.set(o[T+4],o[T+5]),E.copy(p).add(v).add(M).divideScalar(3);const b=_(E);w(S,T+0,p,b),w(m,T+2,v,b),w(y,T+4,M,b)}}function w(p,v,M,E){E<0&&p.x===1&&(o[v]=p.x-1),M.x===0&&M.z===0&&(o[v]=E/2/Math.PI+.5)}function _(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new im(e.vertices,e.indices,e.radius,e.detail)}}class Zi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const f=i[r],c=i[r+1]-f,g=(o-f)/c;return(r+g)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new Se:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new O,r=[],s=[],o=[],a=new O,l=new ut;for(let g=0;g<=e;g++){const x=g/e;r[g]=this.getTangentAt(x,new O)}s[0]=new O,o[0]=new O;let u=Number.MAX_VALUE;const f=Math.abs(r[0].x),h=Math.abs(r[0].y),c=Math.abs(r[0].z);f<=u&&(u=f,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),c<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let g=1;g<=e;g++){if(s[g]=s[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(r[g-1],r[g]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(nt(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(l.makeRotationAxis(a,x))}o[g].crossVectors(r[g],s[g])}if(n===!0){let g=Math.acos(nt(s[0].dot(s[e]),-1,1));g/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(g=-g);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],g*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class rm extends Zi{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n=new Se){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),c=l-this.aX,g=u-this.aY;l=c*f-g*h+this.aX,u=c*h+g*f+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class hw extends rm{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function sm(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,f,h){let c=(o-s)/u-(a-s)/(u+f)+(a-o)/f,g=(a-o)/f-(l-o)/(f+h)+(l-a)/h;c*=f,g*=f,r(o,a,c,g)},calc:function(s){const o=s*s,a=o*s;return t+e*s+n*o+i*a}}}const ug=new O,cg=new O,Bf=new sm,Hf=new sm,Gf=new sm;class qx extends Zi{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new O){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,f;this.closed||a>0?u=r[(a-1)%s]:(cg.subVectors(r[0],r[1]).add(r[0]),u=cg);const h=r[a%s],c=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(ug.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=ug),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let x=Math.pow(u.distanceToSquared(h),g),w=Math.pow(h.distanceToSquared(c),g),_=Math.pow(c.distanceToSquared(f),g);w<1e-4&&(w=1),x<1e-4&&(x=w),_<1e-4&&(_=w),Bf.initNonuniformCatmullRom(u.x,h.x,c.x,f.x,x,w,_),Hf.initNonuniformCatmullRom(u.y,h.y,c.y,f.y,x,w,_),Gf.initNonuniformCatmullRom(u.z,h.z,c.z,f.z,x,w,_)}else this.curveType==="catmullrom"&&(Bf.initCatmullRom(u.x,h.x,c.x,f.x,this.tension),Hf.initCatmullRom(u.y,h.y,c.y,f.y,this.tension),Gf.initCatmullRom(u.z,h.z,c.z,f.z,this.tension));return i.set(Bf.calc(l),Hf.calc(l),Gf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function fg(t,e,n,i,r){const s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function dw(t,e){const n=1-t;return n*n*e}function pw(t,e){return 2*(1-t)*t*e}function mw(t,e){return t*t*e}function Ta(t,e,n,i){return dw(t,e)+pw(t,n)+mw(t,i)}function gw(t,e){const n=1-t;return n*n*n*e}function vw(t,e){const n=1-t;return 3*n*n*t*e}function _w(t,e){return 3*(1-t)*t*t*e}function xw(t,e){return t*t*t*e}function Aa(t,e,n,i,r){return gw(t,e)+vw(t,n)+_w(t,i)+xw(t,r)}class Yx extends Zi{constructor(e=new Se,n=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new Se){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Aa(e,r.x,s.x,o.x,a.x),Aa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yw extends Zi{constructor(e=new O,n=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new O){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Aa(e,r.x,s.x,o.x,a.x),Aa(e,r.y,s.y,o.y,a.y),Aa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $x extends Zi{constructor(e=new Se,n=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Se){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Se){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mw extends Zi{constructor(e=new O,n=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new O){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new O){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zx extends Zi{constructor(e=new Se,n=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Se){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Ta(e,r.x,s.x,o.x),Ta(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kx extends Zi{constructor(e=new O,n=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new O){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Ta(e,r.x,s.x,o.x),Ta(e,r.y,s.y,o.y),Ta(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jx extends Zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Se){const i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],f=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(fg(a,l.x,u.x,f.x,h.x),fg(a,l.y,u.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new Se().fromArray(r))}return this}}var Dd=Object.freeze({__proto__:null,ArcCurve:hw,CatmullRomCurve3:qx,CubicBezierCurve:Yx,CubicBezierCurve3:yw,EllipseCurve:rm,LineCurve:$x,LineCurve3:Mw,QuadraticBezierCurve:Zx,QuadraticBezierCurve3:Kx,SplineCurve:Jx});class Sw extends Zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dd[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const f=l[u];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new Dd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class hg extends Sw{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new $x(this.currentPoint.clone(),new Se(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new Zx(this.currentPoint.clone(),new Se(e,n),new Se(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,o){const a=new Yx(this.currentPoint.clone(),new Se(e,n),new Se(i,r),new Se(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new Jx(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,n+l,i,r,s,o),this}absarc(e,n,i,r,s,o){return this.absellipse(e,n,i,i,r,s,o),this}ellipse(e,n,i,r,s,o,a,l){const u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+u,n+f,i,r,s,o,a,l),this}absellipse(e,n,i,r,s,o,a,l){const u=new rm(e,n,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Qx extends hg{constructor(e){super(e),this.uuid=Uo(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new hg().fromJSON(r))}return this}}function ww(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=jx(t,0,r,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=Rw(t,e,s,n)),t.length>80*n){a=t[0],l=t[1];let f=a,h=l;for(let c=n;c<r;c+=n){const g=t[c],x=t[c+1];g<a&&(a=g),x<l&&(l=x),g>f&&(f=g),x>h&&(h=x)}u=Math.max(f-a,h-l),u=u!==0?32767/u:0}return Ka(s,o,n,a,l,u,0),o}function jx(t,e,n,i,r){let s;if(r===kw(t,e,n,i)>0)for(let o=e;o<n;o+=i)s=dg(o/i|0,t[o],t[o+1],s);else for(let o=n-i;o>=e;o-=i)s=dg(o/i|0,t[o],t[o+1],s);return s&&Ro(s,s.next)&&(Qa(s),s=s.next),s}function ws(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Ro(n,n.next)||Ft(n.prev,n,n.next)===0)){if(Qa(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Ka(t,e,n,i,r,s,o){if(!t)return;!o&&s&&Iw(t,i,r,s);let a=t;for(;t.prev!==t.next;){const l=t.prev,u=t.next;if(s?Tw(t,i,r,s):Ew(t)){e.push(l.i,t.i,u.i),Qa(t),t=u.next,a=u.next;continue}if(t=u,t===a){o?o===1?(t=Aw(ws(t),e),Ka(t,e,n,i,r,s,2)):o===2&&bw(t,e,n,i,r,s):Ka(ws(t),e,n,i,r,s,1);break}}}function Ew(t){const e=t.prev,n=t,i=t.next;if(Ft(e,n,i)>=0)return!1;const r=e.x,s=n.x,o=i.x,a=e.y,l=n.y,u=i.y,f=Math.min(r,s,o),h=Math.min(a,l,u),c=Math.max(r,s,o),g=Math.max(a,l,u);let x=i.next;for(;x!==e;){if(x.x>=f&&x.x<=c&&x.y>=h&&x.y<=g&&fa(r,a,s,l,o,u,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Tw(t,e,n,i){const r=t.prev,s=t,o=t.next;if(Ft(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,f=r.y,h=s.y,c=o.y,g=Math.min(a,l,u),x=Math.min(f,h,c),w=Math.max(a,l,u),_=Math.max(f,h,c),d=Ud(g,x,e,n,i),p=Ud(w,_,e,n,i);let v=t.prevZ,M=t.nextZ;for(;v&&v.z>=d&&M&&M.z<=p;){if(v.x>=g&&v.x<=w&&v.y>=x&&v.y<=_&&v!==r&&v!==o&&fa(a,f,l,h,u,c,v.x,v.y)&&Ft(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=g&&M.x<=w&&M.y>=x&&M.y<=_&&M!==r&&M!==o&&fa(a,f,l,h,u,c,M.x,M.y)&&Ft(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=d;){if(v.x>=g&&v.x<=w&&v.y>=x&&v.y<=_&&v!==r&&v!==o&&fa(a,f,l,h,u,c,v.x,v.y)&&Ft(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=p;){if(M.x>=g&&M.x<=w&&M.y>=x&&M.y<=_&&M!==r&&M!==o&&fa(a,f,l,h,u,c,M.x,M.y)&&Ft(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Aw(t,e){let n=t;do{const i=n.prev,r=n.next.next;!Ro(i,r)&&ty(i,n,n.next,r)&&Ja(i,r)&&Ja(r,i)&&(e.push(i.i,n.i,r.i),Qa(n),Qa(n.next),n=t=r),n=n.next}while(n!==t);return ws(n)}function bw(t,e,n,i,r,s){let o=t;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fw(o,a)){let l=ny(o,a);o=ws(o,o.next),l=ws(l,l.next),Ka(o,e,n,i,r,s,0),Ka(l,e,n,i,r,s,0);return}a=a.next}o=o.next}while(o!==t)}function Rw(t,e,n,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:t.length,u=jx(t,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(Uw(u))}r.sort(Cw);for(let s=0;s<r.length;s++)n=Pw(r[s],n);return n}function Cw(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function Pw(t,e){const n=Lw(t,e);if(!n)return e;const i=ny(n,t);return ws(i,i.next),ws(n,n.next)}function Lw(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,o;if(Ro(t,n))return n;do{if(Ro(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const h=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>s&&(s=h,o=n.x<n.next.x?n:n.next,h===i))return o}n=n.next}while(n!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let f=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&ey(r<u?i:s,r,l,u,r<u?s:i,r,n.x,n.y)){const h=Math.abs(r-n.y)/(i-n.x);Ja(n,t)&&(h<f||h===f&&(n.x>o.x||n.x===o.x&&Nw(o,n)))&&(o=n,f=h)}n=n.next}while(n!==a);return o}function Nw(t,e){return Ft(t.prev,t,e.prev)<0&&Ft(e.next,t,t.next)<0}function Iw(t,e,n,i){let r=t;do r.z===0&&(r.z=Ud(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,Dw(r)}function Dw(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<n&&(a++,o=o.nextZ,!!o);u++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=o}s.nextZ=null,n*=2}while(e>1);return t}function Ud(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Uw(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function ey(t,e,n,i,r,s,o,a){return(r-o)*(e-a)>=(t-o)*(s-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function fa(t,e,n,i,r,s,o,a){return!(t===o&&e===a)&&ey(t,e,n,i,r,s,o,a)}function Fw(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Ow(t,e)&&(Ja(t,e)&&Ja(e,t)&&zw(t,e)&&(Ft(t.prev,t,e.prev)||Ft(t,e.prev,e))||Ro(t,e)&&Ft(t.prev,t,t.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Ro(t,e){return t.x===e.x&&t.y===e.y}function ty(t,e,n,i){const r=Jl(Ft(t,e,n)),s=Jl(Ft(t,e,i)),o=Jl(Ft(n,i,t)),a=Jl(Ft(n,i,e));return!!(r!==s&&o!==a||r===0&&Kl(t,n,e)||s===0&&Kl(t,i,e)||o===0&&Kl(n,t,i)||a===0&&Kl(n,e,i))}function Kl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Jl(t){return t>0?1:t<0?-1:0}function Ow(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&ty(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Ja(t,e){return Ft(t.prev,t,t.next)<0?Ft(t,e,t.next)>=0&&Ft(t,t.prev,e)>=0:Ft(t,e,t.prev)<0||Ft(t,t.next,e)<0}function zw(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function ny(t,e){const n=Fd(t.i,t.x,t.y),i=Fd(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function dg(t,e,n,i){const r=Fd(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Qa(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Fd(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kw(t,e,n,i){let r=0;for(let s=e,o=n-i;s<n;s+=i)r+=(t[o]-t[s])*(t[s+1]+t[o+1]),o=s;return r}class Bw{static triangulate(e,n,i=2){return ww(e,n,i)}}class ba{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return ba.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];pg(e),mg(i,e);let o=e.length;n.forEach(pg);for(let l=0;l<n.length;l++)r.push(o),o+=n[l].length,mg(i,n[l]);const a=Bw.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function pg(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function mg(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class om extends im{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new om(e.radius,e.detail)}}class Fc extends Lt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=nt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],f=1/n,h=new O,c=new Se,g=new O,x=new O,w=new O;let _=0,d=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:_=e[p+1].x-e[p].x,d=e[p+1].y-e[p].y,g.x=d*1,g.y=-_,g.z=d*0,w.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case e.length-1:w.normalize(),l.push(w.x,w.y,w.z);break;default:_=e[p+1].x-e[p].x,d=e[p+1].y-e[p].y,g.x=d*1,g.y=-_,g.z=d*0,x.copy(g),g.x+=w.x,g.y+=w.y,g.z+=w.z,g.normalize(),l.push(g.x,g.y,g.z),w.copy(x)}for(let p=0;p<=n;p++){const v=i+p*f*r,M=Math.sin(v),E=Math.cos(v);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*M,h.y=e[S].y,h.z=e[S].x*E,o.push(h.x,h.y,h.z),c.x=p/n,c.y=S/(e.length-1),a.push(c.x,c.y);const m=l[3*S+0]*M,y=l[3*S+1],R=l[3*S+0]*E;u.push(m,y,R)}}for(let p=0;p<n;p++)for(let v=0;v<e.length-1;v++){const M=v+p*e.length,E=M,S=M+e.length,m=M+e.length+1,y=M+1;s.push(E,S,y),s.push(m,y,S)}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fc(e.points,e.segments,e.phiStart,e.phiLength)}}class ll extends Lt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,f=l+1,h=e/a,c=n/l,g=[],x=[],w=[],_=[];for(let d=0;d<f;d++){const p=d*c-o;for(let v=0;v<u;v++){const M=v*h-s;x.push(M,-p,0),w.push(0,0,1),_.push(v/a),_.push(1-d/l)}}for(let d=0;d<l;d++)for(let p=0;p<a;p++){const v=p+u*d,M=p+u*(d+1),E=p+1+u*(d+1),S=p+1+u*d;g.push(v,M,S),g.push(M,E,S)}this.setIndex(g),this.setAttribute("position",new Ve(x,3)),this.setAttribute("normal",new Ve(w,3)),this.setAttribute("uv",new Ve(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.width,e.height,e.widthSegments,e.heightSegments)}}class Oc extends Lt{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],f=[];let h=e;const c=(n-e)/r,g=new O,x=new Se;for(let w=0;w<=r;w++){for(let _=0;_<=i;_++){const d=s+_/i*o;g.x=h*Math.cos(d),g.y=h*Math.sin(d),l.push(g.x,g.y,g.z),u.push(0,0,1),x.x=(g.x/n+1)/2,x.y=(g.y/n+1)/2,f.push(x.x,x.y)}h+=c}for(let w=0;w<r;w++){const _=w*(i+1);for(let d=0;d<i;d++){const p=d+_,v=p,M=p+i+1,E=p+i+2,S=p+1;a.push(v,M,S),a.push(M,E,S)}}this.setIndex(a),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class am extends Lt{constructor(e=new Qx([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let f=0;f<e.length;f++)u(e[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(s,3)),this.setAttribute("uv",new Ve(o,2));function u(f){const h=r.length/3,c=f.extractPoints(n);let g=c.shape;const x=c.holes;ba.isClockWise(g)===!1&&(g=g.reverse());for(let _=0,d=x.length;_<d;_++){const p=x[_];ba.isClockWise(p)===!0&&(x[_]=p.reverse())}const w=ba.triangulateShape(g,x);for(let _=0,d=x.length;_<d;_++){const p=x[_];g=g.concat(p)}for(let _=0,d=g.length;_<d;_++){const p=g[_];r.push(p.x,p.y,0),s.push(0,0,1),o.push(p.x,p.y)}for(let _=0,d=w.length;_<d;_++){const p=w[_],v=p[0]+h,M=p[1]+h,E=p[2]+h;i.push(v,M,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes;return Hw(n,e)}static fromJSON(e,n){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=n[e.shapes[r]];i.push(o)}return new am(i,e.curveSegments)}}function Hw(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){const r=t[n];e.shapes.push(r.uuid)}else e.shapes.push(t.uuid);return e}class Yi extends Lt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const f=[],h=new O,c=new O,g=[],x=[],w=[],_=[];for(let d=0;d<=i;d++){const p=[],v=d/i,M=o+v*a,E=e*Math.cos(M),S=Math.sqrt(e*e-E*E);let m=0;d===0&&o===0?m=.5/n:d===i&&l===Math.PI&&(m=-.5/n);for(let y=0;y<=n;y++){const R=y/n,T=r+R*s;h.x=-S*Math.cos(T),h.y=E,h.z=S*Math.sin(T),x.push(h.x,h.y,h.z),c.copy(h).normalize(),w.push(c.x,c.y,c.z),_.push(R+m,1-v),p.push(u++)}f.push(p)}for(let d=0;d<i;d++)for(let p=0;p<n;p++){const v=f[d][p+1],M=f[d][p],E=f[d+1][p],S=f[d+1][p+1];(d!==0||o>0)&&g.push(v,M,S),(d!==i-1||l<Math.PI)&&g.push(M,E,S)}this.setIndex(g),this.setAttribute("position",new Ve(x,3)),this.setAttribute("normal",new Ve(w,3)),this.setAttribute("uv",new Ve(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ul extends Lt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],f=[],h=[],c=new O,g=new O,x=new O;for(let w=0;w<=i;w++){const _=o+w/i*a;for(let d=0;d<=r;d++){const p=d/r*s;g.x=(e+n*Math.cos(_))*Math.cos(p),g.y=(e+n*Math.cos(_))*Math.sin(p),g.z=n*Math.sin(_),u.push(g.x,g.y,g.z),c.x=e*Math.cos(p),c.y=e*Math.sin(p),x.subVectors(g,c).normalize(),f.push(x.x,x.y,x.z),h.push(d/r),h.push(w/i)}}for(let w=1;w<=i;w++)for(let _=1;_<=r;_++){const d=(r+1)*w+_-1,p=(r+1)*(w-1)+_-1,v=(r+1)*(w-1)+_,M=(r+1)*w+_;l.push(d,p,M),l.push(p,v,M)}this.setIndex(l),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ul(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class lm extends Lt{constructor(e=new Kx(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(n,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new O,l=new O,u=new Se;let f=new O;const h=[],c=[],g=[],x=[];w(),this.setIndex(x),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(g,2));function w(){for(let v=0;v<n;v++)_(v);_(s===!1?n:0),p(),d()}function _(v){f=e.getPointAt(v/n,f);const M=o.normals[v],E=o.binormals[v];for(let S=0;S<=r;S++){const m=S/r*Math.PI*2,y=Math.sin(m),R=-Math.cos(m);l.x=R*M.x+y*E.x,l.y=R*M.y+y*E.y,l.z=R*M.z+y*E.z,l.normalize(),c.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let v=1;v<=n;v++)for(let M=1;M<=r;M++){const E=(r+1)*(v-1)+(M-1),S=(r+1)*v+(M-1),m=(r+1)*v+M,y=(r+1)*(v-1)+M;x.push(E,S,y),x.push(S,m,y)}}function p(){for(let v=0;v<=n;v++)for(let M=0;M<=r;M++)u.x=v/n,u.y=M/r,g.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new lm(new Dd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Co(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(gg(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(gg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function In(t){const e={};for(let n=0;n<t.length;n++){const i=Co(t[n]);for(const r in i)e[r]=i[r]}return e}function gg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Gw(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function iy(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const ja={clone:Co,merge:In};var Vw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ww=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vw,this.fragmentShader=Ww,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Co(e.uniforms),this.uniformsGroups=Gw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Le().setHex(r.value);break;case"v2":this.uniforms[i].value=new Se().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ry extends En{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class cs extends _r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xw extends _r{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Le(16777215),this.specular=new Le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Lc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vg extends _r{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class sy extends _r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Lc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qw extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Yw extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class zc extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class oy extends zc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Vf=new ut,_g=new O,xg=new O;class ay{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Za,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;_g.setFromMatrixPosition(e.matrixWorld),n.position.copy(_g),xg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(xg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Vf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Vf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===$a||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(Vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ql=new O,jl=new $i,Ui=new O;class ly extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ql,jl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,jl,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Ql,jl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,jl,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Tr=new O,yg=new Se,Mg=new Se;class Hn extends ly{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Nd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_f*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nd*2*Math.atan(Math.tan(_f*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,n){return this.getViewBounds(e,yg,Mg),n.subVectors(Mg,yg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(_f*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class $w extends ay{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}}class um extends zc{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new $w}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class cm extends ly{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Zw extends ay{constructor(){super(new cm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Od extends zc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Zw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Hs=-90,Gs=1;class zd extends sn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Hn(Hs,Gs,e,n);r.layers=this.layers,this.add(r);const s=new Hn(Hs,Gs,e,n);s.layers=this.layers,this.add(s);const o=new Hn(Hs,Gs,e,n);o.layers=this.layers,this.add(o);const a=new Hn(Hs,Gs,e,n);a.layers=this.layers,this.add(a);const l=new Hn(Hs,Gs,e,n);l.layers=this.layers,this.add(l);const u=new Hn(Hs,Gs,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,f]=this.children,h=e.getRenderTarget(),c=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(h,c,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class Kw extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Jw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Qw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Qw(){this._document.hidden===!1&&this.reset()}function Sg(t,e,n,i){const r=jw(i);switch(n){case Cx:return t*e;case Ic:return t*e/r.components*r.byteLength;case $p:return t*e/r.components*r.byteLength;case Ss:return t*e*2/r.components*r.byteLength;case Zp:return t*e*2/r.components*r.byteLength;case Px:return t*e*3/r.components*r.byteLength;case Gi:return t*e*4/r.components*r.byteLength;case Kp:return t*e*4/r.components*r.byteLength;case Lu:case Nu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Iu:case Du:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case id:case sd:return Math.max(t,16)*Math.max(e,8)/4;case nd:case rd:return Math.max(t,8)*Math.max(e,8)/2;case od:case ad:case ud:case cd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ld:case uc:case fd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case hd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case dd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case pd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case md:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case gd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case vd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case _d:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case xd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case yd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Md:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Sd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case wd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Ed:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Td:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Ad:case bd:case Rd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Cd:case Pd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case cc:case Ld:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function jw(t){switch(t){case jn:case Tx:return{byteLength:1,components:1};case Ya:case Ax:case Tn:return{byteLength:2,components:1};case qp:case Yp:return{byteLength:2,components:4};case qi:case Xp:case bi:return{byteLength:4,components:1};case bx:case Rx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zp}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uy(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function eE(t){const e=new WeakMap;function n(a,l){const u=a.array,f=a.usage,h=u.byteLength,c=t.createBuffer();t.bindBuffer(l,c),t.bufferData(l,u,f),a.onUploadCallback();let g;if(u instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?g=t.HALF_FLOAT:g=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=t.SHORT;else if(u instanceof Uint32Array)g=t.UNSIGNED_INT;else if(u instanceof Int32Array)g=t.INT;else if(u instanceof Int8Array)g=t.BYTE;else if(u instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const f=l.array,h=l.updateRanges;if(t.bindBuffer(u,a),h.length===0)t.bufferSubData(u,0,f);else{h.sort((g,x)=>g.start-x.start);let c=0;for(let g=1;g<h.length;g++){const x=h[c],w=h[g];w.start<=x.start+x.count+1?x.count=Math.max(x.count,w.start+w.count-x.start):(++c,h[c]=w)}h.length=c+1;for(let g=0,x=h.length;g<x;g++){const w=h[g];t.bufferSubData(u,w.start*f.BYTES_PER_ELEMENT,f,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var tE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nE=`#ifdef USE_ALPHAHASH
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
#endif`,iE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aE=`#ifdef USE_AOMAP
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
#endif`,lE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uE=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,cE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pE=`#ifdef USE_IRIDESCENCE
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
#endif`,mE=`#ifdef USE_BUMPMAP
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
#endif`,gE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_E=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ME=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,SE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,EE=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,TE=`vec3 transformedNormal = objectNormal;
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
#endif`,AE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,RE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,CE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,PE="gl_FragColor = linearToOutputTexel( gl_FragColor );",LE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,NE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,IE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,DE=`#ifdef USE_ENVMAP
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
#endif`,UE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,FE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,OE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,BE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,HE=`#ifdef USE_GRADIENTMAP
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
}`,GE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,VE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,WE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,XE=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,qE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,YE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$E=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ZE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,KE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,JE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,QE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jE=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,eT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,iT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,aT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cT=`#if defined( USE_POINTS_UV )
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
#endif`,fT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gT=`#ifdef USE_MORPHTARGETS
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
#endif`,vT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_T=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ST=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wT=`#ifdef USE_NORMALMAP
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
#endif`,ET=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,PT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,LT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,NT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,IT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,UT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,OT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,zT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,kT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,BT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,HT=`#ifdef USE_SKINNING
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
#endif`,GT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VT=`#ifdef USE_SKINNING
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
#endif`,WT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,XT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,YT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$T=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ZT=`#ifdef USE_TRANSMISSION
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
#endif`,KT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,JT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,QT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,jT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const e2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t2=`uniform sampler2D t2D;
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
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o2=`#include <common>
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
}`,a2=`#if DEPTH_PACKING == 3200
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
}`,l2=`#define DISTANCE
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
}`,u2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h2=`uniform float scale;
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
}`,d2=`uniform vec3 diffuse;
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
}`,p2=`#include <common>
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
}`,m2=`uniform vec3 diffuse;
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
}`,g2=`#define LAMBERT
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
}`,v2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,_2=`#define MATCAP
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
}`,x2=`#define MATCAP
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
}`,y2=`#define NORMAL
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
}`,M2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,S2=`#define PHONG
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
}`,w2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,E2=`#define STANDARD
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
}`,T2=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,A2=`#define TOON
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
}`,b2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,R2=`uniform float size;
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
}`,C2=`uniform vec3 diffuse;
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
}`,P2=`#include <common>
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
}`,L2=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,N2=`uniform float rotation;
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
}`,I2=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:tE,alphahash_pars_fragment:nE,alphamap_fragment:iE,alphamap_pars_fragment:rE,alphatest_fragment:sE,alphatest_pars_fragment:oE,aomap_fragment:aE,aomap_pars_fragment:lE,batching_pars_vertex:uE,batching_vertex:cE,begin_vertex:fE,beginnormal_vertex:hE,bsdfs:dE,iridescence_fragment:pE,bumpmap_pars_fragment:mE,clipping_planes_fragment:gE,clipping_planes_pars_fragment:vE,clipping_planes_pars_vertex:_E,clipping_planes_vertex:xE,color_fragment:yE,color_pars_fragment:ME,color_pars_vertex:SE,color_vertex:wE,common:EE,defaultnormal_vertex:TE,displacementmap_pars_vertex:AE,displacementmap_vertex:bE,emissivemap_fragment:RE,emissivemap_pars_fragment:CE,colorspace_fragment:PE,colorspace_pars_fragment:LE,envmap_fragment:NE,envmap_common_pars_fragment:IE,envmap_pars_fragment:DE,envmap_pars_vertex:UE,envmap_physical_pars_fragment:qE,envmap_vertex:FE,fog_vertex:OE,fog_pars_vertex:zE,fog_fragment:kE,fog_pars_fragment:BE,gradientmap_pars_fragment:HE,lightmap_pars_fragment:GE,lights_lambert_fragment:VE,lights_lambert_pars_fragment:WE,lights_pars_begin:XE,lights_toon_fragment:YE,lights_toon_pars_fragment:$E,lights_phong_fragment:ZE,lights_phong_pars_fragment:KE,lights_physical_fragment:JE,lights_physical_pars_fragment:QE,lights_fragment_begin:jE,lights_fragment_maps:eT,lights_fragment_end:tT,lightprobes_pars_fragment:nT,logdepthbuf_fragment:iT,logdepthbuf_pars_fragment:rT,logdepthbuf_pars_vertex:sT,logdepthbuf_vertex:oT,map_fragment:aT,map_pars_fragment:lT,map_particle_fragment:uT,map_particle_pars_fragment:cT,metalnessmap_fragment:fT,metalnessmap_pars_fragment:hT,morphinstance_vertex:dT,morphcolor_vertex:pT,morphnormal_vertex:mT,morphtarget_pars_vertex:gT,morphtarget_vertex:vT,normal_fragment_begin:_T,normal_fragment_maps:xT,normal_pars_fragment:yT,normal_pars_vertex:MT,normal_vertex:ST,normalmap_pars_fragment:wT,clearcoat_normal_fragment_begin:ET,clearcoat_normal_fragment_maps:TT,clearcoat_pars_fragment:AT,iridescence_pars_fragment:bT,opaque_fragment:RT,packing:CT,premultiplied_alpha_fragment:PT,project_vertex:LT,dithering_fragment:NT,dithering_pars_fragment:IT,roughnessmap_fragment:DT,roughnessmap_pars_fragment:UT,shadowmap_pars_fragment:FT,shadowmap_pars_vertex:OT,shadowmap_vertex:zT,shadowmask_pars_fragment:kT,skinbase_vertex:BT,skinning_pars_vertex:HT,skinning_vertex:GT,skinnormal_vertex:VT,specularmap_fragment:WT,specularmap_pars_fragment:XT,tonemapping_fragment:qT,tonemapping_pars_fragment:YT,transmission_fragment:$T,transmission_pars_fragment:ZT,uv_pars_fragment:KT,uv_pars_vertex:JT,uv_vertex:QT,worldpos_vertex:jT,background_vert:e2,background_frag:t2,backgroundCube_vert:n2,backgroundCube_frag:i2,cube_vert:r2,cube_frag:s2,depth_vert:o2,depth_frag:a2,distance_vert:l2,distance_frag:u2,equirect_vert:c2,equirect_frag:f2,linedashed_vert:h2,linedashed_frag:d2,meshbasic_vert:p2,meshbasic_frag:m2,meshlambert_vert:g2,meshlambert_frag:v2,meshmatcap_vert:_2,meshmatcap_frag:x2,meshnormal_vert:y2,meshnormal_frag:M2,meshphong_vert:S2,meshphong_frag:w2,meshphysical_vert:E2,meshphysical_frag:T2,meshtoon_vert:A2,meshtoon_frag:b2,points_vert:R2,points_frag:C2,shadow_vert:P2,shadow_frag:L2,sprite_vert:N2,sprite_frag:I2},Re={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},zi={basic:{uniforms:In([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:In([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:In([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:In([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:In([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Le(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:In([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:In([Re.points,Re.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:In([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:In([Re.common,Re.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:In([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:In([Re.sprite,Re.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:In([Re.common,Re.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:In([Re.lights,Re.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};zi.physical={uniforms:In([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const eu={r:0,b:0,g:0},D2=new ut,cy=new Ye;cy.set(-1,0,0,0,1,0,0,0,1);function U2(t,e,n,i,r,s){const o=new Le(0);let a=r===!0?0:1,l,u,f=null,h=0,c=null;function g(p){let v=p.isScene===!0?p.background:null;if(v&&v.isTexture){const M=p.backgroundBlurriness>0;v=e.get(v,M)}return v}function x(p){let v=!1;const M=g(p);M===null?_(o,a):M&&M.isColor&&(_(M,1),v=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function w(p,v){const M=g(v);M&&M.isCubeTexture?(u===void 0&&(u=new vt(new bs(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Co(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,S,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(D2.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(cy),u.material.toneMapped=lt.getTransfer(M.colorSpace)!==gt,(f!==M||h!==M.version||c!==t.toneMapping)&&(u.material.needsUpdate=!0,f=M,h=M.version,c=t.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new vt(new ll(2,2),new En({name:"BackgroundMaterial",uniforms:Co(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=lt.getTransfer(M.colorSpace)!==gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||c!==t.toneMapping)&&(l.material.needsUpdate=!0,f=M,h=M.version,c=t.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,v){p.getRGB(eu,iy(t)),n.buffers.color.setClear(eu.r,eu.g,eu.b,v,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,v=1){o.set(p),a=v,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(p){a=p,_(o,a)},render:x,addToRenderList:w,dispose:d}}function F2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=c(null);let s=r,o=!1;function a(b,P,U,I,V){let X=!1;const W=h(b,I,U,P);s!==W&&(s=W,u(s.object)),X=g(b,I,U,V),X&&x(b,I,U,V),V!==null&&e.update(V,t.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(b,P,U,I),V!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return t.createVertexArray()}function u(b){return t.bindVertexArray(b)}function f(b){return t.deleteVertexArray(b)}function h(b,P,U,I){const V=I.wireframe===!0;let X=i[P.id];X===void 0&&(X={},i[P.id]=X);const W=b.isInstancedMesh===!0?b.id:0;let F=X[W];F===void 0&&(F={},X[W]=F);let N=F[U.id];N===void 0&&(N={},F[U.id]=N);let D=N[V];return D===void 0&&(D=c(l()),N[V]=D),D}function c(b){const P=[],U=[],I=[];for(let V=0;V<n;V++)P[V]=0,U[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:I,object:b,attributes:{},index:null}}function g(b,P,U,I){const V=s.attributes,X=P.attributes;let W=0;const F=U.getAttributes();for(const N in F)if(F[N].location>=0){const k=V[N];let Q=X[N];if(Q===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),k===void 0||k.attribute!==Q||Q&&k.data!==Q.data)return!0;W++}return s.attributesNum!==W||s.index!==I}function x(b,P,U,I){const V={},X=P.attributes;let W=0;const F=U.getAttributes();for(const N in F)if(F[N].location>=0){let k=X[N];k===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(k=b.instanceColor));const Q={};Q.attribute=k,k&&k.data&&(Q.data=k.data),V[N]=Q,W++}s.attributes=V,s.attributesNum=W,s.index=I}function w(){const b=s.newAttributes;for(let P=0,U=b.length;P<U;P++)b[P]=0}function _(b){d(b,0)}function d(b,P){const U=s.newAttributes,I=s.enabledAttributes,V=s.attributeDivisors;U[b]=1,I[b]===0&&(t.enableVertexAttribArray(b),I[b]=1),V[b]!==P&&(t.vertexAttribDivisor(b,P),V[b]=P)}function p(){const b=s.newAttributes,P=s.enabledAttributes;for(let U=0,I=P.length;U<I;U++)P[U]!==b[U]&&(t.disableVertexAttribArray(U),P[U]=0)}function v(b,P,U,I,V,X,W){W===!0?t.vertexAttribIPointer(b,P,U,V,X):t.vertexAttribPointer(b,P,U,I,V,X)}function M(b,P,U,I){w();const V=I.attributes,X=U.getAttributes(),W=P.defaultAttributeValues;for(const F in X){const N=X[F];if(N.location>=0){let D=V[F];if(D===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(D=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(D=b.instanceColor)),D!==void 0){const k=D.normalized,Q=D.itemSize,fe=e.get(D);if(fe===void 0)continue;const q=fe.buffer,oe=fe.type,ce=fe.bytesPerElement,de=oe===t.INT||oe===t.UNSIGNED_INT||D.gpuType===Xp;if(D.isInterleavedBufferAttribute){const pe=D.data,Ne=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,Je=D.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let He=0;He<N.locationSize;He++)d(N.location+He,pe.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let He=0;He<N.locationSize;He++)_(N.location+He);t.bindBuffer(t.ARRAY_BUFFER,q);for(let He=0;He<N.locationSize;He++)v(N.location+He,Q/N.locationSize,oe,k,Ne*ce,(Je+Q/N.locationSize*He)*ce,de)}else{if(D.isInstancedBufferAttribute){for(let pe=0;pe<N.locationSize;pe++)d(N.location+pe,D.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let pe=0;pe<N.locationSize;pe++)_(N.location+pe);t.bindBuffer(t.ARRAY_BUFFER,q);for(let pe=0;pe<N.locationSize;pe++)v(N.location+pe,Q/N.locationSize,oe,k,Q*ce,Q/N.locationSize*pe*ce,de)}}else if(W!==void 0){const k=W[F];if(k!==void 0)switch(k.length){case 2:t.vertexAttrib2fv(N.location,k);break;case 3:t.vertexAttrib3fv(N.location,k);break;case 4:t.vertexAttrib4fv(N.location,k);break;default:t.vertexAttrib1fv(N.location,k)}}}}p()}function E(){R();for(const b in i){const P=i[b];for(const U in P){const I=P[U];for(const V in I){const X=I[V];for(const W in X)f(X[W].object),delete X[W];delete I[V]}}delete i[b]}}function S(b){if(i[b.id]===void 0)return;const P=i[b.id];for(const U in P){const I=P[U];for(const V in I){const X=I[V];for(const W in X)f(X[W].object),delete X[W];delete I[V]}}delete i[b.id]}function m(b){for(const P in i){const U=i[P];for(const I in U){const V=U[I];if(V[b.id]===void 0)continue;const X=V[b.id];for(const W in X)f(X[W].object),delete X[W];delete V[b.id]}}}function y(b){for(const P in i){const U=i[P],I=b.isInstancedMesh===!0?b.id:0,V=U[I];if(V!==void 0){for(const X in V){const W=V[X];for(const F in W)f(W[F].object),delete W[F];delete V[X]}delete U[I],Object.keys(U).length===0&&delete i[P]}}}function R(){T(),o=!0,s!==r&&(s=r,u(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:w,enableAttribute:_,disableUnusedAttributes:p}}function O2(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,f){f!==0&&(t.drawArraysInstanced(i,l,u,f),n.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let c=0;for(let g=0;g<f;g++)c+=u[g];n.update(c,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function z2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(m){return!(m!==Gi&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){const y=m===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==jn&&m!==bi&&!y&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const f=l(u);f!==u&&(Xe("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),p=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),S=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:p,maxVaryings:v,maxFragmentUniforms:M,maxSamples:E,samples:S}}function k2(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new sr,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,c){const g=h.length!==0||c||i!==0||r;return r=c,i=h.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,c){n=f(h,c,0)},this.setState=function(h,c,g){const x=h.clippingPlanes,w=h.clipIntersection,_=h.clipShadows,d=t.get(h);if(!r||x===null||x.length===0||s&&!_)s?f(null):u();else{const p=s?0:i,v=p*4;let M=d.clippingState||null;l.value=M,M=f(x,c,v,g);for(let E=0;E!==v;++E)M[E]=n[E];d.clippingState=M,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=p}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,c,g,x){const w=h!==null?h.length:0;let _=null;if(w!==0){if(_=l.value,x!==!0||_===null){const d=g+w*4,p=c.matrixWorldInverse;a.getNormalMatrix(p),(_===null||_.length<d)&&(_=new Float32Array(d));for(let v=0,M=g;v!==w;++v,M+=4)o.copy(h[v]).applyMatrix4(p,a),o.normal.toArray(_,M),_[M+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,_}}class fm extends bn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Vx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bs(5,5,5),s=new En({name:"CubemapFromEquirect",uniforms:Co(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:ps});s.uniforms.tEquirect.value=n;const o=new vt(r,s),a=n.minFilter;return n.minFilter===ur&&(n.minFilter=cn),new zd(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const wg=256,B2=3,H2=20,fy=256,hy=16,G2=3,V2=new O,W2=new Le;class el{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zd(1,10,null),this._boxMesh=new vt(new bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=V2}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,c=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(W2));const _=new zd(i,r,f);return _.position.copy(a),_.update(l,e),l.autoClear=h,l.autoClearColor=c,l.autoClearDepth=g,l.autoClearStencil=x,e.background=w,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ag(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(wg,B1(e))}_fromTexture(e,n){e.mapping===Eo||e.mapping===qa?this._setSize(e.image.length===0?wg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Eg(e,!1,!1),i=Math.log2(e)-B2;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Eg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Eo||e.mapping===qa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ag()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=X2(),this._integrationMaterial=q2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/hy);for(let o=0;o<=i;o++){const a=el.lodToRoughness(o,i);if(o>i-G2)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(fy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=Y2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Eg(t,e,n){return new fm(t,{minFilter:ur,generateMipmaps:e,type:Tn,colorSpace:fc,depthBuffer:n})}function cl(t,e,n){return new En({name:t,uniforms:e,vertexShader:je.cube_vert,fragmentShader:n,side:On,blending:ps,depthTest:!1,depthWrite:!1})}function X2(){return cl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function q2(){return cl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hy}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Y2(){return cl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Tg(){return cl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ag(){return cl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $2(t){let e=new WeakMap,n=new WeakMap,i=null;function r(c,g=!1){return c==null?null:g?o(c):s(c)}function s(c){if(c&&c.isTexture){const g=c.mapping;if(g===pf||g===mf)if(e.has(c)){const x=e.get(c).texture;return a(x,c.mapping)}else{const x=c.image;if(x&&x.height>0){const w=new fm(x.height);return w.fromEquirectangularTexture(t,c),e.set(c,w),c.addEventListener("dispose",u),a(w.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){const g=c.mapping,x=g===pf||g===mf,w=g===Eo||g===qa;if(x||w){let _=n.get(c);const d=_!==void 0?_.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return i===null&&(i=new el(t)),_=x?i.fromEquirectangular(c,_):i.fromCubemap(c,_),_.texture.pmremVersion=c.pmremVersion,n.set(c,_),_.texture;if(_!==void 0)return _.texture;{const p=c.image;return x&&p&&p.height>0||w&&p&&l(p)?(i===null&&(i=new el(t)),_=x?i.fromEquirectangular(c):i.fromCubemap(c),_.texture.pmremVersion=c.pmremVersion,n.set(c,_),c.addEventListener("dispose",f),_.texture):null}}}return c}function a(c,g){return g===pf?c.mapping=Eo:g===mf&&(c.mapping=qa),c}function l(c){let g=0;const x=6;for(let w=0;w<x;w++)c[w]!==void 0&&g++;return g===x}function u(c){const g=c.target;g.removeEventListener("dispose",u);const x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function f(c){const g=c.target;g.removeEventListener("dispose",f);const x=n.get(g);x!==void 0&&(n.delete(g),x.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function Z2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Uu("WebGLRenderer: "+i+" extension not supported."),r}}}function K2(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",a),delete r[x.id],o.unregister(x);const w=s.get(x);w&&(e.remove(w),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function u(x,w){return r[w.id]!==void 0||(w.addEventListener("dispose",a),r[w.id]=new WeakRef(w),o.register(w,w.id,w),n.memory.geometries++),w}function f(x){const w=x.attributes;for(const _ in w)e.update(w[_],t.ARRAY_BUFFER)}function h(x){const w=x.index,_=x.attributes.position;let d=0;if(_===void 0)return;const p=w!==null?w.array.length:_.array.length/3-1,v=_.count>=65535?kx:zx,M=new v(Math.ceil(p/3)*6,1),E=M.array;if(w!==null){const m=w.array;d=w.version;for(let y=0,R=0;y<p;y+=3){const T=m[y+0],b=m[y+1],P=m[y+2];E[R++]=T,E[R++]=b,E[R++]=b,E[R++]=P,E[R++]=P,E[R++]=T}}else{d=_.version;for(let m=0,y=0;m<p;m+=3){const R=m+0,T=m+1,b=m+2;E[y++]=R,E[y++]=T,E[y++]=T,E[y++]=b,E[y++]=b,E[y++]=R}}M.version=d;const S=s.get(x);S&&e.remove(S),s.set(x,M)}function c(x){const w=s.get(x);if(w){const _=x.index;_!==null&&w.version<_.version&&h(x)}else h(x);return s.get(x)}function g(){for(const x in r){const w=r[x].deref();w!==void 0&&l(w)}}return{get:u,update:f,getWireframeAttribute:c,dispose:g}}function J2(t,e,n){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,c){t.drawElements(i,c,s,h*o),n.update(c,i,1)}function u(h,c,g){g!==0&&(t.drawElementsInstanced(i,c,s,h*o,g),n.update(c,i,g))}function f(h,c,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,h,0,g);let w=0;for(let _=0;_<g;_++)w+=c[_];n.update(w,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function Q2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function j2(t,e,n){const i=new WeakMap,r=new Rt;function s(o,a,l){const u=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let c=i.get(a);if(c===void 0||c.count!==h){let T=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",T)};var g=T;c!==void 0&&c.texture.dispose();const x=a.morphAttributes.position!==void 0,w=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let M=0;x===!0&&(M=1),w===!0&&(M=2),_===!0&&(M=3);let E=a.attributes.position.count*M,S=1;E>e.maxTextureSize&&(S=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const m=new Float32Array(E*S*4*h),y=new Ux(m,E,S,h);y.type=bi,y.needsUpdate=!0;const R=M*4;for(let b=0;b<h;b++){const P=d[b],U=p[b],I=v[b],V=E*S*4*b;for(let X=0;X<P.count;X++){const W=X*R;x===!0&&(r.fromBufferAttribute(P,X),m[V+W+0]=r.x,m[V+W+1]=r.y,m[V+W+2]=r.z,m[V+W+3]=0),w===!0&&(r.fromBufferAttribute(U,X),m[V+W+4]=r.x,m[V+W+5]=r.y,m[V+W+6]=r.z,m[V+W+7]=0),_===!0&&(r.fromBufferAttribute(I,X),m[V+W+8]=r.x,m[V+W+9]=r.y,m[V+W+10]=r.z,m[V+W+11]=I.itemSize===4?r.w:1)}}c={count:h,texture:y,size:new Se(E,S)},i.set(a,c),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let x=0;for(let _=0;_<u.length;_++)x+=u[_];const w=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(t,"morphTargetBaseInfluence",w),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",c.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",c.size)}return{update:s}}function eA(t,e,n,i,r){let s=new WeakMap;function o(u){const f=r.render.frame,h=u.geometry,c=e.get(u,h);if(s.get(c)!==f&&(e.update(c),s.set(c,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==f&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){const g=u.skeleton;s.get(g)!==f&&(g.update(),s.set(g,f))}return c}function a(){s=new WeakMap}function l(u){const f=u.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:o,dispose:a}}const tA={[kp]:"LINEAR_TONE_MAPPING",[Bp]:"REINHARD_TONE_MAPPING",[Hp]:"CINEON_TONE_MAPPING",[Nc]:"ACES_FILMIC_TONE_MAPPING",[Vp]:"AGX_TONE_MAPPING",[Wp]:"NEUTRAL_TONE_MAPPING",[Gp]:"CUSTOM_TONE_MAPPING"};function nA(t,e,n,i,r,s){const o=new bn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const f=new Lt;f.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ve([0,2,0,0,2,0],2));const h=new ry({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new vt(f,h),g=new cm(-1,1,1,-1,0,1);let x=null,w=null,_=!1,d,p=null,v=[],M=!1;this.setSize=function(E,S){o.setSize(E,S),a!==null&&a.setSize(E,S),l!==null&&l.setSize(E,S);for(let m=0;m<v.length;m++){const y=v[m];y.setSize&&y.setSize(E,S)}},this.setEffects=function(E){v=E,M=v.length>0&&v[0].isRenderPass===!0;const S=o.width,m=o.height;v.length>0&&a===null&&(a=new bn(S,m,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(S,m,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));const y=r===!0&&v.some(R=>R.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&u===null&&(u=new bo(S,m),s===!0&&(u.format=Dr,u.type=To)),o.dispose(),o.depthTexture=y?u:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let R=0;R<v.length;R++){const T=v[R];T.setSize&&T.setSize(S,m),y&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(u)}},this.begin=function(E,S){if(_||E.toneMapping===fr&&v.length===0)return!1;if(p=S,S!==null){const m=S.width,y=S.height;(o.width!==m||o.height!==y)&&this.setSize(m,y)}return M===!1&&E.setRenderTarget(o),d=E.toneMapping,E.toneMapping=fr,!0},this.hasRenderPass=function(){return M},this.end=function(E,S){E.toneMapping=d,_=!0;let m=o,y=a;for(let R=0;R<v.length;R++){const T=v[R];T.enabled!==!1&&(T.render(E,y,m,S),T.needsSwap!==!1&&(m=y,y=y===a?l:a))}if(x!==E.outputColorSpace||w!==E.toneMapping){x=E.outputColorSpace,w=E.toneMapping,h.defines={},lt.getTransfer(x)===gt&&(h.defines.SRGB_TRANSFER="");const R=tA[w];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=m.texture,E.setRenderTarget(p),E.render(c,g),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}const dy=new An,py=new bo(1,1),my=new Wx(1),gy=new Ux,vy=new $1,_y=new Vx,bg=[],Rg=[],Cg=new Float32Array(16),Pg=new Float32Array(9),Lg=new Float32Array(4);function Oo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=bg[r];if(s===void 0&&(s=new Float32Array(r),bg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Qt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function kc(t,e){let n=Rg[e];n===void 0&&(n=new Int32Array(e),Rg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function iA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function rA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2fv(this.addr,e),jt(n,e)}}function sA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Qt(n,e))return;t.uniform3fv(this.addr,e),jt(n,e)}}function oA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4fv(this.addr,e),jt(n,e)}}function aA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),jt(n,e)}else{if(Qt(n,i))return;Lg.set(i),t.uniformMatrix2fv(this.addr,!1,Lg),jt(n,i)}}function lA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),jt(n,e)}else{if(Qt(n,i))return;Pg.set(i),t.uniformMatrix3fv(this.addr,!1,Pg),jt(n,i)}}function uA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),jt(n,e)}else{if(Qt(n,i))return;Cg.set(i),t.uniformMatrix4fv(this.addr,!1,Cg),jt(n,i)}}function cA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function fA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2iv(this.addr,e),jt(n,e)}}function hA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3iv(this.addr,e),jt(n,e)}}function dA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4iv(this.addr,e),jt(n,e)}}function pA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function mA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2uiv(this.addr,e),jt(n,e)}}function gA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3uiv(this.addr,e),jt(n,e)}}function vA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4uiv(this.addr,e),jt(n,e)}}function Bc(t){return t.version===0&&(t.compareFunction=Ix,t.needsUpdate=!0),t}function _A(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Bc(py):s=dy,n.setTexture2D(e||s,r)}function xA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||vy,r)}function yA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Bc(my):s=_y,n.setTextureCube(e||s,r)}function MA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||gy,r)}function SA(t){switch(t){case 5126:return iA;case 35664:return rA;case 35665:return sA;case 35666:return oA;case 35674:return aA;case 35675:return lA;case 35676:return uA;case 5124:case 35670:return cA;case 35667:case 35671:return fA;case 35668:case 35672:return hA;case 35669:case 35673:return dA;case 5125:return pA;case 36294:return mA;case 36295:return gA;case 36296:return vA;case 35678:case 36198:case 36298:case 36306:case 35682:return _A;case 35679:case 36299:case 36307:return xA;case 35680:case 36300:case 36308:case 36293:return yA;case 36289:case 36303:case 36311:case 36292:return MA}}function wA(t,e){t.uniform1fv(this.addr,e)}function EA(t,e){const n=Oo(e,this.size,2);t.uniform2fv(this.addr,n)}function TA(t,e){const n=Oo(e,this.size,3);t.uniform3fv(this.addr,n)}function AA(t,e){const n=Oo(e,this.size,4);t.uniform4fv(this.addr,n)}function bA(t,e){const n=Oo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function RA(t,e){const n=Oo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function CA(t,e){const n=Oo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function PA(t,e){t.uniform1iv(this.addr,e)}function LA(t,e){t.uniform2iv(this.addr,e)}function NA(t,e){t.uniform3iv(this.addr,e)}function IA(t,e){t.uniform4iv(this.addr,e)}function DA(t,e){t.uniform1uiv(this.addr,e)}function UA(t,e){t.uniform2uiv(this.addr,e)}function FA(t,e){t.uniform3uiv(this.addr,e)}function OA(t,e){t.uniform4uiv(this.addr,e)}function zA(t,e,n){const i=this.cache,r=e.length,s=kc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Bc(py):o=dy;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function kA(t,e,n){const i=this.cache,r=e.length,s=kc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||vy,s[o])}function BA(t,e,n){const i=this.cache,r=e.length,s=kc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Bc(my):o=_y;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function HA(t,e,n){const i=this.cache,r=e.length,s=kc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||gy,s[o])}function GA(t){switch(t){case 5126:return wA;case 35664:return EA;case 35665:return TA;case 35666:return AA;case 35674:return bA;case 35675:return RA;case 35676:return CA;case 5124:case 35670:return PA;case 35667:case 35671:return LA;case 35668:case 35672:return NA;case 35669:case 35673:return IA;case 5125:return DA;case 36294:return UA;case 36295:return FA;case 36296:return OA;case 35678:case 36198:case 36298:case 36306:case 35682:return zA;case 35679:case 36299:case 36307:return kA;case 35680:case 36300:case 36308:case 36293:return BA;case 36289:case 36303:case 36311:case 36292:return HA}}class VA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=SA(n.type)}}class WA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=GA(n.type)}}class XA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Wf=/(\w+)(\])?(\[|\.)?/g;function Ng(t,e){t.seq.push(e),t.map[e.id]=e}function qA(t,e,n){const i=t.name,r=i.length;for(Wf.lastIndex=0;;){const s=Wf.exec(i),o=Wf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Ng(n,u===void 0?new VA(a,t,e):new WA(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new XA(a),Ng(n,h)),n=h}}}class Fu{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);qA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Ig(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const YA=37297;let $A=0;function ZA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Dg=new Ye;function KA(t){lt._getMatrix(Dg,lt.workingColorSpace,t);const e=`mat3( ${Dg.elements.map(n=>n.toFixed(4))} )`;switch(lt.getTransfer(t)){case hc:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ug(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+ZA(t.getShaderSource(e),a)}else return s}function JA(t,e){const n=KA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const QA={[kp]:"Linear",[Bp]:"Reinhard",[Hp]:"Cineon",[Nc]:"ACESFilmic",[Vp]:"AgX",[Wp]:"Neutral",[Gp]:"Custom"};function jA(t,e){const n=QA[e];return n===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const tu=new O;function eb(){lt.getLuminanceCoefficients(tu);const t=tu.x.toFixed(4),e=tu.y.toFixed(4),n=tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function nb(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function ib(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function ha(t){return t!==""}function Fg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Og(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const rb=/^[ \t]*#include +<([\w\d./]+)>/gm;function kd(t){return t.replace(rb,sb)}function sb(t,e){const n=je[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kd(n)}const ob=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zg(t){return t.replace(ob,ab)}function ab(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const lb={[Pu]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};function ub(t){return lb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const cb={[qa]:"ENVMAP_MODE_REFRACTION"};function fb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":cb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const hb={[Lc]:"ENVMAP_BLENDING_MULTIPLY",[w1]:"ENVMAP_BLENDING_MIX",[E1]:"ENVMAP_BLENDING_ADD"};function db(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":hb[t.combine]||"ENVMAP_BLENDING_NONE"}function pb(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=ub(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=fb(n),h=db(n),c=tb(n),g=nb(s),x=r.createProgram();let w,_,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(w=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ha).join(`
`),w.length>0&&(w+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ha).join(`
`),_.length>0&&(_+=`
`)):(w=[kg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),_=[kg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==fr?"#define TONE_MAPPING":"",n.toneMapping!==fr?je.tonemapping_pars_fragment:"",n.toneMapping!==fr?jA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,JA("linearToOutputTexel",n.outputColorSpace),eb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ha).join(`
`)),o=kd(o),o=Fg(o,n),o=Og(o,n),a=kd(a),a=Fg(a,n),a=Og(a,n),o=zg(o),a=zg(a),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,w=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,_=["#define varying in",n.glslVersion===B0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===B0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const p=d+w+o,v=d+_+a,M=Ig(r,r.VERTEX_SHADER,p),E=Ig(r,r.FRAGMENT_SHADER,v);r.attachShader(x,M),r.attachShader(x,E),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function S(T){if(t.debug.checkShaderErrors){const b=r.getProgramInfoLog(x)||"",P=r.getShaderInfoLog(M)||"",U=r.getShaderInfoLog(E)||"",I=b.trim(),V=P.trim(),X=U.trim();let W=!0,F=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(W=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,M,E);else{const N=Ug(r,M,"vertex"),D=Ug(r,E,"fragment");dt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+N+`
`+D)}else I!==""?Xe("WebGLProgram: Program Info Log:",I):(V===""||X==="")&&(F=!1);F&&(T.diagnostics={runnable:W,programLog:I,vertexShader:{log:V,prefix:w},fragmentShader:{log:X,prefix:_}})}r.deleteShader(M),r.deleteShader(E),m=new Fu(r,x),y=ib(r,x)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(x,YA)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$A++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}let mb=0;class gb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new vb(e),n.set(e,i)),i}}class vb{constructor(e){this.id=mb++,this.code=e,this.usedTimes=0}}function _b(t){return t===Ss||t===uc||t===cc}function xb(t,e,n,i,r,s){const o=new Fx,a=new gb,l=new Set,u=[],f=new Map,h=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,y,R,T,b,P){const U=T.fog,I=b.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,W=e.get(m.envMap||V,X),F=c[m.type];let N=i.precision;m.precision!==null&&(N=i.getMaxPrecision(m.precision),N!==m.precision&&Xe("WebGLProgram.getParameters:",m.precision,"not supported, using",N,"instead."));const D=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,k=D!==void 0?D.length:0;let Q=0;I.morphAttributes.position!==void 0&&(Q=1),I.morphAttributes.normal!==void 0&&(Q=2),I.morphAttributes.color!==void 0&&(Q=3);let fe,q,oe,ce;if(F){const ye=zi[F];fe=ye.vertexShader,q=ye.fragmentShader}else{fe=m.vertexShader,q=m.fragmentShader;const ye=a.getVertexShaderStage(m),Qe=a.getFragmentShaderStage(m);a.update(m,ye,Qe),oe=ye.id,ce=Qe.id}const de=t.getRenderTarget(),pe=t.state.buffers.depth.getReversed(),Ne=b.isInstancedMesh===!0,Je=b.isBatchedMesh===!0,He=!!m.map,tt=!!m.matcap,qe=!!W,We=qe&&W.isPMREMTexture===!0,At=!!m.aoMap,pt=!!m.lightMap,he=!!m.bumpMap&&m.wireframe===!1,ke=!!m.normalMap,st=!!m.displacementMap,Ke=!!m.emissiveMap,mt=!!m.metalnessMap,it=!!m.roughnessMap,$e=m.anisotropy>0,H=m.clearcoat>0,et=m.diffuseRoughness>0,ne=m.dispersion>0,De=m.retroreflectivity>0,ae=m.iridescence>0,Ge=m.sheen>0,Ee=m.transmission>0,Ce=$e&&!!m.anisotropyMap,L=H&&!!m.clearcoatMap,A=H&&!!m.clearcoatNormalMap,$=H&&!!m.clearcoatRoughnessMap,le=et&&!!m.diffuseRoughnessMap,se=ae&&!!m.iridescenceMap,me=ae&&!!m.iridescenceThicknessMap,ve=Ge&&!!m.sheenColorMap,te=Ge&&!!m.sheenRoughnessMap,ie=!!m.specularMap,_e=!!m.specularColorMap,z=!!m.specularIntensityMap,re=Ee&&!!m.transmissionMap,ee=Ee&&!!m.thicknessMap,we=!!m.gradientMap,Me=!!m.alphaMap,B=m.alphaTest>0,J=!!m.alphaHash,ue=!!m.extensions;let Y=fr;m.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Y=t.toneMapping);const ge=We?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ue={shaderID:F,shaderType:m.type,shaderName:m.name,vertexShader:fe,fragmentShader:q,defines:m.defines,customVertexShaderID:oe,customFragmentShaderID:ce,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:N,batching:Je,batchingColor:Je&&b._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&b.instanceColor!==null,instancingMorph:Ne&&b.morphTexture!==null,outputColorSpace:de===null?t.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:He,matcap:tt,envMap:qe,envMapMode:qe&&W.mapping,envMapPMREM:We,envMapMaxLod:We?ge.length-1:null,envMapSize:We?ge[0].width:null,aoMap:At,lightMap:pt,bumpMap:he,normalMap:ke,displacementMap:st,emissiveMap:Ke,normalMapObjectSpace:ke&&m.normalMapType===b1,normalMapTangentSpace:ke&&m.normalMapType===Ao,packedNormalMap:ke&&m.normalMapType===Ao&&_b(m.normalMap.format),metalnessMap:mt,roughnessMap:it,anisotropy:$e,anisotropyMap:Ce,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:et,diffuseRoughnessMap:le,dispersion:ne,retroreflection:De,iridescence:ae,iridescenceMap:se,iridescenceThicknessMap:me,sheen:Ge,sheenColorMap:ve,sheenRoughnessMap:te,specularMap:ie,specularColorMap:_e,specularIntensityMap:z,transmission:Ee,transmissionMap:re,thicknessMap:ee,gradientMap:we,opaque:m.transparent===!1&&m.blending===Ea&&m.alphaToCoverage===!1,alphaMap:Me,alphaTest:B,alphaHash:J,combine:m.combine,mapUv:He&&g(m.map.channel),aoMapUv:At&&g(m.aoMap.channel),lightMapUv:pt&&g(m.lightMap.channel),bumpMapUv:he&&g(m.bumpMap.channel),normalMapUv:ke&&g(m.normalMap.channel),displacementMapUv:st&&g(m.displacementMap.channel),emissiveMapUv:Ke&&g(m.emissiveMap.channel),metalnessMapUv:mt&&g(m.metalnessMap.channel),roughnessMapUv:it&&g(m.roughnessMap.channel),anisotropyMapUv:Ce&&g(m.anisotropyMap.channel),clearcoatMapUv:L&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:se&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:me&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:te&&g(m.sheenRoughnessMap.channel),specularMapUv:ie&&g(m.specularMap.channel),specularColorMapUv:_e&&g(m.specularColorMap.channel),specularIntensityMapUv:z&&g(m.specularIntensityMap.channel),transmissionMapUv:re&&g(m.transmissionMap.channel),thicknessMapUv:ee&&g(m.thicknessMap.channel),alphaMapUv:Me&&g(m.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ke||$e),vertexNormals:!!I.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!I.attributes.uv&&(He||Me),fog:!!U,useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||I.attributes.normal===void 0&&ke===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:Q,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:P.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:Y,decodeVideoTexture:He&&m.map.isVideoTexture===!0&&lt.getTransfer(m.map.colorSpace)===gt,decodeVideoTextureEmissive:Ke&&m.emissiveMap.isVideoTexture===!0&&lt.getTransfer(m.emissiveMap.colorSpace)===gt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Qn,flipSided:m.side===On,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ue&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&m.extensions.multiDraw===!0||Je)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function w(m){const y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(const R in m.defines)y.push(R),y.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(_(y,m),d(y,m),y.push(t.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()}function _(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbes),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function d(m,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function p(m){const y=c[m.type];let R;if(y){const T=zi[y];R=ja.clone(T.uniforms)}else R=m.uniforms;return R}function v(m,y){let R=f.get(y);return R!==void 0?++R.usedTimes:(R=new pb(t,y,m,r),u.push(R),f.set(y,R)),R}function M(m){if(--m.usedTimes===0){const y=u.indexOf(m);u[y]=u[u.length-1],u.pop(),f.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function S(){a.dispose()}return{getParameters:x,getProgramCacheKey:w,getUniforms:p,acquireProgram:v,releaseProgram:M,releaseShaderCache:E,programs:u,dispose:S}}function yb(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function Mb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Bg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Hg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(c){let g=0;return c.isInstancedMesh&&(g+=2),c.isSkinnedMesh&&(g+=1),g}function a(c,g,x,w,_,d){let p=t[e];return p===void 0?(p={id:c.id,object:c,geometry:g,material:x,materialVariant:o(c),groupOrder:w,renderOrder:c.renderOrder,z:_,group:d},t[e]=p):(p.id=c.id,p.object=c,p.geometry=g,p.material=x,p.materialVariant=o(c),p.groupOrder=w,p.renderOrder=c.renderOrder,p.z=_,p.group=d),e++,p}function l(c,g,x,w,_,d,p){p.reversedDepth===!0&&(_=-_);const v=a(c,g,x,w,_,d);x.transmission>0?i.push(v):x.transparent===!0?r.push(v):n.push(v)}function u(c,g,x,w,_,d){const p=a(c,g,x,w,_,d);x.transmission>0?i.unshift(p):x.transparent===!0?r.unshift(p):n.unshift(p)}function f(c,g){n.length>1&&n.sort(c||Mb),i.length>1&&i.sort(g||Bg),r.length>1&&r.sort(g||Bg)}function h(){for(let c=e,g=t.length;c<g;c++){const x=t[c];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:f}}function Sb(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Hg,t.set(i,[o])):r>=s.length?(o=new Hg,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function wb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new Le};break;case"SpotLight":n={position:new O,direction:new O,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Le,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":n={color:new Le,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=n,n}}}function Eb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let Tb=0;function Ab(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function bb(t){const e=new wb,n=Eb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new O);const r=new O,s=new ut,o=new ut;function a(u){let f=0,h=0,c=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let g=0,x=0,w=0,_=0,d=0,p=0,v=0,M=0,E=0,S=0,m=0,y=0,R=0,T=0;u.sort(Ab);for(let P=0,U=u.length;P<U;P++){const I=u[P],V=I.color,X=I.intensity,W=I.distance;let F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ss?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=V.r*X,h+=V.g*X,c+=V.b*X;else if(I.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(I.sh.coefficients[N],X);T++}else if(I.isSunLight){const N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const D=I.shadow,k=n.get(I);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[x]=k,i.sunShadowMap[x]=F;const Q=D.getViewportCount();for(let fe=0;fe<Q;fe++)i.sunShadowMatrix[w+fe]=D.getMatrix(fe),i.sunShadowCascade[w+fe]=D._cascadeData[fe];w+=Q,x++}i.sun[g]=N,g++}else if(I.isDirectionalLight){const N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const D=I.shadow,k=n.get(I);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,i.directionalShadow[_]=k,i.directionalShadowMap[_]=F,i.directionalShadowMatrix[_]=I.shadow.matrix,E++}i.directional[_]=N,_++}else if(I.isSpotLight){const N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(V).multiplyScalar(X),N.distance=W,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,i.spot[p]=N;const D=I.shadow;if(I.map&&(i.spotLightMap[y]=I.map,y++,D.updateMatrices(I),I.castShadow&&R++),i.spotLightMatrix[p]=D.matrix,I.castShadow){const k=n.get(I);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,i.spotShadow[p]=k,i.spotShadowMap[p]=F,m++}p++}else if(I.isRectAreaLight){const N=e.get(I);N.color.copy(V).multiplyScalar(X),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),i.rectArea[v]=N,v++}else if(I.isPointLight){const N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){const D=I.shadow,k=n.get(I);k.shadowIntensity=D.intensity,k.shadowBias=D.bias,k.shadowNormalBias=D.normalBias,k.shadowRadius=D.radius,k.shadowMapSize=D.mapSize,k.shadowCameraNear=D.camera.near,k.shadowCameraFar=D.camera.far,i.pointShadow[d]=k,i.pointShadowMap[d]=F,i.pointShadowMatrix[d]=I.shadow.matrix,S++}i.point[d]=N,d++}else if(I.isHemisphereLight){const N=e.get(I);N.skyColor.copy(I.color).multiplyScalar(X),N.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[M]=N,M++}}v>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=c;const b=i.hash;(b.sunLength!==g||b.directionalLength!==_||b.pointLength!==d||b.spotLength!==p||b.rectAreaLength!==v||b.hemiLength!==M||b.numSunShadows!==x||b.numDirectionalShadows!==E||b.numPointShadows!==S||b.numSpotShadows!==m||b.numSpotMaps!==y||b.numLightProbes!==T)&&(i.sun.length=g,i.directional.length=_,i.spot.length=p,i.rectArea.length=v,i.point.length=d,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,b.sunLength=g,b.directionalLength=_,b.pointLength=d,b.spotLength=p,b.rectAreaLength=v,b.hemiLength=M,b.numSunShadows=x,b.numDirectionalShadows=E,b.numPointShadows=S,b.numSpotShadows=m,b.numSpotMaps=y,b.numLightProbes=T,i.version=Tb++)}function l(u,f){let h=0,c=0,g=0,x=0,w=0,_=0;const d=f.matrixWorldInverse;for(let p=0,v=u.length;p<v;p++){const M=u[p];if(M.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),h++}else if(M.isDirectionalLight){const E=i.directional[c];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),c++}else if(M.isSpotLight){const E=i.spot[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),x++}else if(M.isRectAreaLight){const E=i.rectArea[w];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),w++}else if(M.isPointLight){const E=i.point[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),g++}else if(M.isHemisphereLight){const E=i.hemi[_];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),_++}}}return{setup:a,setupView:l,state:i}}function Gg(t){const e=new bb(t),n=[],i=[],r=[];function s(h){f.camera=h,n.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):n.push(h)}function a(h){i.push(h)}function l(){e.setup(n),r.sort((h,c)=>h.priority-c.priority||h.id-c.id)}function u(h){e.setupView(n,h)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function Rb(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Gg(t),e.set(r,[a])):s>=o.length?(a=new Gg(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const Cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Lb=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Nb=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Vg=new ut,ea=new O,Xf=new O;function Ib(t,e,n){let i=new Za;const r=new Se,s=new Se,o=new Rt,a=new qw,l=new Yw,u={},f=n.maxTextureSize,h={[ys]:On,[On]:ys,[Qn]:Qn},c=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Cb,fragmentShader:Pb}),g=c.clone();g.defines.HORIZONTAL_PASS=1;const x=new Lt;x.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new vt(x,c),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pu;let d=this.type;this.render=function(S,m,y){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||S.length===0)return;this.type===Mx&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pu);const R=t.getRenderTarget(),T=t.getActiveCubeFace(),b=t.getActiveMipmapLevel(),P=t.state;P.setBlending(ps),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const U=d!==this.type;U&&m.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=S.length;I<V;I++){const X=S[I],W=X.shadow;if(W===void 0){Xe("WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const F=W.getFrameExtents();r.multiply(F),s.copy(W.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/F.x),r.x=s.x*F.x,W.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/F.y),r.y=s.y*F.y,W.mapSize.y=s.y));const N=t.state.buffers.depth.getReversed();if(W.camera._reversedDepth=N,W.map===null||U===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ca){if(X.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new bn(r.x,r.y,{format:Ss,type:Tn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),W.map.texture.name=X.name+".shadowMap",W.map.depthTexture=new bo(r.x,r.y,bi),W.map.depthTexture.name=X.name+".shadowMapDepth",W.map.depthTexture.format=Xr,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=un,W.map.depthTexture.magFilter=un}else X.isPointLight?(W.map=new fm(r.x),W.map.depthTexture=new Wx(r.x,qi)):(W.map=new bn(r.x,r.y),W.map.depthTexture=new bo(r.x,r.y,qi)),W.map.depthTexture.name=X.name+".shadowMap",W.map.depthTexture.format=Xr,this.type===Pu?(W.map.depthTexture.compareFunction=N?Nx:Lx,W.map.depthTexture.minFilter=cn,W.map.depthTexture.magFilter=cn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=un,W.map.depthTexture.magFilter=un);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);const D=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();X.isPointLight!==!0&&W.updateMatrices(X,y);const k=W.camera.layers.mask&4294967294?W.camera.layers:y.layers;for(let Q=0;Q<D;Q++){const fe=W.getCamera(Q);if(X.isPointLight){const q=W.camera,oe=W.matrix,ce=X.distance||q.far;ce!==q.far&&(q.far=ce,q.updateProjectionMatrix()),ea.setFromMatrixPosition(X.matrixWorld),q.position.copy(ea),Xf.copy(q.position),Xf.add(Lb[Q]),q.up.copy(Nb[Q]),q.lookAt(Xf),q.updateMatrixWorld(),oe.makeTranslation(-ea.x,-ea.y,-ea.z),Vg.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Vg,q.coordinateSystem,q.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)t.setRenderTarget(W.map,Q),t.clear();else{Q===0&&(t.setRenderTarget(W.map),t.clear());const q=W.getViewport(Q);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),P.viewport(o)}i=W.getFrustum(Q),M(m,y,fe,X,k,this.type)}W.isPointLightShadow!==!0&&this.type===ca&&p(W,y),W.needsUpdate=!1}d=this.type,_.needsUpdate=!1,t.setRenderTarget(R,T,b)};function p(S,m){const y=e.update(w);c.defines.VSM_SAMPLES!==S.blurSamples&&(c.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,c.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new bn(r.x,r.y,{format:Ss,type:Tn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),c.uniforms.shadow_pass.value=S.map.depthTexture,c.uniforms.resolution.value.set(S.map.width,S.map.height),c.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(m,null,y,c,w,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(m,null,y,g,w,null)}function v(S,m,y,R){let T=null;const b=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(b!==void 0)T=b;else if(T=y.isPointLight===!0?l:a,t.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const P=T.uuid,U=m.uuid;let I=u[P];I===void 0&&(I={},u[P]=I);let V=I[U];V===void 0&&(V=T.clone(),I[U]=V,m.addEventListener("dispose",E)),T=V}if(T.visible=m.visible,T.wireframe=m.wireframe,R===ca?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:h[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const P=t.properties.get(T);P.light=y}return T}function M(S,m,y,R,T,b){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===ca)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);const I=e.update(S),V=S.material;if(Array.isArray(V)){const X=I.groups;for(let W=0,F=X.length;W<F;W++){const N=X[W],D=V[N.materialIndex];if(D&&D.visible){const k=v(S,D,R,b);S.onBeforeShadow(t,S,m,y,I,k,N),t.renderBufferDirect(y,null,I,k,S,N),S.onAfterShadow(t,S,m,y,I,k,N)}}}else if(V.visible){const X=v(S,V,R,b);S.onBeforeShadow(t,S,m,y,I,X,null),t.renderBufferDirect(y,null,I,X,S,null),S.onAfterShadow(t,S,m,y,I,X,null)}}const U=S.children;for(let I=0,V=U.length;I<V;I++)M(U[I],m,y,R,T,b)}function E(S){S.target.removeEventListener("dispose",E);for(const y in u){const R=u[y],T=S.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function Db(t,e){function n(){let z=!1;const re=new Rt;let ee=null;const we=new Rt(0,0,0,0);return{setMask:function(Me){ee!==Me&&!z&&(t.colorMask(Me,Me,Me,Me),ee=Me)},setLocked:function(Me){z=Me},setClear:function(Me,B,J,ue,Y){Y===!0&&(Me*=ue,B*=ue,J*=ue),re.set(Me,B,J,ue),we.equals(re)===!1&&(t.clearColor(Me,B,J,ue),we.copy(re))},reset:function(){z=!1,ee=null,we.set(-1,0,0,0)}}}function i(){let z=!1,re=!1,ee=null,we=null,Me=null;return{setReversed:function(B){if(re!==B){const J=e.get("EXT_clip_control");B?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),re=B;const ue=Me;Me=null,this.setClear(ue)}},getReversed:function(){return re},setTest:function(B){B?pe(t.DEPTH_TEST):Ne(t.DEPTH_TEST)},setMask:function(B){ee!==B&&!z&&(t.depthMask(B),ee=B)},setFunc:function(B){if(re&&(B=z1[B]),we!==B){switch(B){case $h:t.depthFunc(t.NEVER);break;case Zh:t.depthFunc(t.ALWAYS);break;case Kh:t.depthFunc(t.LESS);break;case Xa:t.depthFunc(t.LEQUAL);break;case Jh:t.depthFunc(t.EQUAL);break;case Qh:t.depthFunc(t.GEQUAL);break;case jh:t.depthFunc(t.GREATER);break;case ed:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}we=B}},setLocked:function(B){z=B},setClear:function(B){Me!==B&&(Me=B,re&&(B=1-B),t.clearDepth(B))},reset:function(){z=!1,ee=null,we=null,Me=null,re=!1}}}function r(){let z=!1,re=null,ee=null,we=null,Me=null,B=null,J=null,ue=null,Y=null;return{setTest:function(ge){z||(ge?pe(t.STENCIL_TEST):Ne(t.STENCIL_TEST))},setMask:function(ge){re!==ge&&!z&&(t.stencilMask(ge),re=ge)},setFunc:function(ge,Ue,ye){(ee!==ge||we!==Ue||Me!==ye)&&(t.stencilFunc(ge,Ue,ye),ee=ge,we=Ue,Me=ye)},setOp:function(ge,Ue,ye){(B!==ge||J!==Ue||ue!==ye)&&(t.stencilOp(ge,Ue,ye),B=ge,J=Ue,ue=ye)},setLocked:function(ge){z=ge},setClear:function(ge){Y!==ge&&(t.clearStencil(ge),Y=ge)},reset:function(){z=!1,re=null,ee=null,we=null,Me=null,B=null,J=null,ue=null,Y=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let f={},h={},c={},g=new WeakMap,x=[],w=null,_=!1,d=null,p=null,v=null,M=null,E=null,S=null,m=null,y=new Le(0,0,0),R=0,T=!1,b=null,P=null,U=null,I=null,V=null;const X=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,F=0;const N=t.getParameter(t.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),W=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),W=F>=2);let D=null,k={};const Q=t.getParameter(t.SCISSOR_BOX),fe=t.getParameter(t.VIEWPORT),q=new Rt().fromArray(Q),oe=new Rt().fromArray(fe);function ce(z,re,ee,we){const Me=new Uint8Array(4),B=t.createTexture();t.bindTexture(z,B),t.texParameteri(z,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(z,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let J=0;J<ee;J++)z===t.TEXTURE_3D||z===t.TEXTURE_2D_ARRAY?t.texImage3D(re,0,t.RGBA,1,1,we,0,t.RGBA,t.UNSIGNED_BYTE,Me):t.texImage2D(re+J,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Me);return B}const de={};de[t.TEXTURE_2D]=ce(t.TEXTURE_2D,t.TEXTURE_2D,1),de[t.TEXTURE_CUBE_MAP]=ce(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[t.TEXTURE_2D_ARRAY]=ce(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),de[t.TEXTURE_3D]=ce(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(t.DEPTH_TEST),o.setFunc(Xa),he(!1),ke(O0),pe(t.CULL_FACE),At(ps);function pe(z){f[z]!==!0&&(t.enable(z),f[z]=!0)}function Ne(z){f[z]!==!1&&(t.disable(z),f[z]=!1)}function Je(z,re){return c[z]!==re?(t.bindFramebuffer(z,re),c[z]=re,z===t.DRAW_FRAMEBUFFER&&(c[t.FRAMEBUFFER]=re),z===t.FRAMEBUFFER&&(c[t.DRAW_FRAMEBUFFER]=re),!0):!1}function He(z,re){let ee=x,we=!1;if(z){ee=g.get(re),ee===void 0&&(ee=[],g.set(re,ee));const Me=z.textures;if(ee.length!==Me.length||ee[0]!==t.COLOR_ATTACHMENT0){for(let B=0,J=Me.length;B<J;B++)ee[B]=t.COLOR_ATTACHMENT0+B;ee.length=Me.length,we=!0}}else ee[0]!==t.BACK&&(ee[0]=t.BACK,we=!0);we&&t.drawBuffers(ee)}function tt(z){return w!==z?(t.useProgram(z),w=z,!0):!1}const qe={[Xs]:t.FUNC_ADD,[o1]:t.FUNC_SUBTRACT,[a1]:t.FUNC_REVERSE_SUBTRACT};qe[l1]=t.MIN,qe[u1]=t.MAX;const We={[c1]:t.ZERO,[f1]:t.ONE,[h1]:t.SRC_COLOR,[Sx]:t.SRC_ALPHA,[_1]:t.SRC_ALPHA_SATURATE,[g1]:t.DST_COLOR,[p1]:t.DST_ALPHA,[d1]:t.ONE_MINUS_SRC_COLOR,[wx]:t.ONE_MINUS_SRC_ALPHA,[v1]:t.ONE_MINUS_DST_COLOR,[m1]:t.ONE_MINUS_DST_ALPHA,[x1]:t.CONSTANT_COLOR,[y1]:t.ONE_MINUS_CONSTANT_COLOR,[M1]:t.CONSTANT_ALPHA,[S1]:t.ONE_MINUS_CONSTANT_ALPHA};function At(z,re,ee,we,Me,B,J,ue,Y,ge){if(z===ps){_===!0&&(Ne(t.BLEND),_=!1);return}if(_===!1&&(pe(t.BLEND),_=!0),z!==s1){if(z!==d||ge!==T){if((p!==Xs||E!==Xs)&&(t.blendEquation(t.FUNC_ADD),p=Xs,E=Xs),ge)switch(z){case Ea:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case wo:t.blendFunc(t.ONE,t.ONE);break;case z0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case k0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:dt("WebGLState: Invalid blending: ",z);break}else switch(z){case Ea:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case wo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case z0:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case k0:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",z);break}v=null,M=null,S=null,m=null,y.set(0,0,0),R=0,d=z,T=ge}return}Me=Me||re,B=B||ee,J=J||we,(re!==p||Me!==E)&&(t.blendEquationSeparate(qe[re],qe[Me]),p=re,E=Me),(ee!==v||we!==M||B!==S||J!==m)&&(t.blendFuncSeparate(We[ee],We[we],We[B],We[J]),v=ee,M=we,S=B,m=J),(ue.equals(y)===!1||Y!==R)&&(t.blendColor(ue.r,ue.g,ue.b,Y),y.copy(ue),R=Y),d=z,T=!1}function pt(z,re){z.side===Qn?Ne(t.CULL_FACE):pe(t.CULL_FACE);let ee=z.side===On;re&&(ee=!ee),he(ee),z.blending===Ea&&z.transparent===!1?At(ps):At(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const we=z.stencilWrite;a.setTest(we),we&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ke(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?pe(t.SAMPLE_ALPHA_TO_COVERAGE):Ne(t.SAMPLE_ALPHA_TO_COVERAGE)}function he(z){b!==z&&(z?t.frontFace(t.CW):t.frontFace(t.CCW),b=z)}function ke(z){z!==i1?(pe(t.CULL_FACE),z!==P&&(z===O0?t.cullFace(t.BACK):z===r1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ne(t.CULL_FACE),P=z}function st(z){z!==U&&(W&&t.lineWidth(z),U=z)}function Ke(z,re,ee){z?(pe(t.POLYGON_OFFSET_FILL),(I!==re||V!==ee)&&(I=re,V=ee,o.getReversed()&&(re=-re,ee=-ee),t.polygonOffset(re,ee))):Ne(t.POLYGON_OFFSET_FILL)}function mt(z){z?pe(t.SCISSOR_TEST):Ne(t.SCISSOR_TEST)}function it(z){z===void 0&&(z=t.TEXTURE0+X-1),D!==z&&(t.activeTexture(z),D=z)}function $e(z,re,ee){ee===void 0&&(D===null?ee=t.TEXTURE0+X-1:ee=D);let we=k[ee];we===void 0&&(we={type:void 0,texture:void 0},k[ee]=we),(we.type!==z||we.texture!==re)&&(D!==ee&&(t.activeTexture(ee),D=ee),t.bindTexture(z,re||de[z]),we.type=z,we.texture=re)}function H(){const z=k[D];z!==void 0&&z.type!==void 0&&(t.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function et(){try{t.compressedTexImage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function ne(){try{t.compressedTexImage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function De(){try{t.texSubImage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function ae(){try{t.texSubImage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function Ge(){try{t.compressedTexSubImage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function Ee(){try{t.compressedTexSubImage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function Ce(){try{t.texStorage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function L(){try{t.texStorage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function A(){try{t.texImage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function $(){try{t.texImage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function le(z){return h[z]!==void 0?h[z]:t.getParameter(z)}function se(z,re){h[z]!==re&&(t.pixelStorei(z,re),h[z]=re)}function me(z){q.equals(z)===!1&&(t.scissor(z.x,z.y,z.z,z.w),q.copy(z))}function ve(z){oe.equals(z)===!1&&(t.viewport(z.x,z.y,z.z,z.w),oe.copy(z))}function te(z,re){let ee=u.get(re);ee===void 0&&(ee=new WeakMap,u.set(re,ee));let we=ee.get(z);we===void 0&&(we=t.getUniformBlockIndex(re,z.name),t.uniformBlockBinding(re,we,we),ee.set(z,we))}function ie(z,re,ee){const Me=u.get(re).get(z);l[Me]!==ee&&(t.bindBufferBase(t.UNIFORM_BUFFER,Me,ee),l[Me]=ee)}function _e(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},h={},D=null,k={},c={},l={},g=new WeakMap,x=[],w=null,_=!1,d=null,p=null,v=null,M=null,E=null,S=null,m=null,y=new Le(0,0,0),R=0,T=!1,b=null,P=null,U=null,I=null,V=null,q.set(0,0,t.canvas.width,t.canvas.height),oe.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pe,disable:Ne,bindFramebuffer:Je,drawBuffers:He,useProgram:tt,setBlending:At,setMaterial:pt,setFlipSided:he,setCullFace:ke,setLineWidth:st,setPolygonOffset:Ke,setScissorTest:mt,activeTexture:it,bindTexture:$e,unbindTexture:H,compressedTexImage2D:et,compressedTexImage3D:ne,texImage2D:A,texImage3D:$,pixelStorei:se,getParameter:le,updateUBOMapping:te,uniformBlockBinding:ie,texStorage2D:Ce,texStorage3D:L,texSubImage2D:De,texSubImage3D:ae,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Ee,scissor:me,viewport:ve,reset:_e}}function Ub(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Se,f=new WeakMap,h=new Set;let c;const g=new WeakMap,x=new Set,w=new FinalizationRegistry(L=>x.delete(L));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,A){return _?new OffscreenCanvas(L,A):dc("canvas")}function p(L,A,$){let le=1;const se=Ce(L);if((se.width>$||se.height>$)&&(le=$/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const me=Math.floor(le*se.width),ve=Math.floor(le*se.height);c===void 0&&(c=d(me,ve));const te=A?d(me,ve):c;return te.width=me,te.height=ve,te.getContext("2d").drawImage(L,0,0,me,ve),Xe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+me+"x"+ve+")."),te}else return"data"in L&&Xe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),L;return L}function v(L){return L.generateMipmaps}function M(L){t.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function S(L,A,$,le,se,me=!1){if(L!==null){if(t[L]!==void 0)return t[L];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ve;le&&(ve=e.get("EXT_texture_norm16"),ve||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=A;if(A===t.RED&&($===t.FLOAT&&(te=t.R32F),$===t.HALF_FLOAT&&(te=t.R16F),$===t.UNSIGNED_BYTE&&(te=t.R8),$===t.UNSIGNED_SHORT&&ve&&(te=ve.R16_EXT),$===t.SHORT&&ve&&(te=ve.R16_SNORM_EXT)),A===t.RED_INTEGER&&($===t.UNSIGNED_BYTE&&(te=t.R8UI),$===t.UNSIGNED_SHORT&&(te=t.R16UI),$===t.UNSIGNED_INT&&(te=t.R32UI),$===t.BYTE&&(te=t.R8I),$===t.SHORT&&(te=t.R16I),$===t.INT&&(te=t.R32I)),A===t.RG&&($===t.FLOAT&&(te=t.RG32F),$===t.HALF_FLOAT&&(te=t.RG16F),$===t.UNSIGNED_BYTE&&(te=t.RG8),$===t.UNSIGNED_SHORT&&ve&&(te=ve.RG16_EXT),$===t.SHORT&&ve&&(te=ve.RG16_SNORM_EXT)),A===t.RG_INTEGER&&($===t.UNSIGNED_BYTE&&(te=t.RG8UI),$===t.UNSIGNED_SHORT&&(te=t.RG16UI),$===t.UNSIGNED_INT&&(te=t.RG32UI),$===t.BYTE&&(te=t.RG8I),$===t.SHORT&&(te=t.RG16I),$===t.INT&&(te=t.RG32I)),A===t.RGB_INTEGER&&($===t.UNSIGNED_BYTE&&(te=t.RGB8UI),$===t.UNSIGNED_SHORT&&(te=t.RGB16UI),$===t.UNSIGNED_INT&&(te=t.RGB32UI),$===t.BYTE&&(te=t.RGB8I),$===t.SHORT&&(te=t.RGB16I),$===t.INT&&(te=t.RGB32I)),A===t.RGBA_INTEGER&&($===t.UNSIGNED_BYTE&&(te=t.RGBA8UI),$===t.UNSIGNED_SHORT&&(te=t.RGBA16UI),$===t.UNSIGNED_INT&&(te=t.RGBA32UI),$===t.BYTE&&(te=t.RGBA8I),$===t.SHORT&&(te=t.RGBA16I),$===t.INT&&(te=t.RGBA32I)),A===t.RGB&&($===t.UNSIGNED_SHORT&&ve&&(te=ve.RGB16_EXT),$===t.SHORT&&ve&&(te=ve.RGB16_SNORM_EXT),$===t.UNSIGNED_INT_5_9_9_9_REV&&(te=t.RGB9_E5),$===t.UNSIGNED_INT_10F_11F_11F_REV&&(te=t.R11F_G11F_B10F)),A===t.RGBA){const ie=me?hc:lt.getTransfer(se);$===t.FLOAT&&(te=t.RGBA32F),$===t.HALF_FLOAT&&(te=t.RGBA16F),$===t.UNSIGNED_BYTE&&(te=ie===gt?t.SRGB8_ALPHA8:t.RGBA8),$===t.UNSIGNED_SHORT&&ve&&(te=ve.RGBA16_EXT),$===t.SHORT&&ve&&(te=ve.RGBA16_SNORM_EXT),$===t.UNSIGNED_SHORT_4_4_4_4&&(te=t.RGBA4),$===t.UNSIGNED_SHORT_5_5_5_1&&(te=t.RGB5_A1)}return(te===t.R16F||te===t.R32F||te===t.RG16F||te===t.RG32F||te===t.RGBA16F||te===t.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function m(L,A){let $;return L?A===null||A===qi||A===To?$=t.DEPTH24_STENCIL8:A===bi?$=t.DEPTH32F_STENCIL8:A===Ya&&($=t.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===qi||A===To?$=t.DEPTH_COMPONENT24:A===bi?$=t.DEPTH_COMPONENT32F:A===Ya&&($=t.DEPTH_COMPONENT16),$}function y(L,A){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==un&&L.minFilter!==cn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function R(L){const A=new WeakRef(L);i.get(L).__ref=A,x.add(A),w.register(L,A,A)}function T(L){const A=i.get(L).__ref;A!==void 0&&(x.delete(A),w.unregister(A))}function b(L){U(L.target)}function P(L){I(L.target)}function U(L){L.removeEventListener("dispose",b),T(L),X(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&h.delete(L)}function I(L){L.removeEventListener("dispose",P),T(L),F(L)}function V(){for(const L of x){const A=L.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):U(A))}x.clear(),h.clear()}function X(L){const A=i.get(L);if(A.__webglInit===void 0)return;const $=L.source,le=g.get($);if(le){const se=le[A.__cacheKey];se.usedTimes--,se.usedTimes===0&&W(L),Object.keys(le).length===0&&g.delete($)}i.remove(L)}function W(L){const A=i.get(L);t.deleteTexture(A.__webglTexture);const $=L.source,le=g.get($);delete le[A.__cacheKey],o.memory.textures--}function F(L){const A=i.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();const $=L.depthTexture;if($&&$.renderTarget===L&&U($),L.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(A.__webglFramebuffer[se]))for(let me=0;me<A.__webglFramebuffer[se].length;me++)t.deleteFramebuffer(A.__webglFramebuffer[se][me]);else t.deleteFramebuffer(A.__webglFramebuffer[se]);A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer[se])}else{if(Array.isArray(A.__webglFramebuffer))for(let se=0;se<A.__webglFramebuffer.length;se++)t.deleteFramebuffer(A.__webglFramebuffer[se]);else t.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&t.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let se=0;se<A.__webglColorRenderbuffer.length;se++)A.__webglColorRenderbuffer[se]&&t.deleteRenderbuffer(A.__webglColorRenderbuffer[se]);A.__webglDepthRenderbuffer&&t.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const le=L.textures;for(let se=0,me=le.length;se<me;se++){const ve=i.get(le[se]);ve.__webglTexture&&(t.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(le[se])}i.remove(L)}let N=0;function D(){N=0}function k(){return N}function Q(L){N=L}function fe(){const L=N;return L>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),N+=1,L}function q(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function oe(L,A){const $=i.get(L);if(L.isVideoTexture&&Ge(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){const le=L.image;if(le===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{pt($,L,A);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,$.__webglTexture,t.TEXTURE0+A)}function ce(L,A){const $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){pt($,L,A);return}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,$.__webglTexture,t.TEXTURE0+A)}function de(L,A){const $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){pt($,L,A);return}n.bindTexture(t.TEXTURE_3D,$.__webglTexture,t.TEXTURE0+A)}function pe(L,A){const $=i.get(L);if(L.version>0&&$.__version!==L.version){he($,L,A);return}n.bindTexture(t.TEXTURE_CUBE_MAP,$.__webglTexture,t.TEXTURE0+A)}const Ne={[Ms]:t.REPEAT,[lr]:t.CLAMP_TO_EDGE,[td]:t.MIRRORED_REPEAT},Je={[un]:t.NEAREST,[T1]:t.NEAREST_MIPMAP_NEAREST,[Cl]:t.NEAREST_MIPMAP_LINEAR,[cn]:t.LINEAR,[gf]:t.LINEAR_MIPMAP_NEAREST,[ur]:t.LINEAR_MIPMAP_LINEAR},He={[C1]:t.NEVER,[Ix]:t.ALWAYS,[P1]:t.LESS,[Lx]:t.LEQUAL,[L1]:t.EQUAL,[Nx]:t.GEQUAL,[N1]:t.GREATER,[I1]:t.NOTEQUAL};function tt(L,A){if(A.type===bi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===cn||A.magFilter===gf||A.magFilter===Cl||A.magFilter===ur||A.minFilter===cn||A.minFilter===gf||A.minFilter===Cl||A.minFilter===ur)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(L,t.TEXTURE_WRAP_S,Ne[A.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,Ne[A.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,Ne[A.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,Je[A.magFilter]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,Je[A.minFilter]),A.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,He[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===un||A.minFilter!==Cl&&A.minFilter!==ur||A.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function qe(L,A){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",b),R(A));const le=A.source;let se=g.get(le);se===void 0&&(se={},g.set(le,se));const me=q(A);if(me!==L.__cacheKey){se[me]===void 0&&(se[me]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,$=!0),se[me].usedTimes++;const ve=se[L.__cacheKey];ve!==void 0&&(se[L.__cacheKey].usedTimes--,ve.usedTimes===0&&W(A)),L.__cacheKey=me,L.__webglTexture=se[me].texture}return $}function We(L,A,$){return Math.floor(Math.floor(L/$)/A)}function At(L,A,$,le){const me=L.updateRanges;if(me.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,A.width,A.height,$,le,A.data);else{me.sort((z,re)=>z.start-re.start);let ve=0;for(let z=1;z<me.length;z++){const re=me[ve],ee=me[z],we=re.start+re.count,Me=We(ee.start,A.width,4),B=We(re.start,A.width,4);ee.start<=we+1&&Me===B&&We(ee.start+ee.count-1,A.width,4)===Me?re.count=Math.max(re.count,ee.start+ee.count-re.start):(++ve,me[ve]=ee)}me.length=ve+1;const te=n.getParameter(t.UNPACK_ROW_LENGTH),ie=n.getParameter(t.UNPACK_SKIP_PIXELS),_e=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,A.width);for(let z=0,re=me.length;z<re;z++){const ee=me[z],we=Math.floor(ee.start/4),Me=Math.ceil(ee.count/4),B=we%A.width,J=Math.floor(we/A.width),ue=Me,Y=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,B),n.pixelStorei(t.UNPACK_SKIP_ROWS,J),n.texSubImage2D(t.TEXTURE_2D,0,B,J,ue,Y,$,le,A.data)}L.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,te),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(t.UNPACK_SKIP_ROWS,_e)}}function pt(L,A,$){let le=t.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(le=t.TEXTURE_2D_ARRAY),A.isData3DTexture&&(le=t.TEXTURE_3D);const se=qe(L,A),me=A.source;n.bindTexture(le,L.__webglTexture,t.TEXTURE0+$);const ve=i.get(me);if(me.version!==ve.__version||se===!0){if(n.activeTexture(t.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Y=lt.getPrimaries(lt.workingColorSpace),ge=A.colorSpace===Lr?null:lt.getPrimaries(A.colorSpace),Ue=A.colorSpace===Lr||Y===ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment);let ie=p(A.image,!1,r.maxTextureSize);ie=Ee(A,ie);const _e=s.convert(A.format,A.colorSpace),z=s.convert(A.type);let re=S(A.internalFormat,_e,z,A.normalized,A.colorSpace,A.isVideoTexture);tt(le,A);let ee;const we=A.mipmaps,Me=A.isVideoTexture!==!0,B=ve.__version===void 0||se===!0,J=me.dataReady,ue=y(A,ie);if(A.isDepthTexture)re=m(A.format===Dr,A.type),B&&(Me?n.texStorage2D(t.TEXTURE_2D,1,re,ie.width,ie.height):n.texImage2D(t.TEXTURE_2D,0,re,ie.width,ie.height,0,_e,z,null));else if(A.isDataTexture)if(we.length>0){Me&&B&&n.texStorage2D(t.TEXTURE_2D,ue,re,we[0].width,we[0].height);for(let Y=0,ge=we.length;Y<ge;Y++)ee=we[Y],Me?J&&n.texSubImage2D(t.TEXTURE_2D,Y,0,0,ee.width,ee.height,_e,z,ee.data):n.texImage2D(t.TEXTURE_2D,Y,re,ee.width,ee.height,0,_e,z,ee.data);A.generateMipmaps=!1}else Me?(B&&n.texStorage2D(t.TEXTURE_2D,ue,re,ie.width,ie.height),J&&At(A,ie,_e,z)):n.texImage2D(t.TEXTURE_2D,0,re,ie.width,ie.height,0,_e,z,ie.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Me&&B&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ue,re,we[0].width,we[0].height,ie.depth);for(let Y=0,ge=we.length;Y<ge;Y++)if(ee=we[Y],A.format!==Gi)if(_e!==null)if(Me){if(J)if(A.layerUpdates.size>0){const Ue=Sg(ee.width,ee.height,A.format,A.type);for(const ye of A.layerUpdates){const Qe=ee.data.subarray(ye*Ue/ee.data.BYTES_PER_ELEMENT,(ye+1)*Ue/ee.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Y,0,0,ye,ee.width,ee.height,1,_e,Qe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Y,0,0,0,ee.width,ee.height,ie.depth,_e,ee.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Y,re,ee.width,ee.height,ie.depth,0,ee.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?J&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,Y,0,0,0,ee.width,ee.height,ie.depth,_e,z,ee.data):n.texImage3D(t.TEXTURE_2D_ARRAY,Y,re,ee.width,ee.height,ie.depth,0,_e,z,ee.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Me&&B&&n.texStorage2D(t.TEXTURE_2D,ue,re,we[0].width,we[0].height);for(let Y=0,ge=we.length;Y<ge;Y++)ee=we[Y],A.format!==Gi?_e!==null?Me?J&&n.compressedTexSubImage2D(t.TEXTURE_2D,Y,0,0,ee.width,ee.height,_e,ee.data):n.compressedTexImage2D(t.TEXTURE_2D,Y,re,ee.width,ee.height,0,ee.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?J&&n.texSubImage2D(t.TEXTURE_2D,Y,0,0,ee.width,ee.height,_e,z,ee.data):n.texImage2D(t.TEXTURE_2D,Y,re,ee.width,ee.height,0,_e,z,ee.data)}else if(A.isDataArrayTexture)if(Me){if(B&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ue,re,ie.width,ie.height,ie.depth),J)if(A.layerUpdates.size>0){const Y=Sg(ie.width,ie.height,A.format,A.type);for(const ge of A.layerUpdates){const Ue=ie.data.subarray(ge*Y/ie.data.BYTES_PER_ELEMENT,(ge+1)*Y/ie.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ge,ie.width,ie.height,1,_e,z,Ue)}A.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,_e,z,ie.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,re,ie.width,ie.height,ie.depth,0,_e,z,ie.data);else if(A.isData3DTexture)Me?(B&&n.texStorage3D(t.TEXTURE_3D,ue,re,ie.width,ie.height,ie.depth),J&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,_e,z,ie.data)):n.texImage3D(t.TEXTURE_3D,0,re,ie.width,ie.height,ie.depth,0,_e,z,ie.data);else if(A.isFramebufferTexture){if(B)if(Me)n.texStorage2D(t.TEXTURE_2D,ue,re,ie.width,ie.height);else{let Y=ie.width,ge=ie.height;for(let Ue=0;Ue<ue;Ue++)n.texImage2D(t.TEXTURE_2D,Ue,re,Y,ge,0,_e,z,null),Y>>=1,ge>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in t){const Y=t.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),ie.parentNode!==Y){Y.appendChild(ie),h.add(A),Y.onpaint=ge=>{const Ue=ge.changedElements;for(const ye of h)Ue.includes(ye.image)&&(ye.needsUpdate=!0)},Y.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ie);else{const Ue=t.RGBA,ye=t.RGBA,Qe=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ue,ye,Qe,ie)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(we.length>0){if(Me&&B){const Y=Ce(we[0]);n.texStorage2D(t.TEXTURE_2D,ue,re,Y.width,Y.height)}for(let Y=0,ge=we.length;Y<ge;Y++)ee=we[Y],Me?J&&n.texSubImage2D(t.TEXTURE_2D,Y,0,0,_e,z,ee):n.texImage2D(t.TEXTURE_2D,Y,re,_e,z,ee);A.generateMipmaps=!1}else if(Me){if(B){const Y=Ce(ie);n.texStorage2D(t.TEXTURE_2D,ue,re,Y.width,Y.height)}J&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e,z,ie)}else n.texImage2D(t.TEXTURE_2D,0,re,_e,z,ie);v(A)&&A.mipmapsAutoUpdate===!0&&M(le),ve.__version=me.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function he(L,A,$){if(A.image.length!==6)return;const le=qe(L,A),se=A.source;n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+$);const me=i.get(se);if(se.version!==me.__version||le===!0){n.activeTexture(t.TEXTURE0+$);const ve=lt.getPrimaries(lt.workingColorSpace),te=A.colorSpace===Lr?null:lt.getPrimaries(A.colorSpace),ie=A.colorSpace===Lr||ve===te?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const _e=A.isCompressedTexture||A.image[0].isCompressedTexture,z=A.image[0]&&A.image[0].isDataTexture,re=[];for(let ye=0;ye<6;ye++)!_e&&!z?re[ye]=p(A.image[ye],!0,r.maxCubemapSize):re[ye]=z?A.image[ye].image:A.image[ye],re[ye]=Ee(A,re[ye]);const ee=re[0],we=s.convert(A.format,A.colorSpace),Me=s.convert(A.type);let B=S(A.internalFormat,we,Me,A.normalized,A.colorSpace);const J=A.isVideoTexture!==!0,ue=me.__version===void 0||le===!0,Y=se.dataReady;let ge=y(A,ee);tt(t.TEXTURE_CUBE_MAP,A);let Ue;if(A.isDepthTexture){if(B=m(A.format===Dr,A.type),ue)if(J)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,B,ee.width,ee.height);else for(let ye=0;ye<6;ye++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,B,ee.width,ee.height,0,we,Me,null)}else if(_e){J&&ue&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ge,B,ee.width,ee.height);for(let ye=0;ye<6;ye++){Ue=re[ye].mipmaps;for(let Qe=0;Qe<Ue.length;Qe++){const St=Ue[Qe];A.format!==Gi?we!==null?J?Y&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe,0,0,St.width,St.height,we,St.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe,B,St.width,St.height,0,St.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe,0,0,St.width,St.height,we,Me,St.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe,B,St.width,St.height,0,we,Me,St.data)}}}else{if(Ue=A.mipmaps,J&&ue){Ue.length>0&&ge++;const ye=Ce(re[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ge,B,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(z){J?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,re[ye].width,re[ye].height,we,Me,re[ye].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,B,re[ye].width,re[ye].height,0,we,Me,re[ye].data);for(let Qe=0;Qe<Ue.length;Qe++){const Nt=Ue[Qe].image[ye].image;J?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe+1,0,0,Nt.width,Nt.height,we,Me,Nt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe+1,B,Nt.width,Nt.height,0,we,Me,Nt.data)}}else{J?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,we,Me,re[ye]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,B,we,Me,re[ye]);for(let Qe=0;Qe<Ue.length;Qe++){const St=Ue[Qe];J?Y&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe+1,0,0,we,Me,St.image[ye]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Qe+1,B,we,Me,St.image[ye])}}}v(A)&&A.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),me.__version=se.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ke(L,A,$,le,se,me){const ve=s.convert($.format,$.colorSpace),te=s.convert($.type),ie=S($.internalFormat,ve,te,$.normalized,$.colorSpace),_e=i.get(A),z=i.get($);if(z.__renderTarget=A,!_e.__hasExternalTextures){const re=Math.max(1,A.width>>me),ee=Math.max(1,A.height>>me);se===t.TEXTURE_3D||se===t.TEXTURE_2D_ARRAY?n.texImage3D(se,me,ie,re,ee,A.depth,0,ve,te,null):n.texImage2D(se,me,ie,re,ee,0,ve,te,null)}n.bindFramebuffer(t.FRAMEBUFFER,L),ae(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,se,z.__webglTexture,0,De(A)):(se===t.TEXTURE_2D||se>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,le,se,z.__webglTexture,me),n.bindFramebuffer(t.FRAMEBUFFER,null)}function st(L,A,$){if(t.bindRenderbuffer(t.RENDERBUFFER,L),A.depthBuffer){const le=A.depthTexture,se=le&&le.isDepthTexture?le.type:null,me=m(A.stencilBuffer,se),ve=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ae(A)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,De(A),me,A.width,A.height):$?t.renderbufferStorageMultisample(t.RENDERBUFFER,De(A),me,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,me,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ve,t.RENDERBUFFER,L)}else{const le=A.textures;for(let se=0;se<le.length;se++){const me=le[se],ve=s.convert(me.format,me.colorSpace),te=s.convert(me.type),ie=S(me.internalFormat,ve,te,me.normalized,me.colorSpace);ae(A)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,De(A),ie,A.width,A.height):$?t.renderbufferStorageMultisample(t.RENDERBUFFER,De(A),ie,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,ie,A.width,A.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ke(L,A,$){const le=A.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=i.get(A.depthTexture);se.__renderTarget=A;const me=le?A.depthTexture.image[0]:A.depthTexture.image;(!se.__webglTexture||me.width!==A.width||me.height!==A.height)&&(me.width=A.width,me.height=A.height,A.depthTexture.needsUpdate=!0),le?pe(A.depthTexture,0):oe(A.depthTexture,0);const ve=se.__webglTexture,te=De(A),ie=le?t.TEXTURE_CUBE_MAP_POSITIVE_X+$:t.TEXTURE_2D,_e=A.depthTexture.format===Dr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(A.depthTexture.format===Xr)ae(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,ie,ve,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,_e,ie,ve,0);else if(A.depthTexture.format===Dr)ae(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,ie,ve,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,_e,ie,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(L){const A=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const le=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),le){const se=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),A.__depthDisposeCallback=se}A.__boundDepthTexture=le}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let le=0;le<6;le++)Ke(A.__webglFramebuffer[le],L,le);else L.texture.mipmaps.length>0?Ke(A.__webglFramebuffer[0],L,0):Ke(A.__webglFramebuffer,L,0);else if($){A.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[le]),A.__webglDepthbuffer[le]===void 0)A.__webglDepthbuffer[le]=t.createRenderbuffer(),st(A.__webglDepthbuffer[le],L,!1);else{const se=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer[le];t.bindRenderbuffer(t.RENDERBUFFER,me),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,me)}}else if(L.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=t.createRenderbuffer(),st(A.__webglDepthbuffer,L,!1);else{const se=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,me),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,me)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function it(L,A,$){const le=i.get(L);A!==void 0&&ke(le.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),$!==void 0&&mt(L)}function $e(L){const A=L.texture,$=i.get(L),le=i.get(A);L.addEventListener("dispose",P),R(L);const se=L.textures,me=L.isWebGLCubeRenderTarget===!0,ve=se.length>1;if(ve||(le.__webglTexture===void 0&&(le.__webglTexture=t.createTexture()),le.__version=A.version,o.memory.textures++),me){$.__webglFramebuffer=[];for(let te=0;te<6;te++)if(A.mipmaps.length>0){$.__webglFramebuffer[te]=[];for(let ie=0;ie<A.mipmaps.length;ie++)$.__webglFramebuffer[te][ie]=t.createFramebuffer()}else $.__webglFramebuffer[te]=t.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let te=0;te<A.mipmaps.length;te++)$.__webglFramebuffer[te]=t.createFramebuffer()}else $.__webglFramebuffer=t.createFramebuffer();if(ve)for(let te=0,ie=se.length;te<ie;te++){const _e=i.get(se[te]);_e.__webglTexture===void 0&&(_e.__webglTexture=t.createTexture(),o.memory.textures++)}if(L.samples>0&&ae(L)===!1){$.__webglMultisampledFramebuffer=t.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){const ie=se[te];$.__webglColorRenderbuffer[te]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,$.__webglColorRenderbuffer[te]);const _e=s.convert(ie.format,ie.colorSpace),z=s.convert(ie.type),re=S(ie.internalFormat,_e,z,ie.normalized,ie.colorSpace,L.isXRRenderTarget===!0),ee=De(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,ee,re,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+te,t.RENDERBUFFER,$.__webglColorRenderbuffer[te])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=t.createRenderbuffer(),st($.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(me){n.bindTexture(t.TEXTURE_CUBE_MAP,le.__webglTexture),tt(t.TEXTURE_CUBE_MAP,A);for(let te=0;te<6;te++)if(A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)ke($.__webglFramebuffer[te][ie],L,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else ke($.__webglFramebuffer[te],L,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);v(A)?M(t.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}else if(ve){for(let te=0,ie=se.length;te<ie;te++){const _e=se[te],z=i.get(_e);let re=t.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(re,z.__webglTexture),tt(re,_e),ke($.__webglFramebuffer,L,_e,t.COLOR_ATTACHMENT0+te,re,0),v(_e)&&M(re)}n.unbindTexture()}else{let te=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(te=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(te,le.__webglTexture),tt(te,A),A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)ke($.__webglFramebuffer[ie],L,A,t.COLOR_ATTACHMENT0,te,ie);else ke($.__webglFramebuffer,L,A,t.COLOR_ATTACHMENT0,te,0);v(A)?M(te):A.mipmaps.length>0&&t.texParameteri(te,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}L.depthBuffer&&mt(L)}function H(L){const A=L.textures;for(let $=0,le=A.length;$<le;$++){const se=A[$];if(v(se)&&se.mipmapsAutoUpdate===!0){const me=E(L),ve=i.get(se).__webglTexture;n.bindTexture(me,ve),M(me),n.unbindTexture()}}}const et=[];function ne(L){if(L.samples>0){if(ae(L)===!1){const A=L.textures,$=L.width,le=L.height;let se=t.COLOR_BUFFER_BIT;const me=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ve=i.get(L),te=A.length>1;if(te)for(let _e=0;_e<A.length;_e++)n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let _e=0;_e<A.length;_e++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(se|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(se|=t.STENCIL_BUFFER_BIT)),te){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);const z=i.get(A[_e]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,z,0)}t.blitFramebuffer(0,0,$,le,0,0,$,le,se,t.NEAREST),l===!0&&(et.length=0,et.push(t.COLOR_ATTACHMENT0+_e),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&et.push(me),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,et))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),te)for(let _e=0;_e<A.length;_e++){n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);const z=i.get(A[_e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ve.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,z,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const A=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[A])}}}function De(L){return Math.min(r.maxSamples,L.samples)}function ae(L){const A=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ge(L){const A=o.render.frame;f.get(L)!==A&&(f.set(L,A),L.update())}function Ee(L,A){const $=L.colorSpace,le=L.format,se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==fc&&$!==Lr&&(lt.getTransfer($)===gt?(le!==Gi||se!==jn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",$)),A}function Ce(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=fe,this.resetTextureUnits=D,this.getTextureUnits=k,this.setTextureUnits=Q,this.setTexture2D=oe,this.setTexture2DArray=ce,this.setTexture3D=de,this.setTextureCube=pe,this.rebindTextures=it,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=ae,this.dispose=V}function Fb(t,e){function n(i,r=Lr){let s;const o=lt.getTransfer(r);if(i===jn)return t.UNSIGNED_BYTE;if(i===qp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Yp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===bx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Rx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tx)return t.BYTE;if(i===Ax)return t.SHORT;if(i===Ya)return t.UNSIGNED_SHORT;if(i===Xp)return t.INT;if(i===qi)return t.UNSIGNED_INT;if(i===bi)return t.FLOAT;if(i===Tn)return t.HALF_FLOAT;if(i===Cx)return t.ALPHA;if(i===Px)return t.RGB;if(i===Gi)return t.RGBA;if(i===Xr)return t.DEPTH_COMPONENT;if(i===Dr)return t.DEPTH_STENCIL;if(i===Ic)return t.RED;if(i===$p)return t.RED_INTEGER;if(i===Ss)return t.RG;if(i===Zp)return t.RG_INTEGER;if(i===Kp)return t.RGBA_INTEGER;if(i===Lu||i===Nu||i===Iu||i===Du)if(o===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Lu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Du)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Lu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Iu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Du)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nd||i===id||i===rd||i===sd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===nd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===id)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===od||i===ad||i===ld||i===ud||i===cd||i===uc||i===fd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===od||i===ad)return o===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ld)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ud)return s.COMPRESSED_R11_EAC;if(i===cd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===uc)return s.COMPRESSED_RG11_EAC;if(i===fd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hd||i===dd||i===pd||i===md||i===gd||i===vd||i===_d||i===xd||i===yd||i===Md||i===Sd||i===wd||i===Ed||i===Td)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===hd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===md)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_d)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Md)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wd)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ed)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Td)return o===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ad||i===bd||i===Rd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ad)return o===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cd||i===Pd||i===cc||i===Ld)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Cd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ld)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===To?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zb=`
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

}`;class kb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Xx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new En({vertexShader:Ob,fragmentShader:zb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new vt(new ll(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bb extends As{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,f=null,h=null,c=null,g=null,x=null;const w=typeof XRWebGLBinding<"u",_=new kb,d={},p=n.getContextAttributes();let v=null,M=null;const E=[],S=[],m=new Se;let y=null,R=null;const T=new Hn;T.viewport=new Rt;const b=new Hn;b.viewport=new Rt;const P=[T,b],U=new Kw;let I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let oe=E[q];return oe===void 0&&(oe=new Tf,E[q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(q){let oe=E[q];return oe===void 0&&(oe=new Tf,E[q]=oe),oe.getGripSpace()},this.getHand=function(q){let oe=E[q];return oe===void 0&&(oe=new Tf,E[q]=oe),oe.getHandSpace()};function X(q){const oe=S.indexOf(q.inputSource);if(oe===-1)return;const ce=E[oe];ce!==void 0&&(ce.update(q.inputSource,q.frame,u||o),ce.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",F);for(let q=0;q<E.length;q++){const oe=S[q];oe!==null&&(S[q]=null,E[q].disconnect(oe))}I=null,V=null,_.reset();for(const q in d)delete d[q];if(e.setRenderTarget(v),g=null,c=null,h=null,r=null,M=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),R!==null){const q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return c!==null?c:g},this.getBinding=function(){return h===null&&w&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",W),r.addEventListener("inputsourceschange",F),p.xrCompatible!==!0&&await n.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,de=null,pe=null;p.depth&&(pe=p.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ce=p.stencil?Dr:Xr,de=p.stencil?To:qi);const Ne={colorFormat:n.RGBA8,depthFormat:pe,scaleFactor:s};h=this.getBinding(),c=h.createProjectionLayer(Ne),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),M=new bn(c.textureWidth,c.textureHeight,{format:Gi,type:jn,depthTexture:new bo(c.textureWidth,c.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{const ce={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,n,ce),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new bn(g.framebufferWidth,g.framebufferHeight,{format:Gi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),fe.setContext(r),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F(q){for(let oe=0;oe<q.removed.length;oe++){const ce=q.removed[oe],de=S.indexOf(ce);de>=0&&(S[de]=null,E[de].disconnect(ce))}for(let oe=0;oe<q.added.length;oe++){const ce=q.added[oe];let de=S.indexOf(ce);if(de===-1){for(let Ne=0;Ne<E.length;Ne++)if(Ne>=S.length){S.push(ce),de=Ne;break}else if(S[Ne]===null){S[Ne]=ce,de=Ne;break}if(de===-1)break}const pe=E[de];pe&&pe.connect(ce)}}function N(q,oe){oe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(oe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let oe=q.near,ce=q.far;_.texture!==null&&(_.depthNear>0&&(oe=_.depthNear),_.depthFar>0&&(ce=_.depthFar)),U.near=b.near=T.near=oe,U.far=b.far=T.far=ce,(I!==U.near||V!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,V=U.far),U.layers.mask=q.layers.mask|6,T.layers.mask=U.layers.mask&-5,b.layers.mask=U.layers.mask&-3;const de=q.parent,pe=U.cameras;N(U,de);for(let Ne=0;Ne<pe.length;Ne++)N(pe[Ne],de);U.projectionMatrix.copy(T.projectionMatrix),U.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),D(q,U,de)};function D(q,oe,ce){ce===null?q.matrix.copy(oe.matrixWorld):(q.matrix.copy(ce.matrixWorld),q.matrix.invert(),q.matrix.multiply(oe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(oe.projectionMatrix),q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Nd*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(c===null&&g===null))return l},this.setFoveation=function(q){l=q,c!==null&&(c.fixedFoveation=q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(U)},this.getCameraTexture=function(q){return d[q]};let k=null;function Q(q,oe){if(f=oe.getViewerPose(u||o),x=oe,f!==null){const ce=f.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let de=!1;ce.length!==U.cameras.length&&(U.cameras.length=0,de=!0);for(let He=0;He<ce.length;He++){const tt=ce[He];let qe=null;if(g!==null)qe=g.getViewport(tt);else{const At=h.getViewSubImage(c,tt);qe=At.viewport,He===0&&(e.setRenderTargetTextures(M,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(M))}let We=P[He];We===void 0&&(We=new Hn,We.layers.enable(He),We.viewport=new Rt,P[He]=We),We.matrix.fromArray(tt.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(tt.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(qe.x,qe.y,qe.width,qe.height),He===0&&(U.matrix.copy(We.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),de===!0&&U.cameras.push(We)}const pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){h=i.getBinding();const He=h.getDepthInformation(ce[0]);He&&He.isValid&&He.texture&&_.init(He,r.renderState)}if(pe&&pe.includes("camera-access")&&w){e.state.unbindTexture(),h=i.getBinding();for(let He=0;He<ce.length;He++){const tt=ce[He].camera;if(tt){let qe=d[tt];qe||(qe=new Xx,d[tt]=qe);const We=h.getCameraImage(tt);qe.sourceTexture=We}}}}for(let ce=0;ce<E.length;ce++){const de=S[ce],pe=E[ce];de!==null&&pe!==void 0&&pe.update(de,oe,u||o)}k&&k(q,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),x=null}const fe=new uy;fe.setAnimationLoop(Q),this.setAnimationLoop=function(q){k=q},this.dispose=function(){}}}const Hb=new ut,xy=new Ye;xy.set(-1,0,0,0,1,0,0,0,1);function Gb(t,e){function n(_,d){_.matrixAutoUpdate===!0&&_.updateMatrix(),d.value.copy(_.matrix)}function i(_,d){d.color.getRGB(_.fogColor.value,iy(t)),d.isFog?(_.fogNear.value=d.near,_.fogFar.value=d.far):d.isFogExp2&&(_.fogDensity.value=d.density)}function r(_,d,p,v,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(_,d):d.isMeshLambertMaterial?(s(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(_,d),h(_,d)):d.isMeshPhongMaterial?(s(_,d),f(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(_,d),c(_,d),d.isMeshPhysicalMaterial&&g(_,d,M)):d.isMeshMatcapMaterial?(s(_,d),x(_,d)):d.isMeshDepthMaterial?s(_,d):d.isMeshDistanceMaterial?(s(_,d),w(_,d)):d.isMeshNormalMaterial?s(_,d):d.isLineBasicMaterial?(o(_,d),d.isLineDashedMaterial&&a(_,d)):d.isPointsMaterial?l(_,d,p,v):d.isSpriteMaterial?u(_,d):d.isShadowMaterial?(_.color.value.copy(d.color),_.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(_,d){_.opacity.value=d.opacity,d.color&&_.diffuse.value.copy(d.color),d.emissive&&_.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(_.map.value=d.map,n(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,n(d.alphaMap,_.alphaMapTransform)),d.bumpMap&&(_.bumpMap.value=d.bumpMap,n(d.bumpMap,_.bumpMapTransform),_.bumpScale.value=d.bumpScale,d.side===On&&(_.bumpScale.value*=-1)),d.normalMap&&(_.normalMap.value=d.normalMap,n(d.normalMap,_.normalMapTransform),_.normalScale.value.copy(d.normalScale),d.side===On&&_.normalScale.value.negate()),d.displacementMap&&(_.displacementMap.value=d.displacementMap,n(d.displacementMap,_.displacementMapTransform),_.displacementScale.value=d.displacementScale,_.displacementBias.value=d.displacementBias),d.emissiveMap&&(_.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,_.emissiveMapTransform)),d.specularMap&&(_.specularMap.value=d.specularMap,n(d.specularMap,_.specularMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest);const p=e.get(d),v=p.envMap,M=p.envMapRotation;v&&(_.envMap.value=v,_.envMapRotation.value.setFromMatrix4(Hb.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(xy),_.reflectivity.value=d.reflectivity,_.ior.value=d.ior,_.refractionRatio.value=d.refractionRatio),d.lightMap&&(_.lightMap.value=d.lightMap,_.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,_.lightMapTransform)),d.aoMap&&(_.aoMap.value=d.aoMap,_.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,_.aoMapTransform))}function o(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,d.map&&(_.map.value=d.map,n(d.map,_.mapTransform))}function a(_,d){_.dashSize.value=d.dashSize,_.totalSize.value=d.dashSize+d.gapSize,_.scale.value=d.scale}function l(_,d,p,v){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.size.value=d.size*p,_.scale.value=v*.5,d.map&&(_.map.value=d.map,n(d.map,_.uvTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,n(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function u(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.rotation.value=d.rotation,d.map&&(_.map.value=d.map,n(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,n(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function f(_,d){_.specular.value.copy(d.specular),_.shininess.value=Math.max(d.shininess,1e-4)}function h(_,d){d.gradientMap&&(_.gradientMap.value=d.gradientMap)}function c(_,d){_.metalness.value=d.metalness,d.metalnessMap&&(_.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,_.metalnessMapTransform)),_.roughness.value=d.roughness,d.roughnessMap&&(_.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,_.roughnessMapTransform)),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)}function g(_,d,p){_.ior.value=d.ior,d.diffuseRoughness>0&&(_.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),d.sheen>0&&(_.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),_.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(_.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,_.sheenColorMapTransform)),d.sheenRoughnessMap&&(_.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,_.sheenRoughnessMapTransform))),d.clearcoat>0&&(_.clearcoat.value=d.clearcoat,_.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(_.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,_.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(_.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===On&&_.clearcoatNormalScale.value.negate())),d.dispersion>0&&(_.dispersion.value=d.dispersion),d.retroreflectivity>0&&(_.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(_.iridescence.value=d.iridescence,_.iridescenceIOR.value=d.iridescenceIOR,_.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(_.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,_.iridescenceMapTransform)),d.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),d.transmission>0&&(_.transmission.value=d.transmission,_.transmissionSamplerMap.value=p.texture,_.transmissionSamplerSize.value.set(p.width,p.height),d.transmissionMap&&(_.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,_.transmissionMapTransform)),_.thickness.value=d.thickness,d.thicknessMap&&(_.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=d.attenuationDistance,_.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(_.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(_.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=d.specularIntensity,_.specularColor.value.copy(d.specularColor),d.specularColorMap&&(_.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,_.specularColorMapTransform)),d.specularIntensityMap&&(_.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,d){d.matcap&&(_.matcap.value=d.matcap)}function w(_,d){const p=e.get(d).light;_.referencePosition.value.setFromMatrixPosition(p.matrixWorld),_.nearDistance.value=p.shadow.camera.near,_.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Vb(t,e,n,i){let r={},s={};function o(p,v){const M=v.program;i.uniformBlockBinding(p,M,r[p.id])}function a(p,v){let M=r[p.id];M===void 0&&(x(p),M=l(p),r[p.id]=M,p.addEventListener("dispose",_));const E=v.program;i.updateUBOMapping(p,E);const S=e.render.frame;s[p.id]!==S&&(u(p),s[p.id]=S)}function l(p){const v=t.createBuffer(),M=p.__size,E=p.usage;return t.bindBuffer(t.UNIFORM_BUFFER,v),t.bufferData(t.UNIFORM_BUFFER,M,E),t.bindBuffer(t.UNIFORM_BUFFER,null),v}function u(p){const v=r[p.id],M=p.uniforms,E=p.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let S=0,m=M.length;S<m;S++){const y=M[S];if(Array.isArray(y))for(let R=0,T=y.length;R<T;R++)f(y[R],S,R,E);else f(y,S,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(p,v,M,E){if(c(p,v,M,E)===!0){const S=p.__offset,m=p.value;if(Array.isArray(m)){let y=0;for(let R=0;R<m.length;R++){const T=m[R],b=w(T,!0);h(T,p.__data,y),y+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,p.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,S,p.__data)}}function h(p,v,M){typeof p=="number"||typeof p=="boolean"?v[M]=p:p.isMatrix3?(v[M]=p.elements[0],v[M+1]=p.elements[1],v[M+2]=p.elements[2],v[M+3]=0,v[M+4]=p.elements[3],v[M+5]=p.elements[4],v[M+6]=p.elements[5],v[M+7]=0,v[M+8]=p.elements[6],v[M+9]=p.elements[7],v[M+10]=p.elements[8],v[M+11]=0):ArrayBuffer.isView(p)?v.set(p.subarray(0,v.length-M),M):p.toArray(v,M)}function c(p,v,M,E){const S=p.value,m=v+"_"+M;if(Array.isArray(S)){E[m]===void 0&&(E[m]=[]);const y=E[m];let R=!1;for(let T=0;T<S.length;T++)g(S[T],y,T)===!0&&(R=!0);return R}return g(S,E,m)}function g(p,v,M){if(v[M]===void 0)return typeof p=="number"||typeof p=="boolean"?v[M]=p:ArrayBuffer.isView(p)?v[M]=p.slice():v[M]=p.clone(),!0;{const E=v[M];if(typeof p=="number"||typeof p=="boolean"){if(E!==p)return v[M]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(E.equals(p)===!1)return E.copy(p),!0}}return!1}function x(p){const v=p.uniforms;let M=0;const E=16;for(let m=0,y=v.length;m<y;m++){const R=Array.isArray(v[m])?v[m]:[v[m]];for(let T=0,b=R.length;T<b;T++){const P=R[T],U=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(v[m])||Array.isArray(P.value);let V=M;for(let W=0,F=U.length;W<F;W++){const N=U[W],D=w(N,I),k=M%E,Q=k%D.boundary,fe=k+Q;M+=Q,fe!==0&&E-fe<D.storage&&(M+=E-fe),W===0&&(V=M),M+=D.storage}const X=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new X((M-V)/Float32Array.BYTES_PER_ELEMENT),P.__offset=V}}const S=M%E;return S>0&&(M+=E-S),p.__size=M,p.__cache={},this}function w(p,v){const M={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(M.boundary=4,M.storage=4):p.isVector2?(M.boundary=8,M.storage=8):p.isVector3||p.isColor?(M.boundary=16,M.storage=12):p.isVector4?(M.boundary=16,M.storage=16):p.isMatrix3?(M.boundary=16,M.storage=48):p.isMatrix4?(M.boundary=16,M.storage=64):p.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(M.boundary=16,M.storage=p.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",p),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(p){const v=p.target;v.removeEventListener("dispose",_),t.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function d(){for(const p in r)t.deleteBuffer(r[p]);r={},s={}}return{bind:o,update:a,dispose:d}}const Wb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fi=null;function Xb(){return Fi===null&&(Fi=new Dc(Wb,16,16,Ss,Tn),Fi.name="DFG_LUT",Fi.minFilter=cn,Fi.magFilter=cn,Fi.wrapS=lr,Fi.wrapT=lr,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}class qb{constructor(e={}){const{canvas:n=F1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:c=!1,outputBufferType:g=jn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;const w=g,_=new Set([Kp,Zp,$p]),d=new Set([jn,qi,Ya,To,qp,Yp]),p=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,S=null;const m=[],y=[];let R=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let b=!1,P=null,U=null,I=null,V=null;this._outputColorSpace=Jn;let X=0,W=0,F=null,N=-1,D=null;const k=new Rt,Q=new Rt;let fe=null;const q=new Le(0);let oe=0,ce=n.width,de=n.height,pe=1,Ne=null,Je=null;const He=new Rt(0,0,ce,de),tt=new Rt(0,0,ce,de);let qe=!1;const We=new Za,At=new nm;let pt=!1,he=!1;const ke=new ut,st=new O,Ke=new Rt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function $e(){return F===null?pe:1}let H=i;function et(C,G){return n.getContext(C,G)}let ne,De,ae,Ge,Ee,Ce,L,A,$,le,se,me,ve,te,ie,_e,z,re,ee,we,Me,B,J;try{const C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${zp}`),n.addEventListener("webglcontextlost",ge,!1),n.addEventListener("webglcontextrestored",Ue,!1),n.addEventListener("webglcontextcreationerror",ye,!1),H===null){const G="webgl2";if(H=et(G,C),H===null)throw et(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(C){throw n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",Ue,!1),n.removeEventListener("webglcontextcreationerror",ye,!1),dt("WebGLRenderer: "+C.message),C}function ue(){ne=new Z2(H),ne.init(),Me=new Fb(H,ne),De=new z2(H,ne,e,Me),ae=new Db(H,ne),De.reversedDepthBuffer&&c&&ae.buffers.depth.setReversed(!0),U=H.createFramebuffer(),I=H.createFramebuffer(),V=H.createFramebuffer(),Ge=new Q2(H),Ee=new yb,Ce=new Ub(H,ne,ae,Ee,De,Me,Ge),L=new $2(T),A=new eE(H),B=new F2(H,A),$=new K2(H,A,Ge,B),le=new eA(H,$,A,B,Ge),re=new j2(H,De,Ce),ie=new k2(Ee),se=new xb(T,L,ne,De,B,ie),me=new Gb(T,Ee),ve=new Sb,te=new Rb(ne),z=new U2(T,L,ae,le,x,l),_e=new Ib(T,le,De),J=new Vb(H,Ge,De,ae),ee=new O2(H,ne,Ge),we=new J2(H,ne,Ge),Ge.programs=se.programs,T.capabilities=De,T.extensions=ne,T.properties=Ee,T.renderLists=ve,T.shadowMap=_e,T.state=ae,T.info=Ge}w!==jn&&(R=new nA(w,n.width,n.height,a,r,s));const Y=new Bb(T,H);this.xr=Y,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const C=ne.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ne.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(C){C!==void 0&&(pe=C,this.setSize(ce,de,!1))},this.getSize=function(C){return C.set(ce,de)},this.setSize=function(C,G,j=!0){if(Y.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=C,de=G,n.width=Math.floor(C*pe),n.height=Math.floor(G*pe),j===!0&&(n.style.width=C+"px",n.style.height=G+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(ce*pe,de*pe).floor()},this.setDrawingBufferSize=function(C,G,j){ce=C,de=G,pe=j,n.width=Math.floor(C*j),n.height=Math.floor(G*j),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(w===jn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(k)},this.getViewport=function(C){return C.copy(He)},this.setViewport=function(C,G,j,Z){C.isVector4?He.set(C.x,C.y,C.z,C.w):He.set(C,G,j,Z),ae.viewport(k.copy(He).multiplyScalar($e()).round())},this.getScissor=function(C){return C.copy(tt)},this.setScissor=function(C,G,j,Z){C.isVector4?tt.set(C.x,C.y,C.z,C.w):tt.set(C,G,j,Z),ae.scissor(Q.copy(tt).multiplyScalar($e()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(C){ae.setScissorTest(qe=C)},this.setOpaqueSort=function(C){Ne=C},this.setTransparentSort=function(C){Je=C},this.getClearColor=function(C){return C.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,j=!0){let Z=0;if(C){let K=!1;if(F!==null){const Ae=F.texture.format;K=_.has(Ae)}if(K){const Ae=F.texture.type,Fe=d.has(Ae),Te=z.getClearColor(),Pe=z.getClearAlpha(),Be=Te.r,Ze=Te.g,ot=Te.b;Fe?(p[0]=Be,p[1]=Ze,p[2]=ot,p[3]=Pe,H.clearBufferuiv(H.COLOR,0,p)):(v[0]=Be,v[1]=Ze,v[2]=ot,v[3]=Pe,H.clearBufferiv(H.COLOR,0,v))}else Z|=H.COLOR_BUFFER_BIT}G&&(Z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),P=C},this.dispose=function(){n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",Ue,!1),n.removeEventListener("webglcontextcreationerror",ye,!1),z.dispose(),ve.dispose(),te.dispose(),Ce.dispose(),Ee.dispose(),L.dispose(),le.dispose(),$.dispose(),B.dispose(),J.dispose(),se.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Ki),Y.removeEventListener("sessionend",Ii),Wt.stop()};function ge(C){C.preventDefault(),G0("WebGLRenderer: Context Lost."),b=!0}function Ue(){G0("WebGLRenderer: Context Restored."),b=!1;const C=Ge.autoReset,G=_e.enabled,j=_e.autoUpdate,Z=_e.needsUpdate,K=_e.type;ue(),Ge.autoReset=C,_e.enabled=G,_e.autoUpdate=j,_e.needsUpdate=Z,_e.type=K}function ye(C){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Qe(C){const G=C.target;G.removeEventListener("dispose",Qe),St(G)}function St(C){Nt(C),Ee.remove(C)}function Nt(C){const G=Ee.get(C).programs;G!==void 0&&(G.forEach(function(j){se.releaseProgram(j)}),C.isShaderMaterial&&se.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,j,Z,K,Ae){G===null&&(G=mt);const Fe=K.isMesh&&K.matrixWorld.determinantAffine()<0,Te=Ty(C,G,j,Z,K);ae.setMaterial(Z,Fe);let Pe=j.index,Be=1;if(Z.wireframe===!0){if(Pe=$.getWireframeAttribute(j),Pe===void 0)return;Be=2}const Ze=j.drawRange,ot=j.attributes.position;let Oe=Ze.start*Be,at=(Ze.start+Ze.count)*Be;Ae!==null&&(Oe=Math.max(Oe,Ae.start*Be),at=Math.min(at,(Ae.start+Ae.count)*Be)),Pe!==null?(Oe=Math.max(Oe,0),at=Math.min(at,Pe.count)):ot!=null&&(Oe=Math.max(Oe,0),at=Math.min(at,ot.count));const Xt=at-Oe;if(Xt<0||Xt===1/0)return;B.setup(K,Z,Te,j,Pe);let wt,Mt=ee;if(Pe!==null&&(wt=A.get(Pe),Mt=we,Mt.setIndex(wt)),K.isMesh)Z.wireframe===!0?(ae.setLineWidth(Z.wireframeLinewidth*$e()),Mt.setMode(H.LINES)):Mt.setMode(H.TRIANGLES);else if(K.isLine){let pn=Z.linewidth;pn===void 0&&(pn=1),ae.setLineWidth(pn*$e()),K.isLineSegments?Mt.setMode(H.LINES):K.isLineLoop?Mt.setMode(H.LINE_LOOP):Mt.setMode(H.LINE_STRIP)}else K.isPoints?Mt.setMode(H.POINTS):K.isSprite&&Mt.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Mt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const pn=K._multiDrawStarts,ze=K._multiDrawCounts,Ln=K._multiDrawCount,ht=Pe?A.get(Pe).bytesPerElement:1,Kr=Ee.get(Z).currentProgram.getUniforms();for(let mn=0;mn<Ln;mn++)Kr.setValue(H,"_gl_DrawID",mn),Mt.render(pn[mn]/ht,ze[mn])}else if(K.isInstancedMesh)Mt.renderInstances(Oe,Xt,K.count);else if(j.isInstancedBufferGeometry){const pn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ze=Math.min(j.instanceCount,pn);Mt.renderInstances(Oe,Xt,ze)}else Mt.render(Oe,Xt)};function Vt(C,G,j,Z){P!==null&&C.isNodeMaterial&&P.setObject(Z,C),pt===!0&&ie.setState(C,j,!1),C.transparent===!0&&C.side===Qn&&C.forceSinglePass===!1?(C.side=On,C.needsUpdate=!0,ko(C,G,Z),C.side=ys,C.needsUpdate=!0,ko(C,G,Z),C.side=Qn):ko(C,G,Z)}this.compile=function(C,G,j=null){j===null&&(j=C),P!==null&&P.renderStart(C,G,j),S=te.get(j),S.init(G),y.push(S),j.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),C!==j&&C.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),he=this.localClippingEnabled,pt=ie.init(this.clippingPlanes,he),pt===!0&&ie.setGlobalState(this.clippingPlanes,G),P!==null&&_e.render(S.state.shadowsArray,j,G);const Z=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ae=K.material;if(Ae)if(Array.isArray(Ae))for(let Fe=0;Fe<Ae.length;Fe++){const Te=Ae[Fe];Vt(Te,j,G,K),Z.add(Te)}else Vt(Ae,j,G,K),Z.add(Ae)}),S=y.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(C,G,j=null){const Z=this.compile(C,G,j);return new Promise(K=>{function Ae(){if(Z.forEach(function(Fe){const Pe=Ee.get(Fe).currentProgram;(Pe===void 0||Pe.isReady())&&Z.delete(Fe)}),Z.size===0){K(C);return}setTimeout(Ae,10)}ne.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Pn=null;function qn(C){Pn&&Pn(C)}function Ki(){Wt.stop()}function Ii(){Wt.start()}const Wt=new uy;Wt.setAnimationLoop(qn),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(C){Pn=C,Y.setAnimationLoop(C),C===null?Wt.stop():Wt.start()},Y.addEventListener("sessionstart",Ki),Y.addEventListener("sessionend",Ii),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;P!==null&&P.renderStart(C,G);const j=Y.enabled===!0&&Y.isPresenting===!0,Z=R!==null&&(F===null||j)&&R.begin(T,F);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(G),G=Y.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,G,F),S=te.get(C,y.length),S.init(G),S.state.textureUnits=Ce.getTextureUnits(),y.push(S),ke.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?At.setFromArrayCamera(G):We.setFromProjectionMatrix(ke,Ri,G.reversedDepth),he=this.localClippingEnabled,pt=ie.init(this.clippingPlanes,he),E=ve.get(C,m.length),E.init(),m.push(E),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){const Fe=T.xr.getDepthSensingMesh();Fe!==null&&Yn(Fe,G,-1/0,T.sortObjects)}Yn(C,G,0,T.sortObjects),E.finish(),P!==null&&P.updateLights(S.state.lightsArray),T.sortObjects===!0&&E.sort(Ne,Je),it=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,it&&z.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),pt===!0&&ie.beginShadows();const K=S.state.shadowsArray;if(_e.render(K,C,G),pt===!0&&ie.endShadows(),(Z&&R.hasRenderPass())===!1){const Fe=E.opaque,Te=E.transmissive;if(S.setupLights(),G.isArrayCamera){const Pe=G.cameras;if(Te.length>0)for(let Be=0,Ze=Pe.length;Be<Ze;Be++){const ot=Pe[Be];oi(Fe,Te,C,ot)}it&&z.render(C);for(let Be=0,Ze=Pe.length;Be<Ze;Be++){const ot=Pe[Be];mi(E,C,ot,ot.viewport)}}else Te.length>0&&oi(Fe,Te,C,G),it&&z.render(C),mi(E,C,G)}F!==null&&W===0&&(Ce.updateMultisampleRenderTarget(F),Ce.updateRenderTargetMipmap(F)),Z&&R.end(T),C.isScene===!0&&C.onAfterRender(T,C,G),B.resetDefaultState(),N=-1,D=null,y.pop(),y.length>0?(S=y[y.length-1],Ce.setTextureUnits(S.state.textureUnits),pt===!0&&ie.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,P!==null&&P.renderEnd()};function Yn(C,G,j,Z){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){const Fe=G.isArrayCamera?At:We;if(!C.frustumCulled||C.intersectsFrustum(Fe)){Z&&Ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ke);const Te=le.update(C),Pe=C.material;Pe.visible&&E.push(C,Te,Pe,j,Ke.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){const Fe=G.isArrayCamera?At:We;if(!C.frustumCulled||C.intersectsFrustum(Fe)){const Te=le.update(C),Pe=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ke.copy(C.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ke.copy(Te.boundingSphere.center)),Ke.applyMatrix4(C.matrixWorld).applyMatrix4(ke)),Array.isArray(Pe)){const Be=Te.groups;for(let Ze=0,ot=Be.length;Ze<ot;Ze++){const Oe=Be[Ze],at=Pe[Oe.materialIndex];at&&at.visible&&E.push(C,Te,at,j,Ke.z,Oe,G)}}else Pe.visible&&E.push(C,Te,Pe,j,Ke.z,null,G)}}}const Ae=C.children;for(let Fe=0,Te=Ae.length;Fe<Te;Fe++)Yn(Ae[Fe],G,j,Z)}function mi(C,G,j,Z){const{opaque:K,transmissive:Ae,transparent:Fe}=C;S.setupLightsView(j),pt===!0&&ie.setGlobalState(T.clippingPlanes,j),Z&&ae.viewport(k.copy(Z)),K.length>0&&gi(K,G,j),Ae.length>0&&gi(Ae,G,j),Fe.length>0&&gi(Fe,G,j),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function oi(C,G,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){const Oe=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new bn(1,1,{generateMipmaps:!0,type:Oe?Tn:jn,minFilter:ur,samples:Math.max(4,De.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const Ae=S.state.transmissionRenderTarget[Z.id],Fe=Z.viewport||k;Ae.setSize(Fe.z*T.transmissionResolutionScale,Fe.w*T.transmissionResolutionScale);const Te=T.getRenderTarget(),Pe=T.getActiveCubeFace(),Be=T.getActiveMipmapLevel();T.setRenderTarget(Ae),T.getClearColor(q),oe=T.getClearAlpha(),oe<1&&T.setClearColor(16777215,.5),T.clear(),it&&z.render(j);const Ze=T.toneMapping;T.toneMapping=fr;const ot=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),pt===!0&&ie.setGlobalState(T.clippingPlanes,Z),gi(C,j,Z),Ce.updateMultisampleRenderTarget(Ae),Ce.updateRenderTargetMipmap(Ae),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let at=0,Xt=G.length;at<Xt;at++){const wt=G[at],{object:Mt,geometry:pn,material:ze,group:Ln}=wt;if(ze.side===Qn&&Mt.layers.test(Z.layers)){const ht=ze.side;ze.side=On,ze.needsUpdate=!0,Mm(Mt,j,Z,pn,ze,Ln),ze.side=ht,ze.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ce.updateMultisampleRenderTarget(Ae),Ce.updateRenderTargetMipmap(Ae))}T.setRenderTarget(Te,Pe,Be),T.setClearColor(q,oe),ot!==void 0&&(Z.viewport=ot),T.toneMapping=Ze}function gi(C,G,j){const Z=G.isScene===!0?G.overrideMaterial:null;for(let K=0,Ae=C.length;K<Ae;K++){const Fe=C[K],{object:Te,geometry:Pe,group:Be}=Fe;let Ze=Fe.material;Ze.allowOverride===!0&&Z!==null&&(Ze=Z),Te.layers.test(j.layers)&&Mm(Te,G,j,Pe,Ze,Be)}}function Mm(C,G,j,Z,K,Ae){P!==null&&K.isNodeMaterial&&P.setObject(C,K),C.onBeforeRender(T,G,j,Z,K,Ae),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(T,G,j,Z,C,Ae),K.transparent===!0&&K.side===Qn&&K.forceSinglePass===!1?(K.side=On,K.needsUpdate=!0,T.renderBufferDirect(j,G,Z,K,C,Ae),K.side=ys,K.needsUpdate=!0,T.renderBufferDirect(j,G,Z,K,C,Ae),K.side=Qn):T.renderBufferDirect(j,G,Z,K,C,Ae),C.onAfterRender(T,G,j,Z,K,Ae)}function Sm(C){let G=0;for(const j of C)j.texture!==null&&G++;return G}function ko(C,G,j){G.isScene!==!0&&(G=mt);const Z=Ee.get(C),K=S.state.lights,Ae=S.state.shadowsArray,Fe=K.state.version,Te=se.getParameters(C,K.state,Ae,G,j,S.state.lightProbeGridArray),Pe=se.getProgramCacheKey(Te);let Be=Z.programs;Z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;const Ze=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Z.envMap=L.get(C.envMap||Z.environment,Ze),Z.envMapRotation=Z.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Be===void 0&&(C.addEventListener("dispose",Qe),Be=new Map,Z.programs=Be,Z.programVariants=new Map);let ot=Be.get(Pe);if(ot!==void 0){if(Z.currentProgram===ot&&Z.lightsStateVersion===Fe)return Em(C,Te),ot}else Te.uniforms=se.getUniforms(C),P!==null&&C.isNodeMaterial&&P.build(C,j,Te),C.onBeforeCompile(Te,T),ot=se.acquireProgram(Te,Pe),Be.set(Pe,ot),Z.uniforms=Te.uniforms;const Oe=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Oe.clippingPlanes=ie.uniform),Em(C,Te),Z.needsLights=by(C),Z.lightsStateVersion=Fe,Z.needsLights&&(Oe.ambientLightColor.value=K.state.ambient,Oe.lightProbe.value=K.state.probe,Oe.sunLights.value=K.state.sun,Oe.sunLightShadows.value=K.state.sunShadow,Oe.directionalLights.value=K.state.directional,Oe.directionalLightShadows.value=K.state.directionalShadow,Oe.spotLights.value=K.state.spot,Oe.spotLightShadows.value=K.state.spotShadow,Oe.rectAreaLights.value=K.state.rectArea,Oe.ltc_1.value=K.state.rectAreaLTC1,Oe.ltc_2.value=K.state.rectAreaLTC2,Oe.pointLights.value=K.state.point,Oe.pointLightShadows.value=K.state.pointShadow,Oe.hemisphereLights.value=K.state.hemi,Oe.sunShadowMatrix.value=K.state.sunShadowMatrix,Oe.sunShadowCascade.value=K.state.sunShadowCascade,Oe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Oe.spotLightMatrix.value=K.state.spotLightMatrix,Oe.spotLightMap.value=K.state.spotLightMap,Oe.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=Sm(S.state.lightProbeGridArray),Z.currentProgram=ot,Z.uniformsList=null,ot}function Ey(C,G,j,Z,K){const Ae=Ee.get(C),Fe=Ae.currentProgram.id+","+Z+","+K;let Te=Ae.programVariants.get(Fe);return Te===void 0?(Te=ko(C,G,j),Ae.programVariants.set(Fe,Te)):(Ae.currentProgram=Te,Ae.uniformsList=null,Ae.outputColorSpace=Z,Ae.toneMapping=K),Te}function wm(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=Fu.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Em(C,G){const j=Ee.get(C);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Ty(C,G,j,Z,K){G.isScene!==!0&&(G=mt),Ce.resetTextureUnits();const Ae=G.fog,Fe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,Te=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:lt.workingColorSpace,Pe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Be=L.get(Z.envMap||Fe,Pe),Ze=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ot=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Oe=!!j.morphAttributes.position,at=!!j.morphAttributes.normal,Xt=!!j.morphAttributes.color;let wt=fr;Z.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(wt=T.toneMapping);const Mt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,pn=Mt!==void 0?Mt.length:0,ze=Ee.get(Z),Ln=S.state.lights;if(pt===!0&&(he===!0||C!==D)){const Dt=C===D&&Z.id===N;ie.setState(Z,C,Dt)}let ht=!1,Kr=!1;Z.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Ln.state.version||K.isBatchedMesh&&ze.batching===!1||!K.isBatchedMesh&&ze.batching===!0||K.isBatchedMesh&&ze.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&ze.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&ze.instancing===!1||!K.isInstancedMesh&&ze.instancing===!0||K.isSkinnedMesh&&ze.skinning===!1||!K.isSkinnedMesh&&ze.skinning===!0||K.isInstancedMesh&&ze.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ze.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&ze.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&ze.instancingMorph===!1&&K.morphTexture!==null||ze.envMap!==Be||Z.fog===!0&&ze.fog!==Ae||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ie.numPlanes||ze.numIntersection!==ie.numIntersection)||ze.vertexAlphas!==Ze||ze.vertexTangents!==ot||ze.morphTargets!==Oe||ze.morphNormals!==at||ze.morphColors!==Xt||ze.morphTargetsCount!==pn||ze.numLightProbeGrids!==Sm(S.state.lightProbeGridArray)?ht=!0:(ze.outputColorSpace!==Te||ze.toneMapping!==wt)&&(Kr=!0):(ht=!0,ze.__version=Z.version);let mn=ze.currentProgram;(ht===!0||Kr===!0)&&(mn=Kr===!0?Ey(Z,G,K,Te,wt):ko(Z,G,K),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,mn,ze));let fl=!1,xr=!1,Jr=!1;const ct=mn.getUniforms(),on=ze.uniforms;if(ae.useProgram(mn.program)&&(fl=!0,xr=!0,Jr=!0),Z.id!==N&&(N=Z.id,xr=!0),fl||D!==C){ae.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ct.setValue(H,"projectionMatrix",C.projectionMatrix),ct.setValue(H,"viewMatrix",C.matrixWorldInverse);const en=ct.map.cameraPosition;en!==void 0&&en.setValue(H,st.setFromMatrixPosition(C.matrixWorld)),De.logarithmicDepthBuffer&&ct.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ct.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),D!==C&&(D=C,xr=!0,Jr=!0)}if(ze.needsLights&&(Ln.state.sunShadowMap.length>0&&ct.setValue(H,"sunShadowMap",Ln.state.sunShadowMap,Ce),Ln.state.directionalShadowMap.length>0&&ct.setValue(H,"directionalShadowMap",Ln.state.directionalShadowMap,Ce),Ln.state.spotShadowMap.length>0&&ct.setValue(H,"spotShadowMap",Ln.state.spotShadowMap,Ce),Ln.state.pointShadowMap.length>0&&ct.setValue(H,"pointShadowMap",Ln.state.pointShadowMap,Ce)),K.isSkinnedMesh){ct.setOptional(H,K,"bindMatrix"),ct.setOptional(H,K,"bindMatrixInverse");const Dt=K.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ct.setValue(H,"boneTexture",Dt.boneTexture,Ce))}K.isBatchedMesh&&(ct.setOptional(H,K,"batchingTexture"),ct.setValue(H,"batchingTexture",K._matricesTexture,Ce),ct.setOptional(H,K,"batchingIdTexture"),ct.setValue(H,"batchingIdTexture",K._indirectTexture,Ce),ct.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&ct.setValue(H,"batchingColorTexture",K._colorsTexture,Ce));const vi=j.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&re.update(K,j,mn),(xr||ze.receiveShadow!==K.receiveShadow)&&(ze.receiveShadow=K.receiveShadow,ct.setValue(H,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(on.envMapIntensity.value=G.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Xb()),xr){if(ct.setValue(H,"toneMappingExposure",T.toneMappingExposure),ze.needsLights&&Ay(on,Jr),Ae&&Z.fog===!0&&me.refreshFogUniforms(on,Ae),me.refreshMaterialUniforms(on,Z,pe,de,S.state.transmissionRenderTarget[C.id]),ze.needsLights&&ze.numLightProbeGrids>0){const Dt=M;let en=0;for(const Ji of S.state.lightProbeGridArray)Ji.texture!==null&&(Dt.textures[en]=Ji.texture,Dt.min[en]=Ji.boundingBox.min,Dt.max[en]=Ji.boundingBox.max,Dt.resolution[en]=Ji.resolution,en++);for(const Ji in Dt)Dt[Ji].length=en;on.probesSH.value=Dt.textures,on.probesMin.value=Dt.min,on.probesMax.value=Dt.max,on.probesResolution.value=Dt.resolution}Fu.upload(H,wm(ze),on,Ce)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Fu.upload(H,wm(ze),on,Ce),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ct.setValue(H,"center",K.center),ct.setValue(H,"modelViewMatrix",K.modelViewMatrix),ct.setValue(H,"normalMatrix",K.normalMatrix),ct.setValue(H,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){const Dt=Z.uniformsGroups;for(let en=0,Ji=Dt.length;en<Ji;en++){const Am=Dt[en];J.update(Am,mn),J.bind(Am,mn)}}return mn}function Ay(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function by(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,G,j){const Z=Ee.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ee.get(C.texture).__webglTexture=G,Ee.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){const j=Ee.get(C);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,j=0){F=C,X=G,W=j;let Z=null,K=!1,Ae=!1;if(C){const Te=Ee.get(C);if(Te.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(H.FRAMEBUFFER,Te.__webglFramebuffer),k.copy(C.viewport),Q.copy(C.scissor),fe=C.scissorTest,ae.viewport(k),ae.scissor(Q),ae.setScissorTest(fe),N=-1;return}else if(Te.__webglFramebuffer===void 0)Ce.setupRenderTarget(C);else if(Te.__hasExternalTextures)Ce.rebindTextures(C,Ee.get(C.texture).__webglTexture,Ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ze=C.depthTexture;if(Te.__boundDepthTexture!==Ze){if(Ze!==null&&Ee.has(Ze)&&(C.width!==Ze.image.width||C.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(C)}}const Pe=C.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Ae=!0);const Be=Ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Be[G])?Z=Be[G][j]:Z=Be[G],K=!0):C.samples>0&&Ce.useMultisampledRTT(C)===!1?Z=Ee.get(C).__webglMultisampledFramebuffer:Array.isArray(Be)?Z=Be[j]:Z=Be,k.copy(C.viewport),Q.copy(C.scissor),fe=C.scissorTest}else k.copy(He).multiplyScalar(pe).floor(),Q.copy(tt).multiplyScalar(pe).floor(),fe=qe;if(j!==0&&(Z=U),ae.bindFramebuffer(H.FRAMEBUFFER,Z)&&ae.drawBuffers(C,Z),ae.viewport(k),ae.scissor(Q),ae.setScissorTest(fe),K){const Te=Ee.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,Te.__webglTexture,j)}else if(Ae){const Te=G;for(let Pe=0;Pe<C.textures.length;Pe++){const Be=Ee.get(C.textures[Pe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Pe,Be.__webglTexture,j,Te)}}else if(C!==null&&j!==0){const Te=Ee.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Te.__webglTexture,j)}N=-1};function Tm(C){const G=Ee.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=De.textureFormatReadable(C.format),G.__typeReadable=De.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,j,Z,K,Ae,Fe,Te=0){if(!(C&&C.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){ae.bindFramebuffer(H.FRAMEBUFFER,Pe);try{const Be=C.textures[Te],Ze=Be.format,ot=Be.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Te);const Oe=Tm(Be);if(Oe.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-Z&&j>=0&&j<=C.height-K&&H.readPixels(G,j,Z,K,Me.convert(Ze),Me.convert(ot),Ae)}finally{const Be=F!==null?Ee.get(F).__webglFramebuffer:null;ae.bindFramebuffer(H.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(C,G,j,Z,K,Ae,Fe,Te=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(G>=0&&G<=C.width-Z&&j>=0&&j<=C.height-K){ae.bindFramebuffer(H.FRAMEBUFFER,Pe);const Be=C.textures[Te],Ze=Be.format,ot=Be.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Te);const Oe=Tm(Be);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,at),H.bufferData(H.PIXEL_PACK_BUFFER,Ae.byteLength,H.STREAM_READ),H.readPixels(G,j,Z,K,Me.convert(Ze),Me.convert(ot),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Xt=F!==null?Ee.get(F).__webglFramebuffer:null;ae.bindFramebuffer(H.FRAMEBUFFER,Xt);const wt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await O1(H,wt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,at),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ae),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(at),H.deleteSync(wt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,j=0){const Z=Math.pow(2,-j),K=Math.floor(C.image.width*Z),Ae=Math.floor(C.image.height*Z),Fe=G!==null?G.x:0,Te=G!==null?G.y:0;Ce.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,Fe,Te,K,Ae),ae.unbindTexture()},this.copyTextureToTexture=function(C,G,j=null,Z=null,K=0,Ae=0){let Fe,Te,Pe,Be,Ze,ot,Oe,at,Xt;const wt=C.isCompressedTexture?C.mipmaps[Ae]:C.image;if(j!==null)Fe=j.max.x-j.min.x,Te=j.max.y-j.min.y,Pe=j.isBox3?j.max.z-j.min.z:1,Be=j.min.x,Ze=j.min.y,ot=j.isBox3?j.min.z:0;else{const ct=Math.pow(2,-K);Fe=Math.floor(wt.width*ct),Te=Math.floor(wt.height*ct),C.isDataArrayTexture?Pe=wt.depth:C.isData3DTexture?Pe=Math.floor(wt.depth*ct):Pe=1,Be=0,Ze=0,ot=0}Z!==null?(Oe=Z.x,at=Z.y,Xt=Z.z):(Oe=0,at=0,Xt=0);const Mt=Me.convert(G.format),pn=Me.convert(G.type);let ze;G.isData3DTexture?(Ce.setTexture3D(G,0),ze=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ce.setTexture2DArray(G,0),ze=H.TEXTURE_2D_ARRAY):(Ce.setTexture2D(G,0),ze=H.TEXTURE_2D),ae.activeTexture(H.TEXTURE0),ae.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),ae.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ae.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);const Ln=ae.getParameter(H.UNPACK_ROW_LENGTH),ht=ae.getParameter(H.UNPACK_IMAGE_HEIGHT),Kr=ae.getParameter(H.UNPACK_SKIP_PIXELS),mn=ae.getParameter(H.UNPACK_SKIP_ROWS),fl=ae.getParameter(H.UNPACK_SKIP_IMAGES);ae.pixelStorei(H.UNPACK_ROW_LENGTH,wt.width),ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,wt.height),ae.pixelStorei(H.UNPACK_SKIP_PIXELS,Be),ae.pixelStorei(H.UNPACK_SKIP_ROWS,Ze),ae.pixelStorei(H.UNPACK_SKIP_IMAGES,ot);const xr=C.isDataArrayTexture||C.isData3DTexture,Jr=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){const ct=Ee.get(C),on=Ee.get(G),vi=Ee.get(ct.__renderTarget),Dt=Ee.get(on.__renderTarget);ae.bindFramebuffer(H.READ_FRAMEBUFFER,vi.__webglFramebuffer),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let en=0;en<Pe;en++)xr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ee.get(C).__webglTexture,K,ot+en),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ee.get(G).__webglTexture,Ae,Xt+en)),H.blitFramebuffer(Be,Ze,Be+Fe,Ze+Te,Oe,at,Oe+Fe,at+Te,H.DEPTH_BUFFER_BIT,H.NEAREST);ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||Ee.has(C)){const ct=Ee.get(C),on=Ee.get(G);ae.bindFramebuffer(H.READ_FRAMEBUFFER,I),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,V);for(let vi=0;vi<Pe;vi++)xr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ct.__webglTexture,K,ot+vi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ct.__webglTexture,K),Jr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,on.__webglTexture,Ae,Xt+vi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,on.__webglTexture,Ae),K!==0?H.blitFramebuffer(Be,Ze,Be+Fe,Ze+Te,Oe,at,Oe+Fe,at+Te,H.COLOR_BUFFER_BIT,H.NEAREST):Jr?H.copyTexSubImage3D(ze,Ae,Oe,at,Xt+vi,Be,Ze,Fe,Te):H.copyTexSubImage2D(ze,Ae,Oe,at,Be,Ze,Fe,Te);ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Jr?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(ze,Ae,Oe,at,Xt,Fe,Te,Pe,Mt,pn,wt.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(ze,Ae,Oe,at,Xt,Fe,Te,Pe,Mt,wt.data):H.texSubImage3D(ze,Ae,Oe,at,Xt,Fe,Te,Pe,Mt,pn,wt):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ae,Oe,at,Fe,Te,Mt,pn,wt.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ae,Oe,at,wt.width,wt.height,Mt,wt.data):H.texSubImage2D(H.TEXTURE_2D,Ae,Oe,at,Fe,Te,Mt,pn,wt);ae.pixelStorei(H.UNPACK_ROW_LENGTH,Ln),ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ht),ae.pixelStorei(H.UNPACK_SKIP_PIXELS,Kr),ae.pixelStorei(H.UNPACK_SKIP_ROWS,mn),ae.pixelStorei(H.UNPACK_SKIP_IMAGES,fl),Ae===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(ze),ae.unbindTexture()},this.initRenderTarget=function(C){Ee.get(C).__webglFramebuffer===void 0&&Ce.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ce.setTextureCube(C,0):C.isData3DTexture?Ce.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ce.setTexture2DArray(C,0):Ce.setTexture2D(C,0),ae.unbindTexture()},this.resetState=function(){X=0,W=0,F=null,ae.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),n.unpackColorSpace=lt._getUnpackColorSpace()}}const Ou={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class zo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Yb=new cm(-1,1,1,-1,0,1);class $b extends Lt{constructor(){super(),this.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ve([0,2,0,0,2,0],2))}}const Zb=new $b;class hm{constructor(e){this._mesh=new vt(Zb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Yb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Kb extends zo{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof En?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ja.clone(e.uniforms),this.material=new En({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new hm(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Wg extends zo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Jb extends zo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Qb{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Se);this._width=i.width,this._height=i.height,n=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kb(Ou),this.copyPass.material.blending=ps,this.timer=new Jw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Wg!==void 0&&(o instanceof Wg?i=!0:o instanceof Jb&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class jb extends zo{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Le}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const e3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Po extends zo{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new Le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(s,o,{type:Tn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const h=new bn(s,o,{type:Tn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const c=new bn(s,o,{type:Tn,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+f,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),s=Math.round(s/2),o=Math.round(o/2)}const a=e3;this.highPassUniforms=ja.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new En({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Se(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ja.clone(Ou.uniforms),this.blendMaterial=new En({uniforms:this.copyUniforms,vertexShader:Ou.vertexShader,fragmentShader:Ou.fragmentShader,premultipliedAlpha:!0,blending:wo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Le,this._oldClearAlpha=1,this._basic=new ol,this._fsQuad=new hm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Se(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Po.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Po.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new En({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new En({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Po.BlurDirectionX=new Se(1,0);Po.BlurDirectionY=new Se(0,1);const nu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class t3 extends zo{constructor(){super(),this.isOutputPass=!0,this.uniforms=ja.clone(nu.uniforms),this.material=new ry({name:nu.name,uniforms:this.uniforms,vertexShader:nu.vertexShader,fragmentShader:nu.fragmentShader}),this._fsQuad=new hm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Gp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Gt{constructor(e=.5){this.scale=e,this.positions=[],this.normals=[],this.uvs=[],this.colours=[],this.base=new ut,this.local=new ut,this.euler=new ii,this.turn=new $i,this.tint=new Le}at(e,n,i,r=0){return this.base.makeRotationY(r).setPosition(e,n,i),this}add(e,n,i={}){const r=e.index?e.toNonIndexed():e.clone();this.euler.set(i.rx??0,i.ry??0,i.rz??0),this.turn.setFromEuler(this.euler),this.local.compose(new O(i.x??0,i.y??0,i.z??0),this.turn,new O(i.sx??1,i.sy??1,i.sz??1)),r.applyMatrix4(this.local);const s=r.getAttribute("position"),o=r.getAttribute("normal"),a=r.getAttribute("uv"),l=r.getAttribute("color");for(let u=0;u<s.count;u+=1)if(this.scale===0)this.uvs.push(a.getX(u),a.getY(u));else{const f=u-u%3,h=Math.abs(o.getX(f)),c=Math.abs(o.getY(f)),g=Math.abs(o.getZ(f)),x=s.getX(u)*this.scale,w=s.getY(u)*this.scale,_=s.getZ(u)*this.scale;c>h&&c>g?this.uvs.push(x,_):h>g?this.uvs.push(_,w):this.uvs.push(x,w)}r.applyMatrix4(this.base),this.tint.set(n);for(let u=0;u<s.count;u+=1)this.positions.push(s.getX(u),s.getY(u),s.getZ(u)),this.normals.push(o.getX(u),o.getY(u),o.getZ(u)),l?this.colours.push(this.tint.r*l.getX(u),this.tint.g*l.getY(u),this.tint.b*l.getZ(u)):this.colours.push(this.tint.r,this.tint.g,this.tint.b);return r.dispose(),this}box(e,n,i,r,s={}){return this.add(new bs(e,n,i),r,s)}post(e,n,i,r,s={},o=10){return this.add(new al(e,n,i,o),r,s)}ball(e,n,i={},r=12){return this.add(new Yi(e,r,Math.max(6,Math.round(r*.7))),n,i)}geometry(){const e=new Lt;return e.setAttribute("position",new Ve(this.positions,3)),e.setAttribute("normal",new Ve(this.normals,3)),e.setAttribute("uv",new Ve(this.uvs,2)),e.setAttribute("color",new Ve(this.colours,3)),e}mesh(e,n=!0){const i=new vt(this.geometry(),e);return i.castShadow=n,i.receiveShadow=!0,i}}function Bd(t,e,n,i){const r=[-t/2,0,-e/2],s=[t/2,0,-e/2],o=[t/2,0,e/2],a=[-t/2,0,e/2],l=[-i/2,n,0],u=[i/2,n,0],f=[a,o,u,a,u,l,s,r,l,s,l,u,o,s,u,r,a,l,r,s,o,r,o,a],h=new Lt;return h.setAttribute("position",new Ve(f.flat(),3)),h.setAttribute("uv",new Ve(new Float32Array(f.length*2),2)),h.computeVertexNormals(),h}const _t=(t,e,n)=>Math.min(n,Math.max(e,t)),yt=(t,e,n)=>t+(e-t)*n,Tt=(t,e,n)=>{const i=_t((n-t)/(e-t),0,1);return i*i*(3-2*i)},Zt=(t,e)=>1-Math.exp(-t*e),Lo=(t,e)=>{let n=(e-t)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n};function Rs(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const iu=(t,e)=>{let n=Math.imul(t,374761393)+Math.imul(e,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function ro(t,e){const n=Math.floor(t),i=Math.floor(e);let r=t-n,s=e-i;return r=r*r*(3-2*r),s=s*s*(3-2*s),yt(yt(iu(n,i),iu(n+1,i),r),yt(iu(n,i+1),iu(n+1,i+1),r),s)}const zu=(t,e)=>(ro(t,e)*8+ro(t*2.03+9,e*2.03)*4+ro(t*4.1,e*4.1+5)*2+ro(t*8.3+3,e*8.3))/15;function ta(t,e,n,i,r){const s=new Float32Array(t*t),o=Rs(r);let a=.5,l=0,u=e,f=n;for(let h=0;h<i;h+=1){const c=new Float32Array(u*f);for(let g=0;g<c.length;g+=1)c[g]=o();for(let g=0;g<t;g+=1){const x=g/t*f,w=Math.floor(x),_=(w+1)%f,d=Tt(0,1,x-w);for(let p=0;p<t;p+=1){const v=p/t*u,M=Math.floor(v),E=(M+1)%u,S=Tt(0,1,v-M);s[g*t+p]+=a*yt(yt(c[w*u+M],c[w*u+E],S),yt(c[_*u+M],c[_*u+E],S),d)}}l+=a,a*=.5,u*=2,f*=2}for(let h=0;h<s.length;h+=1)s[h]/=l;return s}const Un=1.15,Hi=15,fi={x:54,z:-86},Rr={x:-42,z:-46},Vi={x:-12,z:-112},Xg=116,n3=-Math.PI/2,Hd=[{x:fi.x,z:fi.z,r:19,h:3.6},{x:Rr.x,z:Rr.z,r:11,h:1.9},{x:-120,z:-330,r:90,h:34},{x:60,z:-380,r:74,h:24}],i3=[Hd[2],Hd[3]],r3=t=>110+7*Math.sin(3*t+1)+5*Math.sin(5*t+.7)+2*Math.sin(11*t),yy=(t,e)=>1-Tt(.5,.86,Math.abs(Lo(n3,Math.atan2(e,t))));function Ct(t,e){const i=Math.hypot(t,e)-r3(Math.atan2(e,t));let r=i<0?Math.max(-6,i*.3):1.5*(1-Math.exp(-i/2.6))+Tt(17,130,i)*(12+46*zu(t*.013+7,e*.013+3))+Tt(4,30,i)*zu(t*.09,e*.09)*1.4;r=yt(r,-6,yy(t,e));for(const s of Hd){const o=1-((t-s.x)**2+(e-s.z)**2)/(s.r*s.r);o>0&&(r=Math.max(r,-6+(s.h+6)*Math.pow(Tt(0,1,o),.55)+(zu(t*.22,e*.22)-.5)*Math.min(2.2,s.h*.35)*o))}return r}function ru(t,e,n){const i=Math.cos(n),r=Math.sin(n);let s=40;for(;s<150&&Ct(i*s,r*s)<.7;)s+=.25;const o=s-Hi;return{id:t,title:e,outX:i,outZ:r,endX:i*o,endZ:r*o,shoreX:i*s,shoreZ:r*s,berthX:i*(o-3.3),berthZ:r*(o-3.3)}}const Rn=[ru("quay","Market Quay",Math.PI/2),ru("grove","Orange Grove",Math.PI-.12),ru("shrine","Pine Shrine",.3),ru("light","Lighthouse Rock",Math.atan2(fi.z,fi.x))],Bt=Rn[0],ln=Rn[1],ki=Rn[2],Sn=Rn[3],s3=[{x:14,z:58},{x:-22,z:54},{x:-50,z:36},{x:-62,z:2},{x:-58,z:-34},{x:-22,z:-58},{x:12,z:-66},{x:36,z:-52},{x:58,z:-30},{x:60,z:2},{x:46,z:38},{x:0,z:34}],dm=[{x:Vi.x,z:Vi.z,r:4}];function Ti(t,e,n){return .12*Math.sin(t*.21+e*.08+n*.9)+.09*Math.sin(-t*.11+e*.26+n*1.15)+.05*Math.sin(t*.4-e*.33+n*1.7)}function o3(t,e,n,i){i.x=0,i.z=0;const r=Ct(t,e);if(r>-.95){const o=Ct(t+.8,e)-Ct(t-.8,e),a=Ct(t,e+.8)-Ct(t,e-.8),l=Math.hypot(o,a)||1,u=Math.min(.6,(r+.95)*1.6);i.x-=o/l*u,i.z-=a/l*u}for(const s of Rn){const o=_t((t-s.endX)*s.outX+(e-s.endZ)*s.outZ,0,Hi),a=t-(s.endX+s.outX*o),l=e-(s.endZ+s.outZ*o),u=Math.hypot(a,l)||.01,f=1.35+n-u;f>0&&(i.x+=a/u*f,i.z+=l/u*f)}for(const s of dm){const o=t-s.x,a=e-s.z,l=Math.hypot(o,a)||.01,u=s.r+n-l;u>0&&(i.x+=o/l*u,i.z+=a/l*u)}}const su=[{x:.82,z:1.05},{x:-.82,z:1.05},{x:.82,z:-.75},{x:-.82,z:-.75}],qg={x:0,z:2.35},$t=.52,a3=10,po=t=>1.62*Math.pow(Math.max(0,1-Math.pow(Math.abs(t<-.1?(t+.1)*.72:(t+.1)*.909),2.6)),.62),My=t=>.78+.5*Math.pow(Math.max(0,t),2.4)+.16*Math.pow(Math.max(0,-t),2);function l3(){const n=[],i=[],r=[],s=[],o=new Le(3810848),a=new Le(2383978),l=new Le(15786690);for(let f=0;f<=30;f+=1){const h=f/30*2-1,c=po(h),g=My(h),x=-.62+.5*Math.pow(Math.abs(h),4);for(let w=0;w<=12;w+=1){const _=w/12*2-1,d=Math.pow(Math.abs(_),2.1),p=yt(x,g,d);n.push(Math.sign(_)*c*Math.pow(Math.abs(_),.55),p,h*4.5),i.push(h*2.25,p*.9);const v=p<.02?o:p>g-.2?l:a;r.push(v.r,v.g,v.b)}}for(let f=0;f<30;f+=1)for(let h=0;h<12;h+=1){const c=f*13+h;s.push(c,c+1,c+12+1,c+1,c+12+2,c+12+1)}const u=new Lt;return u.setAttribute("position",new Ve(n,3)),u.setAttribute("uv",new Ve(i,2)),u.setAttribute("color",new Ve(r,3)),u.setIndex(s),u.computeVertexNormals(),u}function u3(){const t=new Qx;for(let i=0;i<=24;i+=1){const r=i/24*1.92-.96;i===0?t.moveTo(po(r)*.95,r*4.5):t.lineTo(po(r)*.95,r*4.5)}for(let i=24;i>=0;i-=1){const r=i/24*1.92-.96;t.lineTo(-po(r)*.95,r*4.5)}const e=new am(t);e.rotateX(Math.PI/2);const n=e.getIndex();if(n)for(let i=0;i<n.count;i+=3){const r=n.getX(i);n.setX(i,n.getX(i+1)),n.setX(i+1,r)}return e.computeVertexNormals(),e}function c3(t,e,n){const i=new wn;i.rotation.order="YXZ",e.add(i);const r=n.wood.clone();r.side=Qn,r.roughness=.5;const s=new vt(l3(),r);s.castShadow=!0,s.receiveShadow=!0,i.add(s);const o=new Gt(.5);o.add(u3(),12160348,{y:$t});for(const he of[-1,1]){const ke=[];for(let st=0;st<=18;st+=1){const Ke=st/18*2-1;ke.push(new O(he*po(Ke)*1.01,My(Ke)+.03,Ke*4.5))}o.add(new lm(new qx(ke),36,.075,7),9067060),o.box(.62,.1,3.5,10251844,{x:he*.98,y:$t+.42,z:.15}).box(.08,.4,3.3,8016948,{x:he*.76,y:$t+.2,z:.15});for(const st of[-1.7,2])o.post(.055,.06,2.2,7358764,{x:he*1.2,y:$t+1.1,z:st},8);o.box(.08,.08,3.9,7358764,{x:he*1.2,y:$t+2.2,z:.15})}o.box(.3,1.5,.3,9067060,{y:.9,z:4.28,rx:.22}),o.box(.6,.85,.35,8016948,{y:$t+.42,z:-2.25}),o.add(new ul(.36,.04,7,22),5913124,{y:$t+1.08,z:-2.48,rx:-.25});for(let he=0;he<4;he+=1)o.box(.035,.94,.035,5913124,{y:$t+1.08,z:-2.48,rx:-.25,rz:he*Math.PI/4});o.box(.1,1.25,.1,7358764,{x:-.36,y:$t+.62,z:3.35}).box(.1,1.25,.1,7358764,{x:.36,y:$t+.62,z:3.35}).box(.95,.1,.14,7358764,{y:$t+1.27,z:3.35}),o.post(.06,.09,4.1,7358764,{y:$t+2.05,z:-1.95},8).box(.07,.07,1,7358764,{y:$t+4,z:-2.35}),i.add(o.mesh(n.wood));const a=new Gt(.8);for(let he=0;he<9;he+=1){const ke=((he+.5)/9-.5)*1.36;a.box(.33,.04,4.2,he%2?16050384:11944502,{x:Math.sin(ke)*2,y:$t+2.24+(Math.cos(ke)-Math.cos(.68))*2,z:.15,rz:-ke})}for(const he of[-1,1]){a.box(.5,.09,3.3,3429998,{x:he*.98,y:$t+.51,z:.15});for(const ke of[-2.2,-.2,1.8])a.ball(.17,13350540,{x:he*(po(ke/4.5)+.1),y:.42,z:ke,sy:1.7},8)}i.add(a.mesh(n.cloth));const l=new wn;l.position.set(0,$t+1.2,3.35);const u=[[.02,0],[.09,-.01],[.13,-.08],[.15,-.22],[.2,-.33],[.24,-.37]].map(([he,ke])=>new Se(he,ke)),f=n.brass.clone();f.side=Qn;const h=new vt(new Fc(u,20),f);h.castShadow=!0;const c=new vt(new Yi(.055,10,8),n.brass);c.position.y=-.36,l.add(h,c),i.add(l);const g=n.paper.clone();g.color.set(16769720),g.emissive.set(16752704);const x=new vt(new Yi(.3,18,12),g);x.scale.y=1.15,x.position.set(0,$t+3.55,-2.75),i.add(x);const w=new um(16754e3,0,26,1.7);w.position.copy(x.position),i.add(w);const _=Sy(n);_.position.set(qg.x,$t,qg.z),i.add(_);const d=new Gt(1);d.post(.2,.3,.95,3098208,{y:.55},12).ball(.22,3098208,{y:1.02,sy:.8}).post(.3,.3,.1,15260864,{y:.72,sx:.85,sz:.85},12),d.ball(.18,14723458,{y:1.33}).post(.03,.44,.22,14267750,{y:1.5},16);for(const he of[-1,1])d.post(.06,.075,.52,3098208,{x:he*.24,y:.98,z:.2,rx:1.15},8).ball(.065,14723458,{x:he*.24,y:.88,z:.44},8);const p=d.mesh(n.cloth);p.position.set(0,$t,-3.05),i.add(p);const v=46,M=new Float32Array(v*2*3),E=new Float32Array(v*2*4),S=new Float32Array(v*2*2),m=[];for(let he=0;he<v-1;he+=1)m.push(he*2,he*2+1,he*2+2,he*2+1,he*2+3,he*2+2);const y=new Lt;y.setAttribute("position",new hn(M,3)),y.setAttribute("color",new hn(E,4)),y.setAttribute("uv",new hn(S,2)),y.setIndex(m);const R=new sy({map:n.foam,vertexColors:!0,transparent:!0,depthWrite:!1,side:Qn}),T=new vt(y,R);T.frustumCulled=!1,T.renderOrder=1,e.add(T);let b=[],P=0,U=0,I=0,V=0,X=0,W=0,F=0,N=0,D=0,k=0,Q=0,fe=0,q=null,oe=null,ce=0,de=!1,pe=0,Ne=null;const Je={x:0,z:0},He=new O,tt=new ut,qe=he=>{const ke=Math.atan2(-he.outZ,he.outX);return Math.abs(Lo(X,ke))<Math.PI/2?ke:ke+Math.PI},We=(he,ke)=>{const st=t.reducedMotion?.35:1,Ke=Math.sin(X),mt=Math.cos(X),it=Ti(P,U,ke),$e=Ti(P+Ke*3,U+mt*3,ke),H=Ti(P-Ke*3,U-mt*3,ke),et=Ti(P+mt*1.4,U-Ke*1.4,ke),ne=Ti(P-mt*1.4,U+Ke*1.4,ke);D+=(_t(W*F*.016,-.12,.12)-D)*Zt(3,he),k+=(F*.006-k)*Zt(2,he),i.position.set(P,it*.8-.04,U),i.rotation.set((-($e-H)/6*.9-k)*st,X,((et-ne)/2.8*.8+D)*st),i.updateMatrixWorld(),tt.copy(i.matrixWorld),He.copy(x.position).applyMatrix4(tt),fe+=(-Q*46-fe*1.5)*he,Q+=fe*he,l.rotation.x=Q,c.position.z=_t(-Q*.3,-.14,.14),x.rotation.z=-i.rotation.z*1.5},At=(he,ke)=>{const st=Math.sin(X),Ke=Math.cos(X),mt=P-st*3.9,it=U-Ke*3.9,$e=b[0];(!$e||Math.hypot($e.x-mt,$e.z-it)>.85)&&(b.unshift({x:mt,z:it,sx:Ke,sz:-st,age:0,force:_t(F/7,0,1),run:$e?$e.run+.13:0}),b.length>v&&(b.length=v));for(let H=0;H<v;H+=1){const et=b[Math.min(H,b.length-1)];if(!et)break;H<b.length&&(et.age+=he);const ne=.75+et.age*.42,De=H>=b.length-1?0:et.force*Math.exp(-et.age*.42)*Tt(v-1,v-14,H)*.7;for(const ae of[0,1]){const Ge=ae?1:-1,Ee=H*2+ae,Ce=et.x+et.sx*ne*Ge,L=et.z+et.sz*ne*Ge;M[Ee*3]=Ce,M[Ee*3+1]=Ti(Ce,L,ke)+.045,M[Ee*3+2]=L,E[Ee*4]=1,E[Ee*4+1]=1,E[Ee*4+2]=1,E[Ee*4+3]=De,S[Ee*2]=ae,S[Ee*2+1]=et.run}}y.getAttribute("position").needsUpdate=!0,y.getAttribute("color").needsUpdate=!0,y.getAttribute("uv").needsUpdate=!0},pt={get x(){return P},get z(){return U},get heading(){return X},get speed(){return F},get turning(){return W},get moored(){return q},get near(){return oe},get sailed(){return N},lantern:He,toWorld:(he,ke,st,Ke)=>Ke.set(he,ke,st).applyMatrix4(tt),ring(){fe+=5.2},setLamp(he){g.emissiveIntensity=he*2.1,w.intensity=he*34},setCrate(he){_.visible=he},reset(){P=Bt.berthX,U=Bt.berthZ,X=Math.PI/2,X=qe(Bt),I=0,V=0,W=0,F=0,N=0,D=0,k=0,Q=0,fe=0,q=Bt,oe=Bt,ce=0,de=!0,pe=0,Ne=null,b=[],_.visible=!1},update(he,ke,st,Ke,mt=!1){const it=Math.hypot(ke,st)>.25;oe=null;for(const $e of Rn)Math.hypot(P-$e.berthX,U-$e.berthZ)<11&&(oe=$e);if(q){ce+=he;const $e=qe(q),H=Zt(1.9,he),et=P,ne=U;P+=(q.berthX-P)*H,U+=(q.berthZ-U)*H,I=0,V=0,X+=Lo(X,$e)*H,W=0,F=yt(F,0,Zt(5,he)),N+=Math.hypot(P-et,U-ne),it||(de=!0),pe=it?pe+he:0,pe>(mt?2.8:de?.12:1.6)&&ce>.6&&(Ne=q,q=null)}else{const $e=Math.sin(X),H=Math.cos(X);let et=I*$e+V*H,ne=I*H-V*$e;const De=oe&&oe!==Ne?Tt(3,11,Math.hypot(P-oe.berthX,U-oe.berthZ)):1,ae=a3*yt(.32,1,De),Ge=st>=0?st:st*.45;et+=(Ge*ae-et)*Zt(Math.abs(Ge)>.05?.75:.42,he),ne*=Math.exp(-2.1*he);const Ee=.42+.58*_t(Math.abs(et)/4,0,1);W+=(-ke*.92*Ee*(et<-.4?-1:1)-W)*Zt(3.2,he),X+=W*he;const Ce=Math.sin(X),L=Math.cos(X);I=Ce*et+L*ne,V=L*et-Ce*ne;const A=Math.hypot(P,U);if(A>Xg){const me=Math.min(3.2,(A-Xg)*.35);I-=P/A*me*he*6,V-=U/A*me*he*6}const $=P,le=U;P+=I*he,U+=V*he;let se=0;for(const me of[2.7,0,-2.7]){if(o3(P+Ce*me,U+L*me,1.5,Je),Je.x===0&&Je.z===0)continue;P+=Je.x*.7,U+=Je.z*.7;const ve=Math.hypot(Je.x,Je.z),te=Je.x/ve,ie=Je.z/ve,_e=I*te+V*ie;_e<0&&(I-=te*_e*1.1,V-=ie*_e*1.1),se+=(L*te-Ce*ie)*me*.012}X+=_t(se,-.03,.03),F=I*Ce+V*L,N+=Math.hypot(P-$,U-le),Ne&&Math.hypot(P-Ne.berthX,U-Ne.berthZ)>12&&(Ne=null),oe&&oe!==Ne&&Math.hypot(P-oe.berthX,U-oe.berthZ)<7.5&&Math.hypot(I,V)<3.6&&(q=oe,ce=0,de=!it,pe=0),Ne&&!it&&Math.hypot(I,V)<.5&&(Ne=null)}We(he,Ke),At(he,Ke)}};return pt.reset(),We(.016,0),pt}function Sy(t){const e=new Gt(.8);for(const r of[.1,.3,.5])for(const s of[-1,1])e.box(1.1,.14,.05,13081186,{y:r,z:s*.38}).box(.05,.14,.76,12159573,{x:s*.55,y:r});e.box(1.1,.05,.78,10121284,{y:.03});const n=new Gt(1);for(let r=0;r<15;r+=1)n.ball(.14,r%4?16747550:16753972,{x:-.4+r%5*.2,y:.5+r%3*.05,z:-.22+Math.floor(r/5)*.22},9);for(let r=0;r<4;r+=1)n.ball(.14,16747550,{x:-.25+r*.17,y:.7,z:r%2?.08:-.08},9);const i=new wn;return i.add(e.mesh(t.wood),n.mesh(t.cloth)),i}function ou(t,e,n,i,r,s){const o=[],a=[],l=[],u=[],f=new Le(5986890),h=new Le(13217406),c=new Le(7309893),g=new Le(4153146),x=new Le(8223348),w=new Le;for(let d=0;d<=r;d+=1){const p=d/r,v=n+(i-n)*(p*p*.75+p*.25);for(let M=0;M<=s;M+=1){const E=M/s*Math.PI*2,S=t+Math.cos(E)*v,m=e+Math.sin(E)*v,y=Ct(S,m);o.push(S,y,m),a.push(S*.14,m*.14);const R=Math.hypot(Ct(S+1,m)-y,Ct(S,m+1)-y),T=ro(S*.07,m*.07);w.copy(f).lerp(h,Tt(-.4,.5,y)),w.lerp(c,Tt(1.2,1.9,y+(T-.5)*.8)),w.lerp(g,Tt(6,20,y+T*6)),w.lerp(x,Tt(.55,1.05,R)),l.push(w.r,w.g,w.b)}}for(let d=0;d<r;d+=1)for(let p=0;p<s;p+=1){const v=d*(s+1)+p;u.push(v,v+1,v+s+1,v+1,v+s+2,v+s+1)}const _=new Lt;return _.setAttribute("position",new Ve(o,3)),_.setAttribute("uv",new Ve(a,2)),_.setAttribute("color",new Ve(l,3)),_.setIndex(u),_.computeVertexNormals(),_}function pm(t,e,n=2){const i=new om(t,n),r=i.getAttribute("position"),s=new Float32Array(r.count*3);for(let o=0;o<r.count;o+=1){const a=r.getX(o),l=r.getY(o),u=r.getZ(o),f=.78+.5*ro(a*1.9/t+e,l*1.9/t+u*1.3/t+e*3);r.setXYZ(o,a*f,l*f*.86,u*f);const h=.6+.4*Tt(-.7,.8,l/t)+(f-1)*.5;s[o*3]=h,s[o*3+1]=h,s[o*3+2]=h}return i.setAttribute("color",new hn(s,3)),i.computeVertexNormals(),i}function f3(){const t=new Gt(.5);return t.post(.1,.24,3.2,5915184,{y:1.6},6),[[1.7,2.1,.3,.1],[1.35,3.05,-.4,.3],[1.05,3.9,.25,-.3],[.65,4.6,0,0]].forEach(([n,i,r,s],o)=>{t.add(pm(n,3+o*5,1),3760191,{x:r,y:i,z:s,sy:.5,ry:o})}),t.geometry()}function h3(){const t=new Gt(.5);t.post(.12,.2,1.4,6966324,{y:.7},6),t.add(pm(1.45,8),5012020,{y:2.2});const e=Rs(5);for(let n=0;n<15;n+=1){const i=e()*Math.PI*2,r=e()*1.5-.6;t.ball(.16,16747036,{x:Math.cos(i)*Math.cos(r)*1.42,y:2.2+Math.sin(r)*1.2,z:Math.sin(i)*Math.cos(r)*1.42},6)}return t.geometry()}const Yg=[15326404,14469544,13226696,14862e3,14210764],$g=[4872814,5920096,4150624,6966344];function mm(t,e,n,i,r,s,o,a){const l=Ct(e,n)-.15;for(const c of[t.wood,t.plaster,t.roof,t.stone,t.cloth,t.pane])c.at(e,l,n,i);const u=Yg[Math.floor(a()*Yg.length)],f=$g[Math.floor(a()*$g.length)],h=6045996;t.stone.box(r+.4,1.3,s+.4,10130570,{y:-.2});for(let c=0;c<o;c+=1){const g=r-c*.9,x=s-c*.9,w=.45+c*2.75;t.plaster.box(g,2.4,x,u,{y:w+1.2});for(const v of[-1,1])for(const M of[-1,1])t.wood.box(.2,2.4,.2,h,{x:v*g/2,y:w+1.2,z:M*x/2});t.wood.box(g+.16,.16,x+.16,h,{y:w+.08}).box(g+.16,.18,x+.16,h,{y:w+2.36});const _=Math.max(2,Math.round(g/1.7)),d=c===0?Math.floor(a()*_):-1;for(let v=0;v<_;v+=1){const M=((v+.5)/_-.5)*g*.94;v===d?(t.pane.box(1,1.8,.06,16777215,{x:M,y:w+.98,z:x/2+.03}),t.cloth.box(1.15,.62,.05,a()>.5?3100538:11025458,{x:M,y:w+1.72,z:x/2+.12})):t.pane.box(1,1.05,.06,16777215,{x:M,y:w+1.3,z:x/2+.03})}for(const v of[-1,1])t.pane.box(.06,.95,1,16777215,{x:v*(g/2+.03),y:w+1.35,z:0});const p=c===o-1;t.roof.add(Bd(g+1.7,x+1.7,p?1.7:.55,p?g*.55:g*.9),f,{y:w+2.4}),p&&t.wood.box(g*.58,.2,.26,3747882,{y:w+4.12})}}const Ci=(t,e,n)=>[t.shoreX+t.outX*n-t.outZ*e,t.shoreZ+t.outZ*n+t.outX*e],mo=(t,e)=>Math.atan2(-t,-e),d3=(t,e,n)=>{const i=Math.hypot(t,e);let r=80;for(;r<170&&Ct(t/i*r,e/i*r)<n;)r+=.5;return[t/i*r,e/i*r]};function p3(t){const e=Rs(77);for(const n of Rn){const i=Math.atan2(n.outX,n.outZ);t.wood.at(n.endX,0,n.endZ,i);for(let r=0;r<Hi/.5+3;r+=1){const s=new Le(10517072).multiplyScalar(.82+e()*.3);t.wood.box(2.5+(e()-.5)*.12,.12,.45,s,{y:Un-.06,z:.2+r*.5,ry:(e()-.5)*.02})}for(const r of[-1,1]){t.wood.box(.16,.2,Hi+1.4,7229750,{x:r*1.05,y:Un-.22,z:Hi/2+.6});for(let s=0;s<5;s+=1)t.wood.post(.13,.16,5,6244145,{x:r*1.2,y:Un-2.35,z:.3+s*3.4},8)}t.stone.at(n.shoreX,0,n.shoreZ,i).box(4.6,2,2.6,10262156,{y:.02,z:1.4}).box(3.4,.4,1.2,11051672,{y:1.05,z:2.9})}}function m3(t,e,n){for(let i=0;i<2;i+=1)for(let r=-4;r<=4;r+=1){const[s,o]=Ci(Bt,r*10.5+(i?5:0),0),[a,l]=d3(s,o,1.4),u=Math.hypot(a,l),f=6.5+i*10+e()*1.5,h=a+a/u*f,c=l+l/u*f;i===0&&r===0||(mm(t,h,c,mo(h,c)+(e()-.5)*.12,5.6+e()*2.4,4.6+e(),e()>.45?2:1,e),n(h,c,5.5))}for(const i of[-1,1])for(let r=0;r<2;r+=1){const[s,o]=Ci(Bt,i*(5.2+r*4),4.6+r*.4),a=Ct(s,o),l=mo(s,o);t.wood.at(s,a,o,l).box(2.6,.9,1,9070148,{y:.45});for(const u of[-1,1])for(const f of[-1,1])t.wood.box(.1,2.3,.1,6966322,{x:u*1.25,y:1.15,z:f*.7});t.cloth.at(s,a,o,l);for(let u=0;u<6;u+=1)t.cloth.box(.48,.05,1.9,u%2?15918800:i>0?12076090:3828346,{x:-1.2+u*.48,y:2.3,z:.1,rx:.22});for(let u=0;u<12;u+=1)t.cloth.ball(.13,u%3?r?14711338:11057226:13124922,{x:-1.05+u%6*.42,y:1,z:-.2+Math.floor(u/6)*.4},7);n(s,o,2.4)}}function g3(t,e,n){const[i,r]=Ci(ln,9,7);mm(t,i,r,mo(i,r),6.4,4.8,1,e),n(i,r,5.5);const[s,o]=Ci(ln,-3.6,3.4);t.wood.at(s,Ct(s,o),o,.4);for(let a=0;a<4;a+=1)t.wood.box(1,.6,.8,12159573,{x:a%2*1.15,y:.3+Math.floor(a/2)*.62,z:Math.floor(a/2)*.1});n(s,o,2)}function v3(t,e){const[n,i]=Ci(ki,17,-16),r=mo(n,i),s=12729642,o=2894378;t.wood.at(n,0,i,r);for(const h of[-1,1])t.wood.post(.34,.42,9.6,s,{x:h*2.7,y:1.6,rz:h*.035},12).post(.5,.56,1.4,o,{x:h*2.78,y:-.2},12),dm.push({x:n+Math.cos(r)*h*2.75,z:i-Math.sin(r)*h*2.75,r:.6});t.wood.box(7.4,.42,.5,s,{y:4.7}).box(8.8,.5,.72,s,{y:6.25}).box(9.4,.26,.92,o,{y:6.62}).box(.5,1.2,.3,o,{y:5.45});for(let h=0;h<9;h+=1){const[c,g]=Ci(ki,0,5+h*1.1);t.stone.at(c,Math.max(Ct(c,g),1.3+h*.26),g,mo(c,g)).box(3.6,.5,1.2,10722706)}const[a,l]=Ci(ki,0,18.5),u=Math.max(Ct(a,l),3.6),f=mo(a,l);t.stone.at(a,u,l,f).box(9.4,2.4,8,9998986,{y:-.9}),t.wood.at(a,u,l,f);for(const h of[-1,-.33,.33,1])for(const c of[-1,1])t.wood.post(.18,.2,2.8,s,{x:h*3.3,y:1.7,z:c*2.6},10);t.plaster.at(a,u,l,f).box(5.4,2.6,4,15260870,{y:1.6}),t.pane.at(a,u,l,f);for(const h of[-1.5,0,1.5])t.pane.box(1.3,1.7,.08,16777215,{x:h,y:1.5,z:2.04});t.roof.at(a,u,l,f).add(Bd(10,8.6,1.1,6),4020824,{y:3.05}).add(Bd(6.4,4.4,2,4.4),4020824,{y:3.7}),e(a,l,7),e(a-ki.outX*8,l-ki.outZ*8,5);for(const h of[-1,1]){const[c,g]=Ci(ki,h*3,5.5),x=Ct(c,g);t.stone.at(c,x,g).post(.2,.34,1.2,10130828,{y:.6},8).box(.7,.5,.7,11183258,{y:1.45}).post(.05,.62,.4,9407106,{y:1.9},6),t.pane.at(c,x,g).box(.42,.34,.74,16777215,{y:1.45}).box(.74,.34,.42,16777215,{y:1.45})}}function _3(t,e){const n=fi.x+Sn.outX*2,i=fi.z+Sn.outZ*2,r=Ct(n,i),s=3817286,o=22;t.stone.at(n,r,i).post(2.6,3,1.6,9275519,{},o),t.plaster.at(n,r,i).post(1.9,2.25,4.4,15986402,{y:2.9},o).post(1.62,1.9,3.6,12667448,{y:6.9},o).post(1.36,1.62,3.6,15986402,{y:10.5},o),t.wood.at(n,r,i).post(2.1,1.7,.34,s,{y:12.4},o).post(1.35,1.35,.2,s,{y:15.35},o).post(.12,1.5,1.1,11025458,{y:15.95},o).ball(.2,s,{y:16.6},8);for(let l=0;l<12;l+=1){const u=l/12*Math.PI*2;t.wood.box(.06,.9,.06,s,{x:Math.cos(u)*1.98,y:13,z:Math.sin(u)*1.98}),l%2===0&&t.wood.box(.09,2.7,.09,s,{x:Math.cos(u)*1.2,y:14,z:Math.sin(u)*1.2})}t.wood.add(new ul(1.98,.045,6,36),s,{y:13.45,rx:Math.PI/2});const a=Math.atan2(-Sn.outX,-Sn.outZ);return t.pane.at(n,r,i,a).box(.7,1,.1,16777215,{y:5.2,z:1.98}).box(.6,.9,.1,16777215,{y:9.6,z:1.62}),t.wood.at(n,r,i,a).box(1.2,2,.2,4863268,{y:1.8,z:2.32}),mm(t,fi.x+Sn.outZ*7,fi.z-Sn.outX*7,a-.4,4.4,3.6,1,e),new O(n,r+14.1,i)}function Zg(t,e,n,i,r){for(const s of[!0,!1]){const o=i.filter(c=>Math.hypot(c.x,c.z)<145===s);if(o.length===0)continue;const a=new tm(e,n,o.length),l=new ut,u=new $i,f=new ii,h=new Le;o.forEach((c,g)=>{f.set((r()-.5)*.14,r()*Math.PI*2,(r()-.5)*.14),l.compose(new O(c.x,Ct(c.x,c.z)-.15,c.z),u.setFromEuler(f),new O(c.s,c.s*(.9+r()*.25),c.s)),a.setMatrixAt(g,l);const x=.82+r()*.36;a.setColorAt(g,h.setRGB(x*(.95+r()*.2),x,x*.92))}),a.castShadow=s,a.receiveShadow=s,t.add(a)}}function x3(t,e,n){return[[Bt,-15,-8,4157304],[Bt,14,-7,11033148],[Bt,21,-9,14206874],[ln,13,-8,5929546],[ln,-14,-8,8014426]].map(([r,s,o,a])=>{const[l,u]=Ci(r,s,o),f=new Gt(.5);f.add(new Yi(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),a,{y:.55,sx:.85,sy:.8,sz:2.4}),f.add(new Uc(1,20),10122832,{y:.4,rx:-Math.PI/2,sx:.8,sy:2.3}),f.add(new ul(1,.06,6,28),15260864,{y:.56,rx:Math.PI/2,sx:.85,sy:2.4}),f.box(1.4,.1,.4,8018492,{y:.6,z:-.6}).box(1.3,.1,.4,8018492,{y:.6,z:.8});const h=f.mesh(e.wood);return h.rotation.y=n()*Math.PI,t.add(h),dm.push({x:l,z:u,r:1.6}),{mesh:h,x:l,z:u}})}function y3(t,e,n){const i=Rs(2024),r=[ou(0,0,84,420,46,220),ou(fi.x,fi.z,0,20,16,44),ou(Rr.x,Rr.z,0,12,12,32),...i3.map(y=>ou(y.x,y.z,0,y.r,14,36))];for(const y of r){const R=new vt(y,n.ground);R.receiveShadow=!0,e.add(R)}const s=Rn.map(y=>[y.shoreX+y.outX*3,y.shoreZ+y.outZ*3,4]),o=(y,R,T)=>{s.push([y,R,T])},a=(y,R,T)=>s.every(([b,P,U])=>Math.hypot(y-b,R-P)>T+U),l={wood:new Gt(.5),plaster:new Gt(.4),roof:new Gt(.6),stone:new Gt(.35),cloth:new Gt(1),pane:new Gt(0)};p3(l),m3(l,i,o),g3(l,i,o),v3(l,o);const u=_3(l,i);l.wood.at(Vi.x,0,Vi.z,.3).box(6,.5,4.4,8018492,{y:.25});for(let y=0;y<8;y+=1)l.wood.post(.2,.2,1.2,3947072,{x:-2.2+y%4*1.45,y:1,z:y<4?-.8:.9},8);l.stone.at(0,0,0);const f=[[fi.x,fi.z,1,28],[Rr.x,Rr.z,1,14],[0,0,84,90]];for(const[y,R,T,b]of f)for(let P=0;P<b;P+=1){const U=i()*Math.PI*2,I=Math.cos(U),V=Math.sin(U),X=T>1;let W=T;for(;W<140&&Ct(y+I*W,R+V*W)>-.1!==X;)W+=.5;const F=y+I*W,N=R+V*W;W>=140||X&&yy(F,N)>.4||!a(F,N,2)||l.stone.at(F,Ct(F,N),N,i()*6).add(pm(.5+i()*1.3,P,1),9143933,{sy:.8})}e.add(l.wood.mesh(n.wood),l.plaster.mesh(n.plaster),l.roof.mesh(n.roof),l.stone.mesh(n.stone),l.cloth.mesh(n.cloth),l.pane.mesh(n.pane,!1));const h=[],c=[];for(let y=0;y<5;y+=1)for(let R=-5;R<=5;R+=1){const[T,b]=Ci(ln,R*5.4+y%2*2.6,11+y*6);a(T,b,1.5)&&Ct(T,b)>1.3&&(h.push({x:T,z:b,s:.9+i()*.35}),o(T,b,2))}const g=(y,R,T)=>{const b=Ct(y,R);b<1.35||b>40||!a(y,R,1.2)||(c.push({x:y,z:R,s:T}),o(y,R,1))};for(let y=0;y<70;y+=1){const[R,T]=Ci(ki,(i()-.5)*66,6+i()*44);g(R,T,.9+i()*.8)}for(let y=0;y<9;y+=1)g(Rr.x+(i()-.5)*7,Rr.z+(i()-.5)*7,.8+i()*.7);const x=t.quality==="low"?320:640;for(let y=0;y<x;y+=1){const R=i()*Math.PI*2,T=112+Math.pow(i(),.8)*125;zu(Math.cos(R)*T*.03,Math.sin(R)*T*.03)>.42&&g(Math.cos(R)*T,Math.sin(R)*T,1+i()*1.1)}Zg(e,f3(),n.leaf,c,i),Zg(e,h3(),n.leaf,h,i);const w=x3(e,n,i),_=new cs({color:16773324,map:n.paper.map,emissive:16768922,emissiveIntensity:0,roughness:.2}),d=new vt(new Yi(.72,18,12),_);d.position.copy(u);const p=new al(.5,8,90,20,1,!0),v=p.getAttribute("position"),M=new Float32Array(v.count*3);for(let y=0;y<v.count;y+=1){const R=v.getY(y)>0?1:0;M[y*3]=R,M[y*3+1]=R*.86,M[y*3+2]=R*.6}p.setAttribute("color",new hn(M,3)),p.translate(0,-45,0),p.rotateX(-Math.PI/2+.04);const E=new ol({vertexColors:!0,transparent:!0,opacity:0,blending:wo,depthWrite:!1,side:Qn,fog:!1}),S=new wn;for(const y of[0,Math.PI]){const R=new vt(p,E);R.rotation.y=y,S.add(R)}return S.position.copy(u),e.add(d,S),{keeper:new O(Sn.shoreX+Sn.outX*1.6+Sn.outZ*1.7,1.02,Sn.shoreZ+Sn.outZ*1.6-Sn.outX*1.7),update(y,R,T,b){n.pane.emissiveIntensity=yt(.05,1.45,Tt(0,.5,T)),_.emissiveIntensity=b*3.4,E.opacity=b*.11*_t(T*1.4,0,1),S.visible=b>.01,S.rotation.y+=y*.32;for(const P of w)P.mesh.position.set(P.x,Ti(P.x,P.z,R)-.12,P.z),P.mesh.rotation.z=Math.sin(R*.9+P.x)*.05}}}const Kg=[16756832,16747082,16763e3,16739922,16754794];function M3(t,e,n){const i=Rs(9),r=[],s=new Fc([[.13,-.42],[.27,-.34],[.38,-.16],[.41,0],[.38,.16],[.27,.34],[.13,.42]].map(([S,m])=>new Se(S,m)),18),o=new bs(.74,.86,.74),a=new Gt(1),l=new Gt(.5),u=(S,m,y,R,T,b)=>{const P=S==="last"?16760944:Kg[Math.floor(i()*Kg.length)],U=e.paper.clone();U.color.setHex(P).lerp(new Le(16777215),.35),U.emissive.setHex(P).lerp(new Le(16742944),.35);const I=new vt(S==="float"?o:s,U);I.scale.setScalar(b),I.castShadow=!0,I.position.set(y,R,T),t.add(I),S!=="float"&&(a.at(y,R,T).post(.15*b,.15*b,.08*b,2759700,{y:.44*b}).post(.15*b,.15*b,.08*b,2759700,{y:-.44*b}),a.post(.012,.03*b,.3*b,11549228,{y:-.62*b},6)),r.push({l:{kind:S,jetty:m,x:y,y:R,z:T,lit:!1},mesh:I,look:U,glow:0,delay:0,phase:i()*9,dir:i()*6})};for(const S of Rn){const m=Math.atan2(S.outX,S.outZ),y=Un+3.1;l.at(S.endX,0,S.endZ,m);const R=[.9,7.6,14.3];for(const b of R)l.post(.06,.09,4.4,6244145,{x:1.42,y:Un+1,z:b},8).box(.5,.06,.06,6244145,{x:1.22,y:y+.06,z:b});const T=b=>{const U=b<R[1]?(b-R[0])/(R[1]-R[0]):(b-R[1])/(R[2]-R[1]);return y-.75*4*U*(1-U)};for(let b=0;b<28;b+=1){const P=R[0]+b/28*(R[2]-R[0]),U=R[0]+(b+1)/28*(R[2]-R[0]),I=T(U)-T(P);l.box(.025,.025,Math.hypot(U-P,I)+.02,2760728,{x:1.05,y:(T(P)+T(U))/2,z:(P+U)/2,rx:-Math.atan2(I,U-P)})}for(const b of[2.6,5.2,9,11,13])u("string",S,S.endX+S.outX*b+S.outZ*1.05,T(b)-.52,S.endZ+S.outZ*b-S.outX*1.05,.86)}for(const S of s3)u("float",null,S.x,.8,S.z,1);{const S=Bt,m=-1.42;l.at(S.endX,0,S.endZ,Math.atan2(S.outX,S.outZ)),l.post(.09,.13,6.4,4994340,{x:m,y:Un+1.9,z:.7},10).box(.12,.12,1.9,4994340,{x:m,y:Un+4.9,z:-.1}).box(.09,.09,1.1,4994340,{x:m,y:Un+4.5,z:.3,rx:-.8});const y=-.85;u("last",S,S.endX+S.outX*y+S.outZ*m,Un+3.85,S.endZ+S.outZ*y-S.outX*m,1.7)}t.add(l.mesh(e.wood),a.mesh(e.wood));const f=new Gt(.8).box(1.3,.14,1.3,9070148,{y:-.52}).box(.86,.07,.86,4994340,{y:-.42}).box(.86,.07,.86,4994340,{y:.44});for(const S of[-1,1])for(const m of[-1,1])f.box(.07,.9,.07,4994340,{x:S*.39,z:m*.39});const h=r.filter(S=>S.l.kind==="float"),c=new tm(f.geometry(),e.wood,h.length);c.castShadow=!0,c.frustumCulled=!1,t.add(c);const g=Rn.map(S=>{const m=new um(16752720,0,34,1.5);return m.position.set(S.endX+S.outX*6+S.outZ*.4,Un+2.7,S.endZ+S.outZ*6-S.outX*.4),t.add(m),{p:m,j:S}}),x=new Le(16754768).multiplyScalar(2.4),w=new ut,_=new $i,d=new ii,p=new O(1,1,1),v=new O,M=r[r.length-1],E=r.map(S=>S.l);return{all:E,last:M.l,total:r.length,get lit(){return r.reduce((S,m)=>S+(m.l.lit?1:0),0)},within(S,m,y){let R=null,T=y;for(const b of r){if(b.l.lit||b.l.kind!=="float")continue;const P=Math.hypot(b.l.x-S,b.l.z-m);P<T&&(T=P,R=b.l)}return R},light(S,m){const y=r.find(T=>T.l===S);if(!y||S.lit||(S.lit=!0,!m))return;const R=.55;y.delay=R;for(let T=0;T<16;T+=1){const b=R+T*.012,P=.35*(T/16);n.add(m.x,m.y,m.z,(S.x-m.x)/R+(Math.random()-.5)*P*3,(S.y-m.y)/R+5*R+(Math.random()-.5)*P*3,(S.z-m.z)/R+(Math.random()-.5)*P*3,x,b,.5-T*.02,10,0)}},nextOn:S=>E.find(m=>m.kind==="string"&&m.jetty===S&&!m.lit)??null,setAll(S){for(const m of r)m.l.lit=S,m.glow=S?1:0,m.delay=0},update(S,m,y){r.forEach(R=>{R.delay>0?R.delay-=S:R.glow+=((R.l.lit?1:0)-R.glow)*Zt(1.7,S);const T=1+Math.sin(m*5.1+R.phase*3)*.05+Math.sin(m*11.7+R.phase)*.03;R.look.emissiveIntensity=R.glow*T*(.95+y*(R.l.kind==="last"?1.5:1)),R.l.kind!=="float"&&(R.mesh.rotation.z=Math.sin(m*.9+R.phase)*.04)}),h.forEach((R,T)=>{const b=R.l.x+Math.sin(m*.13+R.dir)*.9,P=R.l.z+Math.cos(m*.11+R.dir)*.9,U=Ti(b,P,m);R.l.y=U+.72,d.set((Ti(b,P+1,m)-U)*-.9,R.dir+Math.sin(m*.1+R.dir)*.5,(Ti(b+1,P,m)-U)*.9),w.compose(v.set(b,R.l.y,P),_.setFromEuler(d),p),c.setMatrixAt(T,w),R.mesh.position.copy(v),R.mesh.quaternion.copy(_)}),c.instanceMatrix.needsUpdate=!0;for(const{p:R,j:T}of g){let b=0;for(const P of r)P.l.jetty===T&&(b+=P.glow*(P.l.kind==="last"?3:1));R.intensity=b*7*(.35+y*.65)}}}}function S3(t,e){const n=Rs(404),i=new Gt(1);i.ball(.16,16184558,{sz:2.4},10).ball(.11,16184558,{y:.05,z:.38},8).post(0,.04,.16,15245360,{y:.03,z:.55,rx:Math.PI/2},6).box(.18,.02,.24,14210768,{z:-.44});const r=new Gt(1);r.box(.62,.025,.26,15000800,{x:.38}).box(.5,.02,.17,9409948,{x:.9,z:-.05,ry:.22});const s=i.geometry(),o=r.geometry(),a=Array.from({length:7},(m,y)=>{const R=new wn,T=[new wn,new wn];return R.add(new vt(s,e.cloth)),T.forEach((b,P)=>{b.add(new vt(o,e.cloth));const U=new wn;U.rotation.y=P?Math.PI:0,U.add(b),R.add(U)}),t.add(R),{g:R,wings:T,r:24+n()*46,h:9+n()*13,speed:(.1+n()*.07)*(y%2?1:-1),phase:n()*7,cx:(n()-.5)*60,cz:(n()-.5)*60}});let l=0;const u=new Oc(.93,1,56);u.rotateX(-Math.PI/2);const f=Array.from({length:14},()=>{const m=new ol({color:16777215,transparent:!0,opacity:0,depthWrite:!1}),y=new vt(u,m);return y.visible=!1,y.renderOrder=2,t.add(y),{mesh:y,look:m,age:9,size:1,bright:1}});let h=0,c=3;const g=46,x=e.paper.clone();x.color.set(16765088),x.emissive.set(16747056),x.emissiveIntensity=2;const w=new tm(new al(.42,.3,.95,12),x,g);w.frustumCulled=!1,w.visible=!1,t.add(w);const _=Array.from({length:g},(m,y)=>{const R=Rn[y%4];return{x:R.endX+R.outX*4+(n()-.5)*34,z:R.endZ+R.outZ*4+(n()-.5)*34,wait:n()*5,rise:1.7+n()*1.5,sway:n()*6}});let d=-1;const p=new ut,v=new $i,M=new O,E=new O,S={ripple(m,y,R,T){const b=f[h];h=(h+1)%f.length,b.mesh.position.set(m,0,y),b.age=0,b.size=R,b.bright=T,b.mesh.visible=!0},startle(){l=1},release(){d<0&&(d=0)},reset(){d=-1,w.visible=!1,l=0},update(m,y,R){l=Math.max(0,l-m*.3);const T=Tt(.25,.75,R);for(const b of a){if(b.g.visible=T<1,!b.g.visible)continue;b.phase+=m*b.speed*(1+l);const P=b.cx+Math.cos(b.phase)*b.r,U=b.cz+Math.sin(b.phase)*b.r;b.g.position.set(P+T*90,b.h+Math.sin(y*.4+b.phase*3)*1.6+l*3+T*26,U+T*70),b.g.rotation.set(0,Math.atan2(-Math.sin(b.phase)*Math.sign(b.speed),Math.cos(b.phase)*Math.sign(b.speed)),0),b.g.rotateZ(Math.sign(b.speed)*-.28);const I=_t(Math.sin(y*.5+b.h)*2,0,1),V=Math.sin(y*9+b.h)*.5*Math.max(I,l)+.12;b.wings[0].rotation.z=V,b.wings[1].rotation.z=V}if(c-=m,c<=0){c=1.6+n()*3;const b=n()*Math.PI*2,P=12+n()*62;S.ripple(Math.cos(b)*P,Math.sin(b)*P,2.6,.35)}for(const b of f){if(!b.mesh.visible)continue;b.age+=m;const P=b.age/(1.2+b.size*.09);if(P>=1){b.mesh.visible=!1;continue}const U=b.size*(1-(1-P)**2)+.2;b.mesh.scale.set(U,1,U),b.mesh.position.y=Ti(b.mesh.position.x,b.mesh.position.z,y)+.16,b.look.opacity=(1-P)**1.5*b.bright*(1-R*.45)}d>=0&&(d+=m,w.visible=!0,_.forEach((b,P)=>{const U=Math.max(0,d-b.wait);E.set(b.x+Math.sin(U*.3+b.sway)*2+U*.35,U<=0?-20:2.4+U*b.rise,b.z-U*.5+Math.cos(U*.24+b.sway)*2),p.compose(E,v.identity(),M.setScalar(_t(U*.8,.01,1.15))),w.setMatrixAt(P,p)}),w.instanceMatrix.needsUpdate=!0)}};return S}const fs=t=>t.getContext("2d");function so(t,e){const n=new fw(t);return n.wrapS=Ms,n.wrapT=Ms,e&&(n.colorSpace=Jn),n.anisotropy=8,n}function ns(t,e,n){const i=t.canvas2d(e,e),r=t.canvas2d(e,e),s=fs(i),o=fs(r),a=s.createImageData(e,e),l=o.createImageData(e,e),u={shade:1,height:.5,warm:0};for(let f=0;f<e;f+=1)for(let h=0;h<e;h+=1){const c=f*e+h;u.shade=1,u.height=.5,u.warm=0,n(h/e,f/e,c,u),a.data[c*4]=_t(u.shade+u.warm,0,1)*255,a.data[c*4+1]=_t(u.shade,0,1)*255,a.data[c*4+2]=_t(u.shade-u.warm,0,1)*255,a.data[c*4+3]=255;const g=_t(u.height,0,1)*255;l.data[c*4]=g,l.data[c*4+1]=g,l.data[c*4+2]=g,l.data[c*4+3]=255}return s.putImageData(a,0,0),o.putImageData(l,0,0),{map:so(i,!0),bump:so(r,!1)}}function w3(t){const n=ta(256,3,48,3,11),i=ta(256,4,4,5,12),r=ta(256,32,32,3,13),s=Rs(14),o=Array.from({length:8},()=>.8+s()*.2),a=ns(t,256,(F,N,D,k)=>{const Q=Math.floor(N*8),fe=N*8-Q,q=Math.min(fe,1-fe)<.045,oe=Math.abs((F+Q*.37)%1-.5)<.006;k.shade=o[Q]*(.72+n[D]*.42)*(q||oe?.45:1),k.height=q||oe?0:.6+n[D]*.4,k.warm=.025}),l=ns(t,256,(F,N,D,k)=>{k.shade=.8+i[D]*.24+(r[D]-.5)*.12,k.height=i[D]*.5+r[D]*.5}),u=ns(t,256,(F,N,D,k)=>{const Q=N*8,fe=Q-Math.floor(Q),q=Math.abs((F*8+Math.floor(Q)%2*.5)%1-.5)*2,oe=Math.sqrt(Math.max(0,1-q*q));k.shade=.5+oe*.32+i[D]*.2-(fe>.88?.3:0),k.height=oe*.6+(1-fe)*.4}),f=ns(t,256,(F,N,D,k)=>{const Q=Math.floor(N*5),fe=N*5-Q,q=(F*4+Q%2*.5)%1,ce=Math.min(fe,1-fe,Math.min(q,1-q)*1.2)<.05+r[D]*.04;k.shade=(.66+i[D]*.4+(r[D]-.5)*.24)*(ce?.55:1),k.height=ce?.1:.55+i[D]*.45}),h=ns(t,256,(F,N,D,k)=>{const Q=_t((r[D]-.3)*2.2,0,1);k.shade=.5+Q*.5,k.height=Q,k.warm=(i[D]-.5)*.12}),c=ns(t,256,(F,N,D,k)=>{const Q=Math.sin(F*Math.PI*64)*Math.sin(N*Math.PI*64);k.shade=.88+Q*.07+(i[D]-.5)*.14,k.height=.5+Q*.4}),g=ns(t,256,(F,N,D,k)=>{k.shade=.62+i[D]*.3+(r[D]-.5)*.45,k.height=i[D]*.4+r[D]*.6,k.warm=(i[D]-.5)*.08}),x=(F,N,D,k=0)=>new cs({map:F.map,bumpMap:F.bump,bumpScale:D,roughness:N,metalness:k,vertexColors:!0}),w=t.canvas2d(64,64),_=fs(w);_.fillStyle="#ffd89a",_.fillRect(0,0,64,64);const d=_.createLinearGradient(0,0,0,64);d.addColorStop(0,"rgba(120, 60, 20, 0)"),d.addColorStop(1,"rgba(120, 60, 20, 0.5)"),_.fillStyle=d,_.fillRect(0,0,64,64),_.fillStyle="#1a0f08";for(let F=0;F<=3;F+=1)_.fillRect(F*20.6,0,3,64),_.fillRect(0,F*20.6,64,3);const p=so(w,!0),v=t.canvas2d(128,128),M=fs(v),E=M.createLinearGradient(0,0,0,128);E.addColorStop(0,"#a89884"),E.addColorStop(.45,"#ffffff"),E.addColorStop(.62,"#ffffff"),E.addColorStop(1,"#b8a68e"),M.fillStyle=E,M.fillRect(0,0,128,128);for(let F=0;F<12;F+=1)M.fillStyle="rgba(90, 50, 24, 0.42)",M.fillRect(0,F*10.7+2,128,1.6);const S=so(v,!0),m=t.canvas2d(64,64),y=fs(m),R=y.createRadialGradient(32,32,0,32,32,32);R.addColorStop(0,"rgba(255, 255, 255, 1)"),R.addColorStop(.25,"rgba(255, 255, 255, 0.65)"),R.addColorStop(1,"rgba(255, 255, 255, 0)"),y.fillStyle=R,y.fillRect(0,0,64,64);const T=t.canvas2d(256,256),b=fs(T),P=b.createImageData(256,256),U=ta(256,14,14,3,21);for(let F=0;F<256*256;F+=1){const N=Math.abs(F%256/256-.5)*2,D=_t((U[F]-.42+N*.16)*4.5,0,1)*(1-N**6);P.data[F*4]=255,P.data[F*4+1]=255,P.data[F*4+2]=255,P.data[F*4+3]=D*255}b.putImageData(P,0,0);const I=ta(256,6,6,4,31),V=new Uint8Array(256*256*4);for(let F=0;F<256;F+=1)for(let N=0;N<256;N+=1){const D=F*256+N,k=I[F*256+(N+1)%256]-I[F*256+(N+256-1)%256],Q=I[(F+1)%256*256+N]-I[(F+256-1)%256*256+N];V[D*4]=_t(.5+k*6,0,1)*255,V[D*4+1]=_t(.5+Q*6,0,1)*255,V[D*4+2]=I[D]*255,V[D*4+3]=255}const X=new Dc(V,256,256);X.wrapS=Ms,X.wrapT=Ms,X.magFilter=cn,X.minFilter=ur,X.generateMipmaps=!0,X.anisotropy=8,X.needsUpdate=!0;const W=x(g,.96,.14);return{wood:x(a,.72,.022),plaster:x(l,.9,.02),roof:x(u,.55,.07),stone:x(f,.88,.05),leaf:x(h,.85,.09),cloth:x(c,.92,.005),ground:W,brass:new cs({color:14263361,map:l.map,bumpMap:l.bump,bumpScale:.004,metalness:.95,roughness:.26}),pane:new cs({color:9075302,map:p,bumpMap:p,bumpScale:.02,emissive:16753994,emissiveMap:p,emissiveIntensity:0,roughness:.4}),paper:new cs({map:S,bumpMap:S,bumpScale:.02,emissiveMap:S,emissiveIntensity:0,roughness:.8}),spot:so(m,!0),foam:so(T,!0),ripples:X}}const na='ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',qf="#fff3dc",Jg="rgba(20, 18, 30, 0.82)",au="#ffb45c",Yf=(t,e)=>t.l<e.r&&e.l<t.r&&t.t<e.b&&e.t<t.b;function E3(t){const e=t.hud.canvas,n=fs(e),i=new O,r=new Map;let s=0,o="";const a=(l,u)=>{n.beginPath(),n.roundRect(l.l,l.t,l.r-l.l,l.b-l.t,Math.min(14,(l.b-l.t)/2)),n.fillStyle=Jg,n.fill(),u&&(n.strokeStyle=au,n.lineWidth=1.5,n.stroke())};return{clear(){n.clearRect(0,0,e.width,e.height),r.clear(),s=0},draw(l,u,f,h,c){const g=t.hud.layout(),x=g.shape!=="wide",w=x?10:18,_={l:g.free.left+w,t:g.free.top+w,r:g.free.right-w,b:g.free.bottom-w};if(n.clearRect(0,0,e.width,e.height),_.r-_.l<90||_.b-_.t<40)return;n.textBaseline="middle",n.textAlign="center";const d=x?14:15,p=[];if(h&&(o=h),s+=((h?1:0)-s)*Math.min(1,l*9),s>.03){const M=c==="keyboard"?"E":c==="gamepad"?"X":"";n.font=`600 ${d}px ${na}`;const E=M?30:0,S=Math.min(_.r-_.l,n.measureText(o).width+28+E),m=(_.l+_.r)/2,y={l:m-S/2,r:m+S/2,t:_.b-36,b:_.b};n.globalAlpha=s,a(y,!0),M&&(n.beginPath(),n.roundRect(y.l+9,y.t+7,22,22,6),n.fillStyle=au,n.fill(),n.fillStyle="#1c1420",n.fillText(M,y.l+20,y.t+18.5)),n.fillStyle=qf,n.fillText(o,y.l+E+(S-E)/2,y.t+18.5,S-E-16),h&&p.push(y)}const v=[...f].sort((M,E)=>Number(E.now)-Number(M.now)||u.position.distanceToSquared(i.set(M.x,M.y,M.z))-u.position.distanceToSquared(i.set(E.x,E.y,E.z)));for(const M of v){i.set(M.x,M.y,M.z).project(u);const E=i.z>1;let S=(i.x*.5+.5)*g.width,m=(.5-i.y*.5)*g.height;const y=!E&&S>_.l+20&&S<_.r-20&&m>_.t-40&&m<_.b;let R=M.now?1:.92;!y&&!M.now&&(R=0);const T=r.get(M.id)??0,b=T+(R-T)*Math.min(1,l*6);if(r.set(M.id,b),b<.04)continue;n.font=`600 ${d}px ${na}`;const P=n.measureText(M.text).width;n.font=`500 ${d-2}px ${na}`;const U=M.note?n.measureText(M.note).width:0,I=12,V=y?0:20,X=Math.max(P,U)+I*2+V,W=M.note?d*2+14:d+14;let F=0;y||(F=E?i.x>0?-1:1:S<g.width/2?-1:1,S=F<0?_.l+X/2:_.r-X/2,m=_.t+(_.b-_.t)*.42),S=Math.min(_.r-X/2,Math.max(_.l+X/2,S)),m=Math.min(_.b-W/2,Math.max(_.t+W/2,m));const N={l:S-X/2,r:S+X/2,t:m-W/2,b:m+W/2};let D=0;for(;D<5&&p.some(Q=>Yf(Q,N));){const Q=p.find(q=>Yf(q,N));if(!Q)break;const fe=Q.b+6-N.t;N.t+=fe,N.b+=fe,D+=1}if(N.b>_.b||p.some(Q=>Yf(Q,N))||X>_.r-_.l)continue;p.push(N),n.globalAlpha=b,a(N,M.now);const k=(N.l+N.r)/2-F*V/2;if(n.fillStyle=qf,n.font=`600 ${d}px ${na}`,n.fillText(M.text,k,N.t+7+d/2+.5),M.note&&(n.fillStyle=M.now?au:qf,n.font=`500 ${d-2}px ${na}`,n.fillText(M.note,k,N.t+7+d*1.5+2.5)),F!==0){const Q=F<0?N.l+13:N.r-13,fe=(N.t+N.b)/2;n.beginPath(),n.moveTo(Q+F*5,fe),n.lineTo(Q-F*4,fe-7),n.lineTo(Q-F*4,fe+7),n.closePath(),n.fillStyle=au,n.fill()}else n.beginPath(),n.moveTo(k-5,N.b-.5),n.lineTo(k+5,N.b-.5),n.lineTo(k,N.b+6),n.closePath(),n.fillStyle=Jg,n.fill()}n.globalAlpha=1}}}const T3=[{name:"Hana",coat:13129850,sash:15915424,hat:"bun",aboard:["I like it best when the engine goes quiet.","My aunt says the bay remembers every boat."]},{name:"Old Teo",coat:5925450,sash:2894378,hat:"straw",aboard:["I rowed this crossing for forty years. You steer kindly.","Smell that? Someone is grilling corn."]},{name:"Mina",coat:3831968,sash:16765562,hat:"none",small:!0,aboard:["Can I see a fish? I think I saw a fish.","I am going to count every lantern tonight."]},{name:"Mr. Osei",coat:6965874,sash:14202986,hat:"cap",aboard:["No need to hurry. The tea keeps warm.","The water is flat as a tray tonight."]},{name:"Rin",coat:14723130,sash:8010282,hat:"none",aboard:["They say the best fireworks are seen from the middle of the bay.","I painted the red lanterns. Tell me if they hang straight."]},{name:"Auntie Bo",coat:9060154,sash:15786690,hat:"bun",aboard:["Sit back, dear pilot. The boat knows the way.","If you pass the lighthouse late, ring for him. He dozes."]},{name:"Ivo",coat:4157274,sash:15260864,hat:"cap",aboard:["Listen. The gulls are going in.","I left my umbrella somewhere on this bay in spring."]},{name:"Suki",coat:14187082,sash:3429998,hat:"none",small:!0,aboard:["My lantern has a moon on it.","Is it true the keeper talks to the bell?"]},{name:"Nadia",coat:4872842,sash:15245472,hat:"straw",aboard:["I only came for the ride, if I am honest.","Every light over there is someone cooking supper."]},{name:"Tomas",coat:8022610,sash:11025458,hat:"cap",aboard:["Leave the tiller a moment. She drifts well.","I have walked round this bay. It is better across."]}],Qg=["{to}, if you are going that way.","Room for one more? {to}, please.","Good evening. {to}, whenever you like.","To {to}. I have all evening."],A3={quay:["The market smells wonderful. Thank you.","Home again. I will hang my lantern here."],grove:["Up the hill for me. I will hang this by the trees.","Thank you. Take an orange, there are plenty."],shrine:["Thank you. The pines sound like the sea.","I will leave a light at the steps for you."],light:["He will be glad of company. Thank you.","Windy up here. Thank you, pilot."]};function wy(t,e){const n=new wn,i=new wn;n.add(i);const r=[15780004,14262908,11039054,15120528][e.name.length%4],s=[2760732,3942946,1973280,12104360][(e.name.length+e.aboard[0].length)%4],o=new Gt(1);o.post(.17,.29,.92,e.coat,{y:.52},12).ball(.2,e.coat,{y:.98,sy:.8}).post(.225,.235,.15,e.sash,{y:.72},12),o.box(.13,.09,.24,3812386,{x:.1,y:.04,z:.05}).box(.13,.09,.24,3812386,{x:-.1,y:.04,z:.05}),o.ball(.17,r,{y:1.27}).ball(.178,s,{y:1.31,z:-.035,sy:.92},12),o.ball(.02,2103316,{x:.062,y:1.27,z:.158},6).ball(.02,2103316,{x:-.062,y:1.27,z:.158},6),e.hat==="straw"&&o.post(.03,.4,.2,14267750,{y:1.45},16),e.hat==="cap"&&o.post(.15,.18,.1,e.sash,{y:1.43},14).box(.22,.025,.14,e.sash,{y:1.39,z:.18}),e.hat==="bun"&&o.ball(.09,s,{y:1.5,z:-.06},9),o.post(.05,.065,.42,e.coat,{x:.22,y:.86,z:.14,rx:1},8).ball(.05,r,{x:.22,y:.75,z:.32},8),o.post(.012,.012,.5,5915184,{x:.22,y:.86,z:.5,rx:1.1},5),i.add(o.mesh(t.cloth));const a=new Gt(1);a.post(.065,.05,.42,e.coat,{y:-.2},8).ball(.055,r,{y:-.44},8);const l=a.mesh(t.cloth);l.position.set(-.21,1.02,0),i.add(l);const u=t.paper.clone();u.color.set(16770756),u.emissive.set(16751168);const f=new vt(new Yi(.115,12,9),u);return f.position.set(.22,.82,.72),i.add(f),e.small&&n.scale.setScalar(.74),{group:n,pose(h,c,g,x){l.rotation.z=-c*(2.55+Math.sin(h*7.5)*.34),l.rotation.x=Math.sin(h*8)*.5*g,i.position.y=Math.abs(Math.sin(h*8))*.05*g,i.rotation.z=Math.sin(h*1.3+e.coat)*.02+Math.sin(h*8)*.03*g,f.position.y=.82+Math.sin(h*2.4+e.coat)*.015,u.emissiveIntensity=x*1.7}}}function b3(t,e,n,i){const r=T3.map(p=>{const v=wy(e,p);return v.group.visible=!1,t.add(v.group),{rider:p,figure:v,state:"away",from:Bt,to:ln,place:0,seat:0,clock:0,spoke:!1,hung:!1,trips:0,x:0,y:0,z:0,turn:0,wave:0}}),s=new O;let o=0,a=0,l=0,u=0;const f=(p,v,M)=>{const E=1.1+v*1.25,S=v%2?.5:-.45;return M.set(p.endX+p.outX*E-p.outZ*S,Un,p.endZ+p.outZ*E+p.outX*S)},h=(p,v)=>n.toWorld(su[p].x,.72,su[p].z,v),c=(p,v)=>r.filter(M=>M.state===p&&M.from===v),g=()=>r.filter(p=>p.state==="aboard"||p.state==="boarding"),x=(p,v)=>{p.state=v,p.clock=0},w=(p,v,M)=>{p.from=v,p.to=M,p.place=c("waiting",v).length,p.spoke=!1,p.hung=!1,x(p,"waiting"),f(v,p.place,s),p.x=s.x,p.y=s.y,p.z=s.z,p.turn=Math.atan2(-v.outX,-v.outZ)},_=p=>{const v=Rn.filter(M=>M!==p);return v.sort((M,E)=>d(M)-d(E)||Math.random()-.5),v[0]},d=p=>r.filter(v=>v.to===p&&v.state!=="away"&&v.state!=="leaving").length;return{get aboard(){return g().length},waitingAt:p=>c("waiting",p).length,boundFor:p=>g().filter(v=>v.to===p).length,get first(){const p=g().sort((v,M)=>v.seat-M.seat)[0];return p?{name:p.rider.name,to:p.to}:null},get busy(){return r.some(p=>p.state==="boarding"||p.state==="leaving"&&p.clock<1.2)},hail(){l=2.6},reset(){for(const p of r)x(p,"away"),p.figure.group.visible=!1,p.trips=0;r.sort(()=>Math.random()-.5),w(r[0],Bt,ln),w(r[1],Bt,ki),w(r[2],ki,Sn),w(r[3],ln,Bt),o=16,a=1.6,l=0,u=0},update(p,v,M,E){if(l=Math.max(0,l-p),a=Math.max(0,a-p),o-=p,E&&o<=0){const m=r.filter(T=>T.state==="waiting").length,y=Rn.filter(T=>T!==n.near&&c("waiting",T).length<2).sort((T,b)=>c("waiting",T).length-c("waiting",b).length||Math.random()-.5),R=r.filter(T=>T.state==="away").sort((T,b)=>T.trips-b.trips);m<4&&y[0]&&R[0]&&w(R[0],y[0],_(y[0])),o=11}const S=n.moored;if(S&&a<=0&&Math.hypot(n.x-S.berthX,n.z-S.berthZ)<1.4){const m=r.find(T=>T.state==="aboard"&&T.to===S),y=r.filter(T=>T.state==="waiting"&&T.from===S).sort((T,b)=>T.place-b.place)[0],R=su.findIndex((T,b)=>!g().some(P=>P.seat===b));if(m){x(m,"leaving");const T=A3[S.id];i.say(m.rider.name,T[m.trips%T.length]),m.trips+=1,i.carried(S),i.step(),a=1.1}else y&&R>=0&&(y.seat=R,x(y,"boarding"),c("waiting",S).sort((T,b)=>T.place-b.place).forEach((T,b)=>{T.place=b}),i.say(y.rider.name,Qg[u%Qg.length].replace("{to}",y.to.title)),u+=1,i.step(),a=1.3)}for(const m of r){const y=m.figure.group;if(y.visible=m.state!=="away",m.state==="away")continue;m.clock+=p;let R=0,T=0,b=m.turn;const P=Math.hypot(n.x-m.x,n.z-m.z);if(m.state==="waiting"){f(m.from,m.place,s);const U=Math.hypot(s.x-m.x,s.z-m.z);T=U>.08?1:0;const I=Math.min(1,p*1.6/Math.max(U,.001));m.x+=(s.x-m.x)*I,m.z+=(s.z-m.z)*I,m.y=Un,b=Math.atan2(n.x-m.x,n.z-m.z);const V=Math.sin(v*.55+m.rider.coat)>.35?1:0;R=l>0||P<45&&n.moored!==m.from?1:V}else if(m.state==="boarding"||m.state==="leaving"&&m.clock<1.2){const U=_t(m.clock/1.2,0,1),I=m.state==="boarding"?Tt(0,1,U):1-Tt(0,1,U),V=m.state==="boarding"?m.from:m.to;f(V,0,s);const X=s.x,W=s.z;h(m.seat,s),m.x=yt(X,s.x,I),m.z=yt(W,s.z,I),m.y=yt(Un,s.y,I)+Math.sin(I*Math.PI)*.75,T=1,b=m.state==="boarding"?Math.atan2(s.x-X,s.z-W):Math.atan2(X-s.x,W-s.z),m.state==="boarding"&&U>=1&&x(m,"aboard")}else if(m.state==="aboard")h(m.seat,s),m.x=s.x,m.y=s.y,m.z=s.z,b=n.heading+(su[m.seat].x>0?-1.1:1.1),R=l>1.4?.8:0,!m.spoke&&m.clock>6.5&&n.speed>2&&(m.spoke=!0,i.say(m.rider.name,m.rider.aboard[m.trips%m.rider.aboard.length]));else{const U=(m.clock-1.2)*1.9-(m.hung?.9:0);!m.hung&&U>Hi*.42&&(m.wave=1,U>Hi*.42+.9&&(m.hung=!0,i.hung(m.to)));const I=Math.min(m.hung?99:Hi*.42,Math.max(0,U))+1.1,V=-.45;m.x=m.to.endX+m.to.outX*I-m.to.outZ*V,m.z=m.to.endZ+m.to.outZ*I+m.to.outX*V,m.y=Un,b=Math.atan2(m.to.outX,m.to.outZ),T=!m.hung&&U>Hi*.42?0:1,R=T?0:1,I>Hi+3&&(x(m,"away"),y.visible=!1)}m.wave+=(R-m.wave)*Zt(7,p),m.turn+=Lo(m.turn,b)*Zt(6,p),y.position.set(m.x,m.y,m.z),y.rotation.y=m.turn,m.figure.pose(v,m.wave,T,m.hung?0:yt(.12,1,M))}}}}const lu=[{at:0,zenith:5214148,horizon:14863782,glow:16767120,fog:13024164,water:2057328,light:16769200,power:3.3,ambient:.95},{at:.22,zenith:4880564,horizon:15905396,glow:16756818,fog:13606780,water:2054246,light:16761466,power:3.1,ambient:.85},{at:.4,zenith:3951244,horizon:16747096,glow:16738868,fog:12876912,water:2375516,light:16748370,power:1.9,ambient:.7},{at:.52,zenith:2304610,horizon:12083324,glow:14703184,fog:6572142,water:1584204,light:13138566,power:.3,ambient:.62},{at:.66,zenith:1054782,horizon:3949688,glow:6963312,fog:2633816,water:924728,light:10466559,power:.85,ambient:.62},{at:1,zenith:659504,horizon:2305114,glow:2763864,fog:1712712,water:661038,light:11058431,power:1.15,ambient:.62}],R3=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,C3=`
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uGlow; uniform vec3 uFog; uniform vec3 uSun; uniform vec3 uMoon;
uniform float uNight; uniform float uTime; uniform float uDisc;
varying vec3 vDir;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec3 d = normalize(vDir);
  float up = clamp(d.y, 0.0, 1.0);
  vec3 sky = mix(uHorizon, uZenith, 1.0 - pow(1.0 - up, 3.2));
  float toSun = clamp(dot(d, uSun), 0.0, 1.0);
  float low = pow(1.0 - up, 6.0);
  sky += uGlow * (pow(toSun, 7.0) * 0.24 * low + pow(toSun, 120.0) * 0.32) * (1.0 - uNight * 0.9);
  // Long, thin clouds that catch the colour of the sun from below.
  vec2 c = d.xz / (up + 0.16) * vec2(0.75, 2.1) + vec2(uTime * 0.006, 0.0);
  float n = vnoise(c) * 0.5 + vnoise(c * 2.1 + 4.0) * 0.27 + vnoise(c * 4.3) * 0.15 + vnoise(c * 8.7) * 0.08;
  float cloud = smoothstep(0.5, 0.8, n) * smoothstep(0.015, 0.16, up) * (1.0 - smoothstep(0.55, 0.95, up));
  vec3 lit = mix(uHorizon * 1.05 + uGlow * pow(toSun, 3.0) * 0.5, uZenith * 1.7 + 0.01, uNight);
  sky = mix(sky, lit, cloud * mix(0.62, 0.3, uNight));
  // Stars, each in a cell of its own, twinkling slowly.
  if (uNight > 0.01 && d.y > 0.0) {
    vec2 s = d.xz / (d.y + 0.42) * 58.0;
    vec2 cell = floor(s);
    float h = hash(cell);
    vec2 off = vec2(hash(cell + 7.0), hash(cell + 13.0)) * 0.7 + 0.15;
    float r = length(fract(s) - off);
    float star = smoothstep(0.1, 0.0, r) * step(0.8, h) * (0.35 + h * h);
    star *= 0.7 + 0.3 * sin(uTime * (0.8 + h * 2.0) + h * 40.0);
    sky += vec3(0.85, 0.9, 1.0) * star * uNight * smoothstep(0.03, 0.3, d.y) * (1.0 - cloud) * 1.5;
  }
  float sunEdge = smoothstep(0.99935, 0.9996, dot(d, uSun));
  sky += vec3(6.0, 3.6, 1.7) * sunEdge * uDisc * smoothstep(-0.01, 0.02, d.y);
  float m = min(dot(d, uMoon), 1.0);
  sky += vec3(0.95, 1.0, 1.15) * (smoothstep(0.99955, 0.99972, m) * 1.7 + pow(max(m, 0.0), 700.0) * 0.28 + pow(max(m, 0.0), 40.0) * 0.05) * uNight;
  // The bottom of the sky is the far haze, so the sea has no hard edge.
  sky = mix(uFog, sky, smoothstep(-0.02, 0.085, d.y));
  gl_FragColor = vec4(sky, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function P3(t,e){const n={uZenith:{value:new Le},uHorizon:{value:new Le},uGlow:{value:new Le},uFog:{value:new Le},uSun:{value:new O(0,1,0)},uMoon:{value:new O(.62,.5,.35).normalize()},uNight:{value:0},uTime:{value:0},uDisc:{value:1}},i=new En({uniforms:n,vertexShader:R3,fragmentShader:C3,side:On,depthWrite:!1,fog:!1}),r=new vt(new Yi(900,48,24),i);r.renderOrder=-10,r.frustumCulled=!1,e.add(r);const s=new Od(16777215,3);s.castShadow=!0;const o=t.quality==="high"?2048:1024;s.shadow.mapSize.set(o,o);const a=46;s.shadow.camera.left=-a,s.shadow.camera.right=a,s.shadow.camera.top=a,s.shadow.camera.bottom=-a,s.shadow.camera.near=10,s.shadow.camera.far=260,s.shadow.bias=-6e-4,s.shadow.normalBias=.06,e.add(s,s.target);const l=new oy(16777215,3820090,.6);e.add(l);const u=new jp(16777215,.0036);e.fog=u;const f=new em;f.add(new vt(new Yi(20,24,12),i));const h=new el(t.renderer);let c=null,g=-1;const x=new Le,w=new Le,_=(M,E,S,m)=>M.copy(x.setHex(E)).lerp(w.setHex(S),m),d=new O,p=new Le;let v=0;return{sun:s,fog:u,waterColour:p,lightDirection:d,horizon:n.uHorizon.value,zenith:n.uZenith.value,get night(){return v},update(M,E,S,m){let y=0;for(;y<lu.length-2&&lu[y+1].at<E;)y+=1;const R=lu[y],T=lu[y+1],b=_t((E-R.at)/(T.at-R.at),0,1);_(n.uZenith.value,R.zenith,T.zenith,b),_(n.uHorizon.value,R.horizon,T.horizon,b),_(n.uGlow.value,R.glow,T.glow,b),_(n.uFog.value,R.fog,T.fog,b),_(p,R.water,T.water,b),u.color.copy(n.uFog.value),v=Tt(.48,.7,E),n.uNight.value=v,n.uTime.value+=M;const P=yt(.42,-.12,Tt(-.35,.62,E)),U=yt(-.62,-.16,E);n.uSun.value.set(Math.sin(U)*Math.cos(P),Math.sin(P),-Math.cos(U)*Math.cos(P)),n.uDisc.value=1-Tt(.5,.56,E);const I=E>.55;d.copy(I?n.uMoon.value:n.uSun.value),I||(d.y=Math.max(d.y,.07)),d.normalize(),_(s.color,R.light,T.light,b);const V=I?Tt(.55,.66,E):1-Tt(.46,.55,E);if(s.intensity=yt(R.power,T.power,b)*V,s.target.position.copy(S),s.position.copy(S).addScaledVector(d,130),l.color.copy(n.uZenith.value).lerp(n.uHorizon.value,.45),l.groundColor.copy(p).multiplyScalar(.6),l.intensity=yt(R.ambient,T.ambient,b)*1.25,r.position.copy(m),g<0||Math.abs(E-g)>.022){g=E;const X=h.fromScene(f,.03,.1,100,{size:64});e.environment=X.texture,e.environmentIntensity=.52,c==null||c.dispose(),c=X}}}}const Vs=t=>146.83*Math.pow(2,t/12),uu=[0,2,5,7,9,12,14,17,19,21,24],$f=[[-12,-5,2,5],[-15,-3,2,9],[-7,0,5,9],[-5,2,7,14]];function L3(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9,i.connect(n);const s=e.createBuffer(2,Math.floor(e.sampleRate*3.2),e.sampleRate);for(let N=0;N<2;N+=1){const D=s.getChannelData(N);for(let k=0;k<D.length;k+=1)D[k]=(Math.random()*2-1)*Math.pow(1-k/D.length,2.8)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.34,o.connect(a).connect(n);const l=e.createBuffer(1,e.sampleRate*3,e.sampleRate),u=l.getChannelData(0);for(let N=0;N<u.length;N+=1)u[N]=Math.random()*2-1;const f=N=>{const D=e.createBufferSource();return D.buffer=l,D.loop=N,D.start(e.currentTime,Math.random()*2),D},h=(N,D,k)=>{const Q=e.createBiquadFilter();Q.type=N,Q.frequency.value=D,Q.Q.value=k;const fe=e.createGain();return fe.gain.value=0,f(!0).connect(Q).connect(fe).connect(i),{gain:fe,filter:Q}},c=h("lowpass",460,.4),g=h("bandpass",900,.9),x=h("bandpass",1500,.4),w=h("bandpass",330,.6),_=e.createOscillator();_.type="triangle",_.frequency.value=44;const d=e.createGain();d.gain.value=0;const p=e.createGain();p.gain.value=.5;const v=e.createOscillator();v.type="sine",v.frequency.value=4;const M=e.createGain();M.gain.value=.5,v.connect(M).connect(p.gain),_.connect(p).connect(d).connect(i),_.start(),v.start();const E=e.createGain();E.gain.value=0;const S=e.createBiquadFilter();S.type="lowpass",S.frequency.value=700,S.connect(E),E.connect(i),E.connect(o);const m=$f[0].map(N=>[-4,4].map(D=>{const k=e.createOscillator();k.type="triangle",k.frequency.value=Vs(N),k.detune.value=D;const Q=e.createGain();return Q.gain.value=.12,k.connect(Q).connect(S),k.start(),k})),y=(N,D,k,Q,fe="sine",q=.6,oe=.004)=>{const ce=e.createOscillator();ce.type=fe,ce.frequency.value=N;const de=e.createGain();de.gain.setValueAtTime(1e-4,D),de.gain.exponentialRampToValueAtTime(k,D+oe),de.gain.exponentialRampToValueAtTime(1e-4,D+Q);const pe=e.createGain();pe.gain.value=q,ce.connect(de),de.connect(i),de.connect(pe).connect(o),ce.start(D),ce.stop(D+Q+.05)},R=(N,D,k,Q,fe,q="bandpass",oe=.5,ce=.01)=>{const de=e.createBiquadFilter();de.type=q,de.frequency.setValueAtTime(N,k),de.frequency.exponentialRampToValueAtTime(D,k+fe);const pe=e.createGain();pe.gain.setValueAtTime(1e-4,k),pe.gain.exponentialRampToValueAtTime(Q,k+ce),pe.gain.exponentialRampToValueAtTime(1e-4,k+fe);const Ne=f(!1);Ne.connect(de).connect(pe),pe.connect(i);const Je=e.createGain();Je.gain.value=oe,pe.connect(Je).connect(o),Ne.stop(k+fe+.05)},T=(N,D,k)=>{const Q=Vs(N);y(Q,D,k,1.9,"triangle",.9),y(Q*2.004,D,k*.35,.9,"sine",.7),y(Q*3.01,D,k*.12,.35,"sine",.4)};let b=0,P=0,U=0,I=1.5,V=5,X=4,W=1;const F=(N,D,k=.4)=>{N.setTargetAtTime(D,e.currentTime,k)};return{update(N,D){b+=N;const k=e.currentTime,Q=.5+.5*Math.sin(b*.75)*Math.sin(b*.31+1);if(F(c.gain.gain,.09+Q*.04),F(g.gain.gain,.008+Q*.02),F(g.filter.frequency,700+Q*600),F(x.gain.gain,Math.min(1,D.speed/10)*.055),F(w.gain.gain,.035+.02*Math.sin(b*.17)),F(d.gain,.05+Math.min(1,D.speed/9)*.13,.3),F(_.frequency,42+D.speed*1.5,.3),F(v.frequency,3.2+D.speed*.55,.3),F(E.gain,D.quiet?.06:.17,1.5),F(S.frequency,950-D.night*380,1),U-=N,U<=0&&(U=9.5,P=(P+1)%$f.length,m.forEach((fe,q)=>{for(const oe of fe)F(oe.frequency,Vs($f[P][q]),.9)})),I-=N,I<=0){V=Math.min(uu.length-1,Math.max(1,V+Math.floor(Math.random()*5)-2));const fe=D.quiet?.03:.075;T(uu[V],k+.02,fe),Math.random()<.28&&T(uu[Math.max(0,V-2)],k+.22,fe*.7),I=(Math.random()<.22?2.6:Math.random()<.5?.62:1.24)*(1+D.night*.35)}if(X-=N,X<=0&&(X=7+Math.random()*11,D.night<.4))for(let fe=0;fe<2+Math.floor(Math.random()*2);fe+=1){const q=k+fe*.34,oe=e.createOscillator();oe.type="sawtooth",oe.frequency.setValueAtTime(1050+Math.random()*120,q),oe.frequency.exponentialRampToValueAtTime(720,q+.26);const ce=e.createBiquadFilter();ce.type="bandpass",ce.frequency.value=1500,ce.Q.value=2.5;const de=e.createGain();de.gain.setValueAtTime(1e-4,q),de.gain.exponentialRampToValueAtTime(.013,q+.05),de.gain.exponentialRampToValueAtTime(1e-4,q+.28),oe.connect(ce).connect(de).connect(o),oe.start(q),oe.stop(q+.3)}if(W-=N,W<=0&&(W=.9+Math.random()*1.3,D.night>.45&&!D.quiet))for(let fe=0;fe<3;fe+=1)y(4150+Math.random()*90,k+fe*.065,.005*D.night,.05,"sine",.5,.012)},bell(){const N=e.currentTime,D=[[1,.2,4.2],[2.02,.13,3],[2.74,.09,2.3],[4.1,.05,1.5],[5.43,.035,.9],[.5,.06,4.6]];for(const[k,Q,fe]of D)y(587*k,N,Q,fe,"sine",.8,.003);R(5200,2600,N,.05,.05)},horn(){const N=e.currentTime+.9;for(const[D,k]of[[98,.17],[147,.1],[196.6,.05]])y(D,N,k,3.1,"triangle",1,.45)},light(N){const D=e.currentTime;R(500,2400,D,.05,.5,"bandpass",.6,.12);const k=uu[4+N%6];y(Vs(k+12),D+.5,.085,2.1,"sine",1),y(Vs(k+19),D+.6,.045,1.8,"sine",1)},step(){const N=e.currentTime;for(let D=0;D<3;D+=1)R(260,120,N+D*.24,.2,.09,"lowpass",.25),y(118-D*7,N+D*.24,.08,.11,"sine",.2)},arrive(){const N=e.currentTime;R(300,90,N,.32,.3,"lowpass",.4),T(5,N+.12,.09),T(12,N+.3,.08)},castOff(){const N=e.currentTime;R(900,300,N,.07,.4),T(7,N,.055)},carried(){const N=e.currentTime;[0,5,9,14].forEach((D,k)=>T(D+5,N+k*.11,.075))},rise(){R(700,2300,e.currentTime,.022,1.5,"bandpass",.9,.5)},burst(N){const D=e.currentTime+.22;R(420,48,D,.5*N,1.1,"lowpass",.9,.006),y(58,D,.26*N,.6,"sine",.8);for(let k=0;k<9;k+=1)R(3200,1900,D+.35+Math.random()*1.1,.02*N,.045,"bandpass",.8)},finish(){const N=e.currentTime;[0,5,9,12,17,21,24].forEach((D,k)=>T(D,N+k*.24,.1));for(const D of[-12,0,5,9])y(Vs(D),N+.2,.07,6,"triangle",1,1.2)}}}const N3=`
attribute vec3 tint; attribute float size;
uniform float uScale;
varying vec3 vTint;
void main() {
  vTint = tint;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(size * uScale * projectionMatrix[1][1] / -mv.z, 1.0, 64.0);
}`,I3=`
uniform sampler2D uSpot;
varying vec3 vTint;
void main() {
  gl_FragColor = vec4(vTint * texture2D(uSpot, gl_PointCoord).a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function D3(t,e,n){const i=new Float32Array(n*3),r=new Float32Array(n*3),s=new Float32Array(n),o=new Float32Array(n*3),a=new Float32Array(n*3),l=new Float32Array(n),u=new Float32Array(n).fill(1),f=new Float32Array(n),h=new Float32Array(n),c=new Lt;c.setAttribute("position",new hn(i,3)),c.setAttribute("tint",new hn(r,3)),c.setAttribute("size",new hn(s,1));const g={uSpot:{value:e},uScale:{value:400}},x=new En({uniforms:g,vertexShader:N3,fragmentShader:I3,transparent:!0,depthWrite:!1,blending:wo}),w=new Gx(c,x);w.frustumCulled=!1,w.renderOrder=5,t.add(w);let _=0;return{add(d,p,v,M,E,S,m,y,R,T,b){const P=_;_=(_+1)%n,i[P*3]=d,i[P*3+1]=p,i[P*3+2]=v,o[P*3]=M,o[P*3+1]=E,o[P*3+2]=S,a[P*3]=m.r,a[P*3+1]=m.g,a[P*3+2]=m.b,l[P]=y,u[P]=y,s[P]=R,f[P]=T,h[P]=b},update(d,p){g.uScale.value=p*.5;for(let v=0;v<n;v+=1){if(l[v]<=0){s[v]!==0&&(s[v]=0,r[v*3]=0,r[v*3+1]=0,r[v*3+2]=0,i[v*3+1]=-50);continue}l[v]-=d;const M=Math.max(0,l[v]/u[v]),E=Math.exp(-h[v]*d);o[v*3]*=E,o[v*3+1]=o[v*3+1]*E-f[v]*d,o[v*3+2]*=E,i[v*3]+=o[v*3]*d,i[v*3+1]+=o[v*3+1]*d,i[v*3+2]+=o[v*3+2]*d;const S=M>.75?1:(M/.75)**1.6*(M<.35?.65+Math.random()*.7:1);r[v*3]=a[v*3]*S,r[v*3+1]=a[v*3+1]*S,r[v*3+2]=a[v*3+2]*S}c.getAttribute("position").needsUpdate=!0,c.getAttribute("tint").needsUpdate=!0,c.getAttribute("size").needsUpdate=!0},clear(){l.fill(0)}}}const cu=[16758858,16738906,9425151,12032767,10158e3,16769184,16751304];function U3(t,e,n,i){let r=[],s=0,o=0;const a=new um(16777215,0,420,1.1);a.position.set(Vi.x,50,Vi.z),e.add(a);const l=new Le,u=new Le,f=t.quality==="low"?80:t.quality==="medium"?150:220,h=c=>{l.setHex(cu[Math.floor(Math.random()*cu.length)]).multiplyScalar(4.2),u.setHex(cu[Math.floor(Math.random()*cu.length)]).multiplyScalar(4.2);const g=c.kind===1,x=c.kind===2;g&&l.setHex(16761962).multiplyScalar(3.4);const w=g?19:x?28:25+Math.random()*9,_=x?(Math.random()<.5?-1:1)*(.6+Math.random()*.7):0,d=Math.cos(_),p=Math.sin(_);for(let v=0;v<f;v+=1){const M=Math.random()*Math.PI*2,E=x?(Math.random()-.5)*.12:Math.random()*2-1,S=Math.sqrt(1-E*E),m=w*(g?.5+Math.random()*.5:v%3===0?.55:.94+Math.random()*.1),y=Math.sin(M)*S;n.add(c.x,c.y,c.z,Math.cos(M)*S*m,(E*d-y*p)*m+1.5,(E*p+y*d)*m,v%3===0?u:l,g?3+Math.random()*1.6:1.7+Math.random()*.9,g?.8:1,g?3.6:3.2,g?.75:1)}a.color.copy(l),a.position.set(c.x,c.y,c.z),o=1,i("burst",g?.7:1)};return{clear(){r=[],s=.5,o=0,a.intensity=0},update(c,g){if(g>0&&(s-=c,s<=0)){const x=g>.85?3:Math.random()<g*.5?2:1;for(let w=0;w<x;w+=1){const _=27+Math.random()*7;r.push({x:Vi.x+(Math.random()-.5)*3,y:1.5,z:Vi.z,vx:(Math.random()-.5)*13,vy:_,vz:(Math.random()-.35)*7,fuse:1.75+Math.random()*.35,kind:Math.floor(Math.random()*4)})}i("rise",1),s=2.1-g*1.2+Math.random()*.8}l.setHex(16763024).multiplyScalar(1.3);for(const x of r)x.fuse-=c,x.vy-=8*c,x.x+=x.vx*c,x.y+=x.vy*c,x.z+=x.vz*c,n.add(x.x,x.y,x.z,(Math.random()-.5)*.8,-2,(Math.random()-.5)*.8,l,.8,.6,2,1),x.fuse<=0&&h(x);r=r.filter(x=>x.fuse>0),o*=Math.exp(-2.4*c),a.intensity=o*(t.reducedMotion?60:420)}}}function F3(t,e){const i=new Float32Array(270),r=new Lt,s=new Float32Array(90*3);for(let l=0;l<90;l+=1){const u=l%2?ki:ln,f=(Math.random()-.5)*44,h=2+Math.random()*15,c=u.shoreX+u.outX*h-u.outZ*f,g=u.shoreZ+u.outZ*h+u.outX*f;i[l*3]=c,i[l*3+1]=Math.max(.3,Ct(c,g))+.6+Math.random()*1.8,i[l*3+2]=g}r.setAttribute("position",new hn(s,3));const o=new Hx({map:e,color:14221178,size:.34,transparent:!0,opacity:0,depthWrite:!1,blending:wo}),a=new Gx(r,o);return a.frustumCulled=!1,t.add(a),(l,u)=>{if(a.visible=u>.3,o.opacity=(u-.3)*1.2,!!a.visible){for(let f=0;f<90;f+=1){const h=Math.sin(l*1.4+f*2.7)>-.2?0:-40;s[f*3]=i[f*3]+Math.sin(l*.5+f)*1.3,s[f*3+1]=i[f*3+1]+Math.sin(l*.8+f*1.7)*.5+h,s[f*3+2]=i[f*3+2]+Math.cos(l*.43+f*2.1)*1.3}r.getAttribute("position").needsUpdate=!0}}}function O3(t){const e=new Hn(52,1.7777777777777777,.3,1400);let n=0,i=.3,r=9,s=13,o=0,a=0,l=0;const u=new O,f=new O,h=new O,c=new O,g=()=>{const w=e.aspect<.8?68:e.aspect<1.2?60:52;e.fov!==w&&(e.fov=w,e.updateProjectionMatrix())},x=(w,_)=>{w.y=Math.max(w.y,Ct(w.x,w.z)+_,.9)};return{camera:e,reset(w){n=w,i=.3,r=9,s=13,a=0,l=0,u.set(0,-99,0)},follow(w,_,d,p,v,M,E){if(g(),v!==0||M!==0?r=0:r+=w,n-=v,i=_t(i-M,-.12,1.15),r>1.8){if(E)n+=Lo(n,Math.atan2(E.x-_.x,E.z-_.z))*Zt(.8,w),i+=(.24-i)*Zt(.8,w);else if(Math.abs(p)>1.2){const R=Tt(1.8,3.4,r)*_t(Math.abs(p)/6,0,1);n+=Lo(n,d)*Zt(1.5*R,w),i+=(.3-i)*Zt(.7*R,w)}}h.set(_.x,2.1,_.z),u.y<-50&&u.copy(h),u.lerp(h,Zt(7,w)),l+=((E&&r>1.8?1:0)-l)*Zt(.9,w),s+=((E?17:12.5+Math.abs(p)*.18)*(e.aspect<.8?1.22:1)-s)*Zt(1.2,w);const S=Math.cos(i)*s;f.set(u.x-Math.sin(n)*S,u.y+Math.sin(i)*s+.4,u.z-Math.cos(n)*S),x(f,1.4),e.position.copy(f);const m=yt(9,1.5,Tt(0,.9,i)),y=yt(5.5,0,Tt(-.12,.5,i));c.set(u.x+Math.sin(n)*m,u.y+y*(m/9)+.5,u.z+Math.cos(n)*m),h.set(f.x+Math.sin(n)*20,f.y+4,f.z+Math.cos(n)*20),e.lookAt(c.lerp(h,l))},drift(w){g(),o+=w*(t.reducedMotion?.008:.026);const _=1.29+Math.sin(o)*.1;e.position.set(Math.cos(_)*77,4.6+Math.sin(o*.7)*.9,Math.sin(_)*77);const d=e.aspect<.9?1.56:1.47;e.lookAt(c.set(Math.cos(d)*104,e.aspect<.9?3:5.2,Math.sin(d)*104))},close(w,_){g(),a+=w;const d=t.reducedMotion?.4:Tt(0,16,a),p=Math.atan2(-_.x,-_.z)+.5-a*(t.reducedMotion?0:.012),v=yt(17,46,d);h.set(_.x+Math.sin(p)*v,yt(6.5,11,d),_.z+Math.cos(p)*v),x(h,2),e.position.lerp(h,Zt(.9,w)),h.set(_.x,yt(4,11,d),_.z),u.lerp(h,Zt(1.1,w)),e.lookAt(u)}}}const Gd=300,z3=`
uniform float uTime; uniform mat4 uMirror;
varying vec3 vWorld; varying vec4 vScreen; varying vec2 vSlope;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  float a = w.x * 0.21 + w.z * 0.08 + uTime * 0.9;
  float b = -w.x * 0.11 + w.z * 0.26 + uTime * 1.15;
  float c = w.x * 0.4 - w.z * 0.33 + uTime * 1.7;
  float near = 1.0 - smoothstep(150.0, 250.0, length(w.xz));
  w.y += (0.12 * sin(a) + 0.09 * sin(b) + 0.05 * sin(c)) * near;
  vSlope = vec2(0.0252 * cos(a) - 0.0099 * cos(b) + 0.02 * cos(c), 0.0096 * cos(a) + 0.0234 * cos(b) - 0.0165 * cos(c)) * near;
  vWorld = w.xyz;
  vScreen = uMirror * vec4(w.x, 0.0, w.z, 1.0);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,k3=`
uniform float uTime; uniform float uReflect; uniform float uNight;
uniform vec3 uDeep; uniform vec3 uHorizon; uniform vec3 uZenith; uniform vec3 uFog; uniform vec3 uLight; uniform vec3 uLightDir;
uniform float uFogDensity;
uniform sampler2D uRipples; uniform sampler2D uShore; uniform sampler2D uPicture;
varying vec3 vWorld; varying vec4 vScreen; varying vec2 vSlope;
void main() {
  vec3 toEye = cameraPosition - vWorld;
  float far = length(toEye);
  vec3 v = toEye / far;
  vec2 p = vWorld.xz;
  vec3 r1 = texture2D(uRipples, p * 0.045 + vec2(uTime * 0.010, uTime * 0.006)).xyz;
  vec3 r2 = texture2D(uRipples, p.yx * 0.11 + vec2(-uTime * 0.014, uTime * 0.017)).xyz;
  vec3 r3 = texture2D(uRipples, p * 0.31 + vec2(uTime * 0.03, -uTime * 0.026)).xyz;
  vec2 slope = (r1.xy - 0.5) * 0.30 + (r2.yx - 0.5) * 0.26 + (r3.xy - 0.5) * 0.17;
  slope *= mix(1.0, 0.42, smoothstep(25.0, 170.0, far));
  vec3 n = normalize(vec3(-slope.x - vSlope.x * 1.6, 1.0, -slope.y - vSlope.y * 1.6));

  float facing = clamp(dot(n, v), 0.0, 1.0);
  float fresnel = 0.03 + 0.97 * pow(1.0 - facing, 4.2);
  vec3 bounce = reflect(-v, n);
  vec3 mirror = mix(uHorizon, uZenith, 1.0 - pow(1.0 - clamp(bounce.y, 0.0, 1.0), 3.0));
  if (uReflect > 0.5) {
    vec2 uv = vScreen.xy / vScreen.w;
    vec2 bend = vec2(n.x, n.z) * 0.16 / (1.0 + far * 0.012);
    vec3 s0 = texture2D(uPicture, clamp(uv + bend * vec2(0.55, 1.0), 0.002, 0.998)).rgb;
    vec3 s1 = texture2D(uPicture, clamp(uv + bend * vec2(-0.3, 2.1), 0.002, 0.998)).rgb;
    vec3 s2 = texture2D(uPicture, clamp(uv + bend * vec2(0.8, -1.5), 0.002, 0.998)).rgb;
    mirror = s0 * 0.5 + s1 * 0.27 + s2 * 0.23;
  }

  // The bed shows through where it is shallow, and the edge of the land breaks white.
  vec2 at = p / ${Gd.toFixed(1)} + 0.5;
  float inside = step(0.0, at.x) * step(at.x, 1.0) * step(0.0, at.y) * step(at.y, 1.0);
  float bed = texture2D(uShore, at).r * inside;
  float shallow = smoothstep(0.35, 0.95, bed);
  float daylight = 1.0 - uNight * 0.82;
  vec3 body = mix(uDeep, uDeep * vec3(1.25, 1.75, 1.5) + vec3(0.03, 0.07, 0.05) * daylight, shallow);
  body *= 0.75 + 0.5 * r1.z;
  vec3 colour = mix(body, mirror, clamp(fresnel, 0.0, 0.94));

  float glint = pow(max(dot(bounce, uLightDir), 0.0), 240.0);
  colour += uLight * glint * 0.9;
  float lap = smoothstep(0.76, 0.99, bed + (r2.z - 0.5) * 0.24 + sin(uTime * 0.7 + p.x * 0.12 + p.y * 0.1) * 0.025) * inside;
  colour = mix(colour, (uHorizon * 0.7 + 0.18) * daylight, lap * 0.55 * smoothstep(0.3, 0.62, r3.z));

  float haze = 1.0 - exp(-uFogDensity * uFogDensity * far * far);
  gl_FragColor = vec4(mix(colour, uFog, haze), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function B3(t,e,n,i){const s=new Uint8Array(102400);for(let S=0;S<320;S+=1)for(let m=0;m<320;m+=1){const y=Ct(((m+.5)/320-.5)*Gd,((S+.5)/320-.5)*Gd);s[S*320+m]=_t((y+4)/4.2,0,1)*255}const o=new Dc(s,320,320,Ic);o.magFilter=cn,o.minFilter=cn,o.unpackAlignment=1,o.needsUpdate=!0;const a=new bn(512,288,{type:Tn}),l={uTime:{value:0},uReflect:{value:0},uNight:{value:0},uMirror:{value:new ut},uDeep:{value:n.waterColour},uHorizon:{value:n.horizon},uZenith:{value:n.zenith},uFog:{value:n.fog.color},uLight:{value:new Le},uLightDir:{value:n.lightDirection},uFogDensity:{value:n.fog.density},uRipples:{value:i.ripples},uShore:{value:o},uPicture:{value:a.texture}},u=new En({uniforms:l,vertexShader:z3,fragmentShader:k3}),f=new ll(520,520,150,150);f.rotateX(-Math.PI/2);const h=new vt(f,u);h.frustumCulled=!1;const c=new Oc(250,1100,64,1);c.rotateX(-Math.PI/2);const g=new vt(c,u);g.position.y=-.04,g.frustumCulled=!1,e.add(h,g);const x=new Hn,w=new Se,_=new O,d=new O,p=new Rt,v=new Rt,M=new sr,E=new O(0,1,0);return{get time(){return l.uTime.value},update(S){l.uTime.value+=S,l.uNight.value=n.night,l.uLight.value.copy(n.sun.color).multiplyScalar(n.sun.intensity*.75)},reflect(S,m){const y=t.quality!=="low";if(l.uReflect.value=y?1:0,S.shadowMap.autoUpdate=!0,!y)return;S.getDrawingBufferSize(w);const R=t.quality==="high"?.5:.36,T=Math.max(64,Math.floor(w.x*R)),b=Math.max(64,Math.floor(w.y*R));(a.width!==T||a.height!==b)&&a.setSize(T,b),m.updateMatrixWorld(),m.getWorldDirection(_),x.position.set(m.position.x,-m.position.y,m.position.z),x.lookAt(d.set(m.position.x+_.x,-(m.position.y+_.y),m.position.z+_.z)),x.near=m.near,x.far=m.far,x.updateMatrixWorld(),x.projectionMatrix.copy(m.projectionMatrix),l.uMirror.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),l.uMirror.value.multiply(x.projectionMatrix).multiply(x.matrixWorldInverse),M.setFromNormalAndCoplanarPoint(E,d.set(0,.02,0)).applyMatrix4(x.matrixWorldInverse),p.set(M.normal.x,M.normal.y,M.normal.z,M.constant);const P=x.projectionMatrix.elements;v.set((Math.sign(p.x)+P[8])/P[0],(Math.sign(p.y)+P[9])/P[5],-1,(1+P[10])/P[14]),p.multiplyScalar(2/p.dot(v)),P[2]=p.x,P[6]=p.y,P[10]=p.z+1,P[14]=p.w,h.visible=!1,g.visible=!1,S.setRenderTarget(a),S.clear(),S.render(e,x),S.setRenderTarget(null),S.shadowMap.autoUpdate=!1,h.visible=!0,g.visible=!0}}}const Ws=330,fu=.42,H3=.7,is=.74,ia=.87,hu=.9,jg=345,ev=7;function G3(t){const e=new em,n=w3(t),i=P3(t,e),r=B3(t,e,i,n),s=y3(t,e,n),o=c3(t,e,n),a=D3(e,n.spot,t.quality==="low"?1600:4800),l=M3(e,n,a),u=S3(e,n),f=F3(e,n.spot),h=L3(t),c=U3(t,e,a,(ne,De)=>{ne==="rise"?h.rise():h.burst(De)}),g=O3(t),x=E3(t),{camera:w}=g,_=wy(n,{name:"Keeper",coat:2899544,sash:15260864,hat:"cap",aboard:[""]});_.group.position.copy(s.keeper),e.add(_.group);const d=Sy(n);d.position.set(ln.endX+ln.outX*.9-ln.outZ*-.75,Un,ln.endZ+ln.outZ*.9+ln.outX*-.75),e.add(d);let p="title",v=0,M=0,E=0,S=0,m=0,y=0,R=0,T="grove",b="asleep",P=0,U=0,I=0,V=!1,X=!1,W=!1,F=!1,N=0,D=null,k=[],Q=[],fe=0;const q=ne=>{Q.push(ne),Q.length>3&&Q.splice(1,1)},oe=ne=>{if(fe-=ne,fe>0||Q.length===0)return;const De=Q.shift()??"";fe=_t(1.4+De.length*.045,2.6,5),t.hud.say(De,fe+.6)},ce=b3(e,n,o,{say:(ne,De)=>q(`${ne}: ${De}`),carried:()=>{S+=1,h.carried()},hung:ne=>{const De=l.nextOn(ne);De&&p==="play"&&(l.light(De),m+=1,h.light(m))},step:()=>h.step()}),de=()=>Math.floor(S*100+m*50+(T==="market"?300:0)+(b==="called"?200:0)+Math.min(400,Math.floor(R)*10)),pe=()=>{p="title",v=Ws*.565,P=1,l.setAll(!0),ce.reset(),u.reset(),c.clear(),a.clear(),o.reset(),d.visible=!0},Ne=ne=>{l.last.lit||(l.light(l.last,ne),ne&&(m+=1,h.light(5)),p="closing",M=0,t.hud.objective(""),Q=[],fe=0,q(ne?"The last lantern is lit. Good night, harbour.":"The harbour master lights the last lantern. Good night, all."),h.finish(),u.release())},Je=()=>{p="ended",E=1,x.clear();const ne=Math.round(o.sailed);t.end({won:!0,title:"The last lantern is lit",reason:S+m===0?"You let the evening go by at your mooring, and the harbour lit itself around you.":`All ${l.total} lanterns are burning, and the bay is quiet. The ferry can rest until tomorrow.`,results:[{label:"Passengers carried",value:String(S)},{label:"Lanterns you lit",value:`${m} of ${l.total}`},{label:"Crate of oranges",value:T==="market"?"At the market":T==="aboard"?"Shared on deck":"Kept at the grove"},{label:"Lighthouse keeper",value:b==="called"?"Woken by your bell":"Woke by himself"},{label:"Fireworks watched",value:R<1?"From afar":`${Math.floor(R)} seconds`},{label:"Distance sailed",value:`${ne} m`}]})},He=ne=>{I>0||(I=.45,y+=1,o.ring(),h.bell(),ce.hail(),u.startle(),u.ripple(o.x,o.z,11,.55),!(Math.hypot(o.x-Sn.endX,o.z-Sn.endZ)>52)&&(U=4,b==="asleep"&&(ne>=fu?(b="called",h.horn(),Q=[],q("Keeper: I am up, I am up! Thank you, ferry. There, she is burning.")):q("Keeper: Good afternoon! Ring me again when the sun is down."))))},tt=ne=>{if(ne>=hu)return"Light the last lantern at Market Quay";if(ne>=is&&ne<ia)return qe()?"Watch the fireworks":"Stop in the middle of the bay";if(b==="asleep"&&ne>=fu)return"Ring the bell by the lighthouse";const De=ce.first;if(De)return`Take ${De.name} to ${De.to.title}`;if(T==="aboard")return"Bring the oranges to Market Quay";const ae=Rn.find(Ge=>ce.waitingAt(Ge)>0);return ae?`Someone is waving at ${ae.title}`:ne>.45?"Light the floating lanterns":"Drift a while"},qe=()=>Math.hypot(o.x,o.z)<36&&Math.abs(o.speed)<2.4,We=Rn.map(ne=>({id:ne.id,x:ne.endX+ne.outX*2,y:6.6,z:ne.endZ+ne.outZ*2,text:ne.title,note:"",now:!1}));We.push({id:"middle",x:0,y:1.5,z:0,text:"Middle of the bay",note:"Fireworks soon",now:!0});const At=ne=>{const De=ne>=hu?"quay":ne>=is&&ne<ia?"middle":"",ae=[];return Rn.forEach((Ge,Ee)=>{const Ce=We[Ee];if(o.near===Ge)return;const L=ce.boundFor(Ge),A=ce.waitingAt(Ge);Ce.now=L>0,Ce.note=L>0?L===1?"1 getting off":`${L} getting off`:A>0?`${A} waving`:"",Ge===Bt&&T==="aboard"&&(Ce.now=!0,Ce.note=L>0?Ce.note:"Oranges for here"),Ge===ln&&T==="grove"&&L===0&&(Ce.note=A>0?`${A} waving, 1 crate`:"1 crate to carry"),ce.aboard===0&&A>0&&(Ce.now=!0),Ge===Sn&&b==="asleep"&&ne>=fu&&(Ce.now=!0,Ce.note="Ring the bell here"),De&&(Ce.now=De===Ge.id),De==="quay"&&Ge===Bt&&(Ce.note="The last lantern"),ae.push(Ce)}),De==="middle"&&!qe()&&(We[4].note="The best view",ae.push(We[4])),ae},pt=new O,he=new O(Vi.x,0,Vi.z),ke=(ne,De)=>{pt.set(o.x,0,o.z),p==="title"&&pt.set(Bt.endX,0,Bt.endZ),i.update(ne,De,pt,w.position),r.update(ne);const ae=r.time,{night:Ge}=i;o.setLamp(.12+Ge*.88),l.update(ne,ae,Ge),ce.update(ne,ae,Ge,p==="play"&&De<.84),P+=((b!=="asleep"||p==="title"?1:0)-P)*Zt(.8,ne),s.update(ne,ae,Ge,P),u.update(ne,ae,Ge),f(ae,Ge),a.update(ne,t.hud.canvas.height),U=Math.max(0,U-ne),_.group.rotation.y=Math.atan2(o.x-s.keeper.x,o.z-s.keeper.z),_.pose(ae,U>0?1:0,0,Ge),t.audio.ctx.state==="running"&&h.update(ne,{speed:Math.abs(o.speed),night:Ge,quiet:p==="play"&&De>is&&De<ia})},st=ne=>{t.hud.meter("evening","Evening",ne),t.hud.counter("aboard","Aboard",`${ce.aboard}/4`),t.hud.counter("lanterns","Lanterns",`${l.lit}/${l.total}`)},Ke=(ne,De)=>{v+=ne;const ae=_t(v/Ws,0,1),{move:Ge,look:Ee}=De,Ce=o.moored;if(o.update(ne,Ge.x,Ge.y,r.time,Ce!==null&&(ce.busy||ce.boundFor(Ce)>0||ce.waitingAt(Ce)>0&&ce.aboard<4)),I=Math.max(0,I-ne),De.pressed("primary")&&He(ae),o.moored!==D&&(o.moored?h.arrive():h.castOff(),D=o.moored),D===ln&&T==="grove"&&!ce.busy)T="aboard",d.visible=!1,o.setCrate(!0),h.step(),q("A crate of oranges comes aboard, bound for Market Quay.");else if(D===Bt&&T==="aboard"&&!ce.busy){T="market",o.setCrate(!1),h.carried(),q("The oranges are ashore. The whole quay smells of them.");for(let ve=0;ve<2;ve+=1){const te=l.nextOn(Bt);te&&(l.light(te,o.lantern),m+=1)}h.light(3)}let L="";const A=ae>=hu&&!l.last.lit&&Math.hypot(o.x-l.last.x,o.z-l.last.z)<17,$=A?l.last:l.within(o.x,o.z,15);$&&(L=A?"Light the last lantern":"Light the lantern"),$&&De.pressed("use")&&(A?Ne(o.lantern):(l.light($,o.lantern),m+=1,h.light(m),u.ripple($.x,$.z,4,.5)));for(const ve of k)ae>=ve.at&&!ve.l.lit&&l.light(ve.l);!W&&ae>.34&&(W=!0,q("The sun is going. Pass close to a floating lantern to light it.")),b==="asleep"&&!F&&ae>fu+.015&&(F=!0,q("The lighthouse is still dark. The keeper must be dozing: ring your bell near the rock.")),b==="asleep"&&ae>=H3&&(b="himself",h.horn(),q("The keeper wakes and lights the lamp, yawning.")),!V&&ae>is-.035&&(V=!0,q("The fireworks are about to begin. The best view is from the middle of the bay.")),!X&&ae>=hu&&(X=!0,q("One lantern left: the big one at Market Quay. It has waited for you.")),v>7&&v-ne<=7&&D===Bt&&q(De.device==="touch"?"Drag the left side of the screen to cast off and steer. Drag the right side to look round.":"Push forward to cast off, and steer with left and right. Look round as you like."),v>26&&v-ne<=26&&q("Ease off near a jetty and the ferry ties itself up."),N=Math.max(0,N-ne),Math.hypot(o.x,o.z)>121&&N<=0&&(N=40,q("The tide leans on the bow and turns you toward home."));const le=ae>=is&&ae<ia,se=(ae-is)/(ia-is);c.update(ne,le?se>.86?1:yt(.25,.75,se):0),le&&qe()&&(R+=ne),oe(ne),ke(ne,ae),E=Math.max(E,Math.min(.95,v/jg*.95));const me=le&&(qe()||o.moored!==null);if(g.follow(ne,pt,o.heading,Math.abs(o.speed)+Math.abs(o.turning)*7,Ee.x,Ee.y,me?he:null),p!=="play"){x.clear();return}t.hud.objective(tt(ae)),st(ae),x.draw(ne,w,At(ae),L,De.device),v>=jg&&Ne()},mt=new O(l.last.x,l.last.y,l.last.z);let it=null;const $e=new Se,H=new Se,et=ne=>{if(r.reflect(ne,w),t.quality==="low"){ne.render(e,w);return}if(ne.getDrawingBufferSize($e),!it){const De=new bn($e.x,$e.y,{type:Tn,samples:t.quality==="high"?4:2});it=new Qb(ne,De),it.addPass(new jb(e,w)),it.addPass(new Po(new Se($e.x/2,$e.y/2),.42,.62,1)),it.addPass(new t3),H.copy($e)}H.equals($e)||(H.copy($e),it.setPixelRatio(1),it.setSize($e.x,$e.y)),it.render()};return pe(),g.drift(0),{scene:e,camera:w,render:et,start(){p="play",v=0,M=0,E=0,S=0,m=0,y=0,R=0,T="grove",b="asleep",P=0,U=0,I=0,V=!1,X=!1,W=!1,F=!1,N=0,Q=[],fe=0,d.visible=!0,o.reset(),D=o.moored,l.setAll(!1),ce.reset(),u.reset(),c.clear(),a.clear(),x.clear(),g.reset(o.heading),k=l.all.filter(ne=>ne.kind!=="last").map(ne=>({l:ne,at:ne.kind==="string"?yt(.56,.88,Math.random()):yt(.79,.895,Math.random())}))},update(ne,De){if(p==="closing"){M+=ne,v+=ne,o.update(ne,0,0,r.time),oe(ne),ke(ne,_t(v/Ws,0,1)),c.update(ne,0),g.close(ne,mt),x.clear(),st(_t(v/Ws,0,1)),E=Math.max(E,yt(.95,1,_t(M/ev,0,1))),M>=ev&&Je();return}Ke(ne,De)},idle(ne){(p==="play"||p==="closing")&&pe(),o.update(ne,0,0,r.time),ke(ne,p==="title"?v/Ws:1),c.update(ne,0),p==="title"?g.drift(ne):g.close(ne,mt)},snapshot:()=>({score:de(),progress:E,health:1,stats:{carried:S,aboard:ce.aboard,lanternsYouLit:m,lanternsBurning:l.lit,oranges:T==="market"?1:0,bellRings:y,keeperCalled:b==="called"?1:0,fireworksSeconds:Math.floor(R),sailed:Math.round(o.sailed),speed:Math.round(o.speed*10)/10,moored:o.moored?1:0,evening:Math.round(_t(v/Ws,0,1)*100)/100}})}}const V3={title:"Night Ferry",tagline:"One evening on a harbour of paper lanterns",briefing:"Pilot a small wooden ferry from late afternoon into night. Carry whoever waves, light the lanterns you pass, and stop when something is worth watching. The day ends when the last lantern is lit.",theme:{accent:"#ffb45c",ink:"#fff3dc",surface:"#1a1626"},actions:{primary:"Ring bell",use:"Light lantern"},setup:G3},W3=["primary","secondary","jump","dash","use"],tv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],nv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},du={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},X3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Zf=56,q3=.16;class Y3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Zf);this.stickVector={x:s/a*(l/Zf),y:-o/a*(l/Zf)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var c,g;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const x of n)du[x]&&a.add(du[x]);for(const x of this.tapped)du[x]&&a.add(du[x]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const x of l){if(!x||!x.connected)continue;const w=E=>Math.abs(x.axes[E]??0)>q3?x.axes[E]:0,_=w(0),d=w(1),p=w(2),v=w(3);let M=_!==0||d!==0||p!==0||v!==0;i+=_,r-=d,s+=p*2.6*e,o-=v*1.8*e;for(const[E,S]of Object.entries(X3))(c=x.buttons[Number(E)])!=null&&c.pressed&&(a.add(S),M=!0);(g=x.buttons[9])!=null&&g.pressed&&(u=!0),M&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const $3=[],Kf={items:$3},iv=Kf==null?void 0:Kf.items,gm=(Array.isArray(iv)?iv:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),Z3=new Set(gm.map(t=>t.id)),rv=gm.some(t=>t.kind==="coin"),pu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},K3={low:1,medium:1.5,high:2},J3={low:1e6,medium:16e5,high:16e5},Vd=new Set,Nn=t=>(t&&Vd.size<4e3&&Vd.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...Vd],writable:!1,configurable:!1});function be(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function Q3(t,e){var Me;await Jy();let n={...pu},i={},r=0;try{const B=JSON.parse(gn.loadSaved()||"{}");if(B&&typeof B=="object"){const J=B.settings||{};n={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):pu.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):pu.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:pu.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},B.store&&typeof B.store=="object"&&(i=B.store),typeof B.best=="number"&&Number.isFinite(B.best)&&(r=Math.max(0,Math.floor(B.best)))}}catch{}const s=()=>gn.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=be("canvas",{id:"toki-view",tabindex:0}),f=be("canvas",{id:"toki-hud-canvas"}),h=be("div",{class:"toki-objective"}),c=be("div",{class:"toki-meters"}),g=be("div",{class:"toki-counters"}),x=be("div",{class:"toki-say",role:"status"}),w=be("div",{class:"toki-crosshair",hidden:!0}),_=be("div",{class:"toki-say-room"},[x]),d=be("div",{id:"toki-hud"},[h,c,g,_,w]),p=be("div",{class:"toki-safe"}),v=be("div",{class:"toki-stick",hidden:!0},[be("div",{class:"toki-knob"})]),M=be("div",{class:"toki-touch-buttons",hidden:!0}),E=be("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>it()}),S=be("div",{id:"toki-screen",hidden:!0}),m=be("div",{id:"toki-shell"},[u,f,d,v,M,E,S,p]);m.style.setProperty("--accent",t.theme.accent),m.style.setProperty("--ink",t.theme.ink),m.style.setProperty("--surface",t.theme.surface),e.replaceChildren(m),document.title=t.title;const y=new qb({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});y.shadowMap.enabled=n.quality!=="low",y.shadowMap.type=Mx,y.toneMapping=Nc,y.info.autoReset=!1;let R=1,T=0,b=!1;const P=()=>{const B=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(J3[n.quality]/B),ue=Math.min(window.devicePixelRatio||1,K3[n.quality],J)*R;Math.abs(ue-y.getPixelRatio())>.01&&y.setPixelRatio(ue)};P();const U=new AudioContext,I=U.createGain(),V=U.createAnalyser();V.fftSize=512,I.gain.value=n.volume,I.connect(V),V.connect(U.destination);const X=new Float32Array(V.fftSize);let W=0;const F=new Map,N=new Map;let D=0,k=null,Q=!1;const fe=[],q=()=>{const B=m.getBoundingClientRect(),J=e.clientWidth||1,ue=e.clientHeight||1,Y=oi=>{const gi=oi.getBoundingClientRect();return gi.width<1||gi.height<1?null:Object.freeze({left:Math.floor(gi.left-B.left),top:Math.floor(gi.top-B.top),right:Math.ceil(gi.right-B.left),bottom:Math.ceil(gi.bottom-B.top)})},ge=window.getComputedStyle(p),Ue=oi=>Math.max(0,Math.round(parseFloat(oi)||0)),ye=Object.freeze({top:Ue(ge.paddingTop),right:Ue(ge.paddingRight),bottom:Ue(ge.paddingBottom),left:Ue(ge.paddingLeft)}),Qe=window.getComputedStyle(m).getPropertyValue("--toki-shape").trim(),St=Y(h),Nt=Y(c),Vt=Y(g),Pn=Y(_),qn=Y(M),Ki=Y(E);let Ii=ye.left,Wt=ye.top,Yn=J-ye.right,mi=ue-ye.bottom;for(const oi of[St,Ki,Vt,Nt,Pn])oi&&(oi.top+oi.bottom<ue?Wt=Math.max(Wt,oi.bottom):mi=Math.min(mi,oi.top));return qn&&qn.top<mi&&qn.bottom>Wt&&((qn.left-Ii)*(mi-Wt)>=(Yn-Ii)*(qn.top-Wt)?Yn=Math.min(Yn,qn.left):mi=qn.top),Yn=Math.max(Ii,Yn),mi=Math.max(Wt,mi),Object.freeze({width:J,height:ue,shape:Qe==="upright"||Qe==="short"?Qe:"wide",touch:!E.hidden,inset:ye,objective:St,meters:Nt,counters:Vt,say:Pn,actions:qn,pause:Ki,free:Object.freeze({left:Ii,top:Wt,right:Yn,bottom:mi})})},oe={layout(){return k??(k=q())},onLayout(B){typeof B=="function"&&fe.length<8&&fe.push(B)},objective(B){h.textContent!==B&&(k=null),h.textContent=Nn(B),h.hidden=!B},meter(B,J,ue){let Y=F.get(B);if(ue===null){Y==null||Y.row.remove(),F.delete(B),k=null;return}if(!Y){k=null;const ge=be("div",{class:"toki-meter-fill"}),Ue=be("div",{class:"toki-meter"},[be("span",{text:Nn(J)}),be("div",{class:"toki-meter-track"},[ge])]);c.append(Ue),Y={row:Ue,fill:ge},F.set(B,Y)}Y.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ue))*100)}%`},counter(B,J,ue){let Y=N.get(B);if(ue===null){Y==null||Y.row.remove(),N.delete(B),k=null;return}if(!Y){k=null;const ge=be("strong"),Ue=be("div",{class:"toki-counter"},[be("span",{text:Nn(J)}),ge]);g.append(Ue),Y={row:Ue,value:ge},N.set(B,Y)}Y.value.textContent!==ue&&((Y.value.textContent||"").length!==ue.length&&(k=null),Y.value.textContent=Nn(ue))},say(B,J=4){x.textContent=Nn(B),x.hidden=!B,k=null,window.clearTimeout(D),B&&(D=window.setTimeout(()=>{x.hidden=!0,k=null},J*1e3))},crosshair(B){w.hidden=!B},canvas:f},ce=()=>{var B;oe.objective("");for(const J of[...F.keys()])oe.meter(J,"",null);for(const J of[...N.keys()])oe.counter(J,"",null);oe.say(""),oe.crosshair(!1),(B=f.getContext("2d"))==null||B.clearRect(0,0,f.width,f.height)};let de=a?"preview":"title",pe=!1,Ne={title:"",reason:"",results:[],newBest:!1};const Je=(B,J)=>typeof B=="string"||typeof B=="number"?String(B).replace(/\s+/g," ").trim().slice(0,J):"",He={renderer:y,audio:{ctx:U,out:I},hud:oe,owns:B=>Z3.has(B)&&gn.owns(B),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(B,J){const ue=document.createElement("canvas");return ue.width=Math.max(1,Math.min(4096,Math.floor(B))),ue.height=Math.max(1,Math.min(4096,Math.floor(J))),ue},end(B){if(de!=="playing")return;de="ended",pe=!!(B!=null&&B.won),qe.releaseAll(),pt();const J=Math.max(0,Math.floor(he.snapshot().score||0)),ue=(Array.isArray(B==null?void 0:B.results)?B.results:[]).slice(0,6).map(ge=>({label:Je(ge==null?void 0:ge.label,24),value:Je(ge==null?void 0:ge.value,24)})).filter(ge=>ge.label&&ge.value),Y=J>r;Y&&(r=J,s()),Ne={title:Je(B==null?void 0:B.title,40),reason:Je(B==null?void 0:B.reason,160),results:ue,newBest:Y},gn.gameOver(J,pe),le("ended")},store:{get:B=>i[B],set(B,J){B.length>32||Object.keys(i).length>=16&&!(B in i)||(i[B]=typeof J=="string"?J.slice(0,120):J,s())}}};if(a){const B=(o.get("preview")||"").split(",").filter(Boolean);gn.setOwnedForPreview(B),d.hidden=!0;const J=new em;J.background=new Le(1645345),J.add(new oy(14673663,2105898,1.1));const ue=new Od(16777215,2.4);ue.position.set(3,5,4),ue.castShadow=!0,J.add(ue);const Y=new Od(10467327,1.2);Y.position.set(-4,2,-3),J.add(Y);const ge=new vt(new Uc(1.6,48),new cs({color:2369070,roughness:.9}));ge.rotation.x=-Math.PI/2,ge.receiveShadow=!0,J.add(ge);const Ue=t.preview?t.preview(He,B):new wn,ye=new Zr().setFromObject(Ue),Qe=ye.getSize(new O),St=ye.getCenter(new O),Nt=1.5/Math.max(Qe.x,Qe.y,Qe.z,.001),Vt=new wn;Ue.position.sub(St),Vt.add(Ue),Vt.scale.setScalar(Nt),Vt.position.y=Qe.y*Nt/2+.02,J.add(Vt);const Pn=new Hn(38,1,.1,50);Pn.position.set(2.1,1.5,2.6),Pn.lookAt(0,.7,0);const qn=()=>{const Wt=e.clientWidth||1,Yn=e.clientHeight||1;y.setSize(Wt,Yn,!1),Pn.aspect=Wt/Yn,Pn.updateProjectionMatrix()};new ResizeObserver(qn).observe(e),qn();let Ki=0;const Ii=Wt=>{l||(Vt.rotation.y=Wt*6e-4),y.info.reset(),y.render(J,Pn),Ki+=1,gn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Ki,runSeconds:0,fps:0,triangles:y.info.render.triangles,drawCalls:y.info.render.calls,shadows:!0,look:vu,audioPeak:0,camera:[Pn.position.x,Pn.position.y,Pn.position.z],yaw:0,pitch:0,device:"keyboard"}),Ki===3&&gn.ready(),window.requestAnimationFrame(Ii)};window.requestAnimationFrame(Ii);return}const tt=W3.filter(B=>typeof t.actions[B]=="string"),qe=new Y3({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{de==="playing"?it():de==="paused"&&ne==="pause"&&$e()},onTouch:()=>{De=!0,ae()},onStick:B=>{v.hidden=!B,B&&(v.style.left=`${B.x}px`,v.style.top=`${B.y}px`,v.firstElementChild.style.transform=`translate(${B.dx}px, ${B.dy}px)`)}});for(const B of tt){const J=be("button",{type:"button",class:`toki-touch toki-touch-${B}`,text:Nn(t.actions[B])}),ue=Y=>ge=>{ge.preventDefault(),qe.setTouchAction(B,Y)};J.addEventListener("pointerdown",ue(!0));for(const Y of["pointerup","pointercancel","pointerleave"])J.addEventListener(Y,ue(!1));M.append(J)}let We=!1;const At=()=>{var B;if(qe.device==="keyboard")try{const J=u.requestPointerLock();(B=J==null?void 0:J.catch)==null||B.call(J,()=>{})}catch{}},pt=()=>{document.pointerLockElement&&document.exitPointerLock(),We=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?We=!0:We&&de==="playing"&&(We=!1,it())}),document.addEventListener("visibilitychange",()=>{document.hidden&&de==="playing"&&it()}),u.addEventListener("pointerdown",B=>{window.focus(),de==="playing"&&B.pointerType==="mouse"&&At()});const he=t.setup(He),ke={};for(const B of t.options||[])ke[B.id]=((Me=B.choices[0])==null?void 0:Me.id)??"";let st=0,Ke=0;const mt=()=>{ce(),qe.releaseAll(),he.start({...ke}),st=0,Ke=0,W=0,de="playing",le(null),U.resume(),gn.gameplayStart(),At(),b=!1,T=0},it=()=>{de==="playing"&&(de="paused",qe.releaseAll(),pt(),U.suspend(),le("pause"))},$e=()=>{de==="paused"&&(de="playing",le(null),U.resume(),At())},H=()=>{ce(),de="title",U.resume(),le("title")};gn.onPause(()=>it()),gn.onContinue(()=>{de!=="ended"||pe||!rv||!he.resume||(qe.releaseAll(),he.resume(),de="playing",le(null),U.resume())}),window.addEventListener("keydown",B=>{B.code!=="Enter"||B.repeat||ne!=="title"&&ne!=="ended"&&ne!=="pause"||(B.preventDefault(),ne==="pause"?$e():mt())});const et=B=>{var J;B&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&B.focus({preventScroll:!0})};let ne=null,De=!1;function ae(){const B=De&&ne===null;M.hidden===B&&(k=null,Q=!0),M.hidden=!B,E.hidden=!B}let Ge="title";const Ee=(B,J,ue,Y=!1)=>be("button",{id:B,type:"button",class:Y?"toki-button toki-primary":"toki-button",text:J,onclick:ue}),Ce=(B,J,ue,Y)=>be("div",{class:"toki-field"},[be("span",{class:"toki-label",text:B}),be("div",{class:"toki-segmented",role:"group","aria-label":B},J.map(ge=>be("button",{type:"button",class:"toki-segment","aria-pressed":String(ue()===ge.id),text:ge.label,onclick:()=>{Y(ge.id),le(ne)}})))]),L=(B,J,ue,Y,ge,Ue)=>{const ye=be("input",{type:"range",min:J,max:ue,step:Y,value:ge,"aria-label":B,oninput:()=>{Ue(Number(ye.value)),s()}});return be("label",{class:"toki-field"},[be("span",{class:"toki-label",text:B}),ye])},A=(B,J,ue)=>{const Y=be("input",{type:"checkbox","aria-label":B,oninput:()=>{ue(Y.checked),s()}});return Y.checked=J,be("label",{class:"toki-field toki-toggle"},[be("span",{class:"toki-label",text:B}),Y])},$=()=>gm.length>0&&gn.hasStore()?Ee("toki-store","Store",()=>gn.openStore()):null;function le(B){if(ne=B,ae(),S.hidden=B===null,S.dataset.screen=B??"",d.hidden=de!=="playing"&&de!=="paused",k=null,B===null){S.replaceChildren(),et(u);return}let J;if(B==="title")J=be("div",{class:"toki-panel toki-title"},[be("h1",{text:Nn(t.title)}),be("p",{class:"toki-tagline",text:Nn(t.tagline)}),be("p",{class:"toki-briefing",text:Nn(t.briefing)}),...(t.options||[]).map(ue=>Ce(Nn(ue.label),ue.choices.map(Y=>({id:Y.id,label:Nn(Y.label)})),()=>ke[ue.id],Y=>{ke[ue.id]=Y})),be("div",{class:"toki-row"},[Ee("toki-play","Play",mt,!0),$(),Ee("toki-settings","Settings",()=>{Ge="title",le("settings")}),Ee("toki-controls","Controls",()=>{Ge="title",le("controls")})])]);else if(B==="pause")J=be("div",{class:"toki-panel"},[be("h2",{text:"Paused"}),be("div",{class:"toki-column"},[Ee("toki-resume","Resume",$e,!0),$(),Ee("toki-settings","Settings",()=>{Ge="pause",le("settings")}),Ee("toki-controls","Controls",()=>{Ge="pause",le("controls")}),Ee("toki-restart","Restart",mt),Ee("toki-title","Quit to title",H)])]);else if(B==="ended"){const ue=Math.max(0,Math.floor(he.snapshot().score||0)),Y=ge=>ge.toLocaleString("en-US");J=be("div",{class:`toki-panel toki-ended ${pe?"toki-won":"toki-lost"}`},[be("p",{class:"toki-tagline",text:pe?"Run complete":"Run over"}),be("h2",{text:Nn(Ne.title)||(pe?"You made it":"Not this time")}),Ne.reason?be("p",{class:"toki-briefing",text:Nn(Ne.reason)}):null,be("div",{class:"toki-scoreline"},[be("div",{class:"toki-score"},[be("span",{class:"toki-label",text:"Score"}),be("strong",{text:Y(ue)})]),be("div",{class:"toki-score toki-best"},[be("span",{class:"toki-label",text:Ne.newBest?"New best":"Best"}),be("strong",{text:Y(Math.max(r,ue))})])]),Ne.results.length?be("dl",{class:"toki-results"},Ne.results.flatMap(ge=>[be("dt",{text:Nn(ge.label)}),be("dd",{text:Nn(ge.value)})])):null,be("div",{class:"toki-row"},[Ee("toki-again","Play again",mt,!0),!pe&&rv&&he.resume&&gn.hasContinue()?Ee("toki-continue","Continue",()=>gn.offerContinue()):null,$(),Ee("toki-title","Title",H)])])}else if(B==="settings")J=be("div",{class:"toki-panel"},[be("h2",{text:"Settings"}),L("Volume",0,1,.05,n.volume,ue=>{n.volume=ue,I.gain.value=ue}),L("Look sensitivity",.2,3,.1,n.sensitivity,ue=>{n.sensitivity=ue}),A("Invert look up and down",n.invertY,ue=>{n.invertY=ue}),Ce("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,ue=>{n.quality=ue,y.shadowMap.enabled=ue!=="low",R=1,b=!1,T=0,P(),s()}),A("Reduce motion",n.reducedMotion,ue=>{n.reducedMotion=ue}),be("div",{class:"toki-row"},[Ee("toki-back","Back",()=>le(Ge),!0)])]);else{const ue=[["Move",tv[0][1],"Left stick"],["Look",tv[1][1],"Right stick"],...tt.map(Y=>[t.actions[Y],nv[Y].keyboard,nv[Y].controller]),["Pause","Esc or P","Start"]];J=be("div",{class:"toki-panel"},[be("h2",{text:"Controls"}),be("table",{class:"toki-table"},[be("thead",{},[be("tr",{},[be("th",{text:""}),be("th",{text:"Keyboard and mouse"}),be("th",{text:"Controller"})])]),be("tbody",{},ue.map(([Y,ge,Ue])=>be("tr",{},[be("th",{text:Y}),be("td",{text:ge}),be("td",{text:Ue})])))]),be("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),be("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),be("div",{class:"toki-row"},[Ee("toki-back","Back",()=>le(Ge),!0)])])}S.replaceChildren(J),S.scrollTop=0,et(J.querySelector(".toki-primary"))}const se=()=>{var ue;const B=e.clientWidth||1,J=e.clientHeight||1;P(),y.setSize(B,J,!1),he.camera.aspect=B/J,he.camera.updateProjectionMatrix(),f.width=B,f.height=J,k=null,Q=!0,(ue=he.resize)==null||ue.call(he,B,J)};new ResizeObserver(se).observe(e),se();const me=new O,ve=new O;let te=vu;const ie=()=>{const B=he.scene,J={...vu,environment:B.environment!==null,fog:B.fog!==null,post:typeof he.render=="function"};return B.traverseVisible(ue=>{if(ue instanceof zc){J.lights+=1,ue.castShadow&&(J.shadowLights+=1);return}if(!(ue instanceof vt))return;J.meshes+=1,ue.castShadow&&(J.casters+=1);const Y=Array.isArray(ue.material)?ue.material[0]:ue.material;Y&&(Y instanceof cs?(J.lit+=1,(Y.map||Y.bumpMap||Y.normalMap||Y.roughnessMap)&&(J.textured+=1),(Y.bumpMap||Y.normalMap)&&(J.relief+=1),(J.environment||Y.envMap)&&(J.reflecting+=1)):Y instanceof sy||Y instanceof Xw||Y instanceof vg?(J.lit+=1,(Y.map||Y.bumpMap||Y.normalMap)&&(J.textured+=1),(Y.bumpMap||Y.normalMap)&&(J.relief+=1),!(Y instanceof vg)&&Y.envMap&&(J.reflecting+=1)):Y instanceof ol?J.unlit+=1:J.custom+=1)}),J},_e=[];let z=performance.now(),re=0,ee=0;const we=B=>{var St;const J=(B-z)/1e3;z=B;const ue=Math.min(Math.max(J,0),1/20);if(ee+=1,Q){Q=!1;const Nt=oe.layout();for(const Vt of fe)Vt(Nt)}de==="playing"?(qe.beginFrame(ue),he.update(ue,qe),st+=1,Ke+=ue):(de==="title"||de==="ended")&&((St=he.idle)==null||St.call(he,ue)),y.info.reset(),he.render?he.render(y):y.render(he.scene,he.camera);const Y=J>.25;de!=="paused"&&!Y&&(_e.push(J),_e.length>90&&_e.shift());const ge=_e.reduce((Nt,Vt)=>Nt+Vt,0)/Math.max(1,_e.length),Ue=ge>0?1/ge:0;if(ee%6===0&&U.state==="running"){V.getFloatTimeDomainData(X);let Nt=0;for(let Vt=0;Vt<X.length;Vt+=1)Nt+=X[Vt]*X[Vt];W=Math.max(W,Math.sqrt(Nt/X.length))}if(Y)re=0;else if(de!=="paused"&&_e.length>=45&&!b){if(T>0)Ue<T*1.1&&(b=!0,R=1,P(),_e.length=0),T=0,re=0;else if(re=Ue<50?re+J:0,re>1.5&&R>.5){const Nt=R===1;Nt&&(T=Ue),R=Math.max(.5,R*(Nt?.7:.85)),P(),re=0,_e.length=0}}(ee===2||ee%60===0)&&(te=ie());const ye=he.snapshot();he.camera.getWorldPosition(ve),he.camera.getWorldDirection(me);const Qe={phase:de,score:Math.max(0,Math.floor(ye.score||0)),progress:Math.min(1,Math.max(0,ye.progress||0)),health:Math.min(1,Math.max(0,ye.health??1)),stats:ye.stats||{},tick:st,runSeconds:Ke,fps:Ue,triangles:y.info.render.triangles,drawCalls:y.info.render.calls,shadows:y.shadowMap.enabled,look:te,audioPeak:W,camera:[ve.x,ve.y,ve.z],yaw:Math.atan2(me.x,me.z),pitch:Math.asin(Math.max(-1,Math.min(1,me.y))),device:qe.device};gn.report(Qe),ee===2&&gn.ready(),window.requestAnimationFrame(we)};le("title"),window.requestAnimationFrame(we)}function j3(){const t=da.useRef(null),e=da.useRef(!1);return da.useEffect(()=>{e.current||!t.current||(e.current=!0,Q3(V3,t.current))},[]),gv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}yx(document.getElementById("root")).render(gv.jsx(j3,{}));
