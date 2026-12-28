(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Nv={exports:{}},Ru={},Dv={exports:{}},st={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fl=Symbol.for("react.element"),n1=Symbol.for("react.portal"),i1=Symbol.for("react.fragment"),r1=Symbol.for("react.strict_mode"),s1=Symbol.for("react.profiler"),o1=Symbol.for("react.provider"),a1=Symbol.for("react.context"),l1=Symbol.for("react.forward_ref"),c1=Symbol.for("react.suspense"),u1=Symbol.for("react.memo"),f1=Symbol.for("react.lazy"),Wm=Symbol.iterator;function h1(n){return n===null||typeof n!="object"?null:(n=Wm&&n[Wm]||n["@@iterator"],typeof n=="function"?n:null)}var Uv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Fv=Object.assign,Ov={};function ko(n,e,t){this.props=n,this.context=e,this.refs=Ov,this.updater=t||Uv}ko.prototype.isReactComponent={};ko.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ko.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function zv(){}zv.prototype=ko.prototype;function ap(n,e,t){this.props=n,this.context=e,this.refs=Ov,this.updater=t||Uv}var lp=ap.prototype=new zv;lp.constructor=ap;Fv(lp,ko.prototype);lp.isPureReactComponent=!0;var Xm=Array.isArray,kv=Object.prototype.hasOwnProperty,cp={current:null},Bv={key:!0,ref:!0,__self:!0,__source:!0};function Hv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)kv.call(e,i)&&!Bv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:fl,type:n,key:s,ref:o,props:r,_owner:cp.current}}function d1(n,e){return{$$typeof:fl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function up(n){return typeof n=="object"&&n!==null&&n.$$typeof===fl}function p1(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var qm=/\/+/g;function ju(n,e){return typeof n=="object"&&n!==null&&n.key!=null?p1(""+n.key):e.toString(36)}function Ac(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case fl:case n1:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+ju(o,0):i,Xm(r)?(t="",n!=null&&(t=n.replace(qm,"$&/")+"/"),Ac(r,e,t,"",function(c){return c})):r!=null&&(up(r)&&(r=d1(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(qm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Xm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+ju(s,a);o+=Ac(s,e,t,l,r)}else if(l=h1(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+ju(s,a++),o+=Ac(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Ml(n,e,t){if(n==null)return n;var i=[],r=0;return Ac(n,i,"","",function(s){return e.call(t,s,r++)}),i}function m1(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Vn={current:null},bc={transition:null},g1={ReactCurrentDispatcher:Vn,ReactCurrentBatchConfig:bc,ReactCurrentOwner:cp};function Gv(){throw Error("act(...) is not supported in production builds of React.")}st.Children={map:Ml,forEach:function(n,e,t){Ml(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Ml(n,function(){e++}),e},toArray:function(n){return Ml(n,function(e){return e})||[]},only:function(n){if(!up(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};st.Component=ko;st.Fragment=i1;st.Profiler=s1;st.PureComponent=ap;st.StrictMode=r1;st.Suspense=c1;st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=g1;st.act=Gv;st.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Fv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=cp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)kv.call(e,l)&&!Bv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:fl,type:n.type,key:r,ref:s,props:i,_owner:o}};st.createContext=function(n){return n={$$typeof:a1,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:o1,_context:n},n.Consumer=n};st.createElement=Hv;st.createFactory=function(n){var e=Hv.bind(null,n);return e.type=n,e};st.createRef=function(){return{current:null}};st.forwardRef=function(n){return{$$typeof:l1,render:n}};st.isValidElement=up;st.lazy=function(n){return{$$typeof:f1,_payload:{_status:-1,_result:n},_init:m1}};st.memo=function(n,e){return{$$typeof:u1,type:n,compare:e===void 0?null:e}};st.startTransition=function(n){var e=bc.transition;bc.transition={};try{n()}finally{bc.transition=e}};st.unstable_act=Gv;st.useCallback=function(n,e){return Vn.current.useCallback(n,e)};st.useContext=function(n){return Vn.current.useContext(n)};st.useDebugValue=function(){};st.useDeferredValue=function(n){return Vn.current.useDeferredValue(n)};st.useEffect=function(n,e){return Vn.current.useEffect(n,e)};st.useId=function(){return Vn.current.useId()};st.useImperativeHandle=function(n,e,t){return Vn.current.useImperativeHandle(n,e,t)};st.useInsertionEffect=function(n,e){return Vn.current.useInsertionEffect(n,e)};st.useLayoutEffect=function(n,e){return Vn.current.useLayoutEffect(n,e)};st.useMemo=function(n,e){return Vn.current.useMemo(n,e)};st.useReducer=function(n,e,t){return Vn.current.useReducer(n,e,t)};st.useRef=function(n){return Vn.current.useRef(n)};st.useState=function(n){return Vn.current.useState(n)};st.useSyncExternalStore=function(n,e,t){return Vn.current.useSyncExternalStore(n,e,t)};st.useTransition=function(){return Vn.current.useTransition()};st.version="18.3.1";Dv.exports=st;var wa=Dv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v1=wa,x1=Symbol.for("react.element"),_1=Symbol.for("react.fragment"),y1=Object.prototype.hasOwnProperty,M1=v1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,S1={key:!0,ref:!0,__self:!0,__source:!0};function Vv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)y1.call(e,i)&&!S1.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:x1,type:n,key:s,ref:o,props:r,_owner:M1.current}}Ru.Fragment=_1;Ru.jsx=Vv;Ru.jsxs=Vv;Nv.exports=Ru;var Wv=Nv.exports;const Rc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},w1="arcade-sdk",E1="arcade-host",Xv=2,fh=/^[a-z][a-z0-9-]{1,23}$/,qv=4096;let Cc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Rc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Ym=!1,hh=new Set,dh="",ph=null,Ea=!1,mh=null,pa=!1,Pc="",ma=null;function fs(n){window.parent!==window&&window.parent.postMessage({ns:w1,v:Xv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==E1||e.v!==Xv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(hh=new Set(e.owned.filter(t=>typeof t=="string"&&fh.test(t))),typeof e.saved=="string"&&e.saved.length<=qv&&(dh=e.saved),pa=e.store===!0,Pc=typeof e.coin=="string"&&fh.test(e.coin)?e.coin:"",ma==null||ma(),ma=null):e.type==="continue"&&Ea&&ph?(Ea=!1,ph()):e.type==="pause"&&mh&&mh())});function T1(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);ma=()=>{window.clearTimeout(t),e()},fs({type:"hello"})})}const En={ready(){Ym||(Ym=!0,fs({type:"ready"}))},gameplayStart(){Ea=!1,fs({type:"gameplayStart"})},gameOver(n,e){Ea=!e,fs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Cc=n},owns(n){return hh.has(n)},setOwnedForPreview(n){hh=new Set(n.filter(e=>fh.test(e)))},onContinue(n){ph=n},onPause(n){mh=n},hasStore(){return pa},hasContinue(){return pa&&Pc!==""},openStore(){pa&&fs({type:"store"})},offerContinue(){pa&&Pc&&Ea&&fs({type:"store",item:Pc})},loadSaved(){return dh},save(n){n.length>qv||(dh=n,fs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Cc,stats:{...Cc.stats},camera:[...Cc.camera]}),writable:!1,configurable:!1});var Yv={exports:{}},ai={},$v={exports:{}},Zv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(F,B){var U=F.length;F.push(B);e:for(;0<U;){var z=U-1>>>1,V=F[z];if(0<r(V,B))F[z]=B,F[U]=V,U=z;else break e}}function t(F){return F.length===0?null:F[0]}function i(F){if(F.length===0)return null;var B=F[0],U=F.pop();if(U!==B){F[0]=U;e:for(var z=0,V=F.length,ie=V>>>1;z<ie;){var K=2*(z+1)-1,ee=F[K],fe=K+1,pe=F[fe];if(0>r(ee,U))fe<V&&0>r(pe,ee)?(F[z]=pe,F[fe]=U,z=fe):(F[z]=ee,F[K]=U,z=K);else if(fe<V&&0>r(pe,U))F[z]=pe,F[fe]=U,z=fe;else break e}}return B}function r(F,B){var U=F.sortIndex-B.sortIndex;return U!==0?U:F.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],f=1,d=null,u=3,m=!1,y=!1,S=!1,_=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,h=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(F){for(var B=t(c);B!==null;){if(B.callback===null)i(c);else if(B.startTime<=F)i(c),B.sortIndex=B.expirationTime,e(l,B);else break;B=t(c)}}function M(F){if(S=!1,x(F),!y)if(t(l)!==null)y=!0,W(T);else{var B=t(c);B!==null&&O(M,B.startTime-F)}}function T(F,B){y=!1,S&&(S=!1,p(v),v=-1),m=!0;var U=u;try{for(x(B),d=t(l);d!==null&&(!(d.expirationTime>B)||F&&!R());){var z=d.callback;if(typeof z=="function"){d.callback=null,u=d.priorityLevel;var V=z(d.expirationTime<=B);B=n.unstable_now(),typeof V=="function"?d.callback=V:d===t(l)&&i(l),x(B)}else i(l);d=t(l)}if(d!==null)var ie=!0;else{var K=t(c);K!==null&&O(M,K.startTime-B),ie=!1}return ie}finally{d=null,u=U,m=!1}}var E=!1,g=null,v=-1,A=5,b=-1;function R(){return!(n.unstable_now()-b<A)}function w(){if(g!==null){var F=n.unstable_now();b=F;var B=!0;try{B=g(!0,F)}finally{B?I():(E=!1,g=null)}}else E=!1}var I;if(typeof h=="function")I=function(){h(w)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,k=L.port2;L.port1.onmessage=w,I=function(){k.postMessage(null)}}else I=function(){_(w,0)};function W(F){g=F,E||(E=!0,I())}function O(F,B){v=_(function(){F(n.unstable_now())},B)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(F){F.callback=null},n.unstable_continueExecution=function(){y||m||(y=!0,W(T))},n.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<F?Math.floor(1e3/F):5},n.unstable_getCurrentPriorityLevel=function(){return u},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(F){switch(u){case 1:case 2:case 3:var B=3;break;default:B=u}var U=u;u=B;try{return F()}finally{u=U}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(F,B){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var U=u;u=F;try{return B()}finally{u=U}},n.unstable_scheduleCallback=function(F,B,U){var z=n.unstable_now();switch(typeof U=="object"&&U!==null?(U=U.delay,U=typeof U=="number"&&0<U?z+U:z):U=z,F){case 1:var V=-1;break;case 2:V=250;break;case 5:V=1073741823;break;case 4:V=1e4;break;default:V=5e3}return V=U+V,F={id:f++,callback:B,priorityLevel:F,startTime:U,expirationTime:V,sortIndex:-1},U>z?(F.sortIndex=U,e(c,F),t(l)===null&&F===t(c)&&(S?(p(v),v=-1):S=!0,O(M,U-z))):(F.sortIndex=V,e(l,F),y||m||(y=!0,W(T))),F},n.unstable_shouldYield=R,n.unstable_wrapCallback=function(F){var B=u;return function(){var U=u;u=B;try{return F.apply(this,arguments)}finally{u=U}}}})(Zv);$v.exports=Zv;var A1=$v.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b1=wa,si=A1;function ye(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Kv=new Set,za={};function Ls(n,e){To(n,e),To(n+"Capture",e)}function To(n,e){for(za[n]=e,n=0;n<e.length;n++)Kv.add(e[n])}var vr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),gh=Object.prototype.hasOwnProperty,R1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,$m={},Zm={};function C1(n){return gh.call(Zm,n)?!0:gh.call($m,n)?!1:R1.test(n)?Zm[n]=!0:($m[n]=!0,!1)}function P1(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function L1(n,e,t,i){if(e===null||typeof e>"u"||P1(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Wn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var yn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){yn[n]=new Wn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];yn[e]=new Wn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){yn[n]=new Wn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){yn[n]=new Wn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){yn[n]=new Wn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){yn[n]=new Wn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){yn[n]=new Wn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){yn[n]=new Wn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){yn[n]=new Wn(n,5,!1,n.toLowerCase(),null,!1,!1)});var fp=/[\-:]([a-z])/g;function hp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(fp,hp);yn[e]=new Wn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(fp,hp);yn[e]=new Wn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(fp,hp);yn[e]=new Wn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){yn[n]=new Wn(n,1,!1,n.toLowerCase(),null,!1,!1)});yn.xlinkHref=new Wn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){yn[n]=new Wn(n,1,!1,n.toLowerCase(),null,!0,!0)});function dp(n,e,t,i){var r=yn.hasOwnProperty(e)?yn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(L1(e,t,r,i)&&(t=null),i||r===null?C1(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Mr=b1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Sl=Symbol.for("react.element"),to=Symbol.for("react.portal"),no=Symbol.for("react.fragment"),pp=Symbol.for("react.strict_mode"),vh=Symbol.for("react.profiler"),Jv=Symbol.for("react.provider"),Qv=Symbol.for("react.context"),mp=Symbol.for("react.forward_ref"),xh=Symbol.for("react.suspense"),_h=Symbol.for("react.suspense_list"),gp=Symbol.for("react.memo"),Pr=Symbol.for("react.lazy"),jv=Symbol.for("react.offscreen"),Km=Symbol.iterator;function Zo(n){return n===null||typeof n!="object"?null:(n=Km&&n[Km]||n["@@iterator"],typeof n=="function"?n:null)}var Wt=Object.assign,ef;function ga(n){if(ef===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);ef=e&&e[1]||""}return`
`+ef+n}var tf=!1;function nf(n,e){if(!n||tf)return"";tf=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{tf=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?ga(n):""}function I1(n){switch(n.tag){case 5:return ga(n.type);case 16:return ga("Lazy");case 13:return ga("Suspense");case 19:return ga("SuspenseList");case 0:case 2:case 15:return n=nf(n.type,!1),n;case 11:return n=nf(n.type.render,!1),n;case 1:return n=nf(n.type,!0),n;default:return""}}function yh(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case no:return"Fragment";case to:return"Portal";case vh:return"Profiler";case pp:return"StrictMode";case xh:return"Suspense";case _h:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Qv:return(n.displayName||"Context")+".Consumer";case Jv:return(n._context.displayName||"Context")+".Provider";case mp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case gp:return e=n.displayName||null,e!==null?e:yh(n.type)||"Memo";case Pr:e=n._payload,n=n._init;try{return yh(n(e))}catch{}}return null}function N1(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return yh(e);case 8:return e===pp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Yr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ex(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function D1(n){var e=ex(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function wl(n){n._valueTracker||(n._valueTracker=D1(n))}function tx(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=ex(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Kc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Mh(n,e){var t=e.checked;return Wt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Jm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Yr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function nx(n,e){e=e.checked,e!=null&&dp(n,"checked",e,!1)}function Sh(n,e){nx(n,e);var t=Yr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?wh(n,e.type,t):e.hasOwnProperty("defaultValue")&&wh(n,e.type,Yr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Qm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function wh(n,e,t){(e!=="number"||Kc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var va=Array.isArray;function go(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Yr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Eh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ye(91));return Wt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function jm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ye(92));if(va(t)){if(1<t.length)throw Error(ye(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Yr(t)}}function ix(n,e){var t=Yr(e.value),i=Yr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function e0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function rx(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Th(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?rx(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var El,sx=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(El=El||document.createElement("div"),El.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=El.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function ka(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ta={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},U1=["Webkit","ms","Moz","O"];Object.keys(Ta).forEach(function(n){U1.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ta[e]=Ta[n]})});function ox(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ta.hasOwnProperty(n)&&Ta[n]?(""+e).trim():e+"px"}function ax(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=ox(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var F1=Wt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ah(n,e){if(e){if(F1[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ye(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ye(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ye(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ye(62))}}function bh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Rh=null;function vp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ch=null,vo=null,xo=null;function t0(n){if(n=pl(n)){if(typeof Ch!="function")throw Error(ye(280));var e=n.stateNode;e&&(e=Nu(e),Ch(n.stateNode,n.type,e))}}function lx(n){vo?xo?xo.push(n):xo=[n]:vo=n}function cx(){if(vo){var n=vo,e=xo;if(xo=vo=null,t0(n),e)for(n=0;n<e.length;n++)t0(e[n])}}function ux(n,e){return n(e)}function fx(){}var rf=!1;function hx(n,e,t){if(rf)return n(e,t);rf=!0;try{return ux(n,e,t)}finally{rf=!1,(vo!==null||xo!==null)&&(fx(),cx())}}function Ba(n,e){var t=n.stateNode;if(t===null)return null;var i=Nu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ye(231,e,typeof t));return t}var Ph=!1;if(vr)try{var Ko={};Object.defineProperty(Ko,"passive",{get:function(){Ph=!0}}),window.addEventListener("test",Ko,Ko),window.removeEventListener("test",Ko,Ko)}catch{Ph=!1}function O1(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(f){this.onError(f)}}var Aa=!1,Jc=null,Qc=!1,Lh=null,z1={onError:function(n){Aa=!0,Jc=n}};function k1(n,e,t,i,r,s,o,a,l){Aa=!1,Jc=null,O1.apply(z1,arguments)}function B1(n,e,t,i,r,s,o,a,l){if(k1.apply(this,arguments),Aa){if(Aa){var c=Jc;Aa=!1,Jc=null}else throw Error(ye(198));Qc||(Qc=!0,Lh=c)}}function Is(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function dx(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function n0(n){if(Is(n)!==n)throw Error(ye(188))}function H1(n){var e=n.alternate;if(!e){if(e=Is(n),e===null)throw Error(ye(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return n0(r),n;if(s===i)return n0(r),e;s=s.sibling}throw Error(ye(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(ye(189))}}if(t.alternate!==i)throw Error(ye(190))}if(t.tag!==3)throw Error(ye(188));return t.stateNode.current===t?n:e}function px(n){return n=H1(n),n!==null?mx(n):null}function mx(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=mx(n);if(e!==null)return e;n=n.sibling}return null}var gx=si.unstable_scheduleCallback,i0=si.unstable_cancelCallback,G1=si.unstable_shouldYield,V1=si.unstable_requestPaint,qt=si.unstable_now,W1=si.unstable_getCurrentPriorityLevel,xp=si.unstable_ImmediatePriority,vx=si.unstable_UserBlockingPriority,jc=si.unstable_NormalPriority,X1=si.unstable_LowPriority,xx=si.unstable_IdlePriority,Cu=null,Yi=null;function q1(n){if(Yi&&typeof Yi.onCommitFiberRoot=="function")try{Yi.onCommitFiberRoot(Cu,n,void 0,(n.current.flags&128)===128)}catch{}}var Ui=Math.clz32?Math.clz32:Z1,Y1=Math.log,$1=Math.LN2;function Z1(n){return n>>>=0,n===0?32:31-(Y1(n)/$1|0)|0}var Tl=64,Al=4194304;function xa(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function eu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=xa(a):(s&=o,s!==0&&(i=xa(s)))}else o=t&~r,o!==0?i=xa(o):s!==0&&(i=xa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ui(e),r=1<<t,i|=n[t],e&=~r;return i}function K1(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function J1(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ui(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=K1(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Ih(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function _x(){var n=Tl;return Tl<<=1,!(Tl&4194240)&&(Tl=64),n}function sf(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function hl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ui(e),n[e]=t}function Q1(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ui(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function _p(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ui(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var St=0;function yx(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Mx,yp,Sx,wx,Ex,Nh=!1,bl=[],kr=null,Br=null,Hr=null,Ha=new Map,Ga=new Map,Nr=[],j1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function r0(n,e){switch(n){case"focusin":case"focusout":kr=null;break;case"dragenter":case"dragleave":Br=null;break;case"mouseover":case"mouseout":Hr=null;break;case"pointerover":case"pointerout":Ha.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ga.delete(e.pointerId)}}function Jo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=pl(e),e!==null&&yp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function eM(n,e,t,i,r){switch(e){case"focusin":return kr=Jo(kr,n,e,t,i,r),!0;case"dragenter":return Br=Jo(Br,n,e,t,i,r),!0;case"mouseover":return Hr=Jo(Hr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Ha.set(s,Jo(Ha.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ga.set(s,Jo(Ga.get(s)||null,n,e,t,i,r)),!0}return!1}function Tx(n){var e=ps(n.target);if(e!==null){var t=Is(e);if(t!==null){if(e=t.tag,e===13){if(e=dx(t),e!==null){n.blockedOn=e,Ex(n.priority,function(){Sx(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Lc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Dh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Rh=i,t.target.dispatchEvent(i),Rh=null}else return e=pl(t),e!==null&&yp(e),n.blockedOn=t,!1;e.shift()}return!0}function s0(n,e,t){Lc(n)&&t.delete(e)}function tM(){Nh=!1,kr!==null&&Lc(kr)&&(kr=null),Br!==null&&Lc(Br)&&(Br=null),Hr!==null&&Lc(Hr)&&(Hr=null),Ha.forEach(s0),Ga.forEach(s0)}function Qo(n,e){n.blockedOn===e&&(n.blockedOn=null,Nh||(Nh=!0,si.unstable_scheduleCallback(si.unstable_NormalPriority,tM)))}function Va(n){function e(r){return Qo(r,n)}if(0<bl.length){Qo(bl[0],n);for(var t=1;t<bl.length;t++){var i=bl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(kr!==null&&Qo(kr,n),Br!==null&&Qo(Br,n),Hr!==null&&Qo(Hr,n),Ha.forEach(e),Ga.forEach(e),t=0;t<Nr.length;t++)i=Nr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Nr.length&&(t=Nr[0],t.blockedOn===null);)Tx(t),t.blockedOn===null&&Nr.shift()}var _o=Mr.ReactCurrentBatchConfig,tu=!0;function nM(n,e,t,i){var r=St,s=_o.transition;_o.transition=null;try{St=1,Mp(n,e,t,i)}finally{St=r,_o.transition=s}}function iM(n,e,t,i){var r=St,s=_o.transition;_o.transition=null;try{St=4,Mp(n,e,t,i)}finally{St=r,_o.transition=s}}function Mp(n,e,t,i){if(tu){var r=Dh(n,e,t,i);if(r===null)mf(n,e,i,nu,t),r0(n,i);else if(eM(r,n,e,t,i))i.stopPropagation();else if(r0(n,i),e&4&&-1<j1.indexOf(n)){for(;r!==null;){var s=pl(r);if(s!==null&&Mx(s),s=Dh(n,e,t,i),s===null&&mf(n,e,i,nu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else mf(n,e,i,null,t)}}var nu=null;function Dh(n,e,t,i){if(nu=null,n=vp(i),n=ps(n),n!==null)if(e=Is(n),e===null)n=null;else if(t=e.tag,t===13){if(n=dx(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return nu=n,null}function Ax(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(W1()){case xp:return 1;case vx:return 4;case jc:case X1:return 16;case xx:return 536870912;default:return 16}default:return 16}}var Fr=null,Sp=null,Ic=null;function bx(){if(Ic)return Ic;var n,e=Sp,t=e.length,i,r="value"in Fr?Fr.value:Fr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Ic=r.slice(n,1<i?1-i:void 0)}function Nc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Rl(){return!0}function o0(){return!1}function li(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Rl:o0,this.isPropagationStopped=o0,this}return Wt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Rl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Rl)},persist:function(){},isPersistent:Rl}),e}var Bo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wp=li(Bo),dl=Wt({},Bo,{view:0,detail:0}),rM=li(dl),of,af,jo,Pu=Wt({},dl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ep,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==jo&&(jo&&n.type==="mousemove"?(of=n.screenX-jo.screenX,af=n.screenY-jo.screenY):af=of=0,jo=n),of)},movementY:function(n){return"movementY"in n?n.movementY:af}}),a0=li(Pu),sM=Wt({},Pu,{dataTransfer:0}),oM=li(sM),aM=Wt({},dl,{relatedTarget:0}),lf=li(aM),lM=Wt({},Bo,{animationName:0,elapsedTime:0,pseudoElement:0}),cM=li(lM),uM=Wt({},Bo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),fM=li(uM),hM=Wt({},Bo,{data:0}),l0=li(hM),dM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=mM[n])?!!e[n]:!1}function Ep(){return gM}var vM=Wt({},dl,{key:function(n){if(n.key){var e=dM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Nc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?pM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ep,charCode:function(n){return n.type==="keypress"?Nc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Nc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),xM=li(vM),_M=Wt({},Pu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),c0=li(_M),yM=Wt({},dl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ep}),MM=li(yM),SM=Wt({},Bo,{propertyName:0,elapsedTime:0,pseudoElement:0}),wM=li(SM),EM=Wt({},Pu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),TM=li(EM),AM=[9,13,27,32],Tp=vr&&"CompositionEvent"in window,ba=null;vr&&"documentMode"in document&&(ba=document.documentMode);var bM=vr&&"TextEvent"in window&&!ba,Rx=vr&&(!Tp||ba&&8<ba&&11>=ba),u0=" ",f0=!1;function Cx(n,e){switch(n){case"keyup":return AM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Px(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var io=!1;function RM(n,e){switch(n){case"compositionend":return Px(e);case"keypress":return e.which!==32?null:(f0=!0,u0);case"textInput":return n=e.data,n===u0&&f0?null:n;default:return null}}function CM(n,e){if(io)return n==="compositionend"||!Tp&&Cx(n,e)?(n=bx(),Ic=Sp=Fr=null,io=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Rx&&e.locale!=="ko"?null:e.data;default:return null}}var PM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function h0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!PM[n.type]:e==="textarea"}function Lx(n,e,t,i){lx(i),e=iu(e,"onChange"),0<e.length&&(t=new wp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ra=null,Wa=null;function LM(n){Gx(n,0)}function Lu(n){var e=oo(n);if(tx(e))return n}function IM(n,e){if(n==="change")return e}var Ix=!1;if(vr){var cf;if(vr){var uf="oninput"in document;if(!uf){var d0=document.createElement("div");d0.setAttribute("oninput","return;"),uf=typeof d0.oninput=="function"}cf=uf}else cf=!1;Ix=cf&&(!document.documentMode||9<document.documentMode)}function p0(){Ra&&(Ra.detachEvent("onpropertychange",Nx),Wa=Ra=null)}function Nx(n){if(n.propertyName==="value"&&Lu(Wa)){var e=[];Lx(e,Wa,n,vp(n)),hx(LM,e)}}function NM(n,e,t){n==="focusin"?(p0(),Ra=e,Wa=t,Ra.attachEvent("onpropertychange",Nx)):n==="focusout"&&p0()}function DM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Lu(Wa)}function UM(n,e){if(n==="click")return Lu(e)}function FM(n,e){if(n==="input"||n==="change")return Lu(e)}function OM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Oi=typeof Object.is=="function"?Object.is:OM;function Xa(n,e){if(Oi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!gh.call(e,r)||!Oi(n[r],e[r]))return!1}return!0}function m0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function g0(n,e){var t=m0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=m0(t)}}function Dx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Dx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Ux(){for(var n=window,e=Kc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Kc(n.document)}return e}function Ap(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function zM(n){var e=Ux(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Dx(t.ownerDocument.documentElement,t)){if(i!==null&&Ap(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=g0(t,s);var o=g0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var kM=vr&&"documentMode"in document&&11>=document.documentMode,ro=null,Uh=null,Ca=null,Fh=!1;function v0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Fh||ro==null||ro!==Kc(i)||(i=ro,"selectionStart"in i&&Ap(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ca&&Xa(Ca,i)||(Ca=i,i=iu(Uh,"onSelect"),0<i.length&&(e=new wp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=ro)))}function Cl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var so={animationend:Cl("Animation","AnimationEnd"),animationiteration:Cl("Animation","AnimationIteration"),animationstart:Cl("Animation","AnimationStart"),transitionend:Cl("Transition","TransitionEnd")},ff={},Fx={};vr&&(Fx=document.createElement("div").style,"AnimationEvent"in window||(delete so.animationend.animation,delete so.animationiteration.animation,delete so.animationstart.animation),"TransitionEvent"in window||delete so.transitionend.transition);function Iu(n){if(ff[n])return ff[n];if(!so[n])return n;var e=so[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Fx)return ff[n]=e[t];return n}var Ox=Iu("animationend"),zx=Iu("animationiteration"),kx=Iu("animationstart"),Bx=Iu("transitionend"),Hx=new Map,x0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qr(n,e){Hx.set(n,e),Ls(e,[n])}for(var hf=0;hf<x0.length;hf++){var df=x0[hf],BM=df.toLowerCase(),HM=df[0].toUpperCase()+df.slice(1);Qr(BM,"on"+HM)}Qr(Ox,"onAnimationEnd");Qr(zx,"onAnimationIteration");Qr(kx,"onAnimationStart");Qr("dblclick","onDoubleClick");Qr("focusin","onFocus");Qr("focusout","onBlur");Qr(Bx,"onTransitionEnd");To("onMouseEnter",["mouseout","mouseover"]);To("onMouseLeave",["mouseout","mouseover"]);To("onPointerEnter",["pointerout","pointerover"]);To("onPointerLeave",["pointerout","pointerover"]);Ls("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ls("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ls("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ls("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ls("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ls("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _a="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),GM=new Set("cancel close invalid load scroll toggle".split(" ").concat(_a));function _0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,B1(i,e,void 0,n),n.currentTarget=null}function Gx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;_0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;_0(r,a,c),s=l}}}if(Qc)throw n=Lh,Qc=!1,Lh=null,n}function It(n,e){var t=e[Hh];t===void 0&&(t=e[Hh]=new Set);var i=n+"__bubble";t.has(i)||(Vx(e,n,2,!1),t.add(i))}function pf(n,e,t){var i=0;e&&(i|=4),Vx(t,n,i,e)}var Pl="_reactListening"+Math.random().toString(36).slice(2);function qa(n){if(!n[Pl]){n[Pl]=!0,Kv.forEach(function(t){t!=="selectionchange"&&(GM.has(t)||pf(t,!1,n),pf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Pl]||(e[Pl]=!0,pf("selectionchange",!1,e))}}function Vx(n,e,t,i){switch(Ax(e)){case 1:var r=nM;break;case 4:r=iM;break;default:r=Mp}t=r.bind(null,e,t,n),r=void 0,!Ph||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function mf(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ps(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}hx(function(){var c=s,f=vp(t),d=[];e:{var u=Hx.get(n);if(u!==void 0){var m=wp,y=n;switch(n){case"keypress":if(Nc(t)===0)break e;case"keydown":case"keyup":m=xM;break;case"focusin":y="focus",m=lf;break;case"focusout":y="blur",m=lf;break;case"beforeblur":case"afterblur":m=lf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=a0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=oM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=MM;break;case Ox:case zx:case kx:m=cM;break;case Bx:m=wM;break;case"scroll":m=rM;break;case"wheel":m=TM;break;case"copy":case"cut":case"paste":m=fM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=c0}var S=(e&4)!==0,_=!S&&n==="scroll",p=S?u!==null?u+"Capture":null:u;S=[];for(var h=c,x;h!==null;){x=h;var M=x.stateNode;if(x.tag===5&&M!==null&&(x=M,p!==null&&(M=Ba(h,p),M!=null&&S.push(Ya(h,M,x)))),_)break;h=h.return}0<S.length&&(u=new m(u,y,null,t,f),d.push({event:u,listeners:S}))}}if(!(e&7)){e:{if(u=n==="mouseover"||n==="pointerover",m=n==="mouseout"||n==="pointerout",u&&t!==Rh&&(y=t.relatedTarget||t.fromElement)&&(ps(y)||y[xr]))break e;if((m||u)&&(u=f.window===f?f:(u=f.ownerDocument)?u.defaultView||u.parentWindow:window,m?(y=t.relatedTarget||t.toElement,m=c,y=y?ps(y):null,y!==null&&(_=Is(y),y!==_||y.tag!==5&&y.tag!==6)&&(y=null)):(m=null,y=c),m!==y)){if(S=a0,M="onMouseLeave",p="onMouseEnter",h="mouse",(n==="pointerout"||n==="pointerover")&&(S=c0,M="onPointerLeave",p="onPointerEnter",h="pointer"),_=m==null?u:oo(m),x=y==null?u:oo(y),u=new S(M,h+"leave",m,t,f),u.target=_,u.relatedTarget=x,M=null,ps(f)===c&&(S=new S(p,h+"enter",y,t,f),S.target=x,S.relatedTarget=_,M=S),_=M,m&&y)t:{for(S=m,p=y,h=0,x=S;x;x=zs(x))h++;for(x=0,M=p;M;M=zs(M))x++;for(;0<h-x;)S=zs(S),h--;for(;0<x-h;)p=zs(p),x--;for(;h--;){if(S===p||p!==null&&S===p.alternate)break t;S=zs(S),p=zs(p)}S=null}else S=null;m!==null&&y0(d,u,m,S,!1),y!==null&&_!==null&&y0(d,_,y,S,!0)}}e:{if(u=c?oo(c):window,m=u.nodeName&&u.nodeName.toLowerCase(),m==="select"||m==="input"&&u.type==="file")var T=IM;else if(h0(u))if(Ix)T=FM;else{T=DM;var E=NM}else(m=u.nodeName)&&m.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(T=UM);if(T&&(T=T(n,c))){Lx(d,T,t,f);break e}E&&E(n,u,c),n==="focusout"&&(E=u._wrapperState)&&E.controlled&&u.type==="number"&&wh(u,"number",u.value)}switch(E=c?oo(c):window,n){case"focusin":(h0(E)||E.contentEditable==="true")&&(ro=E,Uh=c,Ca=null);break;case"focusout":Ca=Uh=ro=null;break;case"mousedown":Fh=!0;break;case"contextmenu":case"mouseup":case"dragend":Fh=!1,v0(d,t,f);break;case"selectionchange":if(kM)break;case"keydown":case"keyup":v0(d,t,f)}var g;if(Tp)e:{switch(n){case"compositionstart":var v="onCompositionStart";break e;case"compositionend":v="onCompositionEnd";break e;case"compositionupdate":v="onCompositionUpdate";break e}v=void 0}else io?Cx(n,t)&&(v="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(v="onCompositionStart");v&&(Rx&&t.locale!=="ko"&&(io||v!=="onCompositionStart"?v==="onCompositionEnd"&&io&&(g=bx()):(Fr=f,Sp="value"in Fr?Fr.value:Fr.textContent,io=!0)),E=iu(c,v),0<E.length&&(v=new l0(v,n,null,t,f),d.push({event:v,listeners:E}),g?v.data=g:(g=Px(t),g!==null&&(v.data=g)))),(g=bM?RM(n,t):CM(n,t))&&(c=iu(c,"onBeforeInput"),0<c.length&&(f=new l0("onBeforeInput","beforeinput",null,t,f),d.push({event:f,listeners:c}),f.data=g))}Gx(d,e)})}function Ya(n,e,t){return{instance:n,listener:e,currentTarget:t}}function iu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ba(n,t),s!=null&&i.unshift(Ya(n,s,r)),s=Ba(n,e),s!=null&&i.push(Ya(n,s,r))),n=n.return}return i}function zs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function y0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Ba(t,s),l!=null&&o.unshift(Ya(t,l,a))):r||(l=Ba(t,s),l!=null&&o.push(Ya(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var VM=/\r\n?/g,WM=/\u0000|\uFFFD/g;function M0(n){return(typeof n=="string"?n:""+n).replace(VM,`
`).replace(WM,"")}function Ll(n,e,t){if(e=M0(e),M0(n)!==e&&t)throw Error(ye(425))}function ru(){}var Oh=null,zh=null;function kh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Bh=typeof setTimeout=="function"?setTimeout:void 0,XM=typeof clearTimeout=="function"?clearTimeout:void 0,S0=typeof Promise=="function"?Promise:void 0,qM=typeof queueMicrotask=="function"?queueMicrotask:typeof S0<"u"?function(n){return S0.resolve(null).then(n).catch(YM)}:Bh;function YM(n){setTimeout(function(){throw n})}function gf(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Va(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Va(e)}function Gr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function w0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Ho=Math.random().toString(36).slice(2),Wi="__reactFiber$"+Ho,$a="__reactProps$"+Ho,xr="__reactContainer$"+Ho,Hh="__reactEvents$"+Ho,$M="__reactListeners$"+Ho,ZM="__reactHandles$"+Ho;function ps(n){var e=n[Wi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[xr]||t[Wi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=w0(n);n!==null;){if(t=n[Wi])return t;n=w0(n)}return e}n=t,t=n.parentNode}return null}function pl(n){return n=n[Wi]||n[xr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function oo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ye(33))}function Nu(n){return n[$a]||null}var Gh=[],ao=-1;function jr(n){return{current:n}}function Dt(n){0>ao||(n.current=Gh[ao],Gh[ao]=null,ao--)}function Lt(n,e){ao++,Gh[ao]=n.current,n.current=e}var $r={},Dn=jr($r),$n=jr(!1),Ss=$r;function Ao(n,e){var t=n.type.contextTypes;if(!t)return $r;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Zn(n){return n=n.childContextTypes,n!=null}function su(){Dt($n),Dt(Dn)}function E0(n,e,t){if(Dn.current!==$r)throw Error(ye(168));Lt(Dn,e),Lt($n,t)}function Wx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ye(108,N1(n)||"Unknown",r));return Wt({},t,i)}function ou(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||$r,Ss=Dn.current,Lt(Dn,n),Lt($n,$n.current),!0}function T0(n,e,t){var i=n.stateNode;if(!i)throw Error(ye(169));t?(n=Wx(n,e,Ss),i.__reactInternalMemoizedMergedChildContext=n,Dt($n),Dt(Dn),Lt(Dn,n)):Dt($n),Lt($n,t)}var lr=null,Du=!1,vf=!1;function Xx(n){lr===null?lr=[n]:lr.push(n)}function KM(n){Du=!0,Xx(n)}function es(){if(!vf&&lr!==null){vf=!0;var n=0,e=St;try{var t=lr;for(St=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}lr=null,Du=!1}catch(r){throw lr!==null&&(lr=lr.slice(n+1)),gx(xp,es),r}finally{St=e,vf=!1}}return null}var lo=[],co=0,au=null,lu=0,hi=[],di=0,ws=null,ur=1,fr="";function hs(n,e){lo[co++]=lu,lo[co++]=au,au=n,lu=e}function qx(n,e,t){hi[di++]=ur,hi[di++]=fr,hi[di++]=ws,ws=n;var i=ur;n=fr;var r=32-Ui(i)-1;i&=~(1<<r),t+=1;var s=32-Ui(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,ur=1<<32-Ui(e)+r|t<<r|i,fr=s+n}else ur=1<<s|t<<r|i,fr=n}function bp(n){n.return!==null&&(hs(n,1),qx(n,1,0))}function Rp(n){for(;n===au;)au=lo[--co],lo[co]=null,lu=lo[--co],lo[co]=null;for(;n===ws;)ws=hi[--di],hi[di]=null,fr=hi[--di],hi[di]=null,ur=hi[--di],hi[di]=null}var ri=null,ii=null,zt=!1,Pi=null;function Yx(n,e){var t=pi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function A0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ri=n,ii=Gr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ri=n,ii=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ws!==null?{id:ur,overflow:fr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=pi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ri=n,ii=null,!0):!1;default:return!1}}function Vh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Wh(n){if(zt){var e=ii;if(e){var t=e;if(!A0(n,e)){if(Vh(n))throw Error(ye(418));e=Gr(t.nextSibling);var i=ri;e&&A0(n,e)?Yx(i,t):(n.flags=n.flags&-4097|2,zt=!1,ri=n)}}else{if(Vh(n))throw Error(ye(418));n.flags=n.flags&-4097|2,zt=!1,ri=n}}}function b0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ri=n}function Il(n){if(n!==ri)return!1;if(!zt)return b0(n),zt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!kh(n.type,n.memoizedProps)),e&&(e=ii)){if(Vh(n))throw $x(),Error(ye(418));for(;e;)Yx(n,e),e=Gr(e.nextSibling)}if(b0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ye(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ii=Gr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ii=null}}else ii=ri?Gr(n.stateNode.nextSibling):null;return!0}function $x(){for(var n=ii;n;)n=Gr(n.nextSibling)}function bo(){ii=ri=null,zt=!1}function Cp(n){Pi===null?Pi=[n]:Pi.push(n)}var JM=Mr.ReactCurrentBatchConfig;function ea(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ye(309));var i=t.stateNode}if(!i)throw Error(ye(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(ye(284));if(!t._owner)throw Error(ye(290,n))}return n}function Nl(n,e){throw n=Object.prototype.toString.call(e),Error(ye(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function R0(n){var e=n._init;return e(n._payload)}function Zx(n){function e(p,h){if(n){var x=p.deletions;x===null?(p.deletions=[h],p.flags|=16):x.push(h)}}function t(p,h){if(!n)return null;for(;h!==null;)e(p,h),h=h.sibling;return null}function i(p,h){for(p=new Map;h!==null;)h.key!==null?p.set(h.key,h):p.set(h.index,h),h=h.sibling;return p}function r(p,h){return p=qr(p,h),p.index=0,p.sibling=null,p}function s(p,h,x){return p.index=x,n?(x=p.alternate,x!==null?(x=x.index,x<h?(p.flags|=2,h):x):(p.flags|=2,h)):(p.flags|=1048576,h)}function o(p){return n&&p.alternate===null&&(p.flags|=2),p}function a(p,h,x,M){return h===null||h.tag!==6?(h=Ef(x,p.mode,M),h.return=p,h):(h=r(h,x),h.return=p,h)}function l(p,h,x,M){var T=x.type;return T===no?f(p,h,x.props.children,M,x.key):h!==null&&(h.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Pr&&R0(T)===h.type)?(M=r(h,x.props),M.ref=ea(p,h,x),M.return=p,M):(M=Bc(x.type,x.key,x.props,null,p.mode,M),M.ref=ea(p,h,x),M.return=p,M)}function c(p,h,x,M){return h===null||h.tag!==4||h.stateNode.containerInfo!==x.containerInfo||h.stateNode.implementation!==x.implementation?(h=Tf(x,p.mode,M),h.return=p,h):(h=r(h,x.children||[]),h.return=p,h)}function f(p,h,x,M,T){return h===null||h.tag!==7?(h=ys(x,p.mode,M,T),h.return=p,h):(h=r(h,x),h.return=p,h)}function d(p,h,x){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Ef(""+h,p.mode,x),h.return=p,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Sl:return x=Bc(h.type,h.key,h.props,null,p.mode,x),x.ref=ea(p,null,h),x.return=p,x;case to:return h=Tf(h,p.mode,x),h.return=p,h;case Pr:var M=h._init;return d(p,M(h._payload),x)}if(va(h)||Zo(h))return h=ys(h,p.mode,x,null),h.return=p,h;Nl(p,h)}return null}function u(p,h,x,M){var T=h!==null?h.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return T!==null?null:a(p,h,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Sl:return x.key===T?l(p,h,x,M):null;case to:return x.key===T?c(p,h,x,M):null;case Pr:return T=x._init,u(p,h,T(x._payload),M)}if(va(x)||Zo(x))return T!==null?null:f(p,h,x,M,null);Nl(p,x)}return null}function m(p,h,x,M,T){if(typeof M=="string"&&M!==""||typeof M=="number")return p=p.get(x)||null,a(h,p,""+M,T);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Sl:return p=p.get(M.key===null?x:M.key)||null,l(h,p,M,T);case to:return p=p.get(M.key===null?x:M.key)||null,c(h,p,M,T);case Pr:var E=M._init;return m(p,h,x,E(M._payload),T)}if(va(M)||Zo(M))return p=p.get(x)||null,f(h,p,M,T,null);Nl(h,M)}return null}function y(p,h,x,M){for(var T=null,E=null,g=h,v=h=0,A=null;g!==null&&v<x.length;v++){g.index>v?(A=g,g=null):A=g.sibling;var b=u(p,g,x[v],M);if(b===null){g===null&&(g=A);break}n&&g&&b.alternate===null&&e(p,g),h=s(b,h,v),E===null?T=b:E.sibling=b,E=b,g=A}if(v===x.length)return t(p,g),zt&&hs(p,v),T;if(g===null){for(;v<x.length;v++)g=d(p,x[v],M),g!==null&&(h=s(g,h,v),E===null?T=g:E.sibling=g,E=g);return zt&&hs(p,v),T}for(g=i(p,g);v<x.length;v++)A=m(g,p,v,x[v],M),A!==null&&(n&&A.alternate!==null&&g.delete(A.key===null?v:A.key),h=s(A,h,v),E===null?T=A:E.sibling=A,E=A);return n&&g.forEach(function(R){return e(p,R)}),zt&&hs(p,v),T}function S(p,h,x,M){var T=Zo(x);if(typeof T!="function")throw Error(ye(150));if(x=T.call(x),x==null)throw Error(ye(151));for(var E=T=null,g=h,v=h=0,A=null,b=x.next();g!==null&&!b.done;v++,b=x.next()){g.index>v?(A=g,g=null):A=g.sibling;var R=u(p,g,b.value,M);if(R===null){g===null&&(g=A);break}n&&g&&R.alternate===null&&e(p,g),h=s(R,h,v),E===null?T=R:E.sibling=R,E=R,g=A}if(b.done)return t(p,g),zt&&hs(p,v),T;if(g===null){for(;!b.done;v++,b=x.next())b=d(p,b.value,M),b!==null&&(h=s(b,h,v),E===null?T=b:E.sibling=b,E=b);return zt&&hs(p,v),T}for(g=i(p,g);!b.done;v++,b=x.next())b=m(g,p,v,b.value,M),b!==null&&(n&&b.alternate!==null&&g.delete(b.key===null?v:b.key),h=s(b,h,v),E===null?T=b:E.sibling=b,E=b);return n&&g.forEach(function(w){return e(p,w)}),zt&&hs(p,v),T}function _(p,h,x,M){if(typeof x=="object"&&x!==null&&x.type===no&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Sl:e:{for(var T=x.key,E=h;E!==null;){if(E.key===T){if(T=x.type,T===no){if(E.tag===7){t(p,E.sibling),h=r(E,x.props.children),h.return=p,p=h;break e}}else if(E.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Pr&&R0(T)===E.type){t(p,E.sibling),h=r(E,x.props),h.ref=ea(p,E,x),h.return=p,p=h;break e}t(p,E);break}else e(p,E);E=E.sibling}x.type===no?(h=ys(x.props.children,p.mode,M,x.key),h.return=p,p=h):(M=Bc(x.type,x.key,x.props,null,p.mode,M),M.ref=ea(p,h,x),M.return=p,p=M)}return o(p);case to:e:{for(E=x.key;h!==null;){if(h.key===E)if(h.tag===4&&h.stateNode.containerInfo===x.containerInfo&&h.stateNode.implementation===x.implementation){t(p,h.sibling),h=r(h,x.children||[]),h.return=p,p=h;break e}else{t(p,h);break}else e(p,h);h=h.sibling}h=Tf(x,p.mode,M),h.return=p,p=h}return o(p);case Pr:return E=x._init,_(p,h,E(x._payload),M)}if(va(x))return y(p,h,x,M);if(Zo(x))return S(p,h,x,M);Nl(p,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,h!==null&&h.tag===6?(t(p,h.sibling),h=r(h,x),h.return=p,p=h):(t(p,h),h=Ef(x,p.mode,M),h.return=p,p=h),o(p)):t(p,h)}return _}var Ro=Zx(!0),Kx=Zx(!1),cu=jr(null),uu=null,uo=null,Pp=null;function Lp(){Pp=uo=uu=null}function Ip(n){var e=cu.current;Dt(cu),n._currentValue=e}function Xh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function yo(n,e){uu=n,Pp=uo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Yn=!0),n.firstContext=null)}function vi(n){var e=n._currentValue;if(Pp!==n)if(n={context:n,memoizedValue:e,next:null},uo===null){if(uu===null)throw Error(ye(308));uo=n,uu.dependencies={lanes:0,firstContext:n}}else uo=uo.next=n;return e}var ms=null;function Np(n){ms===null?ms=[n]:ms.push(n)}function Jx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Np(e)):(t.next=r.next,r.next=t),e.interleaved=t,_r(n,i)}function _r(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Lr=!1;function Dp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Qx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function pr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Vr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,ht&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,_r(n,t)}return r=i.interleaved,r===null?(e.next=e,Np(i)):(e.next=r.next,r.next=e),i.interleaved=e,_r(n,t)}function Dc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,_p(n,t)}}function C0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function fu(n,e,t,i){var r=n.updateQueue;Lr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var f=n.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=c:a.next=c,f.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,f=c=l=null,a=s;do{var u=a.lane,m=a.eventTime;if((i&u)===u){f!==null&&(f=f.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var y=n,S=a;switch(u=e,m=t,S.tag){case 1:if(y=S.payload,typeof y=="function"){d=y.call(m,d,u);break e}d=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=S.payload,u=typeof y=="function"?y.call(m,d,u):y,u==null)break e;d=Wt({},d,u);break e;case 2:Lr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,u=r.effects,u===null?r.effects=[a]:u.push(a))}else m={eventTime:m,lane:u,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(c=f=m,l=d):f=f.next=m,o|=u;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;u=a,a=u.next,u.next=null,r.lastBaseUpdate=u,r.shared.pending=null}}while(!0);if(f===null&&(l=d),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ts|=o,n.lanes=o,n.memoizedState=d}}function P0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ye(191,r));r.call(i)}}}var ml={},$i=jr(ml),Za=jr(ml),Ka=jr(ml);function gs(n){if(n===ml)throw Error(ye(174));return n}function Up(n,e){switch(Lt(Ka,e),Lt(Za,n),Lt($i,ml),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Th(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Th(e,n)}Dt($i),Lt($i,e)}function Co(){Dt($i),Dt(Za),Dt(Ka)}function jx(n){gs(Ka.current);var e=gs($i.current),t=Th(e,n.type);e!==t&&(Lt(Za,n),Lt($i,t))}function Fp(n){Za.current===n&&(Dt($i),Dt(Za))}var Ht=jr(0);function hu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var xf=[];function Op(){for(var n=0;n<xf.length;n++)xf[n]._workInProgressVersionPrimary=null;xf.length=0}var Uc=Mr.ReactCurrentDispatcher,_f=Mr.ReactCurrentBatchConfig,Es=0,Vt=null,jt=null,ln=null,du=!1,Pa=!1,Ja=0,QM=0;function Tn(){throw Error(ye(321))}function zp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Oi(n[t],e[t]))return!1;return!0}function kp(n,e,t,i,r,s){if(Es=s,Vt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Uc.current=n===null||n.memoizedState===null?nS:iS,n=t(i,r),Pa){s=0;do{if(Pa=!1,Ja=0,25<=s)throw Error(ye(301));s+=1,ln=jt=null,e.updateQueue=null,Uc.current=rS,n=t(i,r)}while(Pa)}if(Uc.current=pu,e=jt!==null&&jt.next!==null,Es=0,ln=jt=Vt=null,du=!1,e)throw Error(ye(300));return n}function Bp(){var n=Ja!==0;return Ja=0,n}function Hi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?Vt.memoizedState=ln=n:ln=ln.next=n,ln}function xi(){if(jt===null){var n=Vt.alternate;n=n!==null?n.memoizedState:null}else n=jt.next;var e=ln===null?Vt.memoizedState:ln.next;if(e!==null)ln=e,jt=n;else{if(n===null)throw Error(ye(310));jt=n,n={memoizedState:jt.memoizedState,baseState:jt.baseState,baseQueue:jt.baseQueue,queue:jt.queue,next:null},ln===null?Vt.memoizedState=ln=n:ln=ln.next=n}return ln}function Qa(n,e){return typeof e=="function"?e(n):e}function yf(n){var e=xi(),t=e.queue;if(t===null)throw Error(ye(311));t.lastRenderedReducer=n;var i=jt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var f=c.lane;if((Es&f)===f)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var d={lane:f,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,Vt.lanes|=f,Ts|=f}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Oi(i,e.memoizedState)||(Yn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Vt.lanes|=s,Ts|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Mf(n){var e=xi(),t=e.queue;if(t===null)throw Error(ye(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Oi(s,e.memoizedState)||(Yn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function e_(){}function t_(n,e){var t=Vt,i=xi(),r=e(),s=!Oi(i.memoizedState,r);if(s&&(i.memoizedState=r,Yn=!0),i=i.queue,Hp(r_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||ln!==null&&ln.memoizedState.tag&1){if(t.flags|=2048,ja(9,i_.bind(null,t,i,r,e),void 0,null),fn===null)throw Error(ye(349));Es&30||n_(t,e,r)}return r}function n_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Vt.updateQueue,e===null?(e={lastEffect:null,stores:null},Vt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function i_(n,e,t,i){e.value=t,e.getSnapshot=i,s_(e)&&o_(n)}function r_(n,e,t){return t(function(){s_(e)&&o_(n)})}function s_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Oi(n,t)}catch{return!0}}function o_(n){var e=_r(n,1);e!==null&&Fi(e,n,1,-1)}function L0(n){var e=Hi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Qa,lastRenderedState:n},e.queue=n,n=n.dispatch=tS.bind(null,Vt,n),[e.memoizedState,n]}function ja(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Vt.updateQueue,e===null?(e={lastEffect:null,stores:null},Vt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function a_(){return xi().memoizedState}function Fc(n,e,t,i){var r=Hi();Vt.flags|=n,r.memoizedState=ja(1|e,t,void 0,i===void 0?null:i)}function Uu(n,e,t,i){var r=xi();i=i===void 0?null:i;var s=void 0;if(jt!==null){var o=jt.memoizedState;if(s=o.destroy,i!==null&&zp(i,o.deps)){r.memoizedState=ja(e,t,s,i);return}}Vt.flags|=n,r.memoizedState=ja(1|e,t,s,i)}function I0(n,e){return Fc(8390656,8,n,e)}function Hp(n,e){return Uu(2048,8,n,e)}function l_(n,e){return Uu(4,2,n,e)}function c_(n,e){return Uu(4,4,n,e)}function u_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function f_(n,e,t){return t=t!=null?t.concat([n]):null,Uu(4,4,u_.bind(null,e,n),t)}function Gp(){}function h_(n,e){var t=xi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&zp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function d_(n,e){var t=xi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&zp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function p_(n,e,t){return Es&21?(Oi(t,e)||(t=_x(),Vt.lanes|=t,Ts|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Yn=!0),n.memoizedState=t)}function jM(n,e){var t=St;St=t!==0&&4>t?t:4,n(!0);var i=_f.transition;_f.transition={};try{n(!1),e()}finally{St=t,_f.transition=i}}function m_(){return xi().memoizedState}function eS(n,e,t){var i=Xr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},g_(n))v_(e,t);else if(t=Jx(n,e,t,i),t!==null){var r=Bn();Fi(t,n,i,r),x_(t,e,i)}}function tS(n,e,t){var i=Xr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(g_(n))v_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Oi(a,o)){var l=e.interleaved;l===null?(r.next=r,Np(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Jx(n,e,r,i),t!==null&&(r=Bn(),Fi(t,n,i,r),x_(t,e,i))}}function g_(n){var e=n.alternate;return n===Vt||e!==null&&e===Vt}function v_(n,e){Pa=du=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function x_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,_p(n,t)}}var pu={readContext:vi,useCallback:Tn,useContext:Tn,useEffect:Tn,useImperativeHandle:Tn,useInsertionEffect:Tn,useLayoutEffect:Tn,useMemo:Tn,useReducer:Tn,useRef:Tn,useState:Tn,useDebugValue:Tn,useDeferredValue:Tn,useTransition:Tn,useMutableSource:Tn,useSyncExternalStore:Tn,useId:Tn,unstable_isNewReconciler:!1},nS={readContext:vi,useCallback:function(n,e){return Hi().memoizedState=[n,e===void 0?null:e],n},useContext:vi,useEffect:I0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Fc(4194308,4,u_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Fc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Fc(4,2,n,e)},useMemo:function(n,e){var t=Hi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Hi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=eS.bind(null,Vt,n),[i.memoizedState,n]},useRef:function(n){var e=Hi();return n={current:n},e.memoizedState=n},useState:L0,useDebugValue:Gp,useDeferredValue:function(n){return Hi().memoizedState=n},useTransition:function(){var n=L0(!1),e=n[0];return n=jM.bind(null,n[1]),Hi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Vt,r=Hi();if(zt){if(t===void 0)throw Error(ye(407));t=t()}else{if(t=e(),fn===null)throw Error(ye(349));Es&30||n_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,I0(r_.bind(null,i,s,n),[n]),i.flags|=2048,ja(9,i_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Hi(),e=fn.identifierPrefix;if(zt){var t=fr,i=ur;t=(i&~(1<<32-Ui(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Ja++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=QM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},iS={readContext:vi,useCallback:h_,useContext:vi,useEffect:Hp,useImperativeHandle:f_,useInsertionEffect:l_,useLayoutEffect:c_,useMemo:d_,useReducer:yf,useRef:a_,useState:function(){return yf(Qa)},useDebugValue:Gp,useDeferredValue:function(n){var e=xi();return p_(e,jt.memoizedState,n)},useTransition:function(){var n=yf(Qa)[0],e=xi().memoizedState;return[n,e]},useMutableSource:e_,useSyncExternalStore:t_,useId:m_,unstable_isNewReconciler:!1},rS={readContext:vi,useCallback:h_,useContext:vi,useEffect:Hp,useImperativeHandle:f_,useInsertionEffect:l_,useLayoutEffect:c_,useMemo:d_,useReducer:Mf,useRef:a_,useState:function(){return Mf(Qa)},useDebugValue:Gp,useDeferredValue:function(n){var e=xi();return jt===null?e.memoizedState=n:p_(e,jt.memoizedState,n)},useTransition:function(){var n=Mf(Qa)[0],e=xi().memoizedState;return[n,e]},useMutableSource:e_,useSyncExternalStore:t_,useId:m_,unstable_isNewReconciler:!1};function Ri(n,e){if(n&&n.defaultProps){e=Wt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function qh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Wt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Fu={isMounted:function(n){return(n=n._reactInternals)?Is(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Bn(),r=Xr(n),s=pr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Vr(n,s,r),e!==null&&(Fi(e,n,r,i),Dc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Bn(),r=Xr(n),s=pr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Vr(n,s,r),e!==null&&(Fi(e,n,r,i),Dc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Bn(),i=Xr(n),r=pr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Vr(n,r,i),e!==null&&(Fi(e,n,i,t),Dc(e,n,i))}};function N0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Xa(t,i)||!Xa(r,s):!0}function __(n,e,t){var i=!1,r=$r,s=e.contextType;return typeof s=="object"&&s!==null?s=vi(s):(r=Zn(e)?Ss:Dn.current,i=e.contextTypes,s=(i=i!=null)?Ao(n,r):$r),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Fu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function D0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Fu.enqueueReplaceState(e,e.state,null)}function Yh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Dp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=vi(s):(s=Zn(e)?Ss:Dn.current,r.context=Ao(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(qh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Fu.enqueueReplaceState(r,r.state,null),fu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Po(n,e){try{var t="",i=e;do t+=I1(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Sf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function $h(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var sS=typeof WeakMap=="function"?WeakMap:Map;function y_(n,e,t){t=pr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){gu||(gu=!0,rd=i),$h(n,e)},t}function M_(n,e,t){t=pr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){$h(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){$h(n,e),typeof i!="function"&&(Wr===null?Wr=new Set([this]):Wr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function U0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new sS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=_S.bind(null,n,e,t),e.then(n,n))}function F0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function O0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=pr(-1,1),e.tag=2,Vr(t,e,1))),t.lanes|=1),n)}var oS=Mr.ReactCurrentOwner,Yn=!1;function zn(n,e,t,i){e.child=n===null?Kx(e,null,t,i):Ro(e,n.child,t,i)}function z0(n,e,t,i,r){t=t.render;var s=e.ref;return yo(e,r),i=kp(n,e,t,i,s,r),t=Bp(),n!==null&&!Yn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,yr(n,e,r)):(zt&&t&&bp(e),e.flags|=1,zn(n,e,i,r),e.child)}function k0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Kp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,S_(n,e,s,i,r)):(n=Bc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Xa,t(o,i)&&n.ref===e.ref)return yr(n,e,r)}return e.flags|=1,n=qr(s,i),n.ref=e.ref,n.return=e,e.child=n}function S_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Xa(s,i)&&n.ref===e.ref)if(Yn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Yn=!0);else return e.lanes=n.lanes,yr(n,e,r)}return Zh(n,e,t,i,r)}function w_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Lt(ho,ei),ei|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Lt(ho,ei),ei|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Lt(ho,ei),ei|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Lt(ho,ei),ei|=i;return zn(n,e,r,t),e.child}function E_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Zh(n,e,t,i,r){var s=Zn(t)?Ss:Dn.current;return s=Ao(e,s),yo(e,r),t=kp(n,e,t,i,s,r),i=Bp(),n!==null&&!Yn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,yr(n,e,r)):(zt&&i&&bp(e),e.flags|=1,zn(n,e,t,r),e.child)}function B0(n,e,t,i,r){if(Zn(t)){var s=!0;ou(e)}else s=!1;if(yo(e,r),e.stateNode===null)Oc(n,e),__(e,t,i),Yh(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=vi(c):(c=Zn(t)?Ss:Dn.current,c=Ao(e,c));var f=t.getDerivedStateFromProps,d=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&D0(e,o,i,c),Lr=!1;var u=e.memoizedState;o.state=u,fu(e,i,o,r),l=e.memoizedState,a!==i||u!==l||$n.current||Lr?(typeof f=="function"&&(qh(e,t,f,i),l=e.memoizedState),(a=Lr||N0(e,t,a,i,u,l,c))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Qx(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:Ri(e.type,a),o.props=c,d=e.pendingProps,u=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=vi(l):(l=Zn(t)?Ss:Dn.current,l=Ao(e,l));var m=t.getDerivedStateFromProps;(f=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||u!==l)&&D0(e,o,i,l),Lr=!1,u=e.memoizedState,o.state=u,fu(e,i,o,r);var y=e.memoizedState;a!==d||u!==y||$n.current||Lr?(typeof m=="function"&&(qh(e,t,m,i),y=e.memoizedState),(c=Lr||N0(e,t,c,i,u,y,l)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,y,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,y,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&u===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&u===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=y),o.props=i,o.state=y,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&u===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&u===n.memoizedState||(e.flags|=1024),i=!1)}return Kh(n,e,t,i,s,r)}function Kh(n,e,t,i,r,s){E_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&T0(e,t,!1),yr(n,e,s);i=e.stateNode,oS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Ro(e,n.child,null,s),e.child=Ro(e,null,a,s)):zn(n,e,a,s),e.memoizedState=i.state,r&&T0(e,t,!0),e.child}function T_(n){var e=n.stateNode;e.pendingContext?E0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&E0(n,e.context,!1),Up(n,e.containerInfo)}function H0(n,e,t,i,r){return bo(),Cp(r),e.flags|=256,zn(n,e,t,i),e.child}var Jh={dehydrated:null,treeContext:null,retryLane:0};function Qh(n){return{baseLanes:n,cachePool:null,transitions:null}}function A_(n,e,t){var i=e.pendingProps,r=Ht.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Lt(Ht,r&1),n===null)return Wh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=ku(o,i,0,null),n=ys(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Qh(t),e.memoizedState=Jh,n):Vp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return aS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=qr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=qr(a,s):(s=ys(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Qh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Jh,i}return s=n.child,n=s.sibling,i=qr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Vp(n,e){return e=ku({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Dl(n,e,t,i){return i!==null&&Cp(i),Ro(e,n.child,null,t),n=Vp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function aS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Sf(Error(ye(422))),Dl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=ku({mode:"visible",children:i.children},r,0,null),s=ys(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Ro(e,n.child,null,o),e.child.memoizedState=Qh(o),e.memoizedState=Jh,s);if(!(e.mode&1))return Dl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ye(419)),i=Sf(s,i,void 0),Dl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Yn||a){if(i=fn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,_r(n,r),Fi(i,n,r,-1))}return Zp(),i=Sf(Error(ye(421))),Dl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=yS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ii=Gr(r.nextSibling),ri=e,zt=!0,Pi=null,n!==null&&(hi[di++]=ur,hi[di++]=fr,hi[di++]=ws,ur=n.id,fr=n.overflow,ws=e),e=Vp(e,i.children),e.flags|=4096,e)}function G0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Xh(n.return,e,t)}function wf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function b_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(zn(n,e,i.children,t),i=Ht.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&G0(n,t,e);else if(n.tag===19)G0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Lt(Ht,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&hu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),wf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&hu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}wf(e,!0,t,null,s);break;case"together":wf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Oc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function yr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ts|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ye(153));if(e.child!==null){for(n=e.child,t=qr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=qr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function lS(n,e,t){switch(e.tag){case 3:T_(e),bo();break;case 5:jx(e);break;case 1:Zn(e.type)&&ou(e);break;case 4:Up(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Lt(cu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Lt(Ht,Ht.current&1),e.flags|=128,null):t&e.child.childLanes?A_(n,e,t):(Lt(Ht,Ht.current&1),n=yr(n,e,t),n!==null?n.sibling:null);Lt(Ht,Ht.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return b_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Lt(Ht,Ht.current),i)break;return null;case 22:case 23:return e.lanes=0,w_(n,e,t)}return yr(n,e,t)}var R_,jh,C_,P_;R_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};jh=function(){};C_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,gs($i.current);var s=null;switch(t){case"input":r=Mh(n,r),i=Mh(n,i),s=[];break;case"select":r=Wt({},r,{value:void 0}),i=Wt({},i,{value:void 0}),s=[];break;case"textarea":r=Eh(n,r),i=Eh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=ru)}Ah(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(za.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(za.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&It("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};P_=function(n,e,t,i){t!==i&&(e.flags|=4)};function ta(n,e){if(!zt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function An(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function cS(n,e,t){var i=e.pendingProps;switch(Rp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return An(e),null;case 1:return Zn(e.type)&&su(),An(e),null;case 3:return i=e.stateNode,Co(),Dt($n),Dt(Dn),Op(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Il(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Pi!==null&&(ad(Pi),Pi=null))),jh(n,e),An(e),null;case 5:Fp(e);var r=gs(Ka.current);if(t=e.type,n!==null&&e.stateNode!=null)C_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ye(166));return An(e),null}if(n=gs($i.current),Il(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Wi]=e,i[$a]=s,n=(e.mode&1)!==0,t){case"dialog":It("cancel",i),It("close",i);break;case"iframe":case"object":case"embed":It("load",i);break;case"video":case"audio":for(r=0;r<_a.length;r++)It(_a[r],i);break;case"source":It("error",i);break;case"img":case"image":case"link":It("error",i),It("load",i);break;case"details":It("toggle",i);break;case"input":Jm(i,s),It("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},It("invalid",i);break;case"textarea":jm(i,s),It("invalid",i)}Ah(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Ll(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Ll(i.textContent,a,n),r=["children",""+a]):za.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&It("scroll",i)}switch(t){case"input":wl(i),Qm(i,s,!0);break;case"textarea":wl(i),e0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=ru)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=rx(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Wi]=e,n[$a]=i,R_(n,e,!1,!1),e.stateNode=n;e:{switch(o=bh(t,i),t){case"dialog":It("cancel",n),It("close",n),r=i;break;case"iframe":case"object":case"embed":It("load",n),r=i;break;case"video":case"audio":for(r=0;r<_a.length;r++)It(_a[r],n);r=i;break;case"source":It("error",n),r=i;break;case"img":case"image":case"link":It("error",n),It("load",n),r=i;break;case"details":It("toggle",n),r=i;break;case"input":Jm(n,i),r=Mh(n,i),It("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Wt({},i,{value:void 0}),It("invalid",n);break;case"textarea":jm(n,i),r=Eh(n,i),It("invalid",n);break;default:r=i}Ah(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?ax(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&sx(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&ka(n,l):typeof l=="number"&&ka(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(za.hasOwnProperty(s)?l!=null&&s==="onScroll"&&It("scroll",n):l!=null&&dp(n,s,l,o))}switch(t){case"input":wl(n),Qm(n,i,!1);break;case"textarea":wl(n),e0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Yr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?go(n,!!i.multiple,s,!1):i.defaultValue!=null&&go(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=ru)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return An(e),null;case 6:if(n&&e.stateNode!=null)P_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ye(166));if(t=gs(Ka.current),gs($i.current),Il(e)){if(i=e.stateNode,t=e.memoizedProps,i[Wi]=e,(s=i.nodeValue!==t)&&(n=ri,n!==null))switch(n.tag){case 3:Ll(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ll(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Wi]=e,e.stateNode=i}return An(e),null;case 13:if(Dt(Ht),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(zt&&ii!==null&&e.mode&1&&!(e.flags&128))$x(),bo(),e.flags|=98560,s=!1;else if(s=Il(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ye(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ye(317));s[Wi]=e}else bo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;An(e),s=!1}else Pi!==null&&(ad(Pi),Pi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ht.current&1?en===0&&(en=3):Zp())),e.updateQueue!==null&&(e.flags|=4),An(e),null);case 4:return Co(),jh(n,e),n===null&&qa(e.stateNode.containerInfo),An(e),null;case 10:return Ip(e.type._context),An(e),null;case 17:return Zn(e.type)&&su(),An(e),null;case 19:if(Dt(Ht),s=e.memoizedState,s===null)return An(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)ta(s,!1);else{if(en!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=hu(n),o!==null){for(e.flags|=128,ta(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Lt(Ht,Ht.current&1|2),e.child}n=n.sibling}s.tail!==null&&qt()>Lo&&(e.flags|=128,i=!0,ta(s,!1),e.lanes=4194304)}else{if(!i)if(n=hu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),ta(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!zt)return An(e),null}else 2*qt()-s.renderingStartTime>Lo&&t!==1073741824&&(e.flags|=128,i=!0,ta(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=qt(),e.sibling=null,t=Ht.current,Lt(Ht,i?t&1|2:t&1),e):(An(e),null);case 22:case 23:return $p(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ei&1073741824&&(An(e),e.subtreeFlags&6&&(e.flags|=8192)):An(e),null;case 24:return null;case 25:return null}throw Error(ye(156,e.tag))}function uS(n,e){switch(Rp(e),e.tag){case 1:return Zn(e.type)&&su(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Co(),Dt($n),Dt(Dn),Op(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Fp(e),null;case 13:if(Dt(Ht),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ye(340));bo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Dt(Ht),null;case 4:return Co(),null;case 10:return Ip(e.type._context),null;case 22:case 23:return $p(),null;case 24:return null;default:return null}}var Ul=!1,Cn=!1,fS=typeof WeakSet=="function"?WeakSet:Set,Ne=null;function fo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Xt(n,e,i)}else t.current=null}function ed(n,e,t){try{t()}catch(i){Xt(n,e,i)}}var V0=!1;function hS(n,e){if(Oh=tu,n=Ux(),Ap(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,f=0,d=n,u=null;t:for(;;){for(var m;d!==t||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(m=d.firstChild)!==null;)u=d,d=m;for(;;){if(d===n)break t;if(u===t&&++c===r&&(a=o),u===s&&++f===i&&(l=o),(m=d.nextSibling)!==null)break;d=u,u=d.parentNode}d=m}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(zh={focusedElem:n,selectionRange:t},tu=!1,Ne=e;Ne!==null;)if(e=Ne,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ne=n;else for(;Ne!==null;){e=Ne;try{var y=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var S=y.memoizedProps,_=y.memoizedState,p=e.stateNode,h=p.getSnapshotBeforeUpdate(e.elementType===e.type?S:Ri(e.type,S),_);p.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ye(163))}}catch(M){Xt(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,Ne=n;break}Ne=e.return}return y=V0,V0=!1,y}function La(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&ed(e,t,s)}r=r.next}while(r!==i)}}function Ou(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function td(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function L_(n){var e=n.alternate;e!==null&&(n.alternate=null,L_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Wi],delete e[$a],delete e[Hh],delete e[$M],delete e[ZM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function I_(n){return n.tag===5||n.tag===3||n.tag===4}function W0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||I_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function nd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=ru));else if(i!==4&&(n=n.child,n!==null))for(nd(n,e,t),n=n.sibling;n!==null;)nd(n,e,t),n=n.sibling}function id(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(id(n,e,t),n=n.sibling;n!==null;)id(n,e,t),n=n.sibling}var dn=null,Ci=!1;function wr(n,e,t){for(t=t.child;t!==null;)N_(n,e,t),t=t.sibling}function N_(n,e,t){if(Yi&&typeof Yi.onCommitFiberUnmount=="function")try{Yi.onCommitFiberUnmount(Cu,t)}catch{}switch(t.tag){case 5:Cn||fo(t,e);case 6:var i=dn,r=Ci;dn=null,wr(n,e,t),dn=i,Ci=r,dn!==null&&(Ci?(n=dn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):dn.removeChild(t.stateNode));break;case 18:dn!==null&&(Ci?(n=dn,t=t.stateNode,n.nodeType===8?gf(n.parentNode,t):n.nodeType===1&&gf(n,t),Va(n)):gf(dn,t.stateNode));break;case 4:i=dn,r=Ci,dn=t.stateNode.containerInfo,Ci=!0,wr(n,e,t),dn=i,Ci=r;break;case 0:case 11:case 14:case 15:if(!Cn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&ed(t,e,o),r=r.next}while(r!==i)}wr(n,e,t);break;case 1:if(!Cn&&(fo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Xt(t,e,a)}wr(n,e,t);break;case 21:wr(n,e,t);break;case 22:t.mode&1?(Cn=(i=Cn)||t.memoizedState!==null,wr(n,e,t),Cn=i):wr(n,e,t);break;default:wr(n,e,t)}}function X0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new fS),e.forEach(function(i){var r=MS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ei(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:dn=a.stateNode,Ci=!1;break e;case 3:dn=a.stateNode.containerInfo,Ci=!0;break e;case 4:dn=a.stateNode.containerInfo,Ci=!0;break e}a=a.return}if(dn===null)throw Error(ye(160));N_(s,o,r),dn=null,Ci=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Xt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)D_(e,n),e=e.sibling}function D_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ei(e,n),zi(n),i&4){try{La(3,n,n.return),Ou(3,n)}catch(S){Xt(n,n.return,S)}try{La(5,n,n.return)}catch(S){Xt(n,n.return,S)}}break;case 1:Ei(e,n),zi(n),i&512&&t!==null&&fo(t,t.return);break;case 5:if(Ei(e,n),zi(n),i&512&&t!==null&&fo(t,t.return),n.flags&32){var r=n.stateNode;try{ka(r,"")}catch(S){Xt(n,n.return,S)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&nx(r,s),bh(a,o);var c=bh(a,s);for(o=0;o<l.length;o+=2){var f=l[o],d=l[o+1];f==="style"?ax(r,d):f==="dangerouslySetInnerHTML"?sx(r,d):f==="children"?ka(r,d):dp(r,f,d,c)}switch(a){case"input":Sh(r,s);break;case"textarea":ix(r,s);break;case"select":var u=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?go(r,!!s.multiple,m,!1):u!==!!s.multiple&&(s.defaultValue!=null?go(r,!!s.multiple,s.defaultValue,!0):go(r,!!s.multiple,s.multiple?[]:"",!1))}r[$a]=s}catch(S){Xt(n,n.return,S)}}break;case 6:if(Ei(e,n),zi(n),i&4){if(n.stateNode===null)throw Error(ye(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(S){Xt(n,n.return,S)}}break;case 3:if(Ei(e,n),zi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Va(e.containerInfo)}catch(S){Xt(n,n.return,S)}break;case 4:Ei(e,n),zi(n);break;case 13:Ei(e,n),zi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(qp=qt())),i&4&&X0(n);break;case 22:if(f=t!==null&&t.memoizedState!==null,n.mode&1?(Cn=(c=Cn)||f,Ei(e,n),Cn=c):Ei(e,n),zi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!f&&n.mode&1)for(Ne=n,f=n.child;f!==null;){for(d=Ne=f;Ne!==null;){switch(u=Ne,m=u.child,u.tag){case 0:case 11:case 14:case 15:La(4,u,u.return);break;case 1:fo(u,u.return);var y=u.stateNode;if(typeof y.componentWillUnmount=="function"){i=u,t=u.return;try{e=i,y.props=e.memoizedProps,y.state=e.memoizedState,y.componentWillUnmount()}catch(S){Xt(i,t,S)}}break;case 5:fo(u,u.return);break;case 22:if(u.memoizedState!==null){Y0(d);continue}}m!==null?(m.return=u,Ne=m):Y0(d)}f=f.sibling}e:for(f=null,d=n;;){if(d.tag===5){if(f===null){f=d;try{r=d.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=ox("display",o))}catch(S){Xt(n,n.return,S)}}}else if(d.tag===6){if(f===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(S){Xt(n,n.return,S)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;f===d&&(f=null),d=d.return}f===d&&(f=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:Ei(e,n),zi(n),i&4&&X0(n);break;case 21:break;default:Ei(e,n),zi(n)}}function zi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(I_(t)){var i=t;break e}t=t.return}throw Error(ye(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ka(r,""),i.flags&=-33);var s=W0(n);id(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=W0(n);nd(n,a,o);break;default:throw Error(ye(161))}}catch(l){Xt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function dS(n,e,t){Ne=n,U_(n)}function U_(n,e,t){for(var i=(n.mode&1)!==0;Ne!==null;){var r=Ne,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ul;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Cn;a=Ul;var c=Cn;if(Ul=o,(Cn=l)&&!c)for(Ne=r;Ne!==null;)o=Ne,l=o.child,o.tag===22&&o.memoizedState!==null?$0(r):l!==null?(l.return=o,Ne=l):$0(r);for(;s!==null;)Ne=s,U_(s),s=s.sibling;Ne=r,Ul=a,Cn=c}q0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ne=s):q0(n)}}function q0(n){for(;Ne!==null;){var e=Ne;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Cn||Ou(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Cn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ri(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&P0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}P0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var f=c.memoizedState;if(f!==null){var d=f.dehydrated;d!==null&&Va(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ye(163))}Cn||e.flags&512&&td(e)}catch(u){Xt(e,e.return,u)}}if(e===n){Ne=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ne=t;break}Ne=e.return}}function Y0(n){for(;Ne!==null;){var e=Ne;if(e===n){Ne=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ne=t;break}Ne=e.return}}function $0(n){for(;Ne!==null;){var e=Ne;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Ou(4,e)}catch(l){Xt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Xt(e,r,l)}}var s=e.return;try{td(e)}catch(l){Xt(e,s,l)}break;case 5:var o=e.return;try{td(e)}catch(l){Xt(e,o,l)}}}catch(l){Xt(e,e.return,l)}if(e===n){Ne=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ne=a;break}Ne=e.return}}var pS=Math.ceil,mu=Mr.ReactCurrentDispatcher,Wp=Mr.ReactCurrentOwner,gi=Mr.ReactCurrentBatchConfig,ht=0,fn=null,Jt=null,_n=0,ei=0,ho=jr(0),en=0,el=null,Ts=0,zu=0,Xp=0,Ia=null,Xn=null,qp=0,Lo=1/0,ar=null,gu=!1,rd=null,Wr=null,Fl=!1,Or=null,vu=0,Na=0,sd=null,zc=-1,kc=0;function Bn(){return ht&6?qt():zc!==-1?zc:zc=qt()}function Xr(n){return n.mode&1?ht&2&&_n!==0?_n&-_n:JM.transition!==null?(kc===0&&(kc=_x()),kc):(n=St,n!==0||(n=window.event,n=n===void 0?16:Ax(n.type)),n):1}function Fi(n,e,t,i){if(50<Na)throw Na=0,sd=null,Error(ye(185));hl(n,t,i),(!(ht&2)||n!==fn)&&(n===fn&&(!(ht&2)&&(zu|=t),en===4&&Dr(n,_n)),Kn(n,i),t===1&&ht===0&&!(e.mode&1)&&(Lo=qt()+500,Du&&es()))}function Kn(n,e){var t=n.callbackNode;J1(n,e);var i=eu(n,n===fn?_n:0);if(i===0)t!==null&&i0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&i0(t),e===1)n.tag===0?KM(Z0.bind(null,n)):Xx(Z0.bind(null,n)),qM(function(){!(ht&6)&&es()}),t=null;else{switch(yx(i)){case 1:t=xp;break;case 4:t=vx;break;case 16:t=jc;break;case 536870912:t=xx;break;default:t=jc}t=V_(t,F_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function F_(n,e){if(zc=-1,kc=0,ht&6)throw Error(ye(327));var t=n.callbackNode;if(Mo()&&n.callbackNode!==t)return null;var i=eu(n,n===fn?_n:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=xu(n,i);else{e=i;var r=ht;ht|=2;var s=z_();(fn!==n||_n!==e)&&(ar=null,Lo=qt()+500,_s(n,e));do try{vS();break}catch(a){O_(n,a)}while(!0);Lp(),mu.current=s,ht=r,Jt!==null?e=0:(fn=null,_n=0,e=en)}if(e!==0){if(e===2&&(r=Ih(n),r!==0&&(i=r,e=od(n,r))),e===1)throw t=el,_s(n,0),Dr(n,i),Kn(n,qt()),t;if(e===6)Dr(n,i);else{if(r=n.current.alternate,!(i&30)&&!mS(r)&&(e=xu(n,i),e===2&&(s=Ih(n),s!==0&&(i=s,e=od(n,s))),e===1))throw t=el,_s(n,0),Dr(n,i),Kn(n,qt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ye(345));case 2:ds(n,Xn,ar);break;case 3:if(Dr(n,i),(i&130023424)===i&&(e=qp+500-qt(),10<e)){if(eu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Bn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Bh(ds.bind(null,n,Xn,ar),e);break}ds(n,Xn,ar);break;case 4:if(Dr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ui(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=qt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*pS(i/1960))-i,10<i){n.timeoutHandle=Bh(ds.bind(null,n,Xn,ar),i);break}ds(n,Xn,ar);break;case 5:ds(n,Xn,ar);break;default:throw Error(ye(329))}}}return Kn(n,qt()),n.callbackNode===t?F_.bind(null,n):null}function od(n,e){var t=Ia;return n.current.memoizedState.isDehydrated&&(_s(n,e).flags|=256),n=xu(n,e),n!==2&&(e=Xn,Xn=t,e!==null&&ad(e)),n}function ad(n){Xn===null?Xn=n:Xn.push.apply(Xn,n)}function mS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Oi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Dr(n,e){for(e&=~Xp,e&=~zu,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ui(e),i=1<<t;n[t]=-1,e&=~i}}function Z0(n){if(ht&6)throw Error(ye(327));Mo();var e=eu(n,0);if(!(e&1))return Kn(n,qt()),null;var t=xu(n,e);if(n.tag!==0&&t===2){var i=Ih(n);i!==0&&(e=i,t=od(n,i))}if(t===1)throw t=el,_s(n,0),Dr(n,e),Kn(n,qt()),t;if(t===6)throw Error(ye(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ds(n,Xn,ar),Kn(n,qt()),null}function Yp(n,e){var t=ht;ht|=1;try{return n(e)}finally{ht=t,ht===0&&(Lo=qt()+500,Du&&es())}}function As(n){Or!==null&&Or.tag===0&&!(ht&6)&&Mo();var e=ht;ht|=1;var t=gi.transition,i=St;try{if(gi.transition=null,St=1,n)return n()}finally{St=i,gi.transition=t,ht=e,!(ht&6)&&es()}}function $p(){ei=ho.current,Dt(ho)}function _s(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,XM(t)),Jt!==null)for(t=Jt.return;t!==null;){var i=t;switch(Rp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&su();break;case 3:Co(),Dt($n),Dt(Dn),Op();break;case 5:Fp(i);break;case 4:Co();break;case 13:Dt(Ht);break;case 19:Dt(Ht);break;case 10:Ip(i.type._context);break;case 22:case 23:$p()}t=t.return}if(fn=n,Jt=n=qr(n.current,null),_n=ei=e,en=0,el=null,Xp=zu=Ts=0,Xn=Ia=null,ms!==null){for(e=0;e<ms.length;e++)if(t=ms[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}ms=null}return n}function O_(n,e){do{var t=Jt;try{if(Lp(),Uc.current=pu,du){for(var i=Vt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}du=!1}if(Es=0,ln=jt=Vt=null,Pa=!1,Ja=0,Wp.current=null,t===null||t.return===null){en=1,el=e,Jt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=_n,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,f=a,d=f.tag;if(!(f.mode&1)&&(d===0||d===11||d===15)){var u=f.alternate;u?(f.updateQueue=u.updateQueue,f.memoizedState=u.memoizedState,f.lanes=u.lanes):(f.updateQueue=null,f.memoizedState=null)}var m=F0(o);if(m!==null){m.flags&=-257,O0(m,o,a,s,e),m.mode&1&&U0(s,c,e),e=m,l=c;var y=e.updateQueue;if(y===null){var S=new Set;S.add(l),e.updateQueue=S}else y.add(l);break e}else{if(!(e&1)){U0(s,c,e),Zp();break e}l=Error(ye(426))}}else if(zt&&a.mode&1){var _=F0(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),O0(_,o,a,s,e),Cp(Po(l,a));break e}}s=l=Po(l,a),en!==4&&(en=2),Ia===null?Ia=[s]:Ia.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=y_(s,l,e);C0(s,p);break e;case 1:a=l;var h=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof h.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Wr===null||!Wr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=M_(s,a,e);C0(s,M);break e}}s=s.return}while(s!==null)}B_(t)}catch(T){e=T,Jt===t&&t!==null&&(Jt=t=t.return);continue}break}while(!0)}function z_(){var n=mu.current;return mu.current=pu,n===null?pu:n}function Zp(){(en===0||en===3||en===2)&&(en=4),fn===null||!(Ts&268435455)&&!(zu&268435455)||Dr(fn,_n)}function xu(n,e){var t=ht;ht|=2;var i=z_();(fn!==n||_n!==e)&&(ar=null,_s(n,e));do try{gS();break}catch(r){O_(n,r)}while(!0);if(Lp(),ht=t,mu.current=i,Jt!==null)throw Error(ye(261));return fn=null,_n=0,en}function gS(){for(;Jt!==null;)k_(Jt)}function vS(){for(;Jt!==null&&!G1();)k_(Jt)}function k_(n){var e=G_(n.alternate,n,ei);n.memoizedProps=n.pendingProps,e===null?B_(n):Jt=e,Wp.current=null}function B_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=uS(t,e),t!==null){t.flags&=32767,Jt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{en=6,Jt=null;return}}else if(t=cS(t,e,ei),t!==null){Jt=t;return}if(e=e.sibling,e!==null){Jt=e;return}Jt=e=n}while(e!==null);en===0&&(en=5)}function ds(n,e,t){var i=St,r=gi.transition;try{gi.transition=null,St=1,xS(n,e,t,i)}finally{gi.transition=r,St=i}return null}function xS(n,e,t,i){do Mo();while(Or!==null);if(ht&6)throw Error(ye(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ye(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(Q1(n,s),n===fn&&(Jt=fn=null,_n=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Fl||(Fl=!0,V_(jc,function(){return Mo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=gi.transition,gi.transition=null;var o=St;St=1;var a=ht;ht|=4,Wp.current=null,hS(n,t),D_(t,n),zM(zh),tu=!!Oh,zh=Oh=null,n.current=t,dS(t),V1(),ht=a,St=o,gi.transition=s}else n.current=t;if(Fl&&(Fl=!1,Or=n,vu=r),s=n.pendingLanes,s===0&&(Wr=null),q1(t.stateNode),Kn(n,qt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(gu)throw gu=!1,n=rd,rd=null,n;return vu&1&&n.tag!==0&&Mo(),s=n.pendingLanes,s&1?n===sd?Na++:(Na=0,sd=n):Na=0,es(),null}function Mo(){if(Or!==null){var n=yx(vu),e=gi.transition,t=St;try{if(gi.transition=null,St=16>n?16:n,Or===null)var i=!1;else{if(n=Or,Or=null,vu=0,ht&6)throw Error(ye(331));var r=ht;for(ht|=4,Ne=n.current;Ne!==null;){var s=Ne,o=s.child;if(Ne.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Ne=c;Ne!==null;){var f=Ne;switch(f.tag){case 0:case 11:case 15:La(8,f,s)}var d=f.child;if(d!==null)d.return=f,Ne=d;else for(;Ne!==null;){f=Ne;var u=f.sibling,m=f.return;if(L_(f),f===c){Ne=null;break}if(u!==null){u.return=m,Ne=u;break}Ne=m}}}var y=s.alternate;if(y!==null){var S=y.child;if(S!==null){y.child=null;do{var _=S.sibling;S.sibling=null,S=_}while(S!==null)}}Ne=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ne=o;else e:for(;Ne!==null;){if(s=Ne,s.flags&2048)switch(s.tag){case 0:case 11:case 15:La(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Ne=p;break e}Ne=s.return}}var h=n.current;for(Ne=h;Ne!==null;){o=Ne;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Ne=x;else e:for(o=h;Ne!==null;){if(a=Ne,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Ou(9,a)}}catch(T){Xt(a,a.return,T)}if(a===o){Ne=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Ne=M;break e}Ne=a.return}}if(ht=r,es(),Yi&&typeof Yi.onPostCommitFiberRoot=="function")try{Yi.onPostCommitFiberRoot(Cu,n)}catch{}i=!0}return i}finally{St=t,gi.transition=e}}return!1}function K0(n,e,t){e=Po(t,e),e=y_(n,e,1),n=Vr(n,e,1),e=Bn(),n!==null&&(hl(n,1,e),Kn(n,e))}function Xt(n,e,t){if(n.tag===3)K0(n,n,t);else for(;e!==null;){if(e.tag===3){K0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Wr===null||!Wr.has(i))){n=Po(t,n),n=M_(e,n,1),e=Vr(e,n,1),n=Bn(),e!==null&&(hl(e,1,n),Kn(e,n));break}}e=e.return}}function _S(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Bn(),n.pingedLanes|=n.suspendedLanes&t,fn===n&&(_n&t)===t&&(en===4||en===3&&(_n&130023424)===_n&&500>qt()-qp?_s(n,0):Xp|=t),Kn(n,e)}function H_(n,e){e===0&&(n.mode&1?(e=Al,Al<<=1,!(Al&130023424)&&(Al=4194304)):e=1);var t=Bn();n=_r(n,e),n!==null&&(hl(n,e,t),Kn(n,t))}function yS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),H_(n,t)}function MS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ye(314))}i!==null&&i.delete(e),H_(n,t)}var G_;G_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||$n.current)Yn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Yn=!1,lS(n,e,t);Yn=!!(n.flags&131072)}else Yn=!1,zt&&e.flags&1048576&&qx(e,lu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Oc(n,e),n=e.pendingProps;var r=Ao(e,Dn.current);yo(e,t),r=kp(null,e,i,n,r,t);var s=Bp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Zn(i)?(s=!0,ou(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Dp(e),r.updater=Fu,e.stateNode=r,r._reactInternals=e,Yh(e,i,n,t),e=Kh(null,e,i,!0,s,t)):(e.tag=0,zt&&s&&bp(e),zn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Oc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=wS(i),n=Ri(i,n),r){case 0:e=Zh(null,e,i,n,t);break e;case 1:e=B0(null,e,i,n,t);break e;case 11:e=z0(null,e,i,n,t);break e;case 14:e=k0(null,e,i,Ri(i.type,n),t);break e}throw Error(ye(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),Zh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),B0(n,e,i,r,t);case 3:e:{if(T_(e),n===null)throw Error(ye(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Qx(n,e),fu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Po(Error(ye(423)),e),e=H0(n,e,i,t,r);break e}else if(i!==r){r=Po(Error(ye(424)),e),e=H0(n,e,i,t,r);break e}else for(ii=Gr(e.stateNode.containerInfo.firstChild),ri=e,zt=!0,Pi=null,t=Kx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(bo(),i===r){e=yr(n,e,t);break e}zn(n,e,i,t)}e=e.child}return e;case 5:return jx(e),n===null&&Wh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,kh(i,r)?o=null:s!==null&&kh(i,s)&&(e.flags|=32),E_(n,e),zn(n,e,o,t),e.child;case 6:return n===null&&Wh(e),null;case 13:return A_(n,e,t);case 4:return Up(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Ro(e,null,i,t):zn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),z0(n,e,i,r,t);case 7:return zn(n,e,e.pendingProps,t),e.child;case 8:return zn(n,e,e.pendingProps.children,t),e.child;case 12:return zn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Lt(cu,i._currentValue),i._currentValue=o,s!==null)if(Oi(s.value,o)){if(s.children===r.children&&!$n.current){e=yr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=pr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var f=c.pending;f===null?l.next=l:(l.next=f.next,f.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Xh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ye(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Xh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}zn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,yo(e,t),r=vi(r),i=i(r),e.flags|=1,zn(n,e,i,t),e.child;case 14:return i=e.type,r=Ri(i,e.pendingProps),r=Ri(i.type,r),k0(n,e,i,r,t);case 15:return S_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),Oc(n,e),e.tag=1,Zn(i)?(n=!0,ou(e)):n=!1,yo(e,t),__(e,i,r),Yh(e,i,r,t),Kh(null,e,i,!0,n,t);case 19:return b_(n,e,t);case 22:return w_(n,e,t)}throw Error(ye(156,e.tag))};function V_(n,e){return gx(n,e)}function SS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pi(n,e,t,i){return new SS(n,e,t,i)}function Kp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function wS(n){if(typeof n=="function")return Kp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===mp)return 11;if(n===gp)return 14}return 2}function qr(n,e){var t=n.alternate;return t===null?(t=pi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Bc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Kp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case no:return ys(t.children,r,s,e);case pp:o=8,r|=8;break;case vh:return n=pi(12,t,e,r|2),n.elementType=vh,n.lanes=s,n;case xh:return n=pi(13,t,e,r),n.elementType=xh,n.lanes=s,n;case _h:return n=pi(19,t,e,r),n.elementType=_h,n.lanes=s,n;case jv:return ku(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Jv:o=10;break e;case Qv:o=9;break e;case mp:o=11;break e;case gp:o=14;break e;case Pr:o=16,i=null;break e}throw Error(ye(130,n==null?n:typeof n,""))}return e=pi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ys(n,e,t,i){return n=pi(7,n,i,e),n.lanes=t,n}function ku(n,e,t,i){return n=pi(22,n,i,e),n.elementType=jv,n.lanes=t,n.stateNode={isHidden:!1},n}function Ef(n,e,t){return n=pi(6,n,null,e),n.lanes=t,n}function Tf(n,e,t){return e=pi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function ES(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=sf(0),this.expirationTimes=sf(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=sf(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Jp(n,e,t,i,r,s,o,a,l){return n=new ES(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=pi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Dp(s),n}function TS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:to,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function W_(n){if(!n)return $r;n=n._reactInternals;e:{if(Is(n)!==n||n.tag!==1)throw Error(ye(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Zn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ye(171))}if(n.tag===1){var t=n.type;if(Zn(t))return Wx(n,t,e)}return e}function X_(n,e,t,i,r,s,o,a,l){return n=Jp(t,i,!0,n,r,s,o,a,l),n.context=W_(null),t=n.current,i=Bn(),r=Xr(t),s=pr(i,r),s.callback=e??null,Vr(t,s,r),n.current.lanes=r,hl(n,r,i),Kn(n,i),n}function Bu(n,e,t,i){var r=e.current,s=Bn(),o=Xr(r);return t=W_(t),e.context===null?e.context=t:e.pendingContext=t,e=pr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Vr(r,e,o),n!==null&&(Fi(n,r,o,s),Dc(n,r,o)),o}function _u(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function J0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Qp(n,e){J0(n,e),(n=n.alternate)&&J0(n,e)}function AS(){return null}var q_=typeof reportError=="function"?reportError:function(n){console.error(n)};function jp(n){this._internalRoot=n}Hu.prototype.render=jp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ye(409));Bu(n,e,null,null)};Hu.prototype.unmount=jp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;As(function(){Bu(null,n,null,null)}),e[xr]=null}};function Hu(n){this._internalRoot=n}Hu.prototype.unstable_scheduleHydration=function(n){if(n){var e=wx();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Nr.length&&e!==0&&e<Nr[t].priority;t++);Nr.splice(t,0,n),t===0&&Tx(n)}};function em(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Gu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Q0(){}function bS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=_u(o);s.call(c)}}var o=X_(e,i,n,0,null,!1,!1,"",Q0);return n._reactRootContainer=o,n[xr]=o.current,qa(n.nodeType===8?n.parentNode:n),As(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=_u(l);a.call(c)}}var l=Jp(n,0,!1,null,null,!1,!1,"",Q0);return n._reactRootContainer=l,n[xr]=l.current,qa(n.nodeType===8?n.parentNode:n),As(function(){Bu(e,l,t,i)}),l}function Vu(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=_u(o);a.call(l)}}Bu(e,o,n,r)}else o=bS(t,e,n,r,i);return _u(o)}Mx=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=xa(e.pendingLanes);t!==0&&(_p(e,t|1),Kn(e,qt()),!(ht&6)&&(Lo=qt()+500,es()))}break;case 13:As(function(){var i=_r(n,1);if(i!==null){var r=Bn();Fi(i,n,1,r)}}),Qp(n,1)}};yp=function(n){if(n.tag===13){var e=_r(n,134217728);if(e!==null){var t=Bn();Fi(e,n,134217728,t)}Qp(n,134217728)}};Sx=function(n){if(n.tag===13){var e=Xr(n),t=_r(n,e);if(t!==null){var i=Bn();Fi(t,n,e,i)}Qp(n,e)}};wx=function(){return St};Ex=function(n,e){var t=St;try{return St=n,e()}finally{St=t}};Ch=function(n,e,t){switch(e){case"input":if(Sh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Nu(i);if(!r)throw Error(ye(90));tx(i),Sh(i,r)}}}break;case"textarea":ix(n,t);break;case"select":e=t.value,e!=null&&go(n,!!t.multiple,e,!1)}};ux=Yp;fx=As;var RS={usingClientEntryPoint:!1,Events:[pl,oo,Nu,lx,cx,Yp]},na={findFiberByHostInstance:ps,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},CS={bundleType:na.bundleType,version:na.version,rendererPackageName:na.rendererPackageName,rendererConfig:na.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Mr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=px(n),n===null?null:n.stateNode},findFiberByHostInstance:na.findFiberByHostInstance||AS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ol=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ol.isDisabled&&Ol.supportsFiber)try{Cu=Ol.inject(CS),Yi=Ol}catch{}}ai.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=RS;ai.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!em(e))throw Error(ye(200));return TS(n,e,null,t)};ai.createRoot=function(n,e){if(!em(n))throw Error(ye(299));var t=!1,i="",r=q_;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Jp(n,1,!1,null,null,t,!1,i,r),n[xr]=e.current,qa(n.nodeType===8?n.parentNode:n),new jp(e)};ai.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ye(188)):(n=Object.keys(n).join(","),Error(ye(268,n)));return n=px(e),n=n===null?null:n.stateNode,n};ai.flushSync=function(n){return As(n)};ai.hydrate=function(n,e,t){if(!Gu(e))throw Error(ye(200));return Vu(null,n,e,!0,t)};ai.hydrateRoot=function(n,e,t){if(!em(n))throw Error(ye(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=q_;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=X_(e,null,n,1,t??null,r,!1,s,o),n[xr]=e.current,qa(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Hu(e)};ai.render=function(n,e,t){if(!Gu(e))throw Error(ye(200));return Vu(null,n,e,!1,t)};ai.unmountComponentAtNode=function(n){if(!Gu(n))throw Error(ye(40));return n._reactRootContainer?(As(function(){Vu(null,null,n,!1,function(){n._reactRootContainer=null,n[xr]=null})}),!0):!1};ai.unstable_batchedUpdates=Yp;ai.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Gu(t))throw Error(ye(200));if(n==null||n._reactInternals===void 0)throw Error(ye(38));return Vu(n,e,t,!1,i)};ai.version="18.3.1-next-f1338f8080-20240426";function Y_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Y_)}catch(n){console.error(n)}}Y_(),Yv.exports=ai;var PS=Yv.exports,$_,j0=PS;$_=j0.createRoot,j0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tm="187",LS=0,eg=1,IS=2,Hc=1,Z_=2,ya=3,bs=0,Hn=1,mn=2,Ms=0,Da=1,Zr=2,tg=3,ng=4,NS=5,eo=100,DS=101,US=102,FS=103,OS=104,zS=200,kS=201,BS=202,HS=203,K_=204,J_=205,GS=206,VS=207,WS=208,XS=209,qS=210,YS=211,$S=212,ZS=213,KS=214,ld=0,cd=1,ud=2,tl=3,fd=4,hd=5,dd=6,pd=7,Wu=0,JS=1,QS=2,mr=0,nm=1,im=2,rm=3,Xu=4,sm=5,om=6,am=7,Q_=300,Io=301,nl=302,Af=303,bf=304,Rs=1e3,hr=1001,md=1002,gn=1003,jS=1004,zl=1005,vn=1006,Rf=1007,dr=1008,ni=1009,j_=1010,ey=1011,il=1012,lm=1013,Zi=1014,Ii=1015,Ln=1016,cm=1017,um=1018,No=1020,ty=35902,ny=35899,iy=1021,ry=1022,Xi=1023,Kr=1026,zr=1027,qu=1028,fm=1029,Cs=1030,hm=1031,dm=1033,Gc=33776,Vc=33777,Wc=33778,Xc=33779,gd=35840,vd=35841,xd=35842,_d=35843,yd=36196,Md=37492,Sd=37496,wd=37488,Ed=37489,yu=37490,Td=37491,Ad=37808,bd=37809,Rd=37810,Cd=37811,Pd=37812,Ld=37813,Id=37814,Nd=37815,Dd=37816,Ud=37817,Fd=37818,Od=37819,zd=37820,kd=37821,Bd=36492,Hd=36494,Gd=36495,Vd=36283,Wd=36284,Mu=36285,Xd=36286,ew=3200,Do=0,tw=1,Ur="",ti="srgb",Su="srgb-linear",wu="linear",_t="srgb",Cf=7680,nw=519,iw=512,rw=513,sw=514,sy=515,ow=516,aw=517,oy=518,ay=519,lw=35044,ig="300 es",Ni=2e3,rl=2001;function cw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Eu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function uw(){const n=Eu("canvas");return n.style.display="block",n}const rg={};function sg(...n){const e="THREE."+n.shift();console.log(e,...n)}function ly(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $e(...n){n=ly(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function gt(...n){n=ly(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function qc(...n){const e=n.join(" ");e in rg||(rg[e]=!0,$e(...n))}function fw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const hw={[ld]:ld,[ud]:dd,[fd]:fd,[tl]:hd,[cd]:cd,[dd]:ud,[pd]:pd,[hd]:tl};class Ns{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pf=Math.PI/180,qd=180/Math.PI;function Go(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function dw(n,e){return(n%e+e)%e}function Lf(n,e,t){return(1-t)*n+t*e}function pw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function pm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mw(n,e){if(e.constructor===Float32Array)return n;const t=pm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function gw(n,e){if(e.constructor===Float32Array)return n;const t=pm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Dm=class Dm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dm.prototype.isVector2=!0;let Se=Dm;class _i{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],f=i[r+2],d=i[r+3],u=s[o+0],m=s[o+1],y=s[o+2],S=s[o+3];if(d!==S||l!==u||c!==m||f!==y){let _=l*u+c*m+f*y+d*S;_<0&&(u=-u,m=-m,y=-y,S=-S,_=-_);let p=1-a;if(_<.9995){const h=Math.acos(_),x=Math.sin(h);p=Math.sin(p*h)/x,a=Math.sin(a*h)/x,l=l*p+u*a,c=c*p+m*a,f=f*p+y*a,d=d*p+S*a}else{l=l*p+u*a,c=c*p+m*a,f=f*p+y*a,d=d*p+S*a;const h=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=h,c*=h,f*=h,d*=h}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],d=s[o],u=s[o+1],m=s[o+2],y=s[o+3];return e[t]=a*y+f*d+l*m-c*u,e[t+1]=l*y+f*u+c*d-a*m,e[t+2]=c*y+f*m+a*u-l*d,e[t+3]=f*y-a*d-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),d=a(s/2),u=l(i/2),m=l(r/2),y=l(s/2);switch(o){case"XYZ":this._x=u*f*d+c*m*y,this._y=c*m*d-u*f*y,this._z=c*f*y+u*m*d,this._w=c*f*d-u*m*y;break;case"YXZ":this._x=u*f*d+c*m*y,this._y=c*m*d-u*f*y,this._z=c*f*y-u*m*d,this._w=c*f*d+u*m*y;break;case"ZXY":this._x=u*f*d-c*m*y,this._y=c*m*d+u*f*y,this._z=c*f*y+u*m*d,this._w=c*f*d-u*m*y;break;case"ZYX":this._x=u*f*d-c*m*y,this._y=c*m*d+u*f*y,this._z=c*f*y-u*m*d,this._w=c*f*d+u*m*y;break;case"YZX":this._x=u*f*d+c*m*y,this._y=c*m*d+u*f*y,this._z=c*f*y-u*m*d,this._w=c*f*d-u*m*y;break;case"XZY":this._x=u*f*d-c*m*y,this._y=c*m*d-u*f*y,this._z=c*f*y+u*m*d,this._w=c*f*d+u*m*y;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],d=t[10],u=i+a+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(f-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>d){const m=2*Math.sqrt(1+i-a-d);this._w=(f-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-i-d);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+f)/m}else{const m=2*Math.sqrt(1+d-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-i*c,this._z=s*f+o*c+i*l-r*a,this._w=o*f-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Um=class Um{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(og.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(og.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),f=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*f,this.y=i+l*f+a*c-s*d,this.z=r+l*d+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return If.copy(this).projectOnVector(e),this.sub(If)}reflect(e){return this.sub(If.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Um.prototype.isVector3=!0;let H=Um;const If=new H,og=new _i,Fm=class Fm{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],d=i[7],u=i[2],m=i[5],y=i[8],S=r[0],_=r[3],p=r[6],h=r[1],x=r[4],M=r[7],T=r[2],E=r[5],g=r[8];return s[0]=o*S+a*h+l*T,s[3]=o*_+a*x+l*E,s[6]=o*p+a*M+l*g,s[1]=c*S+f*h+d*T,s[4]=c*_+f*x+d*E,s[7]=c*p+f*M+d*g,s[2]=u*S+m*h+y*T,s[5]=u*_+m*x+y*E,s[8]=u*p+m*M+y*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*s*f+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],d=f*o-a*c,u=a*l-f*s,m=c*s-o*l,y=t*d+i*u+r*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/y;return e[0]=d*S,e[1]=(r*c-f*i)*S,e[2]=(a*i-r*o)*S,e[3]=u*S,e[4]=(f*t-r*l)*S,e[5]=(r*s-a*t)*S,e[6]=m*S,e[7]=(i*l-c*t)*S,e[8]=(o*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return qc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nf.makeScale(e,t)),this}rotate(e){return qc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nf.makeRotation(-e)),this}translate(e,t){return qc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fm.prototype.isMatrix3=!0;let Je=Fm;const Nf=new Je,ag=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lg=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vw(){const n={enabled:!0,workingColorSpace:Su,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_t&&(r.r=gr(r.r),r.g=gr(r.g),r.b=gr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(r.r=So(r.r),r.g=So(r.g),r.b=So(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ur?wu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Su]:{primaries:e,whitePoint:i,transfer:wu,toXYZ:ag,fromXYZ:lg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:ag,fromXYZ:lg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),n}const lt=vw();function gr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function So(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ks;class xw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ks===void 0&&(ks=Eu("canvas")),ks.width=e.width,ks.height=e.height;const r=ks.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ks}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Eu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=gr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gr(t[i]/255)*255):t[i]=gr(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _w=0;class mm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_w++}),this.uuid=Go(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Df(r[o].image)):s.push(Df(r[o]))}else s=Df(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Df(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}let yw=0;const Uf=new H;class In extends Ns{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,i=hr,r=hr,s=vn,o=dr,a=Xi,l=ni,c=In.DEFAULT_ANISOTROPY,f=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yw++}),this.uuid=Go(),this.name="",this.source=new mm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uf).x}get height(){return this.source.getSize(Uf).y}get depth(){return this.source.getSize(Uf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Q_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rs:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case md:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rs:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case md:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Q_;In.DEFAULT_ANISOTROPY=1;const Om=class Om{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],m=l[5],y=l[9],S=l[2],_=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-S)<.01&&Math.abs(y-_)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+S)<.1&&Math.abs(y+_)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,M=(m+1)/2,T=(p+1)/2,E=(f+u)/4,g=(d+S)/4,v=(y+_)/4;return x>M&&x>T?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=E/i,s=g/i):M>T?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=E/r,s=v/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=g/s,r=v/s),this.set(i,r,s,t),this}let h=Math.sqrt((_-y)*(_-y)+(d-S)*(d-S)+(u-f)*(u-f));return Math.abs(h)<.001&&(h=1),this.x=(_-y)/h,this.y=(d-S)/h,this.z=(u-f)/h,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Om.prototype.isVector4=!0;let Nt=Om;class Mw extends Ns{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new In({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new mm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends Mw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class cy extends In{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sw extends In{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const bu=class bu{constructor(e,t,i,r,s,o,a,l,c,f,d,u,m,y,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,f,d,u,m,y,S,_)}set(e,t,i,r,s,o,a,l,c,f,d,u,m,y,S,_){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=d,p[14]=u,p[3]=m,p[7]=y,p[11]=S,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Bs.setFromMatrixColumn(e,0).length(),s=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=o*f,m=o*d,y=a*f,S=a*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=m+y*c,t[5]=u-S*c,t[9]=-a*l,t[2]=S-u*c,t[6]=y+m*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*f,m=l*d,y=c*f,S=c*d;t[0]=u+S*a,t[4]=y*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=m*a-y,t[6]=S+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*f,m=l*d,y=c*f,S=c*d;t[0]=u-S*a,t[4]=-o*d,t[8]=y+m*a,t[1]=m+y*a,t[5]=o*f,t[9]=S-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*f,m=o*d,y=a*f,S=a*d;t[0]=l*f,t[4]=y*c-m,t[8]=u*c+S,t[1]=l*d,t[5]=S*c+u,t[9]=m*c-y,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,m=o*c,y=a*l,S=a*c;t[0]=l*f,t[4]=S-u*d,t[8]=y*d+m,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=m*d+y,t[10]=u-S*d}else if(e.order==="XZY"){const u=o*l,m=o*c,y=a*l,S=a*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=u*d+S,t[5]=o*f,t[9]=m*d-y,t[2]=y*d-m,t[6]=a*f,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ww,e,Ew)}lookAt(e,t,i){const r=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Er.crossVectors(i,Qn),Er.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Er.crossVectors(i,Qn)),Er.normalize(),kl.crossVectors(Qn,Er),r[0]=Er.x,r[4]=kl.x,r[8]=Qn.x,r[1]=Er.y,r[5]=kl.y,r[9]=Qn.y,r[2]=Er.z,r[6]=kl.z,r[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],d=i[5],u=i[9],m=i[13],y=i[2],S=i[6],_=i[10],p=i[14],h=i[3],x=i[7],M=i[11],T=i[15],E=r[0],g=r[4],v=r[8],A=r[12],b=r[1],R=r[5],w=r[9],I=r[13],L=r[2],k=r[6],W=r[10],O=r[14],F=r[3],B=r[7],U=r[11],z=r[15];return s[0]=o*E+a*b+l*L+c*F,s[4]=o*g+a*R+l*k+c*B,s[8]=o*v+a*w+l*W+c*U,s[12]=o*A+a*I+l*O+c*z,s[1]=f*E+d*b+u*L+m*F,s[5]=f*g+d*R+u*k+m*B,s[9]=f*v+d*w+u*W+m*U,s[13]=f*A+d*I+u*O+m*z,s[2]=y*E+S*b+_*L+p*F,s[6]=y*g+S*R+_*k+p*B,s[10]=y*v+S*w+_*W+p*U,s[14]=y*A+S*I+_*O+p*z,s[3]=h*E+x*b+M*L+T*F,s[7]=h*g+x*R+M*k+T*B,s[11]=h*v+x*w+M*W+T*U,s[15]=h*A+x*I+M*O+T*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],m=e[14],y=e[3],S=e[7],_=e[11],p=e[15],h=l*m-c*u,x=a*m-c*d,M=a*u-l*d,T=o*m-c*f,E=o*u-l*f,g=o*d-a*f;return t*(S*h-_*x+p*M)-i*(y*h-_*T+p*E)+r*(y*x-S*T+p*g)-s*(y*M-S*E+_*g)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-i*(s*f-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],m=e[11],y=e[12],S=e[13],_=e[14],p=e[15],h=t*a-i*o,x=t*l-r*o,M=t*c-s*o,T=i*l-r*a,E=i*c-s*a,g=r*c-s*l,v=f*S-d*y,A=f*_-u*y,b=f*p-m*y,R=d*_-u*S,w=d*p-m*S,I=u*p-m*_,L=h*I-x*w+M*R+T*b-E*A+g*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/L;return e[0]=(a*I-l*w+c*R)*k,e[1]=(r*w-i*I-s*R)*k,e[2]=(S*g-_*E+p*T)*k,e[3]=(u*E-d*g-m*T)*k,e[4]=(l*b-o*I-c*A)*k,e[5]=(t*I-r*b+s*A)*k,e[6]=(_*M-y*g-p*x)*k,e[7]=(f*g-u*M+m*x)*k,e[8]=(o*w-a*b+c*v)*k,e[9]=(i*b-t*w-s*v)*k,e[10]=(y*E-S*M+p*h)*k,e[11]=(d*M-f*E-m*h)*k,e[12]=(a*A-o*R-l*v)*k,e[13]=(t*R-i*A+r*v)*k,e[14]=(S*x-y*T-_*h)*k,e[15]=(f*T-d*x+u*h)*k,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,f=o+o,d=a+a,u=s*c,m=s*f,y=s*d,S=o*f,_=o*d,p=a*d,h=l*c,x=l*f,M=l*d,T=i.x,E=i.y,g=i.z;return r[0]=(1-(S+p))*T,r[1]=(m+M)*T,r[2]=(y-x)*T,r[3]=0,r[4]=(m-M)*E,r[5]=(1-(u+p))*E,r[6]=(_+h)*E,r[7]=0,r[8]=(y+x)*g,r[9]=(_-h)*g,r[10]=(1-(u+S))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Bs.set(r[0],r[1],r[2]).length();const a=Bs.set(r[4],r[5],r[6]).length(),l=Bs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ti.copy(this);const c=1/o,f=1/a,d=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=f,Ti.elements[5]*=f,Ti.elements[6]*=f,Ti.elements[8]*=d,Ti.elements[9]*=d,Ti.elements[10]*=d,t.setFromRotationMatrix(Ti),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Ni,l=!1){const c=this.elements,f=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),m=(i+r)/(i-r);let y,S;if(l)y=s/(o-s),S=o*s/(o-s);else if(a===Ni)y=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===rl)y=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ni,l=!1){const c=this.elements,f=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),m=-(i+r)/(i-r);let y,S;if(l)y=1/(o-s),S=o/(o-s);else if(a===Ni)y=-2/(o-s),S=-(o+s)/(o-s);else if(a===rl)y=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=y,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};bu.prototype.isMatrix4=!0;let nt=bu;const Bs=new H,Ti=new nt,ww=new H(0,0,0),Ew=new H(1,1,1),Er=new H,kl=new H,Qn=new H,cg=new nt,ug=new _i;class Gn{constructor(e=0,t=0,i=0,r=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],d=r[2],u=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,m),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ug.setFromEuler(this),this.setFromQuaternion(ug,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class uy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Tw=0;const fg=new H,Hs=new _i,er=new nt,Bl=new H,ia=new H,Aw=new H,bw=new _i,hg=new H(1,0,0),dg=new H(0,1,0),pg=new H(0,0,1),mg={type:"added"},Rw={type:"removed"},Gs={type:"childadded",child:null},Ff={type:"childremoved",child:null};class tn extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tw++}),this.uuid=Go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new H,t=new Gn,i=new _i,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new Je}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(hg,e)}rotateY(e){return this.rotateOnAxis(dg,e)}rotateZ(e){return this.rotateOnAxis(pg,e)}translateOnAxis(e,t){return fg.copy(e).applyQuaternion(this.quaternion),this.position.add(fg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hg,e)}translateY(e){return this.translateOnAxis(dg,e)}translateZ(e){return this.translateOnAxis(pg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bl.copy(e):Bl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(ia,Bl,this.up):er.lookAt(Bl,ia,this.up),this.quaternion.setFromRotationMatrix(er),r&&(er.extractRotation(r.matrixWorld),Hs.setFromRotationMatrix(er),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mg),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rw),Ff.child=e,this.dispatchEvent(Ff),Ff.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mg),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,Aw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,bw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),d=o(e.shapes),u=o(e.skeletons),m=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=r,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}tn.DEFAULT_UP=new H(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class un extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cw={type:"move"};class Of{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const S of e.hand.values()){const _=t.getJointPose(S,i),p=this._getHandJoint(c,S);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}const f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),m=.02,y=.005;c.inputState.pinching&&u>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new un;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const fy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},Hl={h:0,s:0,l:0};function zf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class be{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=lt.workingColorSpace){if(e=dw(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=zf(o,s,e+1/3),this.g=zf(o,s,e),this.b=zf(o,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=ti){function i(s){s!==void 0&&parseFloat(s)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){const i=fy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return lt.workingToColorSpace(Rn.copy(this),e),Math.round(tt(Rn.r*255,0,255))*65536+Math.round(tt(Rn.g*255,0,255))*256+Math.round(tt(Rn.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Rn.copy(this),t);const i=Rn.r,r=Rn.g,s=Rn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=f<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=ti){lt.workingToColorSpace(Rn.copy(this),e);const t=Rn.r,i=Rn.g,r=Rn.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+t,Tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tr),e.getHSL(Hl);const i=Lf(Tr.h,Hl.h,t),r=Lf(Tr.s,Hl.s,t),s=Lf(Tr.l,Hl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new be;be.NAMES=fy;class gm{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(e),this.density=t}clone(){return new gm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vm extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ai=new H,tr=new H,kf=new H,nr=new H,Vs=new H,Ws=new H,gg=new H,Bf=new H,Hf=new H,Gf=new H,Vf=new Nt,Wf=new Nt,Xf=new Nt;class Li{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ai.subVectors(e,t),r.cross(Ai);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ai.subVectors(r,t),tr.subVectors(i,t),kf.subVectors(e,t);const o=Ai.dot(Ai),a=Ai.dot(tr),l=Ai.dot(kf),c=tr.dot(tr),f=tr.dot(kf),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,m=(c*l-a*f)*u,y=(o*f-a*l)*u;return s.set(1-m-y,y,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,nr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,nr.x),l.addScaledVector(o,nr.y),l.addScaledVector(a,nr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Vf.setScalar(0),Wf.setScalar(0),Xf.setScalar(0),Vf.fromBufferAttribute(e,t),Wf.fromBufferAttribute(e,i),Xf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Vf,s.x),o.addScaledVector(Wf,s.y),o.addScaledVector(Xf,s.z),o}static isFrontFacing(e,t,i,r){return Ai.subVectors(i,t),tr.subVectors(e,t),Ai.cross(tr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),Ai.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Li.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Vs.subVectors(r,i),Ws.subVectors(s,i),Bf.subVectors(e,i);const l=Vs.dot(Bf),c=Ws.dot(Bf);if(l<=0&&c<=0)return t.copy(i);Hf.subVectors(e,r);const f=Vs.dot(Hf),d=Ws.dot(Hf);if(f>=0&&d<=f)return t.copy(r);const u=l*d-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(i).addScaledVector(Vs,o);Gf.subVectors(e,s);const m=Vs.dot(Gf),y=Ws.dot(Gf);if(y>=0&&m<=y)return t.copy(s);const S=m*c-l*y;if(S<=0&&c>=0&&y<=0)return a=c/(c-y),t.copy(i).addScaledVector(Ws,a);const _=f*y-m*d;if(_<=0&&d-f>=0&&m-y>=0)return gg.subVectors(s,r),a=(d-f)/(d-f+(m-y)),t.copy(r).addScaledVector(gg,a);const p=1/(_+S+u);return o=S*p,a=u*p,t.copy(i).addScaledVector(Vs,o).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ts{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(s,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gl.copy(i.boundingBox)),Gl.applyMatrix4(e.matrixWorld),this.union(Gl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),Vl.subVectors(this.max,ra),Xs.subVectors(e.a,ra),qs.subVectors(e.b,ra),Ys.subVectors(e.c,ra),Ar.subVectors(qs,Xs),br.subVectors(Ys,qs),rs.subVectors(Xs,Ys);let t=[0,-Ar.z,Ar.y,0,-br.z,br.y,0,-rs.z,rs.y,Ar.z,0,-Ar.x,br.z,0,-br.x,rs.z,0,-rs.x,-Ar.y,Ar.x,0,-br.y,br.x,0,-rs.y,rs.x,0];return!qf(t,Xs,qs,Ys,Vl)||(t=[1,0,0,0,1,0,0,0,1],!qf(t,Xs,qs,Ys,Vl))?!1:(Wl.crossVectors(Ar,br),t=[Wl.x,Wl.y,Wl.z],qf(t,Xs,qs,Ys,Vl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ir=[new H,new H,new H,new H,new H,new H,new H,new H],bi=new H,Gl=new ts,Xs=new H,qs=new H,Ys=new H,Ar=new H,br=new H,rs=new H,ra=new H,Vl=new H,Wl=new H,ss=new H;function qf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ss.fromArray(n,s);const a=r.x*Math.abs(ss.x)+r.y*Math.abs(ss.y)+r.z*Math.abs(ss.z),l=e.dot(ss),c=t.dot(ss),f=i.dot(ss);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const $t=new H,Xl=new Se;let Pw=0;class Qt extends Ns{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=lw,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?pm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xl.fromBufferAttribute(this,t),Xl.applyMatrix3(e),this.setXY(t,Xl.x,Xl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mw(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):gw(e,this.array)}}class hy extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class dy extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ve extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Lw=new ts,sa=new H,Yf=new H;class Ds{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Lw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);const t=sa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(sa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(Yf)),this.expandByPoint(sa.copy(e.center).sub(Yf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Iw=0;const ui=new nt,$f=new tn,$s=new H,jn=new ts,oa=new ts,an=new H;class Et extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iw++}),this.uuid=Go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cw(e)?dy:hy)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return $f.lookAt(e),$f.updateMatrix(),this.applyMatrix4($f.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];oa.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(jn.min,oa.min),jn.expandByPoint(an),an.addVectors(jn.max,oa.max),jn.expandByPoint(an)):(jn.expandByPoint(oa.min),jn.expandByPoint(oa.max))}jn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)an.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(e,c),an.add($s)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new H,l[A]=new H;const f=new H,d=new H,u=new H,m=new Se,y=new Se,S=new Se,_=new H,p=new H;function h(A,b,R){c[A]=c[b]=c[R]=1,f.fromBufferAttribute(i,A),d.fromBufferAttribute(i,b),u.fromBufferAttribute(i,R),m.fromBufferAttribute(s,A),y.fromBufferAttribute(s,b),S.fromBufferAttribute(s,R),d.sub(f),u.sub(f),y.sub(m),S.sub(m);const w=1/(y.x*S.y-S.x*y.y);isFinite(w)&&(_.copy(d).multiplyScalar(S.y).addScaledVector(u,-y.y).multiplyScalar(w),p.copy(u).multiplyScalar(y.x).addScaledVector(d,-S.x).multiplyScalar(w),a[A].add(_),a[b].add(_),a[R].add(_),l[A].add(p),l[b].add(p),l[R].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let A=0,b=x.length;A<b;++A){const R=x[A],w=R.start,I=R.count;for(let L=w,k=w+I;L<k;L+=3)h(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new H,T=new H,E=new H,g=new H;function v(A){E.fromBufferAttribute(r,A),g.copy(E);const b=a[A];M.copy(b),M.sub(E.multiplyScalar(E.dot(b))).normalize(),T.crossVectors(g,b);const w=T.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,w)}for(let A=0,b=i.count;A<b;++A)c[A]&&v(A);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);const r=new H,s=new H,o=new H,a=new H,l=new H,c=new H,f=new H,d=new H;if(e)for(let u=0,m=e.count;u<m;u+=3){const y=e.getX(u+0),S=e.getX(u+1),_=e.getX(u+2);r.fromBufferAttribute(t,y),s.fromBufferAttribute(t,S),o.fromBufferAttribute(t,_),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,_),a.add(f),l.add(f),c.add(f),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,d=a.normalized,u=new c.constructor(l.length*f);let m=0,y=0;for(let S=0,_=l.length;S<_;S++){a.isInterleavedBufferAttribute?m=l[S]*a.data.stride+a.offset:m=l[S]*f;for(let p=0;p<f;p++)u[y++]=c[m++]}return new Qt(u,f,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Et,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,d=c.length;f<d;f++){const u=c[f],m=e(u,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){const m=c[d];f.push(m.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(t))}const s=e.morphAttributes;for(const c in s){const f=[],d=s[c];for(let u=0,m=d.length;u<m;u++)f.push(d[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zf=new H,Nw=new H,Dw=new Je;class cr{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Zf.subVectors(i,t).cross(Nw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Zf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Dw.getNormalMatrix(e),r=this.coplanarPoint(Zf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Uw=0;class Ki extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uw++}),this.uuid=Go(),this.name="",this.type="Material",this.blending=Da,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=K_,this.blendDst=J_,this.blendEquation=eo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cf,this.stencilZFail=Cf,this.stencilZPass=Cf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new cr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const rr=new H,Kf=new H,ql=new H,Yl=new H;class xm{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Kf.copy(e).add(t).multiplyScalar(.5),ql.copy(t).sub(e).normalize(),Yl.copy(this.origin).sub(Kf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ql),a=Yl.dot(this.direction),l=-Yl.dot(ql),c=Yl.lengthSq(),f=Math.abs(1-o*o);let d,u,m,y;if(f>0)if(d=o*l-a,u=o*a-l,y=s*f,d>=0)if(u>=-y)if(u<=y){const S=1/f;d*=S,u*=S,m=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u<=-y?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+u*(u+2*l)+c):u<=y?(d=0,u=Math.min(Math.max(-s,-l),s),m=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Kf).addScaledVector(ql,u),m}intersectSphere(e,t){if(e.radius<0)return null;rr.subVectors(e.center,this.origin);const i=rr.dot(this.direction),r=rr.dot(rr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,d=e.x-o.x,u=e.y-o.y,m=e.z-o.z,y=t.x-o.x,S=t.y-o.y,_=t.z-o.z,p=i.x-o.x,h=i.y-o.y,x=i.z-o.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(f);let g,v,A,b,R,w,I,L,k,W,O,F;if(M>=T&&M>=E?(A=l,w=d,k=y,F=p,l>=0?(g=c,v=f,b=u,R=m,I=S,L=_,W=h,O=x):(g=f,v=c,b=m,R=u,I=_,L=S,W=x,O=h)):T>=E?(A=c,w=u,k=S,F=h,c>=0?(g=f,v=l,b=m,R=d,I=_,L=y,W=x,O=p):(g=l,v=f,b=d,R=m,I=y,L=_,W=p,O=x)):(A=f,w=m,k=_,F=x,f>=0?(g=l,v=c,b=d,R=u,I=y,L=S,W=p,O=h):(g=c,v=l,b=u,R=d,I=S,L=y,W=h,O=p)),A===0)return null;const B=g/A,U=v/A,z=1/A,V=b-B*w,ie=R-U*w,K=I-B*k,ee=L-U*k,fe=W-B*F,pe=O-U*F,he=fe*ee-pe*K,Ce=V*pe-ie*fe,Ye=K*ie-ee*V;if(r){if(he<0||Ce<0||Ye<0)return null}else if((he<0||Ce<0||Ye<0)&&(he>0||Ce>0||Ye>0))return null;const Ie=he+Ce+Ye;if(Ie===0)return null;const ze=z*(he*w+Ce*k+Ye*F);return(Ie>0?ze<0:ze>0)?null:this.at(ze/Ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Us extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vg=new nt,os=new xm,$l=new Ds,xg=new H,Zl=new H,Kl=new H,Jl=new H,Jf=new H,Ql=new H,_g=new H,jl=new H;class ct extends tn{constructor(e=new Et,t=new Us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ql.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],d=s[l];f!==0&&(Jf.fromBufferAttribute(d,e),o?Ql.addScaledVector(Jf,f):Ql.addScaledVector(Jf.sub(t),f))}t.add(Ql)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$l.copy(i.boundingSphere),$l.applyMatrix4(s),os.copy(e.ray).recast(e.near),!($l.containsPoint(os.origin)===!1&&(os.intersectSphere($l,xg)===null||os.origin.distanceToSquared(xg)>(e.far-e.near)**2))&&(vg.copy(s).invert(),os.copy(e.ray).applyMatrix4(vg),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,u=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,S=u.length;y<S;y++){const _=u[y],p=o[_.materialIndex],h=Math.max(_.start,m.start),x=Math.min(a.count,Math.min(_.start+_.count,m.start+m.count));for(let M=h,T=x;M<T;M+=3){const E=a.getX(M),g=a.getX(M+1),v=a.getX(M+2);r=ec(this,p,e,i,c,f,d,E,g,v),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const y=Math.max(0,m.start),S=Math.min(a.count,m.start+m.count);for(let _=y,p=S;_<p;_+=3){const h=a.getX(_),x=a.getX(_+1),M=a.getX(_+2);r=ec(this,o,e,i,c,f,d,h,x,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,S=u.length;y<S;y++){const _=u[y],p=o[_.materialIndex],h=Math.max(_.start,m.start),x=Math.min(l.count,Math.min(_.start+_.count,m.start+m.count));for(let M=h,T=x;M<T;M+=3){const E=M,g=M+1,v=M+2;r=ec(this,p,e,i,c,f,d,E,g,v),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const y=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let _=y,p=S;_<p;_+=3){const h=_,x=_+1,M=_+2;r=ec(this,o,e,i,c,f,d,h,x,M),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function Fw(n,e,t,i,r,s,o,a){let l;if(e.side===Hn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===bs,a),l===null)return null;jl.copy(a),jl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(jl);return c<t.near||c>t.far?null:{distance:c,point:jl.clone(),object:n}}function ec(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Zl),n.getVertexPosition(l,Kl),n.getVertexPosition(c,Jl);const f=Fw(n,e,t,i,Zl,Kl,Jl,_g);if(f){const d=new H;Li.getBarycoord(_g,Zl,Kl,Jl,d),r&&(f.uv=Li.getInterpolatedAttribute(r,a,l,c,d,new Se)),s&&(f.uv1=Li.getInterpolatedAttribute(s,a,l,c,d,new Se)),o&&(f.normal=Li.getInterpolatedAttribute(o,a,l,c,d,new H),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new H,materialIndex:0};Li.getNormal(Zl,Kl,Jl,u.normal),f.face=u,f.barycoord=d}return f}class Yu extends In{constructor(e=null,t=1,i=1,r,s,o,a,l,c=gn,f=gn,d,u){super(null,o,a,l,c,f,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yg extends Qt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Zs=new nt,Mg=new nt,tc=[],Sg=new ts,Ow=new nt,aa=new ct,la=new Ds;class gl extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Ow)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ts),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zs),Sg.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Sg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ds),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zs),la.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(i),e.ray.intersectsSphere(la)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Zs),Mg.multiplyMatrices(i,Zs),aa.matrixWorld=Mg,aa.raycast(e,tc);for(let o=0,a=tc.length;o<a;o++){const l=tc[o];l.instanceId=s,l.object=this,t.push(l)}tc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yu(new Float32Array(r*this.count),r,this.count,qu,Ii));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const as=new Ds,zw=new Se(.5,.5),nc=new H;class sl{constructor(e=new cr,t=new cr,i=new cr,r=new cr,s=new cr,o=new cr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],d=s[5],u=s[6],m=s[7],y=s[8],S=s[9],_=s[10],p=s[11],h=s[12],x=s[13],M=s[14],T=s[15];if(r[0].setComponents(c-o,m-f,p-y,T-h).normalize(),r[1].setComponents(c+o,m+f,p+y,T+h).normalize(),r[2].setComponents(c+a,m+d,p+S,T+x).normalize(),r[3].setComponents(c-a,m-d,p-S,T-x).normalize(),i)r[4].setComponents(l,u,_,M).normalize(),r[5].setComponents(c-l,m-u,p-_,T-M).normalize();else if(r[4].setComponents(c-l,m-u,p-_,T-M).normalize(),t===Ni)r[5].setComponents(c+l,m+u,p+_,T+M).normalize();else if(t===rl)r[5].setComponents(l,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);const t=zw.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(nc.x=r.normal.x>0?e.max.x:e.min.x,nc.y=r.normal.y>0?e.max.y:e.min.y,nc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const wg=new nt;class _m{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];wg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new sl),i[r].setFromProjectionMatrix(wg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new _m().copy(this)}}class kw extends Ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Tu=new H,Au=new H,Eg=new nt,ca=new xm,ic=new Ds,Qf=new H,Tg=new H;class Bw extends tn{constructor(e=new Et,t=new kw){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Tu.fromBufferAttribute(t,r-1),Au.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Tu.distanceTo(Au);e.setAttribute("lineDistance",new Ve(i,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ic.copy(i.boundingSphere),ic.applyMatrix4(r),ic.radius+=s,e.ray.intersectsSphere(ic)===!1)return;Eg.copy(r).invert(),ca.copy(e.ray).applyMatrix4(Eg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){const m=Math.max(0,o.start),y=Math.min(f.count,o.start+o.count);for(let S=m,_=y-1;S<_;S+=c){const p=f.getX(S),h=f.getX(S+1),x=rc(this,e,ca,l,p,h,S);x&&t.push(x)}if(this.isLineLoop){const S=f.getX(y-1),_=f.getX(m),p=rc(this,e,ca,l,S,_,y-1);p&&t.push(p)}}else{const m=Math.max(0,o.start),y=Math.min(u.count,o.start+o.count);for(let S=m,_=y-1;S<_;S+=c){const p=rc(this,e,ca,l,S,S+1,S);p&&t.push(p)}if(this.isLineLoop){const S=rc(this,e,ca,l,y-1,m,y-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function rc(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Tu.fromBufferAttribute(a,r),Au.fromBufferAttribute(a,s),t.distanceSqToSegment(Tu,Au,Qf,Tg)>i)return;Qf.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Qf);if(!(c<e.near||c>e.far))return{distance:c,point:Tg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Ag=new H,bg=new H;class Hw extends Bw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Ag.fromBufferAttribute(t,r),bg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Ag.distanceTo(bg);e.setAttribute("lineDistance",new Ve(i,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class py extends Ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Rg=new nt,Yd=new xm,sc=new Ds,oc=new H;class my extends tn{constructor(e=new Et,t=new py){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sc.copy(i.boundingSphere),sc.applyMatrix4(r),sc.radius+=s,e.ray.intersectsSphere(sc)===!1)return;Rg.copy(r).invert(),Yd.copy(e.ray).applyMatrix4(Rg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let y=u,S=m;y<S;y++){const _=c.getX(y);oc.fromBufferAttribute(d,_),Cg(oc,_,l,r,e,t,this)}}else{const u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let y=u,S=m;y<S;y++)oc.fromBufferAttribute(d,y),Cg(oc,y,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Cg(n,e,t,i,r,s,o){const a=Yd.distanceSqToPoint(n);if(a<t){const l=new H;Yd.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class gy extends In{constructor(e=[],t=Io,i,r,s,o,a,l,c,f){super(e,t,i,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Gw extends In{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Uo extends In{constructor(e,t,i=Zi,r,s,o,a=gn,l=gn,c,f=Kr,d=1){if(f!==Kr&&f!==zr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,r,s,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class vy extends Uo{constructor(e,t=Zi,i=Io,r,s,o=gn,a=gn,l,c=Kr){const f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class xy extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Fs extends Et{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],f=[],d=[];let u=0,m=0;y("z","y","x",-1,-1,i,t,e,o,s,0),y("z","y","x",1,-1,i,t,-e,o,s,1),y("x","z","y",1,1,e,i,t,r,o,2),y("x","z","y",1,-1,e,i,-t,r,o,3),y("x","y","z",1,-1,e,t,i,r,s,4),y("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(d,2));function y(S,_,p,h,x,M,T,E,g,v,A){const b=M/g,R=T/v,w=M/2,I=T/2,L=E/2,k=g+1,W=v+1;let O=0,F=0;const B=new H;for(let U=0;U<W;U++){const z=U*R-I;for(let V=0;V<k;V++){const ie=V*b-w;B[S]=ie*h,B[_]=z*x,B[p]=L,c.push(B.x,B.y,B.z),B[S]=0,B[_]=0,B[p]=E>0?1:-1,f.push(B.x,B.y,B.z),d.push(V/g),d.push(1-U/v),O+=1}}for(let U=0;U<v;U++)for(let z=0;z<g;z++){const V=u+z+k*U,ie=u+z+k*(U+1),K=u+(z+1)+k*(U+1),ee=u+(z+1)+k*U;l.push(V,ie,ee),l.push(ie,K,ee),F+=6}a.addGroup(m,F,A),m+=F,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Vo extends Et{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new H,f=new Se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const m=i+d/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[u]/e+1)/2,f.y=(o[u+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Wo extends Et{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],d=[],u=[],m=[];let y=0;const S=[],_=i/2;let p=0;h(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(m,2));function h(){const M=new H,T=new H;let E=0;const g=(t-e)/i;for(let v=0;v<=s;v++){const A=[],b=v/s,R=b*(t-e)+e;for(let w=0;w<=r;w++){const I=w/r,L=I*l+a,k=Math.sin(L),W=Math.cos(L);T.x=R*k,T.y=-b*i+_,T.z=R*W,d.push(T.x,T.y,T.z),M.set(k,g,W).normalize(),u.push(M.x,M.y,M.z),m.push(I,1-b),A.push(y++)}S.push(A)}for(let v=0;v<r;v++)for(let A=0;A<s;A++){const b=S[A][v],R=S[A+1][v],w=S[A+1][v+1],I=S[A][v+1];(e>0||A!==0)&&(f.push(b,R,I),E+=3),(t>0||A!==s-1)&&(f.push(R,w,I),E+=3)}c.addGroup(p,E,0),p+=E}function x(M){const T=y,E=new Se,g=new H;let v=0;const A=M===!0?e:t,b=M===!0?1:-1;for(let w=1;w<=r;w++)d.push(0,_*b,0),u.push(0,b,0),m.push(.5,.5),y++;const R=y;for(let w=0;w<=r;w++){const L=w/r*l+a,k=Math.cos(L),W=Math.sin(L);g.x=A*W,g.y=_*b,g.z=A*k,d.push(g.x,g.y,g.z),u.push(0,b,0),E.x=k*.5+.5,E.y=W*.5*b+.5,m.push(E.x,E.y),y++}for(let w=0;w<r;w++){const I=T+w,L=R+w;M===!0?f.push(L,L+1,I):f.push(L+1,L,I),v+=3}c.addGroup(p,v,M===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vl extends Wo{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new vl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ym extends Et{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),f(),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(s.slice(),3)),this.setAttribute("uv",new Ve(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(h){const x=new H,M=new H,T=new H;for(let E=0;E<t.length;E+=3)m(t[E+0],x),m(t[E+1],M),m(t[E+2],T),l(x,M,T,h)}function l(h,x,M,T){const E=T+1,g=[];for(let v=0;v<=E;v++){g[v]=[];const A=h.clone().lerp(M,v/E),b=x.clone().lerp(M,v/E),R=E-v;for(let w=0;w<=R;w++)w===0&&v===E?g[v][w]=A:g[v][w]=A.clone().lerp(b,w/R)}for(let v=0;v<E;v++)for(let A=0;A<2*(E-v)-1;A++){const b=Math.floor(A/2);A%2===0?(u(g[v][b+1]),u(g[v+1][b]),u(g[v][b])):(u(g[v][b+1]),u(g[v+1][b+1]),u(g[v+1][b]))}}function c(h){const x=new H;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(h),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function f(){const h=new H;for(let x=0;x<s.length;x+=3){h.x=s[x+0],h.y=s[x+1],h.z=s[x+2];const M=_(h)/2/Math.PI+.5,T=p(h)/Math.PI+.5;o.push(M,1-T)}y(),d()}function d(){for(let h=0;h<o.length;h+=6){const x=o[h+0],M=o[h+2],T=o[h+4],E=Math.max(x,M,T),g=Math.min(x,M,T);E>.9&&g<.1&&(x<.2&&(o[h+0]+=1),M<.2&&(o[h+2]+=1),T<.2&&(o[h+4]+=1))}}function u(h){s.push(h.x,h.y,h.z)}function m(h,x){const M=h*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function y(){const h=new H,x=new H,M=new H,T=new H,E=new Se,g=new Se,v=new Se;for(let A=0,b=0;A<s.length;A+=9,b+=6){h.set(s[A+0],s[A+1],s[A+2]),x.set(s[A+3],s[A+4],s[A+5]),M.set(s[A+6],s[A+7],s[A+8]),E.set(o[b+0],o[b+1]),g.set(o[b+2],o[b+3]),v.set(o[b+4],o[b+5]),T.copy(h).add(x).add(M).divideScalar(3);const R=_(T);S(E,b+0,h,R),S(g,b+2,x,R),S(v,b+4,M,R)}}function S(h,x,M,T){T<0&&h.x===1&&(o[x]=h.x-1),M.x===0&&M.z===0&&(o[x]=T/2/Math.PI+.5)}function _(h){return Math.atan2(h.z,-h.x)}function p(h){return Math.atan2(-h.y,Math.sqrt(h.x*h.x+h.z*h.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ym(e.vertices,e.indices,e.radius,e.detail)}}class Ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const f=i[r],u=i[r+1]-f,m=(o-f)/u;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Se:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new H,r=[],s=[],o=[],a=new H,l=new nt;for(let m=0;m<=e;m++){const y=m/e;r[m]=this.getTangentAt(y,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE;const f=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=c&&(c=f,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const y=Math.acos(tt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,y))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(tt(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let y=1;y<=e;y++)s[y].applyMatrix4(l.makeRotationAxis(r[y],m*y)),o[y].crossVectors(r[y],s[y])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Mm extends Ji{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*f-m*d+this.aX,c=u*d+m*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Vw extends Mm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Sm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,f,d){let u=(o-s)/c-(a-s)/(c+f)+(a-o)/f,m=(a-o)/f-(l-o)/(f+d)+(l-a)/d;u*=f,m*=f,r(o,a,u,m)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Pg=new H,Lg=new H,jf=new Sm,eh=new Sm,th=new Sm;class _y extends Ji{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,f;this.closed||a>0?c=r[(a-1)%s]:(Lg.subVectors(r[0],r[1]).add(r[0]),c=Lg);const d=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(Pg.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Pg),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let y=Math.pow(c.distanceToSquared(d),m),S=Math.pow(d.distanceToSquared(u),m),_=Math.pow(u.distanceToSquared(f),m);S<1e-4&&(S=1),y<1e-4&&(y=S),_<1e-4&&(_=S),jf.initNonuniformCatmullRom(c.x,d.x,u.x,f.x,y,S,_),eh.initNonuniformCatmullRom(c.y,d.y,u.y,f.y,y,S,_),th.initNonuniformCatmullRom(c.z,d.z,u.z,f.z,y,S,_)}else this.curveType==="catmullrom"&&(jf.initCatmullRom(c.x,d.x,u.x,f.x,this.tension),eh.initCatmullRom(c.y,d.y,u.y,f.y,this.tension),th.initCatmullRom(c.z,d.z,u.z,f.z,this.tension));return i.set(jf.calc(l),eh.calc(l),th.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ig(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function Ww(n,e){const t=1-n;return t*t*e}function Xw(n,e){return 2*(1-n)*n*e}function qw(n,e){return n*n*e}function Ua(n,e,t,i){return Ww(n,e)+Xw(n,t)+qw(n,i)}function Yw(n,e){const t=1-n;return t*t*t*e}function $w(n,e){const t=1-n;return 3*t*t*n*e}function Zw(n,e){return 3*(1-n)*n*n*e}function Kw(n,e){return n*n*n*e}function Fa(n,e,t,i,r){return Yw(n,e)+$w(n,t)+Zw(n,i)+Kw(n,r)}class yy extends Ji{constructor(e=new Se,t=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Se){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Fa(e,r.x,s.x,o.x,a.x),Fa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jw extends Ji{constructor(e=new H,t=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new H){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Fa(e,r.x,s.x,o.x,a.x),Fa(e,r.y,s.y,o.y,a.y),Fa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class My extends Ji{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qw extends Ji{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sy extends Ji{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ua(e,r.x,s.x,o.x),Ua(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wy extends Ji{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ua(e,r.x,s.x,o.x),Ua(e,r.y,s.y,o.y),Ua(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ey extends Ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],f=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(Ig(a,l.x,c.x,f.x,d.x),Ig(a,l.y,c.y,f.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Se().fromArray(r))}return this}}var $d=Object.freeze({__proto__:null,ArcCurve:Vw,CatmullRomCurve3:_y,CubicBezierCurve:yy,CubicBezierCurve3:Jw,EllipseCurve:Mm,LineCurve:My,LineCurve3:Qw,QuadraticBezierCurve:Sy,QuadraticBezierCurve3:wy,SplineCurve:Ey});class jw extends Ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $d[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new $d[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Ng extends jw{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new My(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Sy(this.currentPoint.clone(),new Se(e,t),new Se(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new yy(this.currentPoint.clone(),new Se(e,t),new Se(i,r),new Se(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Ey(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new Mm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ty extends Ng{constructor(e){super(e),this.uuid=Go(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Ng().fromJSON(r))}return this}}function eE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Ay(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=sE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let f=a,d=l;for(let u=t;u<r;u+=t){const m=n[u],y=n[u+1];m<a&&(a=m),y<l&&(l=y),m>f&&(f=m),y>d&&(d=y)}c=Math.max(f-a,d-l),c=c!==0?32767/c:0}return ol(s,o,t,a,l,c,0),o}function Ay(n,e,t,i,r){let s;if(r===gE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Dg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Dg(o/i|0,n[o],n[o+1],s);return s&&Fo(s,s.next)&&(ll(s),s=s.next),s}function Ps(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Fo(t,t.next)||Gt(t.prev,t,t.next)===0)){if(ll(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ol(n,e,t,i,r,s,o){if(!n)return;!o&&s&&uE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?nE(n,i,r,s):tE(n)){e.push(l.i,n.i,c.i),ll(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=iE(Ps(n),e),ol(n,e,t,i,r,s,2)):o===2&&rE(n,e,t,i,r,s):ol(Ps(n),e,t,i,r,s,1);break}}}function tE(n){const e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,f=Math.min(r,s,o),d=Math.min(a,l,c),u=Math.max(r,s,o),m=Math.max(a,l,c);let y=i.next;for(;y!==e;){if(y.x>=f&&y.x<=u&&y.y>=d&&y.y<=m&&Ma(r,a,s,l,o,c,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function nE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Gt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,f=r.y,d=s.y,u=o.y,m=Math.min(a,l,c),y=Math.min(f,d,u),S=Math.max(a,l,c),_=Math.max(f,d,u),p=Zd(m,y,e,t,i),h=Zd(S,_,e,t,i);let x=n.prevZ,M=n.nextZ;for(;x&&x.z>=p&&M&&M.z<=h;){if(x.x>=m&&x.x<=S&&x.y>=y&&x.y<=_&&x!==r&&x!==o&&Ma(a,f,l,d,c,u,x.x,x.y)&&Gt(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=m&&M.x<=S&&M.y>=y&&M.y<=_&&M!==r&&M!==o&&Ma(a,f,l,d,c,u,M.x,M.y)&&Gt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=m&&x.x<=S&&x.y>=y&&x.y<=_&&x!==r&&x!==o&&Ma(a,f,l,d,c,u,x.x,x.y)&&Gt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=h;){if(M.x>=m&&M.x<=S&&M.y>=y&&M.y<=_&&M!==r&&M!==o&&Ma(a,f,l,d,c,u,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function iE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Fo(i,r)&&Ry(i,t,t.next,r)&&al(i,r)&&al(r,i)&&(e.push(i.i,t.i,r.i),ll(t),ll(t.next),t=n=r),t=t.next}while(t!==n);return Ps(t)}function rE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dE(o,a)){let l=Cy(o,a);o=Ps(o,o.next),l=Ps(l,l.next),ol(o,e,t,i,r,s,0),ol(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function sE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Ay(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(hE(c))}r.sort(oE);for(let s=0;s<r.length;s++)t=aE(r[s],t);return t}function oE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function aE(n,e){const t=lE(n,e);if(!t)return e;const i=Cy(t,n);return Ps(i,i.next),Ps(t,t.next)}function lE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Fo(n,t))return t;do{if(Fo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let f=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&by(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);al(t,n)&&(d<f||d===f&&(t.x>o.x||t.x===o.x&&cE(o,t)))&&(o=t,f=d)}t=t.next}while(t!==a);return o}function cE(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function uE(n,e,t,i){let r=n;do r.z===0&&(r.z=Zd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,fE(r)}function fE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Zd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function hE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function by(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ma(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&by(n,e,t,i,r,s,o,a)}function dE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!pE(n,e)&&(al(n,e)&&al(e,n)&&mE(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||Fo(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Fo(n,e){return n.x===e.x&&n.y===e.y}function Ry(n,e,t,i){const r=lc(Gt(n,e,t)),s=lc(Gt(n,e,i)),o=lc(Gt(t,i,n)),a=lc(Gt(t,i,e));return!!(r!==s&&o!==a||r===0&&ac(n,t,e)||s===0&&ac(n,i,e)||o===0&&ac(t,n,i)||a===0&&ac(t,e,i))}function ac(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function lc(n){return n>0?1:n<0?-1:0}function pE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ry(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function al(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function mE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Cy(n,e){const t=Kd(n.i,n.x,n.y),i=Kd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Dg(n,e,t,i){const r=Kd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ll(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class vE{static triangulate(e,t,i=2){return eE(e,t,i)}}class Oa{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Oa.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Ug(e),Fg(i,e);let o=e.length;t.forEach(Ug);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Fg(i,t[l]);const a=vE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Ug(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Fg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class wm extends ym{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wm(e.radius,e.detail)}}class $u extends Et{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=tt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],f=1/t,d=new H,u=new Se,m=new H,y=new H,S=new H;let _=0,p=0;for(let h=0;h<=e.length-1;h++)switch(h){case 0:_=e[h+1].x-e[h].x,p=e[h+1].y-e[h].y,m.x=p*1,m.y=-_,m.z=p*0,S.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:_=e[h+1].x-e[h].x,p=e[h+1].y-e[h].y,m.x=p*1,m.y=-_,m.z=p*0,y.copy(m),m.x+=S.x,m.y+=S.y,m.z+=S.z,m.normalize(),l.push(m.x,m.y,m.z),S.copy(y)}for(let h=0;h<=t;h++){const x=i+h*f*r,M=Math.sin(x),T=Math.cos(x);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*M,d.y=e[E].y,d.z=e[E].x*T,o.push(d.x,d.y,d.z),u.x=h/t,u.y=E/(e.length-1),a.push(u.x,u.y);const g=l[3*E+0]*M,v=l[3*E+1],A=l[3*E+0]*T;c.push(g,v,A)}}for(let h=0;h<t;h++)for(let x=0;x<e.length-1;x++){const M=x+h*e.length,T=M,E=M+e.length,g=M+e.length+1,v=M+1;s.push(T,E,v),s.push(g,v,E)}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $u(e.points,e.segments,e.phiStart,e.phiLength)}}class Os extends Et{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,d=e/a,u=t/l,m=[],y=[],S=[],_=[];for(let p=0;p<f;p++){const h=p*u-o;for(let x=0;x<c;x++){const M=x*d-s;y.push(M,-h,0),S.push(0,0,1),_.push(x/a),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let h=0;h<a;h++){const x=h+c*p,M=h+c*(p+1),T=h+1+c*(p+1),E=h+1+c*p;m.push(x,M,E),m.push(M,T,E)}this.setIndex(m),this.setAttribute("position",new Ve(y,3)),this.setAttribute("normal",new Ve(S,3)),this.setAttribute("uv",new Ve(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.width,e.height,e.widthSegments,e.heightSegments)}}class xl extends Et{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],f=[];let d=e;const u=(t-e)/r,m=new H,y=new Se;for(let S=0;S<=r;S++){for(let _=0;_<=i;_++){const p=s+_/i*o;m.x=d*Math.cos(p),m.y=d*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),y.x=(m.x/t+1)/2,y.y=(m.y/t+1)/2,f.push(y.x,y.y)}d+=u}for(let S=0;S<r;S++){const _=S*(i+1);for(let p=0;p<i;p++){const h=p+_,x=h,M=h+i+1,T=h+i+2,E=h+1;a.push(x,M,E),a.push(M,T,E)}}this.setIndex(a),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Em extends Et{constructor(e=new Ty([new Se(0,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let f=0;f<e.length;f++)c(e[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(s,3)),this.setAttribute("uv",new Ve(o,2));function c(f){const d=r.length/3,u=f.extractPoints(t);let m=u.shape;const y=u.holes;Oa.isClockWise(m)===!1&&(m=m.reverse());for(let _=0,p=y.length;_<p;_++){const h=y[_];Oa.isClockWise(h)===!0&&(y[_]=h.reverse())}const S=Oa.triangulateShape(m,y);for(let _=0,p=y.length;_<p;_++){const h=y[_];m=m.concat(h)}for(let _=0,p=m.length;_<p;_++){const h=m[_];r.push(h.x,h.y,0),s.push(0,0,1),o.push(h.x,h.y)}for(let _=0,p=S.length;_<p;_++){const h=S[_],x=h[0]+d,M=h[1]+d,T=h[2]+d;i.push(x,M,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return xE(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new Em(i,e.curveSegments)}}function xE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class oi extends Et{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const f=[],d=new H,u=new H,m=[],y=[],S=[],_=[];for(let p=0;p<=i;p++){const h=[],x=p/i,M=o+x*a,T=e*Math.cos(M),E=Math.sqrt(e*e-T*T);let g=0;p===0&&o===0?g=.5/t:p===i&&l===Math.PI&&(g=-.5/t);for(let v=0;v<=t;v++){const A=v/t,b=r+A*s;d.x=-E*Math.cos(b),d.y=T,d.z=E*Math.sin(b),y.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),_.push(A+g,1-x),h.push(c++)}f.push(h)}for(let p=0;p<i;p++)for(let h=0;h<t;h++){const x=f[p][h+1],M=f[p][h],T=f[p+1][h],E=f[p+1][h+1];(p!==0||o>0)&&m.push(x,M,E),(p!==i-1||l<Math.PI)&&m.push(M,T,E)}this.setIndex(m),this.setAttribute("position",new Ve(y,3)),this.setAttribute("normal",new Ve(S,3)),this.setAttribute("uv",new Ve(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xo extends Et{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],f=[],d=[],u=new H,m=new H,y=new H;for(let S=0;S<=i;S++){const _=o+S/i*a;for(let p=0;p<=r;p++){const h=p/r*s;m.x=(e+t*Math.cos(_))*Math.cos(h),m.y=(e+t*Math.cos(_))*Math.sin(h),m.z=t*Math.sin(_),c.push(m.x,m.y,m.z),u.x=e*Math.cos(h),u.y=e*Math.sin(h),y.subVectors(m,u).normalize(),f.push(y.x,y.y,y.z),d.push(p/r),d.push(S/i)}}for(let S=1;S<=i;S++)for(let _=1;_<=r;_++){const p=(r+1)*S+_-1,h=(r+1)*(S-1)+_-1,x=(r+1)*(S-1)+_,M=(r+1)*S+_;l.push(p,h,M),l.push(h,x,M)}this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Tm extends Et{constructor(e=new wy(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new H,l=new H,c=new Se;let f=new H;const d=[],u=[],m=[],y=[];S(),this.setIndex(y),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(m,2));function S(){for(let x=0;x<t;x++)_(x);_(s===!1?t:0),h(),p()}function _(x){f=e.getPointAt(x/t,f);const M=o.normals[x],T=o.binormals[x];for(let E=0;E<=r;E++){const g=E/r*Math.PI*2,v=Math.sin(g),A=-Math.cos(g);l.x=A*M.x+v*T.x,l.y=A*M.y+v*T.y,l.z=A*M.z+v*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let M=1;M<=r;M++){const T=(r+1)*(x-1)+(M-1),E=(r+1)*x+(M-1),g=(r+1)*x+M,v=(r+1)*(x-1)+M;y.push(T,E,v),y.push(E,g,v)}}function h(){for(let x=0;x<=t;x++)for(let M=0;M<=r;M++)c.x=x/t,c.y=M/r,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Tm(new $d[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Oo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Og(r))r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Og(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function On(n){const e={};for(let t=0;t<n.length;t++){const i=Oo(n[t]);for(const r in i)e[r]=i[r]}return e}function Og(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function _E(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Py(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const cl={clone:Oo,merge:On};var yE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ME=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xn extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yE,this.fragmentShader=ME,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oo(e.uniforms),this.uniformsGroups=_E(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new be().setHex(r.value);break;case"v2":this.uniforms[i].value=new Se().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ly extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vs extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class SE extends Ki{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new be(16777215),this.specular=new be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Wu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zg extends Ki{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Iy extends Ki{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Wu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wE extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ew,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class EE extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Zu extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ny extends Zu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const nh=new nt,kg=new H,Bg=new H;class Dy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sl,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;kg.setFromMatrixPosition(e.matrixWorld),t.position.copy(kg),Bg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(nh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===rl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const cc=new H,uc=new _i,ki=new H;class Uy extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cc,uc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cc,uc,ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(cc,uc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cc,uc,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Rr=new H,Hg=new Se,Gg=new Se;class qn extends Uy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qd*2*Math.atan(Math.tan(Pf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,Hg,Gg),t.subVectors(Gg,Hg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Pf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class TE extends Dy{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}}class Am extends Zu{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new TE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class bm extends Uy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class AE extends Dy{constructor(){super(new bm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jd extends Zu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new AE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ks=-90,Js=1;class Qd extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new qn(Ks,Js,e,t);r.layers=this.layers,this.add(r);const s=new qn(Ks,Js,e,t);s.layers=this.layers,this.add(s);const o=new qn(Ks,Js,e,t);o.layers=this.layers,this.add(o);const a=new qn(Ks,Js,e,t);a.layers=this.layers,this.add(a);const l=new qn(Ks,Js,e,t);l.layers=this.layers,this.add(l);const c=new qn(Ks,Js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,m),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}}class bE extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class RE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=CE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function CE(){this._document.hidden===!1&&this.reset()}function Vg(n,e,t,i){const r=PE(i);switch(t){case iy:return n*e;case qu:return n*e/r.components*r.byteLength;case fm:return n*e/r.components*r.byteLength;case Cs:return n*e*2/r.components*r.byteLength;case hm:return n*e*2/r.components*r.byteLength;case ry:return n*e*3/r.components*r.byteLength;case Xi:return n*e*4/r.components*r.byteLength;case dm:return n*e*4/r.components*r.byteLength;case Gc:case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wc:case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vd:case _d:return Math.max(n,16)*Math.max(e,8)/4;case gd:case xd:return Math.max(n,8)*Math.max(e,8)/2;case yd:case Md:case wd:case Ed:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sd:case yu:case Td:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ad:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Rd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ld:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Id:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Dd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ud:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Od:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case kd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Bd:case Hd:case Gd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vd:case Wd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mu:case Xd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function PE(n){switch(n){case ni:case j_:return{byteLength:1,components:1};case il:case ey:case Ln:return{byteLength:2,components:1};case cm:case um:return{byteLength:2,components:4};case Zi:case lm:case Ii:return{byteLength:4,components:1};case ty:case ny:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tm}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function LE(n){const e=new WeakMap;function t(a,l){const c=a.array,f=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const f=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,f);else{d.sort((m,y)=>m.start-y.start);let u=0;for(let m=1;m<d.length;m++){const y=d[u],S=d[m];S.start<=y.start+y.count+1?y.count=Math.max(y.count,S.start+S.count-y.start):(++u,d[u]=S)}d.length=u+1;for(let m=0,y=d.length;m<y;m++){const S=d[m];n.bufferSubData(c,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var IE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NE=`#ifdef USE_ALPHAHASH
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
#endif`,DE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,UE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,OE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zE=`#ifdef USE_AOMAP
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
#endif`,kE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,BE=`#ifdef USE_BATCHING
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
#endif`,HE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,GE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,WE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,XE=`#ifdef USE_IRIDESCENCE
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
#endif`,qE=`#ifdef USE_BUMPMAP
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
#endif`,YE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$E=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ZE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,KE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,JE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,QE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,t2=`#define PI 3.141592653589793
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
} // validated`,n2=`vec3 transformedNormal = objectNormal;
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
#endif`,i2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a2="gl_FragColor = linearToOutputTexel( gl_FragColor );",l2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c2=`#ifdef USE_ENVMAP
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
#endif`,u2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f2=`#ifdef USE_ENVMAP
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
#endif`,h2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d2=`#ifdef USE_ENVMAP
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
#endif`,p2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x2=`#ifdef USE_GRADIENTMAP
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
}`,_2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w2=`#ifdef USE_ENVMAP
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
#endif`,E2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R2=`PhysicalMaterial material;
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
#endif`,C2=`uniform sampler2D dfgLUT;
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
}`,P2=`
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
#endif`,L2=`#if defined( RE_IndirectDiffuse )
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
#endif`,I2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,D2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H2=`#if defined( USE_POINTS_UV )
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
#endif`,G2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X2=`#if defined( USE_MORPHCOLORS )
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
#endif`,q2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y2=`#ifdef USE_MORPHTARGETS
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
#endif`,$2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eT=`#ifdef USE_NORMALMAP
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
#endif`,tT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gT=`float getShadowMask() {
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
}`,vT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xT=`#ifdef USE_SKINNING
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
#endif`,_T=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yT=`#ifdef USE_SKINNING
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
#endif`,MT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ST=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ET=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TT=`#ifdef USE_TRANSMISSION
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
#endif`,AT=`#ifdef USE_TRANSMISSION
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
#endif`,bT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const LT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IT=`uniform sampler2D t2D;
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
}`,NT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DT=`uniform float backgroundBlurriness;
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
}`,UT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OT=`#include <common>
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
}`,zT=`#if DEPTH_PACKING == 3200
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
}`,kT=`#define DISTANCE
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
}`,BT=`#define DISTANCE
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
}`,HT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VT=`uniform float scale;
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
}`,WT=`uniform vec3 diffuse;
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
}`,XT=`#include <common>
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
}`,qT=`uniform vec3 diffuse;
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
}`,YT=`#define LAMBERT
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
}`,$T=`#define LAMBERT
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
}`,ZT=`#define MATCAP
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
}`,KT=`#define MATCAP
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
}`,JT=`#define NORMAL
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
}`,QT=`#define NORMAL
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
}`,jT=`#define PHONG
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
}`,eA=`#define PHONG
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
}`,tA=`#define STANDARD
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
}`,nA=`#define STANDARD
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
}`,iA=`#define TOON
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
}`,rA=`#define TOON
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
}`,sA=`uniform float size;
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
}`,oA=`uniform vec3 diffuse;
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
}`,aA=`#include <common>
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
}`,lA=`uniform vec3 color;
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
}`,cA=`uniform float rotation;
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
}`,uA=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:IE,alphahash_pars_fragment:NE,alphamap_fragment:DE,alphamap_pars_fragment:UE,alphatest_fragment:FE,alphatest_pars_fragment:OE,aomap_fragment:zE,aomap_pars_fragment:kE,batching_pars_vertex:BE,batching_vertex:HE,begin_vertex:GE,beginnormal_vertex:VE,bsdfs:WE,iridescence_fragment:XE,bumpmap_pars_fragment:qE,clipping_planes_fragment:YE,clipping_planes_pars_fragment:$E,clipping_planes_pars_vertex:ZE,clipping_planes_vertex:KE,color_fragment:JE,color_pars_fragment:QE,color_pars_vertex:jE,color_vertex:e2,common:t2,defaultnormal_vertex:n2,displacementmap_pars_vertex:i2,displacementmap_vertex:r2,emissivemap_fragment:s2,emissivemap_pars_fragment:o2,colorspace_fragment:a2,colorspace_pars_fragment:l2,envmap_fragment:c2,envmap_common_pars_fragment:u2,envmap_pars_fragment:f2,envmap_pars_vertex:h2,envmap_physical_pars_fragment:w2,envmap_vertex:d2,fog_vertex:p2,fog_pars_vertex:m2,fog_fragment:g2,fog_pars_fragment:v2,gradientmap_pars_fragment:x2,lightmap_pars_fragment:_2,lights_lambert_fragment:y2,lights_lambert_pars_fragment:M2,lights_pars_begin:S2,lights_toon_fragment:E2,lights_toon_pars_fragment:T2,lights_phong_fragment:A2,lights_phong_pars_fragment:b2,lights_physical_fragment:R2,lights_physical_pars_fragment:C2,lights_fragment_begin:P2,lights_fragment_maps:L2,lights_fragment_end:I2,lightprobes_pars_fragment:N2,logdepthbuf_fragment:D2,logdepthbuf_pars_fragment:U2,logdepthbuf_pars_vertex:F2,logdepthbuf_vertex:O2,map_fragment:z2,map_pars_fragment:k2,map_particle_fragment:B2,map_particle_pars_fragment:H2,metalnessmap_fragment:G2,metalnessmap_pars_fragment:V2,morphinstance_vertex:W2,morphcolor_vertex:X2,morphnormal_vertex:q2,morphtarget_pars_vertex:Y2,morphtarget_vertex:$2,normal_fragment_begin:Z2,normal_fragment_maps:K2,normal_pars_fragment:J2,normal_pars_vertex:Q2,normal_vertex:j2,normalmap_pars_fragment:eT,clearcoat_normal_fragment_begin:tT,clearcoat_normal_fragment_maps:nT,clearcoat_pars_fragment:iT,iridescence_pars_fragment:rT,opaque_fragment:sT,packing:oT,premultiplied_alpha_fragment:aT,project_vertex:lT,dithering_fragment:cT,dithering_pars_fragment:uT,roughnessmap_fragment:fT,roughnessmap_pars_fragment:hT,shadowmap_pars_fragment:dT,shadowmap_pars_vertex:pT,shadowmap_vertex:mT,shadowmask_pars_fragment:gT,skinbase_vertex:vT,skinning_pars_vertex:xT,skinning_vertex:_T,skinnormal_vertex:yT,specularmap_fragment:MT,specularmap_pars_fragment:ST,tonemapping_fragment:wT,tonemapping_pars_fragment:ET,transmission_fragment:TT,transmission_pars_fragment:AT,uv_pars_fragment:bT,uv_pars_vertex:RT,uv_vertex:CT,worldpos_vertex:PT,background_vert:LT,background_frag:IT,backgroundCube_vert:NT,backgroundCube_frag:DT,cube_vert:UT,cube_frag:FT,depth_vert:OT,depth_frag:zT,distance_vert:kT,distance_frag:BT,equirect_vert:HT,equirect_frag:GT,linedashed_vert:VT,linedashed_frag:WT,meshbasic_vert:XT,meshbasic_frag:qT,meshlambert_vert:YT,meshlambert_frag:$T,meshmatcap_vert:ZT,meshmatcap_frag:KT,meshnormal_vert:JT,meshnormal_frag:QT,meshphong_vert:jT,meshphong_frag:eA,meshphysical_vert:tA,meshphysical_frag:nA,meshtoon_vert:iA,meshtoon_frag:rA,points_vert:sA,points_frag:oA,shadow_vert:aA,shadow_frag:lA,sprite_vert:cA,sprite_frag:uA},Pe={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Gi={basic:{uniforms:On([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:On([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:On([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:On([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:On([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new be(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:On([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:On([Pe.points,Pe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:On([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:On([Pe.common,Pe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:On([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:On([Pe.sprite,Pe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:On([Pe.common,Pe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:On([Pe.lights,Pe.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Gi.physical={uniforms:On([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const fc={r:0,b:0,g:0},fA=new nt,Oy=new Je;Oy.set(-1,0,0,0,1,0,0,0,1);function hA(n,e,t,i,r,s){const o=new be(0);let a=r===!0?0:1,l,c,f=null,d=0,u=null;function m(h){let x=h.isScene===!0?h.background:null;if(x&&x.isTexture){const M=h.backgroundBlurriness>0;x=e.get(x,M)}return x}function y(h){let x=!1;const M=m(h);M===null?_(o,a):M&&M.isColor&&(_(M,1),x=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(h,x){const M=m(x);M&&M.isCubeTexture?(c===void 0&&(c=new ct(new Fs(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Oo(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fA.makeRotationFromEuler(x.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Oy),c.material.toneMapped=lt.getTransfer(M.colorSpace)!==_t,(f!==M||d!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,u=n.toneMapping),c.layers.enableAll(),h.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ct(new Os(2,2),new xn({name:"BackgroundMaterial",uniforms:Oo(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=lt.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=M,d=M.version,u=n.toneMapping),l.layers.enableAll(),h.unshift(l,l.geometry,l.material,0,0,null))}function _(h,x){h.getRGB(fc,Py(n)),t.buffers.color.setClear(fc.r,fc.g,fc.b,x,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(h,x=1){o.set(h),a=x,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(h){a=h,_(o,a)},render:y,addToRenderList:S,dispose:p}}function dA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(R,w,I,L,k){let W=!1;const O=d(R,L,I,w);s!==O&&(s=O,c(s.object)),W=m(R,L,I,k),W&&y(R,L,I,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(R,w,I,L),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function f(R){return n.deleteVertexArray(R)}function d(R,w,I,L){const k=L.wireframe===!0;let W=i[w.id];W===void 0&&(W={},i[w.id]=W);const O=R.isInstancedMesh===!0?R.id:0;let F=W[O];F===void 0&&(F={},W[O]=F);let B=F[I.id];B===void 0&&(B={},F[I.id]=B);let U=B[k];return U===void 0&&(U=u(l()),B[k]=U),U}function u(R){const w=[],I=[],L=[];for(let k=0;k<t;k++)w[k]=0,I[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:L,object:R,attributes:{},index:null}}function m(R,w,I,L){const k=s.attributes,W=w.attributes;let O=0;const F=I.getAttributes();for(const B in F)if(F[B].location>=0){const z=k[B];let V=W[B];if(V===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),z===void 0||z.attribute!==V||V&&z.data!==V.data)return!0;O++}return s.attributesNum!==O||s.index!==L}function y(R,w,I,L){const k={},W=w.attributes;let O=0;const F=I.getAttributes();for(const B in F)if(F[B].location>=0){let z=W[B];z===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(z=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(z=R.instanceColor));const V={};V.attribute=z,z&&z.data&&(V.data=z.data),k[B]=V,O++}s.attributes=k,s.attributesNum=O,s.index=L}function S(){const R=s.newAttributes;for(let w=0,I=R.length;w<I;w++)R[w]=0}function _(R){p(R,0)}function p(R,w){const I=s.newAttributes,L=s.enabledAttributes,k=s.attributeDivisors;I[R]=1,L[R]===0&&(n.enableVertexAttribArray(R),L[R]=1),k[R]!==w&&(n.vertexAttribDivisor(R,w),k[R]=w)}function h(){const R=s.newAttributes,w=s.enabledAttributes;for(let I=0,L=w.length;I<L;I++)w[I]!==R[I]&&(n.disableVertexAttribArray(I),w[I]=0)}function x(R,w,I,L,k,W,O){O===!0?n.vertexAttribIPointer(R,w,I,k,W):n.vertexAttribPointer(R,w,I,L,k,W)}function M(R,w,I,L){S();const k=L.attributes,W=I.getAttributes(),O=w.defaultAttributeValues;for(const F in W){const B=W[F];if(B.location>=0){let U=k[F];if(U===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(U=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(U=R.instanceColor)),U!==void 0){const z=U.normalized,V=U.itemSize,ie=e.get(U);if(ie===void 0)continue;const K=ie.buffer,ee=ie.type,fe=ie.bytesPerElement,pe=ee===n.INT||ee===n.UNSIGNED_INT||U.gpuType===lm;if(U.isInterleavedBufferAttribute){const he=U.data,Ce=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Ye=U.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ie=0;Ie<B.locationSize;Ie++)p(B.location+Ie,he.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ie=0;Ie<B.locationSize;Ie++)_(B.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Ie=0;Ie<B.locationSize;Ie++)x(B.location+Ie,V/B.locationSize,ee,z,Ce*fe,(Ye+V/B.locationSize*Ie)*fe,pe)}else{if(U.isInstancedBufferAttribute){for(let he=0;he<B.locationSize;he++)p(B.location+he,U.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let he=0;he<B.locationSize;he++)_(B.location+he);n.bindBuffer(n.ARRAY_BUFFER,K);for(let he=0;he<B.locationSize;he++)x(B.location+he,V/B.locationSize,ee,z,V*fe,V/B.locationSize*he*fe,pe)}}else if(O!==void 0){const z=O[F];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(B.location,z);break;case 3:n.vertexAttrib3fv(B.location,z);break;case 4:n.vertexAttrib4fv(B.location,z);break;default:n.vertexAttrib1fv(B.location,z)}}}}h()}function T(){A();for(const R in i){const w=i[R];for(const I in w){const L=w[I];for(const k in L){const W=L[k];for(const O in W)f(W[O].object),delete W[O];delete L[k]}}delete i[R]}}function E(R){if(i[R.id]===void 0)return;const w=i[R.id];for(const I in w){const L=w[I];for(const k in L){const W=L[k];for(const O in W)f(W[O].object),delete W[O];delete L[k]}}delete i[R.id]}function g(R){for(const w in i){const I=i[w];for(const L in I){const k=I[L];if(k[R.id]===void 0)continue;const W=k[R.id];for(const O in W)f(W[O].object),delete W[O];delete k[R.id]}}}function v(R){for(const w in i){const I=i[w],L=R.isInstancedMesh===!0?R.id:0,k=I[L];if(k!==void 0){for(const W in k){const O=k[W];for(const F in O)f(O[F].object),delete O[F];delete k[W]}delete I[L],Object.keys(I).length===0&&delete i[w]}}}function A(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:_,disableUnusedAttributes:h}}function pA(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let m=0;m<f;m++)u+=c[m];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function mA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(g){return!(g!==Xi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const v=g===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ni&&g!==Ii&&!v&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&($e("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),h=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:h,maxVaryings:x,maxFragmentUniforms:M,maxSamples:T,samples:E}}function gA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new cr,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||i!==0||r;return r=u,i=d.length,m},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,m){const y=d.clippingPlanes,S=d.clipIntersection,_=d.clipShadows,p=n.get(d);if(!r||y===null||y.length===0||s&&!_)s?f(null):c();else{const h=s?0:i,x=h*4;let M=p.clippingState||null;l.value=M,M=f(y,u,x,m);for(let T=0;T!==x;++T)M[T]=t[T];p.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=h}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,m,y){const S=d!==null?d.length:0;let _=null;if(S!==0){if(_=l.value,y!==!0||_===null){const p=m+S*4,h=u.matrixWorldInverse;a.getNormalMatrix(h),(_===null||_.length<p)&&(_=new Float32Array(p));for(let x=0,M=m;x!==S;++x,M+=4)o.copy(d[x]).applyMatrix4(h,a),o.normal.toArray(_,M),_[M+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,_}}class Rm extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new gy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Fs(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:Oo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:Ms});s.uniforms.tEquirect.value=t;const o=new ct(r,s),a=t.minFilter;return t.minFilter===dr&&(t.minFilter=vn),new Qd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Wg=256,vA=3,xA=20,zy=256,ky=16,_A=3,yA=new H,MA=new be;class ul{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qd(1,10,null),this._boxMesh=new ct(new Fs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=yA}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,y=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(MA));const _=new Qd(i,r,f);return _.position.copy(a),_.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=y,e.background=S,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wg,pw(e))}_fromTexture(e,t){e.mapping===Io||e.mapping===nl?this._setSize(e.image.length===0?Wg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Xg(e,!1,!1),i=Math.log2(e)-vA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Xg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Io||e.mapping===nl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=SA(),this._integrationMaterial=wA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ky);for(let o=0;o<=i;o++){const a=ul.lodToRoughness(o,i);if(o>i-_A)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(zy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=EA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Xg(n,e,t){return new Rm(n,{minFilter:dr,generateMipmaps:e,type:Ln,colorSpace:Su,depthBuffer:t})}function _l(n,e,t){return new xn({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Hn,blending:Ms,depthTest:!1,depthWrite:!1})}function SA(){return _l("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zy}u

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
	`)}function wA(){return _l("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ky}},`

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
	`)}function EA(){return _l("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xA}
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
	`)}function qg(){return _l("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yg(){return _l("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function TA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,m=!1){return u==null?null:m?o(u):s(u)}function s(u){if(u&&u.isTexture){const m=u.mapping;if(m===Af||m===bf)if(e.has(u)){const y=e.get(u).texture;return a(y,u.mapping)}else{const y=u.image;if(y&&y.height>0){const S=new Rm(y.height);return S.fromEquirectangularTexture(n,u),e.set(u,S),u.addEventListener("dispose",c),a(S.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const m=u.mapping,y=m===Af||m===bf,S=m===Io||m===nl;if(y||S){let _=t.get(u);const p=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new ul(n)),_=y?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,t.set(u,_),_.texture;if(_!==void 0)return _.texture;{const h=u.image;return y&&h&&h.height>0||S&&h&&l(h)?(i===null&&(i=new ul(n)),_=y?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,t.set(u,_),u.addEventListener("dispose",f),_.texture):null}}}return u}function a(u,m){return m===Af?u.mapping=Io:m===bf&&(u.mapping=nl),u}function l(u){let m=0;const y=6;for(let S=0;S<y;S++)u[S]!==void 0&&m++;return m===y}function c(u){const m=u.target;m.removeEventListener("dispose",c);const y=e.get(m);y!==void 0&&(e.delete(m),y.dispose())}function f(u){const m=u.target;m.removeEventListener("dispose",f);const y=t.get(m);y!==void 0&&(t.delete(m),y.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function AA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&qc("WebGLRenderer: "+i+" extension not supported."),r}}}function bA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(y=>delete r[y]);function a(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(const _ in y.attributes)e.remove(y.attributes[_]);y.removeEventListener("dispose",a),delete r[y.id],o.unregister(y);const S=s.get(y);S&&(e.remove(S),s.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,S){return r[S.id]!==void 0||(S.addEventListener("dispose",a),r[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function f(y){const S=y.attributes;for(const _ in S)e.update(S[_],n.ARRAY_BUFFER)}function d(y){const S=y.index,_=y.attributes.position;let p=0;if(_===void 0)return;const h=S!==null?S.array.length:_.array.length/3-1,x=_.count>=65535?dy:hy,M=new x(Math.ceil(h/3)*6,1),T=M.array;if(S!==null){const g=S.array;p=S.version;for(let v=0,A=0;v<h;v+=3){const b=g[v+0],R=g[v+1],w=g[v+2];T[A++]=b,T[A++]=R,T[A++]=R,T[A++]=w,T[A++]=w,T[A++]=b}}else{p=_.version;for(let g=0,v=0;g<h;g+=3){const A=g+0,b=g+1,R=g+2;T[v++]=A,T[v++]=b,T[v++]=b,T[v++]=R,T[v++]=R,T[v++]=A}}M.version=p;const E=s.get(y);E&&e.remove(E),s.set(y,M)}function u(y){const S=s.get(y);if(S){const _=y.index;_!==null&&S.version<_.version&&d(y)}else d(y);return s.get(y)}function m(){for(const y in r){const S=r[y].deref();S!==void 0&&l(S)}}return{get:c,update:f,getWireframeAttribute:u,dispose:m}}function RA(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,s,d*o),t.update(u,i,1)}function c(d,u,m){m!==0&&(n.drawElementsInstanced(i,u,s,d*o,m),t.update(u,i,m))}function f(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,m);let S=0;for(let _=0;_<m;_++)S+=u[_];t.update(S,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function CA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function PA(n,e,t){const i=new WeakMap,r=new Nt;function s(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let b=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var m=b;u!==void 0&&u.texture.dispose();const y=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;y===!0&&(M=1),S===!0&&(M=2),_===!0&&(M=3);let T=a.attributes.position.count*M,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const g=new Float32Array(T*E*4*d),v=new cy(g,T,E,d);v.type=Ii,v.needsUpdate=!0;const A=M*4;for(let R=0;R<d;R++){const w=p[R],I=h[R],L=x[R],k=T*E*4*R;for(let W=0;W<w.count;W++){const O=W*A;y===!0&&(r.fromBufferAttribute(w,W),g[k+O+0]=r.x,g[k+O+1]=r.y,g[k+O+2]=r.z,g[k+O+3]=0),S===!0&&(r.fromBufferAttribute(I,W),g[k+O+4]=r.x,g[k+O+5]=r.y,g[k+O+6]=r.z,g[k+O+7]=0),_===!0&&(r.fromBufferAttribute(L,W),g[k+O+8]=r.x,g[k+O+9]=r.y,g[k+O+10]=r.z,g[k+O+11]=L.itemSize===4?r.w:1)}}u={count:d,texture:v,size:new Se(T,E)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let y=0;for(let _=0;_<c.length;_++)y+=c[_];const S=a.morphTargetsRelative?1:1-y;l.getUniforms().setValue(n,"morphTargetBaseInfluence",S),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function LA(n,e,t,i,r){let s=new WeakMap;function o(c){const f=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){const m=c.skeleton;s.get(m)!==f&&(m.update(),s.set(m,f))}return u}function a(){s=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const IA={[nm]:"LINEAR_TONE_MAPPING",[im]:"REINHARD_TONE_MAPPING",[rm]:"CINEON_TONE_MAPPING",[Xu]:"ACES_FILMIC_TONE_MAPPING",[om]:"AGX_TONE_MAPPING",[am]:"NEUTRAL_TONE_MAPPING",[sm]:"CUSTOM_TONE_MAPPING"};function NA(n,e,t,i,r,s){const o=new Nn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const f=new Et;f.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ve([0,2,0,0,2,0],2));const d=new Ly({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ct(f,d),m=new bm(-1,1,1,-1,0,1);let y=null,S=null,_=!1,p,h=null,x=[],M=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let g=0;g<x.length;g++){const v=x[g];v.setSize&&v.setSize(T,E)}},this.setEffects=function(T){x=T,M=x.length>0&&x[0].isRenderPass===!0;const E=o.width,g=o.height;x.length>0&&a===null&&(a=new Nn(E,g,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(E,g,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));const v=r===!0&&x.some(A=>A.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&c===null&&(c=new Uo(E,g),s===!0&&(c.format=zr,c.type=No)),o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let A=0;A<x.length;A++){const b=x[A];b.setSize&&b.setSize(E,g),v&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(T,E){if(_||T.toneMapping===mr&&x.length===0)return!1;if(h=E,E!==null){const g=E.width,v=E.height;(o.width!==g||o.height!==v)&&this.setSize(g,v)}return M===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=mr,!0},this.hasRenderPass=function(){return M},this.end=function(T,E){T.toneMapping=p,_=!0;let g=o,v=a;for(let A=0;A<x.length;A++){const b=x[A];b.enabled!==!1&&(b.render(T,v,g,E),b.needsSwap!==!1&&(g=v,v=v===a?l:a))}if(y!==T.outputColorSpace||S!==T.toneMapping){y=T.outputColorSpace,S=T.toneMapping,d.defines={},lt.getTransfer(y)===_t&&(d.defines.SRGB_TRANSFER="");const A=IA[S];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,T.setRenderTarget(h),T.render(u,m),h=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),d.dispose()}}const By=new In,Hy=new Uo(1,1),Gy=new vy(1),Vy=new cy,Wy=new Sw,Xy=new gy,$g=[],Zg=[],Kg=new Float32Array(16),Jg=new Float32Array(9),Qg=new Float32Array(4);function qo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=$g[r];if(s===void 0&&(s=new Float32Array(r),$g[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ku(n,e){let t=Zg[e];t===void 0&&(t=new Int32Array(e),Zg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function DA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function UA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function FA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function OA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function zA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Qg.set(i),n.uniformMatrix2fv(this.addr,!1,Qg),rn(t,i)}}function kA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Jg.set(i),n.uniformMatrix3fv(this.addr,!1,Jg),rn(t,i)}}function BA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Kg.set(i),n.uniformMatrix4fv(this.addr,!1,Kg),rn(t,i)}}function HA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function GA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function VA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function WA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function XA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function YA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function $A(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function Ju(n){return n.version===0&&(n.compareFunction=ay,n.needsUpdate=!0),n}function ZA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Ju(Hy):s=By,t.setTexture2D(e||s,r)}function KA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Wy,r)}function JA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Ju(Gy):s=Xy,t.setTextureCube(e||s,r)}function QA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Vy,r)}function jA(n){switch(n){case 5126:return DA;case 35664:return UA;case 35665:return FA;case 35666:return OA;case 35674:return zA;case 35675:return kA;case 35676:return BA;case 5124:case 35670:return HA;case 35667:case 35671:return GA;case 35668:case 35672:return VA;case 35669:case 35673:return WA;case 5125:return XA;case 36294:return qA;case 36295:return YA;case 36296:return $A;case 35678:case 36198:case 36298:case 36306:case 35682:return ZA;case 35679:case 36299:case 36307:return KA;case 35680:case 36300:case 36308:case 36293:return JA;case 36289:case 36303:case 36311:case 36292:return QA}}function e3(n,e){n.uniform1fv(this.addr,e)}function t3(n,e){const t=qo(e,this.size,2);n.uniform2fv(this.addr,t)}function n3(n,e){const t=qo(e,this.size,3);n.uniform3fv(this.addr,t)}function i3(n,e){const t=qo(e,this.size,4);n.uniform4fv(this.addr,t)}function r3(n,e){const t=qo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function s3(n,e){const t=qo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function o3(n,e){const t=qo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function a3(n,e){n.uniform1iv(this.addr,e)}function l3(n,e){n.uniform2iv(this.addr,e)}function c3(n,e){n.uniform3iv(this.addr,e)}function u3(n,e){n.uniform4iv(this.addr,e)}function f3(n,e){n.uniform1uiv(this.addr,e)}function h3(n,e){n.uniform2uiv(this.addr,e)}function d3(n,e){n.uniform3uiv(this.addr,e)}function p3(n,e){n.uniform4uiv(this.addr,e)}function m3(n,e,t){const i=this.cache,r=e.length,s=Ku(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ju(Hy):o=By;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function g3(n,e,t){const i=this.cache,r=e.length,s=Ku(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Wy,s[o])}function v3(n,e,t){const i=this.cache,r=e.length,s=Ku(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ju(Gy):o=Xy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function x3(n,e,t){const i=this.cache,r=e.length,s=Ku(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Vy,s[o])}function _3(n){switch(n){case 5126:return e3;case 35664:return t3;case 35665:return n3;case 35666:return i3;case 35674:return r3;case 35675:return s3;case 35676:return o3;case 5124:case 35670:return a3;case 35667:case 35671:return l3;case 35668:case 35672:return c3;case 35669:case 35673:return u3;case 5125:return f3;case 36294:return h3;case 36295:return d3;case 36296:return p3;case 35678:case 36198:case 36298:case 36306:case 35682:return m3;case 35679:case 36299:case 36307:return g3;case 35680:case 36300:case 36308:case 36293:return v3;case 36289:case 36303:case 36311:case 36292:return x3}}class y3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jA(t.type)}}class M3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_3(t.type)}}class S3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const ih=/(\w+)(\])?(\[|\.)?/g;function jg(n,e){n.seq.push(e),n.map[e.id]=e}function w3(n,e,t){const i=n.name,r=i.length;for(ih.lastIndex=0;;){const s=ih.exec(i),o=ih.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){jg(t,c===void 0?new y3(a,n,e):new M3(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new S3(a),jg(t,d)),t=d}}}class Yc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);w3(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function ev(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const E3=37297;let T3=0;function A3(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const tv=new Je;function b3(n){lt._getMatrix(tv,lt.workingColorSpace,n);const e=`mat3( ${tv.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case wu:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function nv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+A3(n.getShaderSource(e),a)}else return s}function R3(n,e){const t=b3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const C3={[nm]:"Linear",[im]:"Reinhard",[rm]:"Cineon",[Xu]:"ACESFilmic",[om]:"AgX",[am]:"Neutral",[sm]:"Custom"};function P3(n,e){const t=C3[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const hc=new H;function L3(){lt.getLuminanceCoefficients(hc);const n=hc.x.toFixed(4),e=hc.y.toFixed(4),t=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function N3(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function D3(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Sa(n){return n!==""}function iv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const U3=/^[ \t]*#include +<([\w\d./]+)>/gm;function jd(n){return n.replace(U3,F3)}function F3(n,e){const t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jd(t)}const O3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sv(n){return n.replace(O3,z3)}function z3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ov(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const k3={[Hc]:"SHADOWMAP_TYPE_PCF",[ya]:"SHADOWMAP_TYPE_VSM"};function B3(n){return k3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const H3={[nl]:"ENVMAP_MODE_REFRACTION"};function G3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":H3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const V3={[Wu]:"ENVMAP_BLENDING_MULTIPLY",[JS]:"ENVMAP_BLENDING_MIX",[QS]:"ENVMAP_BLENDING_ADD"};function W3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":V3[n.combine]||"ENVMAP_BLENDING_NONE"}function X3(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=B3(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=G3(t),d=W3(t),u=I3(t),m=N3(s),y=r.createProgram();let S,_,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Sa).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Sa).join(`
`),_.length>0&&(_+=`
`)):(S=[ov(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),_=[ov(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mr?"#define TONE_MAPPING":"",t.toneMapping!==mr?et.tonemapping_pars_fragment:"",t.toneMapping!==mr?P3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,R3("linearToOutputTexel",t.outputColorSpace),L3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),o=jd(o),o=iv(o,t),o=rv(o,t),a=jd(a),a=iv(a,t),a=rv(a,t),o=sv(o),a=sv(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",t.glslVersion===ig?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ig?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const h=p+S+o,x=p+_+a,M=ev(r,r.VERTEX_SHADER,h),T=ev(r,r.FRAGMENT_SHADER,x);r.attachShader(y,M),r.attachShader(y,T),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function E(b){if(n.debug.checkShaderErrors){const R=r.getProgramInfoLog(y)||"",w=r.getShaderInfoLog(M)||"",I=r.getShaderInfoLog(T)||"",L=R.trim(),k=w.trim(),W=I.trim();let O=!0,F=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,M,T);else{const B=nv(r,M,"vertex"),U=nv(r,T,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+B+`
`+U)}else L!==""?$e("WebGLProgram: Program Info Log:",L):(k===""||W==="")&&(F=!1);F&&(b.diagnostics={runnable:O,programLog:L,vertexShader:{log:k,prefix:S},fragmentShader:{log:W,prefix:_}})}r.deleteShader(M),r.deleteShader(T),g=new Yc(r,y),v=D3(r,y)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(y,E3)),A},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T3++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=T,this}let q3=0;class Y3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new $3(e),t.set(e,i)),i}}class $3{constructor(e){this.id=q3++,this.code=e,this.usedTimes=0}}function Z3(n){return n===Cs||n===yu||n===Mu}function K3(n,e,t,i,r,s){const o=new uy,a=new Y3,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function y(g,v,A,b,R,w){const I=b.fog,L=R.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?b.environment:null,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=e.get(g.envMap||k,W),F=u[g.type];let B=i.precision;g.precision!==null&&(B=i.getMaxPrecision(g.precision),B!==g.precision&&$e("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));const U=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,z=U!==void 0?U.length:0;let V=0;L.morphAttributes.position!==void 0&&(V=1),L.morphAttributes.normal!==void 0&&(V=2),L.morphAttributes.color!==void 0&&(V=3);let ie,K,ee,fe;if(F){const ge=Gi[F];ie=ge.vertexShader,K=ge.fragmentShader}else{ie=g.vertexShader,K=g.fragmentShader;const ge=a.getVertexShaderStage(g),Ge=a.getFragmentShaderStage(g);a.update(g,ge,Ge),ee=ge.id,fe=Ge.id}const pe=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),Ce=R.isInstancedMesh===!0,Ye=R.isBatchedMesh===!0,Ie=!!g.map,ze=!!g.matcap,He=!!O,qe=He&&O.isPMREMTexture===!0,vt=!!g.aoMap,dt=!!g.lightMap,Ke=!!g.bumpMap&&g.wireframe===!1,ut=!!g.normalMap,Ut=!!g.displacementMap,xt=!!g.emissiveMap,me=!!g.metalnessMap,Oe=!!g.roughnessMap,je=g.anisotropy>0,X=g.clearcoat>0,pt=g.diffuseRoughness>0,Ze=g.dispersion>0,Xe=g.retroreflectivity>0,ue=g.iridescence>0,We=g.sheen>0,Ee=g.transmission>0,ke=je&&!!g.anisotropyMap,N=X&&!!g.clearcoatMap,C=X&&!!g.clearcoatNormalMap,J=X&&!!g.clearcoatRoughnessMap,ce=pt&&!!g.diffuseRoughnessMap,ae=ue&&!!g.iridescenceMap,xe=ue&&!!g.iridescenceThicknessMap,Me=We&&!!g.sheenColorMap,oe=We&&!!g.sheenRoughnessMap,le=!!g.specularMap,ve=!!g.specularColorMap,G=!!g.specularIntensityMap,ne=Ee&&!!g.transmissionMap,te=Ee&&!!g.thicknessMap,_e=!!g.gradientMap,q=!!g.alphaMap,D=g.alphaTest>0,$=!!g.alphaHash,re=!!g.extensions;let Y=mr;g.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Y=n.toneMapping);const de=qe?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,we={shaderID:F,shaderType:g.type,shaderName:g.name,vertexShader:ie,fragmentShader:K,defines:g.defines,customVertexShaderID:ee,customFragmentShaderID:fe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:Ye,batchingColor:Ye&&R._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&R.instanceColor!==null,instancingMorph:Ce&&R.morphTexture!==null,outputColorSpace:pe===null?n.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ie,matcap:ze,envMap:He,envMapMode:He&&O.mapping,envMapPMREM:qe,envMapMaxLod:qe?de.length-1:null,envMapSize:qe?de[0].width:null,aoMap:vt,lightMap:dt,bumpMap:Ke,normalMap:ut,displacementMap:Ut,emissiveMap:xt,normalMapObjectSpace:ut&&g.normalMapType===tw,normalMapTangentSpace:ut&&g.normalMapType===Do,packedNormalMap:ut&&g.normalMapType===Do&&Z3(g.normalMap.format),metalnessMap:me,roughnessMap:Oe,anisotropy:je,anisotropyMap:ke,clearcoat:X,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:J,diffuseRoughness:pt,diffuseRoughnessMap:ce,dispersion:Ze,retroreflection:Xe,iridescence:ue,iridescenceMap:ae,iridescenceThicknessMap:xe,sheen:We,sheenColorMap:Me,sheenRoughnessMap:oe,specularMap:le,specularColorMap:ve,specularIntensityMap:G,transmission:Ee,transmissionMap:ne,thicknessMap:te,gradientMap:_e,opaque:g.transparent===!1&&g.blending===Da&&g.alphaToCoverage===!1,alphaMap:q,alphaTest:D,alphaHash:$,combine:g.combine,mapUv:Ie&&m(g.map.channel),aoMapUv:vt&&m(g.aoMap.channel),lightMapUv:dt&&m(g.lightMap.channel),bumpMapUv:Ke&&m(g.bumpMap.channel),normalMapUv:ut&&m(g.normalMap.channel),displacementMapUv:Ut&&m(g.displacementMap.channel),emissiveMapUv:xt&&m(g.emissiveMap.channel),metalnessMapUv:me&&m(g.metalnessMap.channel),roughnessMapUv:Oe&&m(g.roughnessMap.channel),anisotropyMapUv:ke&&m(g.anisotropyMap.channel),clearcoatMapUv:N&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:C&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:oe&&m(g.sheenRoughnessMap.channel),specularMapUv:le&&m(g.specularMap.channel),specularColorMapUv:ve&&m(g.specularColorMap.channel),specularIntensityMapUv:G&&m(g.specularIntensityMap.channel),transmissionMapUv:ne&&m(g.transmissionMap.channel),thicknessMapUv:te&&m(g.thicknessMap.channel),alphaMapUv:q&&m(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ut||je),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(Ie||q),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&ut===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:V,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:w.filter(ge=>ge.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Y,decodeVideoTexture:Ie&&g.map.isVideoTexture===!0&&lt.getTransfer(g.map.colorSpace)===_t,decodeVideoTextureEmissive:xt&&g.emissiveMap.isVideoTexture===!0&&lt.getTransfer(g.emissiveMap.colorSpace)===_t,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===mn,flipSided:g.side===Hn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:re&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&g.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function S(g){const v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(const A in g.defines)v.push(A),v.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(_(v,g),p(v,g),v.push(n.outputColorSpace)),v.push(g.customProgramCacheKey),v.join()}function _(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function p(g,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function h(g){const v=u[g.type];let A;if(v){const b=Gi[v];A=cl.clone(b.uniforms)}else A=g.uniforms;return A}function x(g,v){let A=f.get(v);return A!==void 0?++A.usedTimes:(A=new X3(n,v,g,r),c.push(A),f.set(v,A)),A}function M(g){if(--g.usedTimes===0){const v=c.indexOf(g);c[v]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function T(g){a.remove(g)}function E(){a.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:h,acquireProgram:x,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function J3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Q3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function av(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,y,S,_,p){let h=n[e];return h===void 0?(h={id:u.id,object:u,geometry:m,material:y,materialVariant:o(u),groupOrder:S,renderOrder:u.renderOrder,z:_,group:p},n[e]=h):(h.id=u.id,h.object=u,h.geometry=m,h.material=y,h.materialVariant=o(u),h.groupOrder=S,h.renderOrder=u.renderOrder,h.z=_,h.group=p),e++,h}function l(u,m,y,S,_,p,h){h.reversedDepth===!0&&(_=-_);const x=a(u,m,y,S,_,p);y.transmission>0?i.push(x):y.transparent===!0?r.push(x):t.push(x)}function c(u,m,y,S,_,p){const h=a(u,m,y,S,_,p);y.transmission>0?i.unshift(h):y.transparent===!0?r.unshift(h):t.unshift(h)}function f(u,m){t.length>1&&t.sort(u||Q3),i.length>1&&i.sort(m||av),r.length>1&&r.sort(m||av)}function d(){for(let u=e,m=n.length;u<m;u++){const y=n[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:f}}function j3(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new lv,n.set(i,[o])):r>=s.length?(o=new lv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function eb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new be};break;case"SpotLight":t={position:new H,direction:new H,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function tb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let nb=0;function ib(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rb(n){const e=new eb,t=tb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);const r=new H,s=new nt,o=new nt;function a(c){let f=0,d=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let m=0,y=0,S=0,_=0,p=0,h=0,x=0,M=0,T=0,E=0,g=0,v=0,A=0,b=0;c.sort(ib);for(let w=0,I=c.length;w<I;w++){const L=c[w],k=L.color,W=L.intensity,O=L.distance;let F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Cs?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=k.r*W,d+=k.g*W,u+=k.b*W;else if(L.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(L.sh.coefficients[B],W);b++}else if(L.isSunLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const U=L.shadow,z=t.get(L);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[y]=z,i.sunShadowMap[y]=F;const V=U.getViewportCount();for(let ie=0;ie<V;ie++)i.sunShadowMatrix[S+ie]=U.getMatrix(ie),i.sunShadowCascade[S+ie]=U._cascadeData[ie];S+=V,y++}i.sun[m]=B,m++}else if(L.isDirectionalLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const U=L.shadow,z=t.get(L);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,i.directionalShadow[_]=z,i.directionalShadowMap[_]=F,i.directionalShadowMatrix[_]=L.shadow.matrix,T++}i.directional[_]=B,_++}else if(L.isSpotLight){const B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(k).multiplyScalar(W),B.distance=O,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,i.spot[h]=B;const U=L.shadow;if(L.map&&(i.spotLightMap[v]=L.map,v++,U.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[h]=U.matrix,L.castShadow){const z=t.get(L);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,i.spotShadow[h]=z,i.spotShadowMap[h]=F,g++}h++}else if(L.isRectAreaLight){const B=e.get(L);B.color.copy(k).multiplyScalar(W),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=B,x++}else if(L.isPointLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const U=L.shadow,z=t.get(L);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,z.shadowCameraNear=U.camera.near,z.shadowCameraFar=U.camera.far,i.pointShadow[p]=z,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=L.shadow.matrix,E++}i.point[p]=B,p++}else if(L.isHemisphereLight){const B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(W),B.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[M]=B,M++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;const R=i.hash;(R.sunLength!==m||R.directionalLength!==_||R.pointLength!==p||R.spotLength!==h||R.rectAreaLength!==x||R.hemiLength!==M||R.numSunShadows!==y||R.numDirectionalShadows!==T||R.numPointShadows!==E||R.numSpotShadows!==g||R.numSpotMaps!==v||R.numLightProbes!==b)&&(i.sun.length=m,i.directional.length=_,i.spot.length=h,i.rectArea.length=x,i.point.length=p,i.hemi.length=M,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+v-A,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=b,R.sunLength=m,R.directionalLength=_,R.pointLength=p,R.spotLength=h,R.rectAreaLength=x,R.hemiLength=M,R.numSunShadows=y,R.numDirectionalShadows=T,R.numPointShadows=E,R.numSpotShadows=g,R.numSpotMaps=v,R.numLightProbes=b,i.version=nb++)}function l(c,f){let d=0,u=0,m=0,y=0,S=0,_=0;const p=f.matrixWorldInverse;for(let h=0,x=c.length;h<x;h++){const M=c[h];if(M.isSunLight){const T=i.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),d++}else if(M.isDirectionalLight){const T=i.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),u++}else if(M.isSpotLight){const T=i.spot[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),y++}else if(M.isRectAreaLight){const T=i.rectArea[S];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),S++}else if(M.isPointLight){const T=i.point[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){const T=i.hemi[_];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function cv(n){const e=new rb(n),t=[],i=[],r=[];function s(d){f.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function sb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new cv(n),e.set(r,[a])):s>=o.length?(a=new cv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ab=`uniform sampler2D shadow_pass;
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
}`,lb=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],cb=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],uv=new nt,ua=new H,rh=new H;function ub(n,e,t){let i=new sl;const r=new Se,s=new Se,o=new Nt,a=new wE,l=new EE,c={},f=t.maxTextureSize,d={[bs]:Hn,[Hn]:bs,[mn]:mn},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:ob,fragmentShader:ab}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const y=new Et;y.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new ct(y,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let p=this.type;this.render=function(E,g,v){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||E.length===0)return;this.type===Z_&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hc);const A=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),w=n.state;w.setBlending(Ms),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);const I=p!==this.type;I&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=E.length;L<k;L++){const W=E[L],O=W.shadow;if(O===void 0){$e("WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const F=O.getFrameExtents();r.multiply(F),s.copy(O.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/F.x),r.x=s.x*F.x,O.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/F.y),r.y=s.y*F.y,O.mapSize.y=s.y));const B=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=B,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ya){if(W.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Nn(r.x,r.y,{format:Cs,type:Ln,minFilter:vn,magFilter:vn,generateMipmaps:!1}),O.map.texture.name=W.name+".shadowMap",O.map.depthTexture=new Uo(r.x,r.y,Ii),O.map.depthTexture.name=W.name+".shadowMapDepth",O.map.depthTexture.format=Kr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=gn,O.map.depthTexture.magFilter=gn}else W.isPointLight?(O.map=new Rm(r.x),O.map.depthTexture=new vy(r.x,Zi)):(O.map=new Nn(r.x,r.y),O.map.depthTexture=new Uo(r.x,r.y,Zi)),O.map.depthTexture.name=W.name+".shadowMap",O.map.depthTexture.format=Kr,this.type===Hc?(O.map.depthTexture.compareFunction=B?oy:sy,O.map.depthTexture.minFilter=vn,O.map.depthTexture.magFilter=vn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=gn,O.map.depthTexture.magFilter=gn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);const U=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();W.isPointLight!==!0&&O.updateMatrices(W,v);const z=O.camera.layers.mask&4294967294?O.camera.layers:v.layers;for(let V=0;V<U;V++){const ie=O.getCamera(V);if(W.isPointLight){const K=O.camera,ee=O.matrix,fe=W.distance||K.far;fe!==K.far&&(K.far=fe,K.updateProjectionMatrix()),ua.setFromMatrixPosition(W.matrixWorld),K.position.copy(ua),rh.copy(K.position),rh.add(lb[V]),K.up.copy(cb[V]),K.lookAt(rh),K.updateMatrixWorld(),ee.makeTranslation(-ua.x,-ua.y,-ua.z),uv.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(uv,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,V),n.clear();else{V===0&&(n.setRenderTarget(O.map),n.clear());const K=O.getViewport(V);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),w.viewport(o)}i=O.getFrustum(V),M(g,v,ie,W,z,this.type)}O.isPointLightShadow!==!0&&this.type===ya&&h(O,v),O.needsUpdate=!1}p=this.type,_.needsUpdate=!1,n.setRenderTarget(A,b,R)};function h(E,g){const v=e.update(S);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new Nn(r.x,r.y,{format:Cs,type:Ln}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(g,null,v,u,S,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(g,null,v,m,S,null)}function x(E,g,v,A){let b=null;const R=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=v.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const w=b.uuid,I=g.uuid;let L=c[w];L===void 0&&(L={},c[w]=L);let k=L[I];k===void 0&&(k=b.clone(),L[I]=k,g.addEventListener("dispose",T)),b=k}if(b.visible=g.visible,b.wireframe=g.wireframe,A===ya?b.side=g.shadowSide!==null?g.shadowSide:g.side:b.side=g.shadowSide!==null?g.shadowSide:d[g.side],b.alphaMap=g.alphaMap,b.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,b.map=g.map,b.clipShadows=g.clipShadows,b.clippingPlanes=g.clippingPlanes,b.clipIntersection=g.clipIntersection,b.displacementMap=g.displacementMap,b.displacementScale=g.displacementScale,b.displacementBias=g.displacementBias,b.wireframeLinewidth=g.wireframeLinewidth,b.linewidth=g.linewidth,v.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const w=n.properties.get(b);w.light=v}return b}function M(E,g,v,A,b,R){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===ya)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);const L=e.update(E),k=E.material;if(Array.isArray(k)){const W=L.groups;for(let O=0,F=W.length;O<F;O++){const B=W[O],U=k[B.materialIndex];if(U&&U.visible){const z=x(E,U,A,R);E.onBeforeShadow(n,E,g,v,L,z,B),n.renderBufferDirect(v,null,L,z,E,B),E.onAfterShadow(n,E,g,v,L,z,B)}}}else if(k.visible){const W=x(E,k,A,R);E.onBeforeShadow(n,E,g,v,L,W,null),n.renderBufferDirect(v,null,L,W,E,null),E.onAfterShadow(n,E,g,v,L,W,null)}}const I=E.children;for(let L=0,k=I.length;L<k;L++)M(I[L],g,v,A,b,R)}function T(E){E.target.removeEventListener("dispose",T);for(const v in c){const A=c[v],b=E.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}function fb(n,e){function t(){let G=!1;const ne=new Nt;let te=null;const _e=new Nt(0,0,0,0);return{setMask:function(q){te!==q&&!G&&(n.colorMask(q,q,q,q),te=q)},setLocked:function(q){G=q},setClear:function(q,D,$,re,Y){Y===!0&&(q*=re,D*=re,$*=re),ne.set(q,D,$,re),_e.equals(ne)===!1&&(n.clearColor(q,D,$,re),_e.copy(ne))},reset:function(){G=!1,te=null,_e.set(-1,0,0,0)}}}function i(){let G=!1,ne=!1,te=null,_e=null,q=null;return{setReversed:function(D){if(ne!==D){const $=e.get("EXT_clip_control");D?$.clipControlEXT($.LOWER_LEFT_EXT,$.ZERO_TO_ONE_EXT):$.clipControlEXT($.LOWER_LEFT_EXT,$.NEGATIVE_ONE_TO_ONE_EXT),ne=D;const re=q;q=null,this.setClear(re)}},getReversed:function(){return ne},setTest:function(D){D?he(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(D){te!==D&&!G&&(n.depthMask(D),te=D)},setFunc:function(D){if(ne&&(D=hw[D]),_e!==D){switch(D){case ld:n.depthFunc(n.NEVER);break;case cd:n.depthFunc(n.ALWAYS);break;case ud:n.depthFunc(n.LESS);break;case tl:n.depthFunc(n.LEQUAL);break;case fd:n.depthFunc(n.EQUAL);break;case hd:n.depthFunc(n.GEQUAL);break;case dd:n.depthFunc(n.GREATER);break;case pd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=D}},setLocked:function(D){G=D},setClear:function(D){q!==D&&(q=D,ne&&(D=1-D),n.clearDepth(D))},reset:function(){G=!1,te=null,_e=null,q=null,ne=!1}}}function r(){let G=!1,ne=null,te=null,_e=null,q=null,D=null,$=null,re=null,Y=null;return{setTest:function(de){G||(de?he(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(de){ne!==de&&!G&&(n.stencilMask(de),ne=de)},setFunc:function(de,we,ge){(te!==de||_e!==we||q!==ge)&&(n.stencilFunc(de,we,ge),te=de,_e=we,q=ge)},setOp:function(de,we,ge){(D!==de||$!==we||re!==ge)&&(n.stencilOp(de,we,ge),D=de,$=we,re=ge)},setLocked:function(de){G=de},setClear:function(de){Y!==de&&(n.clearStencil(de),Y=de)},reset:function(){G=!1,ne=null,te=null,_e=null,q=null,D=null,$=null,re=null,Y=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let f={},d={},u={},m=new WeakMap,y=[],S=null,_=!1,p=null,h=null,x=null,M=null,T=null,E=null,g=null,v=new be(0,0,0),A=0,b=!1,R=null,w=null,I=null,L=null,k=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,F=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=F>=1):B.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=F>=2);let U=null,z={};const V=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),K=new Nt().fromArray(V),ee=new Nt().fromArray(ie);function fe(G,ne,te,_e){const q=new Uint8Array(4),D=n.createTexture();n.bindTexture(G,D),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $=0;$<te;$++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,q):n.texImage2D(ne+$,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,q);return D}const pe={};pe[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(n.DEPTH_TEST),o.setFunc(tl),Ke(!1),ut(eg),he(n.CULL_FACE),vt(Ms);function he(G){f[G]!==!0&&(n.enable(G),f[G]=!0)}function Ce(G){f[G]!==!1&&(n.disable(G),f[G]=!1)}function Ye(G,ne){return u[G]!==ne?(n.bindFramebuffer(G,ne),u[G]=ne,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ne),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ie(G,ne){let te=y,_e=!1;if(G){te=m.get(ne),te===void 0&&(te=[],m.set(ne,te));const q=G.textures;if(te.length!==q.length||te[0]!==n.COLOR_ATTACHMENT0){for(let D=0,$=q.length;D<$;D++)te[D]=n.COLOR_ATTACHMENT0+D;te.length=q.length,_e=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,_e=!0);_e&&n.drawBuffers(te)}function ze(G){return S!==G?(n.useProgram(G),S=G,!0):!1}const He={[eo]:n.FUNC_ADD,[DS]:n.FUNC_SUBTRACT,[US]:n.FUNC_REVERSE_SUBTRACT};He[FS]=n.MIN,He[OS]=n.MAX;const qe={[zS]:n.ZERO,[kS]:n.ONE,[BS]:n.SRC_COLOR,[K_]:n.SRC_ALPHA,[qS]:n.SRC_ALPHA_SATURATE,[WS]:n.DST_COLOR,[GS]:n.DST_ALPHA,[HS]:n.ONE_MINUS_SRC_COLOR,[J_]:n.ONE_MINUS_SRC_ALPHA,[XS]:n.ONE_MINUS_DST_COLOR,[VS]:n.ONE_MINUS_DST_ALPHA,[YS]:n.CONSTANT_COLOR,[$S]:n.ONE_MINUS_CONSTANT_COLOR,[ZS]:n.CONSTANT_ALPHA,[KS]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(G,ne,te,_e,q,D,$,re,Y,de){if(G===Ms){_===!0&&(Ce(n.BLEND),_=!1);return}if(_===!1&&(he(n.BLEND),_=!0),G!==NS){if(G!==p||de!==b){if((h!==eo||T!==eo)&&(n.blendEquation(n.FUNC_ADD),h=eo,T=eo),de)switch(G){case Da:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zr:n.blendFunc(n.ONE,n.ONE);break;case tg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ng:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:gt("WebGLState: Invalid blending: ",G);break}else switch(G){case Da:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case tg:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ng:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",G);break}x=null,M=null,E=null,g=null,v.set(0,0,0),A=0,p=G,b=de}return}q=q||ne,D=D||te,$=$||_e,(ne!==h||q!==T)&&(n.blendEquationSeparate(He[ne],He[q]),h=ne,T=q),(te!==x||_e!==M||D!==E||$!==g)&&(n.blendFuncSeparate(qe[te],qe[_e],qe[D],qe[$]),x=te,M=_e,E=D,g=$),(re.equals(v)===!1||Y!==A)&&(n.blendColor(re.r,re.g,re.b,Y),v.copy(re),A=Y),p=G,b=!1}function dt(G,ne){G.side===mn?Ce(n.CULL_FACE):he(n.CULL_FACE);let te=G.side===Hn;ne&&(te=!te),Ke(te),G.blending===Da&&G.transparent===!1?vt(Ms):vt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);const _e=G.stencilWrite;a.setTest(_e),_e&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),xt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(G){R!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),R=G)}function ut(G){G!==LS?(he(n.CULL_FACE),G!==w&&(G===eg?n.cullFace(n.BACK):G===IS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),w=G}function Ut(G){G!==I&&(O&&n.lineWidth(G),I=G)}function xt(G,ne,te){G?(he(n.POLYGON_OFFSET_FILL),(L!==ne||k!==te)&&(L=ne,k=te,o.getReversed()&&(ne=-ne,te=-te),n.polygonOffset(ne,te))):Ce(n.POLYGON_OFFSET_FILL)}function me(G){G?he(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function Oe(G){G===void 0&&(G=n.TEXTURE0+W-1),U!==G&&(n.activeTexture(G),U=G)}function je(G,ne,te){te===void 0&&(U===null?te=n.TEXTURE0+W-1:te=U);let _e=z[te];_e===void 0&&(_e={type:void 0,texture:void 0},z[te]=_e),(_e.type!==G||_e.texture!==ne)&&(U!==te&&(n.activeTexture(te),U=te),n.bindTexture(G,ne||pe[G]),_e.type=G,_e.texture=ne)}function X(){const G=z[U];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function pt(){try{n.compressedTexImage2D(...arguments)}catch(G){gt("WebGLState:",G)}}function Ze(){try{n.compressedTexImage3D(...arguments)}catch(G){gt("WebGLState:",G)}}function Xe(){try{n.texSubImage2D(...arguments)}catch(G){gt("WebGLState:",G)}}function ue(){try{n.texSubImage3D(...arguments)}catch(G){gt("WebGLState:",G)}}function We(){try{n.compressedTexSubImage2D(...arguments)}catch(G){gt("WebGLState:",G)}}function Ee(){try{n.compressedTexSubImage3D(...arguments)}catch(G){gt("WebGLState:",G)}}function ke(){try{n.texStorage2D(...arguments)}catch(G){gt("WebGLState:",G)}}function N(){try{n.texStorage3D(...arguments)}catch(G){gt("WebGLState:",G)}}function C(){try{n.texImage2D(...arguments)}catch(G){gt("WebGLState:",G)}}function J(){try{n.texImage3D(...arguments)}catch(G){gt("WebGLState:",G)}}function ce(G){return d[G]!==void 0?d[G]:n.getParameter(G)}function ae(G,ne){d[G]!==ne&&(n.pixelStorei(G,ne),d[G]=ne)}function xe(G){K.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),K.copy(G))}function Me(G){ee.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ee.copy(G))}function oe(G,ne){let te=c.get(ne);te===void 0&&(te=new WeakMap,c.set(ne,te));let _e=te.get(G);_e===void 0&&(_e=n.getUniformBlockIndex(ne,G.name),n.uniformBlockBinding(ne,_e,_e),te.set(G,_e))}function le(G,ne,te){const q=c.get(ne).get(G);l[q]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,q,te),l[q]=te)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},U=null,z={},u={},l={},m=new WeakMap,y=[],S=null,_=!1,p=null,h=null,x=null,M=null,T=null,E=null,g=null,v=new be(0,0,0),A=0,b=!1,R=null,w=null,I=null,L=null,k=null,K.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:he,disable:Ce,bindFramebuffer:Ye,drawBuffers:Ie,useProgram:ze,setBlending:vt,setMaterial:dt,setFlipSided:Ke,setCullFace:ut,setLineWidth:Ut,setPolygonOffset:xt,setScissorTest:me,activeTexture:Oe,bindTexture:je,unbindTexture:X,compressedTexImage2D:pt,compressedTexImage3D:Ze,texImage2D:C,texImage3D:J,pixelStorei:ae,getParameter:ce,updateUBOMapping:oe,uniformBlockBinding:le,texStorage2D:ke,texStorage3D:N,texSubImage2D:Xe,texSubImage3D:ue,compressedTexSubImage2D:We,compressedTexSubImage3D:Ee,scissor:xe,viewport:Me,reset:ve}}function hb(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,f=new WeakMap,d=new Set;let u;const m=new WeakMap,y=new Set,S=new FinalizationRegistry(N=>y.delete(N));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,C){return _?new OffscreenCanvas(N,C):Eu("canvas")}function h(N,C,J){let ce=1;const ae=ke(N);if((ae.width>J||ae.height>J)&&(ce=J/Math.max(ae.width,ae.height)),ce<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const xe=Math.floor(ce*ae.width),Me=Math.floor(ce*ae.height);u===void 0&&(u=p(xe,Me));const oe=C?p(xe,Me):u;return oe.width=xe,oe.height=Me,oe.getContext("2d").drawImage(N,0,0,xe,Me),$e("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+xe+"x"+Me+")."),oe}else return"data"in N&&$e("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),N;return N}function x(N){return N.generateMipmaps}function M(N){n.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(N,C,J,ce,ae,xe=!1){if(N!==null){if(n[N]!==void 0)return n[N];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Me;ce&&(Me=e.get("EXT_texture_norm16"),Me||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=C;if(C===n.RED&&(J===n.FLOAT&&(oe=n.R32F),J===n.HALF_FLOAT&&(oe=n.R16F),J===n.UNSIGNED_BYTE&&(oe=n.R8),J===n.UNSIGNED_SHORT&&Me&&(oe=Me.R16_EXT),J===n.SHORT&&Me&&(oe=Me.R16_SNORM_EXT)),C===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(oe=n.R8UI),J===n.UNSIGNED_SHORT&&(oe=n.R16UI),J===n.UNSIGNED_INT&&(oe=n.R32UI),J===n.BYTE&&(oe=n.R8I),J===n.SHORT&&(oe=n.R16I),J===n.INT&&(oe=n.R32I)),C===n.RG&&(J===n.FLOAT&&(oe=n.RG32F),J===n.HALF_FLOAT&&(oe=n.RG16F),J===n.UNSIGNED_BYTE&&(oe=n.RG8),J===n.UNSIGNED_SHORT&&Me&&(oe=Me.RG16_EXT),J===n.SHORT&&Me&&(oe=Me.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(oe=n.RG8UI),J===n.UNSIGNED_SHORT&&(oe=n.RG16UI),J===n.UNSIGNED_INT&&(oe=n.RG32UI),J===n.BYTE&&(oe=n.RG8I),J===n.SHORT&&(oe=n.RG16I),J===n.INT&&(oe=n.RG32I)),C===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),J===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),J===n.UNSIGNED_INT&&(oe=n.RGB32UI),J===n.BYTE&&(oe=n.RGB8I),J===n.SHORT&&(oe=n.RGB16I),J===n.INT&&(oe=n.RGB32I)),C===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),J===n.UNSIGNED_INT&&(oe=n.RGBA32UI),J===n.BYTE&&(oe=n.RGBA8I),J===n.SHORT&&(oe=n.RGBA16I),J===n.INT&&(oe=n.RGBA32I)),C===n.RGB&&(J===n.UNSIGNED_SHORT&&Me&&(oe=Me.RGB16_EXT),J===n.SHORT&&Me&&(oe=Me.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),C===n.RGBA){const le=xe?wu:lt.getTransfer(ae);J===n.FLOAT&&(oe=n.RGBA32F),J===n.HALF_FLOAT&&(oe=n.RGBA16F),J===n.UNSIGNED_BYTE&&(oe=le===_t?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Me&&(oe=Me.RGBA16_EXT),J===n.SHORT&&Me&&(oe=Me.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function g(N,C){let J;return N?C===null||C===Zi||C===No?J=n.DEPTH24_STENCIL8:C===Ii?J=n.DEPTH32F_STENCIL8:C===il&&(J=n.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Zi||C===No?J=n.DEPTH_COMPONENT24:C===Ii?J=n.DEPTH_COMPONENT32F:C===il&&(J=n.DEPTH_COMPONENT16),J}function v(N,C){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==gn&&N.minFilter!==vn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function A(N){const C=new WeakRef(N);i.get(N).__ref=C,y.add(C),S.register(N,C,C)}function b(N){const C=i.get(N).__ref;C!==void 0&&(y.delete(C),S.unregister(C))}function R(N){I(N.target)}function w(N){L(N.target)}function I(N){N.removeEventListener("dispose",R),b(N),W(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&d.delete(N)}function L(N){N.removeEventListener("dispose",w),b(N),F(N)}function k(){for(const N of y){const C=N.deref();C!==void 0&&(C.isRenderTarget===!0?L(C):I(C))}y.clear(),d.clear()}function W(N){const C=i.get(N);if(C.__webglInit===void 0)return;const J=N.source,ce=m.get(J);if(ce){const ae=ce[C.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&O(N),Object.keys(ce).length===0&&m.delete(J)}i.remove(N)}function O(N){const C=i.get(N);n.deleteTexture(C.__webglTexture);const J=N.source,ce=m.get(J);delete ce[C.__cacheKey],o.memory.textures--}function F(N){const C=i.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();const J=N.depthTexture;if(J&&J.renderTarget===N&&I(J),N.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(C.__webglFramebuffer[ae]))for(let xe=0;xe<C.__webglFramebuffer[ae].length;xe++)n.deleteFramebuffer(C.__webglFramebuffer[ae][xe]);else n.deleteFramebuffer(C.__webglFramebuffer[ae]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ae])}else{if(Array.isArray(C.__webglFramebuffer))for(let ae=0;ae<C.__webglFramebuffer.length;ae++)n.deleteFramebuffer(C.__webglFramebuffer[ae]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ae=0;ae<C.__webglColorRenderbuffer.length;ae++)C.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ae]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ce=N.textures;for(let ae=0,xe=ce.length;ae<xe;ae++){const Me=i.get(ce[ae]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),o.memory.textures--),i.remove(ce[ae])}i.remove(N)}let B=0;function U(){B=0}function z(){return B}function V(N){B=N}function ie(){const N=B;return N>=r.maxTextures&&$e("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,N}function K(N){const C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function ee(N,C){const J=i.get(N);if(N.isVideoTexture&&We(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){const ce=N.image;if(ce===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(J,N,C);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+C)}function fe(N,C){const J=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){dt(J,N,C);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+C)}function pe(N,C){const J=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){dt(J,N,C);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+C)}function he(N,C){const J=i.get(N);if(N.version>0&&J.__version!==N.version){Ke(J,N,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+C)}const Ce={[Rs]:n.REPEAT,[hr]:n.CLAMP_TO_EDGE,[md]:n.MIRRORED_REPEAT},Ye={[gn]:n.NEAREST,[jS]:n.NEAREST_MIPMAP_NEAREST,[zl]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[Rf]:n.LINEAR_MIPMAP_NEAREST,[dr]:n.LINEAR_MIPMAP_LINEAR},Ie={[iw]:n.NEVER,[ay]:n.ALWAYS,[rw]:n.LESS,[sy]:n.LEQUAL,[sw]:n.EQUAL,[oy]:n.GEQUAL,[ow]:n.GREATER,[aw]:n.NOTEQUAL};function ze(N,C){if(C.type===Ii&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===vn||C.magFilter===Rf||C.magFilter===zl||C.magFilter===dr||C.minFilter===vn||C.minFilter===Rf||C.minFilter===zl||C.minFilter===dr)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Ce[C.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Ce[C.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Ce[C.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Ye[C.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Ye[C.minFilter]),C.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Ie[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===gn||C.minFilter!==zl&&C.minFilter!==dr||C.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function He(N,C){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",R),A(C));const ce=C.source;let ae=m.get(ce);ae===void 0&&(ae={},m.set(ce,ae));const xe=K(C);if(xe!==N.__cacheKey){ae[xe]===void 0&&(ae[xe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ae[xe].usedTimes++;const Me=ae[N.__cacheKey];Me!==void 0&&(ae[N.__cacheKey].usedTimes--,Me.usedTimes===0&&O(C)),N.__cacheKey=xe,N.__webglTexture=ae[xe].texture}return J}function qe(N,C,J){return Math.floor(Math.floor(N/J)/C)}function vt(N,C,J,ce){const xe=N.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,J,ce,C.data);else{xe.sort((G,ne)=>G.start-ne.start);let Me=0;for(let G=1;G<xe.length;G++){const ne=xe[Me],te=xe[G],_e=ne.start+ne.count,q=qe(te.start,C.width,4),D=qe(ne.start,C.width,4);te.start<=_e+1&&q===D&&qe(te.start+te.count-1,C.width,4)===q?ne.count=Math.max(ne.count,te.start+te.count-ne.start):(++Me,xe[Me]=te)}xe.length=Me+1;const oe=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let G=0,ne=xe.length;G<ne;G++){const te=xe[G],_e=Math.floor(te.start/4),q=Math.ceil(te.count/4),D=_e%C.width,$=Math.floor(_e/C.width),re=q,Y=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,D),t.pixelStorei(n.UNPACK_SKIP_ROWS,$),t.texSubImage2D(n.TEXTURE_2D,0,D,$,re,Y,J,ce,C.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function dt(N,C,J){let ce=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ce=n.TEXTURE_3D);const ae=He(N,C),xe=C.source;t.bindTexture(ce,N.__webglTexture,n.TEXTURE0+J);const Me=i.get(xe);if(xe.version!==Me.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const Y=lt.getPrimaries(lt.workingColorSpace),de=C.colorSpace===Ur?null:lt.getPrimaries(C.colorSpace),we=C.colorSpace===Ur||Y===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let le=h(C.image,!1,r.maxTextureSize);le=Ee(C,le);const ve=s.convert(C.format,C.colorSpace),G=s.convert(C.type);let ne=E(C.internalFormat,ve,G,C.normalized,C.colorSpace,C.isVideoTexture);ze(ce,C);let te;const _e=C.mipmaps,q=C.isVideoTexture!==!0,D=Me.__version===void 0||ae===!0,$=xe.dataReady,re=v(C,le);if(C.isDepthTexture)ne=g(C.format===zr,C.type),D&&(q?t.texStorage2D(n.TEXTURE_2D,1,ne,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,ne,le.width,le.height,0,ve,G,null));else if(C.isDataTexture)if(_e.length>0){q&&D&&t.texStorage2D(n.TEXTURE_2D,re,ne,_e[0].width,_e[0].height);for(let Y=0,de=_e.length;Y<de;Y++)te=_e[Y],q?$&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,te.width,te.height,ve,G,te.data):t.texImage2D(n.TEXTURE_2D,Y,ne,te.width,te.height,0,ve,G,te.data);C.generateMipmaps=!1}else q?(D&&t.texStorage2D(n.TEXTURE_2D,re,ne,le.width,le.height),$&&vt(C,le,ve,G)):t.texImage2D(n.TEXTURE_2D,0,ne,le.width,le.height,0,ve,G,le.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){q&&D&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,ne,_e[0].width,_e[0].height,le.depth);for(let Y=0,de=_e.length;Y<de;Y++)if(te=_e[Y],C.format!==Xi)if(ve!==null)if(q){if($)if(C.layerUpdates.size>0){const we=Vg(te.width,te.height,C.format,C.type);for(const ge of C.layerUpdates){const Ge=te.data.subarray(ge*we/te.data.BYTES_PER_ELEMENT,(ge+1)*we/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ge,te.width,te.height,1,ve,Ge)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,te.width,te.height,le.depth,ve,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,ne,te.width,te.height,le.depth,0,te.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,te.width,te.height,le.depth,ve,G,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,ne,te.width,te.height,le.depth,0,ve,G,te.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{q&&D&&t.texStorage2D(n.TEXTURE_2D,re,ne,_e[0].width,_e[0].height);for(let Y=0,de=_e.length;Y<de;Y++)te=_e[Y],C.format!==Xi?ve!==null?q?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,te.width,te.height,ve,te.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,ne,te.width,te.height,0,te.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?$&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,te.width,te.height,ve,G,te.data):t.texImage2D(n.TEXTURE_2D,Y,ne,te.width,te.height,0,ve,G,te.data)}else if(C.isDataArrayTexture)if(q){if(D&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,ne,le.width,le.height,le.depth),$)if(C.layerUpdates.size>0){const Y=Vg(le.width,le.height,C.format,C.type);for(const de of C.layerUpdates){const we=le.data.subarray(de*Y/le.data.BYTES_PER_ELEMENT,(de+1)*Y/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,le.width,le.height,1,ve,G,we)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ve,G,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,le.width,le.height,le.depth,0,ve,G,le.data);else if(C.isData3DTexture)q?(D&&t.texStorage3D(n.TEXTURE_3D,re,ne,le.width,le.height,le.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ve,G,le.data)):t.texImage3D(n.TEXTURE_3D,0,ne,le.width,le.height,le.depth,0,ve,G,le.data);else if(C.isFramebufferTexture){if(D)if(q)t.texStorage2D(n.TEXTURE_2D,re,ne,le.width,le.height);else{let Y=le.width,de=le.height;for(let we=0;we<re;we++)t.texImage2D(n.TEXTURE_2D,we,ne,Y,de,0,ve,G,null),Y>>=1,de>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){const Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),le.parentNode!==Y){Y.appendChild(le),d.add(C),Y.onpaint=de=>{const we=de.changedElements;for(const ge of d)we.includes(ge.image)&&(ge.needsUpdate=!0)},Y.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,le);else{const we=n.RGBA,ge=n.RGBA,Ge=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,we,ge,Ge,le)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_e.length>0){if(q&&D){const Y=ke(_e[0]);t.texStorage2D(n.TEXTURE_2D,re,ne,Y.width,Y.height)}for(let Y=0,de=_e.length;Y<de;Y++)te=_e[Y],q?$&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ve,G,te):t.texImage2D(n.TEXTURE_2D,Y,ne,ve,G,te);C.generateMipmaps=!1}else if(q){if(D){const Y=ke(le);t.texStorage2D(n.TEXTURE_2D,re,ne,Y.width,Y.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,G,le)}else t.texImage2D(n.TEXTURE_2D,0,ne,ve,G,le);x(C)&&C.mipmapsAutoUpdate===!0&&M(ce),Me.__version=xe.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Ke(N,C,J){if(C.image.length!==6)return;const ce=He(N,C),ae=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+J);const xe=i.get(ae);if(ae.version!==xe.__version||ce===!0){t.activeTexture(n.TEXTURE0+J);const Me=lt.getPrimaries(lt.workingColorSpace),oe=C.colorSpace===Ur?null:lt.getPrimaries(C.colorSpace),le=C.colorSpace===Ur||Me===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);const ve=C.isCompressedTexture||C.image[0].isCompressedTexture,G=C.image[0]&&C.image[0].isDataTexture,ne=[];for(let ge=0;ge<6;ge++)!ve&&!G?ne[ge]=h(C.image[ge],!0,r.maxCubemapSize):ne[ge]=G?C.image[ge].image:C.image[ge],ne[ge]=Ee(C,ne[ge]);const te=ne[0],_e=s.convert(C.format,C.colorSpace),q=s.convert(C.type);let D=E(C.internalFormat,_e,q,C.normalized,C.colorSpace);const $=C.isVideoTexture!==!0,re=xe.__version===void 0||ce===!0,Y=ae.dataReady;let de=v(C,te);ze(n.TEXTURE_CUBE_MAP,C);let we;if(C.isDepthTexture){if(D=g(C.format===zr,C.type),re)if($)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,D,te.width,te.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,D,te.width,te.height,0,_e,q,null)}else if(ve){$&&re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,de,D,te.width,te.height);for(let ge=0;ge<6;ge++){we=ne[ge].mipmaps;for(let Ge=0;Ge<we.length;Ge++){const wt=we[Ge];C.format!==Xi?_e!==null?$?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,0,0,wt.width,wt.height,_e,wt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,D,wt.width,wt.height,0,wt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,0,0,wt.width,wt.height,_e,q,wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge,D,wt.width,wt.height,0,_e,q,wt.data)}}}else{if(we=C.mipmaps,$&&re){we.length>0&&de++;const ge=ke(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,de,D,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(G){$?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ne[ge].width,ne[ge].height,_e,q,ne[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,D,ne[ge].width,ne[ge].height,0,_e,q,ne[ge].data);for(let Ge=0;Ge<we.length;Ge++){const Tt=we[Ge].image[ge].image;$?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,0,0,Tt.width,Tt.height,_e,q,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,D,Tt.width,Tt.height,0,_e,q,Tt.data)}}else{$?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,_e,q,ne[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,D,_e,q,ne[ge]);for(let Ge=0;Ge<we.length;Ge++){const wt=we[Ge];$?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,0,0,_e,q,wt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge+1,D,_e,q,wt.image[ge])}}}x(C)&&C.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),xe.__version=ae.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function ut(N,C,J,ce,ae,xe){const Me=s.convert(J.format,J.colorSpace),oe=s.convert(J.type),le=E(J.internalFormat,Me,oe,J.normalized,J.colorSpace),ve=i.get(C),G=i.get(J);if(G.__renderTarget=C,!ve.__hasExternalTextures){const ne=Math.max(1,C.width>>xe),te=Math.max(1,C.height>>xe);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,xe,le,ne,te,C.depth,0,Me,oe,null):t.texImage2D(ae,xe,le,ne,te,0,Me,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),ue(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ae,G.__webglTexture,0,Xe(C)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ae,G.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(N,C,J){if(n.bindRenderbuffer(n.RENDERBUFFER,N),C.depthBuffer){const ce=C.depthTexture,ae=ce&&ce.isDepthTexture?ce.type:null,xe=g(C.stencilBuffer,ae),Me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ue(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(C),xe,C.width,C.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(C),xe,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,xe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,N)}else{const ce=C.textures;for(let ae=0;ae<ce.length;ae++){const xe=ce[ae],Me=s.convert(xe.format,xe.colorSpace),oe=s.convert(xe.type),le=E(xe.internalFormat,Me,oe,xe.normalized,xe.colorSpace);ue(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(C),le,C.width,C.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(C),le,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,le,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(N,C,J){const ce=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(C.depthTexture);ae.__renderTarget=C;const xe=ce?C.depthTexture.image[0]:C.depthTexture.image;(!ae.__webglTexture||xe.width!==C.width||xe.height!==C.height)&&(xe.width=C.width,xe.height=C.height,C.depthTexture.needsUpdate=!0),ce?he(C.depthTexture,0):ee(C.depthTexture,0);const Me=ae.__webglTexture,oe=Xe(C),le=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,ve=C.depthTexture.format===zr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===Kr)ue(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,le,Me,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,ve,le,Me,0);else if(C.depthTexture.format===zr)ue(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,le,Me,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,ve,le,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(N){const C=i.get(N),J=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){const ce=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ce){const ae=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ce.removeEventListener("dispose",ae)};ce.addEventListener("dispose",ae),C.__depthDisposeCallback=ae}C.__boundDepthTexture=ce}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(J)for(let ce=0;ce<6;ce++)xt(C.__webglFramebuffer[ce],N,ce);else N.texture.mipmaps.length>0?xt(C.__webglFramebuffer[0],N,0):xt(C.__webglFramebuffer,N,0);else if(J){C.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ce]),C.__webglDepthbuffer[ce]===void 0)C.__webglDepthbuffer[ce]=n.createRenderbuffer(),Ut(C.__webglDepthbuffer[ce],N,!1);else{const ae=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=C.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,xe)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Ut(C.__webglDepthbuffer,N,!1);else{const ae=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(N,C,J){const ce=i.get(N);C!==void 0&&ut(ce.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&me(N)}function je(N){const C=N.texture,J=i.get(N),ce=i.get(C);N.addEventListener("dispose",w),A(N);const ae=N.textures,xe=N.isWebGLCubeRenderTarget===!0,Me=ae.length>1;if(Me||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=C.version,o.memory.textures++),xe){J.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(C.mipmaps.length>0){J.__webglFramebuffer[oe]=[];for(let le=0;le<C.mipmaps.length;le++)J.__webglFramebuffer[oe][le]=n.createFramebuffer()}else J.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(C.mipmaps.length>0){J.__webglFramebuffer=[];for(let oe=0;oe<C.mipmaps.length;oe++)J.__webglFramebuffer[oe]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Me)for(let oe=0,le=ae.length;oe<le;oe++){const ve=i.get(ae[oe]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&ue(N)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let oe=0;oe<ae.length;oe++){const le=ae[oe];J.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[oe]);const ve=s.convert(le.format,le.colorSpace),G=s.convert(le.type),ne=E(le.internalFormat,ve,G,le.normalized,le.colorSpace,N.isXRRenderTarget===!0),te=Xe(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,ne,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,J.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Ut(J.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),ze(n.TEXTURE_CUBE_MAP,C);for(let oe=0;oe<6;oe++)if(C.mipmaps.length>0)for(let le=0;le<C.mipmaps.length;le++)ut(J.__webglFramebuffer[oe][le],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,le);else ut(J.__webglFramebuffer[oe],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);x(C)?M(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let oe=0,le=ae.length;oe<le;oe++){const ve=ae[oe],G=i.get(ve);let ne=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ne=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,G.__webglTexture),ze(ne,ve),ut(J.__webglFramebuffer,N,ve,n.COLOR_ATTACHMENT0+oe,ne,0),x(ve)&&M(ne)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(oe=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,ce.__webglTexture),ze(oe,C),C.mipmaps.length>0)for(let le=0;le<C.mipmaps.length;le++)ut(J.__webglFramebuffer[le],N,C,n.COLOR_ATTACHMENT0,oe,le);else ut(J.__webglFramebuffer,N,C,n.COLOR_ATTACHMENT0,oe,0);x(C)?M(oe):C.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&me(N)}function X(N){const C=N.textures;for(let J=0,ce=C.length;J<ce;J++){const ae=C[J];if(x(ae)&&ae.mipmapsAutoUpdate===!0){const xe=T(N),Me=i.get(ae).__webglTexture;t.bindTexture(xe,Me),M(xe),t.unbindTexture()}}}const pt=[];function Ze(N){if(N.samples>0){if(ue(N)===!1){const C=N.textures,J=N.width,ce=N.height;let ae=n.COLOR_BUFFER_BIT;const xe=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(N),oe=C.length>1;if(oe)for(let ve=0;ve<C.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<C.length;ve++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);const G=i.get(C[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,J,ce,0,0,J,ce,ae,n.NEAREST),l===!0&&(pt.length=0,pt.push(n.COLOR_ATTACHMENT0+ve),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&pt.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let ve=0;ve<C.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);const G=i.get(C[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,G,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const C=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Xe(N){return Math.min(r.maxSamples,N.samples)}function ue(N){const C=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function We(N){const C=o.render.frame;f.get(N)!==C&&(f.set(N,C),N.update())}function Ee(N,C){const J=N.colorSpace,ce=N.format,ae=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==Su&&J!==Ur&&(lt.getTransfer(J)===_t?(ce!==Xi||ae!==ni)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",J)),C}function ke(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=U,this.getTextureUnits=z,this.setTextureUnits=V,this.setTexture2D=ee,this.setTexture2DArray=fe,this.setTexture3D=pe,this.setTextureCube=he,this.rebindTextures=Oe,this.setupRenderTarget=je,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=ue,this.dispose=k}function db(n,e){function t(i,r=Ur){let s;const o=lt.getTransfer(r);if(i===ni)return n.UNSIGNED_BYTE;if(i===cm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===um)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ty)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ny)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===j_)return n.BYTE;if(i===ey)return n.SHORT;if(i===il)return n.UNSIGNED_SHORT;if(i===lm)return n.INT;if(i===Zi)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===Ln)return n.HALF_FLOAT;if(i===iy)return n.ALPHA;if(i===ry)return n.RGB;if(i===Xi)return n.RGBA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===zr)return n.DEPTH_STENCIL;if(i===qu)return n.RED;if(i===fm)return n.RED_INTEGER;if(i===Cs)return n.RG;if(i===hm)return n.RG_INTEGER;if(i===dm)return n.RGBA_INTEGER;if(i===Gc||i===Vc||i===Wc||i===Xc)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Gc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Gc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gd||i===vd||i===xd||i===_d)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===gd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_d)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yd||i===Md||i===Sd||i===wd||i===Ed||i===yu||i===Td)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===yd||i===Md)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Sd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===wd)return s.COMPRESSED_R11_EAC;if(i===Ed)return s.COMPRESSED_SIGNED_R11_EAC;if(i===yu)return s.COMPRESSED_RG11_EAC;if(i===Td)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Id||i===Nd||i===Dd||i===Ud||i===Fd||i===Od||i===zd||i===kd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ad)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ld)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Id)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ud)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Od)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bd||i===Hd||i===Gd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Bd)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vd||i===Wd||i===Mu||i===Xd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Vd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===No?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mb=`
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

}`;class gb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new xy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new xn({vertexShader:pb,fragmentShader:mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Os(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vb extends Ns{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,d=null,u=null,m=null,y=null;const S=typeof XRWebGLBinding<"u",_=new gb,p={},h=t.getContextAttributes();let x=null,M=null;const T=[],E=[],g=new Se;let v=null,A=null;const b=new qn;b.viewport=new Nt;const R=new qn;R.viewport=new Nt;const w=[b,R],I=new bE;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ee=T[K];return ee===void 0&&(ee=new Of,T[K]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(K){let ee=T[K];return ee===void 0&&(ee=new Of,T[K]=ee),ee.getGripSpace()},this.getHand=function(K){let ee=T[K];return ee===void 0&&(ee=new Of,T[K]=ee),ee.getHandSpace()};function W(K){const ee=E.indexOf(K.inputSource);if(ee===-1)return;const fe=T[ee];fe!==void 0&&(fe.update(K.inputSource,K.frame,c||o),fe.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",F);for(let K=0;K<T.length;K++){const ee=E[K];ee!==null&&(E[K]=null,T[K].disconnect(ee))}L=null,k=null,_.reset();for(const K in p)delete p[K];if(e.setRenderTarget(x),m=null,u=null,d=null,r=null,M=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(g.width,g.height,!1),A!==null){const K=A.camera;K.fov=A.fov,K.zoom=A.zoom,K.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",O),r.addEventListener("inputsourceschange",F),h.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,pe=null,he=null;h.depth&&(he=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=h.stencil?zr:Kr,pe=h.stencil?No:Zi);const Ce={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ce),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Nn(u.textureWidth,u.textureHeight,{format:Xi,type:ni,depthTexture:new Uo(u.textureWidth,u.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const fe={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Nn(m.framebufferWidth,m.framebufferHeight,{format:Xi,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ie.setContext(r),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F(K){for(let ee=0;ee<K.removed.length;ee++){const fe=K.removed[ee],pe=E.indexOf(fe);pe>=0&&(E[pe]=null,T[pe].disconnect(fe))}for(let ee=0;ee<K.added.length;ee++){const fe=K.added[ee];let pe=E.indexOf(fe);if(pe===-1){for(let Ce=0;Ce<T.length;Ce++)if(Ce>=E.length){E.push(fe),pe=Ce;break}else if(E[Ce]===null){E[Ce]=fe,pe=Ce;break}if(pe===-1)break}const he=T[pe];he&&he.connect(fe)}}function B(K,ee){ee===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ee.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ee=K.near,fe=K.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(fe=_.depthFar)),I.near=R.near=b.near=ee,I.far=R.far=b.far=fe,(L!==I.near||k!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,k=I.far),I.layers.mask=K.layers.mask|6,b.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;const pe=K.parent,he=I.cameras;B(I,pe);for(let Ce=0;Ce<he.length;Ce++)B(he[Ce],pe);I.projectionMatrix.copy(b.projectionMatrix),I.projectionMatrixInverse.copy(b.projectionMatrixInverse),A===null&&K.isPerspectiveCamera&&(A={camera:K,fov:K.fov,zoom:K.zoom}),U(K,I,pe)};function U(K,ee,fe){fe===null?K.matrix.copy(ee.matrixWorld):(K.matrix.copy(fe.matrixWorld),K.matrix.invert(),K.matrix.multiply(ee.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ee.projectionMatrix),K.projectionMatrixInverse.copy(ee.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=qd*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(I)},this.getCameraTexture=function(K){return p[K]};let z=null;function V(K,ee){if(f=ee.getViewerPose(c||o),y=ee,f!==null){const fe=f.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let pe=!1;fe.length!==I.cameras.length&&(I.cameras.length=0,pe=!0);for(let Ie=0;Ie<fe.length;Ie++){const ze=fe[Ie];let He=null;if(m!==null)He=m.getViewport(ze);else{const vt=d.getViewSubImage(u,ze);He=vt.viewport,Ie===0&&(e.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(M))}let qe=w[Ie];qe===void 0&&(qe=new qn,qe.layers.enable(Ie),qe.viewport=new Nt,w[Ie]=qe),qe.matrix.fromArray(ze.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(ze.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(He.x,He.y,He.width,He.height),Ie===0&&(I.matrix.copy(qe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),pe===!0&&I.cameras.push(qe)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){d=i.getBinding();const Ie=d.getDepthInformation(fe[0]);Ie&&Ie.isValid&&Ie.texture&&_.init(Ie,r.renderState)}if(he&&he.includes("camera-access")&&S){e.state.unbindTexture(),d=i.getBinding();for(let Ie=0;Ie<fe.length;Ie++){const ze=fe[Ie].camera;if(ze){let He=p[ze];He||(He=new xy,p[ze]=He);const qe=d.getCameraImage(ze);He.sourceTexture=qe}}}}for(let fe=0;fe<T.length;fe++){const pe=E[fe],he=T[fe];pe!==null&&he!==void 0&&he.update(pe,ee,c||o)}z&&z(K,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),y=null}const ie=new Fy;ie.setAnimationLoop(V),this.setAnimationLoop=function(K){z=K},this.dispose=function(){}}}const xb=new nt,qy=new Je;qy.set(-1,0,0,0,1,0,0,0,1);function _b(n,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,Py(n)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function r(_,p,h,x,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(_,p):p.isMeshLambertMaterial?(s(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(_,p),d(_,p)):p.isMeshPhongMaterial?(s(_,p),f(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(_,p),u(_,p),p.isMeshPhysicalMaterial&&m(_,p,M)):p.isMeshMatcapMaterial?(s(_,p),y(_,p)):p.isMeshDepthMaterial?s(_,p):p.isMeshDistanceMaterial?(s(_,p),S(_,p)):p.isMeshNormalMaterial?s(_,p):p.isLineBasicMaterial?(o(_,p),p.isLineDashedMaterial&&a(_,p)):p.isPointsMaterial?l(_,p,h,x):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===Hn&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===Hn&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);const h=e.get(p),x=h.envMap,M=h.envMapRotation;x&&(_.envMap.value=x,_.envMapRotation.value.setFromMatrix4(xb.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(qy),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function o(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function a(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,h,x){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*h,_.scale.value=x*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function f(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function d(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function u(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function m(_,p,h){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Hn&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=h.texture,_.transmissionSamplerSize.value.set(h.width,h.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,p){p.matcap&&(_.matcap.value=p.matcap)}function S(_,p){const h=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(h.matrixWorld),_.nearDistance.value=h.shadow.camera.near,_.farDistance.value=h.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function yb(n,e,t,i){let r={},s={};function o(h,x){const M=x.program;i.uniformBlockBinding(h,M,r[h.id])}function a(h,x){let M=r[h.id];M===void 0&&(y(h),M=l(h),r[h.id]=M,h.addEventListener("dispose",_));const T=x.program;i.updateUBOMapping(h,T);const E=e.render.frame;s[h.id]!==E&&(c(h),s[h.id]=E)}function l(h){const x=n.createBuffer(),M=h.__size,T=h.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function c(h){const x=r[h.id],M=h.uniforms,T=h.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,g=M.length;E<g;E++){const v=M[E];if(Array.isArray(v))for(let A=0,b=v.length;A<b;A++)f(v[A],E,A,T);else f(v,E,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(h,x,M,T){if(u(h,x,M,T)===!0){const E=h.__offset,g=h.value;if(Array.isArray(g)){let v=0;for(let A=0;A<g.length;A++){const b=g[A],R=S(b,!0);d(b,h.__data,v),v+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,h.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,h.__data)}}function d(h,x,M){typeof h=="number"||typeof h=="boolean"?x[M]=h:h.isMatrix3?(x[M]=h.elements[0],x[M+1]=h.elements[1],x[M+2]=h.elements[2],x[M+3]=0,x[M+4]=h.elements[3],x[M+5]=h.elements[4],x[M+6]=h.elements[5],x[M+7]=0,x[M+8]=h.elements[6],x[M+9]=h.elements[7],x[M+10]=h.elements[8],x[M+11]=0):ArrayBuffer.isView(h)?x.set(h.subarray(0,x.length-M),M):h.toArray(x,M)}function u(h,x,M,T){const E=h.value,g=x+"_"+M;if(Array.isArray(E)){T[g]===void 0&&(T[g]=[]);const v=T[g];let A=!1;for(let b=0;b<E.length;b++)m(E[b],v,b)===!0&&(A=!0);return A}return m(E,T,g)}function m(h,x,M){if(x[M]===void 0)return typeof h=="number"||typeof h=="boolean"?x[M]=h:ArrayBuffer.isView(h)?x[M]=h.slice():x[M]=h.clone(),!0;{const T=x[M];if(typeof h=="number"||typeof h=="boolean"){if(T!==h)return x[M]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(T.equals(h)===!1)return T.copy(h),!0}}return!1}function y(h){const x=h.uniforms;let M=0;const T=16;for(let g=0,v=x.length;g<v;g++){const A=Array.isArray(x[g])?x[g]:[x[g]];for(let b=0,R=A.length;b<R;b++){const w=A[b],I=Array.isArray(w.value)?w.value:[w.value],L=Array.isArray(x[g])||Array.isArray(w.value);let k=M;for(let O=0,F=I.length;O<F;O++){const B=I[O],U=S(B,L),z=M%T,V=z%U.boundary,ie=z+V;M+=V,ie!==0&&T-ie<U.storage&&(M+=T-ie),O===0&&(k=M),M+=U.storage}const W=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new W((M-k)/Float32Array.BYTES_PER_ELEMENT),w.__offset=k}}const E=M%T;return E>0&&(M+=T-E),h.__size=M,h.__cache={},this}function S(h,x){const M={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(M.boundary=4,M.storage=4):h.isVector2?(M.boundary=8,M.storage=8):h.isVector3||h.isColor?(M.boundary=16,M.storage=12):h.isVector4?(M.boundary=16,M.storage=16):h.isMatrix3?(M.boundary=16,M.storage=48):h.isMatrix4?(M.boundary=16,M.storage=64):h.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(M.boundary=16,M.storage=h.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",h),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(h){const x=h.target;x.removeEventListener("dispose",_),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const h in r)n.deleteBuffer(r[h]);r={},s={}}return{bind:o,update:a,dispose:p}}const Mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bi=null;function Sb(){return Bi===null&&(Bi=new Yu(Mb,16,16,Cs,Ln),Bi.name="DFG_LUT",Bi.minFilter=vn,Bi.magFilter=vn,Bi.wrapS=hr,Bi.wrapT=hr,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}class wb{constructor(e={}){const{canvas:t=uw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=ni}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=o;const S=m,_=new Set([dm,hm,fm]),p=new Set([ni,Zi,il,No,cm,um]),h=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const g=[],v=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let R=!1,w=null,I=null,L=null,k=null;this._outputColorSpace=ti;let W=0,O=0,F=null,B=-1,U=null;const z=new Nt,V=new Nt;let ie=null;const K=new be(0);let ee=0,fe=t.width,pe=t.height,he=1,Ce=null,Ye=null;const Ie=new Nt(0,0,fe,pe),ze=new Nt(0,0,fe,pe);let He=!1;const qe=new sl,vt=new _m;let dt=!1,Ke=!1;const ut=new nt,Ut=new H,xt=new Nt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function je(){return F===null?he:1}let X=i;function pt(P,Z){return t.getContext(P,Z)}let Ze,Xe,ue,We,Ee,ke,N,C,J,ce,ae,xe,Me,oe,le,ve,G,ne,te,_e,q,D,$;try{const P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tm}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ge,!1),X===null){const Z="webgl2";if(X=pt(Z,P),X===null)throw pt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(P){throw t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),gt("WebGLRenderer: "+P.message),P}function re(){Ze=new AA(X),Ze.init(),q=new db(X,Ze),Xe=new mA(X,Ze,e,q),ue=new fb(X,Ze),Xe.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),I=X.createFramebuffer(),L=X.createFramebuffer(),k=X.createFramebuffer(),We=new CA(X),Ee=new J3,ke=new hb(X,Ze,ue,Ee,Xe,q,We),N=new TA(b),C=new LE(X),D=new dA(X,C),J=new bA(X,C,We,D),ce=new LA(X,J,C,D,We),ne=new PA(X,Xe,ke),le=new gA(Ee),ae=new K3(b,N,Ze,Xe,D,le),xe=new _b(b,Ee),Me=new j3,oe=new sb(Ze),G=new hA(b,N,ue,ce,y,l),ve=new ub(b,ce,Xe),$=new yb(X,We,Xe,ue),te=new pA(X,Ze,We),_e=new RA(X,Ze,We),We.programs=ae.programs,b.capabilities=Xe,b.extensions=Ze,b.properties=Ee,b.renderLists=Me,b.shadowMap=ve,b.state=ue,b.info=We}S!==ni&&(A=new NA(S,t.width,t.height,a,r,s));const Y=new vb(b,X);this.xr=Y,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const P=Ze.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ze.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(P){P!==void 0&&(he=P,this.setSize(fe,pe,!1))},this.getSize=function(P){return P.set(fe,pe)},this.setSize=function(P,Z,se=!0){if(Y.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=P,pe=Z,t.width=Math.floor(P*he),t.height=Math.floor(Z*he),se===!0&&(t.style.width=P+"px",t.style.height=Z+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,P,Z)},this.getDrawingBufferSize=function(P){return P.set(fe*he,pe*he).floor()},this.setDrawingBufferSize=function(P,Z,se){fe=P,pe=Z,he=se,t.width=Math.floor(P*se),t.height=Math.floor(Z*se),this.setViewport(0,0,P,Z)},this.setEffects=function(P){if(S===ni){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Z=0;Z<P.length;Z++)if(P[Z].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(z)},this.getViewport=function(P){return P.copy(Ie)},this.setViewport=function(P,Z,se,Q){P.isVector4?Ie.set(P.x,P.y,P.z,P.w):Ie.set(P,Z,se,Q),ue.viewport(z.copy(Ie).multiplyScalar(je()).round())},this.getScissor=function(P){return P.copy(ze)},this.setScissor=function(P,Z,se,Q){P.isVector4?ze.set(P.x,P.y,P.z,P.w):ze.set(P,Z,se,Q),ue.scissor(V.copy(ze).multiplyScalar(je()).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(P){ue.setScissorTest(He=P)},this.setOpaqueSort=function(P){Ce=P},this.setTransparentSort=function(P){Ye=P},this.getClearColor=function(P){return P.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(P=!0,Z=!0,se=!0){let Q=0;if(P){let j=!1;if(F!==null){const Ae=F.texture.format;j=_.has(Ae)}if(j){const Ae=F.texture.type,De=p.has(Ae),Te=G.getClearColor(),Le=G.getClearAlpha(),Be=Te.r,Qe=Te.g,ot=Te.b;De?(h[0]=Be,h[1]=Qe,h[2]=ot,h[3]=Le,X.clearBufferuiv(X.COLOR,0,h)):(x[0]=Be,x[1]=Qe,x[2]=ot,x[3]=Le,X.clearBufferiv(X.COLOR,0,x))}else Q|=X.COLOR_BUFFER_BIT}Z&&(Q|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Q|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&X.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),w=P},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),G.dispose(),Me.dispose(),oe.dispose(),ke.dispose(),Ee.dispose(),N.dispose(),ce.dispose(),J.dispose(),D.dispose(),$.dispose(),ae.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",yi),Y.removeEventListener("sessionend",Mt),kt.stop()};function de(P){P.preventDefault(),sg("WebGLRenderer: Context Lost."),R=!0}function we(){sg("WebGLRenderer: Context Restored."),R=!1;const P=We.autoReset,Z=ve.enabled,se=ve.autoUpdate,Q=ve.needsUpdate,j=ve.type;re(),We.autoReset=P,ve.enabled=Z,ve.autoUpdate=se,ve.needsUpdate=Q,ve.type=j}function ge(P){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ge(P){const Z=P.target;Z.removeEventListener("dispose",Ge),wt(Z)}function wt(P){Tt(P),Ee.remove(P)}function Tt(P){const Z=Ee.get(P).programs;Z!==void 0&&(Z.forEach(function(se){ae.releaseProgram(se)}),P.isShaderMaterial&&ae.releaseShaderCache(P))}this.renderBufferDirect=function(P,Z,se,Q,j,Ae){Z===null&&(Z=me);const De=j.isMesh&&j.matrixWorld.determinantAffine()<0,Te=jy(P,Z,se,Q,j);ue.setMaterial(Q,De);let Le=se.index,Be=1;if(Q.wireframe===!0){if(Le=J.getWireframeAttribute(se),Le===void 0)return;Be=2}const Qe=se.drawRange,ot=se.attributes.position;let Ue=Qe.start*Be,at=(Qe.start+Qe.count)*Be;Ae!==null&&(Ue=Math.max(Ue,Ae.start*Be),at=Math.min(at,(Ae.start+Ae.count)*Be)),Le!==null?(Ue=Math.max(Ue,0),at=Math.min(at,Le.count)):ot!=null&&(Ue=Math.max(Ue,0),at=Math.min(at,ot.count));const Yt=at-Ue;if(Yt<0||Yt===1/0)return;D.setup(j,Q,Te,se,Le);let Pt,At=te;if(Le!==null&&(Pt=C.get(Le),At=_e,At.setIndex(Pt)),j.isMesh)Q.wireframe===!0?(ue.setLineWidth(Q.wireframeLinewidth*je()),At.setMode(X.LINES)):At.setMode(X.TRIANGLES);else if(j.isLine){let Sn=Q.linewidth;Sn===void 0&&(Sn=1),ue.setLineWidth(Sn*je()),j.isLineSegments?At.setMode(X.LINES):j.isLineLoop?At.setMode(X.LINE_LOOP):At.setMode(X.LINE_STRIP)}else j.isPoints?At.setMode(X.POINTS):j.isSprite&&At.setMode(X.TRIANGLES);if(j.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))At.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Sn=j._multiDrawStarts,Fe=j._multiDrawCounts,Un=j._multiDrawCount,mt=Le?C.get(Le).bytesPerElement:1,ns=Ee.get(Q).currentProgram.getUniforms();for(let wn=0;wn<Un;wn++)ns.setValue(X,"_gl_DrawID",wn),At.render(Sn[wn]/mt,Fe[wn])}else if(j.isInstancedMesh)At.renderInstances(Ue,Yt,j.count);else if(se.isInstancedBufferGeometry){const Sn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Fe=Math.min(se.instanceCount,Sn);At.renderInstances(Ue,Yt,Fe)}else At.render(Ue,Yt)};function Ft(P,Z,se,Q){w!==null&&P.isNodeMaterial&&w.setObject(Q,P),dt===!0&&le.setState(P,se,!1),P.transparent===!0&&P.side===mn&&P.forceSinglePass===!1?(P.side=Hn,P.needsUpdate=!0,$o(P,Z,Q),P.side=bs,P.needsUpdate=!0,$o(P,Z,Q),P.side=mn):$o(P,Z,Q)}this.compile=function(P,Z,se=null){se===null&&(se=P),w!==null&&w.renderStart(P,Z,se),E=oe.get(se),E.init(Z),v.push(E),se.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),P!==se&&P.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),w!==null&&w.updateLights(E.state.lightsArray),Ke=this.localClippingEnabled,dt=le.init(this.clippingPlanes,Ke),dt===!0&&le.setGlobalState(this.clippingPlanes,Z),w!==null&&ve.render(E.state.shadowsArray,se,Z);const Q=new Set;return P.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Ae=j.material;if(Ae)if(Array.isArray(Ae))for(let De=0;De<Ae.length;De++){const Te=Ae[De];Ft(Te,se,Z,j),Q.add(Te)}else Ft(Ae,se,Z,j),Q.add(Ae)}),E=v.pop(),w!==null&&w.renderEnd(),Q},this.compileAsync=function(P,Z,se=null){const Q=this.compile(P,Z,se);return new Promise(j=>{function Ae(){if(Q.forEach(function(De){const Le=Ee.get(De).currentProgram;(Le===void 0||Le.isReady())&&Q.delete(De)}),Q.size===0){j(P);return}setTimeout(Ae,10)}Ze.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let sn=null;function Mn(P){sn&&sn(P)}function yi(){kt.stop()}function Mt(){kt.start()}const kt=new Fy;kt.setAnimationLoop(Mn),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(P){sn=P,Y.setAnimationLoop(P),P===null?kt.stop():kt.start()},Y.addEventListener("sessionstart",yi),Y.addEventListener("sessionend",Mt),this.render=function(P,Z){if(Z!==void 0&&Z.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;w!==null&&w.renderStart(P,Z);const se=Y.enabled===!0&&Y.isPresenting===!0,Q=A!==null&&(F===null||se)&&A.begin(b,F);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(Z),Z=Y.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,Z,F),E=oe.get(P,v.length),E.init(Z),E.state.textureUnits=ke.getTextureUnits(),v.push(E),ut.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?vt.setFromArrayCamera(Z):qe.setFromProjectionMatrix(ut,Ni,Z.reversedDepth),Ke=this.localClippingEnabled,dt=le.init(this.clippingPlanes,Ke),T=Me.get(P,g.length),T.init(),g.push(T),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){const De=b.xr.getDepthSensingMesh();De!==null&&Jn(De,Z,-1/0,b.sortObjects)}Jn(P,Z,0,b.sortObjects),T.finish(),w!==null&&w.updateLights(E.state.lightsArray),b.sortObjects===!0&&T.sort(Ce,Ye),Oe=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Oe&&G.addToRenderList(T,P),this.info.autoReset===!0&&this.info.reset(),dt===!0&&le.beginShadows();const j=E.state.shadowsArray;if(ve.render(j,P,Z),dt===!0&&le.endShadows(),(Q&&A.hasRenderPass())===!1){const De=T.opaque,Te=T.transmissive;if(E.setupLights(),Z.isArrayCamera){const Le=Z.cameras;if(Te.length>0)for(let Be=0,Qe=Le.length;Be<Qe;Be++){const ot=Le[Be];ci(De,Te,P,ot)}Oe&&G.render(P);for(let Be=0,Qe=Le.length;Be<Qe;Be++){const ot=Le[Be];Mi(T,P,ot,ot.viewport)}}else Te.length>0&&ci(De,Te,P,Z),Oe&&G.render(P),Mi(T,P,Z)}F!==null&&O===0&&(ke.updateMultisampleRenderTarget(F),ke.updateRenderTargetMipmap(F)),Q&&A.end(b),P.isScene===!0&&P.onAfterRender(b,P,Z),D.resetDefaultState(),B=-1,U=null,v.pop(),v.length>0?(E=v[v.length-1],ke.setTextureUnits(E.state.textureUnits),dt===!0&&le.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,w!==null&&w.renderEnd()};function Jn(P,Z,se,Q){if(P.visible===!1)return;if(P.layers.test(Z.layers)){if(P.isGroup)se=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Z);else if(P.isLight)E.pushLight(P),P.castShadow&&E.pushShadow(P);else if(P.isSprite){const De=Z.isArrayCamera?vt:qe;if(!P.frustumCulled||P.intersectsFrustum(De)){Q&&xt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ut);const Te=ce.update(P),Le=P.material;Le.visible&&T.push(P,Te,Le,se,xt.z,null,Z)}}else if(P.isMesh||P.isLine||P.isPoints){const De=Z.isArrayCamera?vt:qe;if(!P.frustumCulled||P.intersectsFrustum(De)){const Te=ce.update(P),Le=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),xt.copy(P.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),xt.copy(Te.boundingSphere.center)),xt.applyMatrix4(P.matrixWorld).applyMatrix4(ut)),Array.isArray(Le)){const Be=Te.groups;for(let Qe=0,ot=Be.length;Qe<ot;Qe++){const Ue=Be[Qe],at=Le[Ue.materialIndex];at&&at.visible&&T.push(P,Te,at,se,xt.z,Ue,Z)}}else Le.visible&&T.push(P,Te,Le,se,xt.z,null,Z)}}}const Ae=P.children;for(let De=0,Te=Ae.length;De<Te;De++)Jn(Ae[De],Z,se,Q)}function Mi(P,Z,se,Q){const{opaque:j,transmissive:Ae,transparent:De}=P;E.setupLightsView(se),dt===!0&&le.setGlobalState(b.clippingPlanes,se),Q&&ue.viewport(z.copy(Q)),j.length>0&&Si(j,Z,se),Ae.length>0&&Si(Ae,Z,se),De.length>0&&Si(De,Z,se),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function ci(P,Z,se,Q){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){const Ue=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new Nn(1,1,{generateMipmaps:!0,type:Ue?Ln:ni,minFilter:dr,samples:Math.max(4,Xe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const Ae=E.state.transmissionRenderTarget[Q.id],De=Q.viewport||z;Ae.setSize(De.z*b.transmissionResolutionScale,De.w*b.transmissionResolutionScale);const Te=b.getRenderTarget(),Le=b.getActiveCubeFace(),Be=b.getActiveMipmapLevel();b.setRenderTarget(Ae),b.getClearColor(K),ee=b.getClearAlpha(),ee<1&&b.setClearColor(16777215,.5),b.clear(),Oe&&G.render(se);const Qe=b.toneMapping;b.toneMapping=mr;const ot=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),dt===!0&&le.setGlobalState(b.clippingPlanes,Q),Si(P,se,Q),ke.updateMultisampleRenderTarget(Ae),ke.updateRenderTargetMipmap(Ae),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let at=0,Yt=Z.length;at<Yt;at++){const Pt=Z[at],{object:At,geometry:Sn,material:Fe,group:Un}=Pt;if(Fe.side===mn&&At.layers.test(Q.layers)){const mt=Fe.side;Fe.side=Hn,Fe.needsUpdate=!0,zm(At,se,Q,Sn,Fe,Un),Fe.side=mt,Fe.needsUpdate=!0,Ue=!0}}Ue===!0&&(ke.updateMultisampleRenderTarget(Ae),ke.updateRenderTargetMipmap(Ae))}b.setRenderTarget(Te,Le,Be),b.setClearColor(K,ee),ot!==void 0&&(Q.viewport=ot),b.toneMapping=Qe}function Si(P,Z,se){const Q=Z.isScene===!0?Z.overrideMaterial:null;for(let j=0,Ae=P.length;j<Ae;j++){const De=P[j],{object:Te,geometry:Le,group:Be}=De;let Qe=De.material;Qe.allowOverride===!0&&Q!==null&&(Qe=Q),Te.layers.test(se.layers)&&zm(Te,Z,se,Le,Qe,Be)}}function zm(P,Z,se,Q,j,Ae){w!==null&&j.isNodeMaterial&&w.setObject(P,j),P.onBeforeRender(b,Z,se,Q,j,Ae),P.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(b,Z,se,Q,P,Ae),j.transparent===!0&&j.side===mn&&j.forceSinglePass===!1?(j.side=Hn,j.needsUpdate=!0,b.renderBufferDirect(se,Z,Q,j,P,Ae),j.side=bs,j.needsUpdate=!0,b.renderBufferDirect(se,Z,Q,j,P,Ae),j.side=mn):b.renderBufferDirect(se,Z,Q,j,P,Ae),P.onAfterRender(b,Z,se,Q,j,Ae)}function km(P){let Z=0;for(const se of P)se.texture!==null&&Z++;return Z}function $o(P,Z,se){Z.isScene!==!0&&(Z=me);const Q=Ee.get(P),j=E.state.lights,Ae=E.state.shadowsArray,De=j.state.version,Te=ae.getParameters(P,j.state,Ae,Z,se,E.state.lightProbeGridArray),Le=ae.getProgramCacheKey(Te);let Be=Q.programs;Q.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Z.environment:null,Q.fog=Z.fog;const Qe=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Q.envMap=N.get(P.envMap||Q.environment,Qe),Q.envMapRotation=Q.environment!==null&&P.envMap===null?Z.environmentRotation:P.envMapRotation,Be===void 0&&(P.addEventListener("dispose",Ge),Be=new Map,Q.programs=Be,Q.programVariants=new Map);let ot=Be.get(Le);if(ot!==void 0){if(Q.currentProgram===ot&&Q.lightsStateVersion===De)return Hm(P,Te),ot}else Te.uniforms=ae.getUniforms(P),w!==null&&P.isNodeMaterial&&w.build(P,se,Te),P.onBeforeCompile(Te,b),ot=ae.acquireProgram(Te,Le),Be.set(Le,ot),Q.uniforms=Te.uniforms;const Ue=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ue.clippingPlanes=le.uniform),Hm(P,Te),Q.needsLights=t1(P),Q.lightsStateVersion=De,Q.needsLights&&(Ue.ambientLightColor.value=j.state.ambient,Ue.lightProbe.value=j.state.probe,Ue.sunLights.value=j.state.sun,Ue.sunLightShadows.value=j.state.sunShadow,Ue.directionalLights.value=j.state.directional,Ue.directionalLightShadows.value=j.state.directionalShadow,Ue.spotLights.value=j.state.spot,Ue.spotLightShadows.value=j.state.spotShadow,Ue.rectAreaLights.value=j.state.rectArea,Ue.ltc_1.value=j.state.rectAreaLTC1,Ue.ltc_2.value=j.state.rectAreaLTC2,Ue.pointLights.value=j.state.point,Ue.pointLightShadows.value=j.state.pointShadow,Ue.hemisphereLights.value=j.state.hemi,Ue.sunShadowMatrix.value=j.state.sunShadowMatrix,Ue.sunShadowCascade.value=j.state.sunShadowCascade,Ue.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ue.spotLightMatrix.value=j.state.spotLightMatrix,Ue.spotLightMap.value=j.state.spotLightMap,Ue.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.numLightProbeGrids=km(E.state.lightProbeGridArray),Q.currentProgram=ot,Q.uniformsList=null,ot}function Qy(P,Z,se,Q,j){const Ae=Ee.get(P),De=Ae.currentProgram.id+","+Q+","+j;let Te=Ae.programVariants.get(De);return Te===void 0?(Te=$o(P,Z,se),Ae.programVariants.set(De,Te)):(Ae.currentProgram=Te,Ae.uniformsList=null,Ae.outputColorSpace=Q,Ae.toneMapping=j),Te}function Bm(P){if(P.uniformsList===null){const Z=P.currentProgram.getUniforms();P.uniformsList=Yc.seqWithValue(Z.seq,P.uniforms)}return P.uniformsList}function Hm(P,Z){const se=Ee.get(P);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.batchingColor=Z.batchingColor,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.instancingMorph=Z.instancingMorph,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function jy(P,Z,se,Q,j){Z.isScene!==!0&&(Z=me),ke.resetTextureUnits();const Ae=Z.fog,De=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Z.environment:null,Te=F===null?b.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:lt.workingColorSpace,Le=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Be=N.get(Q.envMap||De,Le),Qe=Q.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ot=!!se.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ue=!!se.morphAttributes.position,at=!!se.morphAttributes.normal,Yt=!!se.morphAttributes.color;let Pt=mr;Q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Pt=b.toneMapping);const At=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Sn=At!==void 0?At.length:0,Fe=Ee.get(Q),Un=E.state.lights;if(dt===!0&&(Ke===!0||P!==U)){const Bt=P===U&&Q.id===B;le.setState(Q,P,Bt)}let mt=!1,ns=!1;Q.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Un.state.version||j.isBatchedMesh&&Fe.batching===!1||!j.isBatchedMesh&&Fe.batching===!0||j.isBatchedMesh&&Fe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Fe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Fe.instancing===!1||!j.isInstancedMesh&&Fe.instancing===!0||j.isSkinnedMesh&&Fe.skinning===!1||!j.isSkinnedMesh&&Fe.skinning===!0||j.isInstancedMesh&&Fe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Fe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Fe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Fe.instancingMorph===!1&&j.morphTexture!==null||Fe.envMap!==Be||Q.fog===!0&&Fe.fog!==Ae||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==le.numPlanes||Fe.numIntersection!==le.numIntersection)||Fe.vertexAlphas!==Qe||Fe.vertexTangents!==ot||Fe.morphTargets!==Ue||Fe.morphNormals!==at||Fe.morphColors!==Yt||Fe.morphTargetsCount!==Sn||Fe.numLightProbeGrids!==km(E.state.lightProbeGridArray)?mt=!0:(Fe.outputColorSpace!==Te||Fe.toneMapping!==Pt)&&(ns=!0):(mt=!0,Fe.__version=Q.version);let wn=Fe.currentProgram;(mt===!0||ns===!0)&&(wn=ns===!0?Qy(Q,Z,j,Te,Pt):$o(Q,Z,j),w&&Q.isNodeMaterial&&w.onUpdateProgram(Q,wn,Fe));let yl=!1,Sr=!1,is=!1;const ft=wn.getUniforms(),hn=Fe.uniforms;if(ue.useProgram(wn.program)&&(yl=!0,Sr=!0,is=!0),Q.id!==B&&(B=Q.id,Sr=!0),yl||U!==P){ue.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ft.setValue(X,"projectionMatrix",P.projectionMatrix),ft.setValue(X,"viewMatrix",P.matrixWorldInverse);const on=ft.map.cameraPosition;on!==void 0&&on.setValue(X,Ut.setFromMatrixPosition(P.matrixWorld)),Xe.logarithmicDepthBuffer&&ft.setValue(X,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ft.setValue(X,"isOrthographic",P.isOrthographicCamera===!0),U!==P&&(U=P,Sr=!0,is=!0)}if(Fe.needsLights&&(Un.state.sunShadowMap.length>0&&ft.setValue(X,"sunShadowMap",Un.state.sunShadowMap,ke),Un.state.directionalShadowMap.length>0&&ft.setValue(X,"directionalShadowMap",Un.state.directionalShadowMap,ke),Un.state.spotShadowMap.length>0&&ft.setValue(X,"spotShadowMap",Un.state.spotShadowMap,ke),Un.state.pointShadowMap.length>0&&ft.setValue(X,"pointShadowMap",Un.state.pointShadowMap,ke)),j.isSkinnedMesh){ft.setOptional(X,j,"bindMatrix"),ft.setOptional(X,j,"bindMatrixInverse");const Bt=j.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),ft.setValue(X,"boneTexture",Bt.boneTexture,ke))}j.isBatchedMesh&&(ft.setOptional(X,j,"batchingTexture"),ft.setValue(X,"batchingTexture",j._matricesTexture,ke),ft.setOptional(X,j,"batchingIdTexture"),ft.setValue(X,"batchingIdTexture",j._indirectTexture,ke),ft.setOptional(X,j,"batchingColorTexture"),j._colorsTexture!==null&&ft.setValue(X,"batchingColorTexture",j._colorsTexture,ke));const wi=se.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&ne.update(j,se,wn),(Sr||Fe.receiveShadow!==j.receiveShadow)&&(Fe.receiveShadow=j.receiveShadow,ft.setValue(X,"receiveShadow",j.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Z.environment!==null&&(hn.envMapIntensity.value=Z.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=Sb()),Sr){if(ft.setValue(X,"toneMappingExposure",b.toneMappingExposure),Fe.needsLights&&e1(hn,is),Ae&&Q.fog===!0&&xe.refreshFogUniforms(hn,Ae),xe.refreshMaterialUniforms(hn,Q,he,pe,E.state.transmissionRenderTarget[P.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const Bt=M;let on=0;for(const ji of E.state.lightProbeGridArray)ji.texture!==null&&(Bt.textures[on]=ji.texture,Bt.min[on]=ji.boundingBox.min,Bt.max[on]=ji.boundingBox.max,Bt.resolution[on]=ji.resolution,on++);for(const ji in Bt)Bt[ji].length=on;hn.probesSH.value=Bt.textures,hn.probesMin.value=Bt.min,hn.probesMax.value=Bt.max,hn.probesResolution.value=Bt.resolution}Yc.upload(X,Bm(Fe),hn,ke)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Yc.upload(X,Bm(Fe),hn,ke),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ft.setValue(X,"center",j.center),ft.setValue(X,"modelViewMatrix",j.modelViewMatrix),ft.setValue(X,"normalMatrix",j.normalMatrix),ft.setValue(X,"modelMatrix",j.matrixWorld),Q.uniformsGroups!==void 0){const Bt=Q.uniformsGroups;for(let on=0,ji=Bt.length;on<ji;on++){const Vm=Bt[on];$.update(Vm,wn),$.bind(Vm,wn)}}return wn}function e1(P,Z){P.ambientLightColor.needsUpdate=Z,P.lightProbe.needsUpdate=Z,P.sunLights.needsUpdate=Z,P.sunLightShadows.needsUpdate=Z,P.directionalLights.needsUpdate=Z,P.directionalLightShadows.needsUpdate=Z,P.pointLights.needsUpdate=Z,P.pointLightShadows.needsUpdate=Z,P.spotLights.needsUpdate=Z,P.spotLightShadows.needsUpdate=Z,P.rectAreaLights.needsUpdate=Z,P.hemisphereLights.needsUpdate=Z}function t1(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(P,Z,se){const Q=Ee.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ee.get(P.texture).__webglTexture=Z,Ee.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:se,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Z){const se=Ee.get(P);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(P,Z=0,se=0){F=P,W=Z,O=se;let Q=null,j=!1,Ae=!1;if(P){const Te=Ee.get(P);if(Te.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(X.FRAMEBUFFER,Te.__webglFramebuffer),z.copy(P.viewport),V.copy(P.scissor),ie=P.scissorTest,ue.viewport(z),ue.scissor(V),ue.setScissorTest(ie),B=-1;return}else if(Te.__webglFramebuffer===void 0)ke.setupRenderTarget(P);else if(Te.__hasExternalTextures)ke.rebindTextures(P,Ee.get(P.texture).__webglTexture,Ee.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Qe=P.depthTexture;if(Te.__boundDepthTexture!==Qe){if(Qe!==null&&Ee.has(Qe)&&(P.width!==Qe.image.width||P.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(P)}}const Le=P.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ae=!0);const Be=Ee.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Be[Z])?Q=Be[Z][se]:Q=Be[Z],j=!0):P.samples>0&&ke.useMultisampledRTT(P)===!1?Q=Ee.get(P).__webglMultisampledFramebuffer:Array.isArray(Be)?Q=Be[se]:Q=Be,z.copy(P.viewport),V.copy(P.scissor),ie=P.scissorTest}else z.copy(Ie).multiplyScalar(he).floor(),V.copy(ze).multiplyScalar(he).floor(),ie=He;if(se!==0&&(Q=I),ue.bindFramebuffer(X.FRAMEBUFFER,Q)&&ue.drawBuffers(P,Q),ue.viewport(z),ue.scissor(V),ue.setScissorTest(ie),j){const Te=Ee.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Te.__webglTexture,se)}else if(Ae){const Te=Z;for(let Le=0;Le<P.textures.length;Le++){const Be=Ee.get(P.textures[Le]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Le,Be.__webglTexture,se,Te)}}else if(P!==null&&se!==0){const Te=Ee.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Te.__webglTexture,se)}B=-1};function Gm(P){const Z=Ee.get(P);return(Z.__readFormat!==P.format||Z.__readType!==P.type)&&(Z.__readFormat=P.format,Z.__readType=P.type,Z.__formatReadable=Xe.textureFormatReadable(P.format),Z.__typeReadable=Xe.textureTypeReadable(P.type)),Z}this.readRenderTargetPixels=function(P,Z,se,Q,j,Ae,De,Te=0){if(!(P&&P.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&De!==void 0&&(Le=Le[De],Array.isArray(Le)&&(Le=Le[0])),Le){ue.bindFramebuffer(X.FRAMEBUFFER,Le);try{const Be=P.textures[Te],Qe=Be.format,ot=Be.type;P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Te);const Ue=Gm(Be);if(Ue.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=P.width-Q&&se>=0&&se<=P.height-j&&X.readPixels(Z,se,Q,j,q.convert(Qe),q.convert(ot),Ae)}finally{const Be=F!==null?Ee.get(F).__webglFramebuffer:null;ue.bindFramebuffer(X.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(P,Z,se,Q,j,Ae,De,Te=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&De!==void 0&&(Le=Le[De],Array.isArray(Le)&&(Le=Le[0])),Le)if(Z>=0&&Z<=P.width-Q&&se>=0&&se<=P.height-j){ue.bindFramebuffer(X.FRAMEBUFFER,Le);const Be=P.textures[Te],Qe=Be.format,ot=Be.type;P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Te);const Ue=Gm(Be);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,at),X.bufferData(X.PIXEL_PACK_BUFFER,Ae.byteLength,X.STREAM_READ),X.readPixels(Z,se,Q,j,q.convert(Qe),q.convert(ot),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);const Yt=F!==null?Ee.get(F).__webglFramebuffer:null;ue.bindFramebuffer(X.FRAMEBUFFER,Yt);const Pt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await fw(X,Pt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,at),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ae),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(at),X.deleteSync(Pt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Z=null,se=0){const Q=Math.pow(2,-se),j=Math.floor(P.image.width*Q),Ae=Math.floor(P.image.height*Q),De=Z!==null?Z.x:0,Te=Z!==null?Z.y:0;ke.setTexture2D(P,0),X.copyTexSubImage2D(X.TEXTURE_2D,se,0,0,De,Te,j,Ae),ue.unbindTexture()},this.copyTextureToTexture=function(P,Z,se=null,Q=null,j=0,Ae=0){let De,Te,Le,Be,Qe,ot,Ue,at,Yt;const Pt=P.isCompressedTexture?P.mipmaps[Ae]:P.image;if(se!==null)De=se.max.x-se.min.x,Te=se.max.y-se.min.y,Le=se.isBox3?se.max.z-se.min.z:1,Be=se.min.x,Qe=se.min.y,ot=se.isBox3?se.min.z:0;else{const ft=Math.pow(2,-j);De=Math.floor(Pt.width*ft),Te=Math.floor(Pt.height*ft),P.isDataArrayTexture?Le=Pt.depth:P.isData3DTexture?Le=Math.floor(Pt.depth*ft):Le=1,Be=0,Qe=0,ot=0}Q!==null?(Ue=Q.x,at=Q.y,Yt=Q.z):(Ue=0,at=0,Yt=0);const At=q.convert(Z.format),Sn=q.convert(Z.type);let Fe;Z.isData3DTexture?(ke.setTexture3D(Z,0),Fe=X.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ke.setTexture2DArray(Z,0),Fe=X.TEXTURE_2D_ARRAY):(ke.setTexture2D(Z,0),Fe=X.TEXTURE_2D),ue.activeTexture(X.TEXTURE0),ue.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Z.flipY),ue.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),ue.pixelStorei(X.UNPACK_ALIGNMENT,Z.unpackAlignment);const Un=ue.getParameter(X.UNPACK_ROW_LENGTH),mt=ue.getParameter(X.UNPACK_IMAGE_HEIGHT),ns=ue.getParameter(X.UNPACK_SKIP_PIXELS),wn=ue.getParameter(X.UNPACK_SKIP_ROWS),yl=ue.getParameter(X.UNPACK_SKIP_IMAGES);ue.pixelStorei(X.UNPACK_ROW_LENGTH,Pt.width),ue.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Pt.height),ue.pixelStorei(X.UNPACK_SKIP_PIXELS,Be),ue.pixelStorei(X.UNPACK_SKIP_ROWS,Qe),ue.pixelStorei(X.UNPACK_SKIP_IMAGES,ot);const Sr=P.isDataArrayTexture||P.isData3DTexture,is=Z.isDataArrayTexture||Z.isData3DTexture;if(P.isDepthTexture){const ft=Ee.get(P),hn=Ee.get(Z),wi=Ee.get(ft.__renderTarget),Bt=Ee.get(hn.__renderTarget);ue.bindFramebuffer(X.READ_FRAMEBUFFER,wi.__webglFramebuffer),ue.bindFramebuffer(X.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let on=0;on<Le;on++)Sr&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ee.get(P).__webglTexture,j,ot+on),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ee.get(Z).__webglTexture,Ae,Yt+on)),X.blitFramebuffer(Be,Qe,Be+De,Qe+Te,Ue,at,Ue+De,at+Te,X.DEPTH_BUFFER_BIT,X.NEAREST);ue.bindFramebuffer(X.READ_FRAMEBUFFER,null),ue.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(j!==0||P.isRenderTargetTexture||Ee.has(P)){const ft=Ee.get(P),hn=Ee.get(Z);ue.bindFramebuffer(X.READ_FRAMEBUFFER,L),ue.bindFramebuffer(X.DRAW_FRAMEBUFFER,k);for(let wi=0;wi<Le;wi++)Sr?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ft.__webglTexture,j,ot+wi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ft.__webglTexture,j),is?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,hn.__webglTexture,Ae,Yt+wi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,hn.__webglTexture,Ae),j!==0?X.blitFramebuffer(Be,Qe,Be+De,Qe+Te,Ue,at,Ue+De,at+Te,X.COLOR_BUFFER_BIT,X.NEAREST):is?X.copyTexSubImage3D(Fe,Ae,Ue,at,Yt+wi,Be,Qe,De,Te):X.copyTexSubImage2D(Fe,Ae,Ue,at,Be,Qe,De,Te);ue.bindFramebuffer(X.READ_FRAMEBUFFER,null),ue.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else is?P.isDataTexture||P.isData3DTexture?X.texSubImage3D(Fe,Ae,Ue,at,Yt,De,Te,Le,At,Sn,Pt.data):Z.isCompressedArrayTexture?X.compressedTexSubImage3D(Fe,Ae,Ue,at,Yt,De,Te,Le,At,Pt.data):X.texSubImage3D(Fe,Ae,Ue,at,Yt,De,Te,Le,At,Sn,Pt):P.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ae,Ue,at,De,Te,At,Sn,Pt.data):P.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ae,Ue,at,Pt.width,Pt.height,At,Pt.data):X.texSubImage2D(X.TEXTURE_2D,Ae,Ue,at,De,Te,At,Sn,Pt);ue.pixelStorei(X.UNPACK_ROW_LENGTH,Un),ue.pixelStorei(X.UNPACK_IMAGE_HEIGHT,mt),ue.pixelStorei(X.UNPACK_SKIP_PIXELS,ns),ue.pixelStorei(X.UNPACK_SKIP_ROWS,wn),ue.pixelStorei(X.UNPACK_SKIP_IMAGES,yl),Ae===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&X.generateMipmap(Fe),ue.unbindTexture()},this.initRenderTarget=function(P){Ee.get(P).__webglFramebuffer===void 0&&ke.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ke.setTextureCube(P,0):P.isData3DTexture?ke.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ke.setTexture2DArray(P,0):ke.setTexture2D(P,0),ue.unbindTexture()},this.resetState=function(){W=0,O=0,F=null,ue.reset(),D.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}const $c={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Yo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Eb=new bm(-1,1,1,-1,0,1);class Tb extends Et{constructor(){super(),this.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ve([0,2,0,0,2,0],2))}}const Ab=new Tb;class Cm{constructor(e){this._mesh=new ct(Ab,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Eb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class bb extends Yo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof xn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cl.clone(e.uniforms),this.material=new xn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Cm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class fv extends Yo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Rb extends Yo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Cb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Se);this._width=i.width,this._height=i.height,t=new Nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bb($c),this.copyPass.material.blending=Ms,this.timer=new RE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}fv!==void 0&&(o instanceof fv?i=!0:o instanceof Rb&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Pb extends Yo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new be}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const Lb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class zo extends Yo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Nn(s,o,{type:Ln,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new Nn(s,o,{type:Ln,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new Nn(s,o,{type:Ln,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),o=Math.round(o/2)}const a=Lb;this.highPassUniforms=cl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Se(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cl.clone($c.uniforms),this.blendMaterial=new xn({uniforms:this.copyUniforms,vertexShader:$c.vertexShader,fragmentShader:$c.fragmentShader,premultipliedAlpha:!0,blending:Zr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new be,this._oldClearAlpha=1,this._basic=new Us,this._fsQuad=new Cm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Se(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=zo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=zo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new xn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new xn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}zo.BlurDirectionX=new Se(1,0);zo.BlurDirectionY=new Se(0,1);const dc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Ib extends Yo{constructor(){super(),this.isOutputPass=!0,this.uniforms=cl.clone(dc.uniforms),this.material=new Ly({name:dc.name,uniforms:this.uniforms,vertexShader:dc.vertexShader,fragmentShader:dc.fragmentShader}),this._fsQuad=new Cm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===im?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===om?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===am?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const it=(n,e,t)=>Math.min(t,Math.max(e,n)),yt=(n,e,t)=>n+(e-n)*t,rt=(n,e,t)=>{const i=it((t-n)/(e-n),0,1);return i*i*(3-2*i)},bt=(n,e)=>1-Math.exp(-n*e),Jr=(n,e)=>{let t=(e-n)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t};function Qi(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const pc=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function po(n,e){const t=Math.floor(n),i=Math.floor(e);let r=n-t,s=e-i;return r=r*r*(3-2*r),s=s*s*(3-2*s),yt(yt(pc(t,i),pc(t+1,i),r),yt(pc(t,i+1),pc(t+1,i+1),r),s)}const Zc=(n,e)=>(po(n,e)*8+po(n*2.03+9,e*2.03)*4+po(n*4.1,e*4.1+5)*2+po(n*8.3+3,e*8.3))/15;function fa(n,e,t,i,r){const s=new Float32Array(n*n),o=Qi(r);let a=.5,l=0,c=e,f=t;for(let d=0;d<i;d+=1){const u=new Float32Array(c*f);for(let m=0;m<u.length;m+=1)u[m]=o();for(let m=0;m<n;m+=1){const y=m/n*f,S=Math.floor(y),_=(S+1)%f,p=rt(0,1,y-S);for(let h=0;h<n;h+=1){const x=h/n*c,M=Math.floor(x),T=(M+1)%c,E=rt(0,1,x-M);s[m*n+h]+=a*yt(yt(u[S*c+M],u[S*c+T],E),yt(u[_*c+M],u[_*c+T],E),p)}}l+=a,a*=.5,c*=2,f*=2}for(let d=0;d<s.length;d+=1)s[d]/=l;return s}const Nb=[{id:"carry",text:"Carry 5 people",done:"Five people home by water. The bay feels smaller tonight.",need:5,count:n=>n.carried},{id:"oranges",text:"Oranges to the quay",done:"The oranges are ashore. The quay folds you three wishes in thanks.",need:1,count:n=>n.oranges==="market"?1:0},{id:"keeper",text:"Wake the keeper",done:"The lighthouse is burning because you rang.",need:1,count:n=>n.keeper==="called"?1:0},{id:"wishes",text:"Float 4 wishes",done:"Four wishes afloat, and a garden round each.",need:4,count:n=>n.floated},{id:"fish",text:"Drift among the fish",done:"The lanternfish know your ferry now.",need:1,count:n=>n.danced},{id:"fireworks",text:"Watch the fireworks",done:"You had the best seat in the bay.",need:20,unit:" s",count:n=>Math.floor(n.watched)}];function Db(){let n=[],e=[];const t={get list(){return e},get met(){return e.filter(i=>i.met>=0).length},begin(i){const r=i%2===0?"fish":"wishes";n=Nb.filter(s=>s.id!==r),e=n.map(s=>({id:s.id,text:s.text,done:s.done,need:s.need,unit:s.unit??"",have:0,met:-1}))},update(i,r){let s=null;return e.forEach((o,a)=>{o.have=Math.min(o.need,n[a].count(r)),o.met>=0?o.met+=i:o.have>=o.need&&!s&&(o.met=0,s=o)}),s}};return t.begin(0),t}function Ub(n){const e=Math.floor((990+it(n,0,1.1)*330)/5)*5,t=Math.floor(e/60);return`${t>12?t-12:t}:${String(e%60).padStart(2,"0")} pm`}const Fb=(n,e,t)=>`${n} ${n===1?e:t}`;function Ob(n,e,t,i){const r=n.carried+n.lit+n.floated+n.danced===0,s=`${Fb(i,"lily is","lilies are")} open where you left your wishes`,o=n.danced>0&&n.floated>0?`${s}, and the fish know your ferry.`:n.floated>0?`${s}.`:n.keeper==="called"?"The keeper is awake, and the beam goes round.":"The ferry can rest until tomorrow.";return{reason:r?"You let the evening go by, and the harbour lit itself around you.":`All ${t} lanterns are burning. ${o}`,results:[{label:"Aims met",value:`${e.met} of ${e.list.length}`},{label:"People carried",value:String(n.carried)},{label:"Wishes floated",value:String(n.floated)},{label:"Lanterns lit",value:`${n.lit} of ${t}`},{label:"Fish dances",value:String(n.danced)},{label:"Fireworks seen",value:`${Math.floor(n.watched)} s`}]}}class Rt{constructor(e=.5){this.scale=e,this.positions=[],this.normals=[],this.uvs=[],this.colours=[],this.base=new nt,this.local=new nt,this.euler=new Gn,this.turn=new _i,this.tint=new be}at(e,t,i,r=0){return this.base.makeRotationY(r).setPosition(e,t,i),this}add(e,t,i={}){const r=e.index?e.toNonIndexed():e.clone();this.euler.set(i.rx??0,i.ry??0,i.rz??0),this.turn.setFromEuler(this.euler),this.local.compose(new H(i.x??0,i.y??0,i.z??0),this.turn,new H(i.sx??1,i.sy??1,i.sz??1)),r.applyMatrix4(this.local);const s=r.getAttribute("position"),o=r.getAttribute("normal"),a=r.getAttribute("uv"),l=r.getAttribute("color");for(let c=0;c<s.count;c+=1)if(this.scale===0)this.uvs.push(a.getX(c),a.getY(c));else{const f=c-c%3,d=Math.abs(o.getX(f)),u=Math.abs(o.getY(f)),m=Math.abs(o.getZ(f)),y=s.getX(c)*this.scale,S=s.getY(c)*this.scale,_=s.getZ(c)*this.scale;u>d&&u>m?this.uvs.push(y,_):d>m?this.uvs.push(_,S):this.uvs.push(y,S)}r.applyMatrix4(this.base),this.tint.set(t);for(let c=0;c<s.count;c+=1)this.positions.push(s.getX(c),s.getY(c),s.getZ(c)),this.normals.push(o.getX(c),o.getY(c),o.getZ(c)),l?this.colours.push(this.tint.r*l.getX(c),this.tint.g*l.getY(c),this.tint.b*l.getZ(c)):this.colours.push(this.tint.r,this.tint.g,this.tint.b);return r.dispose(),this}box(e,t,i,r,s={}){return this.add(new Fs(e,t,i),r,s)}post(e,t,i,r,s={},o=10){return this.add(new Wo(e,t,i,o),r,s)}ball(e,t,i={},r=12){return this.add(new oi(e,r,Math.max(6,Math.round(r*.7))),t,i)}geometry(){const e=new Et;return e.setAttribute("position",new Ve(this.positions,3)),e.setAttribute("normal",new Ve(this.normals,3)),e.setAttribute("uv",new Ve(this.uvs,2)),e.setAttribute("color",new Ve(this.colours,3)),e}mesh(e,t=!0){const i=new ct(this.geometry(),e);return i.castShadow=t,i.receiveShadow=!0,i}}function ep(n,e,t,i){const r=[-n/2,0,-e/2],s=[n/2,0,-e/2],o=[n/2,0,e/2],a=[-n/2,0,e/2],l=[-i/2,t,0],c=[i/2,t,0],f=[a,o,c,a,c,l,s,r,l,s,l,c,o,s,c,r,a,l,r,s,o,r,o,a],d=new Et;return d.setAttribute("position",new Ve(f.flat(),3)),d.setAttribute("uv",new Ve(new Float32Array(f.length*2),2)),d.computeVertexNormals(),d}const kn=1.15,fi=15,mi={x:54,z:-86},Ir={x:-42,z:-46},qi={x:-12,z:-112},hv=116,zb=-Math.PI/2,tp=[{x:mi.x,z:mi.z,r:19,h:3.6},{x:Ir.x,z:Ir.z,r:11,h:1.9},{x:-120,z:-330,r:90,h:34},{x:60,z:-380,r:74,h:24}],kb=[tp[2],tp[3]],Bb=n=>110+7*Math.sin(3*n+1)+5*Math.sin(5*n+.7)+2*Math.sin(11*n),Yy=(n,e)=>1-rt(.5,.86,Math.abs(Jr(zb,Math.atan2(e,n))));function Ct(n,e){const i=Math.hypot(n,e)-Bb(Math.atan2(e,n));let r=i<0?Math.max(-6,i*.3):1.5*(1-Math.exp(-i/2.6))+rt(17,130,i)*(12+46*Zc(n*.013+7,e*.013+3))+rt(4,30,i)*Zc(n*.09,e*.09)*1.4;r=yt(r,-6,Yy(n,e));for(const s of tp){const o=1-((n-s.x)**2+(e-s.z)**2)/(s.r*s.r);o>0&&(r=Math.max(r,-6+(s.h+6)*Math.pow(rt(0,1,o),.55)+(Zc(n*.22,e*.22)-.5)*Math.min(2.2,s.h*.35)*o))}return r}function mc(n,e,t){const i=Math.cos(t),r=Math.sin(t);let s=40;for(;s<150&&Ct(i*s,r*s)<.7;)s+=.25;const o=s-fi;return{id:n,title:e,outX:i,outZ:r,endX:i*o,endZ:r*o,shoreX:i*s,shoreZ:r*s,berthX:i*(o-3.3),berthZ:r*(o-3.3)}}const cn=[mc("quay","Market Quay",Math.PI/2),mc("grove","Orange Grove",Math.PI-.12),mc("shrine","Pine Shrine",.3),mc("light","Lighthouse Rock",Math.atan2(mi.z,mi.x))],Ot=cn[0],pn=cn[1],Vi=cn[2],Pn=cn[3],Hb=[{x:14,z:58},{x:-22,z:54},{x:-50,z:36},{x:-62,z:2},{x:-58,z:-34},{x:-22,z:-58},{x:12,z:-66},{x:36,z:-52},{x:58,z:-30},{x:60,z:2},{x:46,z:38},{x:0,z:34}],Qu=[{x:qi.x,z:qi.z,r:4}];function Kt(n,e,t){return .12*Math.sin(n*.21+e*.08+t*.9)+.09*Math.sin(-n*.11+e*.26+t*1.15)+.05*Math.sin(n*.4-e*.33+t*1.7)}function np(n,e,t,i){i.x=0,i.z=0;const r=Ct(n,e);if(r>-.95){const o=Ct(n+.8,e)-Ct(n-.8,e),a=Ct(n,e+.8)-Ct(n,e-.8),l=Math.hypot(o,a)||1,c=Math.min(.6,(r+.95)*1.6);i.x-=o/l*c,i.z-=a/l*c}for(const s of cn){const o=it((n-s.endX)*s.outX+(e-s.endZ)*s.outZ,0,fi),a=n-(s.endX+s.outX*o),l=e-(s.endZ+s.outZ*o),c=Math.hypot(a,l)||.01,f=1.35+t-c;f>0&&(i.x+=a/c*f,i.z+=l/c*f)}for(const s of Qu){const o=n-s.x,a=e-s.z,l=Math.hypot(o,a)||.01,c=s.r+t-l;c>0&&(i.x+=o/l*c,i.z+=a/l*c)}}const Qs=26,dv=8,pv=3;function $y(){const n=[0,.42,.78],e=[0,.42,-.78],t=[0,0,.42],i=[0,0,-.42],r=[-.34,.3,0],s=[.34,.3,0],o=[0,.12,.3],a=[0,.12,-.3],l=[0,.7,0],c=[n,r,t,r,i,t,r,e,i,n,t,s,t,i,s,i,e,s,o,l,a,o,a,l],f=new Et;return f.setAttribute("position",new Ve(c.flat(),3)),f.setAttribute("uv",new Ve(c.flatMap(d=>[d[2]*.6+.5,d[1]*.4+.3]),2)),f.computeVertexNormals(),f}function Gb(){const n=new Rt(.6);return n.add(new Vo(1,16,.24,Math.PI*2-.48),5212748,{rx:-Math.PI/2}),n.add(new xl(.88,1.03,16,1,.24,Math.PI*2-.48),8040549,{rx:-Math.PI/2,y:.02}),n.geometry()}function Vb(){const n=new Rt(1);for(let e=0;e<2;e+=1){const t=e?6:9;for(let i=0;i<t;i+=1){const r=i/t*Math.PI*2+e*.4,s=e?.42:.95,o=e?.13:.27;n.add(new vl(.13,.52,5),e?16765660:16249076,{x:Math.sin(r)*o,y:e?.3:.2,z:Math.cos(r)*o,rx:s,ry:r,sx:1})}}return n.ball(.1,16761418,{y:.22},8),n.geometry()}function Wb(n,e){const t=Qi(88),i=e.paper.clone();i.color.set(16774370),i.emissive.set(16751688),i.side=mn;const r=e.paper.clone();r.color.set(16769184),r.emissive.set(16756816),r.emissiveIntensity=3.4;const s=new Us({map:e.spot,color:16751172,transparent:!0,opacity:0,depthWrite:!1,blending:Zr}),o=e.leaf.clone();o.side=mn;const a=e.cloth.clone();a.emissive.set(16752576);const l=(w,I,L,k)=>{const W=new gl(w,I,L);return W.count=0,W.frustumCulled=!1,W.castShadow=k,W.receiveShadow=k,n.add(W),W},c=l($y(),i,Qs,!0),f=l(new oi(.09,8,7),r,Qs,!1),d=new Os(1,1);d.rotateX(-Math.PI/2);const u=l(d,s,Qs,!1);u.renderOrder=3;const m=l(Gb(),o,Qs*dv,!1);m.receiveShadow=!0;const y=l(Vb(),a,Qs*pv,!0);let S=[],_=[],p=[],h=0;const x=new nt,M=new _i,T=new Gn,E=new H,g=new H,v={x:0,z:0},A=(w,I,L,k,W)=>{if(S.length>=Qs){S.shift(),_=_.filter(F=>F.boat>0),p=p.filter(F=>F.boat>0);for(const F of _)F.boat-=1;for(const F of p)F.boat-=1}const O={x:w,z:I,vx:k,vz:W,drop:L,age:0,turn:t()*6,spin:(t()-.5)*.3,phase:t()*9,homeX:w,homeZ:I,rooted:!1};return S.push(O),O},b=(w,I)=>{w.rooted=!0,w.homeX=w.x,w.homeZ=w.z;const L=t()*6,k=(W,O,F,B,U,z)=>{for(let V=0;V<W;V+=1){const ie=L+V/W*Math.PI*2+(t()-.5)*.7,K=yt(O,F,t()),ee=w.x+Math.cos(ie)*K,fe=w.z+Math.sin(ie)*K;np(ee,fe,.7,v),z.push({boat:I,angle:ie,far:K,size:B*(.75+t()*.5),wait:U+V*.28+t()*.3,turn:t()*6,x:ee,z:fe,ok:Ct(ee,fe)<-1&&v.x===0&&v.z===0})}};k(dv,1.6,4.3,.72,0,_),k(pv,1.7,3.2,1.05,1.5,p)},R=w=>{const I=it(w/1.5,0,1);return I<=0?0:1-Math.pow(1-I,3)*Math.cos(I*5)};return{get afloat(){return S},get flowers(){return h},launch(w,I,L){A(w.x,w.z,w.y,I,L)},place(w,I){const L=A(w,I,0,0,0);L.age=30,b(L,S.length-1)},reset(){S=[],_=[],p=[],h=0;for(const w of[c,f,u,m,y])w.count=0},update(w,I,L,k){S.forEach((O,F)=>{O.age+=w,O.drop>0&&(O.drop=Math.max(0,O.drop-w*2.6));const B=Math.exp(-.95*w);O.vx*=B,O.vz*=B,!O.rooted&&O.age>2.2&&b(O,F),O.rooted&&(O.vx+=(O.homeX+Math.sin(I*.21+O.phase)*.7-O.x)*.35*w,O.vz+=(O.homeZ+Math.cos(I*.17+O.phase)*.7-O.z)*.35*w),O.x+=O.vx*w,O.z+=O.vz*w,np(O.x,O.z,.7,v),O.x+=v.x,O.z+=v.z,O.age>1&&k.clearOf(O.x,O.z,.6,v)&&(O.x+=v.x,O.z+=v.z,O.vx+=v.x*3,O.vz+=v.z*3,O.spin+=(t()-.5)*.4),O.spin*=Math.exp(-.2*w),O.turn+=(O.spin+.04)*w;const U=Kt(O.x,O.z,I),z=U+.02+O.drop;T.set((Kt(O.x,O.z+1,I)-U)*-1.2,O.turn,(Kt(O.x+1,O.z,I)-U)*1.2),M.setFromEuler(T);const V=1.15*rt(-.1,.35,O.age);c.setMatrixAt(F,x.compose(E.set(O.x,z,O.z),M,g.setScalar(V)));const ie=1+Math.sin(I*9+O.phase)*.12+Math.sin(I*23+O.phase)*.06;f.setMatrixAt(F,x.compose(E.set(O.x,z+.92,O.z),M,g.set(1,1.6*ie,1)));const K=1+1.6*Math.exp(-O.age*1.4);u.setMatrixAt(F,x.compose(E.set(O.x,.28,O.z),M.identity(),g.setScalar(7.5*K*(.94+ie*.06))))}),i.emissiveIntensity=.5+L*.75,s.opacity=.16+L*.24,a.emissiveIntensity=L*.3,h=0;const W=(O,F,B,U)=>{const z=F.ok?R(S[F.boat].age-2.4-F.wait):0;z>.5&&U>.05&&(h+=1);const V=F.x+Math.sin(I*.3+F.turn)*.12,ie=Kt(V,F.z,I)+U;T.set(-(Kt(V,F.z+1,I)-ie+U),F.turn,Kt(V+1,F.z,I)-ie+U),O.setMatrixAt(B,x.compose(E.set(V,ie,F.z),M.setFromEuler(T),g.setScalar(Math.max(.001,z*F.size))))};_.forEach((O,F)=>W(m,O,F,.045)),p.forEach((O,F)=>W(y,O,F,.07)),c.count=S.length,f.count=S.length,u.count=S.length,m.count=_.length,y.count=p.length;for(const O of[c,f,u,m,y])O.instanceMatrix.needsUpdate=!0;r.emissiveIntensity+=(3.2+L-r.emissiveIntensity)*bt(2,w)}}}const gc=[{x:.82,z:1.05},{x:-.82,z:1.05},{x:.82,z:-.75},{x:-.82,z:-.75}],mv={x:0,z:2.35},Zt=.52,Xb=10,wo=n=>1.62*Math.pow(Math.max(0,1-Math.pow(Math.abs(n<-.1?(n+.1)*.72:(n+.1)*.909),2.6)),.62),Zy=n=>.78+.5*Math.pow(Math.max(0,n),2.4)+.16*Math.pow(Math.max(0,-n),2);function qb(){const t=[],i=[],r=[],s=[],o=new be(3810848),a=new be(2383978),l=new be(15786690);for(let f=0;f<=30;f+=1){const d=f/30*2-1,u=wo(d),m=Zy(d),y=-.62+.5*Math.pow(Math.abs(d),4);for(let S=0;S<=12;S+=1){const _=S/12*2-1,p=Math.pow(Math.abs(_),2.1),h=yt(y,m,p);t.push(Math.sign(_)*u*Math.pow(Math.abs(_),.55),h,d*4.5),i.push(d*2.25,h*.9);const x=h<.02?o:h>m-.2?l:a;r.push(x.r,x.g,x.b)}}for(let f=0;f<30;f+=1)for(let d=0;d<12;d+=1){const u=f*13+d;s.push(u,u+1,u+12+1,u+1,u+12+2,u+12+1)}const c=new Et;return c.setAttribute("position",new Ve(t,3)),c.setAttribute("uv",new Ve(i,2)),c.setAttribute("color",new Ve(r,3)),c.setIndex(s),c.computeVertexNormals(),c}function Yb(){const n=new Ty;for(let i=0;i<=24;i+=1){const r=i/24*1.92-.96;i===0?n.moveTo(wo(r)*.95,r*4.5):n.lineTo(wo(r)*.95,r*4.5)}for(let i=24;i>=0;i-=1){const r=i/24*1.92-.96;n.lineTo(-wo(r)*.95,r*4.5)}const e=new Em(n);e.rotateX(Math.PI/2);const t=e.getIndex();if(t)for(let i=0;i<t.count;i+=3){const r=t.getX(i);t.setX(i,t.getX(i+1)),t.setX(i+1,r)}return e.computeVertexNormals(),e}function $b(n,e,t){const i=new un;i.rotation.order="YXZ",e.add(i);const r=t.wood.clone();r.side=mn,r.roughness=.5;const s=new ct(qb(),r);s.castShadow=!0,s.receiveShadow=!0,i.add(s);const o=new Rt(.5);o.add(Yb(),12160348,{y:Zt});for(const me of[-1,1]){const Oe=[];for(let je=0;je<=18;je+=1){const X=je/18*2-1;Oe.push(new H(me*wo(X)*1.01,Zy(X)+.03,X*4.5))}o.add(new Tm(new _y(Oe),36,.075,7),9067060),o.box(.62,.1,3.5,10251844,{x:me*.98,y:Zt+.42,z:.15}).box(.08,.4,3.3,8016948,{x:me*.76,y:Zt+.2,z:.15});for(const je of[-1.7,2])o.post(.055,.06,2.2,7358764,{x:me*1.2,y:Zt+1.1,z:je},8);o.box(.08,.08,3.9,7358764,{x:me*1.2,y:Zt+2.2,z:.15})}o.box(.3,1.5,.3,9067060,{y:.9,z:4.28,rx:.22}),o.box(.6,.85,.35,8016948,{y:Zt+.42,z:-2.25}),o.add(new Xo(.36,.04,7,22),5913124,{y:Zt+1.08,z:-2.48,rx:-.25});for(let me=0;me<4;me+=1)o.box(.035,.94,.035,5913124,{y:Zt+1.08,z:-2.48,rx:-.25,rz:me*Math.PI/4});o.box(.1,1.25,.1,7358764,{x:-.36,y:Zt+.62,z:3.35}).box(.1,1.25,.1,7358764,{x:.36,y:Zt+.62,z:3.35}).box(.95,.1,.14,7358764,{y:Zt+1.27,z:3.35}),o.post(.06,.09,4.1,7358764,{y:Zt+2.05,z:-1.95},8).box(.07,.07,1,7358764,{y:Zt+4,z:-2.35}),i.add(o.mesh(t.wood));const a=new Rt(.8);for(let me=0;me<9;me+=1){const Oe=((me+.5)/9-.5)*1.36;a.box(.33,.04,4.2,me%2?16050384:11944502,{x:Math.sin(Oe)*2,y:Zt+2.24+(Math.cos(Oe)-Math.cos(.68))*2,z:.15,rz:-Oe})}for(const me of[-1,1]){a.box(.5,.09,3.3,3429998,{x:me*.98,y:Zt+.51,z:.15});for(const Oe of[-2.2,-.2,1.8])a.ball(.17,13350540,{x:me*(wo(Oe/4.5)+.1),y:.42,z:Oe,sy:1.7},8)}i.add(a.mesh(t.cloth));const l=new un;l.position.set(0,Zt+1.2,3.35);const c=[[.02,0],[.09,-.01],[.13,-.08],[.15,-.22],[.2,-.33],[.24,-.37]].map(([me,Oe])=>new Se(me,Oe)),f=t.brass.clone();f.side=mn;const d=new ct(new $u(c,20),f);d.castShadow=!0;const u=new ct(new oi(.055,10,8),t.brass);u.position.y=-.36,l.add(d,u),i.add(l);const m=t.paper.clone();m.color.set(16769720),m.emissive.set(16752704);const y=new ct(new oi(.3,18,12),m);y.scale.y=1.15,y.position.set(0,Zt+3.55,-2.75),i.add(y);const S=new Am(16754e3,0,26,1.7);S.position.copy(y.position),i.add(S);const _=Ky(t);_.position.set(mv.x,Zt,mv.z),i.add(_);const p=t.paper.clone();p.color.set(16774370),p.emissive.set(16754784),p.emissiveIntensity=.35,p.side=mn;const h=$y(),x=[[.98,.15],[-.98,.15],[.98,-1.4],[-.98,-1.4],[.98,1.75],[-.98,1.75]].map(([me,Oe],je)=>{const X=new ct(h,p);return X.position.set(me,Zt+.56,Oe),X.rotation.y=je*.7,X.scale.setScalar(.42),X.castShadow=!0,X.visible=!1,i.add(X),X}),M=new Rt(1);M.post(.2,.3,.95,3098208,{y:.55},12).ball(.22,3098208,{y:1.02,sy:.8}).post(.3,.3,.1,15260864,{y:.72,sx:.85,sz:.85},12),M.ball(.18,14723458,{y:1.33}).post(.03,.44,.22,14267750,{y:1.5},16);for(const me of[-1,1])M.post(.06,.075,.52,3098208,{x:me*.24,y:.98,z:.2,rx:1.15},8).ball(.065,14723458,{x:me*.24,y:.88,z:.44},8);const T=M.mesh(t.cloth);T.position.set(0,Zt,-3.05),i.add(T);const E=46,g=new Float32Array(E*2*3),v=new Float32Array(E*2*4),A=new Float32Array(E*2*2),b=[];for(let me=0;me<E-1;me+=1)b.push(me*2,me*2+1,me*2+2,me*2+1,me*2+3,me*2+2);const R=new Et;R.setAttribute("position",new Qt(g,3)),R.setAttribute("color",new Qt(v,4)),R.setAttribute("uv",new Qt(A,2)),R.setIndex(b);const w=new Iy({map:t.foam,vertexColors:!0,transparent:!0,depthWrite:!1,side:mn}),I=new ct(R,w);I.frustumCulled=!1,I.renderOrder=1,e.add(I);let L=[],k=0,W=0,O=0,F=0,B=0,U=0,z=0,V=0,ie=0,K=0,ee=0,fe=0,pe=null,he=null,Ce=0,Ye=!1,Ie=0,ze=null;const He={x:0,z:0},qe={force:0,x:0,z:0},vt=new H,dt=new nt,Ke=me=>{const Oe=Math.atan2(-me.outZ,me.outX);return Math.abs(Jr(B,Oe))<Math.PI/2?Oe:Oe+Math.PI},ut=(me,Oe)=>{const je=n.reducedMotion?.35:1,X=Math.sin(B),pt=Math.cos(B),Ze=Kt(k,W,Oe),Xe=Kt(k+X*3,W+pt*3,Oe),ue=Kt(k-X*3,W-pt*3,Oe),We=Kt(k+pt*1.4,W-X*1.4,Oe),Ee=Kt(k-pt*1.4,W+X*1.4,Oe);ie+=(it(U*z*.016,-.12,.12)-ie)*bt(3,me),K+=(z*.006-K)*bt(2,me),i.position.set(k,Ze*.8-.04,W),i.rotation.set((-(Xe-ue)/6*.9-K)*je,B,((We-Ee)/2.8*.8+ie)*je),i.updateMatrixWorld(),dt.copy(i.matrixWorld),vt.copy(y.position).applyMatrix4(dt),fe+=(-ee*46-fe*1.5)*me,ee+=fe*me,l.rotation.x=ee,u.position.z=it(-ee*.3,-.14,.14),y.rotation.z=-i.rotation.z*1.5},Ut=(me,Oe)=>{const je=Math.sin(B),X=Math.cos(B),pt=k-je*3.9,Ze=W-X*3.9,Xe=L[0];(!Xe||Math.hypot(Xe.x-pt,Xe.z-Ze)>.85)&&(L.unshift({x:pt,z:Ze,sx:X,sz:-je,age:0,force:it(z/7,0,1),run:Xe?Xe.run+.13:0}),L.length>E&&(L.length=E));for(let ue=0;ue<E;ue+=1){const We=L[Math.min(ue,L.length-1)];if(!We)break;ue<L.length&&(We.age+=me);const Ee=.75+We.age*.42,ke=ue>=L.length-1?0:We.force*Math.exp(-We.age*.42)*rt(E-1,E-14,ue)*.7;for(const N of[0,1]){const C=N?1:-1,J=ue*2+N,ce=We.x+We.sx*Ee*C,ae=We.z+We.sz*Ee*C;g[J*3]=ce,g[J*3+1]=Kt(ce,ae,Oe)+.045,g[J*3+2]=ae,v[J*4]=1,v[J*4+1]=1,v[J*4+2]=1,v[J*4+3]=ke,A[J*2]=N,A[J*2+1]=We.run}}R.getAttribute("position").needsUpdate=!0,R.getAttribute("color").needsUpdate=!0,R.getAttribute("uv").needsUpdate=!0},xt={get x(){return k},get z(){return W},get heading(){return B},get speed(){return z},get turning(){return U},get moored(){return pe},get near(){return he},get sailed(){return V},lantern:vt,toWorld:(me,Oe,je,X)=>X.set(me,Oe,je).applyMatrix4(dt),ring(){fe+=5.2},setLamp(me){m.emissiveIntensity=me*2.1,S.intensity=me*34},bump:qe,clearOf(me,Oe,je,X){const pt=Math.sin(B),Ze=Math.cos(B),Xe=it((me-k)*pt+(Oe-W)*Ze,-3.1,3.1),ue=me-(k+pt*Xe),We=Oe-(W+Ze*Xe),Ee=Math.hypot(ue,We)||.01,ke=1.55+je-Ee;return X.x=ke>0?ue/Ee*ke:0,X.z=ke>0?We/Ee*ke:0,ke>0},setWishes(me){x.forEach((Oe,je)=>{Oe.visible=je<me})},setCrate(me){_.visible=me},reset(){k=Ot.berthX,W=Ot.berthZ,B=Math.PI/2,B=Ke(Ot),O=0,F=0,U=0,z=0,V=0,ie=0,K=0,ee=0,fe=0,pe=Ot,he=Ot,Ce=0,Ye=!0,Ie=0,ze=null,L=[],_.visible=!1},update(me,Oe,je,X,pt=!1){const Ze=Math.hypot(Oe,je)>.25;qe.force=0,he=null;for(const Xe of cn)Math.hypot(k-Xe.berthX,W-Xe.berthZ)<11&&(he=Xe);if(pe){Ce+=me;const Xe=Ke(pe),ue=bt(1.9,me),We=k,Ee=W;k+=(pe.berthX-k)*ue,W+=(pe.berthZ-W)*ue,O=0,F=0,B+=Jr(B,Xe)*ue,U=0,z=yt(z,0,bt(5,me)),V+=Math.hypot(k-We,W-Ee),Ze||(Ye=!0),Ie=Ze?Ie+me:0,Ie>(pt?2.8:Ye?.12:1.6)&&Ce>.6&&(ze=pe,pe=null)}else{const Xe=Math.sin(B),ue=Math.cos(B);let We=O*Xe+F*ue,Ee=O*ue-F*Xe;const ke=he&&he!==ze?rt(3,11,Math.hypot(k-he.berthX,W-he.berthZ)):1,N=Xb*yt(.32,1,ke),C=je>=0?je:je*.45;We+=(C*N-We)*bt(Math.abs(C)>.05?.75:.42,me),Ee*=Math.exp(-2.1*me);const J=.42+.58*it(Math.abs(We)/4,0,1);U+=(-Oe*.92*J*(We<-.4?-1:1)-U)*bt(3.2,me),B+=U*me;const ce=Math.sin(B),ae=Math.cos(B);O=ce*We+ae*Ee,F=ae*We-ce*Ee;const xe=Math.hypot(k,W);if(xe>hv){const ve=Math.min(3.2,(xe-hv)*.35);O-=k/xe*ve*me*6,F-=W/xe*ve*me*6}const Me=k,oe=W;k+=O*me,W+=F*me;let le=0;for(const ve of[2.7,0,-2.7]){if(np(k+ce*ve,W+ae*ve,1.5,He),He.x===0&&He.z===0)continue;k+=He.x*.7,W+=He.z*.7;const G=Math.hypot(He.x,He.z),ne=He.x/G,te=He.z/G,_e=O*ne+F*te;-_e>qe.force&&(qe.force=-_e,qe.x=k+ce*ve-ne*1.6,qe.z=W+ae*ve-te*1.6),_e<-.8&&(ie+=it(_e*.02,-.07,0)*Math.sign(ne*ae-te*ce||1)),_e<0&&(O-=ne*_e*1.1,F-=te*_e*1.1),le+=(ae*ne-ce*te)*ve*.012}B+=it(le,-.03,.03),z=O*ce+F*ae,V+=Math.hypot(k-Me,W-oe),ze&&Math.hypot(k-ze.berthX,W-ze.berthZ)>12&&(ze=null),he&&he!==ze&&Math.hypot(k-he.berthX,W-he.berthZ)<7.5&&Math.hypot(O,F)<3.6&&(pe=he,Ce=0,Ye=!Ze,Ie=0),ze&&!Ze&&Math.hypot(O,F)<.5&&(ze=null)}ut(me,X),Ut(me,X)}};return xt.reset(),ut(.016,0),xt}function Ky(n){const e=new Rt(.8);for(const r of[.1,.3,.5])for(const s of[-1,1])e.box(1.1,.14,.05,13081186,{y:r,z:s*.38}).box(.05,.14,.76,12159573,{x:s*.55,y:r});e.box(1.1,.05,.78,10121284,{y:.03});const t=new Rt(1);for(let r=0;r<15;r+=1)t.ball(.14,r%4?16747550:16753972,{x:-.4+r%5*.2,y:.5+r%3*.05,z:-.22+Math.floor(r/5)*.22},9);for(let r=0;r<4;r+=1)t.ball(.14,16747550,{x:-.25+r*.17,y:.7,z:r%2?.08:-.08},9);const i=new un;return i.add(e.mesh(n.wood),t.mesh(n.cloth)),i}const Zb=[{name:"Hana",coat:13129850,sash:15915424,hat:"bun",aboard:["I like it best when the engine goes quiet.","My aunt says the bay remembers every boat."]},{name:"Old Teo",coat:5925450,sash:2894378,hat:"straw",aboard:["I rowed this crossing for forty years. You steer kindly.","Smell that? Someone is grilling corn."]},{name:"Mina",coat:3831968,sash:16765562,hat:"none",small:!0,aboard:["Can I see a fish? I think I saw a fish.","I am going to count every lantern tonight."]},{name:"Mr. Osei",coat:6965874,sash:14202986,hat:"cap",aboard:["No need to hurry. The tea keeps warm.","The water is flat as a tray tonight."]},{name:"Rin",coat:14723130,sash:8010282,hat:"none",aboard:["They say the best fireworks are seen from the middle of the bay.","I painted the red lanterns. Tell me if they hang straight."]},{name:"Auntie Bo",coat:9060154,sash:15786690,hat:"bun",aboard:["Sit back, dear pilot. The boat knows the way.","If you pass the lighthouse late, ring for him. He dozes."]},{name:"Ivo",coat:4157274,sash:15260864,hat:"cap",aboard:["Listen. The gulls are going in.","I left my umbrella somewhere on this bay in spring."]},{name:"Suki",coat:14187082,sash:3429998,hat:"none",small:!0,aboard:["My lantern has a moon on it.","Is it true the keeper talks to the bell?"]},{name:"Nadia",coat:4872842,sash:15245472,hat:"straw",aboard:["I only came for the ride, if I am honest.","Every light over there is someone cooking supper."]},{name:"Tomas",coat:8022610,sash:11025458,hat:"cap",aboard:["Leave the tiller a moment. She drifts well.","I have walked round this bay. It is better across."]}],Kb=["Look, it stays lit.","I folded that one twice to get the bow right.","They say the lilies read them at night.","There it goes. Do not tell me what it says.","Someone ashore will see that and come down.","Look how the leaves come up to hold it.","I wished for exactly this, you know.","Mind the candle. There. Perfect."],gv=["One of them is carrying a light!","Oh! They came right up to us.","Hold still, hold still. Look at them.","In all my years, never so close."],vv=["{to}, if you are going that way.","Room for one more? {to}, please.","Good evening. {to}, whenever you like.","To {to}. I have all evening."],Jb={quay:["The market smells wonderful. Thank you.","Home again. I will hang my lantern here."],grove:["Up the hill for me. I will hang this by the trees.","Thank you. Take an orange, there are plenty."],shrine:["Thank you. The pines sound like the sea.","I will leave a light at the steps for you."],light:["He will be glad of company. Thank you.","Windy up here. Thank you, pilot."]};let vc=null;const Qb=n=>(vc||(vc=n.cloth.clone(),vc.side=mn),vc);function Pm(n,e){const t=new un,i=new un;t.add(i);const r=[15780004,14262908,11039054,15120528][e.name.length%4],s=[2760732,3942946,1973280,12104360][(e.name.length+e.aboard[0].length)%4],o=new Rt(1);o.post(.17,.29,.92,e.coat,{y:.52},12).ball(.2,e.coat,{y:.98,sy:.8}).post(.225,.235,.15,e.sash,{y:.72},12),o.box(.13,.09,.24,3812386,{x:.1,y:.04,z:.05}).box(.13,.09,.24,3812386,{x:-.1,y:.04,z:.05}),o.ball(.17,r,{y:1.27}).ball(.178,s,{y:1.31,z:-.035,sy:.92},12),o.ball(.02,2103316,{x:.062,y:1.27,z:.158},6).ball(.02,2103316,{x:-.062,y:1.27,z:.158},6),e.hat==="straw"&&o.post(.03,.4,.2,14267750,{y:1.45},16),e.hat==="cap"&&o.post(.15,.18,.1,e.sash,{y:1.43},14).box(.22,.025,.14,e.sash,{y:1.39,z:.18}),e.hat==="bun"&&o.ball(.09,s,{y:1.5,z:-.06},9),o.post(.05,.065,.42,e.coat,{x:.22,y:.86,z:.14,rx:1},8).ball(.05,r,{x:.22,y:.75,z:.32},8),o.post(.012,.012,.5,5915184,{x:.22,y:.86,z:.5,rx:1.1},5),i.add(o.mesh(n.cloth));const a=new Rt(1);a.post(.065,.05,.42,e.coat,{y:-.2},8).ball(.055,r,{y:-.44},8);const l=a.mesh(n.cloth);l.position.set(-.21,1.02,0),i.add(l);const c=n.paper.clone();c.color.set(16770756),c.emissive.set(16751168);const f=new ct(new oi(.115,12,9),c);f.position.set(.22,.82,.72),i.add(f);const d=new Rt(1);d.post(.02,.02,1.25,5915184,{x:.2,y:1.35,z:.12},6);for(let m=0;m<10;m+=1)d.add(new vl(.78,.32,1,1,!0,m/10*Math.PI*2,Math.PI/5),m%2?e.sash:e.coat,{x:.12,y:1.98,z:.06});const u=d.mesh(Qb(n));return u.visible=!1,i.add(u),e.small&&t.scale.setScalar(.74),{group:t,shelter(m){u.visible=m>.03,u.scale.set(.15+m*.85,.75+m*.25,.15+m*.85)},pose(m,y,S,_){l.rotation.z=-y*(2.55+Math.sin(m*7.5)*.34),l.rotation.x=Math.sin(m*8)*.5*S,i.position.y=Math.abs(Math.sin(m*8))*.05*S,i.rotation.z=Math.sin(m*1.3+e.coat)*.02+Math.sin(m*8)*.03*S,f.position.y=.82+Math.sin(m*2.4+e.coat)*.015,c.emissiveIntensity=_*1.7}}}function jb(n,e,t,i){const r=Zb.map(h=>{const x=Pm(e,h);return x.group.visible=!1,n.add(x.group),{rider:h,figure:x,state:"away",from:Ot,to:pn,place:0,seat:0,clock:0,spoke:!1,hung:!1,trips:0,x:0,y:0,z:0,turn:0,wave:0,dry:0}}),s=new H;let o=0,a=0,l=0,c=0;const f=(h,x,M)=>{const T=1.1+x*1.25,E=x%2?.5:-.45;return M.set(h.endX+h.outX*T-h.outZ*E,kn,h.endZ+h.outZ*T+h.outX*E)},d=(h,x)=>t.toWorld(gc[h].x,.72,gc[h].z,x),u=(h,x)=>r.filter(M=>M.state===h&&M.from===x),m=()=>r.filter(h=>h.state==="aboard"||h.state==="boarding"),y=(h,x)=>{h.state=x,h.clock=0},S=(h,x,M,T=!0)=>{h.from=x,h.to=M,h.place=u("waiting",x).length,h.spoke=!1,h.hung=!1,y(h,"waiting"),f(x,h.place,s),h.x=s.x,h.y=s.y,h.z=s.z,h.turn=Math.atan2(-x.outX,-x.outZ),T&&(h.x+=x.outX*(fi-1.5),h.z+=x.outZ*(fi-1.5))},_=h=>{const x=cn.filter(M=>M!==h);return x.sort((M,T)=>p(M)-p(T)||Math.random()-.5),x[0]},p=h=>r.filter(x=>x.to===h&&x.state!=="away"&&x.state!=="leaving").length;return{get aboard(){return m().length},waitingAt:h=>u("waiting",h).length,boundFor:h=>m().filter(x=>x.to===h).length,get first(){const h=m().sort((x,M)=>x.seat-M.seat)[0];return h?{name:h.rider.name,to:h.to}:null},get busy(){return r.some(h=>h.state==="boarding"||h.state==="leaving"&&h.clock<1.2)},invite(h){const x=r.filter(M=>M.state==="away").sort((M,T)=>M.trips-T.trips)[0];return!x||u("waiting",h).length>2?!1:(S(x,h,_(h)),!0)},remark(h){const x=r.filter(T=>T.state==="aboard"),M=x[Math.floor(Math.random()*x.length)];M&&i.say(M.rider.name,h[Math.floor(Math.random()*h.length)])},hail(){l=2.6},reset(){for(const h of r)y(h,"away"),h.figure.group.visible=!1,h.trips=0;r.sort(()=>Math.random()-.5),S(r[0],Ot,pn,!1),S(r[1],Ot,Vi,!1),S(r[2],Vi,Pn,!1),S(r[3],pn,Ot,!1),o=16,a=1.6,l=0,c=0},update(h,x,M,T,E){if(l=Math.max(0,l-h),a=Math.max(0,a-h),o-=h,T&&o<=0){const v=r.filter(R=>R.state==="waiting").length,A=cn.filter(R=>R!==t.near&&u("waiting",R).length<2).sort((R,w)=>u("waiting",R).length-u("waiting",w).length||Math.random()-.5),b=r.filter(R=>R.state==="away").sort((R,w)=>R.trips-w.trips);v<3&&A[0]&&b[0]&&S(b[0],A[0],_(A[0])),o=15}const g=t.moored;if(g&&a<=0&&Math.hypot(t.x-g.berthX,t.z-g.berthZ)<1.4){const v=r.find(R=>R.state==="aboard"&&R.to===g),A=r.filter(R=>R.state==="waiting"&&R.from===g&&Math.hypot(f(g,R.place,s).x-R.x,s.z-R.z)<.7).sort((R,w)=>R.place-w.place)[0],b=gc.findIndex((R,w)=>!m().some(I=>I.seat===w));if(v){y(v,"leaving");const R=Jb[g.id];i.say(v.rider.name,R[v.trips%R.length]),v.trips+=1,i.carried(g,v.rider.name),i.step(),a=1.1}else A&&b>=0&&(A.seat=b,y(A,"boarding"),u("waiting",g).sort((R,w)=>R.place-w.place).forEach((R,w)=>{R.place=w}),i.say(A.rider.name,vv[c%vv.length].replace("{to}",A.to.title)),c+=1,i.step(),a=1.3)}for(const v of r){const A=v.figure.group;if(A.visible=v.state!=="away",v.state==="away")continue;v.clock+=h;let b=0,R=0,w=v.turn;const I=Math.hypot(t.x-v.x,t.z-v.z);if(v.state==="waiting"){f(v.from,v.place,s);const L=Math.hypot(s.x-v.x,s.z-v.z);R=L>.08?1:0;const k=Math.min(1,h*1.6/Math.max(L,.001));v.x+=(s.x-v.x)*k,v.z+=(s.z-v.z)*k,v.y=kn,w=L>.6?Math.atan2(s.x-v.x,s.z-v.z):Math.atan2(t.x-v.x,t.z-v.z);const W=Math.sin(x*.55+v.rider.coat)>.35?1:0;b=L>.6?0:l>0||I<45&&t.moored!==v.from?1:W}else if(v.state==="boarding"||v.state==="leaving"&&v.clock<1.2){const L=it(v.clock/1.2,0,1),k=v.state==="boarding"?rt(0,1,L):1-rt(0,1,L),W=v.state==="boarding"?v.from:v.to;f(W,0,s);const O=s.x,F=s.z;d(v.seat,s),v.x=yt(O,s.x,k),v.z=yt(F,s.z,k),v.y=yt(kn,s.y,k)+Math.sin(k*Math.PI)*.75,R=1,w=v.state==="boarding"?Math.atan2(s.x-O,s.z-F):Math.atan2(O-s.x,F-s.z),v.state==="boarding"&&L>=1&&y(v,"aboard")}else if(v.state==="aboard")d(v.seat,s),v.x=s.x,v.y=s.y,v.z=s.z,w=t.heading+(gc[v.seat].x>0?-1.1:1.1),b=l>1.4?.8:0,!v.spoke&&v.clock>6.5&&t.speed>2&&(v.spoke=!0,i.say(v.rider.name,v.rider.aboard[v.trips%v.rider.aboard.length]));else{const L=(v.clock-1.2)*1.9-(v.hung?.9:0);!v.hung&&L>fi*.42&&(v.wave=1,L>fi*.42+.9&&(v.hung=!0,i.hung(v.to)));const k=Math.min(v.hung?99:fi*.42,Math.max(0,L))+1.1,W=-.45;v.x=v.to.endX+v.to.outX*k-v.to.outZ*W,v.z=v.to.endZ+v.to.outZ*k+v.to.outX*W,v.y=kn,w=Math.atan2(v.to.outX,v.to.outZ),R=!v.hung&&L>fi*.42?0:1,b=R?0:1,k>fi+3&&(y(v,"away"),A.visible=!1)}v.wave+=(b-v.wave)*bt(7,h),v.turn+=Jr(v.turn,w)*bt(6,h),v.dry+=((v.state==="waiting"||v.state==="leaving"&&v.clock>1.2?rt(.15,.4,E):0)-v.dry)*bt(5,h),v.figure.shelter(v.dry),A.position.set(v.x,v.y,v.z),A.rotation.y=v.turn,v.figure.pose(x,v.wave,R,v.hung?0:yt(.12,1,M))}}}}const eR=[{angle:2.23,coat:5926482,hat:"straw"},{angle:1.01,coat:8014396,hat:"cap"},{angle:3.42,coat:4151930,hat:"straw"}],xv=88,sh=45;function tR(n,e){const t=new Rt(.5);t.add(new oi(1,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),7295544,{y:.5,sx:.95,sy:.8,sz:2.9}),t.add(new Vo(1,20),10122832,{y:.3,rx:-Math.PI/2,sx:.88,sy:2.7}),t.add(new Xo(1,.06,6,30),15260864,{y:.5,rx:Math.PI/2,sx:.95,sy:2.9}),t.box(1.6,.1,.4,8018492,{y:.52,z:-.7}).box(1.4,.1,.4,8018492,{y:.52,z:1.1}),t.post(.04,.05,2.6,5915184,{y:1.5,z:2.1,rx:.3},7),t.post(.42,.42,.34,12159573,{y:.5,z:.35},12);const i=t.geometry(),r=new Rt(.5).post(.035,.035,2.7,10517072,{rz:Math.PI/2,x:1.2},6).box(.6,.05,.22,10517072,{x:2.7}).geometry(),s=eR.map(a=>{const l=new un;l.rotation.order="YXZ";const c=new ct(i,e.wood);c.castShadow=!0,c.receiveShadow=!0;const f=Pm(e,{name:"Fisher",coat:a.coat,sash:15260864,hat:a.hat,aboard:[""]});f.group.position.set(0,.36,-.95);const d=e.paper.clone();d.color.set(16769200),d.emissive.set(16751164);const u=new ct(new oi(.27,14,10),d);u.position.set(0,2.6,2.6);const m=[1,-1].map(S=>{const _=new un;_.position.set(S*.85,.62,-.2);const p=new ct(r,e.wood);return p.rotation.y=S>0?0:Math.PI,_.add(p),l.add(_),{pivot:_,side:S}});l.add(c,f.group,u),n.add(l);const y={x:0,z:0,r:2.1};return Qu.push(y),{home:a.angle,group:l,fisher:f,paper:d,oars:m,post:y,angle:a.angle,radius:xv,turn:a.angle,wave:0,bob:0,rowed:0,moving:0}}),o=a=>{a.post.x=Math.cos(a.angle)*a.radius,a.post.z=Math.sin(a.angle)*a.radius};return{answer(a,l){const c=s.filter(f=>Math.hypot(f.post.x-a,f.post.z-l)<34).sort((f,d)=>Math.hypot(f.post.x-a,f.post.z-l)-Math.hypot(d.post.x-a,d.post.z-l))[0];return c?(c.wave=3,c.post):null},reset(){for(const a of s)a.angle=a.home,a.radius=xv,a.turn=a.home,a.wave=0,a.moving=0,o(a)},update(a,l,c,f,d){for(const u of s){const m=Math.cos(u.angle)*u.radius,y=Math.sin(u.angle)*u.radius,S=Math.hypot(d.x-m,d.z-y),_=c>.5?rt(6,13,S):0;u.moving+=(_-u.moving)*bt(1.6,a),u.radius>sh?u.radius=Math.max(sh,u.radius-1.7*u.moving*a):u.angle+=1.35/sh*u.moving*a,o(u);const h=Math.hypot(u.post.x-m,u.post.z-y)>5e-4?Math.atan2(u.post.x-m,u.post.z-y):u.turn;u.turn+=Jr(u.turn,h)*bt(1.2,a),u.wave=Math.max(0,u.wave-a);const{x,z:M}=u.post,T=Kt(x,M,l);u.group.position.set(x,T-.06,M),u.group.rotation.set(-(Kt(x,M+1.5,l)-T)*.5,u.turn,Math.sin(l*.9+u.home)*.04),u.rowed+=a*1.9*u.moving;for(const{pivot:E,side:g}of u.oars)E.rotation.set(0,g*Math.sin(u.rowed)*.45,g*(-.2+Math.cos(u.rowed)*.14));u.fisher.pose(l,u.wave>0?1:0,0,f),u.paper.emissiveIntensity=(.15+f*1.7)*(u.wave>0?1.7:1)}}}}function xc(n,e,t,i,r,s){const o=[],a=[],l=[],c=[],f=new be(5986890),d=new be(13217406),u=new be(7309893),m=new be(4153146),y=new be(8223348),S=new be;for(let p=0;p<=r;p+=1){const h=p/r,x=t+(i-t)*(h*h*.75+h*.25);for(let M=0;M<=s;M+=1){const T=M/s*Math.PI*2,E=n+Math.cos(T)*x,g=e+Math.sin(T)*x,v=Ct(E,g);o.push(E,v,g),a.push(E*.14,g*.14);const A=Math.hypot(Ct(E+1,g)-v,Ct(E,g+1)-v),b=po(E*.07,g*.07);S.copy(f).lerp(d,rt(-.4,.5,v)),S.lerp(u,rt(1.2,1.9,v+(b-.5)*.8)),S.lerp(m,rt(6,20,v+b*6)),S.lerp(y,rt(.55,1.05,A)),l.push(S.r,S.g,S.b)}}for(let p=0;p<r;p+=1)for(let h=0;h<s;h+=1){const x=p*(s+1)+h;c.push(x,x+1,x+s+1,x+1,x+s+2,x+s+1)}const _=new Et;return _.setAttribute("position",new Ve(o,3)),_.setAttribute("uv",new Ve(a,2)),_.setAttribute("color",new Ve(l,3)),_.setIndex(c),_.computeVertexNormals(),_}function Lm(n,e,t=2){const i=new wm(n,t),r=i.getAttribute("position"),s=new Float32Array(r.count*3);for(let o=0;o<r.count;o+=1){const a=r.getX(o),l=r.getY(o),c=r.getZ(o),f=.78+.5*po(a*1.9/n+e,l*1.9/n+c*1.3/n+e*3);r.setXYZ(o,a*f,l*f*.86,c*f);const d=.6+.4*rt(-.7,.8,l/n)+(f-1)*.5;s[o*3]=d,s[o*3+1]=d,s[o*3+2]=d}return i.setAttribute("color",new Qt(s,3)),i.computeVertexNormals(),i}function nR(){const n=new Rt(.5);return n.post(.1,.24,3.2,5915184,{y:1.6},6),[[1.7,2.1,.3,.1],[1.35,3.05,-.4,.3],[1.05,3.9,.25,-.3],[.65,4.6,0,0]].forEach(([t,i,r,s],o)=>{n.add(Lm(t,3+o*5,1),3760191,{x:r,y:i,z:s,sy:.5,ry:o})}),n.geometry()}function iR(){const n=new Rt(.5);n.post(.12,.2,1.4,6966324,{y:.7},6),n.add(Lm(1.45,8),5012020,{y:2.2});const e=Qi(5);for(let t=0;t<15;t+=1){const i=e()*Math.PI*2,r=e()*1.5-.6;n.ball(.16,16747036,{x:Math.cos(i)*Math.cos(r)*1.42,y:2.2+Math.sin(r)*1.2,z:Math.sin(i)*Math.cos(r)*1.42},6)}return n.geometry()}const _v=[15326404,14469544,13226696,14862e3,14210764],yv=[4872814,5920096,4150624,6966344];function Im(n,e,t,i,r,s,o,a){const l=Ct(e,t)-.15;for(const u of[n.wood,n.plaster,n.roof,n.stone,n.cloth,n.pane])u.at(e,l,t,i);const c=_v[Math.floor(a()*_v.length)],f=yv[Math.floor(a()*yv.length)],d=6045996;n.stone.box(r+.4,1.3,s+.4,10130570,{y:-.2});for(let u=0;u<o;u+=1){const m=r-u*.9,y=s-u*.9,S=.45+u*2.75;n.plaster.box(m,2.4,y,c,{y:S+1.2});for(const x of[-1,1])for(const M of[-1,1])n.wood.box(.2,2.4,.2,d,{x:x*m/2,y:S+1.2,z:M*y/2});n.wood.box(m+.16,.16,y+.16,d,{y:S+.08}).box(m+.16,.18,y+.16,d,{y:S+2.36});const _=Math.max(2,Math.round(m/1.7)),p=u===0?Math.floor(a()*_):-1;for(let x=0;x<_;x+=1){const M=((x+.5)/_-.5)*m*.94;x===p?(n.pane.box(1,1.8,.06,16777215,{x:M,y:S+.98,z:y/2+.03}),n.cloth.box(1.15,.62,.05,a()>.5?3100538:11025458,{x:M,y:S+1.72,z:y/2+.12})):n.pane.box(1,1.05,.06,16777215,{x:M,y:S+1.3,z:y/2+.03})}for(const x of[-1,1])n.pane.box(.06,.95,1,16777215,{x:x*(m/2+.03),y:S+1.35,z:0});const h=u===o-1;n.roof.add(ep(m+1.7,y+1.7,h?1.7:.55,h?m*.55:m*.9),f,{y:S+2.4}),h&&n.wood.box(m*.58,.2,.26,3747882,{y:S+4.12})}}const Di=(n,e,t)=>[n.shoreX+n.outX*t-n.outZ*e,n.shoreZ+n.outZ*t+n.outX*e],Eo=(n,e)=>Math.atan2(-n,-e),rR=(n,e,t)=>{const i=Math.hypot(n,e);let r=80;for(;r<170&&Ct(n/i*r,e/i*r)<t;)r+=.5;return[n/i*r,e/i*r]};function sR(n){const e=Qi(77);for(const t of cn){const i=Math.atan2(t.outX,t.outZ);n.wood.at(t.endX,0,t.endZ,i);for(let r=0;r<fi/.5+3;r+=1){const s=new be(10517072).multiplyScalar(.82+e()*.3);n.wood.box(2.5+(e()-.5)*.12,.12,.45,s,{y:kn-.06,z:.2+r*.5,ry:(e()-.5)*.02})}for(const r of[-1,1]){n.wood.box(.16,.2,fi+1.4,7229750,{x:r*1.05,y:kn-.22,z:fi/2+.6});for(let s=0;s<5;s+=1)n.wood.post(.13,.16,5,6244145,{x:r*1.2,y:kn-2.35,z:.3+s*3.4},8)}n.stone.at(t.shoreX,0,t.shoreZ,i).box(4.6,2,2.6,10262156,{y:.02,z:1.4}).box(3.4,.4,1.2,11051672,{y:1.05,z:2.9})}}function oR(n,e,t){for(let i=0;i<2;i+=1)for(let r=-4;r<=4;r+=1){const[s,o]=Di(Ot,r*10.5+(i?5:0),0),[a,l]=rR(s,o,1.4),c=Math.hypot(a,l),f=6.5+i*10+e()*1.5,d=a+a/c*f,u=l+l/c*f;i===0&&r===0||(Im(n,d,u,Eo(d,u)+(e()-.5)*.12,5.6+e()*2.4,4.6+e(),e()>.45?2:1,e),t(d,u,5.5))}for(const i of[-1,1])for(let r=0;r<2;r+=1){const[s,o]=Di(Ot,i*(5.2+r*4),4.6+r*.4),a=Ct(s,o),l=Eo(s,o);n.wood.at(s,a,o,l).box(2.6,.9,1,9070148,{y:.45});for(const c of[-1,1])for(const f of[-1,1])n.wood.box(.1,2.3,.1,6966322,{x:c*1.25,y:1.15,z:f*.7});n.cloth.at(s,a,o,l);for(let c=0;c<6;c+=1)n.cloth.box(.48,.05,1.9,c%2?15918800:i>0?12076090:3828346,{x:-1.2+c*.48,y:2.3,z:.1,rx:.22});for(let c=0;c<12;c+=1)n.cloth.ball(.13,c%3?r?14711338:11057226:13124922,{x:-1.05+c%6*.42,y:1,z:-.2+Math.floor(c/6)*.4},7);t(s,o,2.4)}}function aR(n,e,t){const[i,r]=Di(pn,9,7);Im(n,i,r,Eo(i,r),6.4,4.8,1,e),t(i,r,5.5);const[s,o]=Di(pn,-3.6,3.4);n.wood.at(s,Ct(s,o),o,.4);for(let a=0;a<4;a+=1)n.wood.box(1,.6,.8,12159573,{x:a%2*1.15,y:.3+Math.floor(a/2)*.62,z:Math.floor(a/2)*.1});t(s,o,2)}function lR(n,e){const[t,i]=Di(Vi,17,-16),r=Eo(t,i),s=12729642,o=2894378;n.wood.at(t,0,i,r);for(const d of[-1,1])n.wood.post(.34,.42,9.6,s,{x:d*2.7,y:1.6,rz:d*.035},12).post(.5,.56,1.4,o,{x:d*2.78,y:-.2},12),Qu.push({x:t+Math.cos(r)*d*2.75,z:i-Math.sin(r)*d*2.75,r:.6});n.wood.box(7.4,.42,.5,s,{y:4.7}).box(8.8,.5,.72,s,{y:6.25}).box(9.4,.26,.92,o,{y:6.62}).box(.5,1.2,.3,o,{y:5.45});for(let d=0;d<9;d+=1){const[u,m]=Di(Vi,0,5+d*1.1);n.stone.at(u,Math.max(Ct(u,m),1.3+d*.26),m,Eo(u,m)).box(3.6,.5,1.2,10722706)}const[a,l]=Di(Vi,0,18.5),c=Math.max(Ct(a,l),3.6),f=Eo(a,l);n.stone.at(a,c,l,f).box(9.4,2.4,8,9998986,{y:-.9}),n.wood.at(a,c,l,f);for(const d of[-1,-.33,.33,1])for(const u of[-1,1])n.wood.post(.18,.2,2.8,s,{x:d*3.3,y:1.7,z:u*2.6},10);n.plaster.at(a,c,l,f).box(5.4,2.6,4,15260870,{y:1.6}),n.pane.at(a,c,l,f);for(const d of[-1.5,0,1.5])n.pane.box(1.3,1.7,.08,16777215,{x:d,y:1.5,z:2.04});n.roof.at(a,c,l,f).add(ep(10,8.6,1.1,6),4020824,{y:3.05}).add(ep(6.4,4.4,2,4.4),4020824,{y:3.7}),e(a,l,7),e(a-Vi.outX*8,l-Vi.outZ*8,5);for(const d of[-1,1]){const[u,m]=Di(Vi,d*3,5.5),y=Ct(u,m);n.stone.at(u,y,m).post(.2,.34,1.2,10130828,{y:.6},8).box(.7,.5,.7,11183258,{y:1.45}).post(.05,.62,.4,9407106,{y:1.9},6),n.pane.at(u,y,m).box(.42,.34,.74,16777215,{y:1.45}).box(.74,.34,.42,16777215,{y:1.45})}}function cR(n,e){const t=mi.x+Pn.outX*2,i=mi.z+Pn.outZ*2,r=Ct(t,i),s=3817286,o=22;n.stone.at(t,r,i).post(2.6,3,1.6,9275519,{},o),n.plaster.at(t,r,i).post(1.9,2.25,4.4,15986402,{y:2.9},o).post(1.62,1.9,3.6,12667448,{y:6.9},o).post(1.36,1.62,3.6,15986402,{y:10.5},o),n.wood.at(t,r,i).post(2.1,1.7,.34,s,{y:12.4},o).post(1.35,1.35,.2,s,{y:15.35},o).post(.12,1.5,1.1,11025458,{y:15.95},o).ball(.2,s,{y:16.6},8);for(let l=0;l<12;l+=1){const c=l/12*Math.PI*2;n.wood.box(.06,.9,.06,s,{x:Math.cos(c)*1.98,y:13,z:Math.sin(c)*1.98}),l%2===0&&n.wood.box(.09,2.7,.09,s,{x:Math.cos(c)*1.2,y:14,z:Math.sin(c)*1.2})}n.wood.add(new Xo(1.98,.045,6,36),s,{y:13.45,rx:Math.PI/2});const a=Math.atan2(-Pn.outX,-Pn.outZ);return n.pane.at(t,r,i,a).box(.7,1,.1,16777215,{y:5.2,z:1.98}).box(.6,.9,.1,16777215,{y:9.6,z:1.62}),n.wood.at(t,r,i,a).box(1.2,2,.2,4863268,{y:1.8,z:2.32}),Im(n,mi.x+Pn.outZ*7,mi.z-Pn.outX*7,a-.4,4.4,3.6,1,e),new H(t,r+14.1,i)}function Mv(n,e,t,i,r){for(const s of[!0,!1]){const o=i.filter(u=>Math.hypot(u.x,u.z)<145===s);if(o.length===0)continue;const a=new gl(e,t,o.length),l=new nt,c=new _i,f=new Gn,d=new be;o.forEach((u,m)=>{f.set((r()-.5)*.14,r()*Math.PI*2,(r()-.5)*.14),l.compose(new H(u.x,Ct(u.x,u.z)-.15,u.z),c.setFromEuler(f),new H(u.s,u.s*(.9+r()*.25),u.s)),a.setMatrixAt(m,l);const y=.82+r()*.36;a.setColorAt(m,d.setRGB(y*(.95+r()*.2),y,y*.92))}),a.castShadow=s,a.receiveShadow=s,n.add(a)}}function uR(n,e,t){return[[Ot,-15,-8,4157304],[Ot,14,-7,11033148],[Ot,21,-9,14206874],[pn,13,-8,5929546],[pn,-14,-8,8014426]].map(([r,s,o,a])=>{const[l,c]=Di(r,s,o),f=new Rt(.5);f.add(new oi(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),a,{y:.55,sx:.85,sy:.8,sz:2.4}),f.add(new Vo(1,20),10122832,{y:.4,rx:-Math.PI/2,sx:.8,sy:2.3}),f.add(new Xo(1,.06,6,28),15260864,{y:.56,rx:Math.PI/2,sx:.85,sy:2.4}),f.box(1.4,.1,.4,8018492,{y:.6,z:-.6}).box(1.3,.1,.4,8018492,{y:.6,z:.8});const d=f.mesh(e.wood);return d.rotation.y=t()*Math.PI,n.add(d),Qu.push({x:l,z:c,r:1.6}),{mesh:d,x:l,z:c}})}function fR(n,e,t){const i=Qi(2024),r=[xc(0,0,84,420,46,220),xc(mi.x,mi.z,0,20,16,44),xc(Ir.x,Ir.z,0,12,12,32),...kb.map(v=>xc(v.x,v.z,0,v.r,14,36))];for(const v of r){const A=new ct(v,t.ground);A.receiveShadow=!0,e.add(A)}const s=cn.map(v=>[v.shoreX+v.outX*3,v.shoreZ+v.outZ*3,4]),o=(v,A,b)=>{s.push([v,A,b])},a=(v,A,b)=>s.every(([R,w,I])=>Math.hypot(v-R,A-w)>b+I),l={wood:new Rt(.5),plaster:new Rt(.4),roof:new Rt(.6),stone:new Rt(.35),cloth:new Rt(1),pane:new Rt(0)};sR(l),oR(l,i,o),aR(l,i,o),lR(l,o);const c=cR(l,i);l.wood.at(qi.x,0,qi.z,.3).box(6,.5,4.4,8018492,{y:.25});for(let v=0;v<8;v+=1)l.wood.post(.2,.2,1.2,3947072,{x:-2.2+v%4*1.45,y:1,z:v<4?-.8:.9},8);l.stone.at(0,0,0);const f=[[mi.x,mi.z,1,28],[Ir.x,Ir.z,1,14],[0,0,84,90]];for(const[v,A,b,R]of f)for(let w=0;w<R;w+=1){const I=i()*Math.PI*2,L=Math.cos(I),k=Math.sin(I),W=b>1;let O=b;for(;O<140&&Ct(v+L*O,A+k*O)>-.1!==W;)O+=.5;const F=v+L*O,B=A+k*O;O>=140||W&&Yy(F,B)>.4||!a(F,B,2)||l.stone.at(F,Ct(F,B),B,i()*6).add(Lm(.5+i()*1.3,w,1),9143933,{sy:.8})}e.add(l.wood.mesh(t.wood),l.plaster.mesh(t.plaster),l.roof.mesh(t.roof),l.stone.mesh(t.stone),l.cloth.mesh(t.cloth),l.pane.mesh(t.pane,!1));const d=[],u=[];for(let v=0;v<5;v+=1)for(let A=-5;A<=5;A+=1){const[b,R]=Di(pn,A*5.4+v%2*2.6,11+v*6);a(b,R,1.5)&&Ct(b,R)>1.3&&(d.push({x:b,z:R,s:.9+i()*.35}),o(b,R,2))}const m=(v,A,b)=>{const R=Ct(v,A);R<1.35||R>40||!a(v,A,1.2)||(u.push({x:v,z:A,s:b}),o(v,A,1))};for(let v=0;v<70;v+=1){const[A,b]=Di(Vi,(i()-.5)*66,6+i()*44);m(A,b,.9+i()*.8)}for(let v=0;v<9;v+=1)m(Ir.x+(i()-.5)*7,Ir.z+(i()-.5)*7,.8+i()*.7);const y=n.quality==="low"?320:640;for(let v=0;v<y;v+=1){const A=i()*Math.PI*2,b=112+Math.pow(i(),.8)*125;Zc(Math.cos(A)*b*.03,Math.sin(A)*b*.03)>.42&&m(Math.cos(A)*b,Math.sin(A)*b,1+i()*1.1)}Mv(e,nR(),t.leaf,u,i),Mv(e,iR(),t.leaf,d,i);const S=uR(e,t,i),_=new vs({color:16773324,map:t.paper.map,emissive:16768922,emissiveIntensity:0,roughness:.2}),p=new ct(new oi(.72,18,12),_);p.position.copy(c);const h=new Wo(.5,8,90,20,1,!0),x=h.getAttribute("position"),M=new Float32Array(x.count*3);for(let v=0;v<x.count;v+=1){const A=x.getY(v)>0?1:0;M[v*3]=A,M[v*3+1]=A*.86,M[v*3+2]=A*.6}h.setAttribute("color",new Qt(M,3)),h.translate(0,-45,0),h.rotateX(-Math.PI/2+.04);const T=new Us({vertexColors:!0,transparent:!0,opacity:0,blending:Zr,depthWrite:!1,side:mn,fog:!1}),E=new un;for(const v of[0,Math.PI]){const A=new ct(h,T);A.rotation.y=v,E.add(A)}return E.position.copy(c),e.add(p,E),{keeper:new H(Pn.shoreX+Pn.outX*1.6+Pn.outZ*1.7,1.02,Pn.shoreZ+Pn.outZ*1.6-Pn.outX*1.7),update(v,A,b,R){t.pane.emissiveIntensity=yt(.05,1.45,rt(0,.5,b)),_.emissiveIntensity=R*3.4,T.opacity=R*.11*it(b*1.4,0,1),E.visible=R>.01,E.rotation.y+=v*.32;for(const w of S)w.mesh.position.set(w.x,Kt(w.x,w.z,A)-.12,w.z),w.mesh.rotation.z=Math.sin(A*.9+w.x)*.05}}}const Sv=[16756832,16747082,16763e3,16739922,16754794];function hR(n,e,t){const i=Qi(9),r=[],s=new $u([[.13,-.42],[.27,-.34],[.38,-.16],[.41,0],[.38,.16],[.27,.34],[.13,.42]].map(([g,v])=>new Se(g,v)),18),o=new Fs(.74,.86,.74),a=new Rt(1),l=new Rt(.5),c=(g,v,A,b,R,w)=>{const I=g==="last"?16760944:Sv[Math.floor(i()*Sv.length)],L=e.paper.clone();L.color.setHex(I).lerp(new be(16777215),.35),L.emissive.setHex(I).lerp(new be(16742944),.35);const k=new ct(g==="float"?o:s,L);k.scale.setScalar(w),k.castShadow=!0,k.position.set(A,b,R),n.add(k),g!=="float"&&(a.at(A,b,R).post(.15*w,.15*w,.08*w,2759700,{y:.44*w}).post(.15*w,.15*w,.08*w,2759700,{y:-.44*w}),a.post(.012,.03*w,.3*w,11549228,{y:-.62*w},6)),r.push({l:{kind:g,jetty:v,x:A,y:b,z:R,lit:!1},mesh:k,look:L,glow:0,delay:0,phase:i()*9,dir:i()*6,sx:0,sz:0,tilt:0,touching:!1})};for(const g of cn){const v=Math.atan2(g.outX,g.outZ),A=kn+3.1;l.at(g.endX,0,g.endZ,v);const b=[.9,7.6,14.3];for(const w of b)l.post(.06,.09,4.4,6244145,{x:1.42,y:kn+1,z:w},8).box(.5,.06,.06,6244145,{x:1.22,y:A+.06,z:w});const R=w=>{const L=w<b[1]?(w-b[0])/(b[1]-b[0]):(w-b[1])/(b[2]-b[1]);return A-.75*4*L*(1-L)};for(let w=0;w<28;w+=1){const I=b[0]+w/28*(b[2]-b[0]),L=b[0]+(w+1)/28*(b[2]-b[0]),k=R(L)-R(I);l.box(.025,.025,Math.hypot(L-I,k)+.02,2760728,{x:1.05,y:(R(I)+R(L))/2,z:(I+L)/2,rx:-Math.atan2(k,L-I)})}for(const w of[2.6,5.2,9,11,13])c("string",g,g.endX+g.outX*w+g.outZ*1.05,R(w)-.52,g.endZ+g.outZ*w-g.outX*1.05,.86)}for(const g of Hb)c("float",null,g.x,.8,g.z,1);{const g=Ot,v=-1.42;l.at(g.endX,0,g.endZ,Math.atan2(g.outX,g.outZ)),l.post(.09,.13,6.4,4994340,{x:v,y:kn+1.9,z:.7},10).box(.12,.12,1.9,4994340,{x:v,y:kn+4.9,z:-.1}).box(.09,.09,1.1,4994340,{x:v,y:kn+4.5,z:.3,rx:-.8});const A=-.85;c("last",g,g.endX+g.outX*A+g.outZ*v,kn+3.85,g.endZ+g.outZ*A-g.outX*v,1.7)}n.add(l.mesh(e.wood),a.mesh(e.wood));const f=new Rt(.8).box(1.3,.14,1.3,9070148,{y:-.52}).box(.86,.07,.86,4994340,{y:-.42}).box(.86,.07,.86,4994340,{y:.44});for(const g of[-1,1])for(const v of[-1,1])f.box(.07,.9,.07,4994340,{x:g*.39,z:v*.39});const d=r.filter(g=>g.l.kind==="float"),u=new gl(f.geometry(),e.wood,d.length);u.castShadow=!0,u.frustumCulled=!1,n.add(u);const m=cn.map(g=>{const v=new Am(16752720,0,34,1.5);return v.position.set(g.endX+g.outX*6+g.outZ*.4,kn+2.7,g.endZ+g.outZ*6-g.outX*.4),n.add(v),{p:v,j:g}}),y=new be(16754768).multiplyScalar(2.4),S=new nt,_=new _i,p=new Gn,h=new H(1,1,1),x=new H,M={x:0,z:0},T=r[r.length-1],E=r.map(g=>g.l);return{all:E,last:T.l,total:r.length,get lit(){return r.reduce((g,v)=>g+(v.l.lit?1:0),0)},within(g,v,A){let b=null,R=A;for(const w of r){if(w.l.lit||w.l.kind!=="float")continue;const I=Math.hypot(w.l.x-g,w.l.z-v);I<R&&(R=I,b=w.l)}return b},darkNear(g,v){let A=null,b=1/0;for(const{l:R}of r){const w=Math.hypot(R.x-g,R.z-v);!R.lit&&R.kind!=="last"&&w<b&&(b=w,A=R)}return A},light(g,v){const A=r.find(R=>R.l===g);if(!A||g.lit||(g.lit=!0,!v))return;const b=it(Math.hypot(g.x-v.x,g.z-v.z)/34,.55,2);A.delay=b;for(let R=0;R<16;R+=1){const w=b+R*.012,I=.35*(R/16);t.add(v.x,v.y,v.z,(g.x-v.x)/b+(Math.random()-.5)*I*3,(g.y-v.y)/b+5*b+(Math.random()-.5)*I*3,(g.z-v.z)/b+(Math.random()-.5)*I*3,y,w,.5-R*.02,10,0)}},nextOn:g=>E.find(v=>v.kind==="string"&&v.jetty===g&&!v.lit)??null,setAll(g){for(const v of r)v.l.lit=g,v.glow=g?1:0,v.delay=0,v.sx=0,v.sz=0,v.tilt=0,v.touching=!1},update(g,v,A,b,R){r.forEach(w=>{w.delay>0?w.delay-=g:w.glow+=((w.l.lit?1:0)-w.glow)*bt(1.7,g);const I=1+Math.sin(v*5.1+w.phase*3)*.05+Math.sin(v*11.7+w.phase)*.03;w.look.emissiveIntensity=w.glow*I*(.95+A*(w.l.kind==="last"?1.5:1)),w.l.kind!=="float"&&(w.mesh.rotation.z=Math.sin(v*.9+w.phase)*.04)}),d.forEach((w,I)=>{const L=bt(.35,g);w.sx-=w.sx*L,w.sz-=w.sz*L;const k=w.l.x+Math.sin(v*.13+w.dir)*.9,W=w.l.z+Math.cos(v*.11+w.dir)*.9,O=b.clearOf(k+w.sx,W+w.sz,.85,M);O&&(w.sx+=M.x,w.sz+=M.z,w.touching||(w.tilt=it(.12+Math.abs(b.speed)*.05,0,.45),R(w.l))),w.touching=O,w.tilt*=Math.exp(-.8*g);const F=Math.sin(v*5.5)*w.tilt,B=k+w.sx,U=W+w.sz,z=Kt(B,U,v);w.l.y=z+.72,p.set((Kt(B,U+1,v)-z)*-.9+F,w.dir+Math.sin(v*.1+w.dir)*.5,(Kt(B+1,U,v)-z)*.9+F*.7),S.compose(x.set(B,w.l.y,U),_.setFromEuler(p),h),u.setMatrixAt(I,S),w.mesh.position.copy(x),w.mesh.quaternion.copy(_)}),u.instanceMatrix.needsUpdate=!0;for(const{p:w,j:I}of m){let L=0;for(const k of r)k.l.jetty===I&&(L+=k.glow*(k.l.kind==="last"?3:1));w.intensity=L*7*(.35+A*.65)}}}}const dR=16;function pR(){const n=new Map;let e=0;return{begin(t){e=0;for(const i of["off","steer","tie","bell","wish"])n.set(i,t<2?dR:0)},hint(t,i,r){e+=Math.abs(r.move.x)*t*(i.moored?0:1),i.fresh||n.set("off",0),e>1.2&&n.set("steer",0),i.landings>0&&n.set("tie",0),i.bells>0&&n.set("bell",0),i.floated>0&&n.set("wish",0);const s=(a,l,c)=>{const f=n.get(a)??0;return!l||f<=0?null:(n.set(a,f-t),c)},o=r.device==="touch";return s("off",i.fresh&&!i.busy&&i.clock>5.5,{text:o?"Drag up on the left side to cast off":"Hold forward to cast off",key:"move"})??s("tie",i.arriving&&i.speed>1,{text:"Let go and she ties up by herself",key:"none"})??s("steer",!i.moored&&i.speed>2,{text:o?"Drag left or right to steer":"Steer with left and right",key:"none"})??s("bell",!i.moored&&i.inEarshot,{text:"Ring the bell to say hello",key:"primary"})??s("wish",!i.moored&&!i.arriving&&i.wishes>0&&i.landings>0,{text:"Float a wish on the water",key:"secondary"})}}}function mR(n,e){const t=Qi(404),i=new Rt(1);i.ball(.16,16184558,{sz:2.4},10).ball(.11,16184558,{y:.05,z:.38},8).post(0,.04,.16,15245360,{y:.03,z:.55,rx:Math.PI/2},6).box(.18,.02,.24,14210768,{z:-.44});const r=new Rt(1);r.box(.62,.025,.26,15000800,{x:.38}).box(.5,.02,.17,9409948,{x:.9,z:-.05,ry:.22});const s=i.geometry(),o=r.geometry(),a=Array.from({length:7},(A,b)=>{const R=new un,w=[new un,new un];return R.add(new ct(s,e.cloth)),w.forEach((I,L)=>{I.add(new ct(o,e.cloth));const k=new un;k.rotation.y=L?Math.PI:0,k.add(I),R.add(k)}),n.add(R),{g:R,wings:w,r:24+t()*46,h:9+t()*13,speed:(.1+t()*.07)*(b%2?1:-1),phase:t()*7,cx:(t()-.5)*60,cz:(t()-.5)*60}});let l=0;const c=new xl(.88,1,56,2),f=c.getAttribute("position"),d=new Float32Array(f.count*4).fill(1);for(let A=0;A<f.count;A+=1)d[A*4+3]=Math.abs(Math.hypot(f.getX(A),f.getY(A))-.94)<.03?1:0;c.setAttribute("color",new Qt(d,4)),c.rotateX(-Math.PI/2);const u=Array.from({length:28},()=>{const A=new Us({color:16777215,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1}),b=new ct(c,A);return b.visible=!1,b.renderOrder=2,n.add(b),{mesh:b,look:A,age:9,size:1,bright:1}});let m=0,y=3;const S=46,_=e.paper.clone();_.color.set(16765088),_.emissive.set(16747056),_.emissiveIntensity=2;const p=new gl(new Wo(.42,.3,.95,12),_,S);p.frustumCulled=!1,p.visible=!1,n.add(p);const h=Array.from({length:S},(A,b)=>{const R=cn[b%4];return{x:R.endX+R.outX*4+(t()-.5)*34,z:R.endZ+R.outZ*4+(t()-.5)*34,wait:t()*5,rise:1.7+t()*1.5,sway:t()*6}});let x=-1;const M=new nt,T=new _i,E=new H,g=new H,v={ripple(A,b,R,w){const I=u[m];m=(m+1)%u.length,I.mesh.position.set(A,0,b),I.age=0,I.size=R,I.bright=w,I.mesh.visible=!0},startle(){l=1},release(){x<0&&(x=0)},reset(){x=-1,p.visible=!1,l=0},update(A,b,R){l=Math.max(0,l-A*.3);const w=rt(.25,.75,R);for(const I of a){if(I.g.visible=w<1,!I.g.visible)continue;I.phase+=A*I.speed*(1+l);const L=I.cx+Math.cos(I.phase)*I.r,k=I.cz+Math.sin(I.phase)*I.r;I.g.position.set(L+w*90,I.h+Math.sin(b*.4+I.phase*3)*1.6+l*3+w*26,k+w*70),I.g.rotation.set(0,Math.atan2(-Math.sin(I.phase)*Math.sign(I.speed),Math.cos(I.phase)*Math.sign(I.speed)),0),I.g.rotateZ(Math.sign(I.speed)*-.28);const W=it(Math.sin(b*.5+I.h)*2,0,1),O=Math.sin(b*9+I.h)*.5*Math.max(W,l)+.12;I.wings[0].rotation.z=O,I.wings[1].rotation.z=O}if(y-=A,y<=0){y=1.6+t()*3;const I=t()*Math.PI*2,L=12+t()*62;v.ripple(Math.cos(I)*L,Math.sin(I)*L,2.6,.35)}for(const I of u){if(!I.mesh.visible)continue;I.age+=A;const L=I.age/(1.2+I.size*.09);if(L>=1){I.mesh.visible=!1;continue}const k=I.size*(1-(1-L)**2)+.2;I.mesh.scale.set(k,1,k),I.mesh.position.y=Kt(I.mesh.position.x,I.mesh.position.z,b)+.16,I.look.opacity=(1-L)**1.5*I.bright*(1-R*.45)}x>=0&&(x+=A,p.visible=!0,h.forEach((I,L)=>{const k=Math.max(0,x-I.wait);g.set(I.x+Math.sin(k*.3+I.sway)*2+k*.35,k<=0?-20:2.4+k*I.rise,I.z-k*.5+Math.cos(k*.24+I.sway)*2),M.compose(g,T.identity(),E.setScalar(it(k*.8,.01,1.15))),p.setMatrixAt(L,M)}),p.instanceMatrix.needsUpdate=!0)}};return v}const gR=et.bumpmap_pars_fragment;et.bumpmap_pars_fragment=gR.replace("return normalize( abs( fDet ) * surf_norm - vGrad );","vec3 bent = abs( fDet ) * surf_norm - vGrad; float bentSize = dot( bent, bent ); return bentSize > 1e-24 && bentSize < 1e24 ? bent / sqrt( bentSize ) : surf_norm;");const xs=n=>n.getContext("2d");function mo(n,e){const t=new Gw(n);return t.wrapS=Rs,t.wrapT=Rs,e&&(t.colorSpace=ti),t.anisotropy=8,t}function ls(n,e,t){const i=n.canvas2d(e,e),r=n.canvas2d(e,e),s=xs(i),o=xs(r),a=s.createImageData(e,e),l=o.createImageData(e,e),c={shade:1,height:.5,warm:0};for(let f=0;f<e;f+=1)for(let d=0;d<e;d+=1){const u=f*e+d;c.shade=1,c.height=.5,c.warm=0,t(d/e,f/e,u,c),a.data[u*4]=it(c.shade+c.warm,0,1)*255,a.data[u*4+1]=it(c.shade,0,1)*255,a.data[u*4+2]=it(c.shade-c.warm,0,1)*255,a.data[u*4+3]=255;const m=it(c.height,0,1)*255;l.data[u*4]=m,l.data[u*4+1]=m,l.data[u*4+2]=m,l.data[u*4+3]=255}return s.putImageData(a,0,0),o.putImageData(l,0,0),{map:mo(i,!0),bump:mo(r,!1)}}function vR(n){const t=fa(256,3,48,3,11),i=fa(256,4,4,5,12),r=fa(256,32,32,3,13),s=Qi(14),o=Array.from({length:8},()=>.8+s()*.2),a=ls(n,256,(F,B,U,z)=>{const V=Math.floor(B*8),ie=B*8-V,K=Math.min(ie,1-ie)<.045,ee=Math.abs((F+V*.37)%1-.5)<.006;z.shade=o[V]*(.72+t[U]*.42)*(K||ee?.45:1),z.height=K||ee?0:.6+t[U]*.4,z.warm=.025}),l=ls(n,256,(F,B,U,z)=>{z.shade=.8+i[U]*.24+(r[U]-.5)*.12,z.height=i[U]*.5+r[U]*.5}),c=ls(n,256,(F,B,U,z)=>{const V=B*8,ie=V-Math.floor(V),K=Math.abs((F*8+Math.floor(V)%2*.5)%1-.5)*2,ee=Math.sqrt(Math.max(0,1-K*K));z.shade=.5+ee*.32+i[U]*.2-(ie>.88?.3:0),z.height=ee*.6+(1-ie)*.4}),f=ls(n,256,(F,B,U,z)=>{const V=Math.floor(B*5),ie=B*5-V,K=(F*4+V%2*.5)%1,fe=Math.min(ie,1-ie,Math.min(K,1-K)*1.2)<.05+r[U]*.04;z.shade=(.66+i[U]*.4+(r[U]-.5)*.24)*(fe?.55:1),z.height=fe?.1:.55+i[U]*.45}),d=ls(n,256,(F,B,U,z)=>{const V=it((r[U]-.3)*2.2,0,1);z.shade=.5+V*.5,z.height=V,z.warm=(i[U]-.5)*.12}),u=ls(n,256,(F,B,U,z)=>{const V=Math.sin(F*Math.PI*64)*Math.sin(B*Math.PI*64);z.shade=.88+V*.07+(i[U]-.5)*.14,z.height=.5+V*.4}),m=ls(n,256,(F,B,U,z)=>{z.shade=.62+i[U]*.3+(r[U]-.5)*.45,z.height=i[U]*.4+r[U]*.6,z.warm=(i[U]-.5)*.08}),y=(F,B,U,z=0)=>new vs({map:F.map,bumpMap:F.bump,bumpScale:U,roughness:B,metalness:z,vertexColors:!0}),S=n.canvas2d(64,64),_=xs(S);_.fillStyle="#ffd89a",_.fillRect(0,0,64,64);const p=_.createLinearGradient(0,0,0,64);p.addColorStop(0,"rgba(120, 60, 20, 0)"),p.addColorStop(1,"rgba(120, 60, 20, 0.5)"),_.fillStyle=p,_.fillRect(0,0,64,64),_.fillStyle="#1a0f08";for(let F=0;F<=3;F+=1)_.fillRect(F*20.6,0,3,64),_.fillRect(0,F*20.6,64,3);const h=mo(S,!0),x=n.canvas2d(128,128),M=xs(x),T=M.createLinearGradient(0,0,0,128);T.addColorStop(0,"#a89884"),T.addColorStop(.45,"#ffffff"),T.addColorStop(.62,"#ffffff"),T.addColorStop(1,"#b8a68e"),M.fillStyle=T,M.fillRect(0,0,128,128);for(let F=0;F<12;F+=1)M.fillStyle="rgba(90, 50, 24, 0.42)",M.fillRect(0,F*10.7+2,128,1.6);const E=mo(x,!0),g=n.canvas2d(64,64),v=xs(g),A=v.createRadialGradient(32,32,0,32,32,32);A.addColorStop(0,"rgba(255, 255, 255, 1)"),A.addColorStop(.25,"rgba(255, 255, 255, 0.65)"),A.addColorStop(1,"rgba(255, 255, 255, 0)"),v.fillStyle=A,v.fillRect(0,0,64,64);const b=n.canvas2d(256,256),R=xs(b),w=R.createImageData(256,256),I=fa(256,14,14,3,21);for(let F=0;F<256*256;F+=1){const B=Math.abs(F%256/256-.5)*2,U=it((I[F]-.42+B*.16)*4.5,0,1)*(1-B**6);w.data[F*4]=255,w.data[F*4+1]=255,w.data[F*4+2]=255,w.data[F*4+3]=U*255}R.putImageData(w,0,0);const L=fa(256,6,6,4,31),k=new Uint8Array(256*256*4);for(let F=0;F<256;F+=1)for(let B=0;B<256;B+=1){const U=F*256+B,z=L[F*256+(B+1)%256]-L[F*256+(B+256-1)%256],V=L[(F+1)%256*256+B]-L[(F+256-1)%256*256+B];k[U*4]=it(.5+z*6,0,1)*255,k[U*4+1]=it(.5+V*6,0,1)*255,k[U*4+2]=L[U]*255,k[U*4+3]=255}const W=new Yu(k,256,256);W.wrapS=Rs,W.wrapT=Rs,W.magFilter=vn,W.minFilter=dr,W.generateMipmaps=!0,W.anisotropy=8,W.needsUpdate=!0;const O=y(m,.96,.14);return{wood:y(a,.72,.022),plaster:y(l,.9,.02),roof:y(c,.55,.07),stone:y(f,.88,.05),leaf:y(d,.85,.09),cloth:y(u,.92,.005),ground:O,brass:new vs({color:14263361,map:l.map,bumpMap:l.bump,bumpScale:.004,metalness:.95,roughness:.26}),pane:new vs({color:9075302,map:h,bumpMap:h,bumpScale:.02,emissive:16753994,emissiveMap:h,emissiveIntensity:0,roughness:.4}),paper:new vs({map:E,bumpMap:E,bumpScale:.02,emissiveMap:E,emissiveIntensity:0,roughness:.8}),spot:mo(g,!0),foam:mo(b,!0),ripples:W}}const sr='ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',ha="#fff3dc",wv="rgba(20, 18, 30, 0.82)",cs="#ffb45c",Ev={move:{keyboard:"W",gamepad:"L"},primary:{keyboard:"F",gamepad:"RT"},secondary:{keyboard:"G",gamepad:"LT"},use:{keyboard:"E",gamepad:"X"},none:{keyboard:"",gamepad:""}},xR=(n,e)=>e==="keyboard"?Ev[n.key].keyboard:e==="gamepad"?Ev[n.key].gamepad:"",oh=(n,e)=>n.l<e.r&&e.l<n.r&&n.t<e.b&&e.t<n.b;function _R(n){const e=n.hud.canvas,t=xs(e),i=new H,r=new Map;let s=0,o={text:"",key:"none"},a=0;const l=(f,d)=>{t.beginPath(),t.roundRect(f.l,f.t,f.r-f.l,f.b-f.t,Math.min(14,(f.b-f.t)/2)),t.fillStyle=wv,t.fill(),d&&(t.strokeStyle=cs,t.lineWidth=1.5,t.stroke())},c=(f,d,u)=>{const m=d?12:13,y=d?18:21,S=u.filter(R=>R.met>=0).length,_=u.reduce((R,w)=>Math.max(R,w.met>=0?1-w.met/2.6:0),0),p=R=>R.met>=0||R.need===1?"":`${R.have}/${R.need}${R.unit}`,h=f.b-f.t>u.length*y+108,x=h?u:u.filter(R=>R.met<0||R.met<3).slice(0,1),M=`Aims ${S} of ${u.length}`;t.textAlign="left",t.font=`600 ${m}px ${sr}`;const T=t.measureText(M).width;t.font=`500 ${m}px ${sr}`;const E=Math.max(...u.map(R=>t.measureText(R.text).width)),g=Math.max(...u.map(R=>t.measureText(R.need===1?"":`${R.need}/${R.need}${R.unit}`).width)),v=h?E+g+56:T+(x[0]?t.measureText(x[0].text).width+g+66:24),A={l:f.l,t:f.t,r:Math.min(f.r,f.l+v),b:f.t+(h?y*(x.length+1)+12:y+10)};t.globalAlpha=a,l(A,_>0),t.fillStyle=ha,t.font=`600 ${m}px ${sr}`;const b=A.t+(h?6:5)+y/2+.5;return t.fillText(M,A.l+12,b),x.forEach((R,w)=>{const I=h?b+y*(w+1):b,L=h?A.l+12:A.l+24+T,k=R.met>=0?Math.max(0,1-R.met/2.6):0;k>0&&(t.fillStyle=`rgba(255, 180, 92, ${(k*.34).toFixed(3)})`,t.beginPath(),t.roundRect(L-6,I-y/2,A.r-L,y,6),t.fill()),t.lineWidth=1.5,t.beginPath(),t.arc(L+6,I-.5,5.2+k*1.6,0,Math.PI*2),R.met>=0?(t.fillStyle=cs,t.fill(),t.beginPath(),t.moveTo(L+3.4,I-.4),t.lineTo(L+5.4,I+1.7),t.lineTo(L+8.8,I-2.6),t.strokeStyle="#1c1420",t.stroke()):(t.strokeStyle="rgba(255, 243, 220, 0.7)",t.stroke(),R.have>0&&(t.beginPath(),t.arc(L+6,I-.5,5.2,-Math.PI/2,-Math.PI/2+R.have/R.need*Math.PI*2),t.strokeStyle=cs,t.lineWidth=2.4,t.stroke())),t.font=`500 ${m}px ${sr}`,t.fillStyle=R.met>=0?cs:ha,t.fillText(R.text,L+18,I,A.r-L-24),t.textAlign="right",t.fillText(p(R),A.r-11,I),t.textAlign="left"}),t.globalAlpha=1,A};return{clear(){t.clearRect(0,0,e.width,e.height),r.clear(),s=0,a=0},draw(f,d,u,m,y,S){const _=n.hud.layout(),p=_.shape!=="wide",h=p?10:18,x={l:_.free.left+h,t:_.free.top+h,r:_.free.right-h,b:_.free.bottom-h};if(t.clearRect(0,0,e.width,e.height),x.r-x.l<90||x.b-x.t<40)return;t.textBaseline="middle",t.textAlign="center";const M=p?14:15,T=[];if(a+=(1-a)*Math.min(1,f*4),T.push(c(x,p,y)),t.textAlign="center",m&&(o=m),s+=((m?1:0)-s)*Math.min(1,f*9),s>.03){const g=xR(o,S);t.font=`600 ${M}px ${sr}`;const v=g?30:0,A=Math.min(x.r-x.l,t.measureText(o.text).width+28+v),b=(x.l+x.r)/2,R={l:b-A/2,r:b+A/2,t:x.b-36,b:x.b};t.globalAlpha=s,l(R,!0),g&&(t.beginPath(),t.roundRect(R.l+8,R.t+7,g.length>1?26:22,22,6),t.fillStyle=cs,t.fill(),t.fillStyle="#1c1420",t.fillText(g,R.l+(g.length>1?21:19),R.t+18.5)),t.fillStyle=ha,t.fillText(o.text,R.l+v+(A-v)/2,R.t+18.5,A-v-16),m&&T.push(R)}const E=[...u].sort((g,v)=>Number(v.now)-Number(g.now)||d.position.distanceToSquared(i.set(g.x,g.y,g.z))-d.position.distanceToSquared(i.set(v.x,v.y,v.z)));for(const g of E){i.set(g.x,g.y,g.z).project(d);const v=i.z>1;let A=(i.x*.5+.5)*_.width,b=(.5-i.y*.5)*_.height;const R=!v&&A>x.l+20&&A<x.r-20&&b>x.t-40&&b<x.b;let w=g.now?1:.92;!R&&!g.now&&(w=0);const I=r.get(g.id)??0,L=I+(w-I)*Math.min(1,f*6);if(r.set(g.id,L),L<.04)continue;t.font=`600 ${M}px ${sr}`;const k=t.measureText(g.text).width;t.font=`500 ${M-2}px ${sr}`;const W=g.note?t.measureText(g.note).width:0,O=12,F=R?0:20,B=Math.max(k,W)+O*2+F,U=g.note?M*2+14:M+14;let z=0;R||(z=v?i.x>0?-1:1:A<_.width/2?-1:1,A=z<0?x.l+B/2:x.r-B/2,b=x.t+(x.b-x.t)*.42),A=Math.min(x.r-B/2,Math.max(x.l+B/2,A)),b=Math.min(x.b-U/2,Math.max(x.t+U/2,b));const V={l:A-B/2,r:A+B/2,t:b-U/2,b:b+U/2};let ie=0;for(;ie<5&&T.some(ee=>oh(ee,V));){const ee=T.find(pe=>oh(pe,V));if(!ee)break;const fe=ee.b+6-V.t;V.t+=fe,V.b+=fe,ie+=1}if(V.b>x.b||T.some(ee=>oh(ee,V))||B>x.r-x.l)continue;T.push(V),t.globalAlpha=L,l(V,g.now);const K=(V.l+V.r)/2-z*F/2;if(t.fillStyle=ha,t.font=`600 ${M}px ${sr}`,t.fillText(g.text,K,V.t+7+M/2+.5),g.note&&(t.fillStyle=g.now?cs:ha,t.font=`500 ${M-2}px ${sr}`,t.fillText(g.note,K,V.t+7+M*1.5+2.5)),z!==0){const ee=z<0?V.l+13:V.r-13,fe=(V.t+V.b)/2;t.beginPath(),t.moveTo(ee+z*5,fe),t.lineTo(ee-z*4,fe-7),t.lineTo(ee-z*4,fe+7),t.closePath(),t.fillStyle=cs,t.fill()}else t.beginPath(),t.moveTo(K-5,V.b-.5),t.lineTo(K+5,V.b-.5),t.lineTo(K,V.b+6),t.closePath(),t.fillStyle=wv,t.fill()}t.globalAlpha=1}}}const ah=16,ip=11,Jy=2.6,js=[{x:-34,z:20},{x:30,z:18},{x:14,z:-36}];function yR(n,e,t){const i=Qi(515),r=new Rt(1);r.ball(.2,14221300,{sx:.62,sy:.55,sz:1.9},10),r.add(new vl(.17,.34,4),9431258,{z:-.46,rx:Math.PI/2,sx:.35}),r.box(.03,.16,.22,9431258,{y:.12,z:-.04});const s=e.cloth.clone();s.emissive.set(4188368),s.roughness=.35;const o=js.length*ah,a=new gl(r.geometry(),s,o);a.frustumCulled=!1,n.add(a);const l=new Os(1,1);l.rotateX(-Math.PI/2);const c=js.map(()=>{const h=new Us({map:e.spot,color:3528900,transparent:!0,opacity:0,depthWrite:!1,blending:Zr}),x=new ct(l,h);return x.renderOrder=3,x.frustumCulled=!1,n.add(x),{pool:x,m:h}}),f=js.map(h=>({x:h.x,z:h.z,goalX:h.x,goalZ:h.z,trust:0,rest:0,stay:0,bright:0,leaping:0,fish:Array.from({length:ah},()=>({angle:i()*7,far:.9+i()*3.4,pace:(.35+i()*.4)*(i()>.25?1:-1),leap:-1,next:i()*6,x:h.x,z:h.z,turn:0}))}));let d=0;const u=new nt,m=new _i,y=new Gn(0,0,0,"YXZ"),S=new H,_=new H,p=(h,x,M)=>{const T=M.filter(v=>f.every(A=>A===h||Math.hypot(A.goalX-v.x,A.goalZ-v.z)>12)&&Math.hypot(h.x-v.x,h.z-v.z)>6&&Ct(v.x,v.z)<-1.6),E=T.length>0?T[i()<.65?T.length-1:Math.floor(i()*T.length)]:js[x],g=i()*Math.PI*2;h.goalX=E.x+Math.cos(g)*2.4,h.goalZ=E.z+Math.sin(g)*2.4,h.stay=26+i()*16};return{all:f,get about(){return d},near(h,x,M){if(d<.6)return null;let T=null,E=M;for(const g of f){const v=Math.hypot(g.x-h,g.z-x);g.rest<=0&&v<E&&(T=g,E=v)}return T},startle(h,x){if(d>.3)for(const M of f)Math.hypot(M.x-h,M.z-x)<46&&(M.bright=1)},reset(){f.forEach((h,x)=>{h.x=js[x].x,h.z=js[x].z,h.goalX=h.x,h.goalZ=h.z,h.trust=0,h.rest=0,h.stay=2+x*3,h.bright=0,h.leaping=0})},update(h,x,M,T,E,g){d=rt(.45,.54,M),a.visible=d>.01;for(const{pool:A}of c)A.visible=a.visible;if(!a.visible)return;const v=g&&!T.moored&&Math.abs(T.speed)<Jy;f.forEach((A,b)=>{const R=Math.hypot(T.x-A.x,T.z-A.z);A.rest=Math.max(0,A.rest-h),A.leaping=Math.max(0,A.leaping-h),A.bright=Math.max(0,A.bright-h*.6);const w=v&&A.rest<=0&&R<ip&&d>.6;A.trust=it(A.trust+(w?h/4.2:-h/9),0,1),A.trust>=1&&(A.trust=0,A.rest=24,A.stay=7,A.leaping=5,A.bright=1,t.danced(A)),A.stay-=h,A.stay<=0&&A.trust<.05&&p(A,b,E);const I=w?T.x:A.goalX,L=w?T.z:A.goalZ,k=Math.hypot(I-A.x,L-A.z),W=Math.min(k,(w?1.6:4.2)*h*rt(0,5,k));k>.01&&(A.x+=(I-A.x)/k*W,A.z+=(L-A.z)/k*W);const O=1+A.trust*.75;A.fish.forEach((U,z)=>{U.angle+=U.pace*h*(1+A.trust*1.6+A.bright);const V=R<9?Math.max(U.far*O,2.9+z%4*.55):U.far,ie=A.x+Math.cos(U.angle)*V,K=A.z+Math.sin(U.angle)*V*.85,ee=U.x+(ie-U.x)*bt(2.2,h),fe=U.z+(K-U.z)*bt(2.2,h);Math.hypot(ee-U.x,fe-U.z)>4e-4&&(U.turn+=Jr(U.turn,Math.atan2(ee-U.x,fe-U.z))*bt(5,h)),U.x=ee,U.z=fe,U.next-=h*(A.leaping>0?9:1),U.next<=0&&U.leap<0&&(U.next=5+i()*9,(A.leaping>0||i()<.35)&&(U.leap=0));let pe=Kt(U.x,U.z,x)+.03,he=0;U.leap>=0&&(U.leap+=h/.85,U.leap>=1?(U.leap=-1,t.splash(U.x,U.z)):(pe+=Math.sin(U.leap*Math.PI)*(A.leaping>0?1.75:.8),he=-Math.cos(U.leap*Math.PI)*.95,U.x+=Math.sin(U.turn)*2.2*h,U.z+=Math.cos(U.turn)*2.2*h)),y.set(he,U.turn+Math.sin(x*9+z*2)*.22,0),u.compose(S.set(U.x,pe,U.z),m.setFromEuler(y),_.setScalar(d*(.85+z%3*.16))),a.setMatrixAt(b*ah+z,u)});const{pool:F,m:B}=c[b];F.position.set(A.x,.29,A.z),F.scale.setScalar(11+A.trust*7+A.bright*5),B.opacity=d*(.13+A.trust*.17+A.bright*.13+Math.sin(x*1.3+b)*.03)}),s.emissiveIntensity=.95+.25*Math.sin(x*1.7)+Math.max(...f.map(A=>A.trust+A.bright))*.6,a.instanceMatrix.needsUpdate=!0}}}const _c=[{at:0,zenith:5214148,horizon:14863782,glow:16767120,fog:13024164,water:2057328,light:16769200,power:3.3,ambient:.95},{at:.22,zenith:4880564,horizon:15905396,glow:16756818,fog:13606780,water:2054246,light:16761466,power:3.1,ambient:.85},{at:.4,zenith:3951244,horizon:16747096,glow:16738868,fog:12876912,water:2375516,light:16748370,power:1.9,ambient:.7},{at:.52,zenith:2304610,horizon:12083324,glow:14703184,fog:6572142,water:1584204,light:13138566,power:.3,ambient:.62},{at:.66,zenith:1054782,horizon:3949688,glow:6963312,fog:2633816,water:924728,light:10466559,power:.85,ambient:.62},{at:1,zenith:659504,horizon:2305114,glow:2763864,fog:1712712,water:661038,light:11058431,power:1.15,ambient:.62}],MR=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,SR=`
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uGlow; uniform vec3 uFog; uniform vec3 uSun; uniform vec3 uMoon;
uniform float uNight; uniform float uTime; uniform float uDisc; uniform float uRain; uniform float uBow;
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
  float cloud = smoothstep(0.5 - uRain * 0.3, 0.8 - uRain * 0.28, n) * smoothstep(0.015, 0.16, up) * (1.0 - smoothstep(0.55, 0.95, up));
  vec3 lit = mix(uHorizon * 1.05 + uGlow * pow(toSun, 3.0) * 0.5, uZenith * 1.7 + 0.01, uNight);
  sky = mix(sky, lit, cloud * mix(0.62, 0.3, uNight));
  sky = mix(sky, vec3(dot(sky, vec3(0.3, 0.5, 0.2))) * vec3(0.8, 0.86, 0.95), uRain * 0.42);
  // The rainbow after the shower, where a rainbow stands: 42 degrees about the point opposite the sun.
  if (uBow > 0.01 && d.y > 0.0) {
    float t = (degrees(acos(clamp(-dot(d, uSun), -1.0, 1.0))) - 39.6) / 3.6;
    float band = smoothstep(0.0, 0.16, t) * (1.0 - smoothstep(0.84, 1.0, t));
    vec3 hues = vec3(smoothstep(0.42, 0.78, t) + 0.3 * (1.0 - smoothstep(0.0, 0.3, t)), smoothstep(0.16, 0.46, t) * (1.0 - smoothstep(0.66, 0.94, t)), 1.0 - smoothstep(0.24, 0.58, t));
    sky += hues * band * uBow * 0.3 * smoothstep(0.0, 0.05, d.y) + vec3(0.05) * uBow * (1.0 - smoothstep(-6.0, 0.4, t));
  }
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
}`;function wR(n,e){const t={uZenith:{value:new be},uHorizon:{value:new be},uGlow:{value:new be},uFog:{value:new be},uSun:{value:new H(0,1,0)},uMoon:{value:new H(.62,.5,.35).normalize()},uNight:{value:0},uTime:{value:0},uDisc:{value:1},uRain:{value:0},uBow:{value:0}},i=new xn({uniforms:t,vertexShader:MR,fragmentShader:SR,side:Hn,depthWrite:!1,fog:!1}),r=new ct(new oi(900,48,24),i);r.renderOrder=-10,r.frustumCulled=!1,e.add(r);const s=new Jd(16777215,3);s.castShadow=!0;const o=n.quality==="high"?2048:1024;s.shadow.mapSize.set(o,o);const a=46;s.shadow.camera.left=-a,s.shadow.camera.right=a,s.shadow.camera.top=a,s.shadow.camera.bottom=-a,s.shadow.camera.near=10,s.shadow.camera.far=260,s.shadow.bias=-6e-4,s.shadow.normalBias=.06,e.add(s,s.target);const l=new Ny(16777215,3820090,.6);e.add(l);const c=new gm(16777215,.0036);e.fog=c;const f=new vm;f.add(new ct(new oi(20,24,12),i));const d=new ul(n.renderer);let u=null,m=-1;const y=new be,S=new be,_=(M,T,E,g)=>M.copy(y.setHex(T)).lerp(S.setHex(E),g),p=new H,h=new be;let x=0;return{sun:s,fog:c,waterColour:h,lightDirection:p,horizon:t.uHorizon.value,zenith:t.uZenith.value,get night(){return x},update(M,T,E,g,v,A){t.uRain.value=v,t.uBow.value=A;let b=0;for(;b<_c.length-2&&_c[b+1].at<T;)b+=1;const R=_c[b],w=_c[b+1],I=it((T-R.at)/(w.at-R.at),0,1);_(t.uZenith.value,R.zenith,w.zenith,I),_(t.uHorizon.value,R.horizon,w.horizon,I),_(t.uGlow.value,R.glow,w.glow,I),_(t.uFog.value,R.fog,w.fog,I),_(h,R.water,w.water,I),c.color.copy(t.uFog.value),x=rt(.48,.7,T),t.uNight.value=x,t.uTime.value+=M;const L=yt(.42,-.12,rt(-.35,.62,T)),k=yt(-.62,-.16,T);t.uSun.value.set(Math.sin(k)*Math.cos(L),Math.sin(L),-Math.cos(k)*Math.cos(L)),t.uDisc.value=1-rt(.5,.56,T);const W=T>.55;p.copy(W?t.uMoon.value:t.uSun.value),W||(p.y=Math.max(p.y,.07)),p.normalize(),_(s.color,R.light,w.light,I);const O=W?rt(.55,.66,T):1-rt(.46,.55,T);if(s.intensity=yt(R.power,w.power,I)*O*(1-v*.5),s.target.position.copy(E),s.position.copy(E).addScaledVector(p,130),l.color.copy(t.uZenith.value).lerp(t.uHorizon.value,.45),l.groundColor.copy(h).multiplyScalar(.6),l.intensity=yt(R.ambient,w.ambient,I)*1.25,r.position.copy(g),m<0||Math.abs(T-m)>.02){m=T;const F=d.fromScene(f,.03,.1,100,{size:64});e.environment=F.texture,e.environmentIntensity=.52,u==null||u.dispose(),u=F}}}}const Cr=n=>146.83*Math.pow(2,n/12),yc=[0,2,5,7,9,12,14,17,19,21,24],lh=[[-12,-5,2,5],[-15,-3,2,9],[-7,0,5,9],[-5,2,7,14]];function ER(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9,i.connect(t);const s=e.createBuffer(2,Math.floor(e.sampleRate*3.2),e.sampleRate);for(let z=0;z<2;z+=1){const V=s.getChannelData(z);for(let ie=0;ie<V.length;ie+=1)V[ie]=(Math.random()*2-1)*Math.pow(1-ie/V.length,2.8)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.34,o.connect(a).connect(t);const l=e.createBuffer(1,e.sampleRate*3,e.sampleRate),c=l.getChannelData(0);for(let z=0;z<c.length;z+=1)c[z]=Math.random()*2-1;const f=z=>{const V=e.createBufferSource();return V.buffer=l,V.loop=z,V.start(e.currentTime,Math.random()*2),V},d=(z,V,ie)=>{const K=e.createBiquadFilter();K.type=z,K.frequency.value=V,K.Q.value=ie;const ee=e.createGain();return ee.gain.value=0,f(!0).connect(K).connect(ee).connect(i),{gain:ee,filter:K}},u=d("lowpass",460,.4),m=d("bandpass",900,.9),y=d("bandpass",1500,.4),S=d("bandpass",330,.6),_=d("highpass",2600,.3),p=d("bandpass",1250,.7),h=e.createOscillator();h.type="triangle",h.frequency.value=44;const x=e.createGain();x.gain.value=0;const M=e.createGain();M.gain.value=.5;const T=e.createOscillator();T.type="sine",T.frequency.value=4;const E=e.createGain();E.gain.value=.5,T.connect(E).connect(M.gain),h.connect(M).connect(x).connect(i),h.start(),T.start();const g=e.createGain();g.gain.value=0;const v=e.createBiquadFilter();v.type="lowpass",v.frequency.value=700,v.connect(g),g.connect(i),g.connect(o);const A=lh[0].map(z=>[-4,4].map(V=>{const ie=e.createOscillator();ie.type="triangle",ie.frequency.value=Cr(z),ie.detune.value=V;const K=e.createGain();return K.gain.value=.12,ie.connect(K).connect(v),ie.start(),ie})),b=(z,V,ie,K,ee="sine",fe=.6,pe=.004)=>{const he=e.createOscillator();he.type=ee,he.frequency.value=z;const Ce=e.createGain();Ce.gain.setValueAtTime(1e-4,V),Ce.gain.exponentialRampToValueAtTime(ie,V+pe),Ce.gain.exponentialRampToValueAtTime(1e-4,V+K);const Ye=e.createGain();Ye.gain.value=fe,he.connect(Ce),Ce.connect(i),Ce.connect(Ye).connect(o),he.start(V),he.stop(V+K+.05)},R=(z,V,ie,K,ee,fe="bandpass",pe=.5,he=.01)=>{const Ce=e.createBiquadFilter();Ce.type=fe,Ce.frequency.setValueAtTime(z,ie),Ce.frequency.exponentialRampToValueAtTime(V,ie+ee);const Ye=e.createGain();Ye.gain.setValueAtTime(1e-4,ie),Ye.gain.exponentialRampToValueAtTime(K,ie+he),Ye.gain.exponentialRampToValueAtTime(1e-4,ie+ee);const Ie=f(!1);Ie.connect(Ce).connect(Ye),Ye.connect(i);const ze=e.createGain();ze.gain.value=pe,Ye.connect(ze).connect(o),Ie.stop(ie+ee+.05)},w=(z,V,ie)=>{const K=Cr(z);b(K,V,ie,1.9,"triangle",.9),b(K*2.004,V,ie*.35,.9,"sine",.7),b(K*3.01,V,ie*.12,.35,"sine",.4)};let I=0,L=0,k=0,W=1.5,O=5,F=4,B=1;const U=(z,V,ie=.4)=>{z.setTargetAtTime(V,e.currentTime,ie)};return{update(z,V){I+=z;const ie=e.currentTime,K=.5+.5*Math.sin(I*.75)*Math.sin(I*.31+1);if(U(u.gain.gain,.09+K*.04),U(m.gain.gain,.008+K*.02),U(m.filter.frequency,700+K*600),U(y.gain.gain,Math.min(1,V.speed/10)*.055),U(S.gain.gain,.035+.02*Math.sin(I*.17)),U(_.gain.gain,V.rain*.026,.8),U(p.gain.gain,V.rain*(.03+K*.02),.8),U(x.gain,.05+Math.min(1,V.speed/9)*.13,.3),U(h.frequency,42+V.speed*1.5,.3),U(T.frequency,3.2+V.speed*.55,.3),U(g.gain,V.quiet?.06:.17,1.5),U(v.frequency,950-V.night*380,1),k-=z,k<=0&&(k=9.5,L=(L+1)%lh.length,A.forEach((ee,fe)=>{for(const pe of ee)U(pe.frequency,Cr(lh[L][fe]),.9)})),W-=z,W<=0){O=Math.min(yc.length-1,Math.max(1,O+Math.floor(Math.random()*5)-2));const ee=V.quiet?.03:.075;w(yc[O],ie+.02,ee),Math.random()<.28&&w(yc[Math.max(0,O-2)],ie+.22,ee*.7),W=(Math.random()<.22?2.6:Math.random()<.5?.62:1.24)*(1+V.night*.35)}if(F-=z,F<=0&&(F=7+Math.random()*11,V.night<.4))for(let ee=0;ee<2+Math.floor(Math.random()*2);ee+=1){const fe=ie+ee*.34,pe=e.createOscillator();pe.type="sawtooth",pe.frequency.setValueAtTime(1050+Math.random()*120,fe),pe.frequency.exponentialRampToValueAtTime(720,fe+.26);const he=e.createBiquadFilter();he.type="bandpass",he.frequency.value=1500,he.Q.value=2.5;const Ce=e.createGain();Ce.gain.setValueAtTime(1e-4,fe),Ce.gain.exponentialRampToValueAtTime(.013,fe+.05),Ce.gain.exponentialRampToValueAtTime(1e-4,fe+.28),pe.connect(he).connect(Ce).connect(o),pe.start(fe),pe.stop(fe+.3)}if(B-=z,B<=0&&(B=.9+Math.random()*1.3,V.night>.45&&!V.quiet))for(let ee=0;ee<3;ee+=1)b(4150+Math.random()*90,ie+ee*.065,.005*V.night,.05,"sine",.5,.012)},bell(){const z=e.currentTime,V=[[1,.2,4.2],[2.02,.13,3],[2.74,.09,2.3],[4.1,.05,1.5],[5.43,.035,.9],[.5,.06,4.6]];for(const[ie,K,ee]of V)b(587*ie,z,K,ee,"sine",.8,.003);R(5200,2600,z,.05,.05)},horn(){const z=e.currentTime+.9;for(const[V,ie]of[[98,.17],[147,.1],[196.6,.05]])b(V,z,ie,3.1,"triangle",1,.45)},light(z){const V=e.currentTime;R(500,2400,V,.05,.5,"bandpass",.6,.12);const ie=yc[4+z%6];b(Cr(ie+12),V+.5,.085,2.1,"sine",1),b(Cr(ie+19),V+.6,.045,1.8,"sine",1)},step(){const z=e.currentTime;for(let V=0;V<3;V+=1)R(260,120,z+V*.24,.2,.09,"lowpass",.25),b(118-V*7,z+V*.24,.08,.11,"sine",.2)},arrive(){const z=e.currentTime;R(300,90,z,.32,.3,"lowpass",.4),w(5,z+.12,.09),w(12,z+.3,.08)},castOff(){const z=e.currentTime;R(900,300,z,.07,.4),w(7,z,.055)},carried(){const z=e.currentTime;[0,5,9,14].forEach((V,ie)=>w(V+5,z+ie*.11,.075))},wish(){const z=e.currentTime;R(3400,1800,z,.03,.09,"bandpass",.3),R(700,260,z+.3,.08,.22,"lowpass",.5),w(12,z+.34,.075),w(19,z+.54,.06)},dance(){const z=e.currentTime;[12,14,17,19,21,24].forEach((V,ie)=>b(Cr(V+12),z+ie*.13,.05,1.3,"sine",1));for(let V=0;V<6;V+=1)R(1400,420,z+.3+V*.32+Math.random()*.15,.03,.12,"bandpass",.6)},splash(){R(1500,500,e.currentTime,.018,.12,"bandpass",.6)},bump(z){const V=e.currentTime,ie=Math.min(.3,.07+z*.04);R(240,80,V,ie,.2,"lowpass",.4),b(92,V,ie*.6,.16,"sine",.3)},flare(){const z=e.currentTime;R(420,1500,z,.05,.45,"bandpass",.6,.1),w(9,z+.05,.05)},ting(){const z=e.currentTime+.55;for(const[V,ie,K]of[[1244,.07,1.9],[2520,.03,1.1],[3410,.015,.7]])b(V,z,ie,K,"sine",.9,.003)},aim(){const z=e.currentTime+.15;[5,9,12,17].forEach((V,ie)=>b(Cr(V+12),z+ie*.1,.06,1.8,"triangle",1))},rise(){R(700,2300,e.currentTime,.022,1.5,"bandpass",.9,.5)},burst(z){const V=e.currentTime+.22;R(420,48,V,.5*z,1.1,"lowpass",.9,.006),b(58,V,.26*z,.6,"sine",.8);for(let ie=0;ie<9;ie+=1)R(3200,1900,V+.35+Math.random()*1.1,.02*z,.045,"bandpass",.8)},finish(){const z=e.currentTime;[0,5,9,12,17,21,24].forEach((V,ie)=>w(V,z+ie*.24,.1));for(const V of[-12,0,5,9])b(Cr(V),z+.2,.07,6,"triangle",1,1.2)}}}const TR=`
attribute vec3 tint; attribute float size;
uniform float uScale;
varying vec3 vTint;
void main() {
  vTint = tint;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(size * uScale * projectionMatrix[1][1] / -mv.z, 1.0, 64.0);
}`,AR=`
uniform sampler2D uSpot;
varying vec3 vTint;
void main() {
  gl_FragColor = vec4(vTint * texture2D(uSpot, gl_PointCoord).a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function bR(n,e,t){const i=new Float32Array(t*3),r=new Float32Array(t*3),s=new Float32Array(t),o=new Float32Array(t*3),a=new Float32Array(t*3),l=new Float32Array(t),c=new Float32Array(t).fill(1),f=new Float32Array(t),d=new Float32Array(t),u=new Et;u.setAttribute("position",new Qt(i,3)),u.setAttribute("tint",new Qt(r,3)),u.setAttribute("size",new Qt(s,1));const m={uSpot:{value:e},uScale:{value:400}},y=new xn({uniforms:m,vertexShader:TR,fragmentShader:AR,transparent:!0,depthWrite:!1,blending:Zr}),S=new my(u,y);S.frustumCulled=!1,S.renderOrder=5,n.add(S);let _=0;return{add(p,h,x,M,T,E,g,v,A,b,R){const w=_;_=(_+1)%t,i[w*3]=p,i[w*3+1]=h,i[w*3+2]=x,o[w*3]=M,o[w*3+1]=T,o[w*3+2]=E,a[w*3]=g.r,a[w*3+1]=g.g,a[w*3+2]=g.b,l[w]=v,c[w]=v,s[w]=A,f[w]=b,d[w]=R},update(p,h){m.uScale.value=h*.5;for(let x=0;x<t;x+=1){if(l[x]<=0){s[x]!==0&&(s[x]=0,r[x*3]=0,r[x*3+1]=0,r[x*3+2]=0,i[x*3+1]=-50);continue}l[x]-=p;const M=Math.max(0,l[x]/c[x]),T=Math.exp(-d[x]*p);o[x*3]*=T,o[x*3+1]=o[x*3+1]*T-f[x]*p,o[x*3+2]*=T,i[x*3]+=o[x*3]*p,i[x*3+1]+=o[x*3+1]*p,i[x*3+2]+=o[x*3+2]*p;const E=M>.75?1:(M/.75)**1.6*(M<.35?.65+Math.random()*.7:1);r[x*3]=a[x*3]*E,r[x*3+1]=a[x*3+1]*E,r[x*3+2]=a[x*3+2]*E}u.getAttribute("position").needsUpdate=!0,u.getAttribute("tint").needsUpdate=!0,u.getAttribute("size").needsUpdate=!0},clear(){l.fill(0)}}}const Mc=[16758858,16738906,9425151,12032767,10158e3,16769184,16751304];function RR(n,e,t,i){let r=[],s=0,o=0;const a=new Am(16777215,0,420,1.1);a.position.set(qi.x,50,qi.z),e.add(a);const l=new be,c=new be,f=n.quality==="low"?80:n.quality==="medium"?150:220,d=u=>{l.setHex(Mc[Math.floor(Math.random()*Mc.length)]).multiplyScalar(4.2),c.setHex(Mc[Math.floor(Math.random()*Mc.length)]).multiplyScalar(4.2);const m=u.kind===1,y=u.kind===2;m&&l.setHex(16761962).multiplyScalar(3.4);const S=m?19:y?28:25+Math.random()*9,_=y?(Math.random()<.5?-1:1)*(.6+Math.random()*.7):0,p=Math.cos(_),h=Math.sin(_);for(let x=0;x<f;x+=1){const M=Math.random()*Math.PI*2,T=y?(Math.random()-.5)*.12:Math.random()*2-1,E=Math.sqrt(1-T*T),g=S*(m?.5+Math.random()*.5:x%3===0?.55:.94+Math.random()*.1),v=Math.sin(M)*E;t.add(u.x,u.y,u.z,Math.cos(M)*E*g,(T*p-v*h)*g+1.5,(T*h+v*p)*g,x%3===0?c:l,m?3+Math.random()*1.6:1.7+Math.random()*.9,m?.8:1,m?3.6:3.2,m?.75:1)}a.color.copy(l),a.position.set(u.x,u.y,u.z),o=1,i("burst",m?.7:1)};return{clear(){r=[],s=.5,o=0,a.intensity=0},update(u,m){if(m>0&&(s-=u,s<=0)){const y=m>.85?3:Math.random()<m*.5?2:1;for(let S=0;S<y;S+=1){const _=27+Math.random()*7;r.push({x:qi.x+(Math.random()-.5)*3,y:1.5,z:qi.z,vx:(Math.random()-.5)*13,vy:_,vz:(Math.random()-.35)*7,fuse:1.75+Math.random()*.35,kind:Math.floor(Math.random()*4)})}i("rise",1),s=2.1-m*1.2+Math.random()*.8}l.setHex(16763024).multiplyScalar(1.3);for(const y of r)y.fuse-=u,y.vy-=8*u,y.x+=y.vx*u,y.y+=y.vy*u,y.z+=y.vz*u,t.add(y.x,y.y,y.z,(Math.random()-.5)*.8,-2,(Math.random()-.5)*.8,l,.8,.6,2,1),y.fuse<=0&&d(y);r=r.filter(y=>y.fuse>0),o*=Math.exp(-2.4*u),a.intensity=o*(n.reducedMotion?60:420)}}}function CR(n,e){const i=new Float32Array(270),r=new Et,s=new Float32Array(90*3);for(let l=0;l<90;l+=1){const c=l%2?Vi:pn,f=(Math.random()-.5)*44,d=2+Math.random()*15,u=c.shoreX+c.outX*d-c.outZ*f,m=c.shoreZ+c.outZ*d+c.outX*f;i[l*3]=u,i[l*3+1]=Math.max(.3,Ct(u,m))+.6+Math.random()*1.8,i[l*3+2]=m}r.setAttribute("position",new Qt(s,3));const o=new py({map:e,color:14221178,size:.34,transparent:!0,opacity:0,depthWrite:!1,blending:Zr}),a=new my(r,o);return a.frustumCulled=!1,n.add(a),(l,c)=>{if(a.visible=c>.3,o.opacity=(c-.3)*1.2,!!a.visible){for(let f=0;f<90;f+=1){const d=Math.sin(l*1.4+f*2.7)>-.2?0:-40;s[f*3]=i[f*3]+Math.sin(l*.5+f)*1.3,s[f*3+1]=i[f*3+1]+Math.sin(l*.8+f*1.7)*.5+d,s[f*3+2]=i[f*3+2]+Math.cos(l*.43+f*2.1)*1.3}r.getAttribute("position").needsUpdate=!0}}}function PR(n){const e=new qn(52,1.7777777777777777,.3,1400);let t=0,i=.3,r=9,s=13,o=0,a=0,l=0;const c=new H,f=new H,d=new H,u=new H,m=()=>{const S=e.aspect<.8?68:e.aspect<1.2?60:52;e.fov!==S&&(e.fov=S,e.updateProjectionMatrix())},y=(S,_)=>{S.y=Math.max(S.y,Ct(S.x,S.z)+_,.9)};return{camera:e,reset(S){t=S,i=.3,r=9,s=13,a=0,l=0,c.set(0,-99,0)},follow(S,_,p,h,x,M,T){if(m(),x!==0||M!==0?r=0:r+=S,t-=x,i=it(i-M,-.12,1.15),r>1.8){if(T)t+=Jr(t,Math.atan2(T.x-_.x,T.z-_.z))*bt(.8,S),i+=(.24-i)*bt(.8,S);else if(Math.abs(h)>1.2){const A=rt(1.8,3.4,r)*it(Math.abs(h)/6,0,1);t+=Jr(t,p)*bt(1.5*A,S),i+=(.3-i)*bt(.7*A,S)}}d.set(_.x,2.1,_.z),c.y<-50&&c.copy(d),c.lerp(d,bt(7,S)),l+=((T&&r>1.8?1:0)-l)*bt(.9,S),s+=((T?17:12.5+Math.abs(h)*.18)*(e.aspect<.8?1.22:1)-s)*bt(1.2,S);const E=Math.cos(i)*s;f.set(c.x-Math.sin(t)*E,c.y+Math.sin(i)*s+.4,c.z-Math.cos(t)*E),y(f,1.4),e.position.copy(f);const g=yt(9,1.5,rt(0,.9,i)),v=yt(5.5,0,rt(-.12,.5,i));u.set(c.x+Math.sin(t)*g,c.y+v*(g/9)+.5,c.z+Math.cos(t)*g),d.set(f.x+Math.sin(t)*20,f.y+4,f.z+Math.cos(t)*20),e.lookAt(u.lerp(d,l))},drift(S){m(),o+=S*(n.reducedMotion?.008:.026);const _=1.29+Math.sin(o)*.1;e.position.set(Math.cos(_)*77,4.6+Math.sin(o*.7)*.9,Math.sin(_)*77);const p=e.aspect<.9?1.56:1.47;e.lookAt(u.set(Math.cos(p)*104,e.aspect<.9?3:5.2,Math.sin(p)*104))},close(S,_){m(),a+=S;const p=n.reducedMotion?.4:rt(0,16,a),h=Math.atan2(-_.x,-_.z)+.5-a*(n.reducedMotion?0:.012),x=yt(17,46,p);d.set(_.x+Math.sin(h)*x,yt(6.5,11,p),_.z+Math.cos(h)*x),y(d,2),e.position.lerp(d,bt(.9,S)),d.set(_.x,yt(4,11,p),_.z),c.lerp(d,bt(1.1,S)),e.lookAt(c)}}}const rp=300,LR=`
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
}`,IR=`
uniform float uTime; uniform float uReflect; uniform float uNight;
uniform vec3 uDeep; uniform vec3 uHorizon; uniform vec3 uZenith; uniform vec3 uFog; uniform vec3 uLight; uniform vec3 uLightDir;
uniform float uFogDensity; uniform float uRain;
uniform sampler2D uRipples; uniform sampler2D uShore; uniform sampler2D uPicture;
varying vec3 vWorld; varying vec4 vScreen; varying vec2 vSlope;
/** One ring in each cell, opening where a drop has just fallen. */
float drops(vec2 p, float t) {
  vec2 c = floor(p);
  float h = fract(sin(dot(c, vec2(12.98, 78.23))) * 43758.5);
  float age = fract(t + h);
  float turn = fract(h * 7.7 + floor(t + h) * 0.37);
  vec2 o = vec2(fract(h * 17.3 + turn), fract(h * 91.7 + turn * 3.1)) * 0.4 + 0.3;
  float d = length(fract(p) - o);
  return smoothstep(0.055, 0.0, abs(d - age * 0.29)) * (1.0 - age) * step(0.5, turn);
}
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
    // A point with no colour in the picture must not reach the glow pass.
    if (!(mirror.r >= 0.0 && mirror.g >= 0.0 && mirror.b >= 0.0 && mirror.r + mirror.g + mirror.b < 900.0)) mirror = uHorizon;
  }

  // The bed shows through where it is shallow, and the edge of the land breaks white.
  vec2 at = p / ${rp.toFixed(1)} + 0.5;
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

  if (uRain > 0.01) {
    float rings = drops(p * 0.95, uTime * 1.25) + drops(p * 1.5 + 7.3, uTime * 1.55);
    colour += (uHorizon * 0.5 + 0.12) * rings * uRain * 0.5 * (1.0 - smoothstep(14.0, 62.0, far));
  }

  float haze = 1.0 - exp(-uFogDensity * uFogDensity * far * far);
  gl_FragColor = vec4(mix(colour, uFog, haze), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function NR(n,e,t,i){const s=new Uint8Array(102400);for(let E=0;E<320;E+=1)for(let g=0;g<320;g+=1){const v=Ct(((g+.5)/320-.5)*rp,((E+.5)/320-.5)*rp);s[E*320+g]=it((v+4)/4.2,0,1)*255}const o=new Yu(s,320,320,qu);o.magFilter=vn,o.minFilter=vn,o.unpackAlignment=1,o.needsUpdate=!0;const a=new Nn(512,288,{type:Ln}),l={uTime:{value:0},uReflect:{value:0},uNight:{value:0},uMirror:{value:new nt},uDeep:{value:t.waterColour},uHorizon:{value:t.horizon},uZenith:{value:t.zenith},uFog:{value:t.fog.color},uLight:{value:new be},uLightDir:{value:t.lightDirection},uFogDensity:{value:t.fog.density},uRain:{value:0},uRipples:{value:i.ripples},uShore:{value:o},uPicture:{value:a.texture}},c=new xn({uniforms:l,vertexShader:LR,fragmentShader:IR}),f=new Os(520,520,150,150);f.rotateX(-Math.PI/2);const d=new ct(f,c);d.frustumCulled=!1;const u=new xl(250,1100,64,1);u.rotateX(-Math.PI/2);const m=new ct(u,c);m.position.y=-.04,m.frustumCulled=!1,e.add(d,m);const y=new qn,S=new Se,_=new H,p=new H,h=new Nt,x=new Nt,M=new cr,T=new H(0,1,0);return{get time(){return l.uTime.value},update(E,g){l.uTime.value+=E,l.uRain.value=g,l.uFogDensity.value=t.fog.density,l.uNight.value=t.night,l.uLight.value.copy(t.sun.color).multiplyScalar(t.sun.intensity*.75)},reflect(E,g){const v=n.quality!=="low";if(l.uReflect.value=v?1:0,E.shadowMap.autoUpdate=!0,!v)return;E.getDrawingBufferSize(S);const A=n.quality==="high"?.5:.36,b=Math.max(64,Math.floor(S.x*A)),R=Math.max(64,Math.floor(S.y*A));(a.width!==b||a.height!==R)&&a.setSize(b,R),g.updateMatrixWorld(),g.getWorldDirection(_),y.position.set(g.position.x,-g.position.y,g.position.z),y.lookAt(p.set(g.position.x+_.x,-(g.position.y+_.y),g.position.z+_.z)),y.near=g.near,y.far=g.far,y.updateMatrixWorld(),y.projectionMatrix.copy(g.projectionMatrix),l.uMirror.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),l.uMirror.value.multiply(y.projectionMatrix).multiply(y.matrixWorldInverse),M.setFromNormalAndCoplanarPoint(T,p.set(0,.02,0)).applyMatrix4(y.matrixWorldInverse),h.set(M.normal.x,M.normal.y,M.normal.z,M.constant);const w=y.projectionMatrix.elements;x.set((Math.sign(h.x)+w[8])/w[0],(Math.sign(h.y)+w[9])/w[5],-1,(1+w[10])/w[14]),h.multiplyScalar(2/h.dot(x)),w[2]=h.x,w[6]=h.y,w[10]=h.z+1,w[14]=h.w,d.visible=!1,m.visible=!1,E.setRenderTarget(a),E.clear(),E.render(e,y),E.setRenderTarget(null),E.shadowMap.autoUpdate=!1,d.visible=!0,m.visible=!0}}}const Tv=.2,Av=.355,sp=n=>rt(Tv,Tv+.045,n)*(1-rt(Av-.05,Av,n)),DR=n=>rt(.255,.33,n)*(1-rt(.41,.475,n)),UR=n=>yt(.0042,.0033,rt(0,.14,n))+sp(n)*.0019+rt(.88,1,n)*.0015,FR=`
attribute float end;
uniform float uTime; uniform vec3 uEye;
varying float vFade;
const vec3 BOX = vec3(44.0, 22.0, 44.0);
void main() {
  vec3 fall = vec3(1.6, -19.0, 0.9);
  vec3 p = position * BOX + fall * uTime * (0.85 + position.x * 0.3);
  p = mod(p - uEye, BOX) - BOX * 0.5 + uEye;
  p.y = p.y + 6.0;
  float away = length(p.xz - uEye.xz);
  p -= fall * 0.026 * end;
  vFade = smoothstep(1.5, 5.0, away) * (1.0 - smoothstep(15.0, 22.0, away)) * step(0.05, p.y);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,OR=`
uniform vec3 uColour; uniform float uRain;
varying float vFade;
void main() {
  gl_FragColor = vec4(uColour, vFade * uRain * 0.34);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function zR(n,e,t){const i=n.quality==="low"?600:1700,r=Qi(61),s=new Float32Array(i*6),o=new Float32Array(i*2);for(let d=0;d<i;d+=1){const u=r(),m=r(),y=r();s.set([u,m,y,u,m,y],d*6),o[d*2+1]=1}const a=new Et;a.setAttribute("position",new Qt(s,3)),a.setAttribute("end",new Qt(o,1));const l={uTime:{value:0},uEye:{value:new H},uRain:{value:0},uColour:{value:new be}},c=new Hw(a,new xn({uniforms:l,vertexShader:FR,fragmentShader:OR,transparent:!0,depthWrite:!1}));c.frustumCulled=!1,c.renderOrder=6,e.add(c);const f=new be(16777215);return(d,u,m)=>{c.visible=u>.01,c.visible&&(l.uTime.value+=d,l.uRain.value=it(u,0,1),l.uEye.value.copy(m),l.uColour.value.copy(t).lerp(f,.45))}}const or=390,Sc=.42,kR=.7,us=.74,da=.87,wc=.9,bv=406,Rv=8,BR=2,HR=46;function GR(n){const e=new vm,t=vR(n),i=wR(n,e),r=NR(n,e,i,t),s=fR(n,e,t),o=$b(n,e,t),a=bR(e,t.spot,n.quality==="low"?1600:4800),l=hR(e,t,a),c=mR(e,t),f=Wb(e,t),d=tR(e,t),u=zR(n,e,i.horizon),m=Db(),y=pR(),S=CR(e,t.spot),_=ER(n),p=RR(n,e,a,(q,D)=>{q==="rise"?_.rise():_.burst(D)}),h=PR(n),x=_R(n),{camera:M}=h,T=Pm(t,{name:"Keeper",coat:2899544,sash:15260864,hat:"cap",aboard:[""]});T.group.position.copy(s.keeper),e.add(T.group);const E=Ky(t);E.position.set(pn.endX+pn.outX*.9-pn.outZ*-.75,kn,pn.endZ+pn.outZ*.9+pn.outX*-.75),e.add(E);let g="title",v=0,A=0,b=0;const R=()=>({carried:0,oranges:"grove",keeper:"asleep",floated:0,danced:0,watched:0,lit:0});let w=R(),I=0,L=0,k=0,W=0,O=0,F=1,B=0,U=0,z=[];const V=new Set,ie=new Set;let K=0,ee=0,fe=0,pe=0,he=null,Ce=[],Ye=[],Ie=0;const ze=q=>{Ye.push(q),Ye.length>4&&Ye.splice(1,1)},He=(q,D)=>{ie.has(q)||(ie.add(q),ze(D))},qe=q=>{if(Ie-=q,Ie>0||Ye.length===0)return;const D=Ye.shift()??"";Ie=it(1.4+D.length*.045,2.6,5),n.hud.say(D,Ie+.6)},vt=q=>{W=Math.max(0,W+q),o.setWishes(W)},dt=new be(16758880).multiplyScalar(2),Ke=new be(5828824).multiplyScalar(1.6),ut=new be(13624552).multiplyScalar(.7),Ut=(q,D,$,re,Y,de)=>{for(let we=0;we<Y;we+=1){const ge=Math.random()*Math.PI*2,Ge=de*(.4+Math.random()*.6);a.add(q,D,$,Math.cos(ge)*Ge*.6,Ge,Math.sin(ge)*Ge*.6,re,.7+Math.random()*.7,.24,6,.8)}},xt=(q,D)=>{if(q.lit)return;l.light(q,D),w.lit+=1;const $=q.jetty;if(!(!$||l.nextOn($)||V.has($.id))){V.add($.id);for(const re of l.all)re.jetty===$&&Ut(re.x,re.y,re.z,dt,14,3.4);vt(1),ze(`Every lantern on the string at ${$.title} is lit. They fold you a wish.`)}},me=jb(e,t,o,{say:(q,D)=>ze(`${q}: ${D}`),carried:(q,D)=>{w.carried+=1,_.carried(),vt(1),U=Math.max(U,.5),He("fold",`${D} leaves a folded wish on the bench.`)},hung:q=>{const D=l.nextOn(q);D&&g==="play"&&(xt(D),_.light(w.lit))},step:()=>_.step()}),Oe=yR(e,t,{danced:q=>{w.danced+=1,_.dance(),me.hail();for(let $=0;$<3;$+=1)c.ripple(q.x+(Math.random()-.5)*6,q.z+(Math.random()-.5)*6,3+$,.45);Ut(q.x,.4,q.z,Ke,26,5);const D=l.darkNear(q.x,q.z);if(D){const{title:$}=D.jetty??{title:""};xt(D,new H(q.x,.7,q.z)),ze($?`The lanternfish leap, and one carries a light all the way to ${$}.`:"The lanternfish leap, and one carries a light to the nearest dark lantern.")}else ze("The lanternfish leap all round you. There is nothing left for them to light.");me.remark(D?gv:gv.slice(1))},splash:(q,D)=>{c.ripple(q,D,1.8,.4),Math.hypot(q-o.x,D-o.z)<16&&_.splash()}}),je=()=>Math.floor(w.carried*100+w.lit*50+w.floated*40+w.danced*120+m.met*150+(w.oranges==="market"?300:0)+(w.keeper==="called"?200:0)+Math.min(400,Math.floor(w.watched)*10)),X=()=>{g="title",v=or*.565,K=1,w=R(),W=0,f.reset();for(const[q,D]of[[13,79],[19,83],[25,80],[9,84],[16,88],[28,88],[21,76]])f.place(q,D);Oe.reset(),d.reset(),l.setAll(!0),me.reset(),c.reset(),p.clear(),a.clear(),o.reset(),o.setWishes(0),E.visible=!0},pt=q=>{l.last.lit||(l.light(l.last,q),q&&(w.lit+=1,_.light(5)),g="closing",A=0,n.hud.objective(""),Ye=[],Ie=0,ze(q?"The last lantern is lit. Good night, harbour.":"The harbour master lights the last lantern. Good night, all."),_.finish(),c.release())},Ze=()=>{g="ended",b=1,x.clear(),n.store.set("evenings",Xe()+1),n.end({won:!0,title:"The last lantern is lit",...Ob(w,m,l.total,f.flowers)})},Xe=()=>{const q=n.store.get("evenings");return typeof q=="number"&&q>0?Math.floor(q):0},ue=new H,We=()=>{if(O>0)return;if(O=.55,W===0){o.toWorld(F*1.9,.2,0,ue),c.ripple(ue.x,ue.z,3,.6),Ut(ue.x,.2,ue.z,Ke,6,1.6),_.splash(),Ye.length===0&&ze("No wishes aboard. Everyone you carry leaves you one.");return}const q=Math.cos(o.heading),D=-Math.sin(o.heading);F=o.near?q*o.x+D*o.z>0?-1:1:-F,o.toWorld(F*1.95,.95,.2,ue);const $=o.speed*.35;f.launch(ue,q*F*2.5+Math.sin(o.heading)*$,D*F*2.5+Math.cos(o.heading)*$),vt(-1),w.floated+=1,U=Math.max(U,.4),_.wish(),Ut(ue.x,1,ue.z,dt,10,1.8),c.ripple(ue.x+q*F,ue.z+D*F,4.5,.7);const re=cn.filter(Y=>Math.hypot(Y.endX-ue.x,Y.endZ-ue.z)<HR).sort((Y,de)=>Math.hypot(Y.endX-ue.x,Y.endZ-ue.z)-Math.hypot(de.endX-ue.x,de.endZ-ue.z))[0];re&&v/or<.8&&z.push({at:re,wait:3}),w.floated%2===1&&me.remark(Kb)},Ee=q=>{if(fe>0)return;fe=.45,I+=1,o.ring(),_.bell(),me.hail(),c.startle(),c.ripple(o.x,o.z,11,.55),U=Math.max(U,.45),Oe.startle(o.x,o.z);const D=d.answer(o.x,o.z);D&&(_.ting(),c.ripple(D.x,D.z,6,.5),q>.5&&He("boats","A small bell answers you from one of the night boats.")),!(Math.hypot(o.x-Pn.endX,o.z-Pn.endZ)>52)&&(ee=4,w.keeper==="asleep"&&(q>=Sc?(w.keeper="called",_.horn(),Ye=[],ze("Keeper: I am up, I am up! Thank you, ferry. There, she is burning.")):ze("Keeper: Good afternoon! Ring me again when the sun is down.")))},ke=q=>{if(q>=wc)return"Light the last lantern at Market Quay";if(q>=us&&q<da)return N()?"Watch the fireworks":"Stop in the middle of the bay";if(q<.06&&o.moored===Ot&&k===0)return me.busy||v<5.5?"They are stepping aboard":"Cast off when you like";if(w.keeper==="asleep"&&q>=Sc)return"Ring the bell by the lighthouse";const D=me.first;if(D)return`Take ${D.name} to ${D.to.title}`;if(w.oranges==="aboard")return"Bring the oranges to Market Quay";const $=cn.find(re=>me.waitingAt(re)>0);return $?`Someone is waving at ${$.title}`:Oe.about>.6&&w.danced===0?"Drift among the lanternfish":W>0?"Float a wish near a landing":q>.45?"Light the floating lanterns":"Drift a while"},N=()=>Math.hypot(o.x,o.z)<36&&Math.abs(o.speed)<2.4,C=cn.map(q=>({id:q.id,x:q.endX+q.outX*2,y:6.6,z:q.endZ+q.outZ*2,text:q.title,note:"",now:!1}));C.push({id:"middle",x:0,y:1.5,z:0,text:"Middle of the bay",note:"Fireworks soon",now:!0}),C.push({id:"fish",x:0,y:2.2,z:0,text:"Lanternfish",note:"",now:!1});const J=q=>{const D=q>=wc?"quay":q>=us&&q<da?"middle":"",$=[];cn.forEach((Y,de)=>{const we=C[de];if(o.near===Y)return;const ge=me.boundFor(Y),Ge=me.waitingAt(Y);we.now=ge>0,we.note=ge>0?ge===1?"1 getting off":`${ge} getting off`:Ge>0?`${Ge} waving`:"",Y===Ot&&w.oranges==="aboard"&&(we.now=!0,we.note=ge>0?we.note:"Oranges for here"),Y===pn&&w.oranges==="grove"&&ge===0&&(we.note=Ge>0?`${Ge} waving, 1 crate`:"1 crate to carry"),me.aboard===0&&Ge>0&&(we.now=!0),Y===Pn&&w.keeper==="asleep"&&q>=Sc&&(we.now=!0,we.note="Ring the bell here"),D&&(we.now=D===Y.id),D==="quay"&&Y===Ot&&(we.note="The last lantern"),$.push(we)}),D==="middle"&&!N()&&(C[4].note="The best view",$.push(C[4]));const re=D||o.moored?null:Oe.near(o.x,o.z,w.danced===0?60:30);if(re){const Y=C[5];Y.x=re.x,Y.z=re.z,Y.note="Drift closer",Math.hypot(re.x-o.x,re.z-o.z)>ip&&$.push(Y)}return $},ce=new H,ae=new H(qi.x,0,qi.z),xe=[],Me=(q,D)=>{ce.set(o.x,0,o.z),g==="title"&&ce.set(Ot.endX,0,Ot.endZ);const $=sp(D);i.fog.density=UR(D),i.update(q,D,ce,M.position,$,DR(D)),r.update(q,$),u(q,$,M.position);const re=r.time,{night:Y}=i;U*=Math.exp(-1.5*q),o.setLamp(.12+Y*.88+U*.9),l.update(q,re,Y,o,de=>{c.ripple(de.x,de.z,4,.6),_.bump(.8)}),f.update(q,re,Y,o),xe.length=0;for(const de of l.all)de.kind==="float"&&de.lit&&xe.push(de);for(const de of f.afloat)xe.push(de);Oe.update(q,re,D,o,xe,g==="play"),d.update(q,re,D,Y,o),me.update(q,re,Y,g==="play"&&D<.84,$),K+=((w.keeper!=="asleep"||g==="title"?1:0)-K)*bt(.8,q),s.update(q,re,Y,K),c.update(q,re,Y),S(re,Y),a.update(q,n.hud.canvas.height),ee=Math.max(0,ee-q),T.group.rotation.y=Math.atan2(o.x-s.keeper.x,o.z-s.keeper.z),T.pose(re,ee>0?1:0,0,Y),n.audio.ctx.state==="running"&&_.update(q,{speed:Math.abs(o.speed),night:Y,quiet:g==="play"&&D>us&&D<da,rain:$})},oe=q=>{n.hud.meter("evening","Evening",q),n.hud.counter("time","Time",Ub(v/or)),n.hud.counter("aboard","Aboard",`${me.aboard}/4`),n.hud.counter("wishes","Wishes",String(W)),n.hud.counter("lanterns","Lanterns",`${l.lit}/${l.total}`)},le=(q,D)=>{v+=q;const $=it(v/or,0,1),{move:re,look:Y}=D,de=o.moored;o.update(q,re.x,re.y,r.time,de!==null&&(me.busy||me.boundFor(de)>0||me.waitingAt(de)>0&&me.aboard<4)),fe=Math.max(0,fe-q),O=Math.max(0,O-q),B=Math.max(0,B-q),D.pressed("primary")&&Ee($),D.pressed("secondary")&&We(),o.bump.force>.7&&B<=0&&(B=.7,L+=1,_.bump(o.bump.force),c.ripple(o.bump.x,o.bump.z,4+o.bump.force,.7),Ut(o.bump.x,.3,o.bump.z,ut,8,1.2+o.bump.force*.35));for(const Mt of z)Mt.wait-=q,!(Mt.wait>0)&&me.invite(Mt.at)&&He(`seen ${Mt.at.id}`,`Someone at ${Mt.at.title} has seen your wish and comes down to the water.`);if(z=z.filter(Mt=>Mt.wait>0),o.moored!==he&&(o.moored?(_.arrive(),k+=1,U=Math.max(U,.35)):_.castOff(),c.ripple(o.x,o.z,7,.6),he=o.moored),he===pn&&w.oranges==="grove"&&!me.busy)w.oranges="aboard",E.visible=!1,o.setCrate(!0),_.step(),ze("A crate of oranges comes aboard, bound for Market Quay.");else if(he===Ot&&w.oranges==="aboard"&&!me.busy){w.oranges="market",vt(3),o.setCrate(!1),_.carried();for(let Mt=0;Mt<2;Mt+=1){const kt=l.nextOn(Ot);kt&&xt(kt,o.lantern)}_.light(3)}let we=null;const ge=$>=wc&&!l.last.lit&&Math.hypot(o.x-l.last.x,o.z-l.last.z)<17,Ge=ge?l.last:l.within(o.x,o.z,15);Ge&&(we={text:ge?"Light the last lantern":"Light the lantern",key:"use"}),D.pressed("use")&&(U=1,ge?pt(o.lantern):Ge?(xt(Ge,o.lantern),_.light(w.lit),c.ripple(Ge.x,Ge.z,4,.5)):(_.flare(),Ut(o.lantern.x,o.lantern.y,o.lantern.z,dt,8,1.4)));const wt=o.moored?null:Oe.near(o.x,o.z,ip);!we&&wt&&(we={text:Math.abs(o.speed)>Jy?"Ease off and drift here":"Hold still, they are coming up",key:"none"});const Tt=y.hint(q,{clock:v,moored:o.moored!==null,busy:me.busy,fresh:o.moored===Ot&&k===0,speed:Math.abs(o.speed),bells:I,floated:w.floated,wishes:W,arriving:o.near!==null&&o.moored===null&&(k>0||o.near!==Ot),landings:k,inEarshot:cn.some(Mt=>me.waitingAt(Mt)>0&&Math.hypot(o.x-Mt.endX,o.z-Mt.endZ)<60)},D);Tt&&(we=Tt);for(const Mt of Ce)$>=Mt.at&&!Mt.l.lit&&l.light(Mt.l);v>1&&He("morning",Xe()===0?"Harbour master: Good morning, night pilot. It is half past four, and your day is just beginning.":"Harbour master: Good morning, night pilot. The kettle is on, and the bay is all yours."),$>.19&&He("rain","A sun shower is coming over the hill. It will not stay."),$>.33&&He("bow","The rain has passed. Look behind the market: a rainbow."),$>.4&&He("dusk","The sun is going. Pass close to a floating lantern to light it."),w.keeper==="asleep"&&$>Sc+.025&&He("keeper","The lighthouse is still dark. The keeper must be dozing: ring your bell near the rock."),w.keeper==="asleep"&&$>=kR&&(w.keeper="himself",_.horn(),ze("The keeper wakes and lights the lamp, yawning.")),$>.55&&He("fish","Lanternfish are rising. They gather under lights on the water, and like a boat that drifts."),$>us-.03&&He("show","The fireworks are about to begin. The best view is from the middle of the bay."),$>=wc&&He("last","One lantern left: the big one at Market Quay. It has waited for you."),pe=Math.max(0,pe-q),Math.hypot(o.x,o.z)>121&&pe<=0&&(pe=40,ze("The tide leans on the bow and turns you toward home."));const Ft=$>=us&&$<da,sn=($-us)/(da-us);p.update(q,Ft?sn>.86?1:yt(.25,.75,sn):0),Ft&&N()&&(w.watched+=q);const Mn=m.update(q,w);Mn&&(_.aim(),U=1,Ut(o.lantern.x,o.lantern.y,o.lantern.z,dt,22,3),ze(Mn.done)),qe(q),Me(q,$),b=Math.max(b,Math.min(.95,v/bv*.95));const yi=Ft&&(N()||o.moored!==null);if(h.follow(q,ce,o.heading,Math.abs(o.speed)+Math.abs(o.turning)*7,Y.x,Y.y,yi?ae:null),g!=="play"){x.clear();return}n.hud.objective(ke($)),oe($),x.draw(q,M,J($),we,m.list,D.device),v>=bv&&pt()},ve=new H(l.last.x,l.last.y,l.last.z);let G=null;const ne=new Se,te=new Se,_e=q=>{if(r.reflect(q,M),n.quality==="low"){q.render(e,M);return}if(q.getDrawingBufferSize(ne),!G){const D=new Nn(ne.x,ne.y,{type:Ln,samples:n.quality==="high"?4:2});G=new Cb(q,D),G.addPass(new Pb(e,M)),G.addPass(new zo(new Se(ne.x/2,ne.y/2),.42,.62,1)),G.addPass(new Ib),te.copy(ne)}te.equals(ne)||(te.copy(ne),G.setPixelRatio(1),G.setSize(ne.x,ne.y)),G.render()};return X(),h.drift(0),{scene:e,camera:M,render:_e,start(){g="play",v=0,A=0,b=0,w=R(),I=0,L=0,k=0,W=0,O=0,B=0,U=0,z=[],V.clear(),ie.clear(),K=0,ee=0,fe=0,pe=0,Ye=[],Ie=0,E.visible=!0,o.reset(),vt(BR),f.reset(),Oe.reset(),d.reset(),m.begin(Xe()),y.begin(Xe()),he=o.moored,l.setAll(!1),me.reset(),c.reset(),p.clear(),a.clear(),x.clear(),h.reset(o.heading),Ce=l.all.filter(q=>q.kind!=="last").map(q=>({l:q,at:q.kind==="string"?yt(.56,.88,Math.random()):yt(.79,.895,Math.random())}))},update(q,D){if(g==="closing"){A+=q,v+=q,o.update(q,0,0,r.time),qe(q),Me(q,it(v/or,0,1)),p.update(q,0),h.close(q,ve),x.clear(),oe(it(v/or,0,1)),b=Math.max(b,yt(.95,1,it(A/Rv,0,1))),A>=Rv&&Ze();return}le(q,D)},idle(q){(g==="play"||g==="closing")&&X(),o.update(q,0,0,r.time),Me(q,g==="title"?v/or:1),p.update(q,0),g==="title"?h.drift(q):h.close(q,ve)},snapshot:()=>({score:je(),progress:b,health:1,stats:{carried:w.carried,aboard:me.aboard,lanternsYouLit:w.lit,lanternsBurning:l.lit,oranges:w.oranges==="market"?1:0,bellRings:I,keeperCalled:w.keeper==="called"?1:0,wishesAboard:W,wishesAfloat:w.floated,lilies:f.flowers,fishDances:w.danced,aimsMet:m.met,rain:Math.round(sp(v/or)*100)/100,bumps:L,x:Math.round(o.x),z:Math.round(o.z),heading:Math.round(o.heading*100)/100,fireworksSeconds:Math.floor(w.watched),sailed:Math.round(o.sailed),speed:Math.round(o.speed*10)/10,moored:o.moored?1:0,evening:Math.round(it(v/or,0,1)*100)/100}})}}const VR={title:"Night Ferry",tagline:"One evening on a harbour of paper lanterns",briefing:"Carry whoever waves, and each leaves you a folded wish. Float one near a landing: lilies open round it, someone comes down to ride, and at dusk the lanternfish gather. The day ends when the last lantern is lit.",theme:{accent:"#ffb45c",ink:"#fff3dc",surface:"#1a1626"},actions:{primary:"Ring bell",secondary:"Wish",use:"Light"},setup:GR},WR=["primary","secondary","jump","dash","use"],Cv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Pv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Ec={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},XR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},ch=56,qR=.16;class YR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,ch);this.stickVector={x:s/a*(l/ch),y:-o/a*(l/ch)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var u,m;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const y of t)Ec[y]&&a.add(Ec[y]);for(const y of this.tapped)Ec[y]&&a.add(Ec[y]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const y of l){if(!y||!y.connected)continue;const S=T=>Math.abs(y.axes[T]??0)>qR?y.axes[T]:0,_=S(0),p=S(1),h=S(2),x=S(3);let M=_!==0||p!==0||h!==0||x!==0;i+=_,r-=p,s+=h*2.6*e,o-=x*1.8*e;for(const[T,E]of Object.entries(XR))(u=y.buttons[Number(T)])!=null&&u.pressed&&(a.add(E),M=!0);(m=y.buttons[9])!=null&&m.pressed&&(c=!0),M&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:o*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const $R=[],uh={items:$R},Lv=uh==null?void 0:uh.items,Nm=(Array.isArray(Lv)?Lv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),ZR=new Set(Nm.map(n=>n.id)),Iv=Nm.some(n=>n.kind==="coin"),Tc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},KR={low:1,medium:1.5,high:2},JR={low:1e6,medium:16e5,high:16e5},op=new Set,Fn=n=>(n&&op.size<4e3&&op.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...op],writable:!1,configurable:!1});function Re(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function QR(n,e){var q;await T1();let t={...Tc},i={},r=0;try{const D=JSON.parse(En.loadSaved()||"{}");if(D&&typeof D=="object"){const $=D.settings||{};t={volume:typeof $.volume=="number"?Math.min(1,Math.max(0,$.volume)):Tc.volume,sensitivity:typeof $.sensitivity=="number"?Math.min(3,Math.max(.2,$.sensitivity)):Tc.sensitivity,invertY:$.invertY===!0,quality:["low","medium","high"].includes($.quality)?$.quality:Tc.quality,reducedMotion:typeof $.reducedMotion=="boolean"?$.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},D.store&&typeof D.store=="object"&&(i=D.store),typeof D.best=="number"&&Number.isFinite(D.best)&&(r=Math.max(0,Math.floor(D.best)))}}catch{}const s=()=>En.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Re("canvas",{id:"toki-view",tabindex:0}),f=Re("canvas",{id:"toki-hud-canvas"}),d=Re("div",{class:"toki-objective"}),u=Re("div",{class:"toki-meters"}),m=Re("div",{class:"toki-counters"}),y=Re("div",{class:"toki-say",role:"status"}),S=Re("div",{class:"toki-crosshair",hidden:!0}),_=Re("div",{class:"toki-say-room"},[y]),p=Re("div",{id:"toki-hud"},[d,u,m,_,S]),h=Re("div",{class:"toki-safe"}),x=Re("div",{class:"toki-stick",hidden:!0},[Re("div",{class:"toki-knob"})]),M=Re("div",{class:"toki-touch-buttons",hidden:!0}),T=Re("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Oe()}),E=Re("div",{id:"toki-screen",hidden:!0}),g=Re("div",{id:"toki-shell"},[c,f,p,x,M,T,E,h]);g.style.setProperty("--accent",n.theme.accent),g.style.setProperty("--ink",n.theme.ink),g.style.setProperty("--surface",n.theme.surface),e.replaceChildren(g),document.title=n.title;const v=new wb({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});v.shadowMap.enabled=t.quality!=="low",v.shadowMap.type=Z_,v.toneMapping=Xu,v.info.autoReset=!1;let A=1,b=0,R=!1;const w=()=>{const D=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),$=Math.sqrt(JR[t.quality]/D),re=Math.min(window.devicePixelRatio||1,KR[t.quality],$)*A;Math.abs(re-v.getPixelRatio())>.01&&v.setPixelRatio(re)};w();const I=new AudioContext,L=I.createGain(),k=I.createAnalyser();k.fftSize=512,L.gain.value=t.volume,L.connect(k),k.connect(I.destination);const W=new Float32Array(k.fftSize);let O=0;const F=new Map,B=new Map;let U=0,z=null,V=!1;const ie=[],K=()=>{const D=g.getBoundingClientRect(),$=e.clientWidth||1,re=e.clientHeight||1,Y=ci=>{const Si=ci.getBoundingClientRect();return Si.width<1||Si.height<1?null:Object.freeze({left:Math.floor(Si.left-D.left),top:Math.floor(Si.top-D.top),right:Math.ceil(Si.right-D.left),bottom:Math.ceil(Si.bottom-D.top)})},de=window.getComputedStyle(h),we=ci=>Math.max(0,Math.round(parseFloat(ci)||0)),ge=Object.freeze({top:we(de.paddingTop),right:we(de.paddingRight),bottom:we(de.paddingBottom),left:we(de.paddingLeft)}),Ge=window.getComputedStyle(g).getPropertyValue("--toki-shape").trim(),wt=Y(d),Tt=Y(u),Ft=Y(m),sn=Y(_),Mn=Y(M),yi=Y(T);let Mt=ge.left,kt=ge.top,Jn=$-ge.right,Mi=re-ge.bottom;for(const ci of[wt,yi,Ft,Tt,sn])ci&&(ci.top+ci.bottom<re?kt=Math.max(kt,ci.bottom):Mi=Math.min(Mi,ci.top));return Mn&&Mn.top<Mi&&Mn.bottom>kt&&((Mn.left-Mt)*(Mi-kt)>=(Jn-Mt)*(Mn.top-kt)?Jn=Math.min(Jn,Mn.left):Mi=Mn.top),Jn=Math.max(Mt,Jn),Mi=Math.max(kt,Mi),Object.freeze({width:$,height:re,shape:Ge==="upright"||Ge==="short"?Ge:"wide",touch:!T.hidden,inset:ge,objective:wt,meters:Tt,counters:Ft,say:sn,actions:Mn,pause:yi,free:Object.freeze({left:Mt,top:kt,right:Jn,bottom:Mi})})},ee={layout(){return z??(z=K())},onLayout(D){typeof D=="function"&&ie.length<8&&ie.push(D)},objective(D){d.textContent!==D&&(z=null),d.textContent=Fn(D),d.hidden=!D},meter(D,$,re){let Y=F.get(D);if(re===null){Y==null||Y.row.remove(),F.delete(D),z=null;return}if(!Y){z=null;const de=Re("div",{class:"toki-meter-fill"}),we=Re("div",{class:"toki-meter"},[Re("span",{text:Fn($)}),Re("div",{class:"toki-meter-track"},[de])]);u.append(we),Y={row:we,fill:de},F.set(D,Y)}Y.fill.style.width=`${Math.round(Math.min(1,Math.max(0,re))*100)}%`},counter(D,$,re){let Y=B.get(D);if(re===null){Y==null||Y.row.remove(),B.delete(D),z=null;return}if(!Y){z=null;const de=Re("strong"),we=Re("div",{class:"toki-counter"},[Re("span",{text:Fn($)}),de]);m.append(we),Y={row:we,value:de},B.set(D,Y)}Y.value.textContent!==re&&((Y.value.textContent||"").length!==re.length&&(z=null),Y.value.textContent=Fn(re))},say(D,$=4){y.textContent=Fn(D),y.hidden=!D,z=null,window.clearTimeout(U),D&&(U=window.setTimeout(()=>{y.hidden=!0,z=null},$*1e3))},crosshair(D){S.hidden=!D},canvas:f},fe=()=>{var D;ee.objective("");for(const $ of[...F.keys()])ee.meter($,"",null);for(const $ of[...B.keys()])ee.counter($,"",null);ee.say(""),ee.crosshair(!1),(D=f.getContext("2d"))==null||D.clearRect(0,0,f.width,f.height)};let pe=a?"preview":"title",he=!1,Ce={title:"",reason:"",results:[],newBest:!1};const Ye=(D,$)=>typeof D=="string"||typeof D=="number"?String(D).replace(/\s+/g," ").trim().slice(0,$):"",Ie={renderer:v,audio:{ctx:I,out:L},hud:ee,owns:D=>ZR.has(D)&&En.owns(D),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(D,$){const re=document.createElement("canvas");return re.width=Math.max(1,Math.min(4096,Math.floor(D))),re.height=Math.max(1,Math.min(4096,Math.floor($))),re},end(D){if(pe!=="playing")return;pe="ended",he=!!(D!=null&&D.won),He.releaseAll(),dt();const $=Math.max(0,Math.floor(Ke.snapshot().score||0)),re=(Array.isArray(D==null?void 0:D.results)?D.results:[]).slice(0,6).map(de=>({label:Ye(de==null?void 0:de.label,24),value:Ye(de==null?void 0:de.value,24)})).filter(de=>de.label&&de.value),Y=$>r;Y&&(r=$,s()),Ce={title:Ye(D==null?void 0:D.title,40),reason:Ye(D==null?void 0:D.reason,160),results:re,newBest:Y},En.gameOver($,he),ce("ended")},store:{get:D=>i[D],set(D,$){D.length>32||Object.keys(i).length>=16&&!(D in i)||(i[D]=typeof $=="string"?$.slice(0,120):$,s())}}};if(a){const D=(o.get("preview")||"").split(",").filter(Boolean);En.setOwnedForPreview(D),p.hidden=!0;const $=new vm;$.background=new be(1645345),$.add(new Ny(14673663,2105898,1.1));const re=new Jd(16777215,2.4);re.position.set(3,5,4),re.castShadow=!0,$.add(re);const Y=new Jd(10467327,1.2);Y.position.set(-4,2,-3),$.add(Y);const de=new ct(new Vo(1.6,48),new vs({color:2369070,roughness:.9}));de.rotation.x=-Math.PI/2,de.receiveShadow=!0,$.add(de);const we=n.preview?n.preview(Ie,D):new un,ge=new ts().setFromObject(we),Ge=ge.getSize(new H),wt=ge.getCenter(new H),Tt=1.5/Math.max(Ge.x,Ge.y,Ge.z,.001),Ft=new un;we.position.sub(wt),Ft.add(we),Ft.scale.setScalar(Tt),Ft.position.y=Ge.y*Tt/2+.02,$.add(Ft);const sn=new qn(38,1,.1,50);sn.position.set(2.1,1.5,2.6),sn.lookAt(0,.7,0);const Mn=()=>{const kt=e.clientWidth||1,Jn=e.clientHeight||1;v.setSize(kt,Jn,!1),sn.aspect=kt/Jn,sn.updateProjectionMatrix()};new ResizeObserver(Mn).observe(e),Mn();let yi=0;const Mt=kt=>{l||(Ft.rotation.y=kt*6e-4),v.info.reset(),v.render($,sn),yi+=1,En.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:yi,runSeconds:0,fps:0,triangles:v.info.render.triangles,drawCalls:v.info.render.calls,shadows:!0,look:Rc,audioPeak:0,camera:[sn.position.x,sn.position.y,sn.position.z],yaw:0,pitch:0,device:"keyboard"}),yi===3&&En.ready(),window.requestAnimationFrame(Mt)};window.requestAnimationFrame(Mt);return}const ze=WR.filter(D=>typeof n.actions[D]=="string"),He=new YR({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{pe==="playing"?Oe():pe==="paused"&&Ze==="pause"&&je()},onTouch:()=>{Xe=!0,ue()},onStick:D=>{x.hidden=!D,D&&(x.style.left=`${D.x}px`,x.style.top=`${D.y}px`,x.firstElementChild.style.transform=`translate(${D.dx}px, ${D.dy}px)`)}});for(const D of ze){const $=Re("button",{type:"button",class:`toki-touch toki-touch-${D}`,text:Fn(n.actions[D])}),re=Y=>de=>{de.preventDefault(),He.setTouchAction(D,Y)};$.addEventListener("pointerdown",re(!0));for(const Y of["pointerup","pointercancel","pointerleave"])$.addEventListener(Y,re(!1));M.append($)}let qe=!1;const vt=()=>{var D;if(He.device==="keyboard")try{const $=c.requestPointerLock();(D=$==null?void 0:$.catch)==null||D.call($,()=>{})}catch{}},dt=()=>{document.pointerLockElement&&document.exitPointerLock(),qe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?qe=!0:qe&&pe==="playing"&&(qe=!1,Oe())}),document.addEventListener("visibilitychange",()=>{document.hidden&&pe==="playing"&&Oe()}),c.addEventListener("pointerdown",D=>{window.focus(),pe==="playing"&&D.pointerType==="mouse"&&vt()});const Ke=n.setup(Ie),ut={};for(const D of n.options||[])ut[D.id]=((q=D.choices[0])==null?void 0:q.id)??"";let Ut=0,xt=0;const me=()=>{fe(),He.releaseAll(),Ke.start({...ut}),Ut=0,xt=0,O=0,pe="playing",ce(null),I.resume(),En.gameplayStart(),vt(),R=!1,b=0},Oe=()=>{pe==="playing"&&(pe="paused",He.releaseAll(),dt(),I.suspend(),ce("pause"))},je=()=>{pe==="paused"&&(pe="playing",ce(null),I.resume(),vt())},X=()=>{fe(),pe="title",I.resume(),ce("title")};En.onPause(()=>Oe()),En.onContinue(()=>{pe!=="ended"||he||!Iv||!Ke.resume||(He.releaseAll(),Ke.resume(),pe="playing",ce(null),I.resume())}),window.addEventListener("keydown",D=>{D.code!=="Enter"||D.repeat||Ze!=="title"&&Ze!=="ended"&&Ze!=="pause"||(D.preventDefault(),Ze==="pause"?je():me())});const pt=D=>{var $;D&&(window.parent===window||($=navigator.userActivation)!=null&&$.hasBeenActive)&&D.focus({preventScroll:!0})};let Ze=null,Xe=!1;function ue(){const D=Xe&&Ze===null;M.hidden===D&&(z=null,V=!0),M.hidden=!D,T.hidden=!D}let We="title";const Ee=(D,$,re,Y=!1)=>Re("button",{id:D,type:"button",class:Y?"toki-button toki-primary":"toki-button",text:$,onclick:re}),ke=(D,$,re,Y)=>Re("div",{class:"toki-field"},[Re("span",{class:"toki-label",text:D}),Re("div",{class:"toki-segmented",role:"group","aria-label":D},$.map(de=>Re("button",{type:"button",class:"toki-segment","aria-pressed":String(re()===de.id),text:de.label,onclick:()=>{Y(de.id),ce(Ze)}})))]),N=(D,$,re,Y,de,we)=>{const ge=Re("input",{type:"range",min:$,max:re,step:Y,value:de,"aria-label":D,oninput:()=>{we(Number(ge.value)),s()}});return Re("label",{class:"toki-field"},[Re("span",{class:"toki-label",text:D}),ge])},C=(D,$,re)=>{const Y=Re("input",{type:"checkbox","aria-label":D,oninput:()=>{re(Y.checked),s()}});return Y.checked=$,Re("label",{class:"toki-field toki-toggle"},[Re("span",{class:"toki-label",text:D}),Y])},J=()=>Nm.length>0&&En.hasStore()?Ee("toki-store","Store",()=>En.openStore()):null;function ce(D){if(Ze=D,ue(),E.hidden=D===null,E.dataset.screen=D??"",p.hidden=pe!=="playing"&&pe!=="paused",z=null,D===null){E.replaceChildren(),pt(c);return}let $;if(D==="title")$=Re("div",{class:"toki-panel toki-title"},[Re("h1",{text:Fn(n.title)}),Re("p",{class:"toki-tagline",text:Fn(n.tagline)}),Re("p",{class:"toki-briefing",text:Fn(n.briefing)}),...(n.options||[]).map(re=>ke(Fn(re.label),re.choices.map(Y=>({id:Y.id,label:Fn(Y.label)})),()=>ut[re.id],Y=>{ut[re.id]=Y})),Re("div",{class:"toki-row"},[Ee("toki-play","Play",me,!0),J(),Ee("toki-settings","Settings",()=>{We="title",ce("settings")}),Ee("toki-controls","Controls",()=>{We="title",ce("controls")})])]);else if(D==="pause")$=Re("div",{class:"toki-panel"},[Re("h2",{text:"Paused"}),Re("div",{class:"toki-column"},[Ee("toki-resume","Resume",je,!0),J(),Ee("toki-settings","Settings",()=>{We="pause",ce("settings")}),Ee("toki-controls","Controls",()=>{We="pause",ce("controls")}),Ee("toki-restart","Restart",me),Ee("toki-title","Quit to title",X)])]);else if(D==="ended"){const re=Math.max(0,Math.floor(Ke.snapshot().score||0)),Y=de=>de.toLocaleString("en-US");$=Re("div",{class:`toki-panel toki-ended ${he?"toki-won":"toki-lost"}`},[Re("p",{class:"toki-tagline",text:he?"Run complete":"Run over"}),Re("h2",{text:Fn(Ce.title)||(he?"You made it":"Not this time")}),Ce.reason?Re("p",{class:"toki-briefing",text:Fn(Ce.reason)}):null,Re("div",{class:"toki-scoreline"},[Re("div",{class:"toki-score"},[Re("span",{class:"toki-label",text:"Score"}),Re("strong",{text:Y(re)})]),Re("div",{class:"toki-score toki-best"},[Re("span",{class:"toki-label",text:Ce.newBest?"New best":"Best"}),Re("strong",{text:Y(Math.max(r,re))})])]),Ce.results.length?Re("dl",{class:"toki-results"},Ce.results.flatMap(de=>[Re("dt",{text:Fn(de.label)}),Re("dd",{text:Fn(de.value)})])):null,Re("div",{class:"toki-row"},[Ee("toki-again","Play again",me,!0),!he&&Iv&&Ke.resume&&En.hasContinue()?Ee("toki-continue","Continue",()=>En.offerContinue()):null,J(),Ee("toki-title","Title",X)])])}else if(D==="settings")$=Re("div",{class:"toki-panel"},[Re("h2",{text:"Settings"}),N("Volume",0,1,.05,t.volume,re=>{t.volume=re,L.gain.value=re}),N("Look sensitivity",.2,3,.1,t.sensitivity,re=>{t.sensitivity=re}),C("Invert look up and down",t.invertY,re=>{t.invertY=re}),ke("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,re=>{t.quality=re,v.shadowMap.enabled=re!=="low",A=1,R=!1,b=0,w(),s()}),C("Reduce motion",t.reducedMotion,re=>{t.reducedMotion=re}),Re("div",{class:"toki-row"},[Ee("toki-back","Back",()=>ce(We),!0)])]);else{const re=[["Move",Cv[0][1],"Left stick"],["Look",Cv[1][1],"Right stick"],...ze.map(Y=>[n.actions[Y],Pv[Y].keyboard,Pv[Y].controller]),["Pause","Esc or P","Start"]];$=Re("div",{class:"toki-panel"},[Re("h2",{text:"Controls"}),Re("table",{class:"toki-table"},[Re("thead",{},[Re("tr",{},[Re("th",{text:""}),Re("th",{text:"Keyboard and mouse"}),Re("th",{text:"Controller"})])]),Re("tbody",{},re.map(([Y,de,we])=>Re("tr",{},[Re("th",{text:Y}),Re("td",{text:de}),Re("td",{text:we})])))]),Re("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Re("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Re("div",{class:"toki-row"},[Ee("toki-back","Back",()=>ce(We),!0)])])}E.replaceChildren($),E.scrollTop=0,pt($.querySelector(".toki-primary"))}const ae=()=>{var re;const D=e.clientWidth||1,$=e.clientHeight||1;w(),v.setSize(D,$,!1),Ke.camera.aspect=D/$,Ke.camera.updateProjectionMatrix(),f.width=D,f.height=$,z=null,V=!0,(re=Ke.resize)==null||re.call(Ke,D,$)};new ResizeObserver(ae).observe(e),ae();const xe=new H,Me=new H;let oe=Rc;const le=()=>{const D=Ke.scene,$={...Rc,environment:D.environment!==null,fog:D.fog!==null,post:typeof Ke.render=="function"};return D.traverseVisible(re=>{if(re instanceof Zu){$.lights+=1,re.castShadow&&($.shadowLights+=1);return}if(!(re instanceof ct))return;$.meshes+=1,re.castShadow&&($.casters+=1);const Y=Array.isArray(re.material)?re.material[0]:re.material;Y&&(Y instanceof vs?($.lit+=1,(Y.map||Y.bumpMap||Y.normalMap||Y.roughnessMap)&&($.textured+=1),(Y.bumpMap||Y.normalMap)&&($.relief+=1),($.environment||Y.envMap)&&($.reflecting+=1)):Y instanceof Iy||Y instanceof SE||Y instanceof zg?($.lit+=1,(Y.map||Y.bumpMap||Y.normalMap)&&($.textured+=1),(Y.bumpMap||Y.normalMap)&&($.relief+=1),!(Y instanceof zg)&&Y.envMap&&($.reflecting+=1)):Y instanceof Us?$.unlit+=1:$.custom+=1)}),$},ve=[];let G=performance.now(),ne=0,te=0;const _e=D=>{var wt;const $=(D-G)/1e3;G=D;const re=Math.min(Math.max($,0),1/20);if(te+=1,V){V=!1;const Tt=ee.layout();for(const Ft of ie)Ft(Tt)}pe==="playing"?(He.beginFrame(re),Ke.update(re,He),Ut+=1,xt+=re):(pe==="title"||pe==="ended")&&((wt=Ke.idle)==null||wt.call(Ke,re)),v.info.reset(),Ke.render?Ke.render(v):v.render(Ke.scene,Ke.camera);const Y=$>.25;pe!=="paused"&&!Y&&(ve.push($),ve.length>90&&ve.shift());const de=ve.reduce((Tt,Ft)=>Tt+Ft,0)/Math.max(1,ve.length),we=de>0?1/de:0;if(te%6===0&&I.state==="running"){k.getFloatTimeDomainData(W);let Tt=0;for(let Ft=0;Ft<W.length;Ft+=1)Tt+=W[Ft]*W[Ft];O=Math.max(O,Math.sqrt(Tt/W.length))}if(Y)ne=0;else if(pe!=="paused"&&ve.length>=45&&!R){if(b>0)we<b*1.1&&(R=!0,A=1,w(),ve.length=0),b=0,ne=0;else if(ne=we<50?ne+$:0,ne>1.5&&A>.5){const Tt=A===1;Tt&&(b=we),A=Math.max(.5,A*(Tt?.7:.85)),w(),ne=0,ve.length=0}}(te===2||te%60===0)&&(oe=le());const ge=Ke.snapshot();Ke.camera.getWorldPosition(Me),Ke.camera.getWorldDirection(xe);const Ge={phase:pe,score:Math.max(0,Math.floor(ge.score||0)),progress:Math.min(1,Math.max(0,ge.progress||0)),health:Math.min(1,Math.max(0,ge.health??1)),stats:ge.stats||{},tick:Ut,runSeconds:xt,fps:we,triangles:v.info.render.triangles,drawCalls:v.info.render.calls,shadows:v.shadowMap.enabled,look:oe,audioPeak:O,camera:[Me.x,Me.y,Me.z],yaw:Math.atan2(xe.x,xe.z),pitch:Math.asin(Math.max(-1,Math.min(1,xe.y))),device:He.device};En.report(Ge),te===2&&En.ready(),window.requestAnimationFrame(_e)};ce("title"),window.requestAnimationFrame(_e)}function jR(){const n=wa.useRef(null),e=wa.useRef(!1);return wa.useEffect(()=>{e.current||!n.current||(e.current=!0,QR(VR,n.current))},[]),Wv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}$_(document.getElementById("root")).render(Wv.jsx(jR,{}));
