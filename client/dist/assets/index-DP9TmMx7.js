(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();function dy(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Xg={exports:{}},Dc={},qg={exports:{}},ht={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var To=Symbol.for("react.element"),fy=Symbol.for("react.portal"),hy=Symbol.for("react.fragment"),py=Symbol.for("react.strict_mode"),my=Symbol.for("react.profiler"),gy=Symbol.for("react.provider"),xy=Symbol.for("react.context"),vy=Symbol.for("react.forward_ref"),yy=Symbol.for("react.suspense"),_y=Symbol.for("react.memo"),Sy=Symbol.for("react.lazy"),Np=Symbol.iterator;function My(t){return t===null||typeof t!="object"?null:(t=Np&&t[Np]||t["@@iterator"],typeof t=="function"?t:null)}var $g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Yg=Object.assign,Kg={};function ca(t,e,n){this.props=t,this.context=e,this.refs=Kg,this.updater=n||$g}ca.prototype.isReactComponent={};ca.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ca.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Qg(){}Qg.prototype=ca.prototype;function Xf(t,e,n){this.props=t,this.context=e,this.refs=Kg,this.updater=n||$g}var qf=Xf.prototype=new Qg;qf.constructor=Xf;Yg(qf,ca.prototype);qf.isPureReactComponent=!0;var Pp=Array.isArray,Zg=Object.prototype.hasOwnProperty,$f={current:null},Jg={key:!0,ref:!0,__self:!0,__source:!0};function e0(t,e,n){var i,s={},r=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(r=""+e.key),e)Zg.call(e,i)&&!Jg.hasOwnProperty(i)&&(s[i]=e[i]);var l=arguments.length-2;if(l===1)s.children=n;else if(1<l){for(var c=Array(l),u=0;u<l;u++)c[u]=arguments[u+2];s.children=c}if(t&&t.defaultProps)for(i in l=t.defaultProps,l)s[i]===void 0&&(s[i]=l[i]);return{$$typeof:To,type:t,key:r,ref:o,props:s,_owner:$f.current}}function Ey(t,e){return{$$typeof:To,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Yf(t){return typeof t=="object"&&t!==null&&t.$$typeof===To}function wy(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Lp=/\/+/g;function iu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?wy(""+t.key):e.toString(36)}function Ll(t,e,n,i,s){var r=typeof t;(r==="undefined"||r==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(r){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case To:case fy:o=!0}}if(o)return o=t,s=s(o),t=i===""?"."+iu(o,0):i,Pp(s)?(n="",t!=null&&(n=t.replace(Lp,"$&/")+"/"),Ll(s,e,n,"",function(u){return u})):s!=null&&(Yf(s)&&(s=Ey(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(Lp,"$&/")+"/")+t)),e.push(s)),1;if(o=0,i=i===""?".":i+":",Pp(t))for(var l=0;l<t.length;l++){r=t[l];var c=i+iu(r,l);o+=Ll(r,e,n,c,s)}else if(c=My(t),typeof c=="function")for(t=c.call(t),l=0;!(r=t.next()).done;)r=r.value,c=i+iu(r,l++),o+=Ll(r,e,n,c,s);else if(r==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Ho(t,e,n){if(t==null)return t;var i=[],s=0;return Ll(t,i,"","",function(r){return e.call(n,r,s++)}),i}function Ty(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var An={current:null},Il={transition:null},by={ReactCurrentDispatcher:An,ReactCurrentBatchConfig:Il,ReactCurrentOwner:$f};function t0(){throw Error("act(...) is not supported in production builds of React.")}ht.Children={map:Ho,forEach:function(t,e,n){Ho(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Ho(t,function(){e++}),e},toArray:function(t){return Ho(t,function(e){return e})||[]},only:function(t){if(!Yf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ht.Component=ca;ht.Fragment=hy;ht.Profiler=my;ht.PureComponent=Xf;ht.StrictMode=py;ht.Suspense=yy;ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=by;ht.act=t0;ht.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Yg({},t.props),s=t.key,r=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(r=e.ref,o=$f.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var l=t.type.defaultProps;for(c in e)Zg.call(e,c)&&!Jg.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&l!==void 0?l[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){l=Array(c);for(var u=0;u<c;u++)l[u]=arguments[u+2];i.children=l}return{$$typeof:To,type:t.type,key:s,ref:r,props:i,_owner:o}};ht.createContext=function(t){return t={$$typeof:xy,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:gy,_context:t},t.Consumer=t};ht.createElement=e0;ht.createFactory=function(t){var e=e0.bind(null,t);return e.type=t,e};ht.createRef=function(){return{current:null}};ht.forwardRef=function(t){return{$$typeof:vy,render:t}};ht.isValidElement=Yf;ht.lazy=function(t){return{$$typeof:Sy,_payload:{_status:-1,_result:t},_init:Ty}};ht.memo=function(t,e){return{$$typeof:_y,type:t,compare:e===void 0?null:e}};ht.startTransition=function(t){var e=Il.transition;Il.transition={};try{t()}finally{Il.transition=e}};ht.unstable_act=t0;ht.useCallback=function(t,e){return An.current.useCallback(t,e)};ht.useContext=function(t){return An.current.useContext(t)};ht.useDebugValue=function(){};ht.useDeferredValue=function(t){return An.current.useDeferredValue(t)};ht.useEffect=function(t,e){return An.current.useEffect(t,e)};ht.useId=function(){return An.current.useId()};ht.useImperativeHandle=function(t,e,n){return An.current.useImperativeHandle(t,e,n)};ht.useInsertionEffect=function(t,e){return An.current.useInsertionEffect(t,e)};ht.useLayoutEffect=function(t,e){return An.current.useLayoutEffect(t,e)};ht.useMemo=function(t,e){return An.current.useMemo(t,e)};ht.useReducer=function(t,e,n){return An.current.useReducer(t,e,n)};ht.useRef=function(t){return An.current.useRef(t)};ht.useState=function(t){return An.current.useState(t)};ht.useSyncExternalStore=function(t,e,n){return An.current.useSyncExternalStore(t,e,n)};ht.useTransition=function(){return An.current.useTransition()};ht.version="18.3.1";qg.exports=ht;var Y=qg.exports;const Ay=dy(Y);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cy=Y,Ry=Symbol.for("react.element"),Ny=Symbol.for("react.fragment"),Py=Object.prototype.hasOwnProperty,Ly=Cy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Iy={key:!0,ref:!0,__self:!0,__source:!0};function n0(t,e,n){var i,s={},r=null,o=null;n!==void 0&&(r=""+n),e.key!==void 0&&(r=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Py.call(e,i)&&!Iy.hasOwnProperty(i)&&(s[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)s[i]===void 0&&(s[i]=e[i]);return{$$typeof:Ry,type:t,key:r,ref:o,props:s,_owner:Ly.current}}Dc.Fragment=Ny;Dc.jsx=n0;Dc.jsxs=n0;Xg.exports=Dc;var a=Xg.exports,ad={},i0={exports:{}},Xn={},s0={exports:{}},r0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,V){var q=H.length;H.push(V);e:for(;0<q;){var ne=q-1>>>1,pe=H[ne];if(0<s(pe,V))H[ne]=V,H[q]=pe,q=ne;else break e}}function n(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var V=H[0],q=H.pop();if(q!==V){H[0]=q;e:for(var ne=0,pe=H.length,Ie=pe>>>1;ne<Ie;){var J=2*(ne+1)-1,xe=H[J],ce=J+1,ke=H[ce];if(0>s(xe,q))ce<pe&&0>s(ke,xe)?(H[ne]=ke,H[ce]=q,ne=ce):(H[ne]=xe,H[J]=q,ne=J);else if(ce<pe&&0>s(ke,q))H[ne]=ke,H[ce]=q,ne=ce;else break e}}return V}function s(H,V){var q=H.sortIndex-V.sortIndex;return q!==0?q:H.id-V.id}if(typeof performance=="object"&&typeof performance.now=="function"){var r=performance;t.unstable_now=function(){return r.now()}}else{var o=Date,l=o.now();t.unstable_now=function(){return o.now()-l}}var c=[],u=[],h=1,m=null,d=3,p=!1,y=!1,_=!1,x=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(H){for(var V=n(u);V!==null;){if(V.callback===null)i(u);else if(V.startTime<=H)i(u),V.sortIndex=V.expirationTime,e(c,V);else break;V=n(u)}}function S(H){if(_=!1,M(H),!y)if(n(c)!==null)y=!0,z(b);else{var V=n(u);V!==null&&U(S,V.startTime-H)}}function b(H,V){y=!1,_&&(_=!1,f(E),E=-1),p=!0;var q=d;try{for(M(V),m=n(c);m!==null&&(!(m.expirationTime>V)||H&&!L());){var ne=m.callback;if(typeof ne=="function"){m.callback=null,d=m.priorityLevel;var pe=ne(m.expirationTime<=V);V=t.unstable_now(),typeof pe=="function"?m.callback=pe:m===n(c)&&i(c),M(V)}else i(c);m=n(c)}if(m!==null)var Ie=!0;else{var J=n(u);J!==null&&U(S,J.startTime-V),Ie=!1}return Ie}finally{m=null,d=q,p=!1}}var C=!1,v=null,E=-1,N=5,R=-1;function L(){return!(t.unstable_now()-R<N)}function k(){if(v!==null){var H=t.unstable_now();R=H;var V=!0;try{V=v(!0,H)}finally{V?O():(C=!1,v=null)}}else C=!1}var O;if(typeof g=="function")O=function(){g(k)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,I=P.port2;P.port1.onmessage=k,O=function(){I.postMessage(null)}}else O=function(){x(k,0)};function z(H){v=H,C||(C=!0,O())}function U(H,V){E=x(function(){H(t.unstable_now())},V)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){y||p||(y=!0,z(b))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(H){switch(d){case 1:case 2:case 3:var V=3;break;default:V=d}var q=d;d=V;try{return H()}finally{d=q}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,V){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var q=d;d=H;try{return V()}finally{d=q}},t.unstable_scheduleCallback=function(H,V,q){var ne=t.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?ne+q:ne):q=ne,H){case 1:var pe=-1;break;case 2:pe=250;break;case 5:pe=1073741823;break;case 4:pe=1e4;break;default:pe=5e3}return pe=q+pe,H={id:h++,callback:V,priorityLevel:H,startTime:q,expirationTime:pe,sortIndex:-1},q>ne?(H.sortIndex=q,e(u,H),n(c)===null&&H===n(u)&&(_?(f(E),E=-1):_=!0,U(S,q-ne))):(H.sortIndex=pe,e(c,H),y||p||(y=!0,z(b))),H},t.unstable_shouldYield=L,t.unstable_wrapCallback=function(H){var V=d;return function(){var q=d;d=V;try{return H.apply(this,arguments)}finally{d=q}}}})(r0);s0.exports=r0;var Dy=s0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ky=Y,Wn=Dy;function ye(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var a0=new Set,eo={};function ar(t,e){Kr(t,e),Kr(t+"Capture",e)}function Kr(t,e){for(eo[t]=e,t=0;t<e.length;t++)a0.add(e[t])}var Zi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),od=Object.prototype.hasOwnProperty,Uy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ip={},Dp={};function Fy(t){return od.call(Dp,t)?!0:od.call(Ip,t)?!1:Uy.test(t)?Dp[t]=!0:(Ip[t]=!0,!1)}function Oy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function zy(t,e,n,i){if(e===null||typeof e>"u"||Oy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Cn(t,e,n,i,s,r,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=r,this.removeEmptyString=o}var fn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){fn[t]=new Cn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];fn[e]=new Cn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){fn[t]=new Cn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){fn[t]=new Cn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){fn[t]=new Cn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){fn[t]=new Cn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){fn[t]=new Cn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){fn[t]=new Cn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){fn[t]=new Cn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Kf=/[\-:]([a-z])/g;function Qf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Kf,Qf);fn[e]=new Cn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Kf,Qf);fn[e]=new Cn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Kf,Qf);fn[e]=new Cn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){fn[t]=new Cn(t,1,!1,t.toLowerCase(),null,!1,!1)});fn.xlinkHref=new Cn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){fn[t]=new Cn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Zf(t,e,n,i){var s=fn.hasOwnProperty(e)?fn[e]:null;(s!==null?s.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(zy(e,n,s,i)&&(n=null),i||s===null?Fy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,i=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var ns=ky.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Vo=Symbol.for("react.element"),Nr=Symbol.for("react.portal"),Pr=Symbol.for("react.fragment"),Jf=Symbol.for("react.strict_mode"),ld=Symbol.for("react.profiler"),o0=Symbol.for("react.provider"),l0=Symbol.for("react.context"),eh=Symbol.for("react.forward_ref"),cd=Symbol.for("react.suspense"),ud=Symbol.for("react.suspense_list"),th=Symbol.for("react.memo"),fs=Symbol.for("react.lazy"),c0=Symbol.for("react.offscreen"),kp=Symbol.iterator;function Sa(t){return t===null||typeof t!="object"?null:(t=kp&&t[kp]||t["@@iterator"],typeof t=="function"?t:null)}var Gt=Object.assign,su;function Ua(t){if(su===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);su=e&&e[1]||""}return`
`+su+t}var ru=!1;function au(t,e){if(!t||ru)return"";ru=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var s=u.stack.split(`
`),r=i.stack.split(`
`),o=s.length-1,l=r.length-1;1<=o&&0<=l&&s[o]!==r[l];)l--;for(;1<=o&&0<=l;o--,l--)if(s[o]!==r[l]){if(o!==1||l!==1)do if(o--,l--,0>l||s[o]!==r[l]){var c=`
`+s[o].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=o&&0<=l);break}}}finally{ru=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Ua(t):""}function By(t){switch(t.tag){case 5:return Ua(t.type);case 16:return Ua("Lazy");case 13:return Ua("Suspense");case 19:return Ua("SuspenseList");case 0:case 2:case 15:return t=au(t.type,!1),t;case 11:return t=au(t.type.render,!1),t;case 1:return t=au(t.type,!0),t;default:return""}}function dd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Pr:return"Fragment";case Nr:return"Portal";case ld:return"Profiler";case Jf:return"StrictMode";case cd:return"Suspense";case ud:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case l0:return(t.displayName||"Context")+".Consumer";case o0:return(t._context.displayName||"Context")+".Provider";case eh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case th:return e=t.displayName||null,e!==null?e:dd(t.type)||"Memo";case fs:e=t._payload,t=t._init;try{return dd(t(e))}catch{}}return null}function jy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return dd(e);case 8:return e===Jf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Ns(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function u0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Gy(t){var e=u0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,r=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){i=""+o,r.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Wo(t){t._valueTracker||(t._valueTracker=Gy(t))}function d0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=u0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Ql(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function fd(t,e){var n=e.checked;return Gt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Up(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Ns(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function f0(t,e){e=e.checked,e!=null&&Zf(t,"checked",e,!1)}function hd(t,e){f0(t,e);var n=Ns(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?pd(t,e.type,n):e.hasOwnProperty("defaultValue")&&pd(t,e.type,Ns(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Fp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function pd(t,e,n){(e!=="number"||Ql(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Fa=Array.isArray;function Gr(t,e,n,i){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Ns(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,i&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function md(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ye(91));return Gt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Op(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ye(92));if(Fa(n)){if(1<n.length)throw Error(ye(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Ns(n)}}function h0(t,e){var n=Ns(e.value),i=Ns(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function zp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function p0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function gd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?p0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Xo,m0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Xo=Xo||document.createElement("div"),Xo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Xo.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function to(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ha={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Hy=["Webkit","ms","Moz","O"];Object.keys(Ha).forEach(function(t){Hy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ha[e]=Ha[t]})});function g0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ha.hasOwnProperty(t)&&Ha[t]?(""+e).trim():e+"px"}function x0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,s=g0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,s):t[n]=s}}var Vy=Gt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function xd(t,e){if(e){if(Vy[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ye(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ye(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ye(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ye(62))}}function vd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var yd=null;function nh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var _d=null,Hr=null,Vr=null;function Bp(t){if(t=Co(t)){if(typeof _d!="function")throw Error(ye(280));var e=t.stateNode;e&&(e=zc(e),_d(t.stateNode,t.type,e))}}function v0(t){Hr?Vr?Vr.push(t):Vr=[t]:Hr=t}function y0(){if(Hr){var t=Hr,e=Vr;if(Vr=Hr=null,Bp(t),e)for(t=0;t<e.length;t++)Bp(e[t])}}function _0(t,e){return t(e)}function S0(){}var ou=!1;function M0(t,e,n){if(ou)return t(e,n);ou=!0;try{return _0(t,e,n)}finally{ou=!1,(Hr!==null||Vr!==null)&&(S0(),y0())}}function no(t,e){var n=t.stateNode;if(n===null)return null;var i=zc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ye(231,e,typeof n));return n}var Sd=!1;if(Zi)try{var Ma={};Object.defineProperty(Ma,"passive",{get:function(){Sd=!0}}),window.addEventListener("test",Ma,Ma),window.removeEventListener("test",Ma,Ma)}catch{Sd=!1}function Wy(t,e,n,i,s,r,o,l,c){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(h){this.onError(h)}}var Va=!1,Zl=null,Jl=!1,Md=null,Xy={onError:function(t){Va=!0,Zl=t}};function qy(t,e,n,i,s,r,o,l,c){Va=!1,Zl=null,Wy.apply(Xy,arguments)}function $y(t,e,n,i,s,r,o,l,c){if(qy.apply(this,arguments),Va){if(Va){var u=Zl;Va=!1,Zl=null}else throw Error(ye(198));Jl||(Jl=!0,Md=u)}}function or(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function E0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function jp(t){if(or(t)!==t)throw Error(ye(188))}function Yy(t){var e=t.alternate;if(!e){if(e=or(t),e===null)throw Error(ye(188));return e!==t?null:t}for(var n=t,i=e;;){var s=n.return;if(s===null)break;var r=s.alternate;if(r===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===r.child){for(r=s.child;r;){if(r===n)return jp(s),t;if(r===i)return jp(s),e;r=r.sibling}throw Error(ye(188))}if(n.return!==i.return)n=s,i=r;else{for(var o=!1,l=s.child;l;){if(l===n){o=!0,n=s,i=r;break}if(l===i){o=!0,i=s,n=r;break}l=l.sibling}if(!o){for(l=r.child;l;){if(l===n){o=!0,n=r,i=s;break}if(l===i){o=!0,i=r,n=s;break}l=l.sibling}if(!o)throw Error(ye(189))}}if(n.alternate!==i)throw Error(ye(190))}if(n.tag!==3)throw Error(ye(188));return n.stateNode.current===n?t:e}function w0(t){return t=Yy(t),t!==null?T0(t):null}function T0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=T0(t);if(e!==null)return e;t=t.sibling}return null}var b0=Wn.unstable_scheduleCallback,Gp=Wn.unstable_cancelCallback,Ky=Wn.unstable_shouldYield,Qy=Wn.unstable_requestPaint,Xt=Wn.unstable_now,Zy=Wn.unstable_getCurrentPriorityLevel,ih=Wn.unstable_ImmediatePriority,A0=Wn.unstable_UserBlockingPriority,ec=Wn.unstable_NormalPriority,Jy=Wn.unstable_LowPriority,C0=Wn.unstable_IdlePriority,kc=null,Ni=null;function e1(t){if(Ni&&typeof Ni.onCommitFiberRoot=="function")try{Ni.onCommitFiberRoot(kc,t,void 0,(t.current.flags&128)===128)}catch{}}var gi=Math.clz32?Math.clz32:i1,t1=Math.log,n1=Math.LN2;function i1(t){return t>>>=0,t===0?32:31-(t1(t)/n1|0)|0}var qo=64,$o=4194304;function Oa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function tc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes,o=n&268435455;if(o!==0){var l=o&~s;l!==0?i=Oa(l):(r&=o,r!==0&&(i=Oa(r)))}else o=n&~s,o!==0?i=Oa(o):r!==0&&(i=Oa(r));if(i===0)return 0;if(e!==0&&e!==i&&!(e&s)&&(s=i&-i,r=e&-e,s>=r||s===16&&(r&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-gi(e),s=1<<n,i|=t[n],e&=~s;return i}function s1(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function r1(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,s=t.expirationTimes,r=t.pendingLanes;0<r;){var o=31-gi(r),l=1<<o,c=s[o];c===-1?(!(l&n)||l&i)&&(s[o]=s1(l,e)):c<=e&&(t.expiredLanes|=l),r&=~l}}function Ed(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function R0(){var t=qo;return qo<<=1,!(qo&4194240)&&(qo=64),t}function lu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function bo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-gi(e),t[e]=n}function a1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-gi(n),r=1<<s;e[s]=0,i[s]=-1,t[s]=-1,n&=~r}}function sh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-gi(n),s=1<<i;s&e|t[i]&e&&(t[i]|=e),n&=~s}}var bt=0;function N0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var P0,rh,L0,I0,D0,wd=!1,Yo=[],Ms=null,Es=null,ws=null,io=new Map,so=new Map,ms=[],o1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Hp(t,e){switch(t){case"focusin":case"focusout":Ms=null;break;case"dragenter":case"dragleave":Es=null;break;case"mouseover":case"mouseout":ws=null;break;case"pointerover":case"pointerout":io.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":so.delete(e.pointerId)}}function Ea(t,e,n,i,s,r){return t===null||t.nativeEvent!==r?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:r,targetContainers:[s]},e!==null&&(e=Co(e),e!==null&&rh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function l1(t,e,n,i,s){switch(e){case"focusin":return Ms=Ea(Ms,t,e,n,i,s),!0;case"dragenter":return Es=Ea(Es,t,e,n,i,s),!0;case"mouseover":return ws=Ea(ws,t,e,n,i,s),!0;case"pointerover":var r=s.pointerId;return io.set(r,Ea(io.get(r)||null,t,e,n,i,s)),!0;case"gotpointercapture":return r=s.pointerId,so.set(r,Ea(so.get(r)||null,t,e,n,i,s)),!0}return!1}function k0(t){var e=Ws(t.target);if(e!==null){var n=or(e);if(n!==null){if(e=n.tag,e===13){if(e=E0(n),e!==null){t.blockedOn=e,D0(t.priority,function(){L0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Dl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Td(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);yd=i,n.target.dispatchEvent(i),yd=null}else return e=Co(n),e!==null&&rh(e),t.blockedOn=n,!1;e.shift()}return!0}function Vp(t,e,n){Dl(t)&&n.delete(e)}function c1(){wd=!1,Ms!==null&&Dl(Ms)&&(Ms=null),Es!==null&&Dl(Es)&&(Es=null),ws!==null&&Dl(ws)&&(ws=null),io.forEach(Vp),so.forEach(Vp)}function wa(t,e){t.blockedOn===e&&(t.blockedOn=null,wd||(wd=!0,Wn.unstable_scheduleCallback(Wn.unstable_NormalPriority,c1)))}function ro(t){function e(s){return wa(s,t)}if(0<Yo.length){wa(Yo[0],t);for(var n=1;n<Yo.length;n++){var i=Yo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ms!==null&&wa(Ms,t),Es!==null&&wa(Es,t),ws!==null&&wa(ws,t),io.forEach(e),so.forEach(e),n=0;n<ms.length;n++)i=ms[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<ms.length&&(n=ms[0],n.blockedOn===null);)k0(n),n.blockedOn===null&&ms.shift()}var Wr=ns.ReactCurrentBatchConfig,nc=!0;function u1(t,e,n,i){var s=bt,r=Wr.transition;Wr.transition=null;try{bt=1,ah(t,e,n,i)}finally{bt=s,Wr.transition=r}}function d1(t,e,n,i){var s=bt,r=Wr.transition;Wr.transition=null;try{bt=4,ah(t,e,n,i)}finally{bt=s,Wr.transition=r}}function ah(t,e,n,i){if(nc){var s=Td(t,e,n,i);if(s===null)vu(t,e,i,ic,n),Hp(t,i);else if(l1(s,t,e,n,i))i.stopPropagation();else if(Hp(t,i),e&4&&-1<o1.indexOf(t)){for(;s!==null;){var r=Co(s);if(r!==null&&P0(r),r=Td(t,e,n,i),r===null&&vu(t,e,i,ic,n),r===s)break;s=r}s!==null&&i.stopPropagation()}else vu(t,e,i,null,n)}}var ic=null;function Td(t,e,n,i){if(ic=null,t=nh(i),t=Ws(t),t!==null)if(e=or(t),e===null)t=null;else if(n=e.tag,n===13){if(t=E0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return ic=t,null}function U0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Zy()){case ih:return 1;case A0:return 4;case ec:case Jy:return 16;case C0:return 536870912;default:return 16}default:return 16}}var vs=null,oh=null,kl=null;function F0(){if(kl)return kl;var t,e=oh,n=e.length,i,s="value"in vs?vs.value:vs.textContent,r=s.length;for(t=0;t<n&&e[t]===s[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===s[r-i];i++);return kl=s.slice(t,1<i?1-i:void 0)}function Ul(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ko(){return!0}function Wp(){return!1}function qn(t){function e(n,i,s,r,o){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=r,this.target=o,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(r):r[l]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Ko:Wp,this.isPropagationStopped=Wp,this}return Gt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ko)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ko)},persist:function(){},isPersistent:Ko}),e}var ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},lh=qn(ua),Ao=Gt({},ua,{view:0,detail:0}),f1=qn(Ao),cu,uu,Ta,Uc=Gt({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ch,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ta&&(Ta&&t.type==="mousemove"?(cu=t.screenX-Ta.screenX,uu=t.screenY-Ta.screenY):uu=cu=0,Ta=t),cu)},movementY:function(t){return"movementY"in t?t.movementY:uu}}),Xp=qn(Uc),h1=Gt({},Uc,{dataTransfer:0}),p1=qn(h1),m1=Gt({},Ao,{relatedTarget:0}),du=qn(m1),g1=Gt({},ua,{animationName:0,elapsedTime:0,pseudoElement:0}),x1=qn(g1),v1=Gt({},ua,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),y1=qn(v1),_1=Gt({},ua,{data:0}),qp=qn(_1),S1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},M1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},E1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function w1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=E1[t])?!!e[t]:!1}function ch(){return w1}var T1=Gt({},Ao,{key:function(t){if(t.key){var e=S1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ul(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?M1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ch,charCode:function(t){return t.type==="keypress"?Ul(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ul(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),b1=qn(T1),A1=Gt({},Uc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$p=qn(A1),C1=Gt({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ch}),R1=qn(C1),N1=Gt({},ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),P1=qn(N1),L1=Gt({},Uc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),I1=qn(L1),D1=[9,13,27,32],uh=Zi&&"CompositionEvent"in window,Wa=null;Zi&&"documentMode"in document&&(Wa=document.documentMode);var k1=Zi&&"TextEvent"in window&&!Wa,O0=Zi&&(!uh||Wa&&8<Wa&&11>=Wa),Yp=" ",Kp=!1;function z0(t,e){switch(t){case"keyup":return D1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function B0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Lr=!1;function U1(t,e){switch(t){case"compositionend":return B0(e);case"keypress":return e.which!==32?null:(Kp=!0,Yp);case"textInput":return t=e.data,t===Yp&&Kp?null:t;default:return null}}function F1(t,e){if(Lr)return t==="compositionend"||!uh&&z0(t,e)?(t=F0(),kl=oh=vs=null,Lr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return O0&&e.locale!=="ko"?null:e.data;default:return null}}var O1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!O1[t.type]:e==="textarea"}function j0(t,e,n,i){v0(i),e=sc(e,"onChange"),0<e.length&&(n=new lh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Xa=null,ao=null;function z1(t){Z0(t,0)}function Fc(t){var e=kr(t);if(d0(e))return t}function B1(t,e){if(t==="change")return e}var G0=!1;if(Zi){var fu;if(Zi){var hu="oninput"in document;if(!hu){var Zp=document.createElement("div");Zp.setAttribute("oninput","return;"),hu=typeof Zp.oninput=="function"}fu=hu}else fu=!1;G0=fu&&(!document.documentMode||9<document.documentMode)}function Jp(){Xa&&(Xa.detachEvent("onpropertychange",H0),ao=Xa=null)}function H0(t){if(t.propertyName==="value"&&Fc(ao)){var e=[];j0(e,ao,t,nh(t)),M0(z1,e)}}function j1(t,e,n){t==="focusin"?(Jp(),Xa=e,ao=n,Xa.attachEvent("onpropertychange",H0)):t==="focusout"&&Jp()}function G1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Fc(ao)}function H1(t,e){if(t==="click")return Fc(e)}function V1(t,e){if(t==="input"||t==="change")return Fc(e)}function W1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var vi=typeof Object.is=="function"?Object.is:W1;function oo(t,e){if(vi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!od.call(e,s)||!vi(t[s],e[s]))return!1}return!0}function em(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function tm(t,e){var n=em(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=em(n)}}function V0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?V0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function W0(){for(var t=window,e=Ql();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Ql(t.document)}return e}function dh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function X1(t){var e=W0(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&V0(n.ownerDocument.documentElement,n)){if(i!==null&&dh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,r=Math.min(i.start,s);i=i.end===void 0?r:Math.min(i.end,s),!t.extend&&r>i&&(s=i,i=r,r=s),s=tm(n,r);var o=tm(n,i);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),r>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var q1=Zi&&"documentMode"in document&&11>=document.documentMode,Ir=null,bd=null,qa=null,Ad=!1;function nm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ad||Ir==null||Ir!==Ql(i)||(i=Ir,"selectionStart"in i&&dh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),qa&&oo(qa,i)||(qa=i,i=sc(bd,"onSelect"),0<i.length&&(e=new lh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ir)))}function Qo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Dr={animationend:Qo("Animation","AnimationEnd"),animationiteration:Qo("Animation","AnimationIteration"),animationstart:Qo("Animation","AnimationStart"),transitionend:Qo("Transition","TransitionEnd")},pu={},X0={};Zi&&(X0=document.createElement("div").style,"AnimationEvent"in window||(delete Dr.animationend.animation,delete Dr.animationiteration.animation,delete Dr.animationstart.animation),"TransitionEvent"in window||delete Dr.transitionend.transition);function Oc(t){if(pu[t])return pu[t];if(!Dr[t])return t;var e=Dr[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in X0)return pu[t]=e[n];return t}var q0=Oc("animationend"),$0=Oc("animationiteration"),Y0=Oc("animationstart"),K0=Oc("transitionend"),Q0=new Map,im="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ks(t,e){Q0.set(t,e),ar(e,[t])}for(var mu=0;mu<im.length;mu++){var gu=im[mu],$1=gu.toLowerCase(),Y1=gu[0].toUpperCase()+gu.slice(1);ks($1,"on"+Y1)}ks(q0,"onAnimationEnd");ks($0,"onAnimationIteration");ks(Y0,"onAnimationStart");ks("dblclick","onDoubleClick");ks("focusin","onFocus");ks("focusout","onBlur");ks(K0,"onTransitionEnd");Kr("onMouseEnter",["mouseout","mouseover"]);Kr("onMouseLeave",["mouseout","mouseover"]);Kr("onPointerEnter",["pointerout","pointerover"]);Kr("onPointerLeave",["pointerout","pointerover"]);ar("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ar("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ar("onBeforeInput",["compositionend","keypress","textInput","paste"]);ar("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ar("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ar("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var za="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),K1=new Set("cancel close invalid load scroll toggle".split(" ").concat(za));function sm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,$y(i,e,void 0,t),t.currentTarget=null}function Z0(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],s=i.event;i=i.listeners;e:{var r=void 0;if(e)for(var o=i.length-1;0<=o;o--){var l=i[o],c=l.instance,u=l.currentTarget;if(l=l.listener,c!==r&&s.isPropagationStopped())break e;sm(s,l,u),r=c}else for(o=0;o<i.length;o++){if(l=i[o],c=l.instance,u=l.currentTarget,l=l.listener,c!==r&&s.isPropagationStopped())break e;sm(s,l,u),r=c}}}if(Jl)throw t=Md,Jl=!1,Md=null,t}function Lt(t,e){var n=e[Ld];n===void 0&&(n=e[Ld]=new Set);var i=t+"__bubble";n.has(i)||(J0(e,t,2,!1),n.add(i))}function xu(t,e,n){var i=0;e&&(i|=4),J0(n,t,i,e)}var Zo="_reactListening"+Math.random().toString(36).slice(2);function lo(t){if(!t[Zo]){t[Zo]=!0,a0.forEach(function(n){n!=="selectionchange"&&(K1.has(n)||xu(n,!1,t),xu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Zo]||(e[Zo]=!0,xu("selectionchange",!1,e))}}function J0(t,e,n,i){switch(U0(e)){case 1:var s=u1;break;case 4:s=d1;break;default:s=ah}n=s.bind(null,e,n,t),s=void 0,!Sd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),i?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function vu(t,e,n,i,s){var r=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var l=i.stateNode.containerInfo;if(l===s||l.nodeType===8&&l.parentNode===s)break;if(o===4)for(o=i.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===s||c.nodeType===8&&c.parentNode===s))return;o=o.return}for(;l!==null;){if(o=Ws(l),o===null)return;if(c=o.tag,c===5||c===6){i=r=o;continue e}l=l.parentNode}}i=i.return}M0(function(){var u=r,h=nh(n),m=[];e:{var d=Q0.get(t);if(d!==void 0){var p=lh,y=t;switch(t){case"keypress":if(Ul(n)===0)break e;case"keydown":case"keyup":p=b1;break;case"focusin":y="focus",p=du;break;case"focusout":y="blur",p=du;break;case"beforeblur":case"afterblur":p=du;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Xp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=p1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=R1;break;case q0:case $0:case Y0:p=x1;break;case K0:p=P1;break;case"scroll":p=f1;break;case"wheel":p=I1;break;case"copy":case"cut":case"paste":p=y1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=$p}var _=(e&4)!==0,x=!_&&t==="scroll",f=_?d!==null?d+"Capture":null:d;_=[];for(var g=u,M;g!==null;){M=g;var S=M.stateNode;if(M.tag===5&&S!==null&&(M=S,f!==null&&(S=no(g,f),S!=null&&_.push(co(g,S,M)))),x)break;g=g.return}0<_.length&&(d=new p(d,y,null,n,h),m.push({event:d,listeners:_}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==yd&&(y=n.relatedTarget||n.fromElement)&&(Ws(y)||y[Ji]))break e;if((p||d)&&(d=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,p?(y=n.relatedTarget||n.toElement,p=u,y=y?Ws(y):null,y!==null&&(x=or(y),y!==x||y.tag!==5&&y.tag!==6)&&(y=null)):(p=null,y=u),p!==y)){if(_=Xp,S="onMouseLeave",f="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(_=$p,S="onPointerLeave",f="onPointerEnter",g="pointer"),x=p==null?d:kr(p),M=y==null?d:kr(y),d=new _(S,g+"leave",p,n,h),d.target=x,d.relatedTarget=M,S=null,Ws(h)===u&&(_=new _(f,g+"enter",y,n,h),_.target=M,_.relatedTarget=x,S=_),x=S,p&&y)t:{for(_=p,f=y,g=0,M=_;M;M=gr(M))g++;for(M=0,S=f;S;S=gr(S))M++;for(;0<g-M;)_=gr(_),g--;for(;0<M-g;)f=gr(f),M--;for(;g--;){if(_===f||f!==null&&_===f.alternate)break t;_=gr(_),f=gr(f)}_=null}else _=null;p!==null&&rm(m,d,p,_,!1),y!==null&&x!==null&&rm(m,x,y,_,!0)}}e:{if(d=u?kr(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var b=B1;else if(Qp(d))if(G0)b=V1;else{b=G1;var C=j1}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(b=H1);if(b&&(b=b(t,u))){j0(m,b,n,h);break e}C&&C(t,d,u),t==="focusout"&&(C=d._wrapperState)&&C.controlled&&d.type==="number"&&pd(d,"number",d.value)}switch(C=u?kr(u):window,t){case"focusin":(Qp(C)||C.contentEditable==="true")&&(Ir=C,bd=u,qa=null);break;case"focusout":qa=bd=Ir=null;break;case"mousedown":Ad=!0;break;case"contextmenu":case"mouseup":case"dragend":Ad=!1,nm(m,n,h);break;case"selectionchange":if(q1)break;case"keydown":case"keyup":nm(m,n,h)}var v;if(uh)e:{switch(t){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Lr?z0(t,n)&&(E="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(O0&&n.locale!=="ko"&&(Lr||E!=="onCompositionStart"?E==="onCompositionEnd"&&Lr&&(v=F0()):(vs=h,oh="value"in vs?vs.value:vs.textContent,Lr=!0)),C=sc(u,E),0<C.length&&(E=new qp(E,t,null,n,h),m.push({event:E,listeners:C}),v?E.data=v:(v=B0(n),v!==null&&(E.data=v)))),(v=k1?U1(t,n):F1(t,n))&&(u=sc(u,"onBeforeInput"),0<u.length&&(h=new qp("onBeforeInput","beforeinput",null,n,h),m.push({event:h,listeners:u}),h.data=v))}Z0(m,e)})}function co(t,e,n){return{instance:t,listener:e,currentTarget:n}}function sc(t,e){for(var n=e+"Capture",i=[];t!==null;){var s=t,r=s.stateNode;s.tag===5&&r!==null&&(s=r,r=no(t,n),r!=null&&i.unshift(co(t,r,s)),r=no(t,e),r!=null&&i.push(co(t,r,s))),t=t.return}return i}function gr(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function rm(t,e,n,i,s){for(var r=e._reactName,o=[];n!==null&&n!==i;){var l=n,c=l.alternate,u=l.stateNode;if(c!==null&&c===i)break;l.tag===5&&u!==null&&(l=u,s?(c=no(n,r),c!=null&&o.unshift(co(n,c,l))):s||(c=no(n,r),c!=null&&o.push(co(n,c,l)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var Q1=/\r\n?/g,Z1=/\u0000|\uFFFD/g;function am(t){return(typeof t=="string"?t:""+t).replace(Q1,`
`).replace(Z1,"")}function Jo(t,e,n){if(e=am(e),am(t)!==e&&n)throw Error(ye(425))}function rc(){}var Cd=null,Rd=null;function Nd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Pd=typeof setTimeout=="function"?setTimeout:void 0,J1=typeof clearTimeout=="function"?clearTimeout:void 0,om=typeof Promise=="function"?Promise:void 0,e_=typeof queueMicrotask=="function"?queueMicrotask:typeof om<"u"?function(t){return om.resolve(null).then(t).catch(t_)}:Pd;function t_(t){setTimeout(function(){throw t})}function yu(t,e){var n=e,i=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(i===0){t.removeChild(s),ro(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=s}while(n);ro(e)}function Ts(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function lm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var da=Math.random().toString(36).slice(2),Ai="__reactFiber$"+da,uo="__reactProps$"+da,Ji="__reactContainer$"+da,Ld="__reactEvents$"+da,n_="__reactListeners$"+da,i_="__reactHandles$"+da;function Ws(t){var e=t[Ai];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ji]||n[Ai]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=lm(t);t!==null;){if(n=t[Ai])return n;t=lm(t)}return e}t=n,n=t.parentNode}return null}function Co(t){return t=t[Ai]||t[Ji],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function kr(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ye(33))}function zc(t){return t[uo]||null}var Id=[],Ur=-1;function Us(t){return{current:t}}function It(t){0>Ur||(t.current=Id[Ur],Id[Ur]=null,Ur--)}function Nt(t,e){Ur++,Id[Ur]=t.current,t.current=e}var Ps={},yn=Us(Ps),Dn=Us(!1),Zs=Ps;function Qr(t,e){var n=t.type.contextTypes;if(!n)return Ps;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var s={},r;for(r in n)s[r]=e[r];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function kn(t){return t=t.childContextTypes,t!=null}function ac(){It(Dn),It(yn)}function cm(t,e,n){if(yn.current!==Ps)throw Error(ye(168));Nt(yn,e),Nt(Dn,n)}function ex(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var s in i)if(!(s in e))throw Error(ye(108,jy(t)||"Unknown",s));return Gt({},n,i)}function oc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ps,Zs=yn.current,Nt(yn,t),Nt(Dn,Dn.current),!0}function um(t,e,n){var i=t.stateNode;if(!i)throw Error(ye(169));n?(t=ex(t,e,Zs),i.__reactInternalMemoizedMergedChildContext=t,It(Dn),It(yn),Nt(yn,t)):It(Dn),Nt(Dn,n)}var Wi=null,Bc=!1,_u=!1;function tx(t){Wi===null?Wi=[t]:Wi.push(t)}function s_(t){Bc=!0,tx(t)}function Fs(){if(!_u&&Wi!==null){_u=!0;var t=0,e=bt;try{var n=Wi;for(bt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Wi=null,Bc=!1}catch(s){throw Wi!==null&&(Wi=Wi.slice(t+1)),b0(ih,Fs),s}finally{bt=e,_u=!1}}return null}var Fr=[],Or=0,lc=null,cc=0,Zn=[],Jn=0,Js=null,Xi=1,qi="";function Hs(t,e){Fr[Or++]=cc,Fr[Or++]=lc,lc=t,cc=e}function nx(t,e,n){Zn[Jn++]=Xi,Zn[Jn++]=qi,Zn[Jn++]=Js,Js=t;var i=Xi;t=qi;var s=32-gi(i)-1;i&=~(1<<s),n+=1;var r=32-gi(e)+s;if(30<r){var o=s-s%5;r=(i&(1<<o)-1).toString(32),i>>=o,s-=o,Xi=1<<32-gi(e)+s|n<<s|i,qi=r+t}else Xi=1<<r|n<<s|i,qi=t}function fh(t){t.return!==null&&(Hs(t,1),nx(t,1,0))}function hh(t){for(;t===lc;)lc=Fr[--Or],Fr[Or]=null,cc=Fr[--Or],Fr[Or]=null;for(;t===Js;)Js=Zn[--Jn],Zn[Jn]=null,qi=Zn[--Jn],Zn[Jn]=null,Xi=Zn[--Jn],Zn[Jn]=null}var Vn=null,Hn=null,Ut=!1,fi=null;function ix(t,e){var n=ei(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function dm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Vn=t,Hn=Ts(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Vn=t,Hn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Js!==null?{id:Xi,overflow:qi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ei(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Vn=t,Hn=null,!0):!1;default:return!1}}function Dd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function kd(t){if(Ut){var e=Hn;if(e){var n=e;if(!dm(t,e)){if(Dd(t))throw Error(ye(418));e=Ts(n.nextSibling);var i=Vn;e&&dm(t,e)?ix(i,n):(t.flags=t.flags&-4097|2,Ut=!1,Vn=t)}}else{if(Dd(t))throw Error(ye(418));t.flags=t.flags&-4097|2,Ut=!1,Vn=t}}}function fm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Vn=t}function el(t){if(t!==Vn)return!1;if(!Ut)return fm(t),Ut=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Nd(t.type,t.memoizedProps)),e&&(e=Hn)){if(Dd(t))throw sx(),Error(ye(418));for(;e;)ix(t,e),e=Ts(e.nextSibling)}if(fm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ye(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Hn=Ts(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Hn=null}}else Hn=Vn?Ts(t.stateNode.nextSibling):null;return!0}function sx(){for(var t=Hn;t;)t=Ts(t.nextSibling)}function Zr(){Hn=Vn=null,Ut=!1}function ph(t){fi===null?fi=[t]:fi.push(t)}var r_=ns.ReactCurrentBatchConfig;function ba(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ye(309));var i=n.stateNode}if(!i)throw Error(ye(147,t));var s=i,r=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===r?e.ref:(e=function(o){var l=s.refs;o===null?delete l[r]:l[r]=o},e._stringRef=r,e)}if(typeof t!="string")throw Error(ye(284));if(!n._owner)throw Error(ye(290,t))}return t}function tl(t,e){throw t=Object.prototype.toString.call(e),Error(ye(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function hm(t){var e=t._init;return e(t._payload)}function rx(t){function e(f,g){if(t){var M=f.deletions;M===null?(f.deletions=[g],f.flags|=16):M.push(g)}}function n(f,g){if(!t)return null;for(;g!==null;)e(f,g),g=g.sibling;return null}function i(f,g){for(f=new Map;g!==null;)g.key!==null?f.set(g.key,g):f.set(g.index,g),g=g.sibling;return f}function s(f,g){return f=Rs(f,g),f.index=0,f.sibling=null,f}function r(f,g,M){return f.index=M,t?(M=f.alternate,M!==null?(M=M.index,M<g?(f.flags|=2,g):M):(f.flags|=2,g)):(f.flags|=1048576,g)}function o(f){return t&&f.alternate===null&&(f.flags|=2),f}function l(f,g,M,S){return g===null||g.tag!==6?(g=Au(M,f.mode,S),g.return=f,g):(g=s(g,M),g.return=f,g)}function c(f,g,M,S){var b=M.type;return b===Pr?h(f,g,M.props.children,S,M.key):g!==null&&(g.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===fs&&hm(b)===g.type)?(S=s(g,M.props),S.ref=ba(f,g,M),S.return=f,S):(S=Hl(M.type,M.key,M.props,null,f.mode,S),S.ref=ba(f,g,M),S.return=f,S)}function u(f,g,M,S){return g===null||g.tag!==4||g.stateNode.containerInfo!==M.containerInfo||g.stateNode.implementation!==M.implementation?(g=Cu(M,f.mode,S),g.return=f,g):(g=s(g,M.children||[]),g.return=f,g)}function h(f,g,M,S,b){return g===null||g.tag!==7?(g=Ys(M,f.mode,S,b),g.return=f,g):(g=s(g,M),g.return=f,g)}function m(f,g,M){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Au(""+g,f.mode,M),g.return=f,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Vo:return M=Hl(g.type,g.key,g.props,null,f.mode,M),M.ref=ba(f,null,g),M.return=f,M;case Nr:return g=Cu(g,f.mode,M),g.return=f,g;case fs:var S=g._init;return m(f,S(g._payload),M)}if(Fa(g)||Sa(g))return g=Ys(g,f.mode,M,null),g.return=f,g;tl(f,g)}return null}function d(f,g,M,S){var b=g!==null?g.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return b!==null?null:l(f,g,""+M,S);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Vo:return M.key===b?c(f,g,M,S):null;case Nr:return M.key===b?u(f,g,M,S):null;case fs:return b=M._init,d(f,g,b(M._payload),S)}if(Fa(M)||Sa(M))return b!==null?null:h(f,g,M,S,null);tl(f,M)}return null}function p(f,g,M,S,b){if(typeof S=="string"&&S!==""||typeof S=="number")return f=f.get(M)||null,l(g,f,""+S,b);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Vo:return f=f.get(S.key===null?M:S.key)||null,c(g,f,S,b);case Nr:return f=f.get(S.key===null?M:S.key)||null,u(g,f,S,b);case fs:var C=S._init;return p(f,g,M,C(S._payload),b)}if(Fa(S)||Sa(S))return f=f.get(M)||null,h(g,f,S,b,null);tl(g,S)}return null}function y(f,g,M,S){for(var b=null,C=null,v=g,E=g=0,N=null;v!==null&&E<M.length;E++){v.index>E?(N=v,v=null):N=v.sibling;var R=d(f,v,M[E],S);if(R===null){v===null&&(v=N);break}t&&v&&R.alternate===null&&e(f,v),g=r(R,g,E),C===null?b=R:C.sibling=R,C=R,v=N}if(E===M.length)return n(f,v),Ut&&Hs(f,E),b;if(v===null){for(;E<M.length;E++)v=m(f,M[E],S),v!==null&&(g=r(v,g,E),C===null?b=v:C.sibling=v,C=v);return Ut&&Hs(f,E),b}for(v=i(f,v);E<M.length;E++)N=p(v,f,E,M[E],S),N!==null&&(t&&N.alternate!==null&&v.delete(N.key===null?E:N.key),g=r(N,g,E),C===null?b=N:C.sibling=N,C=N);return t&&v.forEach(function(L){return e(f,L)}),Ut&&Hs(f,E),b}function _(f,g,M,S){var b=Sa(M);if(typeof b!="function")throw Error(ye(150));if(M=b.call(M),M==null)throw Error(ye(151));for(var C=b=null,v=g,E=g=0,N=null,R=M.next();v!==null&&!R.done;E++,R=M.next()){v.index>E?(N=v,v=null):N=v.sibling;var L=d(f,v,R.value,S);if(L===null){v===null&&(v=N);break}t&&v&&L.alternate===null&&e(f,v),g=r(L,g,E),C===null?b=L:C.sibling=L,C=L,v=N}if(R.done)return n(f,v),Ut&&Hs(f,E),b;if(v===null){for(;!R.done;E++,R=M.next())R=m(f,R.value,S),R!==null&&(g=r(R,g,E),C===null?b=R:C.sibling=R,C=R);return Ut&&Hs(f,E),b}for(v=i(f,v);!R.done;E++,R=M.next())R=p(v,f,E,R.value,S),R!==null&&(t&&R.alternate!==null&&v.delete(R.key===null?E:R.key),g=r(R,g,E),C===null?b=R:C.sibling=R,C=R);return t&&v.forEach(function(k){return e(f,k)}),Ut&&Hs(f,E),b}function x(f,g,M,S){if(typeof M=="object"&&M!==null&&M.type===Pr&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case Vo:e:{for(var b=M.key,C=g;C!==null;){if(C.key===b){if(b=M.type,b===Pr){if(C.tag===7){n(f,C.sibling),g=s(C,M.props.children),g.return=f,f=g;break e}}else if(C.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===fs&&hm(b)===C.type){n(f,C.sibling),g=s(C,M.props),g.ref=ba(f,C,M),g.return=f,f=g;break e}n(f,C);break}else e(f,C);C=C.sibling}M.type===Pr?(g=Ys(M.props.children,f.mode,S,M.key),g.return=f,f=g):(S=Hl(M.type,M.key,M.props,null,f.mode,S),S.ref=ba(f,g,M),S.return=f,f=S)}return o(f);case Nr:e:{for(C=M.key;g!==null;){if(g.key===C)if(g.tag===4&&g.stateNode.containerInfo===M.containerInfo&&g.stateNode.implementation===M.implementation){n(f,g.sibling),g=s(g,M.children||[]),g.return=f,f=g;break e}else{n(f,g);break}else e(f,g);g=g.sibling}g=Cu(M,f.mode,S),g.return=f,f=g}return o(f);case fs:return C=M._init,x(f,g,C(M._payload),S)}if(Fa(M))return y(f,g,M,S);if(Sa(M))return _(f,g,M,S);tl(f,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,g!==null&&g.tag===6?(n(f,g.sibling),g=s(g,M),g.return=f,f=g):(n(f,g),g=Au(M,f.mode,S),g.return=f,f=g),o(f)):n(f,g)}return x}var Jr=rx(!0),ax=rx(!1),uc=Us(null),dc=null,zr=null,mh=null;function gh(){mh=zr=dc=null}function xh(t){var e=uc.current;It(uc),t._currentValue=e}function Ud(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Xr(t,e){dc=t,mh=zr=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Ln=!0),t.firstContext=null)}function ni(t){var e=t._currentValue;if(mh!==t)if(t={context:t,memoizedValue:e,next:null},zr===null){if(dc===null)throw Error(ye(308));zr=t,dc.dependencies={lanes:0,firstContext:t}}else zr=zr.next=t;return e}var Xs=null;function vh(t){Xs===null?Xs=[t]:Xs.push(t)}function ox(t,e,n,i){var s=e.interleaved;return s===null?(n.next=n,vh(e)):(n.next=s.next,s.next=n),e.interleaved=n,es(t,i)}function es(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var hs=!1;function yh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function lx(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Yi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function bs(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,_t&2){var s=i.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),i.pending=e,es(t,n)}return s=i.interleaved,s===null?(e.next=e,vh(i)):(e.next=s.next,s.next=e),i.interleaved=e,es(t,n)}function Fl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,sh(t,n)}}function pm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};r===null?s=r=o:r=r.next=o,n=n.next}while(n!==null);r===null?s=r=e:r=r.next=e}else s=r=e;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:r,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function fc(t,e,n,i){var s=t.updateQueue;hs=!1;var r=s.firstBaseUpdate,o=s.lastBaseUpdate,l=s.shared.pending;if(l!==null){s.shared.pending=null;var c=l,u=c.next;c.next=null,o===null?r=u:o.next=u,o=c;var h=t.alternate;h!==null&&(h=h.updateQueue,l=h.lastBaseUpdate,l!==o&&(l===null?h.firstBaseUpdate=u:l.next=u,h.lastBaseUpdate=c))}if(r!==null){var m=s.baseState;o=0,h=u=c=null,l=r;do{var d=l.lane,p=l.eventTime;if((i&d)===d){h!==null&&(h=h.next={eventTime:p,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var y=t,_=l;switch(d=e,p=n,_.tag){case 1:if(y=_.payload,typeof y=="function"){m=y.call(p,m,d);break e}m=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=_.payload,d=typeof y=="function"?y.call(p,m,d):y,d==null)break e;m=Gt({},m,d);break e;case 2:hs=!0}}l.callback!==null&&l.lane!==0&&(t.flags|=64,d=s.effects,d===null?s.effects=[l]:d.push(l))}else p={eventTime:p,lane:d,tag:l.tag,payload:l.payload,callback:l.callback,next:null},h===null?(u=h=p,c=m):h=h.next=p,o|=d;if(l=l.next,l===null){if(l=s.shared.pending,l===null)break;d=l,l=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);if(h===null&&(c=m),s.baseState=c,s.firstBaseUpdate=u,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else r===null&&(s.shared.lanes=0);tr|=o,t.lanes=o,t.memoizedState=m}}function mm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],s=i.callback;if(s!==null){if(i.callback=null,i=n,typeof s!="function")throw Error(ye(191,s));s.call(i)}}}var Ro={},Pi=Us(Ro),fo=Us(Ro),ho=Us(Ro);function qs(t){if(t===Ro)throw Error(ye(174));return t}function _h(t,e){switch(Nt(ho,e),Nt(fo,t),Nt(Pi,Ro),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:gd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=gd(e,t)}It(Pi),Nt(Pi,e)}function ea(){It(Pi),It(fo),It(ho)}function cx(t){qs(ho.current);var e=qs(Pi.current),n=gd(e,t.type);e!==n&&(Nt(fo,t),Nt(Pi,n))}function Sh(t){fo.current===t&&(It(Pi),It(fo))}var zt=Us(0);function hc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Su=[];function Mh(){for(var t=0;t<Su.length;t++)Su[t]._workInProgressVersionPrimary=null;Su.length=0}var Ol=ns.ReactCurrentDispatcher,Mu=ns.ReactCurrentBatchConfig,er=0,jt=null,Jt=null,on=null,pc=!1,$a=!1,po=0,a_=0;function hn(){throw Error(ye(321))}function Eh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!vi(t[n],e[n]))return!1;return!0}function wh(t,e,n,i,s,r){if(er=r,jt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ol.current=t===null||t.memoizedState===null?u_:d_,t=n(i,s),$a){r=0;do{if($a=!1,po=0,25<=r)throw Error(ye(301));r+=1,on=Jt=null,e.updateQueue=null,Ol.current=f_,t=n(i,s)}while($a)}if(Ol.current=mc,e=Jt!==null&&Jt.next!==null,er=0,on=Jt=jt=null,pc=!1,e)throw Error(ye(300));return t}function Th(){var t=po!==0;return po=0,t}function Ti(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?jt.memoizedState=on=t:on=on.next=t,on}function ii(){if(Jt===null){var t=jt.alternate;t=t!==null?t.memoizedState:null}else t=Jt.next;var e=on===null?jt.memoizedState:on.next;if(e!==null)on=e,Jt=t;else{if(t===null)throw Error(ye(310));Jt=t,t={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},on===null?jt.memoizedState=on=t:on=on.next=t}return on}function mo(t,e){return typeof e=="function"?e(t):e}function Eu(t){var e=ii(),n=e.queue;if(n===null)throw Error(ye(311));n.lastRenderedReducer=t;var i=Jt,s=i.baseQueue,r=n.pending;if(r!==null){if(s!==null){var o=s.next;s.next=r.next,r.next=o}i.baseQueue=s=r,n.pending=null}if(s!==null){r=s.next,i=i.baseState;var l=o=null,c=null,u=r;do{var h=u.lane;if((er&h)===h)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var m={lane:h,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(l=c=m,o=i):c=c.next=m,jt.lanes|=h,tr|=h}u=u.next}while(u!==null&&u!==r);c===null?o=i:c.next=l,vi(i,e.memoizedState)||(Ln=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=c,n.lastRenderedState=i}if(t=n.interleaved,t!==null){s=t;do r=s.lane,jt.lanes|=r,tr|=r,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function wu(t){var e=ii(),n=e.queue;if(n===null)throw Error(ye(311));n.lastRenderedReducer=t;var i=n.dispatch,s=n.pending,r=e.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do r=t(r,o.action),o=o.next;while(o!==s);vi(r,e.memoizedState)||(Ln=!0),e.memoizedState=r,e.baseQueue===null&&(e.baseState=r),n.lastRenderedState=r}return[r,i]}function ux(){}function dx(t,e){var n=jt,i=ii(),s=e(),r=!vi(i.memoizedState,s);if(r&&(i.memoizedState=s,Ln=!0),i=i.queue,bh(px.bind(null,n,i,t),[t]),i.getSnapshot!==e||r||on!==null&&on.memoizedState.tag&1){if(n.flags|=2048,go(9,hx.bind(null,n,i,s,e),void 0,null),ln===null)throw Error(ye(349));er&30||fx(n,e,s)}return s}function fx(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=jt.updateQueue,e===null?(e={lastEffect:null,stores:null},jt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function hx(t,e,n,i){e.value=n,e.getSnapshot=i,mx(e)&&gx(t)}function px(t,e,n){return n(function(){mx(e)&&gx(t)})}function mx(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!vi(t,n)}catch{return!0}}function gx(t){var e=es(t,1);e!==null&&xi(e,t,1,-1)}function gm(t){var e=Ti();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:mo,lastRenderedState:t},e.queue=t,t=t.dispatch=c_.bind(null,jt,t),[e.memoizedState,t]}function go(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=jt.updateQueue,e===null?(e={lastEffect:null,stores:null},jt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function xx(){return ii().memoizedState}function zl(t,e,n,i){var s=Ti();jt.flags|=t,s.memoizedState=go(1|e,n,void 0,i===void 0?null:i)}function jc(t,e,n,i){var s=ii();i=i===void 0?null:i;var r=void 0;if(Jt!==null){var o=Jt.memoizedState;if(r=o.destroy,i!==null&&Eh(i,o.deps)){s.memoizedState=go(e,n,r,i);return}}jt.flags|=t,s.memoizedState=go(1|e,n,r,i)}function xm(t,e){return zl(8390656,8,t,e)}function bh(t,e){return jc(2048,8,t,e)}function vx(t,e){return jc(4,2,t,e)}function yx(t,e){return jc(4,4,t,e)}function _x(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Sx(t,e,n){return n=n!=null?n.concat([t]):null,jc(4,4,_x.bind(null,e,t),n)}function Ah(){}function Mx(t,e){var n=ii();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Eh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Ex(t,e){var n=ii();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Eh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function wx(t,e,n){return er&21?(vi(n,e)||(n=R0(),jt.lanes|=n,tr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Ln=!0),t.memoizedState=n)}function o_(t,e){var n=bt;bt=n!==0&&4>n?n:4,t(!0);var i=Mu.transition;Mu.transition={};try{t(!1),e()}finally{bt=n,Mu.transition=i}}function Tx(){return ii().memoizedState}function l_(t,e,n){var i=Cs(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},bx(t))Ax(e,n);else if(n=ox(t,e,n,i),n!==null){var s=Tn();xi(n,t,i,s),Cx(n,e,i)}}function c_(t,e,n){var i=Cs(t),s={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(bx(t))Ax(e,s);else{var r=t.alternate;if(t.lanes===0&&(r===null||r.lanes===0)&&(r=e.lastRenderedReducer,r!==null))try{var o=e.lastRenderedState,l=r(o,n);if(s.hasEagerState=!0,s.eagerState=l,vi(l,o)){var c=e.interleaved;c===null?(s.next=s,vh(e)):(s.next=c.next,c.next=s),e.interleaved=s;return}}catch{}finally{}n=ox(t,e,s,i),n!==null&&(s=Tn(),xi(n,t,i,s),Cx(n,e,i))}}function bx(t){var e=t.alternate;return t===jt||e!==null&&e===jt}function Ax(t,e){$a=pc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Cx(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,sh(t,n)}}var mc={readContext:ni,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useInsertionEffect:hn,useLayoutEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useMutableSource:hn,useSyncExternalStore:hn,useId:hn,unstable_isNewReconciler:!1},u_={readContext:ni,useCallback:function(t,e){return Ti().memoizedState=[t,e===void 0?null:e],t},useContext:ni,useEffect:xm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,zl(4194308,4,_x.bind(null,e,t),n)},useLayoutEffect:function(t,e){return zl(4194308,4,t,e)},useInsertionEffect:function(t,e){return zl(4,2,t,e)},useMemo:function(t,e){var n=Ti();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Ti();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=l_.bind(null,jt,t),[i.memoizedState,t]},useRef:function(t){var e=Ti();return t={current:t},e.memoizedState=t},useState:gm,useDebugValue:Ah,useDeferredValue:function(t){return Ti().memoizedState=t},useTransition:function(){var t=gm(!1),e=t[0];return t=o_.bind(null,t[1]),Ti().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=jt,s=Ti();if(Ut){if(n===void 0)throw Error(ye(407));n=n()}else{if(n=e(),ln===null)throw Error(ye(349));er&30||fx(i,e,n)}s.memoizedState=n;var r={value:n,getSnapshot:e};return s.queue=r,xm(px.bind(null,i,r,t),[t]),i.flags|=2048,go(9,hx.bind(null,i,r,n,e),void 0,null),n},useId:function(){var t=Ti(),e=ln.identifierPrefix;if(Ut){var n=qi,i=Xi;n=(i&~(1<<32-gi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=po++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=a_++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},d_={readContext:ni,useCallback:Mx,useContext:ni,useEffect:bh,useImperativeHandle:Sx,useInsertionEffect:vx,useLayoutEffect:yx,useMemo:Ex,useReducer:Eu,useRef:xx,useState:function(){return Eu(mo)},useDebugValue:Ah,useDeferredValue:function(t){var e=ii();return wx(e,Jt.memoizedState,t)},useTransition:function(){var t=Eu(mo)[0],e=ii().memoizedState;return[t,e]},useMutableSource:ux,useSyncExternalStore:dx,useId:Tx,unstable_isNewReconciler:!1},f_={readContext:ni,useCallback:Mx,useContext:ni,useEffect:bh,useImperativeHandle:Sx,useInsertionEffect:vx,useLayoutEffect:yx,useMemo:Ex,useReducer:wu,useRef:xx,useState:function(){return wu(mo)},useDebugValue:Ah,useDeferredValue:function(t){var e=ii();return Jt===null?e.memoizedState=t:wx(e,Jt.memoizedState,t)},useTransition:function(){var t=wu(mo)[0],e=ii().memoizedState;return[t,e]},useMutableSource:ux,useSyncExternalStore:dx,useId:Tx,unstable_isNewReconciler:!1};function ui(t,e){if(t&&t.defaultProps){e=Gt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Fd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Gt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Gc={isMounted:function(t){return(t=t._reactInternals)?or(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Tn(),s=Cs(t),r=Yi(i,s);r.payload=e,n!=null&&(r.callback=n),e=bs(t,r,s),e!==null&&(xi(e,t,s,i),Fl(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Tn(),s=Cs(t),r=Yi(i,s);r.tag=1,r.payload=e,n!=null&&(r.callback=n),e=bs(t,r,s),e!==null&&(xi(e,t,s,i),Fl(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Tn(),i=Cs(t),s=Yi(n,i);s.tag=2,e!=null&&(s.callback=e),e=bs(t,s,i),e!==null&&(xi(e,t,i,n),Fl(e,t,i))}};function vm(t,e,n,i,s,r,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,r,o):e.prototype&&e.prototype.isPureReactComponent?!oo(n,i)||!oo(s,r):!0}function Rx(t,e,n){var i=!1,s=Ps,r=e.contextType;return typeof r=="object"&&r!==null?r=ni(r):(s=kn(e)?Zs:yn.current,i=e.contextTypes,r=(i=i!=null)?Qr(t,s):Ps),e=new e(n,r),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Gc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=r),e}function ym(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Gc.enqueueReplaceState(e,e.state,null)}function Od(t,e,n,i){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},yh(t);var r=e.contextType;typeof r=="object"&&r!==null?s.context=ni(r):(r=kn(e)?Zs:yn.current,s.context=Qr(t,r)),s.state=t.memoizedState,r=e.getDerivedStateFromProps,typeof r=="function"&&(Fd(t,e,r,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Gc.enqueueReplaceState(s,s.state,null),fc(t,n,s,i),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function ta(t,e){try{var n="",i=e;do n+=By(i),i=i.return;while(i);var s=n}catch(r){s=`
Error generating stack: `+r.message+`
`+r.stack}return{value:t,source:e,stack:s,digest:null}}function Tu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function zd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var h_=typeof WeakMap=="function"?WeakMap:Map;function Nx(t,e,n){n=Yi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){xc||(xc=!0,Yd=i),zd(t,e)},n}function Px(t,e,n){n=Yi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var s=e.value;n.payload=function(){return i(s)},n.callback=function(){zd(t,e)}}var r=t.stateNode;return r!==null&&typeof r.componentDidCatch=="function"&&(n.callback=function(){zd(t,e),typeof i!="function"&&(As===null?As=new Set([this]):As.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function _m(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new h_;var s=new Set;i.set(e,s)}else s=i.get(e),s===void 0&&(s=new Set,i.set(e,s));s.has(n)||(s.add(n),t=A_.bind(null,t,e,n),e.then(t,t))}function Sm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Mm(t,e,n,i,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Yi(-1,1),e.tag=2,bs(n,e,1))),n.lanes|=1),t)}var p_=ns.ReactCurrentOwner,Ln=!1;function En(t,e,n,i){e.child=t===null?ax(e,null,n,i):Jr(e,t.child,n,i)}function Em(t,e,n,i,s){n=n.render;var r=e.ref;return Xr(e,s),i=wh(t,e,n,i,r,s),n=Th(),t!==null&&!Ln?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,ts(t,e,s)):(Ut&&n&&fh(e),e.flags|=1,En(t,e,i,s),e.child)}function wm(t,e,n,i,s){if(t===null){var r=n.type;return typeof r=="function"&&!kh(r)&&r.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=r,Lx(t,e,r,i,s)):(t=Hl(n.type,null,i,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(r=t.child,!(t.lanes&s)){var o=r.memoizedProps;if(n=n.compare,n=n!==null?n:oo,n(o,i)&&t.ref===e.ref)return ts(t,e,s)}return e.flags|=1,t=Rs(r,i),t.ref=e.ref,t.return=e,e.child=t}function Lx(t,e,n,i,s){if(t!==null){var r=t.memoizedProps;if(oo(r,i)&&t.ref===e.ref)if(Ln=!1,e.pendingProps=i=r,(t.lanes&s)!==0)t.flags&131072&&(Ln=!0);else return e.lanes=t.lanes,ts(t,e,s)}return Bd(t,e,n,i,s)}function Ix(t,e,n){var i=e.pendingProps,s=i.children,r=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Nt(jr,Bn),Bn|=n;else{if(!(n&1073741824))return t=r!==null?r.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Nt(jr,Bn),Bn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=r!==null?r.baseLanes:n,Nt(jr,Bn),Bn|=i}else r!==null?(i=r.baseLanes|n,e.memoizedState=null):i=n,Nt(jr,Bn),Bn|=i;return En(t,e,s,n),e.child}function Dx(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Bd(t,e,n,i,s){var r=kn(n)?Zs:yn.current;return r=Qr(e,r),Xr(e,s),n=wh(t,e,n,i,r,s),i=Th(),t!==null&&!Ln?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,ts(t,e,s)):(Ut&&i&&fh(e),e.flags|=1,En(t,e,n,s),e.child)}function Tm(t,e,n,i,s){if(kn(n)){var r=!0;oc(e)}else r=!1;if(Xr(e,s),e.stateNode===null)Bl(t,e),Rx(e,n,i),Od(e,n,i,s),i=!0;else if(t===null){var o=e.stateNode,l=e.memoizedProps;o.props=l;var c=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=ni(u):(u=kn(n)?Zs:yn.current,u=Qr(e,u));var h=n.getDerivedStateFromProps,m=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";m||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==i||c!==u)&&ym(e,o,i,u),hs=!1;var d=e.memoizedState;o.state=d,fc(e,i,o,s),c=e.memoizedState,l!==i||d!==c||Dn.current||hs?(typeof h=="function"&&(Fd(e,n,h,i),c=e.memoizedState),(l=hs||vm(e,n,l,i,d,c,u))?(m||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),o.props=i,o.state=c,o.context=u,i=l):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,lx(t,e),l=e.memoizedProps,u=e.type===e.elementType?l:ui(e.type,l),o.props=u,m=e.pendingProps,d=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=ni(c):(c=kn(n)?Zs:yn.current,c=Qr(e,c));var p=n.getDerivedStateFromProps;(h=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==m||d!==c)&&ym(e,o,i,c),hs=!1,d=e.memoizedState,o.state=d,fc(e,i,o,s);var y=e.memoizedState;l!==m||d!==y||Dn.current||hs?(typeof p=="function"&&(Fd(e,n,p,i),y=e.memoizedState),(u=hs||vm(e,n,u,i,d,y,c)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,y,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,y,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=y),o.props=i,o.state=y,o.context=c,i=u):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return jd(t,e,n,i,r,s)}function jd(t,e,n,i,s,r){Dx(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return s&&um(e,n,!1),ts(t,e,r);i=e.stateNode,p_.current=e;var l=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=Jr(e,t.child,null,r),e.child=Jr(e,null,l,r)):En(t,e,l,r),e.memoizedState=i.state,s&&um(e,n,!0),e.child}function kx(t){var e=t.stateNode;e.pendingContext?cm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&cm(t,e.context,!1),_h(t,e.containerInfo)}function bm(t,e,n,i,s){return Zr(),ph(s),e.flags|=256,En(t,e,n,i),e.child}var Gd={dehydrated:null,treeContext:null,retryLane:0};function Hd(t){return{baseLanes:t,cachePool:null,transitions:null}}function Ux(t,e,n){var i=e.pendingProps,s=zt.current,r=!1,o=(e.flags&128)!==0,l;if((l=o)||(l=t!==null&&t.memoizedState===null?!1:(s&2)!==0),l?(r=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),Nt(zt,s&1),t===null)return kd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,r?(i=e.mode,r=e.child,o={mode:"hidden",children:o},!(i&1)&&r!==null?(r.childLanes=0,r.pendingProps=o):r=Wc(o,i,0,null),t=Ys(t,i,n,null),r.return=e,t.return=e,r.sibling=t,e.child=r,e.child.memoizedState=Hd(n),e.memoizedState=Gd,t):Ch(e,o));if(s=t.memoizedState,s!==null&&(l=s.dehydrated,l!==null))return m_(t,e,o,i,l,s,n);if(r){r=i.fallback,o=e.mode,s=t.child,l=s.sibling;var c={mode:"hidden",children:i.children};return!(o&1)&&e.child!==s?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=Rs(s,c),i.subtreeFlags=s.subtreeFlags&14680064),l!==null?r=Rs(l,r):(r=Ys(r,o,n,null),r.flags|=2),r.return=e,i.return=e,i.sibling=r,e.child=i,i=r,r=e.child,o=t.child.memoizedState,o=o===null?Hd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},r.memoizedState=o,r.childLanes=t.childLanes&~n,e.memoizedState=Gd,i}return r=t.child,t=r.sibling,i=Rs(r,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Ch(t,e){return e=Wc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function nl(t,e,n,i){return i!==null&&ph(i),Jr(e,t.child,null,n),t=Ch(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function m_(t,e,n,i,s,r,o){if(n)return e.flags&256?(e.flags&=-257,i=Tu(Error(ye(422))),nl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(r=i.fallback,s=e.mode,i=Wc({mode:"visible",children:i.children},s,0,null),r=Ys(r,s,o,null),r.flags|=2,i.return=e,r.return=e,i.sibling=r,e.child=i,e.mode&1&&Jr(e,t.child,null,o),e.child.memoizedState=Hd(o),e.memoizedState=Gd,r);if(!(e.mode&1))return nl(t,e,o,null);if(s.data==="$!"){if(i=s.nextSibling&&s.nextSibling.dataset,i)var l=i.dgst;return i=l,r=Error(ye(419)),i=Tu(r,i,void 0),nl(t,e,o,i)}if(l=(o&t.childLanes)!==0,Ln||l){if(i=ln,i!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(i.suspendedLanes|o)?0:s,s!==0&&s!==r.retryLane&&(r.retryLane=s,es(t,s),xi(i,t,s,-1))}return Dh(),i=Tu(Error(ye(421))),nl(t,e,o,i)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=C_.bind(null,t),s._reactRetry=e,null):(t=r.treeContext,Hn=Ts(s.nextSibling),Vn=e,Ut=!0,fi=null,t!==null&&(Zn[Jn++]=Xi,Zn[Jn++]=qi,Zn[Jn++]=Js,Xi=t.id,qi=t.overflow,Js=e),e=Ch(e,i.children),e.flags|=4096,e)}function Am(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Ud(t.return,e,n)}function bu(t,e,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s)}function Fx(t,e,n){var i=e.pendingProps,s=i.revealOrder,r=i.tail;if(En(t,e,i.children,n),i=zt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Am(t,n,e);else if(t.tag===19)Am(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Nt(zt,i),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&hc(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),bu(e,!1,s,n,r);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&hc(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}bu(e,!0,n,null,r);break;case"together":bu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Bl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ts(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),tr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ye(153));if(e.child!==null){for(t=e.child,n=Rs(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Rs(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function g_(t,e,n){switch(e.tag){case 3:kx(e),Zr();break;case 5:cx(e);break;case 1:kn(e.type)&&oc(e);break;case 4:_h(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,s=e.memoizedProps.value;Nt(uc,i._currentValue),i._currentValue=s;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Nt(zt,zt.current&1),e.flags|=128,null):n&e.child.childLanes?Ux(t,e,n):(Nt(zt,zt.current&1),t=ts(t,e,n),t!==null?t.sibling:null);Nt(zt,zt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Fx(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Nt(zt,zt.current),i)break;return null;case 22:case 23:return e.lanes=0,Ix(t,e,n)}return ts(t,e,n)}var Ox,Vd,zx,Bx;Ox=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Vd=function(){};zx=function(t,e,n,i){var s=t.memoizedProps;if(s!==i){t=e.stateNode,qs(Pi.current);var r=null;switch(n){case"input":s=fd(t,s),i=fd(t,i),r=[];break;case"select":s=Gt({},s,{value:void 0}),i=Gt({},i,{value:void 0}),r=[];break;case"textarea":s=md(t,s),i=md(t,i),r=[];break;default:typeof s.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=rc)}xd(n,i);var o;n=null;for(u in s)if(!i.hasOwnProperty(u)&&s.hasOwnProperty(u)&&s[u]!=null)if(u==="style"){var l=s[u];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(eo.hasOwnProperty(u)?r||(r=[]):(r=r||[]).push(u,null));for(u in i){var c=i[u];if(l=s!=null?s[u]:void 0,i.hasOwnProperty(u)&&c!==l&&(c!=null||l!=null))if(u==="style")if(l){for(o in l)!l.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&l[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(r||(r=[]),r.push(u,n)),n=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,l=l?l.__html:void 0,c!=null&&l!==c&&(r=r||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(r=r||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(eo.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&Lt("scroll",t),r||l===c||(r=[])):(r=r||[]).push(u,c))}n&&(r=r||[]).push("style",n);var u=r;(e.updateQueue=u)&&(e.flags|=4)}};Bx=function(t,e,n,i){n!==i&&(e.flags|=4)};function Aa(t,e){if(!Ut)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function pn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&14680064,i|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function x_(t,e,n){var i=e.pendingProps;switch(hh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return pn(e),null;case 1:return kn(e.type)&&ac(),pn(e),null;case 3:return i=e.stateNode,ea(),It(Dn),It(yn),Mh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(el(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,fi!==null&&(Zd(fi),fi=null))),Vd(t,e),pn(e),null;case 5:Sh(e);var s=qs(ho.current);if(n=e.type,t!==null&&e.stateNode!=null)zx(t,e,n,i,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ye(166));return pn(e),null}if(t=qs(Pi.current),el(e)){i=e.stateNode,n=e.type;var r=e.memoizedProps;switch(i[Ai]=e,i[uo]=r,t=(e.mode&1)!==0,n){case"dialog":Lt("cancel",i),Lt("close",i);break;case"iframe":case"object":case"embed":Lt("load",i);break;case"video":case"audio":for(s=0;s<za.length;s++)Lt(za[s],i);break;case"source":Lt("error",i);break;case"img":case"image":case"link":Lt("error",i),Lt("load",i);break;case"details":Lt("toggle",i);break;case"input":Up(i,r),Lt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!r.multiple},Lt("invalid",i);break;case"textarea":Op(i,r),Lt("invalid",i)}xd(n,r),s=null;for(var o in r)if(r.hasOwnProperty(o)){var l=r[o];o==="children"?typeof l=="string"?i.textContent!==l&&(r.suppressHydrationWarning!==!0&&Jo(i.textContent,l,t),s=["children",l]):typeof l=="number"&&i.textContent!==""+l&&(r.suppressHydrationWarning!==!0&&Jo(i.textContent,l,t),s=["children",""+l]):eo.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&Lt("scroll",i)}switch(n){case"input":Wo(i),Fp(i,r,!0);break;case"textarea":Wo(i),zp(i);break;case"select":case"option":break;default:typeof r.onClick=="function"&&(i.onclick=rc)}i=s,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=p0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Ai]=e,t[uo]=i,Ox(t,e,!1,!1),e.stateNode=t;e:{switch(o=vd(n,i),n){case"dialog":Lt("cancel",t),Lt("close",t),s=i;break;case"iframe":case"object":case"embed":Lt("load",t),s=i;break;case"video":case"audio":for(s=0;s<za.length;s++)Lt(za[s],t);s=i;break;case"source":Lt("error",t),s=i;break;case"img":case"image":case"link":Lt("error",t),Lt("load",t),s=i;break;case"details":Lt("toggle",t),s=i;break;case"input":Up(t,i),s=fd(t,i),Lt("invalid",t);break;case"option":s=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},s=Gt({},i,{value:void 0}),Lt("invalid",t);break;case"textarea":Op(t,i),s=md(t,i),Lt("invalid",t);break;default:s=i}xd(n,s),l=s;for(r in l)if(l.hasOwnProperty(r)){var c=l[r];r==="style"?x0(t,c):r==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&m0(t,c)):r==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&to(t,c):typeof c=="number"&&to(t,""+c):r!=="suppressContentEditableWarning"&&r!=="suppressHydrationWarning"&&r!=="autoFocus"&&(eo.hasOwnProperty(r)?c!=null&&r==="onScroll"&&Lt("scroll",t):c!=null&&Zf(t,r,c,o))}switch(n){case"input":Wo(t),Fp(t,i,!1);break;case"textarea":Wo(t),zp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Ns(i.value));break;case"select":t.multiple=!!i.multiple,r=i.value,r!=null?Gr(t,!!i.multiple,r,!1):i.defaultValue!=null&&Gr(t,!!i.multiple,i.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=rc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return pn(e),null;case 6:if(t&&e.stateNode!=null)Bx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ye(166));if(n=qs(ho.current),qs(Pi.current),el(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ai]=e,(r=i.nodeValue!==n)&&(t=Vn,t!==null))switch(t.tag){case 3:Jo(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Jo(i.nodeValue,n,(t.mode&1)!==0)}r&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ai]=e,e.stateNode=i}return pn(e),null;case 13:if(It(zt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Ut&&Hn!==null&&e.mode&1&&!(e.flags&128))sx(),Zr(),e.flags|=98560,r=!1;else if(r=el(e),i!==null&&i.dehydrated!==null){if(t===null){if(!r)throw Error(ye(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(ye(317));r[Ai]=e}else Zr(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;pn(e),r=!1}else fi!==null&&(Zd(fi),fi=null),r=!0;if(!r)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||zt.current&1?en===0&&(en=3):Dh())),e.updateQueue!==null&&(e.flags|=4),pn(e),null);case 4:return ea(),Vd(t,e),t===null&&lo(e.stateNode.containerInfo),pn(e),null;case 10:return xh(e.type._context),pn(e),null;case 17:return kn(e.type)&&ac(),pn(e),null;case 19:if(It(zt),r=e.memoizedState,r===null)return pn(e),null;if(i=(e.flags&128)!==0,o=r.rendering,o===null)if(i)Aa(r,!1);else{if(en!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=hc(t),o!==null){for(e.flags|=128,Aa(r,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)r=n,t=i,r.flags&=14680066,o=r.alternate,o===null?(r.childLanes=0,r.lanes=t,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=o.childLanes,r.lanes=o.lanes,r.child=o.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=o.memoizedProps,r.memoizedState=o.memoizedState,r.updateQueue=o.updateQueue,r.type=o.type,t=o.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Nt(zt,zt.current&1|2),e.child}t=t.sibling}r.tail!==null&&Xt()>na&&(e.flags|=128,i=!0,Aa(r,!1),e.lanes=4194304)}else{if(!i)if(t=hc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Aa(r,!0),r.tail===null&&r.tailMode==="hidden"&&!o.alternate&&!Ut)return pn(e),null}else 2*Xt()-r.renderingStartTime>na&&n!==1073741824&&(e.flags|=128,i=!0,Aa(r,!1),e.lanes=4194304);r.isBackwards?(o.sibling=e.child,e.child=o):(n=r.last,n!==null?n.sibling=o:e.child=o,r.last=o)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Xt(),e.sibling=null,n=zt.current,Nt(zt,i?n&1|2:n&1),e):(pn(e),null);case 22:case 23:return Ih(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Bn&1073741824&&(pn(e),e.subtreeFlags&6&&(e.flags|=8192)):pn(e),null;case 24:return null;case 25:return null}throw Error(ye(156,e.tag))}function v_(t,e){switch(hh(e),e.tag){case 1:return kn(e.type)&&ac(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ea(),It(Dn),It(yn),Mh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Sh(e),null;case 13:if(It(zt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ye(340));Zr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return It(zt),null;case 4:return ea(),null;case 10:return xh(e.type._context),null;case 22:case 23:return Ih(),null;case 24:return null;default:return null}}var il=!1,xn=!1,y_=typeof WeakSet=="function"?WeakSet:Set,Be=null;function Br(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Ht(t,e,i)}else n.current=null}function Wd(t,e,n){try{n()}catch(i){Ht(t,e,i)}}var Cm=!1;function __(t,e){if(Cd=nc,t=W0(),dh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var o=0,l=-1,c=-1,u=0,h=0,m=t,d=null;t:for(;;){for(var p;m!==n||s!==0&&m.nodeType!==3||(l=o+s),m!==r||i!==0&&m.nodeType!==3||(c=o+i),m.nodeType===3&&(o+=m.nodeValue.length),(p=m.firstChild)!==null;)d=m,m=p;for(;;){if(m===t)break t;if(d===n&&++u===s&&(l=o),d===r&&++h===i&&(c=o),(p=m.nextSibling)!==null)break;m=d,d=m.parentNode}m=p}n=l===-1||c===-1?null:{start:l,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(Rd={focusedElem:t,selectionRange:n},nc=!1,Be=e;Be!==null;)if(e=Be,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Be=t;else for(;Be!==null;){e=Be;try{var y=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var _=y.memoizedProps,x=y.memoizedState,f=e.stateNode,g=f.getSnapshotBeforeUpdate(e.elementType===e.type?_:ui(e.type,_),x);f.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ye(163))}}catch(S){Ht(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,Be=t;break}Be=e.return}return y=Cm,Cm=!1,y}function Ya(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var s=i=i.next;do{if((s.tag&t)===t){var r=s.destroy;s.destroy=void 0,r!==void 0&&Wd(e,n,r)}s=s.next}while(s!==i)}}function Hc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Xd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function jx(t){var e=t.alternate;e!==null&&(t.alternate=null,jx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ai],delete e[uo],delete e[Ld],delete e[n_],delete e[i_])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Gx(t){return t.tag===5||t.tag===3||t.tag===4}function Rm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Gx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function qd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=rc));else if(i!==4&&(t=t.child,t!==null))for(qd(t,e,n),t=t.sibling;t!==null;)qd(t,e,n),t=t.sibling}function $d(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for($d(t,e,n),t=t.sibling;t!==null;)$d(t,e,n),t=t.sibling}var cn=null,di=!1;function as(t,e,n){for(n=n.child;n!==null;)Hx(t,e,n),n=n.sibling}function Hx(t,e,n){if(Ni&&typeof Ni.onCommitFiberUnmount=="function")try{Ni.onCommitFiberUnmount(kc,n)}catch{}switch(n.tag){case 5:xn||Br(n,e);case 6:var i=cn,s=di;cn=null,as(t,e,n),cn=i,di=s,cn!==null&&(di?(t=cn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):cn.removeChild(n.stateNode));break;case 18:cn!==null&&(di?(t=cn,n=n.stateNode,t.nodeType===8?yu(t.parentNode,n):t.nodeType===1&&yu(t,n),ro(t)):yu(cn,n.stateNode));break;case 4:i=cn,s=di,cn=n.stateNode.containerInfo,di=!0,as(t,e,n),cn=i,di=s;break;case 0:case 11:case 14:case 15:if(!xn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){s=i=i.next;do{var r=s,o=r.destroy;r=r.tag,o!==void 0&&(r&2||r&4)&&Wd(n,e,o),s=s.next}while(s!==i)}as(t,e,n);break;case 1:if(!xn&&(Br(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(l){Ht(n,e,l)}as(t,e,n);break;case 21:as(t,e,n);break;case 22:n.mode&1?(xn=(i=xn)||n.memoizedState!==null,as(t,e,n),xn=i):as(t,e,n);break;default:as(t,e,n)}}function Nm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new y_),e.forEach(function(i){var s=R_.bind(null,t,i);n.has(i)||(n.add(i),i.then(s,s))})}}function ai(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];try{var r=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 5:cn=l.stateNode,di=!1;break e;case 3:cn=l.stateNode.containerInfo,di=!0;break e;case 4:cn=l.stateNode.containerInfo,di=!0;break e}l=l.return}if(cn===null)throw Error(ye(160));Hx(r,o,s),cn=null,di=!1;var c=s.alternate;c!==null&&(c.return=null),s.return=null}catch(u){Ht(s,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Vx(e,t),e=e.sibling}function Vx(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ai(e,t),Mi(t),i&4){try{Ya(3,t,t.return),Hc(3,t)}catch(_){Ht(t,t.return,_)}try{Ya(5,t,t.return)}catch(_){Ht(t,t.return,_)}}break;case 1:ai(e,t),Mi(t),i&512&&n!==null&&Br(n,n.return);break;case 5:if(ai(e,t),Mi(t),i&512&&n!==null&&Br(n,n.return),t.flags&32){var s=t.stateNode;try{to(s,"")}catch(_){Ht(t,t.return,_)}}if(i&4&&(s=t.stateNode,s!=null)){var r=t.memoizedProps,o=n!==null?n.memoizedProps:r,l=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{l==="input"&&r.type==="radio"&&r.name!=null&&f0(s,r),vd(l,o);var u=vd(l,r);for(o=0;o<c.length;o+=2){var h=c[o],m=c[o+1];h==="style"?x0(s,m):h==="dangerouslySetInnerHTML"?m0(s,m):h==="children"?to(s,m):Zf(s,h,m,u)}switch(l){case"input":hd(s,r);break;case"textarea":h0(s,r);break;case"select":var d=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!r.multiple;var p=r.value;p!=null?Gr(s,!!r.multiple,p,!1):d!==!!r.multiple&&(r.defaultValue!=null?Gr(s,!!r.multiple,r.defaultValue,!0):Gr(s,!!r.multiple,r.multiple?[]:"",!1))}s[uo]=r}catch(_){Ht(t,t.return,_)}}break;case 6:if(ai(e,t),Mi(t),i&4){if(t.stateNode===null)throw Error(ye(162));s=t.stateNode,r=t.memoizedProps;try{s.nodeValue=r}catch(_){Ht(t,t.return,_)}}break;case 3:if(ai(e,t),Mi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ro(e.containerInfo)}catch(_){Ht(t,t.return,_)}break;case 4:ai(e,t),Mi(t);break;case 13:ai(e,t),Mi(t),s=t.child,s.flags&8192&&(r=s.memoizedState!==null,s.stateNode.isHidden=r,!r||s.alternate!==null&&s.alternate.memoizedState!==null||(Ph=Xt())),i&4&&Nm(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(xn=(u=xn)||h,ai(e,t),xn=u):ai(e,t),Mi(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!h&&t.mode&1)for(Be=t,h=t.child;h!==null;){for(m=Be=h;Be!==null;){switch(d=Be,p=d.child,d.tag){case 0:case 11:case 14:case 15:Ya(4,d,d.return);break;case 1:Br(d,d.return);var y=d.stateNode;if(typeof y.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,y.props=e.memoizedProps,y.state=e.memoizedState,y.componentWillUnmount()}catch(_){Ht(i,n,_)}}break;case 5:Br(d,d.return);break;case 22:if(d.memoizedState!==null){Lm(m);continue}}p!==null?(p.return=d,Be=p):Lm(m)}h=h.sibling}e:for(h=null,m=t;;){if(m.tag===5){if(h===null){h=m;try{s=m.stateNode,u?(r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"):(l=m.stateNode,c=m.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,l.style.display=g0("display",o))}catch(_){Ht(t,t.return,_)}}}else if(m.tag===6){if(h===null)try{m.stateNode.nodeValue=u?"":m.memoizedProps}catch(_){Ht(t,t.return,_)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===t)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;h===m&&(h=null),m=m.return}h===m&&(h=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:ai(e,t),Mi(t),i&4&&Nm(t);break;case 21:break;default:ai(e,t),Mi(t)}}function Mi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Gx(n)){var i=n;break e}n=n.return}throw Error(ye(160))}switch(i.tag){case 5:var s=i.stateNode;i.flags&32&&(to(s,""),i.flags&=-33);var r=Rm(t);$d(t,r,s);break;case 3:case 4:var o=i.stateNode.containerInfo,l=Rm(t);qd(t,l,o);break;default:throw Error(ye(161))}}catch(c){Ht(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function S_(t,e,n){Be=t,Wx(t)}function Wx(t,e,n){for(var i=(t.mode&1)!==0;Be!==null;){var s=Be,r=s.child;if(s.tag===22&&i){var o=s.memoizedState!==null||il;if(!o){var l=s.alternate,c=l!==null&&l.memoizedState!==null||xn;l=il;var u=xn;if(il=o,(xn=c)&&!u)for(Be=s;Be!==null;)o=Be,c=o.child,o.tag===22&&o.memoizedState!==null?Im(s):c!==null?(c.return=o,Be=c):Im(s);for(;r!==null;)Be=r,Wx(r),r=r.sibling;Be=s,il=l,xn=u}Pm(t)}else s.subtreeFlags&8772&&r!==null?(r.return=s,Be=r):Pm(t)}}function Pm(t){for(;Be!==null;){var e=Be;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:xn||Hc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!xn)if(n===null)i.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:ui(e.type,n.memoizedProps);i.componentDidUpdate(s,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var r=e.updateQueue;r!==null&&mm(e,r,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}mm(e,o,n)}break;case 5:var l=e.stateNode;if(n===null&&e.flags&4){n=l;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var h=u.memoizedState;if(h!==null){var m=h.dehydrated;m!==null&&ro(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ye(163))}xn||e.flags&512&&Xd(e)}catch(d){Ht(e,e.return,d)}}if(e===t){Be=null;break}if(n=e.sibling,n!==null){n.return=e.return,Be=n;break}Be=e.return}}function Lm(t){for(;Be!==null;){var e=Be;if(e===t){Be=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Be=n;break}Be=e.return}}function Im(t){for(;Be!==null;){var e=Be;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Hc(4,e)}catch(c){Ht(e,n,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var s=e.return;try{i.componentDidMount()}catch(c){Ht(e,s,c)}}var r=e.return;try{Xd(e)}catch(c){Ht(e,r,c)}break;case 5:var o=e.return;try{Xd(e)}catch(c){Ht(e,o,c)}}}catch(c){Ht(e,e.return,c)}if(e===t){Be=null;break}var l=e.sibling;if(l!==null){l.return=e.return,Be=l;break}Be=e.return}}var M_=Math.ceil,gc=ns.ReactCurrentDispatcher,Rh=ns.ReactCurrentOwner,ti=ns.ReactCurrentBatchConfig,_t=0,ln=null,Kt=null,dn=0,Bn=0,jr=Us(0),en=0,xo=null,tr=0,Vc=0,Nh=0,Ka=null,Pn=null,Ph=0,na=1/0,Vi=null,xc=!1,Yd=null,As=null,sl=!1,ys=null,vc=0,Qa=0,Kd=null,jl=-1,Gl=0;function Tn(){return _t&6?Xt():jl!==-1?jl:jl=Xt()}function Cs(t){return t.mode&1?_t&2&&dn!==0?dn&-dn:r_.transition!==null?(Gl===0&&(Gl=R0()),Gl):(t=bt,t!==0||(t=window.event,t=t===void 0?16:U0(t.type)),t):1}function xi(t,e,n,i){if(50<Qa)throw Qa=0,Kd=null,Error(ye(185));bo(t,n,i),(!(_t&2)||t!==ln)&&(t===ln&&(!(_t&2)&&(Vc|=n),en===4&&gs(t,dn)),Un(t,i),n===1&&_t===0&&!(e.mode&1)&&(na=Xt()+500,Bc&&Fs()))}function Un(t,e){var n=t.callbackNode;r1(t,e);var i=tc(t,t===ln?dn:0);if(i===0)n!==null&&Gp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Gp(n),e===1)t.tag===0?s_(Dm.bind(null,t)):tx(Dm.bind(null,t)),e_(function(){!(_t&6)&&Fs()}),n=null;else{switch(N0(i)){case 1:n=ih;break;case 4:n=A0;break;case 16:n=ec;break;case 536870912:n=C0;break;default:n=ec}n=Jx(n,Xx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Xx(t,e){if(jl=-1,Gl=0,_t&6)throw Error(ye(327));var n=t.callbackNode;if(qr()&&t.callbackNode!==n)return null;var i=tc(t,t===ln?dn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=yc(t,i);else{e=i;var s=_t;_t|=2;var r=$x();(ln!==t||dn!==e)&&(Vi=null,na=Xt()+500,$s(t,e));do try{T_();break}catch(l){qx(t,l)}while(!0);gh(),gc.current=r,_t=s,Kt!==null?e=0:(ln=null,dn=0,e=en)}if(e!==0){if(e===2&&(s=Ed(t),s!==0&&(i=s,e=Qd(t,s))),e===1)throw n=xo,$s(t,0),gs(t,i),Un(t,Xt()),n;if(e===6)gs(t,i);else{if(s=t.current.alternate,!(i&30)&&!E_(s)&&(e=yc(t,i),e===2&&(r=Ed(t),r!==0&&(i=r,e=Qd(t,r))),e===1))throw n=xo,$s(t,0),gs(t,i),Un(t,Xt()),n;switch(t.finishedWork=s,t.finishedLanes=i,e){case 0:case 1:throw Error(ye(345));case 2:Vs(t,Pn,Vi);break;case 3:if(gs(t,i),(i&130023424)===i&&(e=Ph+500-Xt(),10<e)){if(tc(t,0)!==0)break;if(s=t.suspendedLanes,(s&i)!==i){Tn(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=Pd(Vs.bind(null,t,Pn,Vi),e);break}Vs(t,Pn,Vi);break;case 4:if(gs(t,i),(i&4194240)===i)break;for(e=t.eventTimes,s=-1;0<i;){var o=31-gi(i);r=1<<o,o=e[o],o>s&&(s=o),i&=~r}if(i=s,i=Xt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*M_(i/1960))-i,10<i){t.timeoutHandle=Pd(Vs.bind(null,t,Pn,Vi),i);break}Vs(t,Pn,Vi);break;case 5:Vs(t,Pn,Vi);break;default:throw Error(ye(329))}}}return Un(t,Xt()),t.callbackNode===n?Xx.bind(null,t):null}function Qd(t,e){var n=Ka;return t.current.memoizedState.isDehydrated&&($s(t,e).flags|=256),t=yc(t,e),t!==2&&(e=Pn,Pn=n,e!==null&&Zd(e)),t}function Zd(t){Pn===null?Pn=t:Pn.push.apply(Pn,t)}function E_(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var s=n[i],r=s.getSnapshot;s=s.value;try{if(!vi(r(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function gs(t,e){for(e&=~Nh,e&=~Vc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-gi(e),i=1<<n;t[n]=-1,e&=~i}}function Dm(t){if(_t&6)throw Error(ye(327));qr();var e=tc(t,0);if(!(e&1))return Un(t,Xt()),null;var n=yc(t,e);if(t.tag!==0&&n===2){var i=Ed(t);i!==0&&(e=i,n=Qd(t,i))}if(n===1)throw n=xo,$s(t,0),gs(t,e),Un(t,Xt()),n;if(n===6)throw Error(ye(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Vs(t,Pn,Vi),Un(t,Xt()),null}function Lh(t,e){var n=_t;_t|=1;try{return t(e)}finally{_t=n,_t===0&&(na=Xt()+500,Bc&&Fs())}}function nr(t){ys!==null&&ys.tag===0&&!(_t&6)&&qr();var e=_t;_t|=1;var n=ti.transition,i=bt;try{if(ti.transition=null,bt=1,t)return t()}finally{bt=i,ti.transition=n,_t=e,!(_t&6)&&Fs()}}function Ih(){Bn=jr.current,It(jr)}function $s(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,J1(n)),Kt!==null)for(n=Kt.return;n!==null;){var i=n;switch(hh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&ac();break;case 3:ea(),It(Dn),It(yn),Mh();break;case 5:Sh(i);break;case 4:ea();break;case 13:It(zt);break;case 19:It(zt);break;case 10:xh(i.type._context);break;case 22:case 23:Ih()}n=n.return}if(ln=t,Kt=t=Rs(t.current,null),dn=Bn=e,en=0,xo=null,Nh=Vc=tr=0,Pn=Ka=null,Xs!==null){for(e=0;e<Xs.length;e++)if(n=Xs[e],i=n.interleaved,i!==null){n.interleaved=null;var s=i.next,r=n.pending;if(r!==null){var o=r.next;r.next=s,i.next=o}n.pending=i}Xs=null}return t}function qx(t,e){do{var n=Kt;try{if(gh(),Ol.current=mc,pc){for(var i=jt.memoizedState;i!==null;){var s=i.queue;s!==null&&(s.pending=null),i=i.next}pc=!1}if(er=0,on=Jt=jt=null,$a=!1,po=0,Rh.current=null,n===null||n.return===null){en=1,xo=e,Kt=null;break}e:{var r=t,o=n.return,l=n,c=e;if(e=dn,l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,h=l,m=h.tag;if(!(h.mode&1)&&(m===0||m===11||m===15)){var d=h.alternate;d?(h.updateQueue=d.updateQueue,h.memoizedState=d.memoizedState,h.lanes=d.lanes):(h.updateQueue=null,h.memoizedState=null)}var p=Sm(o);if(p!==null){p.flags&=-257,Mm(p,o,l,r,e),p.mode&1&&_m(r,u,e),e=p,c=u;var y=e.updateQueue;if(y===null){var _=new Set;_.add(c),e.updateQueue=_}else y.add(c);break e}else{if(!(e&1)){_m(r,u,e),Dh();break e}c=Error(ye(426))}}else if(Ut&&l.mode&1){var x=Sm(o);if(x!==null){!(x.flags&65536)&&(x.flags|=256),Mm(x,o,l,r,e),ph(ta(c,l));break e}}r=c=ta(c,l),en!==4&&(en=2),Ka===null?Ka=[r]:Ka.push(r),r=o;do{switch(r.tag){case 3:r.flags|=65536,e&=-e,r.lanes|=e;var f=Nx(r,c,e);pm(r,f);break e;case 1:l=c;var g=r.type,M=r.stateNode;if(!(r.flags&128)&&(typeof g.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(As===null||!As.has(M)))){r.flags|=65536,e&=-e,r.lanes|=e;var S=Px(r,l,e);pm(r,S);break e}}r=r.return}while(r!==null)}Kx(n)}catch(b){e=b,Kt===n&&n!==null&&(Kt=n=n.return);continue}break}while(!0)}function $x(){var t=gc.current;return gc.current=mc,t===null?mc:t}function Dh(){(en===0||en===3||en===2)&&(en=4),ln===null||!(tr&268435455)&&!(Vc&268435455)||gs(ln,dn)}function yc(t,e){var n=_t;_t|=2;var i=$x();(ln!==t||dn!==e)&&(Vi=null,$s(t,e));do try{w_();break}catch(s){qx(t,s)}while(!0);if(gh(),_t=n,gc.current=i,Kt!==null)throw Error(ye(261));return ln=null,dn=0,en}function w_(){for(;Kt!==null;)Yx(Kt)}function T_(){for(;Kt!==null&&!Ky();)Yx(Kt)}function Yx(t){var e=Zx(t.alternate,t,Bn);t.memoizedProps=t.pendingProps,e===null?Kx(t):Kt=e,Rh.current=null}function Kx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=v_(n,e),n!==null){n.flags&=32767,Kt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{en=6,Kt=null;return}}else if(n=x_(n,e,Bn),n!==null){Kt=n;return}if(e=e.sibling,e!==null){Kt=e;return}Kt=e=t}while(e!==null);en===0&&(en=5)}function Vs(t,e,n){var i=bt,s=ti.transition;try{ti.transition=null,bt=1,b_(t,e,n,i)}finally{ti.transition=s,bt=i}return null}function b_(t,e,n,i){do qr();while(ys!==null);if(_t&6)throw Error(ye(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ye(177));t.callbackNode=null,t.callbackPriority=0;var r=n.lanes|n.childLanes;if(a1(t,r),t===ln&&(Kt=ln=null,dn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||sl||(sl=!0,Jx(ec,function(){return qr(),null})),r=(n.flags&15990)!==0,n.subtreeFlags&15990||r){r=ti.transition,ti.transition=null;var o=bt;bt=1;var l=_t;_t|=4,Rh.current=null,__(t,n),Vx(n,t),X1(Rd),nc=!!Cd,Rd=Cd=null,t.current=n,S_(n),Qy(),_t=l,bt=o,ti.transition=r}else t.current=n;if(sl&&(sl=!1,ys=t,vc=s),r=t.pendingLanes,r===0&&(As=null),e1(n.stateNode),Un(t,Xt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],i(s.value,{componentStack:s.stack,digest:s.digest});if(xc)throw xc=!1,t=Yd,Yd=null,t;return vc&1&&t.tag!==0&&qr(),r=t.pendingLanes,r&1?t===Kd?Qa++:(Qa=0,Kd=t):Qa=0,Fs(),null}function qr(){if(ys!==null){var t=N0(vc),e=ti.transition,n=bt;try{if(ti.transition=null,bt=16>t?16:t,ys===null)var i=!1;else{if(t=ys,ys=null,vc=0,_t&6)throw Error(ye(331));var s=_t;for(_t|=4,Be=t.current;Be!==null;){var r=Be,o=r.child;if(Be.flags&16){var l=r.deletions;if(l!==null){for(var c=0;c<l.length;c++){var u=l[c];for(Be=u;Be!==null;){var h=Be;switch(h.tag){case 0:case 11:case 15:Ya(8,h,r)}var m=h.child;if(m!==null)m.return=h,Be=m;else for(;Be!==null;){h=Be;var d=h.sibling,p=h.return;if(jx(h),h===u){Be=null;break}if(d!==null){d.return=p,Be=d;break}Be=p}}}var y=r.alternate;if(y!==null){var _=y.child;if(_!==null){y.child=null;do{var x=_.sibling;_.sibling=null,_=x}while(_!==null)}}Be=r}}if(r.subtreeFlags&2064&&o!==null)o.return=r,Be=o;else e:for(;Be!==null;){if(r=Be,r.flags&2048)switch(r.tag){case 0:case 11:case 15:Ya(9,r,r.return)}var f=r.sibling;if(f!==null){f.return=r.return,Be=f;break e}Be=r.return}}var g=t.current;for(Be=g;Be!==null;){o=Be;var M=o.child;if(o.subtreeFlags&2064&&M!==null)M.return=o,Be=M;else e:for(o=g;Be!==null;){if(l=Be,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:Hc(9,l)}}catch(b){Ht(l,l.return,b)}if(l===o){Be=null;break e}var S=l.sibling;if(S!==null){S.return=l.return,Be=S;break e}Be=l.return}}if(_t=s,Fs(),Ni&&typeof Ni.onPostCommitFiberRoot=="function")try{Ni.onPostCommitFiberRoot(kc,t)}catch{}i=!0}return i}finally{bt=n,ti.transition=e}}return!1}function km(t,e,n){e=ta(n,e),e=Nx(t,e,1),t=bs(t,e,1),e=Tn(),t!==null&&(bo(t,1,e),Un(t,e))}function Ht(t,e,n){if(t.tag===3)km(t,t,n);else for(;e!==null;){if(e.tag===3){km(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(As===null||!As.has(i))){t=ta(n,t),t=Px(e,t,1),e=bs(e,t,1),t=Tn(),e!==null&&(bo(e,1,t),Un(e,t));break}}e=e.return}}function A_(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Tn(),t.pingedLanes|=t.suspendedLanes&n,ln===t&&(dn&n)===n&&(en===4||en===3&&(dn&130023424)===dn&&500>Xt()-Ph?$s(t,0):Nh|=n),Un(t,e)}function Qx(t,e){e===0&&(t.mode&1?(e=$o,$o<<=1,!($o&130023424)&&($o=4194304)):e=1);var n=Tn();t=es(t,e),t!==null&&(bo(t,e,n),Un(t,n))}function C_(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Qx(t,n)}function R_(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ye(314))}i!==null&&i.delete(e),Qx(t,n)}var Zx;Zx=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Dn.current)Ln=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Ln=!1,g_(t,e,n);Ln=!!(t.flags&131072)}else Ln=!1,Ut&&e.flags&1048576&&nx(e,cc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Bl(t,e),t=e.pendingProps;var s=Qr(e,yn.current);Xr(e,n),s=wh(null,e,i,t,s,n);var r=Th();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,kn(i)?(r=!0,oc(e)):r=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,yh(e),s.updater=Gc,e.stateNode=s,s._reactInternals=e,Od(e,i,t,n),e=jd(null,e,i,!0,r,n)):(e.tag=0,Ut&&r&&fh(e),En(null,e,s,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Bl(t,e),t=e.pendingProps,s=i._init,i=s(i._payload),e.type=i,s=e.tag=P_(i),t=ui(i,t),s){case 0:e=Bd(null,e,i,t,n);break e;case 1:e=Tm(null,e,i,t,n);break e;case 11:e=Em(null,e,i,t,n);break e;case 14:e=wm(null,e,i,ui(i.type,t),n);break e}throw Error(ye(306,i,""))}return e;case 0:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:ui(i,s),Bd(t,e,i,s,n);case 1:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:ui(i,s),Tm(t,e,i,s,n);case 3:e:{if(kx(e),t===null)throw Error(ye(387));i=e.pendingProps,r=e.memoizedState,s=r.element,lx(t,e),fc(e,i,null,n);var o=e.memoizedState;if(i=o.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=r,e.memoizedState=r,e.flags&256){s=ta(Error(ye(423)),e),e=bm(t,e,i,n,s);break e}else if(i!==s){s=ta(Error(ye(424)),e),e=bm(t,e,i,n,s);break e}else for(Hn=Ts(e.stateNode.containerInfo.firstChild),Vn=e,Ut=!0,fi=null,n=ax(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Zr(),i===s){e=ts(t,e,n);break e}En(t,e,i,n)}e=e.child}return e;case 5:return cx(e),t===null&&kd(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,o=s.children,Nd(i,s)?o=null:r!==null&&Nd(i,r)&&(e.flags|=32),Dx(t,e),En(t,e,o,n),e.child;case 6:return t===null&&kd(e),null;case 13:return Ux(t,e,n);case 4:return _h(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Jr(e,null,i,n):En(t,e,i,n),e.child;case 11:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:ui(i,s),Em(t,e,i,s,n);case 7:return En(t,e,e.pendingProps,n),e.child;case 8:return En(t,e,e.pendingProps.children,n),e.child;case 12:return En(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,s=e.pendingProps,r=e.memoizedProps,o=s.value,Nt(uc,i._currentValue),i._currentValue=o,r!==null)if(vi(r.value,o)){if(r.children===s.children&&!Dn.current){e=ts(t,e,n);break e}}else for(r=e.child,r!==null&&(r.return=e);r!==null;){var l=r.dependencies;if(l!==null){o=r.child;for(var c=l.firstContext;c!==null;){if(c.context===i){if(r.tag===1){c=Yi(-1,n&-n),c.tag=2;var u=r.updateQueue;if(u!==null){u=u.shared;var h=u.pending;h===null?c.next=c:(c.next=h.next,h.next=c),u.pending=c}}r.lanes|=n,c=r.alternate,c!==null&&(c.lanes|=n),Ud(r.return,n,e),l.lanes|=n;break}c=c.next}}else if(r.tag===10)o=r.type===e.type?null:r.child;else if(r.tag===18){if(o=r.return,o===null)throw Error(ye(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Ud(o,n,e),o=r.sibling}else o=r.child;if(o!==null)o.return=r;else for(o=r;o!==null;){if(o===e){o=null;break}if(r=o.sibling,r!==null){r.return=o.return,o=r;break}o=o.return}r=o}En(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,i=e.pendingProps.children,Xr(e,n),s=ni(s),i=i(s),e.flags|=1,En(t,e,i,n),e.child;case 14:return i=e.type,s=ui(i,e.pendingProps),s=ui(i.type,s),wm(t,e,i,s,n);case 15:return Lx(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:ui(i,s),Bl(t,e),e.tag=1,kn(i)?(t=!0,oc(e)):t=!1,Xr(e,n),Rx(e,i,s),Od(e,i,s,n),jd(null,e,i,!0,t,n);case 19:return Fx(t,e,n);case 22:return Ix(t,e,n)}throw Error(ye(156,e.tag))};function Jx(t,e){return b0(t,e)}function N_(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(t,e,n,i){return new N_(t,e,n,i)}function kh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function P_(t){if(typeof t=="function")return kh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===eh)return 11;if(t===th)return 14}return 2}function Rs(t,e){var n=t.alternate;return n===null?(n=ei(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Hl(t,e,n,i,s,r){var o=2;if(i=t,typeof t=="function")kh(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Pr:return Ys(n.children,s,r,e);case Jf:o=8,s|=8;break;case ld:return t=ei(12,n,e,s|2),t.elementType=ld,t.lanes=r,t;case cd:return t=ei(13,n,e,s),t.elementType=cd,t.lanes=r,t;case ud:return t=ei(19,n,e,s),t.elementType=ud,t.lanes=r,t;case c0:return Wc(n,s,r,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case o0:o=10;break e;case l0:o=9;break e;case eh:o=11;break e;case th:o=14;break e;case fs:o=16,i=null;break e}throw Error(ye(130,t==null?t:typeof t,""))}return e=ei(o,n,e,s),e.elementType=t,e.type=i,e.lanes=r,e}function Ys(t,e,n,i){return t=ei(7,t,i,e),t.lanes=n,t}function Wc(t,e,n,i){return t=ei(22,t,i,e),t.elementType=c0,t.lanes=n,t.stateNode={isHidden:!1},t}function Au(t,e,n){return t=ei(6,t,null,e),t.lanes=n,t}function Cu(t,e,n){return e=ei(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function L_(t,e,n,i,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=lu(0),this.expirationTimes=lu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lu(0),this.identifierPrefix=i,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Uh(t,e,n,i,s,r,o,l,c){return t=new L_(t,e,n,l,c),e===1?(e=1,r===!0&&(e|=8)):e=0,r=ei(3,null,null,e),t.current=r,r.stateNode=t,r.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},yh(r),t}function I_(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Nr,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function ev(t){if(!t)return Ps;t=t._reactInternals;e:{if(or(t)!==t||t.tag!==1)throw Error(ye(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(kn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ye(171))}if(t.tag===1){var n=t.type;if(kn(n))return ex(t,n,e)}return e}function tv(t,e,n,i,s,r,o,l,c){return t=Uh(n,i,!0,t,s,r,o,l,c),t.context=ev(null),n=t.current,i=Tn(),s=Cs(n),r=Yi(i,s),r.callback=e??null,bs(n,r,s),t.current.lanes=s,bo(t,s,i),Un(t,i),t}function Xc(t,e,n,i){var s=e.current,r=Tn(),o=Cs(s);return n=ev(n),e.context===null?e.context=n:e.pendingContext=n,e=Yi(r,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=bs(s,e,o),t!==null&&(xi(t,s,o,r),Fl(t,s,o)),o}function _c(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Um(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Fh(t,e){Um(t,e),(t=t.alternate)&&Um(t,e)}function D_(){return null}var nv=typeof reportError=="function"?reportError:function(t){console.error(t)};function Oh(t){this._internalRoot=t}qc.prototype.render=Oh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ye(409));Xc(t,e,null,null)};qc.prototype.unmount=Oh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;nr(function(){Xc(null,t,null,null)}),e[Ji]=null}};function qc(t){this._internalRoot=t}qc.prototype.unstable_scheduleHydration=function(t){if(t){var e=I0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ms.length&&e!==0&&e<ms[n].priority;n++);ms.splice(n,0,t),n===0&&k0(t)}};function zh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function $c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Fm(){}function k_(t,e,n,i,s){if(s){if(typeof i=="function"){var r=i;i=function(){var u=_c(o);r.call(u)}}var o=tv(e,i,t,0,null,!1,!1,"",Fm);return t._reactRootContainer=o,t[Ji]=o.current,lo(t.nodeType===8?t.parentNode:t),nr(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof i=="function"){var l=i;i=function(){var u=_c(c);l.call(u)}}var c=Uh(t,0,!1,null,null,!1,!1,"",Fm);return t._reactRootContainer=c,t[Ji]=c.current,lo(t.nodeType===8?t.parentNode:t),nr(function(){Xc(e,c,n,i)}),c}function Yc(t,e,n,i,s){var r=n._reactRootContainer;if(r){var o=r;if(typeof s=="function"){var l=s;s=function(){var c=_c(o);l.call(c)}}Xc(e,o,t,s)}else o=k_(n,e,t,s,i);return _c(o)}P0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Oa(e.pendingLanes);n!==0&&(sh(e,n|1),Un(e,Xt()),!(_t&6)&&(na=Xt()+500,Fs()))}break;case 13:nr(function(){var i=es(t,1);if(i!==null){var s=Tn();xi(i,t,1,s)}}),Fh(t,1)}};rh=function(t){if(t.tag===13){var e=es(t,134217728);if(e!==null){var n=Tn();xi(e,t,134217728,n)}Fh(t,134217728)}};L0=function(t){if(t.tag===13){var e=Cs(t),n=es(t,e);if(n!==null){var i=Tn();xi(n,t,e,i)}Fh(t,e)}};I0=function(){return bt};D0=function(t,e){var n=bt;try{return bt=t,e()}finally{bt=n}};_d=function(t,e,n){switch(e){case"input":if(hd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var s=zc(i);if(!s)throw Error(ye(90));d0(i),hd(i,s)}}}break;case"textarea":h0(t,n);break;case"select":e=n.value,e!=null&&Gr(t,!!n.multiple,e,!1)}};_0=Lh;S0=nr;var U_={usingClientEntryPoint:!1,Events:[Co,kr,zc,v0,y0,Lh]},Ca={findFiberByHostInstance:Ws,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},F_={bundleType:Ca.bundleType,version:Ca.version,rendererPackageName:Ca.rendererPackageName,rendererConfig:Ca.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ns.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=w0(t),t===null?null:t.stateNode},findFiberByHostInstance:Ca.findFiberByHostInstance||D_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var rl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!rl.isDisabled&&rl.supportsFiber)try{kc=rl.inject(F_),Ni=rl}catch{}}Xn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=U_;Xn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!zh(e))throw Error(ye(200));return I_(t,e,null,n)};Xn.createRoot=function(t,e){if(!zh(t))throw Error(ye(299));var n=!1,i="",s=nv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=Uh(t,1,!1,null,null,n,!1,i,s),t[Ji]=e.current,lo(t.nodeType===8?t.parentNode:t),new Oh(e)};Xn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ye(188)):(t=Object.keys(t).join(","),Error(ye(268,t)));return t=w0(e),t=t===null?null:t.stateNode,t};Xn.flushSync=function(t){return nr(t)};Xn.hydrate=function(t,e,n){if(!$c(e))throw Error(ye(200));return Yc(null,t,e,!0,n)};Xn.hydrateRoot=function(t,e,n){if(!zh(t))throw Error(ye(405));var i=n!=null&&n.hydratedSources||null,s=!1,r="",o=nv;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=tv(e,null,t,1,n??null,s,!1,r,o),t[Ji]=e.current,lo(t),i)for(t=0;t<i.length;t++)n=i[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new qc(e)};Xn.render=function(t,e,n){if(!$c(e))throw Error(ye(200));return Yc(null,t,e,!1,n)};Xn.unmountComponentAtNode=function(t){if(!$c(t))throw Error(ye(40));return t._reactRootContainer?(nr(function(){Yc(null,null,t,!1,function(){t._reactRootContainer=null,t[Ji]=null})}),!0):!1};Xn.unstable_batchedUpdates=Lh;Xn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!$c(n))throw Error(ye(200));if(t==null||t._reactInternals===void 0)throw Error(ye(38));return Yc(t,e,n,!1,i)};Xn.version="18.3.1-next-f1338f8080-20240426";function iv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(iv)}catch(t){console.error(t)}}iv(),i0.exports=Xn;var O_=i0.exports,Om=O_;ad.createRoot=Om.createRoot,ad.hydrateRoot=Om.hydrateRoot;/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z_=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),sv=(...t)=>t.filter((e,n,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var B_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=Y.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:s="",children:r,iconNode:o,...l},c)=>Y.createElement("svg",{ref:c,...B_,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:sv("lucide",s),...l},[...o.map(([u,h])=>Y.createElement(u,h)),...Array.isArray(r)?r:[r]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ne=(t,e)=>{const n=Y.forwardRef(({className:i,...s},r)=>Y.createElement(j_,{ref:r,iconNode:e,className:sv(`lucide-${z_(t)}`,i),...s}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=Ne("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=Ne("Anchor",[["path",{d:"M12 22V8",key:"qkxhtm"}],["path",{d:"M5 12H2a10 10 0 0 0 20 0h-3",key:"1hv3nh"}],["circle",{cx:"12",cy:"5",r:"3",key:"rqqgnr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_=Ne("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jd=Ne("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=Ne("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=Ne("BookCheck",[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",key:"k3hazp"}],["path",{d:"m9 9.5 2 2 4-4",key:"1dth82"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=Ne("BookOpenCheck",[["path",{d:"M12 21V7",key:"gj6g52"}],["path",{d:"m16 12 2 2 4-4",key:"mdajum"}],["path",{d:"M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3",key:"8arnkb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=Ne("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=Ne("Bookmark",[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ef=Ne("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=Ne("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bh=Ne("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=Ne("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tf=Ne("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=Ne("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sc=Ne("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mc=Ne("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=Ne("CircleArrowDown",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 8v8",key:"napkw2"}],["path",{d:"m8 12 4 4 4-4",key:"k98ssh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ls=Ne("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nf=Ne("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zm=Ne("Circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jh=Ne("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=Ne("Coins",[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=Ne("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=Ne("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sf=Ne("Crown",[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=Ne("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=Ne("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=Ne("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=Ne("FileCode2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=Ne("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=Ne("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=Ne("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=Ne("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=Ne("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=Ne("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bm=Ne("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jm=Ne("KeyRound",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=Ne("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gm=Ne("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=Ne("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=Ne("MemoryStick",[["path",{d:"M6 19v-3",key:"1nvgqn"}],["path",{d:"M10 19v-3",key:"iu8nkm"}],["path",{d:"M14 19v-3",key:"kcehxu"}],["path",{d:"M18 19v-3",key:"1vh91z"}],["path",{d:"M8 11V9",key:"63erz4"}],["path",{d:"M16 11V9",key:"fru6f3"}],["path",{d:"M12 11V9",key:"ha00sb"}],["path",{d:"M2 15h20",key:"16ne18"}],["path",{d:"M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.1a2 2 0 0 0 0 3.837V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5.1a2 2 0 0 0 0-3.837Z",key:"lhddv3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=Ne("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vo=Ne("MonitorPlay",[["path",{d:"M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z",key:"1pctta"}],["path",{d:"M12 17v4",key:"1riwvh"}],["path",{d:"M8 21h8",key:"1ev6f3"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2",key:"x3v2xh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=Ne("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hm=Ne("PackageCheck",[["path",{d:"m16 16 2 2 4-4",key:"gfu2re"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=Ne("PenTool",[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=Ne("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=Ne("Printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fv=Ne("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=Ne("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=Ne("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pv=Ne("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=Ne("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh=Ne("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ii=Ne("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=Ne("Ship",[["path",{d:"M12 10.189V14",key:"1p8cqu"}],["path",{d:"M12 2v3",key:"qbqxhf"}],["path",{d:"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6",key:"qpkstq"}],["path",{d:"M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76",key:"7tigtc"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"1924j5"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=Ne("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=Ne("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ia=Ne("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=Ne("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=Ne("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=Ne("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=Ne("TrainFront",[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1",key:"1v71zp"}],["path",{d:"m9 15-1-1",key:"1yrq24"}],["path",{d:"m15 15 1-1",key:"1t0d6s"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z",key:"1p0hjs"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m16 19 2 3",key:"xo31yx"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=Ne("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=Ne("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=Ne("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=Ne("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=Ne("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xh=Ne("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),ES="/api";async function Pt(t,e={}){const n=await fetch(`${ES}${t}`,{headers:{"Content-Type":"application/json",...e.headers||{}},...e}),i=await n.json();if(!n.ok)throw new Error(i.error||`Request failed (${n.status})`);return i}const mt={getFields:()=>Pt("/fields"),getHealth:(t="CS")=>Pt(`/health?field=${encodeURIComponent(t)}`),getSyllabus:(t="CS")=>Pt(`/syllabus?field=${encodeURIComponent(t)}`),getPapers:(t="CS")=>Pt(`/papers?field=${encodeURIComponent(t)}`),getPaperDetail:(t,e="CS",n=!1)=>Pt(`/papers/${encodeURIComponent(t)}?field=${encodeURIComponent(e)}&includeOut=${n?"1":"0"}`),solveAssist:t=>Pt("/questions/solve-assist",{method:"POST",body:JSON.stringify(t)}),getMlMetrics:(t="CS")=>Pt(`/ml/metrics?field=${encodeURIComponent(t)}`),classifyQuestion:t=>Pt("/ml/classify",{method:"POST",body:JSON.stringify({text:t})}),retrainMl:()=>Pt("/ml/retrain",{method:"POST"}),startExam:t=>Pt("/exams/start",{method:"POST",body:JSON.stringify(t)}),saveExam:(t,e)=>Pt(`/exams/${encodeURIComponent(t)}/save`,{method:"POST",body:JSON.stringify(e)}),submitExam:(t,e)=>Pt(`/exams/${encodeURIComponent(t)}/submit`,{method:"POST",body:JSON.stringify(e)}),getExamHistory:(t=null)=>Pt(`/exams/history${t?`?field=${encodeURIComponent(t)}`:""}`),getExamAttempt:t=>Pt(`/exams/${encodeURIComponent(t)}`),getProgress:()=>Pt("/progress"),saveProgress:t=>Pt("/progress",{method:"POST",body:JSON.stringify(t)}),startStudySession:(t="CS")=>Pt("/sessions/start",{method:"POST",body:JSON.stringify({field:t})}),heartbeatStudySession:(t,e)=>Pt("/sessions/heartbeat",{method:"POST",body:JSON.stringify({sessionId:t,field:e})}),endStudySession:t=>Pt("/sessions/end",{method:"POST",body:JSON.stringify({sessionId:t})}),getStudyCalendar:()=>Pt("/sessions/calendar"),getLicenseStatus:()=>Pt("/license/status"),verifyLicense:t=>Pt("/license/verify",{method:"POST",body:JSON.stringify(t||{})}),getVerificationReport:()=>Pt("/verification-report"),getSystemMetrics:()=>Pt("/system/metrics"),optimizeSystemMemory:()=>Pt("/system/optimize",{method:"POST"})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qh="187",wS=0,Vm=1,TS=2,Vl=1,xv=2,Ba=3,ir=0,Fn=1,hi=2,$r=0,Za=1,Wm=2,Xm=3,qm=4,bS=5,Rr=100,AS=101,CS=102,RS=103,NS=104,PS=200,LS=201,IS=202,DS=203,vv=204,yv=205,kS=206,US=207,FS=208,OS=209,zS=210,BS=211,jS=212,GS=213,HS=214,rf=0,af=1,of=2,yo=3,lf=4,cf=5,uf=6,df=7,_v=0,VS=1,WS=2,Ki=0,Sv=1,Mv=2,Ev=3,$h=4,wv=5,Tv=6,bv=7,Av=300,sa=301,_o=302,Ru=303,Nu=304,So=1e3,$i=1001,ff=1002,un=1003,XS=1004,al=1005,In=1006,Pu=1007,_s=1008,Gn=1009,Cv=1010,Rv=1011,Mo=1012,Yh=1013,Di=1014,Ci=1015,ki=1016,Kh=1017,Qh=1018,ra=1020,Nv=35902,Pv=35899,Lv=1021,Iv=1022,Ri=1023,Is=1026,Ss=1027,Dv=1028,Zh=1029,sr=1030,Jh=1031,ep=1033,Wl=33776,Xl=33777,ql=33778,$l=33779,hf=35840,pf=35841,mf=35842,gf=35843,xf=36196,vf=37492,yf=37496,_f=37488,Sf=37489,Ec=37490,Mf=37491,Ef=37808,wf=37809,Tf=37810,bf=37811,Af=37812,Cf=37813,Rf=37814,Nf=37815,Pf=37816,Lf=37817,If=37818,Df=37819,kf=37820,Uf=37821,Ff=36492,Of=36494,zf=36495,Bf=36283,jf=36284,wc=36285,Gf=36286,qS=3200,Hf=0,$S=1,xs="",wn="srgb",Tc="srgb-linear",bc="linear",Tt="srgb",Lu=7680,YS=519,KS=512,QS=513,ZS=514,kv=515,JS=516,eM=517,Uv=518,Fv=519,tM=35044,$m="300 es",mi=2e3,Eo=2001;function nM(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ac(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function iM(){const t=Ac("canvas");return t.style.display="block",t}const Ym={};function Km(...t){const e="THREE."+t.shift();console.log(e,...t)}function Ov(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ke(...t){t=Ov(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Mt(...t){t=Ov(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Yl(...t){const e=t.join(" ");e in Ym||(Ym[e]=!0,Ke(...t))}function sM(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const rM={[rf]:rf,[of]:uf,[lf]:lf,[yo]:cf,[af]:af,[uf]:of,[df]:df,[cf]:yo};class lr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Iu=Math.PI/180,Cc=180/Math.PI;function No(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[t&255]+mn[t>>8&255]+mn[t>>16&255]+mn[t>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function xt(t,e,n){return Math.max(e,Math.min(n,t))}function aM(t,e){return(t%e+e)%e}function Du(t,e,n){return(1-n)*t+n*e}function oM(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function tp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lM(t,e){if(e.constructor===Float32Array)return t;const n=tp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function cM(t,e){if(e.constructor===Float32Array)return t;const n=tp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const dp=class dp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=xt(this.x,e.x,n.x),this.y=xt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=xt(this.x,e,n),this.y=xt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dp.prototype.isVector2=!0;let ft=dp;class fa{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,o,l){let c=i[s+0],u=i[s+1],h=i[s+2],m=i[s+3],d=r[o+0],p=r[o+1],y=r[o+2],_=r[o+3];if(m!==_||c!==d||u!==p||h!==y){let x=c*d+u*p+h*y+m*_;x<0&&(d=-d,p=-p,y=-y,_=-_,x=-x);let f=1-l;if(x<.9995){const g=Math.acos(x),M=Math.sin(g);f=Math.sin(f*g)/M,l=Math.sin(l*g)/M,c=c*f+d*l,u=u*f+p*l,h=h*f+y*l,m=m*f+_*l}else{c=c*f+d*l,u=u*f+p*l,h=h*f+y*l,m=m*f+_*l;const g=1/Math.sqrt(c*c+u*u+h*h+m*m);c*=g,u*=g,h*=g,m*=g}}e[n]=c,e[n+1]=u,e[n+2]=h,e[n+3]=m}static multiplyQuaternionsFlat(e,n,i,s,r,o){const l=i[s],c=i[s+1],u=i[s+2],h=i[s+3],m=r[o],d=r[o+1],p=r[o+2],y=r[o+3];return e[n]=l*y+h*m+c*p-u*d,e[n+1]=c*y+h*d+u*m-l*p,e[n+2]=u*y+h*p+l*d-c*m,e[n+3]=h*y-l*m-c*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,c=Math.sin,u=l(i/2),h=l(s/2),m=l(r/2),d=c(i/2),p=c(s/2),y=c(r/2);switch(o){case"XYZ":this._x=d*h*m+u*p*y,this._y=u*p*m-d*h*y,this._z=u*h*y+d*p*m,this._w=u*h*m-d*p*y;break;case"YXZ":this._x=d*h*m+u*p*y,this._y=u*p*m-d*h*y,this._z=u*h*y-d*p*m,this._w=u*h*m+d*p*y;break;case"ZXY":this._x=d*h*m-u*p*y,this._y=u*p*m+d*h*y,this._z=u*h*y+d*p*m,this._w=u*h*m-d*p*y;break;case"ZYX":this._x=d*h*m-u*p*y,this._y=u*p*m+d*h*y,this._z=u*h*y-d*p*m,this._w=u*h*m+d*p*y;break;case"YZX":this._x=d*h*m+u*p*y,this._y=u*p*m+d*h*y,this._z=u*h*y-d*p*m,this._w=u*h*m-d*p*y;break;case"XZY":this._x=d*h*m-u*p*y,this._y=u*p*m-d*h*y,this._z=u*h*y+d*p*m,this._w=u*h*m+d*p*y;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],s=n[4],r=n[8],o=n[1],l=n[5],c=n[9],u=n[2],h=n[6],m=n[10],d=i+l+m;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-u)*p,this._z=(o-s)*p}else if(i>l&&i>m){const p=2*Math.sqrt(1+i-l-m);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+u)/p}else if(l>m){const p=2*Math.sqrt(1+l-i-m);this._w=(r-u)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+m-i-l);this._w=(o-s)/p,this._x=(r+u)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,s=e._y,r=e._z,o=e._w,l=n._x,c=n._y,u=n._z,h=n._w;return this._x=i*h+o*l+s*u-r*c,this._y=s*h+o*c+r*l-i*u,this._z=r*h+o*u+i*c-s*l,this._w=o*h-i*l-s*c-r*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let c=1-n;if(l<.9995){const u=Math.acos(l),h=Math.sin(u);c=Math.sin(c*u)/h,n=Math.sin(n*u)/h,this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+o*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const fp=class fp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Qm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Qm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,c=e.w,u=2*(o*s-l*i),h=2*(l*n-r*s),m=2*(r*i-o*n);return this.x=n+c*u+o*m-l*h,this.y=i+c*h+l*u-r*m,this.z=s+c*m+r*h-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=xt(this.x,e.x,n.x),this.y=xt(this.y,e.y,n.y),this.z=xt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=xt(this.x,e,n),this.y=xt(this.y,e,n),this.z=xt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,s=e.y,r=e.z,o=n.x,l=n.y,c=n.z;return this.x=s*c-r*l,this.y=r*o-i*c,this.z=i*l-s*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ku.copy(this).projectOnVector(e),this.sub(ku)}reflect(e){return this.sub(ku.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fp.prototype.isVector3=!0;let X=fp;const ku=new X,Qm=new fa,hp=class hp{constructor(e,n,i,s,r,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,l,c,u)}set(e,n,i,s,r,o,l,c,u){const h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=n,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],l=i[3],c=i[6],u=i[1],h=i[4],m=i[7],d=i[2],p=i[5],y=i[8],_=s[0],x=s[3],f=s[6],g=s[1],M=s[4],S=s[7],b=s[2],C=s[5],v=s[8];return r[0]=o*_+l*g+c*b,r[3]=o*x+l*M+c*C,r[6]=o*f+l*S+c*v,r[1]=u*_+h*g+m*b,r[4]=u*x+h*M+m*C,r[7]=u*f+h*S+m*v,r[2]=d*_+p*g+y*b,r[5]=d*x+p*M+y*C,r[8]=d*f+p*S+y*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],u=e[7],h=e[8];return n*o*h-n*l*u-i*r*h+i*l*c+s*r*u-s*o*c}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],u=e[7],h=e[8],m=h*o-l*u,d=l*c-h*r,p=u*r-o*c,y=n*m+i*d+s*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/y;return e[0]=m*_,e[1]=(s*u-h*i)*_,e[2]=(l*i-s*o)*_,e[3]=d*_,e[4]=(h*n-s*c)*_,e[5]=(s*r-l*n)*_,e[6]=p*_,e[7]=(i*c-u*n)*_,e[8]=(o*n-i*r)*_,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,o,l){const c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*o+u*l)+o+e,-s*u,s*c,-s*(-u*o+c*l)+l+n,0,0,1),this}scale(e,n){return Yl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uu.makeScale(e,n)),this}rotate(e){return Yl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uu.makeRotation(-e)),this}translate(e,n){return Yl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hp.prototype.isMatrix3=!0;let Ze=hp;const Uu=new Ze,Zm=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jm=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uM(){const t={enabled:!0,workingColorSpace:Tc,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?bc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Tc]:{primaries:e,whitePoint:i,transfer:bc,toXYZ:Zm,fromXYZ:Jm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:Zm,fromXYZ:Jm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),t}const gt=uM();function Qi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Yr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let xr;class dM{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xr===void 0&&(xr=Ac("canvas")),xr.width=e.width,xr.height=e.height;const s=xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=xr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ac("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Qi(n[i]/255)*255):n[i]=Qi(n[i]);return{data:n,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fM=0;class np{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fM++}),this.uuid=No(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Fu(s[o].image)):r.push(Fu(s[o]))}else r=Fu(s);i.url=r}return n||(e.images[this.uuid]=i),i}}function Fu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?dM.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let hM=0;const Ou=new X;class vn extends lr{constructor(e=vn.DEFAULT_IMAGE,n=vn.DEFAULT_MAPPING,i=$i,s=$i,r=In,o=_s,l=Ri,c=Gn,u=vn.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hM++}),this.uuid=No(),this.name="",this.source=new np(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ou).x}get height(){return this.source.getSize(Ou).y}get depth(){return this.source.getSize(Ou).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ke(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Ke(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Av)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case So:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case ff:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case So:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case ff:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Av;vn.DEFAULT_ANISOTROPY=1;const pp=class pp{constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r;const c=e.elements,u=c[0],h=c[4],m=c[8],d=c[1],p=c[5],y=c[9],_=c[2],x=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(m-_)<.01&&Math.abs(y-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+_)<.1&&Math.abs(y+x)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(u+1)/2,S=(p+1)/2,b=(f+1)/2,C=(h+d)/4,v=(m+_)/4,E=(y+x)/4;return M>S&&M>b?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=C/i,r=v/i):S>b?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=C/s,r=E/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=v/r,s=E/r),this.set(i,s,r,n),this}let g=Math.sqrt((x-y)*(x-y)+(m-_)*(m-_)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(x-y)/g,this.y=(m-_)/g,this.z=(d-h)/g,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=xt(this.x,e.x,n.x),this.y=xt(this.y,e.y,n.y),this.z=xt(this.z,e.z,n.z),this.w=xt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=xt(this.x,e,n),this.y=xt(this.y,e,n),this.z=xt(this.z,e,n),this.w=xt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pp.prototype.isVector4=!0;let Bt=pp;class pM extends lr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Bt(0,0,e,n),this.scissorTest=!1,this.viewport=new Bt(0,0,e,n),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new np(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends pM{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class zv extends vn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mM extends vn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ic=class Ic{constructor(e,n,i,s,r,o,l,c,u,h,m,d,p,y,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,l,c,u,h,m,d,p,y,_,x)}set(e,n,i,s,r,o,l,c,u,h,m,d,p,y,_,x){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=l,f[13]=c,f[2]=u,f[6]=h,f[10]=m,f[14]=d,f[3]=p,f[7]=y,f[11]=_,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ic().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,s=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){const d=o*h,p=o*m,y=l*h,_=l*m;n[0]=c*h,n[4]=-c*m,n[8]=u,n[1]=p+y*u,n[5]=d-_*u,n[9]=-l*c,n[2]=_-d*u,n[6]=y+p*u,n[10]=o*c}else if(e.order==="YXZ"){const d=c*h,p=c*m,y=u*h,_=u*m;n[0]=d+_*l,n[4]=y*l-p,n[8]=o*u,n[1]=o*m,n[5]=o*h,n[9]=-l,n[2]=p*l-y,n[6]=_+d*l,n[10]=o*c}else if(e.order==="ZXY"){const d=c*h,p=c*m,y=u*h,_=u*m;n[0]=d-_*l,n[4]=-o*m,n[8]=y+p*l,n[1]=p+y*l,n[5]=o*h,n[9]=_-d*l,n[2]=-o*u,n[6]=l,n[10]=o*c}else if(e.order==="ZYX"){const d=o*h,p=o*m,y=l*h,_=l*m;n[0]=c*h,n[4]=y*u-p,n[8]=d*u+_,n[1]=c*m,n[5]=_*u+d,n[9]=p*u-y,n[2]=-u,n[6]=l*c,n[10]=o*c}else if(e.order==="YZX"){const d=o*c,p=o*u,y=l*c,_=l*u;n[0]=c*h,n[4]=_-d*m,n[8]=y*m+p,n[1]=m,n[5]=o*h,n[9]=-l*h,n[2]=-u*h,n[6]=p*m+y,n[10]=d-_*m}else if(e.order==="XZY"){const d=o*c,p=o*u,y=l*c,_=l*u;n[0]=c*h,n[4]=-m,n[8]=u*h,n[1]=d*m+_,n[5]=o*h,n[9]=p*m-y,n[2]=y*m-p,n[6]=l*h,n[10]=_*m+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gM,e,xM)}lookAt(e,n,i){const s=this.elements;return On.subVectors(e,n),On.lengthSq()===0&&(On.z=1),On.normalize(),os.crossVectors(i,On),os.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),os.crossVectors(i,On)),os.normalize(),ol.crossVectors(On,os),s[0]=os.x,s[4]=ol.x,s[8]=On.x,s[1]=os.y,s[5]=ol.y,s[9]=On.y,s[2]=os.z,s[6]=ol.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],l=i[4],c=i[8],u=i[12],h=i[1],m=i[5],d=i[9],p=i[13],y=i[2],_=i[6],x=i[10],f=i[14],g=i[3],M=i[7],S=i[11],b=i[15],C=s[0],v=s[4],E=s[8],N=s[12],R=s[1],L=s[5],k=s[9],O=s[13],P=s[2],I=s[6],z=s[10],U=s[14],H=s[3],V=s[7],q=s[11],ne=s[15];return r[0]=o*C+l*R+c*P+u*H,r[4]=o*v+l*L+c*I+u*V,r[8]=o*E+l*k+c*z+u*q,r[12]=o*N+l*O+c*U+u*ne,r[1]=h*C+m*R+d*P+p*H,r[5]=h*v+m*L+d*I+p*V,r[9]=h*E+m*k+d*z+p*q,r[13]=h*N+m*O+d*U+p*ne,r[2]=y*C+_*R+x*P+f*H,r[6]=y*v+_*L+x*I+f*V,r[10]=y*E+_*k+x*z+f*q,r[14]=y*N+_*O+x*U+f*ne,r[3]=g*C+M*R+S*P+b*H,r[7]=g*v+M*L+S*I+b*V,r[11]=g*E+M*k+S*z+b*q,r[15]=g*N+M*O+S*U+b*ne,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],c=e[9],u=e[13],h=e[2],m=e[6],d=e[10],p=e[14],y=e[3],_=e[7],x=e[11],f=e[15],g=c*p-u*d,M=l*p-u*m,S=l*d-c*m,b=o*p-u*h,C=o*d-c*h,v=o*m-l*h;return n*(_*g-x*M+f*S)-i*(y*g-x*b+f*C)+s*(y*M-_*b+f*v)-r*(y*S-_*C+x*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10];return n*(o*h-l*u)-i*(r*h-l*c)+s*(r*u-o*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],u=e[7],h=e[8],m=e[9],d=e[10],p=e[11],y=e[12],_=e[13],x=e[14],f=e[15],g=n*l-i*o,M=n*c-s*o,S=n*u-r*o,b=i*c-s*l,C=i*u-r*l,v=s*u-r*c,E=h*_-m*y,N=h*x-d*y,R=h*f-p*y,L=m*x-d*_,k=m*f-p*_,O=d*f-p*x,P=g*O-M*k+S*L+b*R-C*N+v*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return e[0]=(l*O-c*k+u*L)*I,e[1]=(s*k-i*O-r*L)*I,e[2]=(_*v-x*C+f*b)*I,e[3]=(d*C-m*v-p*b)*I,e[4]=(c*R-o*O-u*N)*I,e[5]=(n*O-s*R+r*N)*I,e[6]=(x*S-y*v-f*M)*I,e[7]=(h*v-d*S+p*M)*I,e[8]=(o*k-l*R+u*E)*I,e[9]=(i*R-n*k-r*E)*I,e[10]=(y*C-_*S+f*g)*I,e[11]=(m*S-h*C-p*g)*I,e[12]=(l*N-o*L-c*E)*I,e[13]=(n*L-i*N+s*E)*I,e[14]=(_*M-y*b-x*g)*I,e[15]=(h*b-m*M+d*g)*I,this}scale(e){const n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=e.x,l=e.y,c=e.z,u=r*o,h=r*l;return this.set(u*o+i,u*l-s*c,u*c+s*l,0,u*l+s*c,h*l+i,h*c-s*o,0,u*c-s*l,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){const s=this.elements,r=n._x,o=n._y,l=n._z,c=n._w,u=r+r,h=o+o,m=l+l,d=r*u,p=r*h,y=r*m,_=o*h,x=o*m,f=l*m,g=c*u,M=c*h,S=c*m,b=i.x,C=i.y,v=i.z;return s[0]=(1-(_+f))*b,s[1]=(p+S)*b,s[2]=(y-M)*b,s[3]=0,s[4]=(p-S)*C,s[5]=(1-(d+f))*C,s[6]=(x+g)*C,s[7]=0,s[8]=(y+M)*v,s[9]=(x-g)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let o=vr.set(s[0],s[1],s[2]).length();const l=vr.set(s[4],s[5],s[6]).length(),c=vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),oi.copy(this);const u=1/o,h=1/l,m=1/c;return oi.elements[0]*=u,oi.elements[1]*=u,oi.elements[2]*=u,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=m,oi.elements[9]*=m,oi.elements[10]*=m,n.setFromRotationMatrix(oi),i.x=o,i.y=l,i.z=c,this}makePerspective(e,n,i,s,r,o,l=mi,c=!1){const u=this.elements,h=2*r/(n-e),m=2*r/(i-s),d=(n+e)/(n-e),p=(i+s)/(i-s);let y,_;if(c)y=r/(o-r),_=o*r/(o-r);else if(l===mi)y=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===Eo)y=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=m,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,s,r,o,l=mi,c=!1){const u=this.elements,h=2/(n-e),m=2/(i-s),d=-(n+e)/(n-e),p=-(i+s)/(i-s);let y,_;if(c)y=1/(o-r),_=o/(o-r);else if(l===mi)y=-2/(o-r),_=-(o+r)/(o-r);else if(l===Eo)y=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=m,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=y,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Ic.prototype.isMatrix4=!0;let Ft=Ic;const vr=new X,oi=new Ft,gM=new X(0,0,0),xM=new X(1,1,1),os=new X,ol=new X,On=new X,eg=new Ft,tg=new fa;class Ds{constructor(e=0,n=0,i=0,s=Ds.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],l=s[8],c=s[1],u=s[5],h=s[9],m=s[2],d=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return eg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return tg.setFromEuler(this),this.setFromQuaternion(tg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ds.DEFAULT_ORDER="XYZ";class Bv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vM=0;const ng=new X,yr=new fa,Oi=new Ft,ll=new X,Ra=new X,yM=new X,_M=new fa,ig=new X(1,0,0),sg=new X(0,1,0),rg=new X(0,0,1),ag={type:"added"},SM={type:"removed"},_r={type:"childadded",child:null},zu={type:"childremoved",child:null};class Qt extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vM++}),this.uuid=No(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new X,n=new Ds,i=new fa,s=new X(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Ze}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return yr.setFromAxisAngle(e,n),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,n){return yr.setFromAxisAngle(e,n),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(ig,e)}rotateY(e){return this.rotateOnAxis(sg,e)}rotateZ(e){return this.rotateOnAxis(rg,e)}translateOnAxis(e,n){return ng.copy(e).applyQuaternion(this.quaternion),this.position.add(ng.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(ig,e)}translateY(e){return this.translateOnAxis(sg,e)}translateZ(e){return this.translateOnAxis(rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ll.copy(e):ll.set(e,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Ra,ll,this.up):Oi.lookAt(ll,Ra,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Oi),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ag),_r.child=e,this.dispatchEvent(_r),_r.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(SM),zu.child=e,this.dispatchEvent(zu),zu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ag),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,yM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,_M,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){const m=c[u];r(e.shapes,m)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(r(e.animations,c))}}if(n){const l=o(e.geometries),c=o(e.materials),u=o(e.textures),h=o(e.images),m=o(e.shapes),d=o(e.skeletons),p=o(e.animations),y=o(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),y.length>0&&(i.nodes=y)}return i.object=s,i;function o(l){const c=[];for(const u in l){const h=l[u];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Qt.DEFAULT_UP=new X(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Mn extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const MM={type:"move"};class Bu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,o=null;const l=this._targetRay,c=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const _ of e.hand.values()){const x=n.getJointPose(_,i),f=this._getHandJoint(u,_);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}const h=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],d=h.position.distanceTo(m.position),p=.02,y=.005;u.inputState.pinching&&d>p+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(MM)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const jv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},cl={h:0,s:0,l:0};function ju(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class dt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=gt.workingColorSpace){return this.r=e,this.g=n,this.b=i,gt.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=gt.workingColorSpace){if(e=aM(e,1),n=xt(n,0,1),i=xt(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=ju(o,r,e+1/3),this.g=ju(o,r,e),this.b=ju(o,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,n=wn){function i(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=wn){const i=jv[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return gt.workingToColorSpace(gn.copy(this),e),Math.round(xt(gn.r*255,0,255))*65536+Math.round(xt(gn.g*255,0,255))*256+Math.round(xt(gn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=gt.workingColorSpace){gt.workingToColorSpace(gn.copy(this),n);const i=gn.r,s=gn.g,r=gn.b,o=Math.max(i,s,r),l=Math.min(i,s,r);let c,u;const h=(l+o)/2;if(l===o)c=0,u=0;else{const m=o-l;switch(u=h<=.5?m/(o+l):m/(2-o-l),o){case i:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-i)/m+2;break;case r:c=(i-s)/m+4;break}c/=6}return e.h=c,e.s=u,e.l=h,e}getRGB(e,n=gt.workingColorSpace){return gt.workingToColorSpace(gn.copy(this),n),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=wn){gt.workingToColorSpace(gn.copy(this),e);const n=gn.r,i=gn.g,s=gn.b;return e!==wn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+n,ls.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ls),e.getHSL(cl);const i=Du(ls.h,cl.h,n),s=Du(ls.s,cl.s,n),r=Du(ls.l,cl.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new dt;dt.NAMES=jv;class ip{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new dt(e),this.density=n}clone(){return new ip(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class EM extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ds,this.environmentIntensity=1,this.environmentRotation=new Ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const li=new X,zi=new X,Gu=new X,Bi=new X,Sr=new X,Mr=new X,og=new X,Hu=new X,Vu=new X,Wu=new X,Xu=new Bt,qu=new Bt,$u=new Bt;class pi{constructor(e=new X,n=new X,i=new X){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),li.subVectors(e,n),s.cross(li);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){li.subVectors(s,n),zi.subVectors(i,n),Gu.subVectors(e,n);const o=li.dot(li),l=li.dot(zi),c=li.dot(Gu),u=zi.dot(zi),h=zi.dot(Gu),m=o*u-l*l;if(m===0)return r.set(0,0,0),null;const d=1/m,p=(u*c-l*h)*d,y=(o*h-l*c)*d;return r.set(1-p-y,y,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,n,i,s,r,o,l,c){return this.getBarycoord(e,n,i,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(l,Bi.z),c)}static getInterpolatedAttribute(e,n,i,s,r,o){return Xu.setScalar(0),qu.setScalar(0),$u.setScalar(0),Xu.fromBufferAttribute(e,n),qu.fromBufferAttribute(e,i),$u.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xu,r.x),o.addScaledVector(qu,r.y),o.addScaledVector($u,r.z),o}static isFrontFacing(e,n,i,s){return li.subVectors(i,n),zi.subVectors(e,n),li.cross(zi).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),li.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return pi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return pi.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,s=this.b,r=this.c;let o,l;Sr.subVectors(s,i),Mr.subVectors(r,i),Hu.subVectors(e,i);const c=Sr.dot(Hu),u=Mr.dot(Hu);if(c<=0&&u<=0)return n.copy(i);Vu.subVectors(e,s);const h=Sr.dot(Vu),m=Mr.dot(Vu);if(h>=0&&m<=h)return n.copy(s);const d=c*m-h*u;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),n.copy(i).addScaledVector(Sr,o);Wu.subVectors(e,r);const p=Sr.dot(Wu),y=Mr.dot(Wu);if(y>=0&&p<=y)return n.copy(r);const _=p*u-c*y;if(_<=0&&u>=0&&y<=0)return l=u/(u-y),n.copy(i).addScaledVector(Mr,l);const x=h*y-p*m;if(x<=0&&m-h>=0&&p-y>=0)return og.subVectors(r,s),l=(m-h)/(m-h+(p-y)),n.copy(s).addScaledVector(og,l);const f=1/(x+_+d);return o=_*f,l=d*f,n.copy(i).addScaledVector(Sr,o).addScaledVector(Mr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Po{constructor(e=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ci.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ci.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ci.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ul.copy(i.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Na),dl.subVectors(this.max,Na),Er.subVectors(e.a,Na),wr.subVectors(e.b,Na),Tr.subVectors(e.c,Na),cs.subVectors(wr,Er),us.subVectors(Tr,wr),zs.subVectors(Er,Tr);let n=[0,-cs.z,cs.y,0,-us.z,us.y,0,-zs.z,zs.y,cs.z,0,-cs.x,us.z,0,-us.x,zs.z,0,-zs.x,-cs.y,cs.x,0,-us.y,us.x,0,-zs.y,zs.x,0];return!Yu(n,Er,wr,Tr,dl)||(n=[1,0,0,0,1,0,0,0,1],!Yu(n,Er,wr,Tr,dl))?!1:(fl.crossVectors(cs,us),n=[fl.x,fl.y,fl.z],Yu(n,Er,wr,Tr,dl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ji=[new X,new X,new X,new X,new X,new X,new X,new X],ci=new X,ul=new Po,Er=new X,wr=new X,Tr=new X,cs=new X,us=new X,zs=new X,Na=new X,dl=new X,fl=new X,Bs=new X;function Yu(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Bs.fromArray(t,r);const l=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),c=e.dot(Bs),u=n.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>l)return!1}return!0}const Yt=new X,hl=new ft;let wM=0;class Ks extends lr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wM++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=tM,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?tp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)hl.fromBufferAttribute(this,n),hl.applyMatrix3(e),this.setXY(n,hl.x,hl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix3(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix4(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyNormalMatrix(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.transformDirection(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):lM(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):cM(e,this.array)}}class Gv extends Ks{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Hv extends Ks{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Dt extends Ks{constructor(e,n,i){super(new Float32Array(e),n,i)}}const TM=new Po,Pa=new X,Ku=new X;class Kc{constructor(e=new X,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):TM.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);const n=Pa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Pa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(Ku)),this.expandByPoint(Pa.copy(e.center).sub(Ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let bM=0;const Qn=new Ft,Qu=new Qt,br=new X,zn=new Po,La=new Po,an=new X;class bn extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bM++}),this.uuid=No(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nM(e)?Hv:Gv)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,n,i){return Qn.makeTranslation(e,n,i),this.applyMatrix4(Qn),this}scale(e,n,i){return Qn.makeScale(e,n,i),this.applyMatrix4(Qn),this}lookAt(e){return Qu.lookAt(e),Qu.updateMatrix(),this.applyMatrix4(Qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(i,3))}else{const i=Math.min(e.length,n.count);for(let s=0;s<i;s++){const r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Po);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const l=n[r];La.setFromBufferAttribute(l),this.morphTargetsRelative?(an.addVectors(zn.min,La.min),zn.expandByPoint(an),an.addVectors(zn.max,La.max),zn.expandByPoint(an)):(zn.expandByPoint(La.min),zn.expandByPoint(La.max))}zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(an));if(n)for(let r=0,o=n.length;r<o;r++){const l=n[r],c=this.morphTargetsRelative;for(let u=0,h=l.count;u<h;u++)an.fromBufferAttribute(l,u),c&&(br.fromBufferAttribute(e,u),an.add(br)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ks(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const l=[],c=[],u=new Uint8Array(i.count);for(let N=0;N<i.count;N++)l[N]=new X,c[N]=new X;const h=new X,m=new X,d=new X,p=new ft,y=new ft,_=new ft,x=new X,f=new X;function g(N,R,L){u[N]=u[R]=u[L]=1,h.fromBufferAttribute(i,N),m.fromBufferAttribute(i,R),d.fromBufferAttribute(i,L),p.fromBufferAttribute(r,N),y.fromBufferAttribute(r,R),_.fromBufferAttribute(r,L),m.sub(h),d.sub(h),y.sub(p),_.sub(p);const k=1/(y.x*_.y-_.x*y.y);isFinite(k)&&(x.copy(m).multiplyScalar(_.y).addScaledVector(d,-y.y).multiplyScalar(k),f.copy(d).multiplyScalar(y.x).addScaledVector(m,-_.x).multiplyScalar(k),l[N].add(x),l[R].add(x),l[L].add(x),c[N].add(f),c[R].add(f),c[L].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let N=0,R=M.length;N<R;++N){const L=M[N],k=L.start,O=L.count;for(let P=k,I=k+O;P<I;P+=3)g(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const S=new X,b=new X,C=new X,v=new X;function E(N){C.fromBufferAttribute(s,N),v.copy(C);const R=l[N];S.copy(R),S.sub(C.multiplyScalar(C.dot(R))).normalize(),b.crossVectors(v,R);const k=b.dot(c[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,k)}for(let N=0,R=i.count;N<R;++N)u[N]&&E(N);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ks(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new X,r=new X,o=new X,l=new X,c=new X,u=new X,h=new X,m=new X;if(e)for(let d=0,p=e.count;d<p;d+=3){const y=e.getX(d+0),_=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(n,y),r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,x),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,_),u.fromBufferAttribute(i,x),l.add(h),c.add(h),u.add(h),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(x,u.x,u.y,u.z)}else for(let d=0,p=n.count;d<p;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)an.fromBufferAttribute(e,n),an.normalize(),e.setXYZ(n,an.x,an.y,an.z)}toNonIndexed(){function e(l,c){const u=l.array,h=l.itemSize,m=l.normalized,d=new u.constructor(c.length*h);let p=0,y=0;for(let _=0,x=c.length;_<x;_++){l.isInterleavedBufferAttribute?p=c[_]*l.data.stride+l.offset:p=c[_]*h;for(let f=0;f<h;f++)d[y++]=u[p++]}return new Ks(d,h,m)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new bn,i=this.index.array,s=this.attributes;for(const l in s){const c=s[l],u=e(c,i);n.setAttribute(l,u)}const r=this.morphAttributes;for(const l in r){const c=[],u=r[l];for(let h=0,m=u.length;h<m;h++){const d=u[h],p=e(d,i);c.push(p)}n.morphAttributes[l]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const u=o[l];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],h=[];for(let m=0,d=u.length;m<d;m++){const p=u[m];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const h=s[u];this.setAttribute(u,h.clone(n))}const r=e.morphAttributes;for(const u in r){const h=[],m=r[u];for(let d=0,p=m.length;d<p;d++)h.push(m[d].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,h=o.length;u<h;u++){const m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zu=new X,AM=new X,CM=new Ze;class ps{constructor(e=new X(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const s=Zu.subVectors(i,n).cross(AM.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const s=e.delta(Zu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||CM.getNormalMatrix(e),s=this.coplanarPoint(Zu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let RM=0;class ha extends lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:RM++}),this.uuid=No(),this.name="",this.type="Material",this.blending=Za,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vv,this.blendDst=yv,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=YS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lu,this.stencilZFail=Lu,this.stencilZPass=Lu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ke(`Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Ke(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const l in r){const c=r[l];delete c.metadata,o.push(c)}return o}if(n){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new dt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ps().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ft().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Gi=new X,Ju=new X,pl=new X,ml=new X;class Vv{constructor(e=new X,n=new X(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Gi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,n),Gi.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Ju.copy(e).add(n).multiplyScalar(.5),pl.copy(n).sub(e).normalize(),ml.copy(this.origin).sub(Ju);const r=e.distanceTo(n)*.5,o=-this.direction.dot(pl),l=ml.dot(this.direction),c=-ml.dot(pl),u=ml.lengthSq(),h=Math.abs(1-o*o);let m,d,p,y;if(h>0)if(m=o*c-l,d=o*l-c,y=r*h,m>=0)if(d>=-y)if(d<=y){const _=1/h;m*=_,d*=_,p=m*(m+o*d+2*l)+d*(o*m+d+2*c)+u}else d=r,m=Math.max(0,-(o*d+l)),p=-m*m+d*(d+2*c)+u;else d=-r,m=Math.max(0,-(o*d+l)),p=-m*m+d*(d+2*c)+u;else d<=-y?(m=Math.max(0,-(-o*r+l)),d=m>0?-r:Math.min(Math.max(-r,-c),r),p=-m*m+d*(d+2*c)+u):d<=y?(m=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+u):(m=Math.max(0,-(o*r+l)),d=m>0?r:Math.min(Math.max(-r,-c),r),p=-m*m+d*(d+2*c)+u);else d=o>0?-r:r,m=Math.max(0,-(o*d+l)),p=-m*m+d*(d+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Ju).addScaledVector(pl,d),p}intersectSphere(e,n){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);const i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,o,l,c;const u=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(e.min.z-d.z)*m,c=(e.max.z-d.z)*m):(l=(e.max.z-d.z)*m,c=(e.min.z-d.z)*m),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,n,i,s,r){const o=this.origin,l=this.direction,c=l.x,u=l.y,h=l.z,m=e.x-o.x,d=e.y-o.y,p=e.z-o.z,y=n.x-o.x,_=n.y-o.y,x=n.z-o.z,f=i.x-o.x,g=i.y-o.y,M=i.z-o.z,S=Math.abs(c),b=Math.abs(u),C=Math.abs(h);let v,E,N,R,L,k,O,P,I,z,U,H;if(S>=b&&S>=C?(N=c,k=m,I=y,H=f,c>=0?(v=u,E=h,R=d,L=p,O=_,P=x,z=g,U=M):(v=h,E=u,R=p,L=d,O=x,P=_,z=M,U=g)):b>=C?(N=u,k=d,I=_,H=g,u>=0?(v=h,E=c,R=p,L=m,O=x,P=y,z=M,U=f):(v=c,E=h,R=m,L=p,O=y,P=x,z=f,U=M)):(N=h,k=p,I=x,H=M,h>=0?(v=c,E=u,R=m,L=d,O=y,P=_,z=f,U=g):(v=u,E=c,R=d,L=m,O=_,P=y,z=g,U=f)),N===0)return null;const V=v/N,q=E/N,ne=1/N,pe=R-V*k,Ie=L-q*k,J=O-V*I,xe=P-q*I,ce=z-V*H,ke=U-q*H,Te=ce*xe-ke*J,de=pe*ke-Ie*ce,je=J*Ie-xe*pe;if(s){if(Te<0||de<0||je<0)return null}else if((Te<0||de<0||je<0)&&(Te>0||de>0||je>0))return null;const Fe=Te+de+je;if(Fe===0)return null;const $e=ne*(Te*k+de*I+je*H);return(Fe>0?$e<0:$e>0)?null:this.at($e/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ja extends ha{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=_v,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const lg=new Ft,js=new Vv,gl=new Kc,cg=new X,xl=new X,vl=new X,yl=new X,ed=new X,_l=new X,ug=new X,Sl=new X;class Ge extends Qt{constructor(e=new bn,n=new ja){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){_l.set(0,0,0);for(let c=0,u=r.length;c<u;c++){const h=l[c],m=r[c];h!==0&&(ed.fromBufferAttribute(m,e),o?_l.addScaledVector(ed,h):_l.addScaledVector(ed.sub(n),h))}n.add(_l)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(gl.containsPoint(js.origin)===!1&&(js.intersectSphere(gl,cg)===null||js.origin.distanceToSquared(cg)>(e.far-e.near)**2))&&(lg.copy(r).invert(),js.copy(e.ray).applyMatrix4(lg),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,js)))}_computeIntersections(e,n,i){let s;const r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let y=0,_=d.length;y<_;y++){const x=d[y],f=o[x.materialIndex],g=Math.max(x.start,p.start),M=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let S=g,b=M;S<b;S+=3){const C=l.getX(S),v=l.getX(S+1),E=l.getX(S+2);s=Ml(this,f,e,i,u,h,m,C,v,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{const y=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let x=y,f=_;x<f;x+=3){const g=l.getX(x),M=l.getX(x+1),S=l.getX(x+2);s=Ml(this,o,e,i,u,h,m,g,M,S),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,_=d.length;y<_;y++){const x=d[y],f=o[x.materialIndex],g=Math.max(x.start,p.start),M=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let S=g,b=M;S<b;S+=3){const C=S,v=S+1,E=S+2;s=Ml(this,f,e,i,u,h,m,C,v,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{const y=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let x=y,f=_;x<f;x+=3){const g=x,M=x+1,S=x+2;s=Ml(this,o,e,i,u,h,m,g,M,S),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}}}function NM(t,e,n,i,s,r,o,l){let c;if(e.side===Fn?c=i.intersectTriangle(o,r,s,!0,l):c=i.intersectTriangle(s,r,o,e.side===ir,l),c===null)return null;Sl.copy(l),Sl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Sl);return u<n.near||u>n.far?null:{distance:u,point:Sl.clone(),object:t}}function Ml(t,e,n,i,s,r,o,l,c,u){t.getVertexPosition(l,xl),t.getVertexPosition(c,vl),t.getVertexPosition(u,yl);const h=NM(t,e,n,i,xl,vl,yl,ug);if(h){const m=new X;pi.getBarycoord(ug,xl,vl,yl,m),s&&(h.uv=pi.getInterpolatedAttribute(s,l,c,u,m,new ft)),r&&(h.uv1=pi.getInterpolatedAttribute(r,l,c,u,m,new ft)),o&&(h.normal=pi.getInterpolatedAttribute(o,l,c,u,m,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:l,b:c,c:u,normal:new X,materialIndex:0};pi.getNormal(xl,vl,yl,d.normal),h.face=d,h.barycoord=m}return h}class PM extends vn{constructor(e=null,n=1,i=1,s,r,o,l,c,u=un,h=un,m,d){super(null,o,l,c,u,h,s,r,m,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gs=new Kc,LM=new ft(.5,.5),El=new X;class wo{constructor(e=new ps,n=new ps,i=new ps,s=new ps,r=new ps,o=new ps){this.planes=[e,n,i,s,r,o]}set(e,n,i,s,r,o){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=mi,i=!1){const s=this.planes,r=e.elements,o=r[0],l=r[1],c=r[2],u=r[3],h=r[4],m=r[5],d=r[6],p=r[7],y=r[8],_=r[9],x=r[10],f=r[11],g=r[12],M=r[13],S=r[14],b=r[15];if(s[0].setComponents(u-o,p-h,f-y,b-g).normalize(),s[1].setComponents(u+o,p+h,f+y,b+g).normalize(),s[2].setComponents(u+l,p+m,f+_,b+M).normalize(),s[3].setComponents(u-l,p-m,f-_,b-M).normalize(),i)s[4].setComponents(c,d,x,S).normalize(),s[5].setComponents(u-c,p-d,f-x,b-S).normalize();else if(s[4].setComponents(u-c,p-d,f-x,b-S).normalize(),n===mi)s[5].setComponents(u+c,p+d,f+x,b+S).normalize();else if(n===Eo)s[5].setComponents(c,d,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);const n=LM.distanceTo(e.center);return Gs.radius=.7071067811865476+n,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){const n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(El.x=s.normal.x>0?e.max.x:e.min.x,El.y=s.normal.y>0?e.max.y:e.min.y,El.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const dg=new Ft;class sp{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){const r=n[s];dg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new wo),i[s].setFromProjectionMatrix(dg,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new wo),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new sp().copy(this)}}class Wv extends ha{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Rc=new X,Nc=new X,fg=new Ft,Ia=new Vv,wl=new Kc,td=new X,hg=new X;class pg extends Qt{constructor(e=new bn,n=new Wv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)Rc.fromBufferAttribute(n,s-1),Nc.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=Rc.distanceTo(Nc);e.setAttribute("lineDistance",new Dt(i,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,e.ray.intersectsSphere(wl)===!1)return;fg.copy(s).invert(),Ia.copy(e.ray).applyMatrix4(fg);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,u=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const p=Math.max(0,o.start),y=Math.min(h.count,o.start+o.count);for(let _=p,x=y-1;_<x;_+=u){const f=h.getX(_),g=h.getX(_+1),M=Tl(this,e,Ia,c,f,g,_);M&&n.push(M)}if(this.isLineLoop){const _=h.getX(y-1),x=h.getX(p),f=Tl(this,e,Ia,c,_,x,y-1);f&&n.push(f)}}else{const p=Math.max(0,o.start),y=Math.min(d.count,o.start+o.count);for(let _=p,x=y-1;_<x;_+=u){const f=Tl(this,e,Ia,c,_,_+1,_);f&&n.push(f)}if(this.isLineLoop){const _=Tl(this,e,Ia,c,y-1,p,y-1);_&&n.push(_)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function Tl(t,e,n,i,s,r,o){const l=t.geometry.attributes.position;if(Rc.fromBufferAttribute(l,s),Nc.fromBufferAttribute(l,r),n.distanceSqToSegment(Rc,Nc,td,hg)>i)return;td.applyMatrix4(t.matrixWorld);const u=e.ray.origin.distanceTo(td);if(!(u<e.near||u>e.far))return{distance:u,point:hg.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}class Xv extends vn{constructor(e=[],n=sa,i,s,r,o,l,c,u,h){super(e,n,i,s,r,o,l,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rp extends vn{constructor(e,n,i,s,r,o,l,c,u){super(e,n,i,s,r,o,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class aa extends vn{constructor(e,n,i=Di,s,r,o,l=un,c=un,u,h=Is,m=1){if(h!==Is&&h!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:m};super(d,s,r,o,l,c,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new np(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class qv extends aa{constructor(e,n=Di,i=sa,s,r,o=un,l=un,c,u=Is){const h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,n,i,s,r,o,l,c,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class $v extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class yt extends bn{constructor(e=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],u=[],h=[],m=[];let d=0,p=0;y("z","y","x",-1,-1,i,n,e,o,r,0),y("z","y","x",1,-1,i,n,-e,o,r,1),y("x","z","y",1,1,e,i,n,s,o,2),y("x","z","y",1,-1,e,i,-n,s,o,3),y("x","y","z",1,-1,e,n,i,s,r,4),y("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(m,2));function y(_,x,f,g,M,S,b,C,v,E,N){const R=S/v,L=b/E,k=S/2,O=b/2,P=C/2,I=v+1,z=E+1;let U=0,H=0;const V=new X;for(let q=0;q<z;q++){const ne=q*L-O;for(let pe=0;pe<I;pe++){const Ie=pe*R-k;V[_]=Ie*g,V[x]=ne*M,V[f]=P,u.push(V.x,V.y,V.z),V[_]=0,V[x]=0,V[f]=C>0?1:-1,h.push(V.x,V.y,V.z),m.push(pe/v),m.push(1-q/E),U+=1}}for(let q=0;q<E;q++)for(let ne=0;ne<v;ne++){const pe=d+ne+I*q,Ie=d+ne+I*(q+1),J=d+(ne+1)+I*(q+1),xe=d+(ne+1)+I*q;c.push(pe,Ie,xe),c.push(Ie,J,xe),H+=6}l.addGroup(p,H,N),p+=H,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ap extends bn{constructor(e=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);const r=[],o=[],l=[],c=[],u=new X,h=new ft;o.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let m=0,d=3;m<=n;m++,d+=3){const p=i+m/n*s;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),l.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let m=1;m<=n;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ap(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Sn extends bn{constructor(e=1,n=1,i=1,s=32,r=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c};const u=this;s=Math.floor(s),r=Math.floor(r);const h=[],m=[],d=[],p=[];let y=0;const _=[],x=i/2;let f=0;g(),o===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Dt(m,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(p,2));function g(){const S=new X,b=new X;let C=0;const v=(n-e)/i;for(let E=0;E<=r;E++){const N=[],R=E/r,L=R*(n-e)+e;for(let k=0;k<=s;k++){const O=k/s,P=O*c+l,I=Math.sin(P),z=Math.cos(P);b.x=L*I,b.y=-R*i+x,b.z=L*z,m.push(b.x,b.y,b.z),S.set(I,v,z).normalize(),d.push(S.x,S.y,S.z),p.push(O,1-R),N.push(y++)}_.push(N)}for(let E=0;E<s;E++)for(let N=0;N<r;N++){const R=_[N][E],L=_[N+1][E],k=_[N+1][E+1],O=_[N][E+1];(e>0||N!==0)&&(h.push(R,L,O),C+=3),(n>0||N!==r-1)&&(h.push(L,k,O),C+=3)}u.addGroup(f,C,0),f+=C}function M(S){const b=y,C=new ft,v=new X;let E=0;const N=S===!0?e:n,R=S===!0?1:-1;for(let k=1;k<=s;k++)m.push(0,x*R,0),d.push(0,R,0),p.push(.5,.5),y++;const L=y;for(let k=0;k<=s;k++){const P=k/s*c+l,I=Math.cos(P),z=Math.sin(P);v.x=N*z,v.y=x*R,v.z=N*I,m.push(v.x,v.y,v.z),d.push(0,R,0),C.x=I*.5+.5,C.y=z*.5*R+.5,p.push(C.x,C.y),y++}for(let k=0;k<s;k++){const O=b+k,P=L+k;S===!0?h.push(P,P+1,O):h.push(P+1,P,O),E+=3}u.addGroup(f,E,S===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ja extends Sn{constructor(e=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,n,i,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new Ja(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oa extends bn{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};const r=e/2,o=n/2,l=Math.floor(i),c=Math.floor(s),u=l+1,h=c+1,m=e/l,d=n/c,p=[],y=[],_=[],x=[];for(let f=0;f<h;f++){const g=f*d-o;for(let M=0;M<u;M++){const S=M*m-r;y.push(S,-g,0),_.push(0,0,1),x.push(M/l),x.push(1-f/c)}}for(let f=0;f<c;f++)for(let g=0;g<l;g++){const M=g+u*f,S=g+u*(f+1),b=g+1+u*(f+1),C=g+1+u*f;p.push(M,S,C),p.push(S,b,C)}this.setIndex(p),this.setAttribute("position",new Dt(y,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.width,e.height,e.widthSegments,e.heightSegments)}}class op extends bn{constructor(e=.5,n=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const l=[],c=[],u=[],h=[];let m=e;const d=(n-e)/s,p=new X,y=new ft;for(let _=0;_<=s;_++){for(let x=0;x<=i;x++){const f=r+x/i*o;p.x=m*Math.cos(f),p.y=m*Math.sin(f),c.push(p.x,p.y,p.z),u.push(0,0,1),y.x=(p.x/n+1)/2,y.y=(p.y/n+1)/2,h.push(y.x,y.y)}m+=d}for(let _=0;_<s;_++){const x=_*(i+1);for(let f=0;f<i;f++){const g=f+x,M=g,S=g+i+1,b=g+i+2,C=g+1;l.push(M,S,C),l.push(S,b,C)}}this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new op(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Qs extends bn{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(o+l,Math.PI);let u=0;const h=[],m=new X,d=new X,p=[],y=[],_=[],x=[];for(let f=0;f<=i;f++){const g=[],M=f/i,S=o+M*l,b=e*Math.cos(S),C=Math.sqrt(e*e-b*b);let v=0;f===0&&o===0?v=.5/n:f===i&&c===Math.PI&&(v=-.5/n);for(let E=0;E<=n;E++){const N=E/n,R=s+N*r;m.x=-C*Math.cos(R),m.y=b,m.z=C*Math.sin(R),y.push(m.x,m.y,m.z),d.copy(m).normalize(),_.push(d.x,d.y,d.z),x.push(N+v,1-M),g.push(u++)}h.push(g)}for(let f=0;f<i;f++)for(let g=0;g<n;g++){const M=h[f][g+1],S=h[f][g],b=h[f+1][g],C=h[f+1][g+1];(f!==0||o>0)&&p.push(M,S,C),(f!==i-1||c<Math.PI)&&p.push(S,b,C)}this.setIndex(p),this.setAttribute("position",new Dt(y,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Pc extends bn{constructor(e=1,n=.4,i=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},i=Math.floor(i),s=Math.floor(s);const c=[],u=[],h=[],m=[],d=new X,p=new X,y=new X;for(let _=0;_<=i;_++){const x=o+_/i*l;for(let f=0;f<=s;f++){const g=f/s*r;p.x=(e+n*Math.cos(x))*Math.cos(g),p.y=(e+n*Math.cos(x))*Math.sin(g),p.z=n*Math.sin(x),u.push(p.x,p.y,p.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),y.subVectors(p,d).normalize(),h.push(y.x,y.y,y.z),m.push(f/s),m.push(_/i)}}for(let _=1;_<=i;_++)for(let x=1;x<=s;x++){const f=(s+1)*_+x-1,g=(s+1)*(_-1)+x-1,M=(s+1)*(_-1)+x,S=(s+1)*_+x;c.push(f,g,S),c.push(g,M,S)}this.setIndex(c),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function la(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const s=t[n][i];if(mg(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(mg(s[0])){const r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function _n(t){const e={};for(let n=0;n<t.length;n++){const i=la(t[n]);for(const s in i)e[s]=i[s]}return e}function mg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function IM(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Yv(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const DM={clone:la,merge:_n};var kM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,UM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rr extends ha{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kM,this.fragmentShader=UM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=la(e.uniforms),this.uniformsGroups=IM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new dt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ft().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class FM extends rr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tt extends ha{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hf,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class OM extends ha{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zM extends ha{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Qc extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class BM extends Qc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const nd=new Ft,gg=new X,xg=new X;class lp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wo,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;gg.setFromMatrixPosition(e.matrixWorld),n.position.copy(gg),xg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(xg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,s){nd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(nd,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===Eo||e.reversedDepth?n.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),n.multiply(nd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const bl=new X,Al=new fa,Ei=new X;class Kv extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bl,Al,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,Al,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(bl,Al,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,Al,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ds=new X,vg=new ft,yg=new ft;class jn extends Kv{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Cc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Iu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cc*2*Math.atan(Math.tan(Iu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,n){return this.getViewBounds(e,vg,yg),n.subVectors(yg,vg)}setViewOffset(e,n,i,s,r,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Iu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/u,s*=o.width/c,i*=o.height/u}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class jM extends lp{constructor(){super(new jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=Cc*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||n.far;(i!==n.fov||s!==n.aspect||r!==n.far)&&(n.fov=i,n.aspect=s,n.far=r,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class GM extends Qc{constructor(e,n,i=0,s=Math.PI/3,r=0,o=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new jM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class HM extends lp{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class VM extends Qc{constructor(e,n,i=0,s=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new HM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Qv extends Kv{constructor(e=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,l=s+n,c=s-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class WM extends lp{constructor(){super(new Qv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class XM extends Qc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new WM}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Ar=-90,Cr=1;class Vf extends Qt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jn(Ar,Cr,e,n);s.layers=this.layers,this.add(s);const r=new jn(Ar,Cr,e,n);r.layers=this.layers,this.add(r);const o=new jn(Ar,Cr,e,n);o.layers=this.layers,this.add(o);const l=new jn(Ar,Cr,e,n);l.layers=this.layers,this.add(l);const c=new jn(Ar,Cr,e,n);c.layers=this.layers,this.add(c);const u=new jn(Ar,Cr,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,l,c]=n;for(const u of n)this.remove(u);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,l,c,u,h]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(m,d,p),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}}class qM extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function _g(t,e,n,i){const s=$M(i);switch(n){case Lv:return t*e;case Dv:return t*e/s.components*s.byteLength;case Zh:return t*e/s.components*s.byteLength;case sr:return t*e*2/s.components*s.byteLength;case Jh:return t*e*2/s.components*s.byteLength;case Iv:return t*e*3/s.components*s.byteLength;case Ri:return t*e*4/s.components*s.byteLength;case ep:return t*e*4/s.components*s.byteLength;case Wl:case Xl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ql:case $l:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case pf:case gf:return Math.max(t,16)*Math.max(e,8)/4;case hf:case mf:return Math.max(t,8)*Math.max(e,8)/2;case xf:case vf:case _f:case Sf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case yf:case Ec:case Mf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ef:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case wf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Tf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case bf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Af:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Cf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Rf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Nf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Pf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Lf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case If:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Df:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case kf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Uf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Ff:case Of:case zf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Bf:case jf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case wc:case Gf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function $M(t){switch(t){case Gn:case Cv:return{byteLength:1,components:1};case Mo:case Rv:case ki:return{byteLength:2,components:1};case Kh:case Qh:return{byteLength:2,components:4};case Di:case Yh:case Ci:return{byteLength:4,components:1};case Nv:case Pv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qh}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zv(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function YM(t){const e=new WeakMap;function n(l,c){const u=l.array,h=l.usage,m=u.byteLength,d=t.createBuffer();t.bindBuffer(c,d),t.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function i(l,c,u){const h=c.array,m=c.updateRanges;if(t.bindBuffer(u,l),m.length===0)t.bufferSubData(u,0,h);else{m.sort((p,y)=>p.start-y.start);let d=0;for(let p=1;p<m.length;p++){const y=m[d],_=m[p];_.start<=y.start+y.count+1?y.count=Math.max(y.count,_.start+_.count-y.start):(++d,m[d]=_)}m.length=d+1;for(let p=0,y=m.length;p<y;p++){const _=m[p];t.bufferSubData(u,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:r,update:o}}var KM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,QM=`#ifdef USE_ALPHAHASH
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
#endif`,ZM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,JM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nE=`#ifdef USE_AOMAP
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
#endif`,iE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sE=`#ifdef USE_BATCHING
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
#endif`,rE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cE=`#ifdef USE_IRIDESCENCE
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
#endif`,uE=`#ifdef USE_BUMPMAP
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
#endif`,dE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yE=`#define PI 3.141592653589793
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
} // validated`,_E=`vec3 transformedNormal = objectNormal;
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
#endif`,SE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ME=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,EE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,TE="gl_FragColor = linearToOutputTexel( gl_FragColor );",bE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AE=`#ifdef USE_ENVMAP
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
#endif`,CE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,RE=`#ifdef USE_ENVMAP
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
#endif`,NE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,PE=`#ifdef USE_ENVMAP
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
#endif`,LE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,IE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UE=`#ifdef USE_GRADIENTMAP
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
}`,FE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jE=`#ifdef USE_ENVMAP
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
#endif`,GE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,HE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,XE=`PhysicalMaterial material;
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
#endif`,qE=`uniform sampler2D dfgLUT;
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
}`,$E=`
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
#endif`,YE=`#if defined( RE_IndirectDiffuse )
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
#endif`,KE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,QE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ZE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r2=`#if defined( USE_POINTS_UV )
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
#endif`,a2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c2=`#if defined( USE_MORPHCOLORS )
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
#endif`,u2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d2=`#ifdef USE_MORPHTARGETS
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
#endif`,f2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v2=`#ifdef USE_NORMALMAP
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
#endif`,y2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D2=`float getShadowMask() {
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
}`,k2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U2=`#ifdef USE_SKINNING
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
#endif`,F2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O2=`#ifdef USE_SKINNING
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
#endif`,z2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H2=`#ifdef USE_TRANSMISSION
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
#endif`,V2=`#ifdef USE_TRANSMISSION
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
#endif`,W2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Y2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K2=`uniform sampler2D t2D;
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
}`,Q2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z2=`uniform float backgroundBlurriness;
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
}`,J2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ew=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tw=`#include <common>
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
}`,nw=`#if DEPTH_PACKING == 3200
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
}`,iw=`#define DISTANCE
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
}`,sw=`#define DISTANCE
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
}`,rw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ow=`uniform float scale;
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
}`,lw=`uniform vec3 diffuse;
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
}`,cw=`#include <common>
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
}`,uw=`uniform vec3 diffuse;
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
}`,dw=`#define LAMBERT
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
}`,fw=`#define LAMBERT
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
}`,hw=`#define MATCAP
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
}`,pw=`#define MATCAP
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
}`,mw=`#define NORMAL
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
}`,gw=`#define NORMAL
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
}`,xw=`#define PHONG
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
}`,vw=`#define PHONG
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
}`,yw=`#define STANDARD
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
}`,_w=`#define STANDARD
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
}`,Sw=`#define TOON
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
}`,Mw=`#define TOON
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
}`,Ew=`uniform float size;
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
}`,ww=`uniform vec3 diffuse;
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
}`,Tw=`#include <common>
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
}`,bw=`uniform vec3 color;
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
}`,Aw=`uniform float rotation;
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
}`,Cw=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:KM,alphahash_pars_fragment:QM,alphamap_fragment:ZM,alphamap_pars_fragment:JM,alphatest_fragment:eE,alphatest_pars_fragment:tE,aomap_fragment:nE,aomap_pars_fragment:iE,batching_pars_vertex:sE,batching_vertex:rE,begin_vertex:aE,beginnormal_vertex:oE,bsdfs:lE,iridescence_fragment:cE,bumpmap_pars_fragment:uE,clipping_planes_fragment:dE,clipping_planes_pars_fragment:fE,clipping_planes_pars_vertex:hE,clipping_planes_vertex:pE,color_fragment:mE,color_pars_fragment:gE,color_pars_vertex:xE,color_vertex:vE,common:yE,defaultnormal_vertex:_E,displacementmap_pars_vertex:SE,displacementmap_vertex:ME,emissivemap_fragment:EE,emissivemap_pars_fragment:wE,colorspace_fragment:TE,colorspace_pars_fragment:bE,envmap_fragment:AE,envmap_common_pars_fragment:CE,envmap_pars_fragment:RE,envmap_pars_vertex:NE,envmap_physical_pars_fragment:jE,envmap_vertex:PE,fog_vertex:LE,fog_pars_vertex:IE,fog_fragment:DE,fog_pars_fragment:kE,gradientmap_pars_fragment:UE,lightmap_pars_fragment:FE,lights_lambert_fragment:OE,lights_lambert_pars_fragment:zE,lights_pars_begin:BE,lights_toon_fragment:GE,lights_toon_pars_fragment:HE,lights_phong_fragment:VE,lights_phong_pars_fragment:WE,lights_physical_fragment:XE,lights_physical_pars_fragment:qE,lights_fragment_begin:$E,lights_fragment_maps:YE,lights_fragment_end:KE,lightprobes_pars_fragment:QE,logdepthbuf_fragment:ZE,logdepthbuf_pars_fragment:JE,logdepthbuf_pars_vertex:e2,logdepthbuf_vertex:t2,map_fragment:n2,map_pars_fragment:i2,map_particle_fragment:s2,map_particle_pars_fragment:r2,metalnessmap_fragment:a2,metalnessmap_pars_fragment:o2,morphinstance_vertex:l2,morphcolor_vertex:c2,morphnormal_vertex:u2,morphtarget_pars_vertex:d2,morphtarget_vertex:f2,normal_fragment_begin:h2,normal_fragment_maps:p2,normal_pars_fragment:m2,normal_pars_vertex:g2,normal_vertex:x2,normalmap_pars_fragment:v2,clearcoat_normal_fragment_begin:y2,clearcoat_normal_fragment_maps:_2,clearcoat_pars_fragment:S2,iridescence_pars_fragment:M2,opaque_fragment:E2,packing:w2,premultiplied_alpha_fragment:T2,project_vertex:b2,dithering_fragment:A2,dithering_pars_fragment:C2,roughnessmap_fragment:R2,roughnessmap_pars_fragment:N2,shadowmap_pars_fragment:P2,shadowmap_pars_vertex:L2,shadowmap_vertex:I2,shadowmask_pars_fragment:D2,skinbase_vertex:k2,skinning_pars_vertex:U2,skinning_vertex:F2,skinnormal_vertex:O2,specularmap_fragment:z2,specularmap_pars_fragment:B2,tonemapping_fragment:j2,tonemapping_pars_fragment:G2,transmission_fragment:H2,transmission_pars_fragment:V2,uv_pars_fragment:W2,uv_pars_vertex:X2,uv_vertex:q2,worldpos_vertex:$2,background_vert:Y2,background_frag:K2,backgroundCube_vert:Q2,backgroundCube_frag:Z2,cube_vert:J2,cube_frag:ew,depth_vert:tw,depth_frag:nw,distance_vert:iw,distance_frag:sw,equirect_vert:rw,equirect_frag:aw,linedashed_vert:ow,linedashed_frag:lw,meshbasic_vert:cw,meshbasic_frag:uw,meshlambert_vert:dw,meshlambert_frag:fw,meshmatcap_vert:hw,meshmatcap_frag:pw,meshnormal_vert:mw,meshnormal_frag:gw,meshphong_vert:xw,meshphong_frag:vw,meshphysical_vert:yw,meshphysical_frag:_w,meshtoon_vert:Sw,meshtoon_frag:Mw,points_vert:Ew,points_frag:ww,shadow_vert:Tw,shadow_frag:bw,sprite_vert:Aw,sprite_frag:Cw},Re={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},bi={basic:{uniforms:_n([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:_n([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new dt(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:_n([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:_n([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:_n([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new dt(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:_n([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:_n([Re.points,Re.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:_n([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:_n([Re.common,Re.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:_n([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:_n([Re.sprite,Re.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:_n([Re.common,Re.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:_n([Re.lights,Re.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};bi.physical={uniforms:_n([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Cl={r:0,b:0,g:0},Rw=new Ft,Jv=new Ze;Jv.set(-1,0,0,0,1,0,0,0,1);function Nw(t,e,n,i,s,r){const o=new dt(0);let l=s===!0?0:1,c,u,h=null,m=0,d=null;function p(g){let M=g.isScene===!0?g.background:null;if(M&&M.isTexture){const S=g.backgroundBlurriness>0;M=e.get(M,S)}return M}function y(g){let M=!1;const S=p(g);S===null?x(o,l):S&&S.isColor&&(x(S,1),M=!0);const b=t.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function _(g,M){const S=p(M);S&&S.isCubeTexture?(u===void 0&&(u=new Ge(new yt(1,1,1),new rr({name:"BackgroundCubeMaterial",uniforms:la(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rw.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Jv),u.material.toneMapped=gt.getTransfer(S.colorSpace)!==Tt,(h!==S||m!==S.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,h=S,m=S.version,d=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ge(new oa(2,2),new rr({name:"BackgroundMaterial",uniforms:la(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=gt.getTransfer(S.colorSpace)!==Tt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||m!==S.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,h=S,m=S.version,d=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function x(g,M){g.getRGB(Cl,Yv(t)),n.buffers.color.setClear(Cl.r,Cl.g,Cl.b,M,r)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,M=1){o.set(g),l=M,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(o,l)},render:y,addToRenderList:_,dispose:f}}function Pw(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function l(L,k,O,P,I){let z=!1;const U=m(L,P,O,k);r!==U&&(r=U,u(r.object)),z=p(L,P,O,I),z&&y(L,P,O,I),I!==null&&e.update(I,t.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,S(L,k,O,P),I!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return t.createVertexArray()}function u(L){return t.bindVertexArray(L)}function h(L){return t.deleteVertexArray(L)}function m(L,k,O,P){const I=P.wireframe===!0;let z=i[k.id];z===void 0&&(z={},i[k.id]=z);const U=L.isInstancedMesh===!0?L.id:0;let H=z[U];H===void 0&&(H={},z[U]=H);let V=H[O.id];V===void 0&&(V={},H[O.id]=V);let q=V[I];return q===void 0&&(q=d(c()),V[I]=q),q}function d(L){const k=[],O=[],P=[];for(let I=0;I<n;I++)k[I]=0,O[I]=0,P[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:O,attributeDivisors:P,object:L,attributes:{},index:null}}function p(L,k,O,P){const I=r.attributes,z=k.attributes;let U=0;const H=O.getAttributes();for(const V in H)if(H[V].location>=0){const ne=I[V];let pe=z[V];if(pe===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(pe=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(pe=L.instanceColor)),ne===void 0||ne.attribute!==pe||pe&&ne.data!==pe.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function y(L,k,O,P){const I={},z=k.attributes;let U=0;const H=O.getAttributes();for(const V in H)if(H[V].location>=0){let ne=z[V];ne===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor));const pe={};pe.attribute=ne,ne&&ne.data&&(pe.data=ne.data),I[V]=pe,U++}r.attributes=I,r.attributesNum=U,r.index=P}function _(){const L=r.newAttributes;for(let k=0,O=L.length;k<O;k++)L[k]=0}function x(L){f(L,0)}function f(L,k){const O=r.newAttributes,P=r.enabledAttributes,I=r.attributeDivisors;O[L]=1,P[L]===0&&(t.enableVertexAttribArray(L),P[L]=1),I[L]!==k&&(t.vertexAttribDivisor(L,k),I[L]=k)}function g(){const L=r.newAttributes,k=r.enabledAttributes;for(let O=0,P=k.length;O<P;O++)k[O]!==L[O]&&(t.disableVertexAttribArray(O),k[O]=0)}function M(L,k,O,P,I,z,U){U===!0?t.vertexAttribIPointer(L,k,O,I,z):t.vertexAttribPointer(L,k,O,P,I,z)}function S(L,k,O,P){_();const I=P.attributes,z=O.getAttributes(),U=k.defaultAttributeValues;for(const H in z){const V=z[H];if(V.location>=0){let q=I[H];if(q===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){const ne=q.normalized,pe=q.itemSize,Ie=e.get(q);if(Ie===void 0)continue;const J=Ie.buffer,xe=Ie.type,ce=Ie.bytesPerElement,ke=xe===t.INT||xe===t.UNSIGNED_INT||q.gpuType===Yh;if(q.isInterleavedBufferAttribute){const Te=q.data,de=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,je=q.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Fe=0;Fe<V.locationSize;Fe++)f(V.location+Fe,Te.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Fe=0;Fe<V.locationSize;Fe++)x(V.location+Fe);t.bindBuffer(t.ARRAY_BUFFER,J);for(let Fe=0;Fe<V.locationSize;Fe++)M(V.location+Fe,pe/V.locationSize,xe,ne,de*ce,(je+pe/V.locationSize*Fe)*ce,ke)}else{if(q.isInstancedBufferAttribute){for(let Te=0;Te<V.locationSize;Te++)f(V.location+Te,q.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Te=0;Te<V.locationSize;Te++)x(V.location+Te);t.bindBuffer(t.ARRAY_BUFFER,J);for(let Te=0;Te<V.locationSize;Te++)M(V.location+Te,pe/V.locationSize,xe,ne,pe*ce,pe/V.locationSize*Te*ce,ke)}}else if(U!==void 0){const ne=U[H];if(ne!==void 0)switch(ne.length){case 2:t.vertexAttrib2fv(V.location,ne);break;case 3:t.vertexAttrib3fv(V.location,ne);break;case 4:t.vertexAttrib4fv(V.location,ne);break;default:t.vertexAttrib1fv(V.location,ne)}}}}g()}function b(){N();for(const L in i){const k=i[L];for(const O in k){const P=k[O];for(const I in P){const z=P[I];for(const U in z)h(z[U].object),delete z[U];delete P[I]}}delete i[L]}}function C(L){if(i[L.id]===void 0)return;const k=i[L.id];for(const O in k){const P=k[O];for(const I in P){const z=P[I];for(const U in z)h(z[U].object),delete z[U];delete P[I]}}delete i[L.id]}function v(L){for(const k in i){const O=i[k];for(const P in O){const I=O[P];if(I[L.id]===void 0)continue;const z=I[L.id];for(const U in z)h(z[U].object),delete z[U];delete I[L.id]}}}function E(L){for(const k in i){const O=i[k],P=L.isInstancedMesh===!0?L.id:0,I=O[P];if(I!==void 0){for(const z in I){const U=I[z];for(const H in U)h(U[H].object),delete U[H];delete I[z]}delete O[P],Object.keys(O).length===0&&delete i[k]}}}function N(){R(),o=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:N,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:C,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:x,disableUnusedAttributes:g}}function Lw(t,e,n){let i;function s(c){i=c}function r(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function o(c,u,h){h!==0&&(t.drawArraysInstanced(i,c,u,h),n.update(u,i,h))}function l(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Iw(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ri&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){const E=v===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Gn&&v!==Ci&&!E&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const h=c(u);h!==u&&(Ke("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const m=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&m===!1;n.reversedDepthBuffer===!0&&m===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&m===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),C=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:S,maxSamples:b,samples:C}}function Dw(t){const e=this;let n=null,i=0,s=!1,r=!1;const o=new ps,l=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){const p=m.length!==0||d||i!==0||s;return s=d,i=m.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){n=h(m,d,0)},this.setState=function(m,d,p){const y=m.clippingPlanes,_=m.clipIntersection,x=m.clipShadows,f=t.get(m);if(!s||y===null||y.length===0||r&&!x)r?h(null):u();else{const g=r?0:i,M=g*4;let S=f.clippingState||null;c.value=S,S=h(y,d,M,p);for(let b=0;b!==M;++b)S[b]=n[b];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function u(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(m,d,p,y){const _=m!==null?m.length:0;let x=null;if(_!==0){if(x=c.value,y!==!0||x===null){const f=p+_*4,g=d.matrixWorldInverse;l.getNormalMatrix(g),(x===null||x.length<f)&&(x=new Float32Array(f));for(let M=0,S=p;M!==_;++M,S+=4)o.copy(m[M]).applyMatrix4(g,l),o.normal.toArray(x,S),x[S+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}class cp extends Li{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Xv(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yt(5,5,5),r=new rr({name:"CubemapFromEquirect",uniforms:la(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:$r});r.uniforms.tEquirect.value=n;const o=new Ge(s,r),l=n.minFilter;return n.minFilter===_s&&(n.minFilter=In),new Vf(1,10,this).update(e,o),n.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,s);e.setRenderTarget(r)}}const Sg=256,kw=3,Uw=20,ey=256,ty=16,Fw=3,Ow=new X,zw=new dt;class Lc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vf(1,10,null),this._boxMesh=new Ge(new yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){const{size:o=256,position:l=Ow}=r,c=this._renderer;this._setSize(o);const u=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const m=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,y=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(zw));const x=new Vf(i,s,h);return x.position.copy(l),x.update(c,e),c.autoClear=m,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=y,e.background=_,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Sg,oM(e))}_fromTexture(e,n){e.mapping===sa||e.mapping===_o?this._setSize(e.image.length===0?Sg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Mg(e,!1,!1),i=Math.log2(e)-kw;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===sa||e.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=wg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bw(),this._integrationMaterial=jw());const n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/ty);for(let o=0;o<=i;o++){const l=Lc.lodToRoughness(o,i);if(o>i-Fw)r.roughness.value=l,this._renderCube(e,o,this._integrationMaterial);else{const c=l>0?Math.log2(n)+.5*Math.log2(6/(ey*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=Gw());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function Mg(t,e,n){return new cp(t,{minFilter:_s,generateMipmaps:e,type:ki,colorSpace:Tc,depthBuffer:n})}function Lo(t,e,n){return new rr({name:t,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:n,side:Fn,blending:$r,depthTest:!1,depthWrite:!1})}function Bw(){return Lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ey}u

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
	`)}function jw(){return Lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ty}},`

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
	`)}function Gw(){return Lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uw}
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
	`)}function Eg(){return Lo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wg(){return Lo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hw(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===Ru||p===Nu)if(e.has(d)){const y=e.get(d).texture;return l(y,d.mapping)}else{const y=d.image;if(y&&y.height>0){const _=new cp(y.height);return _.fromEquirectangularTexture(t,d),e.set(d,_),d.addEventListener("dispose",u),l(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,y=p===Ru||p===Nu,_=p===sa||p===_o;if(y||_){let x=n.get(d);const f=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Lc(t)),x=y?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),x.texture;if(x!==void 0)return x.texture;{const g=d.image;return y&&g&&g.height>0||_&&g&&c(g)?(i===null&&(i=new Lc(t)),x=y?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function l(d,p){return p===Ru?d.mapping=sa:p===Nu&&(d.mapping=_o),d}function c(d){let p=0;const y=6;for(let _=0;_<y;_++)d[_]!==void 0&&p++;return p===y}function u(d){const p=d.target;p.removeEventListener("dispose",u);const y=e.get(p);y!==void 0&&(e.delete(p),y.dispose())}function h(d){const p=d.target;p.removeEventListener("dispose",h);const y=n.get(p);y!==void 0&&(n.delete(p),y.dispose())}function m(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function Vw(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&Yl("WebGLRenderer: "+i+" extension not supported."),s}}}function Ww(t,e,n,i){const s={},r=new WeakMap,o=new FinalizationRegistry(y=>delete s[y]);function l(y){c(y.target)}function c(y){y.index!==null&&e.remove(y.index);for(const x in y.attributes)e.remove(y.attributes[x]);y.removeEventListener("dispose",l),delete s[y.id],o.unregister(y);const _=r.get(y);_&&(e.remove(_),r.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function u(y,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),n.memory.geometries++),_}function h(y){const _=y.attributes;for(const x in _)e.update(_[x],t.ARRAY_BUFFER)}function m(y){const _=y.index,x=y.attributes.position;let f=0;if(x===void 0)return;const g=_!==null?_.array.length:x.array.length/3-1,M=x.count>=65535?Hv:Gv,S=new M(Math.ceil(g/3)*6,1),b=S.array;if(_!==null){const v=_.array;f=_.version;for(let E=0,N=0;E<g;E+=3){const R=v[E+0],L=v[E+1],k=v[E+2];b[N++]=R,b[N++]=L,b[N++]=L,b[N++]=k,b[N++]=k,b[N++]=R}}else{f=x.version;for(let v=0,E=0;v<g;v+=3){const N=v+0,R=v+1,L=v+2;b[E++]=N,b[E++]=R,b[E++]=R,b[E++]=L,b[E++]=L,b[E++]=N}}S.version=f;const C=r.get(y);C&&e.remove(C),r.set(y,S)}function d(y){const _=r.get(y);if(_){const x=y.index;x!==null&&_.version<x.version&&m(y)}else m(y);return r.get(y)}function p(){for(const y in s){const _=s[y].deref();_!==void 0&&c(_)}}return{get:u,update:h,getWireframeAttribute:d,dispose:p}}function Xw(t,e,n){let i;function s(m){i=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function c(m,d){t.drawElements(i,d,r,m*o),n.update(d,i,1)}function u(m,d,p){p!==0&&(t.drawElementsInstanced(i,d,r,m*o,p),n.update(d,i,p))}function h(m,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,m,0,p);let _=0;for(let x=0;x<p;x++)_+=d[x];n.update(_,i,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=h}function qw(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=l*(r/3);break;case t.LINES:n.lines+=l*(r/2);break;case t.LINE_STRIP:n.lines+=l*(r-1);break;case t.LINE_LOOP:n.lines+=l*r;break;case t.POINTS:n.points+=l*r;break;default:Mt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function $w(t,e,n){const i=new WeakMap,s=new Bt;function r(o,l,c){const u=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=h!==void 0?h.length:0;let d=i.get(l);if(d===void 0||d.count!==m){let R=function(){E.dispose(),i.delete(l),l.removeEventListener("dispose",R)};var p=R;d!==void 0&&d.texture.dispose();const y=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let S=0;y===!0&&(S=1),_===!0&&(S=2),x===!0&&(S=3);let b=l.attributes.position.count*S,C=1;b>e.maxTextureSize&&(C=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const v=new Float32Array(b*C*4*m),E=new zv(v,b,C,m);E.type=Ci,E.needsUpdate=!0;const N=S*4;for(let L=0;L<m;L++){const k=f[L],O=g[L],P=M[L],I=b*C*4*L;for(let z=0;z<k.count;z++){const U=z*N;y===!0&&(s.fromBufferAttribute(k,z),v[I+U+0]=s.x,v[I+U+1]=s.y,v[I+U+2]=s.z,v[I+U+3]=0),_===!0&&(s.fromBufferAttribute(O,z),v[I+U+4]=s.x,v[I+U+5]=s.y,v[I+U+6]=s.z,v[I+U+7]=0),x===!0&&(s.fromBufferAttribute(P,z),v[I+U+8]=s.x,v[I+U+9]=s.y,v[I+U+10]=s.z,v[I+U+11]=P.itemSize===4?s.w:1)}}d={count:m,texture:E,size:new ft(b,C)},i.set(l,d),l.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let y=0;for(let x=0;x<u.length;x++)y+=u[x];const _=l.morphTargetsRelative?1:1-y;c.getUniforms().setValue(t,"morphTargetBaseInfluence",_),c.getUniforms().setValue(t,"morphTargetInfluences",u)}c.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function Yw(t,e,n,i,s){let r=new WeakMap;function o(u){const h=s.render.frame,m=u.geometry,d=e.get(u,m);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==h&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){const p=u.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function l(){r=new WeakMap}function c(u){const h=u.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:l}}const Kw={[Sv]:"LINEAR_TONE_MAPPING",[Mv]:"REINHARD_TONE_MAPPING",[Ev]:"CINEON_TONE_MAPPING",[$h]:"ACES_FILMIC_TONE_MAPPING",[Tv]:"AGX_TONE_MAPPING",[bv]:"NEUTRAL_TONE_MAPPING",[wv]:"CUSTOM_TONE_MAPPING"};function Qw(t,e,n,i,s,r){const o=new Li(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,u=null;const h=new bn;h.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Dt([0,2,0,0,2,0],2));const m=new FM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ge(h,m),p=new Qv(-1,1,1,-1,0,1);let y=null,_=null,x=!1,f,g=null,M=[],S=!1;this.setSize=function(b,C){o.setSize(b,C),l!==null&&l.setSize(b,C),c!==null&&c.setSize(b,C);for(let v=0;v<M.length;v++){const E=M[v];E.setSize&&E.setSize(b,C)}},this.setEffects=function(b){M=b,S=M.length>0&&M[0].isRenderPass===!0;const C=o.width,v=o.height;M.length>0&&l===null&&(l=new Li(C,v,{type:ki,depthBuffer:!1,stencilBuffer:!1}),c=new Li(C,v,{type:ki,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&M.some(N=>N.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&u===null&&(u=new aa(C,v),r===!0&&(u.format=Ss,u.type=ra)),o.dispose(),o.depthTexture=E?u:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let N=0;N<M.length;N++){const R=M[N];R.setSize&&R.setSize(C,v),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(b,C){if(x||b.toneMapping===Ki&&M.length===0)return!1;if(g=C,C!==null){const v=C.width,E=C.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return S===!1&&b.setRenderTarget(o),f=b.toneMapping,b.toneMapping=Ki,!0},this.hasRenderPass=function(){return S},this.end=function(b,C){b.toneMapping=f,x=!0;let v=o,E=l;for(let N=0;N<M.length;N++){const R=M[N];R.enabled!==!1&&(R.render(b,E,v,C),R.needsSwap!==!1&&(v=E,E=E===l?c:l))}if(y!==b.outputColorSpace||_!==b.toneMapping){y=b.outputColorSpace,_=b.toneMapping,m.defines={},gt.getTransfer(y)===Tt&&(m.defines.SRGB_TRANSFER="");const N=Kw[_];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(g),b.render(d,p),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}const ny=new vn,iy=new aa(1,1),sy=new qv(1),ry=new zv,ay=new mM,oy=new Xv,Tg=[],bg=[],Ag=new Float32Array(16),Cg=new Float32Array(9),Rg=new Float32Array(4);function pa(t,e,n){const i=t[0];if(i<=0||i>0)return t;const s=e*n;let r=Tg[s];if(r===void 0&&(r=new Float32Array(s),Tg[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=n,t[o].toArray(r,l)}return r}function tn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function nn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Zc(t,e){let n=bg[e];n===void 0&&(n=new Int32Array(e),bg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Zw(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Jw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;t.uniform2fv(this.addr,e),nn(n,e)}}function eT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(tn(n,e))return;t.uniform3fv(this.addr,e),nn(n,e)}}function tT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;t.uniform4fv(this.addr,e),nn(n,e)}}function nT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(tn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,i))return;Rg.set(i),t.uniformMatrix2fv(this.addr,!1,Rg),nn(n,i)}}function iT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(tn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,i))return;Cg.set(i),t.uniformMatrix3fv(this.addr,!1,Cg),nn(n,i)}}function sT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(tn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,i))return;Ag.set(i),t.uniformMatrix4fv(this.addr,!1,Ag),nn(n,i)}}function rT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function aT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;t.uniform2iv(this.addr,e),nn(n,e)}}function oT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(tn(n,e))return;t.uniform3iv(this.addr,e),nn(n,e)}}function lT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;t.uniform4iv(this.addr,e),nn(n,e)}}function cT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function uT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;t.uniform2uiv(this.addr,e),nn(n,e)}}function dT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(tn(n,e))return;t.uniform3uiv(this.addr,e),nn(n,e)}}function fT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;t.uniform4uiv(this.addr,e),nn(n,e)}}function Jc(t){return t.version===0&&(t.compareFunction=Fv,t.needsUpdate=!0),t}function hT(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?r=Jc(iy):r=ny,n.setTexture2D(e||r,s)}function pT(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||ay,s)}function mT(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Jc(sy):r=oy,n.setTextureCube(e||r,s)}function gT(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||ry,s)}function xT(t){switch(t){case 5126:return Zw;case 35664:return Jw;case 35665:return eT;case 35666:return tT;case 35674:return nT;case 35675:return iT;case 35676:return sT;case 5124:case 35670:return rT;case 35667:case 35671:return aT;case 35668:case 35672:return oT;case 35669:case 35673:return lT;case 5125:return cT;case 36294:return uT;case 36295:return dT;case 36296:return fT;case 35678:case 36198:case 36298:case 36306:case 35682:return hT;case 35679:case 36299:case 36307:return pT;case 35680:case 36300:case 36308:case 36293:return mT;case 36289:case 36303:case 36311:case 36292:return gT}}function vT(t,e){t.uniform1fv(this.addr,e)}function yT(t,e){const n=pa(e,this.size,2);t.uniform2fv(this.addr,n)}function _T(t,e){const n=pa(e,this.size,3);t.uniform3fv(this.addr,n)}function ST(t,e){const n=pa(e,this.size,4);t.uniform4fv(this.addr,n)}function MT(t,e){const n=pa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function ET(t,e){const n=pa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function wT(t,e){const n=pa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function TT(t,e){t.uniform1iv(this.addr,e)}function bT(t,e){t.uniform2iv(this.addr,e)}function AT(t,e){t.uniform3iv(this.addr,e)}function CT(t,e){t.uniform4iv(this.addr,e)}function RT(t,e){t.uniform1uiv(this.addr,e)}function NT(t,e){t.uniform2uiv(this.addr,e)}function PT(t,e){t.uniform3uiv(this.addr,e)}function LT(t,e){t.uniform4uiv(this.addr,e)}function IT(t,e,n){const i=this.cache,s=e.length,r=Zc(n,s);tn(i,r)||(t.uniform1iv(this.addr,r),nn(i,r));let o;this.type===t.SAMPLER_2D_SHADOW?o=Jc(iy):o=ny;for(let l=0;l!==s;++l)n.setTexture2D(e[l]||o,r[l])}function DT(t,e,n){const i=this.cache,s=e.length,r=Zc(n,s);tn(i,r)||(t.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)n.setTexture3D(e[o]||ay,r[o])}function kT(t,e,n){const i=this.cache,s=e.length,r=Zc(n,s);tn(i,r)||(t.uniform1iv(this.addr,r),nn(i,r));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Jc(sy):o=oy;for(let l=0;l!==s;++l)n.setTextureCube(e[l]||o,r[l])}function UT(t,e,n){const i=this.cache,s=e.length,r=Zc(n,s);tn(i,r)||(t.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||ry,r[o])}function FT(t){switch(t){case 5126:return vT;case 35664:return yT;case 35665:return _T;case 35666:return ST;case 35674:return MT;case 35675:return ET;case 35676:return wT;case 5124:case 35670:return TT;case 35667:case 35671:return bT;case 35668:case 35672:return AT;case 35669:case 35673:return CT;case 5125:return RT;case 36294:return NT;case 36295:return PT;case 36296:return LT;case 35678:case 36198:case 36298:case 36306:case 35682:return IT;case 35679:case 36299:case 36307:return DT;case 35680:case 36300:case 36308:case 36293:return kT;case 36289:case 36303:case 36311:case 36292:return UT}}class OT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=xT(n.type)}}class zT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=FT(n.type)}}class BT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const l=s[r];l.setValue(e,n[l.id],i)}}}const id=/(\w+)(\])?(\[|\.)?/g;function Ng(t,e){t.seq.push(e),t.map[e.id]=e}function jT(t,e,n){const i=t.name,s=i.length;for(id.lastIndex=0;;){const r=id.exec(i),o=id.lastIndex;let l=r[1];const c=r[2]==="]",u=r[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===s){Ng(n,u===void 0?new OT(l,t,e):new zT(l,t,e));break}else{let m=n.map[l];m===void 0&&(m=new BT(l),Ng(n,m)),n=m}}}class Kl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const l=e.getActiveUniform(n,o),c=e.getUniformLocation(n,l.name);jT(l,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){const s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,o=n.length;r!==o;++r){const l=n[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,n){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in n&&i.push(o)}return i}}function Pg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const GT=37297;let HT=0;function VT(t,e){const n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){const l=o+1;i.push(`${l===e?">":" "} ${l}: ${n[o]}`)}return i.join(`
`)}const Lg=new Ze;function WT(t){gt._getMatrix(Lg,gt.workingColorSpace,t);const e=`mat3( ${Lg.elements.map(n=>n.toFixed(4))} )`;switch(gt.getTransfer(t)){case bc:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ig(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const l=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+VT(t.getShaderSource(e),l)}else return r}function XT(t,e){const n=WT(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qT={[Sv]:"Linear",[Mv]:"Reinhard",[Ev]:"Cineon",[$h]:"ACESFilmic",[Tv]:"AgX",[bv]:"Neutral",[wv]:"Custom"};function $T(t,e){const n=qT[e];return n===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Rl=new X;function YT(){gt.getLuminanceCoefficients(Rl);const t=Rl.x.toFixed(4),e=Rl.y.toFixed(4),n=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KT(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function QT(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function ZT(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=t.getActiveAttrib(e,s),o=r.name;let l=1;r.type===t.FLOAT_MAT2&&(l=2),r.type===t.FLOAT_MAT3&&(l=3),r.type===t.FLOAT_MAT4&&(l=4),n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:l}}return n}function Ga(t){return t!==""}function Dg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const JT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wf(t){return t.replace(JT,eb)}function eb(t,e){const n=rt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wf(n)}const tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ug(t){return t.replace(tb,nb)}function nb(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const ib={[Vl]:"SHADOWMAP_TYPE_PCF",[Ba]:"SHADOWMAP_TYPE_VSM"};function sb(t){return ib[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const rb={[_o]:"ENVMAP_MODE_REFRACTION"};function ab(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":rb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ob={[_v]:"ENVMAP_BLENDING_MULTIPLY",[VS]:"ENVMAP_BLENDING_MIX",[WS]:"ENVMAP_BLENDING_ADD"};function lb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":ob[t.combine]||"ENVMAP_BLENDING_NONE"}function cb(t,e,n,i){const s=t.getContext(),r=n.defines;let o=n.vertexShader,l=n.fragmentShader;const c=sb(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ab(n),m=lb(n),d=KT(n),p=QT(r),y=s.createProgram();let _,x,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Ga).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Ga).join(`
`),x.length>0&&(x+=`
`)):(_=[Fg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),x=[Fg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+m:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ki?"#define TONE_MAPPING":"",n.toneMapping!==Ki?rt.tonemapping_pars_fragment:"",n.toneMapping!==Ki?$T("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,XT("linearToOutputTexel",n.outputColorSpace),YT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ga).join(`
`)),o=Wf(o),o=Dg(o,n),o=kg(o,n),l=Wf(l),l=Dg(l,n),l=kg(l,n),o=Ug(o),l=Ug(l),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",n.glslVersion===$m?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===$m?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const g=f+_+o,M=f+x+l,S=Pg(s,s.VERTEX_SHADER,g),b=Pg(s,s.FRAGMENT_SHADER,M);s.attachShader(y,S),s.attachShader(y,b),n.index0AttributeName!==void 0?s.bindAttribLocation(y,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(R){if(t.debug.checkShaderErrors){const L=s.getProgramInfoLog(y)||"",k=s.getShaderInfoLog(S)||"",O=s.getShaderInfoLog(b)||"",P=L.trim(),I=k.trim(),z=O.trim();let U=!0,H=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,y,S,b);else{const V=Ig(s,S,"vertex"),q=Ig(s,b,"fragment");Mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+V+`
`+q)}else P!==""?Ke("WebGLProgram: Program Info Log:",P):(I===""||z==="")&&(H=!1);H&&(R.diagnostics={runnable:U,programLog:P,vertexShader:{log:I,prefix:_},fragmentShader:{log:z,prefix:x}})}s.deleteShader(S),s.deleteShader(b),v=new Kl(s,y),E=ZT(s,y)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(y,GT)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=HT++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=b,this}let ub=0;class db{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new fb(e),n.set(e,i)),i}}class fb{constructor(e){this.id=ub++,this.code=e,this.usedTimes=0}}function hb(t){return t===sr||t===Ec||t===wc}function pb(t,e,n,i,s,r){const o=new Bv,l=new db,c=new Set,u=[],h=new Map,m=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function y(v,E,N,R,L,k){const O=R.fog,P=L.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=e.get(v.envMap||I,z),H=d[v.type];let V=i.precision;v.precision!==null&&(V=i.getMaxPrecision(v.precision),V!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));const q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=q!==void 0?q.length:0;let pe=0;P.morphAttributes.position!==void 0&&(pe=1),P.morphAttributes.normal!==void 0&&(pe=2),P.morphAttributes.color!==void 0&&(pe=3);let Ie,J,xe,ce;if(H){const be=bi[H];Ie=be.vertexShader,J=be.fragmentShader}else{Ie=v.vertexShader,J=v.fragmentShader;const be=l.getVertexShaderStage(v),vt=l.getFragmentShaderStage(v);l.update(v,be,vt),xe=be.id,ce=vt.id}const ke=t.getRenderTarget(),Te=t.state.buffers.depth.getReversed(),de=L.isInstancedMesh===!0,je=L.isBatchedMesh===!0,Fe=!!v.map,$e=!!v.matcap,at=!!U,K=at&&U.isPMREMTexture===!0,re=!!v.aoMap,me=!!v.lightMap,Ue=!!v.bumpMap&&v.wireframe===!1,Xe=!!v.normalMap,qt=!!v.displacementMap,St=!!v.emissiveMap,Ct=!!v.metalnessMap,Ot=!!v.roughnessMap,sn=v.anisotropy>0,B=v.clearcoat>0,Vt=v.diffuseRoughness>0,Se=v.dispersion>0,Pe=v.retroreflectivity>0,oe=v.iridescence>0,Je=v.sheen>0,Le=v.transmission>0,G=sn&&!!v.anisotropyMap,A=B&&!!v.clearcoatMap,w=B&&!!v.clearcoatNormalMap,j=B&&!!v.clearcoatRoughnessMap,ae=Vt&&!!v.diffuseRoughnessMap,ie=oe&&!!v.iridescenceMap,fe=oe&&!!v.iridescenceThicknessMap,he=Je&&!!v.sheenColorMap,ee=Je&&!!v.sheenRoughnessMap,Z=!!v.specularMap,ue=!!v.specularColorMap,D=!!v.specularIntensityMap,se=Le&&!!v.transmissionMap,te=Le&&!!v.thicknessMap,Me=!!v.gradientMap,ve=!!v.alphaMap,_e=v.alphaTest>0,He=!!v.alphaHash,nt=!!v.extensions;let ge=Ki;v.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(ge=t.toneMapping);const Ve=K?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,et={shaderID:H,shaderType:v.type,shaderName:v.name,vertexShader:Ie,fragmentShader:J,defines:v.defines,customVertexShaderID:xe,customFragmentShaderID:ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:je,batchingColor:je&&L._colorsTexture!==null,instancing:de,instancingColor:de&&L.instanceColor!==null,instancingMorph:de&&L.morphTexture!==null,outputColorSpace:ke===null?t.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Fe,matcap:$e,envMap:at,envMapMode:at&&U.mapping,envMapPMREM:K,envMapMaxLod:K?Ve.length-1:null,envMapSize:K?Ve[0].width:null,aoMap:re,lightMap:me,bumpMap:Ue,normalMap:Xe,displacementMap:qt,emissiveMap:St,normalMapObjectSpace:Xe&&v.normalMapType===$S,normalMapTangentSpace:Xe&&v.normalMapType===Hf,packedNormalMap:Xe&&v.normalMapType===Hf&&hb(v.normalMap.format),metalnessMap:Ct,roughnessMap:Ot,anisotropy:sn,anisotropyMap:G,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:w,clearcoatRoughnessMap:j,diffuseRoughness:Vt,diffuseRoughnessMap:ae,dispersion:Se,retroreflection:Pe,iridescence:oe,iridescenceMap:ie,iridescenceThicknessMap:fe,sheen:Je,sheenColorMap:he,sheenRoughnessMap:ee,specularMap:Z,specularColorMap:ue,specularIntensityMap:D,transmission:Le,transmissionMap:se,thicknessMap:te,gradientMap:Me,opaque:v.transparent===!1&&v.blending===Za&&v.alphaToCoverage===!1,alphaMap:ve,alphaTest:_e,alphaHash:He,combine:v.combine,mapUv:Fe&&p(v.map.channel),aoMapUv:re&&p(v.aoMap.channel),lightMapUv:me&&p(v.lightMap.channel),bumpMapUv:Ue&&p(v.bumpMap.channel),normalMapUv:Xe&&p(v.normalMap.channel),displacementMapUv:qt&&p(v.displacementMap.channel),emissiveMapUv:St&&p(v.emissiveMap.channel),metalnessMapUv:Ct&&p(v.metalnessMap.channel),roughnessMapUv:Ot&&p(v.roughnessMap.channel),anisotropyMapUv:G&&p(v.anisotropyMap.channel),clearcoatMapUv:A&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(v.sheenRoughnessMap.channel),specularMapUv:Z&&p(v.specularMap.channel),specularColorMapUv:ue&&p(v.specularColorMap.channel),specularIntensityMapUv:D&&p(v.specularIntensityMap.channel),transmissionMapUv:se&&p(v.transmissionMap.channel),thicknessMapUv:te&&p(v.thicknessMap.channel),alphaMapUv:ve&&p(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Xe||sn),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Fe||ve),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&Xe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Te,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:pe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:ge,decodeVideoTexture:Fe&&v.map.isVideoTexture===!0&&gt.getTransfer(v.map.colorSpace)===Tt,decodeVideoTextureEmissive:St&&v.emissiveMap.isVideoTexture===!0&&gt.getTransfer(v.emissiveMap.colorSpace)===Tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===hi,flipSided:v.side===Fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:nt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&v.extensions.multiDraw===!0||je)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et}function _(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const N in v.defines)E.push(N),E.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(x(E,v),f(E,v),E.push(t.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function x(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function f(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function g(v){const E=d[v.type];let N;if(E){const R=bi[E];N=DM.clone(R.uniforms)}else N=v.uniforms;return N}function M(v,E){let N=h.get(E);return N!==void 0?++N.usedTimes:(N=new cb(t,E,v,s),u.push(N),h.set(E,N)),N}function S(v){if(--v.usedTimes===0){const E=u.indexOf(v);u[E]=u[u.length-1],u.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){l.remove(v)}function C(){l.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:g,acquireProgram:M,releaseProgram:S,releaseShaderCache:b,programs:u,dispose:C}}function mb(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let l=t.get(o);return l===void 0&&(l={},t.set(o,l)),l}function i(o){t.delete(o)}function s(o,l,c){t.get(o)[l]=c}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function gb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Og(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function zg(){const t=[];let e=0;const n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,y,_,x,f){let g=t[e];return g===void 0?(g={id:d.id,object:d,geometry:p,material:y,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:f},t[e]=g):(g.id=d.id,g.object=d,g.geometry=p,g.material=y,g.materialVariant=o(d),g.groupOrder=_,g.renderOrder=d.renderOrder,g.z=x,g.group=f),e++,g}function c(d,p,y,_,x,f,g){g.reversedDepth===!0&&(x=-x);const M=l(d,p,y,_,x,f);y.transmission>0?i.push(M):y.transparent===!0?s.push(M):n.push(M)}function u(d,p,y,_,x,f){const g=l(d,p,y,_,x,f);y.transmission>0?i.unshift(g):y.transparent===!0?s.unshift(g):n.unshift(g)}function h(d,p){n.length>1&&n.sort(d||gb),i.length>1&&i.sort(p||Og),s.length>1&&s.sort(p||Og)}function m(){for(let d=e,p=t.length;d<p;d++){const y=t[d];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:c,unshift:u,finish:m,sort:h}}function xb(){let t=new WeakMap;function e(i,s){const r=t.get(i);let o;return r===void 0?(o=new zg,t.set(i,[o])):s>=r.length?(o=new zg,r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function vb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new X,color:new dt};break;case"SpotLight":n={position:new X,direction:new X,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new dt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":n={color:new dt,position:new X,halfWidth:new X,halfHeight:new X};break}return t[e.id]=n,n}}}function yb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let _b=0;function Sb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Mb(t){const e=new vb,n=yb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new X);const s=new X,r=new Ft,o=new Ft;function l(u){let h=0,m=0,d=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,y=0,_=0,x=0,f=0,g=0,M=0,S=0,b=0,C=0,v=0,E=0,N=0,R=0;u.sort(Sb);for(let k=0,O=u.length;k<O;k++){const P=u[k],I=P.color,z=P.intensity,U=P.distance;let H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===sr?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=I.r*z,m+=I.g*z,d+=I.b*z;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],z);R++}else if(P.isSunLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,ne=n.get(P);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[y]=ne,i.sunShadowMap[y]=H;const pe=q.getViewportCount();for(let Ie=0;Ie<pe;Ie++)i.sunShadowMatrix[_+Ie]=q.getMatrix(Ie),i.sunShadowCascade[_+Ie]=q._cascadeData[Ie];_+=pe,y++}i.sun[p]=V,p++}else if(P.isDirectionalLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,ne=n.get(P);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,i.directionalShadow[x]=ne,i.directionalShadowMap[x]=H,i.directionalShadowMatrix[x]=P.shadow.matrix,b++}i.directional[x]=V,x++}else if(P.isSpotLight){const V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(I).multiplyScalar(z),V.distance=U,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[g]=V;const q=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,q.updateMatrices(P),P.castShadow&&N++),i.spotLightMatrix[g]=q.matrix,P.castShadow){const ne=n.get(P);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,i.spotShadow[g]=ne,i.spotShadowMap[g]=H,v++}g++}else if(P.isRectAreaLight){const V=e.get(P);V.color.copy(I).multiplyScalar(z),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=V,M++}else if(P.isPointLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const q=P.shadow,ne=n.get(P);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,ne.shadowCameraNear=q.camera.near,ne.shadowCameraFar=q.camera.far,i.pointShadow[f]=ne,i.pointShadowMap[f]=H,i.pointShadowMatrix[f]=P.shadow.matrix,C++}i.point[f]=V,f++}else if(P.isHemisphereLight){const V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(z),V.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[S]=V,S++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=d;const L=i.hash;(L.sunLength!==p||L.directionalLength!==x||L.pointLength!==f||L.spotLength!==g||L.rectAreaLength!==M||L.hemiLength!==S||L.numSunShadows!==y||L.numDirectionalShadows!==b||L.numPointShadows!==C||L.numSpotShadows!==v||L.numSpotMaps!==E||L.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=x,i.spot.length=g,i.rectArea.length=M,i.point.length=f,i.hemi.length=S,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-N,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=R,L.sunLength=p,L.directionalLength=x,L.pointLength=f,L.spotLength=g,L.rectAreaLength=M,L.hemiLength=S,L.numSunShadows=y,L.numDirectionalShadows=b,L.numPointShadows=C,L.numSpotShadows=v,L.numSpotMaps=E,L.numLightProbes=R,i.version=_b++)}function c(u,h){let m=0,d=0,p=0,y=0,_=0,x=0;const f=h.matrixWorldInverse;for(let g=0,M=u.length;g<M;g++){const S=u[g];if(S.isSunLight){const b=i.sun[m];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(f),m++}else if(S.isDirectionalLight){const b=i.directional[d];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),d++}else if(S.isSpotLight){const b=i.spot[y];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),y++}else if(S.isRectAreaLight){const b=i.rectArea[_];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(f),o.identity(),r.copy(S.matrixWorld),r.premultiply(f),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const b=i.point[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){const b=i.hemi[x];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(f),x++}}}return{setup:l,setupView:c,state:i}}function Bg(t){const e=new Mb(t),n=[],i=[],s=[];function r(m){h.camera=m,n.length=0,i.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):n.push(m)}function l(m){i.push(m)}function c(){e.setup(n),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function u(m){e.setupView(n,m)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function Eb(t){let e=new WeakMap;function n(s,r=0){const o=e.get(s);let l;return o===void 0?(l=new Bg(t),e.set(s,[l])):r>=o.length?(l=new Bg(t),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:n,dispose:i}}const wb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tb=`uniform sampler2D shadow_pass;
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
}`,bb=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Ab=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],jg=new Ft,Da=new X,sd=new X;function Cb(t,e,n){let i=new wo;const s=new ft,r=new ft,o=new Bt,l=new OM,c=new zM,u={},h=n.maxTextureSize,m={[ir]:Fn,[Fn]:ir,[hi]:hi},d=new rr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:wb,fragmentShader:Tb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const y=new bn;y.setAttribute("position",new Ks(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ge(y,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vl;let f=this.type;this.render=function(C,v,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;this.type===xv&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vl);const N=t.getRenderTarget(),R=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),k=t.state;k.setBlending($r),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const O=f!==this.type;O&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(I=>I.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,I=C.length;P<I;P++){const z=C[P],U=z.shadow;if(U===void 0){Ke("WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const H=U.getFrameExtents();s.multiply(H),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,U.mapSize.y=r.y));const V=t.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||O===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ba){if(z.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Li(s.x,s.y,{format:sr,type:ki,minFilter:In,magFilter:In,generateMipmaps:!1}),U.map.texture.name=z.name+".shadowMap",U.map.depthTexture=new aa(s.x,s.y,Ci),U.map.depthTexture.name=z.name+".shadowMapDepth",U.map.depthTexture.format=Is,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=un,U.map.depthTexture.magFilter=un}else z.isPointLight?(U.map=new cp(s.x),U.map.depthTexture=new qv(s.x,Di)):(U.map=new Li(s.x,s.y),U.map.depthTexture=new aa(s.x,s.y,Di)),U.map.depthTexture.name=z.name+".shadowMap",U.map.depthTexture.format=Is,this.type===Vl?(U.map.depthTexture.compareFunction=V?Uv:kv,U.map.depthTexture.minFilter=In,U.map.depthTexture.magFilter=In):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=un,U.map.depthTexture.magFilter=un);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);const q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();z.isPointLight!==!0&&U.updateMatrices(z,E);const ne=U.camera.layers.mask&4294967294?U.camera.layers:E.layers;for(let pe=0;pe<q;pe++){const Ie=U.getCamera(pe);if(z.isPointLight){const J=U.camera,xe=U.matrix,ce=z.distance||J.far;ce!==J.far&&(J.far=ce,J.updateProjectionMatrix()),Da.setFromMatrixPosition(z.matrixWorld),J.position.copy(Da),sd.copy(J.position),sd.add(bb[pe]),J.up.copy(Ab[pe]),J.lookAt(sd),J.updateMatrixWorld(),xe.makeTranslation(-Da.x,-Da.y,-Da.z),jg.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(jg,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)t.setRenderTarget(U.map,pe),t.clear();else{pe===0&&(t.setRenderTarget(U.map),t.clear());const J=U.getViewport(pe);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(o)}i=U.getFrustum(pe),S(v,E,Ie,z,ne,this.type)}U.isPointLightShadow!==!0&&this.type===Ba&&g(U,E),U.needsUpdate=!1}f=this.type,x.needsUpdate=!1,t.setRenderTarget(N,R,L)};function g(C,v){const E=e.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null?C.mapPass=new Li(s.x,s.y,{format:sr,type:ki}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(v,null,E,d,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(v,null,E,p,_,null)}function M(C,v,E,N){let R=null;const L=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)R=L;else if(R=E.isPointLight===!0?c:l,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const k=R.uuid,O=v.uuid;let P=u[k];P===void 0&&(P={},u[k]=P);let I=P[O];I===void 0&&(I=R.clone(),P[O]=I,v.addEventListener("dispose",b)),R=I}if(R.visible=v.visible,R.wireframe=v.wireframe,N===Ba?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:m[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const k=t.properties.get(R);k.light=E}return R}function S(C,v,E,N,R,L){if(C.visible===!1)return;if(C.layers.test(R)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&L===Ba)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);const P=e.update(C),I=C.material;if(Array.isArray(I)){const z=P.groups;for(let U=0,H=z.length;U<H;U++){const V=z[U],q=I[V.materialIndex];if(q&&q.visible){const ne=M(C,q,N,L);C.onBeforeShadow(t,C,v,E,P,ne,V),t.renderBufferDirect(E,null,P,ne,C,V),C.onAfterShadow(t,C,v,E,P,ne,V)}}}else if(I.visible){const z=M(C,I,N,L);C.onBeforeShadow(t,C,v,E,P,z,null),t.renderBufferDirect(E,null,P,z,C,null),C.onAfterShadow(t,C,v,E,P,z,null)}}const O=C.children;for(let P=0,I=O.length;P<I;P++)S(O[P],v,E,N,R,L)}function b(C){C.target.removeEventListener("dispose",b);for(const E in u){const N=u[E],R=C.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function Rb(t,e){function n(){let D=!1;const se=new Bt;let te=null;const Me=new Bt(0,0,0,0);return{setMask:function(ve){te!==ve&&!D&&(t.colorMask(ve,ve,ve,ve),te=ve)},setLocked:function(ve){D=ve},setClear:function(ve,_e,He,nt,ge){ge===!0&&(ve*=nt,_e*=nt,He*=nt),se.set(ve,_e,He,nt),Me.equals(se)===!1&&(t.clearColor(ve,_e,He,nt),Me.copy(se))},reset:function(){D=!1,te=null,Me.set(-1,0,0,0)}}}function i(){let D=!1,se=!1,te=null,Me=null,ve=null;return{setReversed:function(_e){if(se!==_e){const He=e.get("EXT_clip_control");_e?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),se=_e;const nt=ve;ve=null,this.setClear(nt)}},getReversed:function(){return se},setTest:function(_e){_e?Te(t.DEPTH_TEST):de(t.DEPTH_TEST)},setMask:function(_e){te!==_e&&!D&&(t.depthMask(_e),te=_e)},setFunc:function(_e){if(se&&(_e=rM[_e]),Me!==_e){switch(_e){case rf:t.depthFunc(t.NEVER);break;case af:t.depthFunc(t.ALWAYS);break;case of:t.depthFunc(t.LESS);break;case yo:t.depthFunc(t.LEQUAL);break;case lf:t.depthFunc(t.EQUAL);break;case cf:t.depthFunc(t.GEQUAL);break;case uf:t.depthFunc(t.GREATER);break;case df:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Me=_e}},setLocked:function(_e){D=_e},setClear:function(_e){ve!==_e&&(ve=_e,se&&(_e=1-_e),t.clearDepth(_e))},reset:function(){D=!1,te=null,Me=null,ve=null,se=!1}}}function s(){let D=!1,se=null,te=null,Me=null,ve=null,_e=null,He=null,nt=null,ge=null;return{setTest:function(Ve){D||(Ve?Te(t.STENCIL_TEST):de(t.STENCIL_TEST))},setMask:function(Ve){se!==Ve&&!D&&(t.stencilMask(Ve),se=Ve)},setFunc:function(Ve,et,be){(te!==Ve||Me!==et||ve!==be)&&(t.stencilFunc(Ve,et,be),te=Ve,Me=et,ve=be)},setOp:function(Ve,et,be){(_e!==Ve||He!==et||nt!==be)&&(t.stencilOp(Ve,et,be),_e=Ve,He=et,nt=be)},setLocked:function(Ve){D=Ve},setClear:function(Ve){ge!==Ve&&(t.clearStencil(Ve),ge=Ve)},reset:function(){D=!1,se=null,te=null,Me=null,ve=null,_e=null,He=null,nt=null,ge=null}}}const r=new n,o=new i,l=new s;let c={};const u=new WeakMap;let h={},m={},d={},p=new WeakMap,y=[],_=null,x=!1,f=null,g=null,M=null,S=null,b=null,C=null,v=null,E=new dt(0,0,0),N=0,R=!1,L=null,k=null,O=null,P=null,I=null;const z=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,H=0;const V=t.getParameter(t.VERSION);V.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=H>=1):V.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=H>=2);let q=null,ne={};const pe=t.getParameter(t.SCISSOR_BOX),Ie=t.getParameter(t.VIEWPORT),J=new Bt().fromArray(pe),xe=new Bt().fromArray(Ie);function ce(D,se,te,Me){const ve=new Uint8Array(4),_e=t.createTexture();t.bindTexture(D,_e),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let He=0;He<te;He++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,Me,0,t.RGBA,t.UNSIGNED_BYTE,ve):t.texImage2D(se+He,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ve);return _e}const ke={};ke[t.TEXTURE_2D]=ce(t.TEXTURE_2D,t.TEXTURE_2D,1),ke[t.TEXTURE_CUBE_MAP]=ce(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[t.TEXTURE_2D_ARRAY]=ce(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ke[t.TEXTURE_3D]=ce(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Te(t.DEPTH_TEST),o.setFunc(yo),Ue(!1),Xe(Vm),Te(t.CULL_FACE),re($r);function Te(D){h[D]!==!0&&(t.enable(D),h[D]=!0)}function de(D){h[D]!==!1&&(t.disable(D),h[D]=!1)}function je(D,se){return d[D]!==se?(t.bindFramebuffer(D,se),d[D]=se,D===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=se),D===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=se),!0):!1}function Fe(D,se){let te=y,Me=!1;if(D){te=p.get(se),te===void 0&&(te=[],p.set(se,te));const ve=D.textures;if(te.length!==ve.length||te[0]!==t.COLOR_ATTACHMENT0){for(let _e=0,He=ve.length;_e<He;_e++)te[_e]=t.COLOR_ATTACHMENT0+_e;te.length=ve.length,Me=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,Me=!0);Me&&t.drawBuffers(te)}function $e(D){return _!==D?(t.useProgram(D),_=D,!0):!1}const at={[Rr]:t.FUNC_ADD,[AS]:t.FUNC_SUBTRACT,[CS]:t.FUNC_REVERSE_SUBTRACT};at[RS]=t.MIN,at[NS]=t.MAX;const K={[PS]:t.ZERO,[LS]:t.ONE,[IS]:t.SRC_COLOR,[vv]:t.SRC_ALPHA,[zS]:t.SRC_ALPHA_SATURATE,[FS]:t.DST_COLOR,[kS]:t.DST_ALPHA,[DS]:t.ONE_MINUS_SRC_COLOR,[yv]:t.ONE_MINUS_SRC_ALPHA,[OS]:t.ONE_MINUS_DST_COLOR,[US]:t.ONE_MINUS_DST_ALPHA,[BS]:t.CONSTANT_COLOR,[jS]:t.ONE_MINUS_CONSTANT_COLOR,[GS]:t.CONSTANT_ALPHA,[HS]:t.ONE_MINUS_CONSTANT_ALPHA};function re(D,se,te,Me,ve,_e,He,nt,ge,Ve){if(D===$r){x===!0&&(de(t.BLEND),x=!1);return}if(x===!1&&(Te(t.BLEND),x=!0),D!==bS){if(D!==f||Ve!==R){if((g!==Rr||b!==Rr)&&(t.blendEquation(t.FUNC_ADD),g=Rr,b=Rr),Ve)switch(D){case Za:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Wm:t.blendFunc(t.ONE,t.ONE);break;case Xm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case qm:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Mt("WebGLState: Invalid blending: ",D);break}else switch(D){case Za:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Wm:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Xm:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qm:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",D);break}M=null,S=null,C=null,v=null,E.set(0,0,0),N=0,f=D,R=Ve}return}ve=ve||se,_e=_e||te,He=He||Me,(se!==g||ve!==b)&&(t.blendEquationSeparate(at[se],at[ve]),g=se,b=ve),(te!==M||Me!==S||_e!==C||He!==v)&&(t.blendFuncSeparate(K[te],K[Me],K[_e],K[He]),M=te,S=Me,C=_e,v=He),(nt.equals(E)===!1||ge!==N)&&(t.blendColor(nt.r,nt.g,nt.b,ge),E.copy(nt),N=ge),f=D,R=!1}function me(D,se){D.side===hi?de(t.CULL_FACE):Te(t.CULL_FACE);let te=D.side===Fn;se&&(te=!te),Ue(te),D.blending===Za&&D.transparent===!1?re($r):re(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const Me=D.stencilWrite;l.setTest(Me),Me&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),St(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Te(t.SAMPLE_ALPHA_TO_COVERAGE):de(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(D){L!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),L=D)}function Xe(D){D!==wS?(Te(t.CULL_FACE),D!==k&&(D===Vm?t.cullFace(t.BACK):D===TS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):de(t.CULL_FACE),k=D}function qt(D){D!==O&&(U&&t.lineWidth(D),O=D)}function St(D,se,te){D?(Te(t.POLYGON_OFFSET_FILL),(P!==se||I!==te)&&(P=se,I=te,o.getReversed()&&(se=-se,te=-te),t.polygonOffset(se,te))):de(t.POLYGON_OFFSET_FILL)}function Ct(D){D?Te(t.SCISSOR_TEST):de(t.SCISSOR_TEST)}function Ot(D){D===void 0&&(D=t.TEXTURE0+z-1),q!==D&&(t.activeTexture(D),q=D)}function sn(D,se,te){te===void 0&&(q===null?te=t.TEXTURE0+z-1:te=q);let Me=ne[te];Me===void 0&&(Me={type:void 0,texture:void 0},ne[te]=Me),(Me.type!==D||Me.texture!==se)&&(q!==te&&(t.activeTexture(te),q=te),t.bindTexture(D,se||ke[D]),Me.type=D,Me.texture=se)}function B(){const D=ne[q];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Vt(){try{t.compressedTexImage2D(...arguments)}catch(D){Mt("WebGLState:",D)}}function Se(){try{t.compressedTexImage3D(...arguments)}catch(D){Mt("WebGLState:",D)}}function Pe(){try{t.texSubImage2D(...arguments)}catch(D){Mt("WebGLState:",D)}}function oe(){try{t.texSubImage3D(...arguments)}catch(D){Mt("WebGLState:",D)}}function Je(){try{t.compressedTexSubImage2D(...arguments)}catch(D){Mt("WebGLState:",D)}}function Le(){try{t.compressedTexSubImage3D(...arguments)}catch(D){Mt("WebGLState:",D)}}function G(){try{t.texStorage2D(...arguments)}catch(D){Mt("WebGLState:",D)}}function A(){try{t.texStorage3D(...arguments)}catch(D){Mt("WebGLState:",D)}}function w(){try{t.texImage2D(...arguments)}catch(D){Mt("WebGLState:",D)}}function j(){try{t.texImage3D(...arguments)}catch(D){Mt("WebGLState:",D)}}function ae(D){return m[D]!==void 0?m[D]:t.getParameter(D)}function ie(D,se){m[D]!==se&&(t.pixelStorei(D,se),m[D]=se)}function fe(D){J.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function he(D){xe.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),xe.copy(D))}function ee(D,se){let te=u.get(se);te===void 0&&(te=new WeakMap,u.set(se,te));let Me=te.get(D);Me===void 0&&(Me=t.getUniformBlockIndex(se,D.name),t.uniformBlockBinding(se,Me,Me),te.set(D,Me))}function Z(D,se,te){const ve=u.get(se).get(D);c[ve]!==te&&(t.bindBufferBase(t.UNIFORM_BUFFER,ve,te),c[ve]=te)}function ue(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},m={},q=null,ne={},d={},c={},p=new WeakMap,y=[],_=null,x=!1,f=null,g=null,M=null,S=null,b=null,C=null,v=null,E=new dt(0,0,0),N=0,R=!1,L=null,k=null,O=null,P=null,I=null,J.set(0,0,t.canvas.width,t.canvas.height),xe.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Te,disable:de,bindFramebuffer:je,drawBuffers:Fe,useProgram:$e,setBlending:re,setMaterial:me,setFlipSided:Ue,setCullFace:Xe,setLineWidth:qt,setPolygonOffset:St,setScissorTest:Ct,activeTexture:Ot,bindTexture:sn,unbindTexture:B,compressedTexImage2D:Vt,compressedTexImage3D:Se,texImage2D:w,texImage3D:j,pixelStorei:ie,getParameter:ae,updateUBOMapping:ee,uniformBlockBinding:Z,texStorage2D:G,texStorage3D:A,texSubImage2D:Pe,texSubImage3D:oe,compressedTexSubImage2D:Je,compressedTexSubImage3D:Le,scissor:fe,viewport:he,reset:ue}}function Nb(t,e,n,i,s,r,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ft,h=new WeakMap,m=new Set;let d;const p=new WeakMap,y=new Set,_=new FinalizationRegistry(A=>y.delete(A));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,w){return x?new OffscreenCanvas(A,w):Ac("canvas")}function g(A,w,j){let ae=1;const ie=G(A);if((ie.width>j||ie.height>j)&&(ae=j/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const fe=Math.floor(ae*ie.width),he=Math.floor(ae*ie.height);d===void 0&&(d=f(fe,he));const ee=w?f(fe,he):d;return ee.width=fe,ee.height=he,ee.getContext("2d").drawImage(A,0,0,fe,he),Ke("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+fe+"x"+he+")."),ee}else return"data"in A&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function M(A){return A.generateMipmaps}function S(A){t.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?t.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function C(A,w,j,ae,ie,fe=!1){if(A!==null){if(t[A]!==void 0)return t[A];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let he;ae&&(he=e.get("EXT_texture_norm16"),he||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=w;if(w===t.RED&&(j===t.FLOAT&&(ee=t.R32F),j===t.HALF_FLOAT&&(ee=t.R16F),j===t.UNSIGNED_BYTE&&(ee=t.R8),j===t.UNSIGNED_SHORT&&he&&(ee=he.R16_EXT),j===t.SHORT&&he&&(ee=he.R16_SNORM_EXT)),w===t.RED_INTEGER&&(j===t.UNSIGNED_BYTE&&(ee=t.R8UI),j===t.UNSIGNED_SHORT&&(ee=t.R16UI),j===t.UNSIGNED_INT&&(ee=t.R32UI),j===t.BYTE&&(ee=t.R8I),j===t.SHORT&&(ee=t.R16I),j===t.INT&&(ee=t.R32I)),w===t.RG&&(j===t.FLOAT&&(ee=t.RG32F),j===t.HALF_FLOAT&&(ee=t.RG16F),j===t.UNSIGNED_BYTE&&(ee=t.RG8),j===t.UNSIGNED_SHORT&&he&&(ee=he.RG16_EXT),j===t.SHORT&&he&&(ee=he.RG16_SNORM_EXT)),w===t.RG_INTEGER&&(j===t.UNSIGNED_BYTE&&(ee=t.RG8UI),j===t.UNSIGNED_SHORT&&(ee=t.RG16UI),j===t.UNSIGNED_INT&&(ee=t.RG32UI),j===t.BYTE&&(ee=t.RG8I),j===t.SHORT&&(ee=t.RG16I),j===t.INT&&(ee=t.RG32I)),w===t.RGB_INTEGER&&(j===t.UNSIGNED_BYTE&&(ee=t.RGB8UI),j===t.UNSIGNED_SHORT&&(ee=t.RGB16UI),j===t.UNSIGNED_INT&&(ee=t.RGB32UI),j===t.BYTE&&(ee=t.RGB8I),j===t.SHORT&&(ee=t.RGB16I),j===t.INT&&(ee=t.RGB32I)),w===t.RGBA_INTEGER&&(j===t.UNSIGNED_BYTE&&(ee=t.RGBA8UI),j===t.UNSIGNED_SHORT&&(ee=t.RGBA16UI),j===t.UNSIGNED_INT&&(ee=t.RGBA32UI),j===t.BYTE&&(ee=t.RGBA8I),j===t.SHORT&&(ee=t.RGBA16I),j===t.INT&&(ee=t.RGBA32I)),w===t.RGB&&(j===t.UNSIGNED_SHORT&&he&&(ee=he.RGB16_EXT),j===t.SHORT&&he&&(ee=he.RGB16_SNORM_EXT),j===t.UNSIGNED_INT_5_9_9_9_REV&&(ee=t.RGB9_E5),j===t.UNSIGNED_INT_10F_11F_11F_REV&&(ee=t.R11F_G11F_B10F)),w===t.RGBA){const Z=fe?bc:gt.getTransfer(ie);j===t.FLOAT&&(ee=t.RGBA32F),j===t.HALF_FLOAT&&(ee=t.RGBA16F),j===t.UNSIGNED_BYTE&&(ee=Z===Tt?t.SRGB8_ALPHA8:t.RGBA8),j===t.UNSIGNED_SHORT&&he&&(ee=he.RGBA16_EXT),j===t.SHORT&&he&&(ee=he.RGBA16_SNORM_EXT),j===t.UNSIGNED_SHORT_4_4_4_4&&(ee=t.RGBA4),j===t.UNSIGNED_SHORT_5_5_5_1&&(ee=t.RGB5_A1)}return(ee===t.R16F||ee===t.R32F||ee===t.RG16F||ee===t.RG32F||ee===t.RGBA16F||ee===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(A,w){let j;return A?w===null||w===Di||w===ra?j=t.DEPTH24_STENCIL8:w===Ci?j=t.DEPTH32F_STENCIL8:w===Mo&&(j=t.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Di||w===ra?j=t.DEPTH_COMPONENT24:w===Ci?j=t.DEPTH_COMPONENT32F:w===Mo&&(j=t.DEPTH_COMPONENT16),j}function E(A,w){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==un&&A.minFilter!==In?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function N(A){const w=new WeakRef(A);i.get(A).__ref=w,y.add(w),_.register(A,w,w)}function R(A){const w=i.get(A).__ref;w!==void 0&&(y.delete(w),_.unregister(w))}function L(A){O(A.target)}function k(A){P(A.target)}function O(A){A.removeEventListener("dispose",L),R(A),z(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&m.delete(A)}function P(A){A.removeEventListener("dispose",k),R(A),H(A)}function I(){for(const A of y){const w=A.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):O(w))}y.clear(),m.clear()}function z(A){const w=i.get(A);if(w.__webglInit===void 0)return;const j=A.source,ae=p.get(j);if(ae){const ie=ae[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&U(A),Object.keys(ae).length===0&&p.delete(j)}i.remove(A)}function U(A){const w=i.get(A);t.deleteTexture(w.__webglTexture);const j=A.source,ae=p.get(j);delete ae[w.__cacheKey],o.memory.textures--}function H(A){const w=i.get(A);w.__depthDisposeCallback&&w.__depthDisposeCallback();const j=A.depthTexture;if(j&&j.renderTarget===A&&O(j),A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let fe=0;fe<w.__webglFramebuffer[ie].length;fe++)t.deleteFramebuffer(w.__webglFramebuffer[ie][fe]);else t.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)t.deleteFramebuffer(w.__webglFramebuffer[ie]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ae=A.textures;for(let ie=0,fe=ae.length;ie<fe;ie++){const he=i.get(ae[ie]);he.__webglTexture&&(t.deleteTexture(he.__webglTexture),o.memory.textures--),i.remove(ae[ie])}i.remove(A)}let V=0;function q(){V=0}function ne(){return V}function pe(A){V=A}function Ie(){const A=V;return A>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,A}function J(A){const w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.mipmapsAutoUpdate),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function xe(A,w){const j=i.get(A);if(A.isVideoTexture&&Je(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&j.__version!==A.version){const ae=A.image;if(ae===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{me(j,A,w);return}}else A.isExternalTexture&&(j.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,j.__webglTexture,t.TEXTURE0+w)}function ce(A,w){const j=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&j.__version!==A.version){me(j,A,w);return}else A.isExternalTexture&&(j.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,j.__webglTexture,t.TEXTURE0+w)}function ke(A,w){const j=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&j.__version!==A.version){me(j,A,w);return}n.bindTexture(t.TEXTURE_3D,j.__webglTexture,t.TEXTURE0+w)}function Te(A,w){const j=i.get(A);if(A.version>0&&j.__version!==A.version){Ue(j,A,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,j.__webglTexture,t.TEXTURE0+w)}const de={[So]:t.REPEAT,[$i]:t.CLAMP_TO_EDGE,[ff]:t.MIRRORED_REPEAT},je={[un]:t.NEAREST,[XS]:t.NEAREST_MIPMAP_NEAREST,[al]:t.NEAREST_MIPMAP_LINEAR,[In]:t.LINEAR,[Pu]:t.LINEAR_MIPMAP_NEAREST,[_s]:t.LINEAR_MIPMAP_LINEAR},Fe={[KS]:t.NEVER,[Fv]:t.ALWAYS,[QS]:t.LESS,[kv]:t.LEQUAL,[ZS]:t.EQUAL,[Uv]:t.GEQUAL,[JS]:t.GREATER,[eM]:t.NOTEQUAL};function $e(A,w){if(w.type===Ci&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===In||w.magFilter===Pu||w.magFilter===al||w.magFilter===_s||w.minFilter===In||w.minFilter===Pu||w.minFilter===al||w.minFilter===_s)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(A,t.TEXTURE_WRAP_S,de[w.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,de[w.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,de[w.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,je[w.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,je[w.minFilter]),w.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,Fe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===un||w.minFilter!==al&&w.minFilter!==_s||w.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function at(A,w){let j=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",L),N(w));const ae=w.source;let ie=p.get(ae);ie===void 0&&(ie={},p.set(ae,ie));const fe=J(w);if(fe!==A.__cacheKey){ie[fe]===void 0&&(ie[fe]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ie[fe].usedTimes++;const he=ie[A.__cacheKey];he!==void 0&&(ie[A.__cacheKey].usedTimes--,he.usedTimes===0&&U(w)),A.__cacheKey=fe,A.__webglTexture=ie[fe].texture}return j}function K(A,w,j){return Math.floor(Math.floor(A/j)/w)}function re(A,w,j,ae){const fe=A.updateRanges;if(fe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,w.width,w.height,j,ae,w.data);else{fe.sort((D,se)=>D.start-se.start);let he=0;for(let D=1;D<fe.length;D++){const se=fe[he],te=fe[D],Me=se.start+se.count,ve=K(te.start,w.width,4),_e=K(se.start,w.width,4);te.start<=Me+1&&ve===_e&&K(te.start+te.count-1,w.width,4)===ve?se.count=Math.max(se.count,te.start+te.count-se.start):(++he,fe[he]=te)}fe.length=he+1;const ee=n.getParameter(t.UNPACK_ROW_LENGTH),Z=n.getParameter(t.UNPACK_SKIP_PIXELS),ue=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,w.width);for(let D=0,se=fe.length;D<se;D++){const te=fe[D],Me=Math.floor(te.start/4),ve=Math.ceil(te.count/4),_e=Me%w.width,He=Math.floor(Me/w.width),nt=ve,ge=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,_e),n.pixelStorei(t.UNPACK_SKIP_ROWS,He),n.texSubImage2D(t.TEXTURE_2D,0,_e,He,nt,ge,j,ae,w.data)}A.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ee),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(t.UNPACK_SKIP_ROWS,ue)}}function me(A,w,j){let ae=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=t.TEXTURE_3D);const ie=at(A,w),fe=w.source;n.bindTexture(ae,A.__webglTexture,t.TEXTURE0+j);const he=i.get(fe);if(fe.version!==he.__version||ie===!0){if(n.activeTexture(t.TEXTURE0+j),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ge=gt.getPrimaries(gt.workingColorSpace),Ve=w.colorSpace===xs?null:gt.getPrimaries(w.colorSpace),et=w.colorSpace===xs||ge===Ve?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment);let Z=g(w.image,!1,s.maxTextureSize);Z=Le(w,Z);const ue=r.convert(w.format,w.colorSpace),D=r.convert(w.type);let se=C(w.internalFormat,ue,D,w.normalized,w.colorSpace,w.isVideoTexture);$e(ae,w);let te;const Me=w.mipmaps,ve=w.isVideoTexture!==!0,_e=he.__version===void 0||ie===!0,He=fe.dataReady,nt=E(w,Z);if(w.isDepthTexture)se=v(w.format===Ss,w.type),_e&&(ve?n.texStorage2D(t.TEXTURE_2D,1,se,Z.width,Z.height):n.texImage2D(t.TEXTURE_2D,0,se,Z.width,Z.height,0,ue,D,null));else if(w.isDataTexture)if(Me.length>0){ve&&_e&&n.texStorage2D(t.TEXTURE_2D,nt,se,Me[0].width,Me[0].height);for(let ge=0,Ve=Me.length;ge<Ve;ge++)te=Me[ge],ve?He&&n.texSubImage2D(t.TEXTURE_2D,ge,0,0,te.width,te.height,ue,D,te.data):n.texImage2D(t.TEXTURE_2D,ge,se,te.width,te.height,0,ue,D,te.data);w.generateMipmaps=!1}else ve?(_e&&n.texStorage2D(t.TEXTURE_2D,nt,se,Z.width,Z.height),He&&re(w,Z,ue,D)):n.texImage2D(t.TEXTURE_2D,0,se,Z.width,Z.height,0,ue,D,Z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ve&&_e&&n.texStorage3D(t.TEXTURE_2D_ARRAY,nt,se,Me[0].width,Me[0].height,Z.depth);for(let ge=0,Ve=Me.length;ge<Ve;ge++)if(te=Me[ge],w.format!==Ri)if(ue!==null)if(ve){if(He)if(w.layerUpdates.size>0){const et=_g(te.width,te.height,w.format,w.type);for(const be of w.layerUpdates){const vt=te.data.subarray(be*et/te.data.BYTES_PER_ELEMENT,(be+1)*et/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,be,te.width,te.height,1,ue,vt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,te.width,te.height,Z.depth,ue,te.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ge,se,te.width,te.height,Z.depth,0,te.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?He&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,te.width,te.height,Z.depth,ue,D,te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ge,se,te.width,te.height,Z.depth,0,ue,D,te.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ve&&_e&&n.texStorage2D(t.TEXTURE_2D,nt,se,Me[0].width,Me[0].height);for(let ge=0,Ve=Me.length;ge<Ve;ge++)te=Me[ge],w.format!==Ri?ue!==null?ve?He&&n.compressedTexSubImage2D(t.TEXTURE_2D,ge,0,0,te.width,te.height,ue,te.data):n.compressedTexImage2D(t.TEXTURE_2D,ge,se,te.width,te.height,0,te.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?He&&n.texSubImage2D(t.TEXTURE_2D,ge,0,0,te.width,te.height,ue,D,te.data):n.texImage2D(t.TEXTURE_2D,ge,se,te.width,te.height,0,ue,D,te.data)}else if(w.isDataArrayTexture)if(ve){if(_e&&n.texStorage3D(t.TEXTURE_2D_ARRAY,nt,se,Z.width,Z.height,Z.depth),He)if(w.layerUpdates.size>0){const ge=_g(Z.width,Z.height,w.format,w.type);for(const Ve of w.layerUpdates){const et=Z.data.subarray(Ve*ge/Z.data.BYTES_PER_ELEMENT,(Ve+1)*ge/Z.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ve,Z.width,Z.height,1,ue,D,et)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ue,D,Z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,se,Z.width,Z.height,Z.depth,0,ue,D,Z.data);else if(w.isData3DTexture)ve?(_e&&n.texStorage3D(t.TEXTURE_3D,nt,se,Z.width,Z.height,Z.depth),He&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ue,D,Z.data)):n.texImage3D(t.TEXTURE_3D,0,se,Z.width,Z.height,Z.depth,0,ue,D,Z.data);else if(w.isFramebufferTexture){if(_e)if(ve)n.texStorage2D(t.TEXTURE_2D,nt,se,Z.width,Z.height);else{let ge=Z.width,Ve=Z.height;for(let et=0;et<nt;et++)n.texImage2D(t.TEXTURE_2D,et,se,ge,Ve,0,ue,D,null),ge>>=1,Ve>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in t){const ge=t.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),Z.parentNode!==ge){ge.appendChild(Z),m.add(w),ge.onpaint=Ve=>{const et=Ve.changedElements;for(const be of m)et.includes(be.image)&&(be.needsUpdate=!0)},ge.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,Z);else{const et=t.RGBA,be=t.RGBA,vt=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,et,be,vt,Z)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Me.length>0){if(ve&&_e){const ge=G(Me[0]);n.texStorage2D(t.TEXTURE_2D,nt,se,ge.width,ge.height)}for(let ge=0,Ve=Me.length;ge<Ve;ge++)te=Me[ge],ve?He&&n.texSubImage2D(t.TEXTURE_2D,ge,0,0,ue,D,te):n.texImage2D(t.TEXTURE_2D,ge,se,ue,D,te);w.generateMipmaps=!1}else if(ve){if(_e){const ge=G(Z);n.texStorage2D(t.TEXTURE_2D,nt,se,ge.width,ge.height)}He&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ue,D,Z)}else n.texImage2D(t.TEXTURE_2D,0,se,ue,D,Z);M(w)&&w.mipmapsAutoUpdate===!0&&S(ae),he.__version=fe.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Ue(A,w,j){if(w.image.length!==6)return;const ae=at(A,w),ie=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+j);const fe=i.get(ie);if(ie.version!==fe.__version||ae===!0){n.activeTexture(t.TEXTURE0+j);const he=gt.getPrimaries(gt.workingColorSpace),ee=w.colorSpace===xs?null:gt.getPrimaries(w.colorSpace),Z=w.colorSpace===xs||he===ee?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const ue=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,se=[];for(let be=0;be<6;be++)!ue&&!D?se[be]=g(w.image[be],!0,s.maxCubemapSize):se[be]=D?w.image[be].image:w.image[be],se[be]=Le(w,se[be]);const te=se[0],Me=r.convert(w.format,w.colorSpace),ve=r.convert(w.type);let _e=C(w.internalFormat,Me,ve,w.normalized,w.colorSpace);const He=w.isVideoTexture!==!0,nt=fe.__version===void 0||ae===!0,ge=ie.dataReady;let Ve=E(w,te);$e(t.TEXTURE_CUBE_MAP,w);let et;if(w.isDepthTexture){if(_e=v(w.format===Ss,w.type),nt)if(He)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,_e,te.width,te.height);else for(let be=0;be<6;be++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,_e,te.width,te.height,0,Me,ve,null)}else if(ue){He&&nt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ve,_e,te.width,te.height);for(let be=0;be<6;be++){et=se[be].mipmaps;for(let vt=0;vt<et.length;vt++){const Wt=et[vt];w.format!==Ri?Me!==null?He?ge&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,vt,0,0,Wt.width,Wt.height,Me,Wt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,vt,_e,Wt.width,Wt.height,0,Wt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,vt,0,0,Wt.width,Wt.height,Me,ve,Wt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,vt,_e,Wt.width,Wt.height,0,Me,ve,Wt.data)}}}else{if(et=w.mipmaps,He&&nt){et.length>0&&Ve++;const be=G(se[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ve,_e,be.width,be.height)}for(let be=0;be<6;be++)if(D){He?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,se[be].width,se[be].height,Me,ve,se[be].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,_e,se[be].width,se[be].height,0,Me,ve,se[be].data);for(let vt=0;vt<et.length;vt++){const si=et[vt].image[be].image;He?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,vt+1,0,0,si.width,si.height,Me,ve,si.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,vt+1,_e,si.width,si.height,0,Me,ve,si.data)}}else{He?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Me,ve,se[be]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,_e,Me,ve,se[be]);for(let vt=0;vt<et.length;vt++){const Wt=et[vt];He?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,vt+1,0,0,Me,ve,Wt.image[be]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,vt+1,_e,Me,ve,Wt.image[be])}}}M(w)&&w.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),fe.__version=ie.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Xe(A,w,j,ae,ie,fe){const he=r.convert(j.format,j.colorSpace),ee=r.convert(j.type),Z=C(j.internalFormat,he,ee,j.normalized,j.colorSpace),ue=i.get(w),D=i.get(j);if(D.__renderTarget=w,!ue.__hasExternalTextures){const se=Math.max(1,w.width>>fe),te=Math.max(1,w.height>>fe);ie===t.TEXTURE_3D||ie===t.TEXTURE_2D_ARRAY?n.texImage3D(ie,fe,Z,se,te,w.depth,0,he,ee,null):n.texImage2D(ie,fe,Z,se,te,0,he,ee,null)}n.bindFramebuffer(t.FRAMEBUFFER,A),oe(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ae,ie,D.__webglTexture,0,Pe(w)):(ie===t.TEXTURE_2D||ie>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ae,ie,D.__webglTexture,fe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function qt(A,w,j){if(t.bindRenderbuffer(t.RENDERBUFFER,A),w.depthBuffer){const ae=w.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,fe=v(w.stencilBuffer,ie),he=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;oe(w)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Pe(w),fe,w.width,w.height):j?t.renderbufferStorageMultisample(t.RENDERBUFFER,Pe(w),fe,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,fe,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,he,t.RENDERBUFFER,A)}else{const ae=w.textures;for(let ie=0;ie<ae.length;ie++){const fe=ae[ie],he=r.convert(fe.format,fe.colorSpace),ee=r.convert(fe.type),Z=C(fe.internalFormat,he,ee,fe.normalized,fe.colorSpace);oe(w)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Pe(w),Z,w.width,w.height):j?t.renderbufferStorageMultisample(t.RENDERBUFFER,Pe(w),Z,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,Z,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function St(A,w,j){const ae=w.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(w.depthTexture);ie.__renderTarget=w;const fe=ae?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||fe.width!==w.width||fe.height!==w.height)&&(fe.width=w.width,fe.height=w.height,w.depthTexture.needsUpdate=!0),ae?Te(w.depthTexture,0):xe(w.depthTexture,0);const he=ie.__webglTexture,ee=Pe(w),Z=ae?t.TEXTURE_CUBE_MAP_POSITIVE_X+j:t.TEXTURE_2D,ue=w.depthTexture.format===Ss?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(w.depthTexture.format===Is)oe(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,Z,he,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,ue,Z,he,0);else if(w.depthTexture.format===Ss)oe(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,Z,he,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,ue,Z,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(A){const w=i.get(A),j=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){const ae=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=ae}if(A.depthTexture&&!w.__autoAllocateDepthBuffer)if(j)for(let ae=0;ae<6;ae++)St(w.__webglFramebuffer[ae],A,ae);else A.texture.mipmaps.length>0?St(w.__webglFramebuffer[0],A,0):St(w.__webglFramebuffer,A,0);else if(j){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=t.createRenderbuffer(),qt(w.__webglDepthbuffer[ae],A,!1);else{const ie=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer[ae];t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,fe)}}else if(A.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),qt(w.__webglDepthbuffer,A,!1);else{const ie=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,fe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ot(A,w,j){const ae=i.get(A);w!==void 0&&Xe(ae.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),j!==void 0&&Ct(A)}function sn(A){const w=A.texture,j=i.get(A),ae=i.get(w);A.addEventListener("dispose",k),N(A);const ie=A.textures,fe=A.isWebGLCubeRenderTarget===!0,he=ie.length>1;if(he||(ae.__webglTexture===void 0&&(ae.__webglTexture=t.createTexture()),ae.__version=w.version,o.memory.textures++),fe){j.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0){j.__webglFramebuffer[ee]=[];for(let Z=0;Z<w.mipmaps.length;Z++)j.__webglFramebuffer[ee][Z]=t.createFramebuffer()}else j.__webglFramebuffer[ee]=t.createFramebuffer()}else{if(w.mipmaps.length>0){j.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)j.__webglFramebuffer[ee]=t.createFramebuffer()}else j.__webglFramebuffer=t.createFramebuffer();if(he)for(let ee=0,Z=ie.length;ee<Z;ee++){const ue=i.get(ie[ee]);ue.__webglTexture===void 0&&(ue.__webglTexture=t.createTexture(),o.memory.textures++)}if(A.samples>0&&oe(A)===!1){j.__webglMultisampledFramebuffer=t.createFramebuffer(),j.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){const Z=ie[ee];j.__webglColorRenderbuffer[ee]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,j.__webglColorRenderbuffer[ee]);const ue=r.convert(Z.format,Z.colorSpace),D=r.convert(Z.type),se=C(Z.internalFormat,ue,D,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),te=Pe(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,te,se,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ee,t.RENDERBUFFER,j.__webglColorRenderbuffer[ee])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(j.__webglDepthRenderbuffer=t.createRenderbuffer(),qt(j.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(fe){n.bindTexture(t.TEXTURE_CUBE_MAP,ae.__webglTexture),$e(t.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)Xe(j.__webglFramebuffer[ee][Z],A,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Z);else Xe(j.__webglFramebuffer[ee],A,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);M(w)?S(t.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}else if(he){for(let ee=0,Z=ie.length;ee<Z;ee++){const ue=ie[ee],D=i.get(ue);let se=t.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(se=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,D.__webglTexture),$e(se,ue),Xe(j.__webglFramebuffer,A,ue,t.COLOR_ATTACHMENT0+ee,se,0),M(ue)&&S(se)}n.unbindTexture()}else{let ee=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ee=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ee,ae.__webglTexture),$e(ee,w),w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)Xe(j.__webglFramebuffer[Z],A,w,t.COLOR_ATTACHMENT0,ee,Z);else Xe(j.__webglFramebuffer,A,w,t.COLOR_ATTACHMENT0,ee,0);M(w)?S(ee):w.mipmaps.length>0&&t.texParameteri(ee,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}A.depthBuffer&&Ct(A)}function B(A){const w=A.textures;for(let j=0,ae=w.length;j<ae;j++){const ie=w[j];if(M(ie)&&ie.mipmapsAutoUpdate===!0){const fe=b(A),he=i.get(ie).__webglTexture;n.bindTexture(fe,he),S(fe),n.unbindTexture()}}}const Vt=[];function Se(A){if(A.samples>0){if(oe(A)===!1){const w=A.textures,j=A.width,ae=A.height;let ie=t.COLOR_BUFFER_BIT;const fe=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=i.get(A),ee=w.length>1;if(ee)for(let ue=0;ue<w.length;ue++)n.bindFramebuffer(t.FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,he.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ue=0;ue<w.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=t.STENCIL_BUFFER_BIT)),ee){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);const D=i.get(w[ue]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}t.blitFramebuffer(0,0,j,ae,0,0,j,ae,ie,t.NEAREST),c===!0&&(Vt.length=0,Vt.push(t.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Vt.push(fe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Vt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ee)for(let ue=0;ue<w.length;ue++){n.bindFramebuffer(t.FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,he.__webglColorRenderbuffer[ue]);const D=i.get(w[ue]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,he.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){const w=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function Pe(A){return Math.min(s.maxSamples,A.samples)}function oe(A){const w=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Je(A){const w=o.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function Le(A,w){const j=A.colorSpace,ae=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||j!==Tc&&j!==xs&&(gt.getTransfer(j)===Tt?(ae!==Ri||ie!==Gn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",j)),w}function G(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=Ie,this.resetTextureUnits=q,this.getTextureUnits=ne,this.setTextureUnits=pe,this.setTexture2D=xe,this.setTexture2DArray=ce,this.setTexture3D=ke,this.setTextureCube=Te,this.rebindTextures=Ot,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=oe,this.dispose=I}function Pb(t,e){function n(i,s=xs){let r;const o=gt.getTransfer(s);if(i===Gn)return t.UNSIGNED_BYTE;if(i===Kh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Qh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Nv)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Pv)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cv)return t.BYTE;if(i===Rv)return t.SHORT;if(i===Mo)return t.UNSIGNED_SHORT;if(i===Yh)return t.INT;if(i===Di)return t.UNSIGNED_INT;if(i===Ci)return t.FLOAT;if(i===ki)return t.HALF_FLOAT;if(i===Lv)return t.ALPHA;if(i===Iv)return t.RGB;if(i===Ri)return t.RGBA;if(i===Is)return t.DEPTH_COMPONENT;if(i===Ss)return t.DEPTH_STENCIL;if(i===Dv)return t.RED;if(i===Zh)return t.RED_INTEGER;if(i===sr)return t.RG;if(i===Jh)return t.RG_INTEGER;if(i===ep)return t.RGBA_INTEGER;if(i===Wl||i===Xl||i===ql||i===$l)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ql)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$l)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hf||i===pf||i===mf||i===gf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xf||i===vf||i===yf||i===_f||i===Sf||i===Ec||i===Mf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xf||i===vf)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yf)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===_f)return r.COMPRESSED_R11_EAC;if(i===Sf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ec)return r.COMPRESSED_RG11_EAC;if(i===Mf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ef||i===wf||i===Tf||i===bf||i===Af||i===Cf||i===Rf||i===Nf||i===Pf||i===Lf||i===If||i===Df||i===kf||i===Uf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ef)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wf)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tf)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bf)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Af)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cf)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rf)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nf)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pf)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lf)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===If)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Df)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kf)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uf)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ff||i===Of||i===zf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ff)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Of)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bf||i===jf||i===wc||i===Gf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ra?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Lb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ib=`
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

}`;class Db{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new $v(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new rr({vertexShader:Lb,fragmentShader:Ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ge(new oa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kb extends lr{constructor(e,n){super();const i=this;let s=null,r=1,o=null,l="local-floor",c=1,u=null,h=null,m=null,d=null,p=null,y=null;const _=typeof XRWebGLBinding<"u",x=new Db,f={},g=n.getContextAttributes();let M=null,S=null;const b=[],C=[],v=new ft;let E=null,N=null;const R=new jn;R.viewport=new Bt;const L=new jn;L.viewport=new Bt;const k=[R,L],O=new qM;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let xe=b[J];return xe===void 0&&(xe=new Bu,b[J]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(J){let xe=b[J];return xe===void 0&&(xe=new Bu,b[J]=xe),xe.getGripSpace()},this.getHand=function(J){let xe=b[J];return xe===void 0&&(xe=new Bu,b[J]=xe),xe.getHandSpace()};function z(J){const xe=C.indexOf(J.inputSource);if(xe===-1)return;const ce=b[xe];ce!==void 0&&(ce.update(J.inputSource,J.frame,u||o),ce.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let J=0;J<b.length;J++){const xe=C[J];xe!==null&&(C[J]=null,b[J].disconnect(xe))}P=null,I=null,x.reset();for(const J in f)delete f[J];if(e.setRenderTarget(M),p=null,d=null,m=null,s=null,S=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),N!==null){const J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,n)),m},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await n.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,ke=null,Te=null;g.depth&&(Te=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ce=g.stencil?Ss:Is,ke=g.stencil?ra:Di);const de={colorFormat:n.RGBA8,depthFormat:Te,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(de),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Li(d.textureWidth,d.textureHeight,{format:Ri,type:Gn,depthTexture:new aa(d.textureWidth,d.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ce={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,ce),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Li(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(l),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(J){for(let xe=0;xe<J.removed.length;xe++){const ce=J.removed[xe],ke=C.indexOf(ce);ke>=0&&(C[ke]=null,b[ke].disconnect(ce))}for(let xe=0;xe<J.added.length;xe++){const ce=J.added[xe];let ke=C.indexOf(ce);if(ke===-1){for(let de=0;de<b.length;de++)if(de>=C.length){C.push(ce),ke=de;break}else if(C[de]===null){C[de]=ce,ke=de;break}if(ke===-1)break}const Te=b[ke];Te&&Te.connect(ce)}}function V(J,xe){xe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(xe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let xe=J.near,ce=J.far;x.texture!==null&&(x.depthNear>0&&(xe=x.depthNear),x.depthFar>0&&(ce=x.depthFar)),O.near=L.near=R.near=xe,O.far=L.far=R.far=ce,(P!==O.near||I!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,I=O.far),O.layers.mask=J.layers.mask|6,R.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;const ke=J.parent,Te=O.cameras;V(O,ke);for(let de=0;de<Te.length;de++)V(Te[de],ke);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),q(J,O,ke)};function q(J,xe,ce){ce===null?J.matrix.copy(xe.matrixWorld):(J.matrix.copy(ce.matrixWorld),J.matrix.invert(),J.matrix.multiply(xe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(xe.projectionMatrix),J.projectionMatrixInverse.copy(xe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Cc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)},this.getCameraTexture=function(J){return f[J]};let ne=null;function pe(J,xe){if(h=xe.getViewerPose(u||o),y=xe,h!==null){const ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ke=!1;ce.length!==O.cameras.length&&(O.cameras.length=0,ke=!0);for(let Fe=0;Fe<ce.length;Fe++){const $e=ce[Fe];let at=null;if(p!==null)at=p.getViewport($e);else{const re=m.getViewSubImage(d,$e);at=re.viewport,Fe===0&&(e.setRenderTargetTextures(S,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(S))}let K=k[Fe];K===void 0&&(K=new jn,K.layers.enable(Fe),K.viewport=new Bt,k[Fe]=K),K.matrix.fromArray($e.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray($e.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(at.x,at.y,at.width,at.height),Fe===0&&(O.matrix.copy(K.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ke===!0&&O.cameras.push(K)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=i.getBinding();const Fe=m.getDepthInformation(ce[0]);Fe&&Fe.isValid&&Fe.texture&&x.init(Fe,s.renderState)}if(Te&&Te.includes("camera-access")&&_){e.state.unbindTexture(),m=i.getBinding();for(let Fe=0;Fe<ce.length;Fe++){const $e=ce[Fe].camera;if($e){let at=f[$e];at||(at=new $v,f[$e]=at);const K=m.getCameraImage($e);at.sourceTexture=K}}}}for(let ce=0;ce<b.length;ce++){const ke=C[ce],Te=b[ce];ke!==null&&Te!==void 0&&Te.update(ke,xe,u||o)}ne&&ne(J,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),y=null}const Ie=new Zv;Ie.setAnimationLoop(pe),this.setAnimationLoop=function(J){ne=J},this.dispose=function(){}}}const Ub=new Ft,ly=new Ze;ly.set(-1,0,0,0,1,0,0,0,1);function Fb(t,e){function n(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function i(x,f){f.color.getRGB(x.fogColor.value,Yv(t)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,g,M,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(x,f):f.isMeshLambertMaterial?(r(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(x,f),m(x,f)):f.isMeshPhongMaterial?(r(x,f),h(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(x,f),d(x,f),f.isMeshPhysicalMaterial&&p(x,f,S)):f.isMeshMatcapMaterial?(r(x,f),y(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),_(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(o(x,f),f.isLineDashedMaterial&&l(x,f)):f.isPointsMaterial?c(x,f,g,M):f.isSpriteMaterial?u(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,n(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,n(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===Fn&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,n(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===Fn&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,n(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,n(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);const g=e.get(f),M=g.envMap,S=g.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(Ub.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(ly),x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,x.aoMapTransform))}function o(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,n(f.map,x.mapTransform))}function l(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function c(x,f,g,M){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*g,x.scale.value=M*.5,f.map&&(x.map.value=f.map,n(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function u(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,n(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function h(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function m(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function d(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function p(x,f,g){x.ior.value=f.ior,f.diffuseRoughness>0&&(x.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fn&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.retroreflectivity>0&&(x.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=g.texture,x.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,f){f.matcap&&(x.matcap.value=f.matcap)}function _(x,f){const g=e.get(f).light;x.referencePosition.value.setFromMatrixPosition(g.matrixWorld),x.nearDistance.value=g.shadow.camera.near,x.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ob(t,e,n,i){let s={},r={};function o(g,M){const S=M.program;i.uniformBlockBinding(g,S,s[g.id])}function l(g,M){let S=s[g.id];S===void 0&&(y(g),S=c(g),s[g.id]=S,g.addEventListener("dispose",x));const b=M.program;i.updateUBOMapping(g,b);const C=e.render.frame;r[g.id]!==C&&(u(g),r[g.id]=C)}function c(g){const M=t.createBuffer(),S=g.__size,b=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,S,b),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function u(g){const M=s[g.id],S=g.uniforms,b=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let C=0,v=S.length;C<v;C++){const E=S[C];if(Array.isArray(E))for(let N=0,R=E.length;N<R;N++)h(E[N],C,N,b);else h(E,C,0,b)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(g,M,S,b){if(d(g,M,S,b)===!0){const C=g.__offset,v=g.value;if(Array.isArray(v)){let E=0;for(let N=0;N<v.length;N++){const R=v[N],L=_(R,!0);m(R,g.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,C,g.__data)}}function m(g,M,S){typeof g=="number"||typeof g=="boolean"?M[S]=g:g.isMatrix3?(M[S]=g.elements[0],M[S+1]=g.elements[1],M[S+2]=g.elements[2],M[S+3]=0,M[S+4]=g.elements[3],M[S+5]=g.elements[4],M[S+6]=g.elements[5],M[S+7]=0,M[S+8]=g.elements[6],M[S+9]=g.elements[7],M[S+10]=g.elements[8],M[S+11]=0):ArrayBuffer.isView(g)?M.set(g.subarray(0,M.length-S),S):g.toArray(M,S)}function d(g,M,S,b){const C=g.value,v=M+"_"+S;if(Array.isArray(C)){b[v]===void 0&&(b[v]=[]);const E=b[v];let N=!1;for(let R=0;R<C.length;R++)p(C[R],E,R)===!0&&(N=!0);return N}return p(C,b,v)}function p(g,M,S){if(M[S]===void 0)return typeof g=="number"||typeof g=="boolean"?M[S]=g:ArrayBuffer.isView(g)?M[S]=g.slice():M[S]=g.clone(),!0;{const b=M[S];if(typeof g=="number"||typeof g=="boolean"){if(b!==g)return M[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(b.equals(g)===!1)return b.copy(g),!0}}return!1}function y(g){const M=g.uniforms;let S=0;const b=16;for(let v=0,E=M.length;v<E;v++){const N=Array.isArray(M[v])?M[v]:[M[v]];for(let R=0,L=N.length;R<L;R++){const k=N[R],O=Array.isArray(k.value)?k.value:[k.value],P=Array.isArray(M[v])||Array.isArray(k.value);let I=S;for(let U=0,H=O.length;U<H;U++){const V=O[U],q=_(V,P),ne=S%b,pe=ne%q.boundary,Ie=ne+pe;S+=pe,Ie!==0&&b-Ie<q.storage&&(S+=b-Ie),U===0&&(I=S),S+=q.storage}const z=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new z((S-I)/Float32Array.BYTES_PER_ELEMENT),k.__offset=I}}const C=S%b;return C>0&&(S+=b-C),g.__size=S,g.__cache={},this}function _(g,M){const S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=16,S.storage=48):g.isMatrix4?(S.boundary=16,S.storage=64):g.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",g),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(g){const M=g.target;M.removeEventListener("dispose",x),t.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(const g in s)t.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:l,dispose:f}}const zb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wi=null;function Bb(){return wi===null&&(wi=new PM(zb,16,16,sr,ki),wi.name="DFG_LUT",wi.minFilter=In,wi.magFilter=In,wi.wrapS=$i,wi.wrapT=$i,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}class jb{constructor(e={}){const{canvas:n=iM(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Gn}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=o;const _=p,x=new Set([ep,Jh,Zh]),f=new Set([Gn,Di,Mo,ra,Kh,Qh]),g=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let b=null,C=null;const v=[],E=[];let N=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,k=null,O=null,P=null,I=null;this._outputColorSpace=wn;let z=0,U=0,H=null,V=-1,q=null;const ne=new Bt,pe=new Bt;let Ie=null;const J=new dt(0);let xe=0,ce=n.width,ke=n.height,Te=1,de=null,je=null;const Fe=new Bt(0,0,ce,ke),$e=new Bt(0,0,ce,ke);let at=!1;const K=new wo,re=new sp;let me=!1,Ue=!1;const Xe=new Ft,qt=new X,St=new Bt,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function sn(){return H===null?Te:1}let B=i;function Vt(T,F){return n.getContext(T,F)}let Se,Pe,oe,Je,Le,G,A,w,j,ae,ie,fe,he,ee,Z,ue,D,se,te,Me,ve,_e,He;try{const T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${qh}`),n.addEventListener("webglcontextlost",Ve,!1),n.addEventListener("webglcontextrestored",et,!1),n.addEventListener("webglcontextcreationerror",be,!1),B===null){const F="webgl2";if(B=Vt(F,T),B===null)throw Vt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(T){throw n.removeEventListener("webglcontextlost",Ve,!1),n.removeEventListener("webglcontextrestored",et,!1),n.removeEventListener("webglcontextcreationerror",be,!1),Mt("WebGLRenderer: "+T.message),T}function nt(){Se=new Vw(B),Se.init(),ve=new Pb(B,Se),Pe=new Iw(B,Se,e,ve),oe=new Rb(B,Se),Pe.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),O=B.createFramebuffer(),P=B.createFramebuffer(),I=B.createFramebuffer(),Je=new qw(B),Le=new mb,G=new Nb(B,Se,oe,Le,Pe,ve,Je),A=new Hw(R),w=new YM(B),_e=new Pw(B,w),j=new Ww(B,w,Je,_e),ae=new Yw(B,j,w,_e,Je),se=new $w(B,Pe,G),Z=new Dw(Le),ie=new pb(R,A,Se,Pe,_e,Z),fe=new Fb(R,Le),he=new xb,ee=new Eb(Se),D=new Nw(R,A,oe,ae,y,c),ue=new Cb(R,ae,Pe),He=new Ob(B,Je,Pe,oe),te=new Lw(B,Se,Je),Me=new Xw(B,Se,Je),Je.programs=ie.programs,R.capabilities=Pe,R.extensions=Se,R.properties=Le,R.renderLists=he,R.shadowMap=ue,R.state=oe,R.info=Je}_!==Gn&&(N=new Qw(_,n.width,n.height,l,s,r));const ge=new kb(R,B);this.xr=ge,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const T=Se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(T){T!==void 0&&(Te=T,this.setSize(ce,ke,!1))},this.getSize=function(T){return T.set(ce,ke)},this.setSize=function(T,F,Q=!0){if(ge.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=T,ke=F,n.width=Math.floor(T*Te),n.height=Math.floor(F*Te),Q===!0&&(n.style.width=T+"px",n.style.height=F+"px"),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(ce*Te,ke*Te).floor()},this.setDrawingBufferSize=function(T,F,Q){ce=T,ke=F,Te=Q,n.width=Math.floor(T*Q),n.height=Math.floor(F*Q),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(_===Gn){Mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ne)},this.getViewport=function(T){return T.copy(Fe)},this.setViewport=function(T,F,Q,W){T.isVector4?Fe.set(T.x,T.y,T.z,T.w):Fe.set(T,F,Q,W),oe.viewport(ne.copy(Fe).multiplyScalar(sn()).round())},this.getScissor=function(T){return T.copy($e)},this.setScissor=function(T,F,Q,W){T.isVector4?$e.set(T.x,T.y,T.z,T.w):$e.set(T,F,Q,W),oe.scissor(pe.copy($e).multiplyScalar(sn()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(T){oe.setScissorTest(at=T)},this.setOpaqueSort=function(T){de=T},this.setTransparentSort=function(T){je=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Q=!0){let W=0;if(T){let $=!1;if(H!==null){const we=H.texture.format;$=x.has(we)}if($){const we=H.texture.type,Oe=f.has(we),Ee=D.getClearColor(),Ce=D.getClearAlpha(),Ae=Ee.r,Ye=Ee.g,ot=Ee.b;Oe?(g[0]=Ae,g[1]=Ye,g[2]=ot,g[3]=Ce,B.clearBufferuiv(B.COLOR,0,g)):(M[0]=Ae,M[1]=Ye,M[2]=ot,M[3]=Ce,B.clearBufferiv(B.COLOR,0,M))}else W|=B.COLOR_BUFFER_BIT}F&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){n.removeEventListener("webglcontextlost",Ve,!1),n.removeEventListener("webglcontextrestored",et,!1),n.removeEventListener("webglcontextcreationerror",be,!1),D.dispose(),he.dispose(),ee.dispose(),G.dispose(),Le.dispose(),A.dispose(),ae.dispose(),j.dispose(),_e.dispose(),He.dispose(),ie.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",ur),ge.removeEventListener("sessionend",ss),yi.stop()};function Ve(T){T.preventDefault(),Km("WebGLRenderer: Context Lost."),L=!0}function et(){Km("WebGLRenderer: Context Restored."),L=!1;const T=Je.autoReset,F=ue.enabled,Q=ue.autoUpdate,W=ue.needsUpdate,$=ue.type;nt(),Je.autoReset=T,ue.enabled=F,ue.autoUpdate=Q,ue.needsUpdate=W,ue.type=$}function be(T){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function vt(T){const F=T.target;F.removeEventListener("dispose",vt),Wt(F)}function Wt(T){si(T),Le.remove(T)}function si(T){const F=Le.get(T).programs;F!==void 0&&(F.forEach(function(Q){ie.releaseProgram(Q)}),T.isShaderMaterial&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Q,W,$,we){F===null&&(F=Ct);const Oe=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ee=ko(T,F,Q,W,$);oe.setMaterial(W,Oe);let Ce=Q.index,Ae=1;if(W.wireframe===!0){if(Ce=j.getWireframeAttribute(Q),Ce===void 0)return;Ae=2}const Ye=Q.drawRange,ot=Q.attributes.position;let De=Ye.start*Ae,st=(Ye.start+Ye.count)*Ae;we!==null&&(De=Math.max(De,we.start*Ae),st=Math.min(st,(we.start+we.count)*Ae)),Ce!==null?(De=Math.max(De,0),st=Math.min(st,Ce.count)):ot!=null&&(De=Math.max(De,0),st=Math.min(st,ot.count));const Et=st-De;if(Et<0||Et===1/0)return;_e.setup($,W,Ee,Q,Ce);let lt,pt=te;if(Ce!==null&&(lt=w.get(Ce),pt=Me,pt.setIndex(lt)),$.isMesh)W.wireframe===!0?(oe.setLineWidth(W.wireframeLinewidth*sn()),pt.setMode(B.LINES)):pt.setMode(B.TRIANGLES);else if($.isLine){let Zt=W.linewidth;Zt===void 0&&(Zt=1),oe.setLineWidth(Zt*sn()),$.isLineSegments?pt.setMode(B.LINES):$.isLineLoop?pt.setMode(B.LINE_LOOP):pt.setMode(B.LINE_STRIP)}else $.isPoints?pt.setMode(B.POINTS):$.isSprite&&pt.setMode(B.TRIANGLES);if($.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))pt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Zt=$._multiDrawStarts,ze=$._multiDrawCounts,rn=$._multiDrawCount,le=Ce?w.get(Ce).bytesPerElement:1,We=Le.get(W).currentProgram.getUniforms();for(let it=0;it<rn;it++)We.setValue(B,"_gl_DrawID",it),pt.render(Zt[it]/le,ze[it])}else if($.isInstancedMesh)pt.renderInstances(De,Et,$.count);else if(Q.isInstancedBufferGeometry){const Zt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ze=Math.min(Q.instanceCount,Zt);pt.renderInstances(De,Et,ze)}else pt.render(De,Et)};function Io(T,F,Q,W){k!==null&&T.isNodeMaterial&&k.setObject(W,T),me===!0&&Z.setState(T,Q,!1),T.transparent===!0&&T.side===hi&&T.forceSinglePass===!1?(T.side=Fn,T.needsUpdate=!0,Os(T,F,W),T.side=ir,T.needsUpdate=!0,Os(T,F,W),T.side=hi):Os(T,F,W)}this.compile=function(T,F,Q=null){Q===null&&(Q=T),k!==null&&k.renderStart(T,F,Q),C=ee.get(Q),C.init(F),E.push(C),Q.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(C.pushLight($),$.castShadow&&C.pushShadow($))}),T!==Q&&T.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(C.pushLight($),$.castShadow&&C.pushShadow($))}),C.setupLights(),k!==null&&k.updateLights(C.state.lightsArray),Ue=this.localClippingEnabled,me=Z.init(this.clippingPlanes,Ue),me===!0&&Z.setGlobalState(this.clippingPlanes,F),k!==null&&ue.render(C.state.shadowsArray,Q,F);const W=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const we=$.material;if(we)if(Array.isArray(we))for(let Oe=0;Oe<we.length;Oe++){const Ee=we[Oe];Io(Ee,Q,F,$),W.add(Ee)}else Io(we,Q,F,$),W.add(we)}),C=E.pop(),k!==null&&k.renderEnd(),W},this.compileAsync=function(T,F,Q=null){const W=this.compile(T,F,Q);return new Promise($=>{function we(){if(W.forEach(function(Oe){const Ce=Le.get(Oe).currentProgram;(Ce===void 0||Ce.isReady())&&W.delete(Oe)}),W.size===0){$(T);return}setTimeout(we,10)}Se.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let is=null;function cr(T){is&&is(T)}function ur(){yi.stop()}function ss(){yi.start()}const yi=new Zv;yi.setAnimationLoop(cr),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(T){is=T,ge.setAnimationLoop(T),T===null?yi.stop():yi.start()},ge.addEventListener("sessionstart",ur),ge.addEventListener("sessionend",ss),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(T,F);const Q=ge.enabled===!0&&ge.isPresenting===!0,W=N!==null&&(H===null||Q)&&N.begin(R,H);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(F),F=ge.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,F,H),C=ee.get(T,E.length),C.init(F),C.state.textureUnits=G.getTextureUnits(),E.push(C),Xe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?re.setFromArrayCamera(F):K.setFromProjectionMatrix(Xe,mi,F.reversedDepth),Ue=this.localClippingEnabled,me=Z.init(this.clippingPlanes,Ue),b=he.get(T,v.length),b.init(),v.push(b),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){const Oe=R.xr.getDepthSensingMesh();Oe!==null&&Rn(Oe,F,-1/0,R.sortObjects)}Rn(T,F,0,R.sortObjects),b.finish(),k!==null&&k.updateLights(C.state.lightsArray),R.sortObjects===!0&&b.sort(de,je),Ot=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Ot&&D.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),me===!0&&Z.beginShadows();const $=C.state.shadowsArray;if(ue.render($,T,F),me===!0&&Z.endShadows(),(W&&N.hasRenderPass())===!1){const Oe=b.opaque,Ee=b.transmissive;if(C.setupLights(),F.isArrayCamera){const Ce=F.cameras;if(Ee.length>0)for(let Ae=0,Ye=Ce.length;Ae<Ye;Ae++){const ot=Ce[Ae];Do(Oe,Ee,T,ot)}Ot&&D.render(T);for(let Ae=0,Ye=Ce.length;Ae<Ye;Ae++){const ot=Ce[Ae];ma(b,T,ot,ot.viewport)}}else Ee.length>0&&Do(Oe,Ee,T,F),Ot&&D.render(T),ma(b,T,F)}H!==null&&U===0&&(G.updateMultisampleRenderTarget(H),G.updateRenderTargetMipmap(H)),W&&N.end(R),T.isScene===!0&&T.onAfterRender(R,T,F),_e.resetDefaultState(),V=-1,q=null,E.pop(),E.length>0?(C=E[E.length-1],G.setTextureUnits(C.state.textureUnits),me===!0&&Z.setGlobalState(R.clippingPlanes,C.state.camera)):C=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,k!==null&&k.renderEnd()};function Rn(T,F,Q,W){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)C.pushLight(T),T.castShadow&&C.pushShadow(T);else if(T.isSprite){const Oe=F.isArrayCamera?re:K;if(!T.frustumCulled||T.intersectsFrustum(Oe)){W&&St.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Xe);const Ee=ae.update(T),Ce=T.material;Ce.visible&&b.push(T,Ee,Ce,Q,St.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){const Oe=F.isArrayCamera?re:K;if(!T.frustumCulled||T.intersectsFrustum(Oe)){const Ee=ae.update(T),Ce=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),St.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),St.copy(Ee.boundingSphere.center)),St.applyMatrix4(T.matrixWorld).applyMatrix4(Xe)),Array.isArray(Ce)){const Ae=Ee.groups;for(let Ye=0,ot=Ae.length;Ye<ot;Ye++){const De=Ae[Ye],st=Ce[De.materialIndex];st&&st.visible&&b.push(T,Ee,st,Q,St.z,De,F)}}else Ce.visible&&b.push(T,Ee,Ce,Q,St.z,null,F)}}}const we=T.children;for(let Oe=0,Ee=we.length;Oe<Ee;Oe++)Rn(we[Oe],F,Q,W)}function ma(T,F,Q,W){const{opaque:$,transmissive:we,transparent:Oe}=T;C.setupLightsView(Q),me===!0&&Z.setGlobalState(R.clippingPlanes,Q),W&&oe.viewport(ne.copy(W)),$.length>0&&rs($,F,Q),we.length>0&&rs(we,F,Q),Oe.length>0&&rs(Oe,F,Q),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Do(T,F,Q,W){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[W.id]===void 0){const De=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[W.id]=new Li(1,1,{generateMipmaps:!0,type:De?ki:Gn,minFilter:_s,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}const we=C.state.transmissionRenderTarget[W.id],Oe=W.viewport||ne;we.setSize(Oe.z*R.transmissionResolutionScale,Oe.w*R.transmissionResolutionScale);const Ee=R.getRenderTarget(),Ce=R.getActiveCubeFace(),Ae=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(J),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),Ot&&D.render(Q);const Ye=R.toneMapping;R.toneMapping=Ki;const ot=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),C.setupLightsView(W),me===!0&&Z.setGlobalState(R.clippingPlanes,W),rs(T,Q,W),G.updateMultisampleRenderTarget(we),G.updateRenderTargetMipmap(we),Se.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let st=0,Et=F.length;st<Et;st++){const lt=F[st],{object:pt,geometry:Zt,material:ze,group:rn}=lt;if(ze.side===hi&&pt.layers.test(W.layers)){const le=ze.side;ze.side=Fn,ze.needsUpdate=!0,dr(pt,Q,W,Zt,ze,rn),ze.side=le,ze.needsUpdate=!0,De=!0}}De===!0&&(G.updateMultisampleRenderTarget(we),G.updateRenderTargetMipmap(we))}R.setRenderTarget(Ee,Ce,Ae),R.setClearColor(J,xe),ot!==void 0&&(W.viewport=ot),R.toneMapping=Ye}function rs(T,F,Q){const W=F.isScene===!0?F.overrideMaterial:null;for(let $=0,we=T.length;$<we;$++){const Oe=T[$],{object:Ee,geometry:Ce,group:Ae}=Oe;let Ye=Oe.material;Ye.allowOverride===!0&&W!==null&&(Ye=W),Ee.layers.test(Q.layers)&&dr(Ee,F,Q,Ce,Ye,Ae)}}function dr(T,F,Q,W,$,we){k!==null&&$.isNodeMaterial&&k.setObject(T,$),T.onBeforeRender(R,F,Q,W,$,we),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(R,F,Q,W,T,we),$.transparent===!0&&$.side===hi&&$.forceSinglePass===!1?($.side=Fn,$.needsUpdate=!0,R.renderBufferDirect(Q,F,W,$,T,we),$.side=ir,$.needsUpdate=!0,R.renderBufferDirect(Q,F,W,$,T,we),$.side=hi):R.renderBufferDirect(Q,F,W,$,T,we),T.onAfterRender(R,F,Q,W,$,we)}function fr(T){let F=0;for(const Q of T)Q.texture!==null&&F++;return F}function Os(T,F,Q){F.isScene!==!0&&(F=Ct);const W=Le.get(T),$=C.state.lights,we=C.state.shadowsArray,Oe=$.state.version,Ee=ie.getParameters(T,$.state,we,F,Q,C.state.lightProbeGridArray),Ce=ie.getProgramCacheKey(Ee);let Ae=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;const Ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=A.get(T.envMap||W.environment,Ye),W.envMapRotation=W.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ae===void 0&&(T.addEventListener("dispose",vt),Ae=new Map,W.programs=Ae,W.programVariants=new Map);let ot=Ae.get(Ce);if(ot!==void 0){if(W.currentProgram===ot&&W.lightsStateVersion===Oe)return va(T,Ee),ot}else Ee.uniforms=ie.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,Q,Ee),T.onBeforeCompile(Ee,R),ot=ie.acquireProgram(Ee,Ce),Ae.set(Ce,ot),W.uniforms=Ee.uniforms;const De=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(De.clippingPlanes=Z.uniform),va(T,Ee),W.needsLights=pr(T),W.lightsStateVersion=Oe,W.needsLights&&(De.ambientLightColor.value=$.state.ambient,De.lightProbe.value=$.state.probe,De.sunLights.value=$.state.sun,De.sunLightShadows.value=$.state.sunShadow,De.directionalLights.value=$.state.directional,De.directionalLightShadows.value=$.state.directionalShadow,De.spotLights.value=$.state.spot,De.spotLightShadows.value=$.state.spotShadow,De.rectAreaLights.value=$.state.rectArea,De.ltc_1.value=$.state.rectAreaLTC1,De.ltc_2.value=$.state.rectAreaLTC2,De.pointLights.value=$.state.point,De.pointLightShadows.value=$.state.pointShadow,De.hemisphereLights.value=$.state.hemi,De.sunShadowMatrix.value=$.state.sunShadowMatrix,De.sunShadowCascade.value=$.state.sunShadowCascade,De.directionalShadowMatrix.value=$.state.directionalShadowMatrix,De.spotLightMatrix.value=$.state.spotLightMatrix,De.spotLightMap.value=$.state.spotLightMap,De.pointShadowMatrix.value=$.state.pointShadowMatrix),W.numLightProbeGrids=fr(C.state.lightProbeGridArray),W.currentProgram=ot,W.uniformsList=null,ot}function ga(T,F,Q,W,$){const we=Le.get(T),Oe=we.currentProgram.id+","+W+","+$;let Ee=we.programVariants.get(Oe);return Ee===void 0?(Ee=Os(T,F,Q),we.programVariants.set(Oe,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=W,we.toneMapping=$),Ee}function xa(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Kl.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function va(T,F){const Q=Le.get(T);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function ko(T,F,Q,W,$){F.isScene!==!0&&(F=Ct),G.resetTextureUnits();const we=F.fog,Oe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,Ee=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:gt.workingColorSpace,Ce=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ae=A.get(W.envMap||Oe,Ce),Ye=W.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ot=!!Q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),De=!!Q.morphAttributes.position,st=!!Q.morphAttributes.normal,Et=!!Q.morphAttributes.color;let lt=Ki;W.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(lt=R.toneMapping);const pt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Zt=pt!==void 0?pt.length:0,ze=Le.get(W),rn=C.state.lights;if(me===!0&&(Ue===!0||T!==q)){const ut=T===q&&W.id===V;Z.setState(W,T,ut)}let le=!1,We=!1;W.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==rn.state.version||$.isBatchedMesh&&ze.batching===!1||!$.isBatchedMesh&&ze.batching===!0||$.isBatchedMesh&&ze.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ze.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ze.instancing===!1||!$.isInstancedMesh&&ze.instancing===!0||$.isSkinnedMesh&&ze.skinning===!1||!$.isSkinnedMesh&&ze.skinning===!0||$.isInstancedMesh&&ze.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ze.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ze.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ze.instancingMorph===!1&&$.morphTexture!==null||ze.envMap!==Ae||W.fog===!0&&ze.fog!==we||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==Z.numPlanes||ze.numIntersection!==Z.numIntersection)||ze.vertexAlphas!==Ye||ze.vertexTangents!==ot||ze.morphTargets!==De||ze.morphNormals!==st||ze.morphColors!==Et||ze.morphTargetsCount!==Zt||ze.numLightProbeGrids!==fr(C.state.lightProbeGridArray)?le=!0:(ze.outputColorSpace!==Ee||ze.toneMapping!==lt)&&(We=!0):(le=!0,ze.__version=W.version);let it=ze.currentProgram;(le===!0||We===!0)&&(it=We===!0?ga(W,F,$,Ee,lt):Os(W,F,$),k&&W.isNodeMaterial&&k.onUpdateProgram(W,it,ze));let $t=!1,qe=!1,_i=!1;const ct=it.getUniforms(),At=ze.uniforms;if(oe.useProgram(it.program)&&($t=!0,qe=!0,_i=!0),W.id!==V&&(V=W.id,qe=!0),$t||q!==T){oe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ct.setValue(B,"projectionMatrix",T.projectionMatrix),ct.setValue(B,"viewMatrix",T.matrixWorldInverse);const kt=ct.map.cameraPosition;kt!==void 0&&kt.setValue(B,qt.setFromMatrixPosition(T.matrixWorld)),Pe.logarithmicDepthBuffer&&ct.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ct.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,qe=!0,_i=!0)}if(ze.needsLights&&(rn.state.sunShadowMap.length>0&&ct.setValue(B,"sunShadowMap",rn.state.sunShadowMap,G),rn.state.directionalShadowMap.length>0&&ct.setValue(B,"directionalShadowMap",rn.state.directionalShadowMap,G),rn.state.spotShadowMap.length>0&&ct.setValue(B,"spotShadowMap",rn.state.spotShadowMap,G),rn.state.pointShadowMap.length>0&&ct.setValue(B,"pointShadowMap",rn.state.pointShadowMap,G)),$.isSkinnedMesh){ct.setOptional(B,$,"bindMatrix"),ct.setOptional(B,$,"bindMatrixInverse");const ut=$.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),ct.setValue(B,"boneTexture",ut.boneTexture,G))}$.isBatchedMesh&&(ct.setOptional(B,$,"batchingTexture"),ct.setValue(B,"batchingTexture",$._matricesTexture,G),ct.setOptional(B,$,"batchingIdTexture"),ct.setValue(B,"batchingIdTexture",$._indirectTexture,G),ct.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&ct.setValue(B,"batchingColorTexture",$._colorsTexture,G));const Rt=Q.morphAttributes;if((Rt.position!==void 0||Rt.normal!==void 0||Rt.color!==void 0)&&se.update($,Q,it),(qe||ze.receiveShadow!==$.receiveShadow)&&(ze.receiveShadow=$.receiveShadow,ct.setValue(B,"receiveShadow",$.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(At.envMapIntensity.value=F.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=Bb()),qe){if(ct.setValue(B,"toneMappingExposure",R.toneMappingExposure),ze.needsLights&&hr(At,_i),we&&W.fog===!0&&fe.refreshFogUniforms(At,we),fe.refreshMaterialUniforms(At,W,Te,ke,C.state.transmissionRenderTarget[T.id]),ze.needsLights&&ze.numLightProbeGrids>0){const ut=S;let kt=0;for(const ri of C.state.lightProbeGridArray)ri.texture!==null&&(ut.textures[kt]=ri.texture,ut.min[kt]=ri.boundingBox.min,ut.max[kt]=ri.boundingBox.max,ut.resolution[kt]=ri.resolution,kt++);for(const ri in ut)ut[ri].length=kt;At.probesSH.value=ut.textures,At.probesMin.value=ut.min,At.probesMax.value=ut.max,At.probesResolution.value=ut.resolution}Kl.upload(B,xa(ze),At,G)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Kl.upload(B,xa(ze),At,G),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ct.setValue(B,"center",$.center),ct.setValue(B,"modelViewMatrix",$.modelViewMatrix),ct.setValue(B,"normalMatrix",$.normalMatrix),ct.setValue(B,"modelMatrix",$.matrixWorld),W.uniformsGroups!==void 0){const ut=W.uniformsGroups;for(let kt=0,ri=ut.length;kt<ri;kt++){const ya=ut[kt];He.update(ya,it),He.bind(ya,it)}}return it}function hr(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function pr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,F,Q){const W=Le.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Le.get(T.texture).__webglTexture=F,Le.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const Q=Le.get(T);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Q=0){H=T,z=F,U=Q;let W=null,$=!1,we=!1;if(T){const Ee=Le.get(T);if(Ee.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(B.FRAMEBUFFER,Ee.__webglFramebuffer),ne.copy(T.viewport),pe.copy(T.scissor),Ie=T.scissorTest,oe.viewport(ne),oe.scissor(pe),oe.setScissorTest(Ie),V=-1;return}else if(Ee.__webglFramebuffer===void 0)G.setupRenderTarget(T);else if(Ee.__hasExternalTextures)G.rebindTextures(T,Le.get(T.texture).__webglTexture,Le.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ye=T.depthTexture;if(Ee.__boundDepthTexture!==Ye){if(Ye!==null&&Le.has(Ye)&&(T.width!==Ye.image.width||T.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(T)}}const Ce=T.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(we=!0);const Ae=Le.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ae[F])?W=Ae[F][Q]:W=Ae[F],$=!0):T.samples>0&&G.useMultisampledRTT(T)===!1?W=Le.get(T).__webglMultisampledFramebuffer:Array.isArray(Ae)?W=Ae[Q]:W=Ae,ne.copy(T.viewport),pe.copy(T.scissor),Ie=T.scissorTest}else ne.copy(Fe).multiplyScalar(Te).floor(),pe.copy($e).multiplyScalar(Te).floor(),Ie=at;if(Q!==0&&(W=O),oe.bindFramebuffer(B.FRAMEBUFFER,W)&&oe.drawBuffers(T,W),oe.viewport(ne),oe.scissor(pe),oe.setScissorTest(Ie),$){const Ee=Le.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,Q)}else if(we){const Ee=F;for(let Ce=0;Ce<T.textures.length;Ce++){const Ae=Le.get(T.textures[Ce]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ce,Ae.__webglTexture,Q,Ee)}}else if(T!==null&&Q!==0){const Ee=Le.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ee.__webglTexture,Q)}V=-1};function Ui(T){const F=Le.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Pe.textureFormatReadable(T.format),F.__typeReadable=Pe.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Q,W,$,we,Oe,Ee=0){if(!(T&&T.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ce=Ce[Oe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){oe.bindFramebuffer(B.FRAMEBUFFER,Ce);try{const Ae=T.textures[Ee],Ye=Ae.format,ot=Ae.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ee);const De=Ui(Ae);if(De.__formatReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-W&&Q>=0&&Q<=T.height-$&&B.readPixels(F,Q,W,$,ve.convert(Ye),ve.convert(ot),we)}finally{const Ae=H!==null?Le.get(H).__webglFramebuffer:null;oe.bindFramebuffer(B.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,F,Q,W,$,we,Oe,Ee=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ce=Ce[Oe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(F>=0&&F<=T.width-W&&Q>=0&&Q<=T.height-$){oe.bindFramebuffer(B.FRAMEBUFFER,Ce);const Ae=T.textures[Ee],Ye=Ae.format,ot=Ae.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ee);const De=Ui(Ae);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,st),B.bufferData(B.PIXEL_PACK_BUFFER,we.byteLength,B.STREAM_READ),B.readPixels(F,Q,W,$,ve.convert(Ye),ve.convert(ot),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Et=H!==null?Le.get(H).__webglFramebuffer:null;oe.bindFramebuffer(B.FRAMEBUFFER,Et);const lt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await sM(B,lt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,st),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,we),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(st),B.deleteSync(lt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Q=0){const W=Math.pow(2,-Q),$=Math.floor(T.image.width*W),we=Math.floor(T.image.height*W),Oe=F!==null?F.x:0,Ee=F!==null?F.y:0;G.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Oe,Ee,$,we),oe.unbindTexture()},this.copyTextureToTexture=function(T,F,Q=null,W=null,$=0,we=0){let Oe,Ee,Ce,Ae,Ye,ot,De,st,Et;const lt=T.isCompressedTexture?T.mipmaps[we]:T.image;if(Q!==null)Oe=Q.max.x-Q.min.x,Ee=Q.max.y-Q.min.y,Ce=Q.isBox3?Q.max.z-Q.min.z:1,Ae=Q.min.x,Ye=Q.min.y,ot=Q.isBox3?Q.min.z:0;else{const ct=Math.pow(2,-$);Oe=Math.floor(lt.width*ct),Ee=Math.floor(lt.height*ct),T.isDataArrayTexture?Ce=lt.depth:T.isData3DTexture?Ce=Math.floor(lt.depth*ct):Ce=1,Ae=0,Ye=0,ot=0}W!==null?(De=W.x,st=W.y,Et=W.z):(De=0,st=0,Et=0);const pt=ve.convert(F.format),Zt=ve.convert(F.type);let ze;F.isData3DTexture?(G.setTexture3D(F,0),ze=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(G.setTexture2DArray(F,0),ze=B.TEXTURE_2D_ARRAY):(G.setTexture2D(F,0),ze=B.TEXTURE_2D),oe.activeTexture(B.TEXTURE0),oe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),oe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),oe.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);const rn=oe.getParameter(B.UNPACK_ROW_LENGTH),le=oe.getParameter(B.UNPACK_IMAGE_HEIGHT),We=oe.getParameter(B.UNPACK_SKIP_PIXELS),it=oe.getParameter(B.UNPACK_SKIP_ROWS),$t=oe.getParameter(B.UNPACK_SKIP_IMAGES);oe.pixelStorei(B.UNPACK_ROW_LENGTH,lt.width),oe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,lt.height),oe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ae),oe.pixelStorei(B.UNPACK_SKIP_ROWS,Ye),oe.pixelStorei(B.UNPACK_SKIP_IMAGES,ot);const qe=T.isDataArrayTexture||T.isData3DTexture,_i=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const ct=Le.get(T),At=Le.get(F),Rt=Le.get(ct.__renderTarget),ut=Le.get(At.__renderTarget);oe.bindFramebuffer(B.READ_FRAMEBUFFER,Rt.__webglFramebuffer),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let kt=0;kt<Ce;kt++)qe&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Le.get(T).__webglTexture,$,ot+kt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Le.get(F).__webglTexture,we,Et+kt)),B.blitFramebuffer(Ae,Ye,Ae+Oe,Ye+Ee,De,st,De+Oe,st+Ee,B.DEPTH_BUFFER_BIT,B.NEAREST);oe.bindFramebuffer(B.READ_FRAMEBUFFER,null),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||Le.has(T)){const ct=Le.get(T),At=Le.get(F);oe.bindFramebuffer(B.READ_FRAMEBUFFER,P),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,I);for(let Rt=0;Rt<Ce;Rt++)qe?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ct.__webglTexture,$,ot+Rt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ct.__webglTexture,$),_i?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,At.__webglTexture,we,Et+Rt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,At.__webglTexture,we),$!==0?B.blitFramebuffer(Ae,Ye,Ae+Oe,Ye+Ee,De,st,De+Oe,st+Ee,B.COLOR_BUFFER_BIT,B.NEAREST):_i?B.copyTexSubImage3D(ze,we,De,st,Et+Rt,Ae,Ye,Oe,Ee):B.copyTexSubImage2D(ze,we,De,st,Ae,Ye,Oe,Ee);oe.bindFramebuffer(B.READ_FRAMEBUFFER,null),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else _i?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(ze,we,De,st,Et,Oe,Ee,Ce,pt,Zt,lt.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(ze,we,De,st,Et,Oe,Ee,Ce,pt,lt.data):B.texSubImage3D(ze,we,De,st,Et,Oe,Ee,Ce,pt,Zt,lt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,we,De,st,Oe,Ee,pt,Zt,lt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,we,De,st,lt.width,lt.height,pt,lt.data):B.texSubImage2D(B.TEXTURE_2D,we,De,st,Oe,Ee,pt,Zt,lt);oe.pixelStorei(B.UNPACK_ROW_LENGTH,rn),oe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,le),oe.pixelStorei(B.UNPACK_SKIP_PIXELS,We),oe.pixelStorei(B.UNPACK_SKIP_ROWS,it),oe.pixelStorei(B.UNPACK_SKIP_IMAGES,$t),we===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(ze),oe.unbindTexture()},this.initRenderTarget=function(T){Le.get(T).__webglFramebuffer===void 0&&G.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?G.setTextureCube(T,0):T.isData3DTexture?G.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?G.setTexture2DArray(T,0):G.setTexture2D(T,0),oe.unbindTexture()},this.resetState=function(){z=0,U=0,H=null,oe.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),n.unpackColorSpace=gt._getUnpackColorSpace()}}const up=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),wt=(t,e,n)=>t+(e-t)*up(n),Nn=(t,e,n)=>{const i=up((n-t)/Math.max(1e-4,e-t));return i*i*(3-2*i)},Gb=[{label:"01 • GA 15M",color:"#0284c7",accent:"#bae6fd"},{label:"02 • ALGO & DS",color:"#7c3aed",accent:"#ddd6fe"},{label:"03 • OS & DBMS",color:"#059669",accent:"#a7f3d0"},{label:"04 • CN & COA",color:"#d97706",accent:"#fde68a"},{label:"05 • ML & MATH",color:"#dc2626",accent:"#fecaca"}],Hi=[{id:0,targetP:.12,durationSec:3.5,tag:"01 • Open Sea Voyage",title:"Sailing Open Ocean Past Coastal Buoys & Lighthouse",desc:"Under golden dawn skies, the flagship container ship glides across deep sapphire waves past blinking sea buoys toward the coast.",icon:fS},{id:1,targetP:.24,durationSec:4.5,tag:"02 • Anchor Touchdown",title:"Arriving Near Land — Dropping Steel Anchor to Seabed",desc:"Approaching the illuminated coastline, the captain slows the ship and drops the heavy steel anchor down to the seabed.",icon:H_},{id:2,targetP:.38,durationSec:4,tag:"03 • Lower & Load Boat",title:"Small Cruiser Lowered — Fitting All 5 GATE Containers",desc:"The vibrant cruiser lowers from the ship's davits into the water channel while all 5 color-coded GATE containers are fitted aboard.",icon:Hm},{id:3,targetP:.5,durationSec:3.5,tag:"04 • Coastal Run",title:"Driving Along the Coastline Toward Port Skyline",desc:"Cruising parallel along the side of the land with coastal mountains, warehouses, and the towering port skyline ahead.",icon:Q_},{id:4,targetP:.64,durationSec:4,tag:"05 • Cabin Turn & Ropes",title:"Cabin View: Turning Right & Throwing Mooring Ropes",desc:"Seeing the massive illuminated docking station ahead, you turn right toward the pier, throw mooring ropes to the bollards, and dock.",icon:Hh},{id:5,targetP:.86,durationSec:4.8,tag:"06 • Crane Loads 5-Car Train",title:"Freight Train Arrives — Gantry Crane Loads 5 Containers",desc:"The colorful freight train rolls onto the dockside track as the gantry crane hoists all 5 containers one by one onto 5 cars.",icon:Hm},{id:6,targetP:1,durationSec:3.8,tag:"07 • Train Enters Tunnel",title:"All 5 Cars Filled — Express Train Surges Into Mountain Tunnel",desc:"With all 5 containers locked, the locomotive's beam ignites and drives the express train straight into the neon-lit mountain tunnel.",icon:vS}];function Hb(t,e,n){const i=document.createElement("canvas");i.width=256,i.height=128;const s=i.getContext("2d");s.fillStyle=e,s.fillRect(0,0,256,128);for(let o=0;o<256;o+=12)s.fillStyle="rgba(0,0,0,0.18)",s.fillRect(o,0,5,128),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(o+5,0,2,128);s.strokeStyle="rgba(255,255,255,0.35)",s.lineWidth=5,s.strokeRect(3,3,250,122),s.fillStyle="rgba(15, 23, 42, 0.8)",s.fillRect(22,36,212,56),s.strokeStyle=n,s.lineWidth=2,s.strokeRect(22,36,212,56),s.fillStyle="#f8fafc",s.font="bold 19px Inter, system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(t,128,58),s.fillStyle=n,s.font="600 10px ui-monospace, monospace",s.fillText("GATE 2027 • VERIFIED",128,79);const r=new rp(i);return r.colorSpace=wn,r}function Vb(){const t=document.createElement("canvas");t.width=1024,t.height=256;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,1024,256);n.addColorStop(0,"#0f172a"),n.addColorStop(.5,"#1e1b4b"),n.addColorStop(1,"#0c4a6e"),e.fillStyle=n,e.fillRect(0,0,1024,256),e.strokeStyle="#38bdf8",e.lineWidth=8,e.strokeRect(8,8,1008,240),e.fillStyle="#38bdf8",e.font="bold 30px ui-monospace, monospace",e.textAlign="center",e.fillText("BERTH 01  •  AUTOMATED RAIL INTERCHANGE",512,68),e.fillStyle="#ffffff",e.font="bold 62px Inter, system-ui, sans-serif",e.fillText("GATE 2027 PORT TERMINAL",512,145),e.fillStyle="#34d399",e.font="bold 26px Inter, system-ui, sans-serif",e.fillText("IITM MARITIME LOGISTICS  •  EXPRESS EXAM RAIL",512,206);const i=new rp(t);return i.colorSpace=wn,i}function Wb(){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d");e.fillStyle="#334155",e.fillRect(0,0,512,256),e.strokeStyle="rgba(15, 23, 42, 0.28)",e.lineWidth=2;for(let i=0;i<512;i+=64)e.beginPath(),e.moveTo(i,0),e.lineTo(i,256),e.stroke();for(let i=0;i<512;i+=32)e.fillStyle=i/32%2===0?"#facc15":"#0f172a",e.fillRect(i,0,32,14);const n=new rp(t);return n.wrapS=So,n.wrapT=So,n.repeat.set(8,2),n.colorSpace=wn,n}function Xb(){const t=new Mn,e=new tt({color:1976635,roughness:.7}),n=new tt({color:16347926,roughness:.5}),i=new tt({color:15843965,roughness:.6}),s=new tt({color:16436245,roughness:.3,metalness:.2}),r=new Ge(new yt(.9,1.3,.45),e);r.position.y=.65,r.castShadow=!0,t.add(r);const o=new Ge(new yt(1.05,1.25,.55),n);o.position.y=1.9,o.castShadow=!0,t.add(o);const l=new Ge(new Qs(.36,12,12),i);l.position.y=2.85,l.castShadow=!0,t.add(l);const c=new Ge(new Qs(.4,12,10,0,Math.PI*2,0,Math.PI*.55),s);return c.position.y=2.92,t.add(c),t}function qb({activeField:t="CS",fieldName:e="Computer Science & IT",health:n,onStartExam:i,onScrollToHub:s}){var L;const r=Y.useRef(null),o=Y.useRef(null),l=Y.useRef(0),c=Y.useRef(0),u=Y.useRef(.11),h=Y.useRef({x:0,y:0}),m=Y.useRef(!0),d=Y.useRef(!1),[p,y]=Y.useState(0),[_,x]=Y.useState(!1),[f,g]=Y.useState(-1),[M,S]=Y.useState({x:0,y:0});Y.useEffect(()=>{const k=r.current;if(!k||typeof IntersectionObserver>"u")return;const O=new IntersectionObserver(([P])=>{m.current=P.isIntersecting},{threshold:.05});return O.observe(k),()=>O.disconnect()},[]),Y.useEffect(()=>{const k=()=>{if(d.current)return;const O=r.current;if(!O)return;const P=O.getBoundingClientRect(),I=Math.max(300,O.offsetHeight-window.innerHeight*.92),z=up(-P.top/I);u.current=.12,l.current=z};return k(),window.addEventListener("scroll",k,{passive:!0}),window.addEventListener("resize",k),()=>{window.removeEventListener("scroll",k),window.removeEventListener("resize",k)}},[]),Y.useEffect(()=>{const k=o.current;if(!k)return;const O=new jb({antialias:!0,powerPreference:"high-performance"});O.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),O.shadowMap.enabled=!0,O.shadowMap.type=xv,O.toneMapping=$h,O.toneMappingExposure=1.12,O.domElement.style.width="100%",O.domElement.style.height="100%",O.domElement.style.display="block",k.innerHTML="",k.appendChild(O.domElement);const P=new EM,I=new dt(795720);P.background=I,P.fog=new ip(1125199,.0036);const z=new jn(54,16/9,.5,620),U=new BM(12248829,988970,1.05);P.add(U);const H=new XM(16772565,2.4);H.position.set(55,78,42),H.castShadow=!0,H.shadow.mapSize.set(1024,1024),H.shadow.camera.near=10,H.shadow.camera.far=240;const V=105;H.shadow.camera.left=-V,H.shadow.camera.right=V,H.shadow.camera.top=V,H.shadow.camera.bottom=-V,P.add(H);const q=new VM(3718648,1.2,160);q.position.set(65,36,10),P.add(q);const ne=new Ge(new Qs(14,20,20),new ja({color:16639626}));ne.position.set(150,62,-160),P.add(ne);const pe=new tt({color:14742270,roughness:.9,transparent:!0,opacity:.72}),Ie=[];for(let le=0;le<10;le++){const We=new Mn;for(let it=0;it<3;it++){const $t=new Ge(new Qs(5+it*1.4,10,10),pe);$t.position.set((it-1)*5.5,it%2*1.5,0),$t.scale.set(1.5,.7,1),We.add($t)}We.position.set(-100+le*42,48+le%3*8,-95-le%4*20),P.add(We),Ie.push(We)}const J=[1981023,3223169,1976635,1002588];for(let le=0;le<12;le++){const We=28+le%4*14,it=22+le%3*10,$t=new Ge(new Ja(it,We,7),new tt({color:J[le%J.length],roughness:.92}));$t.position.set(-20+le*34,We*.45,92+le%2*18),P.add($t)}const xe=new oa(540,360,64,48);xe.rotateX(-Math.PI/2);const ce=xe.attributes.position,ke=new Float32Array(ce.count);for(let le=0;le<ce.count;le++)ke[le]=ce.getY(le);const Te=new tt({color:813982,roughness:.14,metalness:.58,transparent:!0,opacity:.85}),de=new Ge(xe,Te);de.position.set(-20,0,-20),de.receiveShadow=!0,P.add(de);const je=new tt({color:1096065,emissive:1096065,emissiveIntensity:.9}),Fe=new tt({color:16007006,emissive:16007006,emissiveIntensity:.9}),$e=[];for(let le=0;le<4;le++){const We=new Ge(new Sn(.6,1.1,2.8,10),le%2===0?je:Fe);We.position.set(-55+le*32,1,le%2===0?-42:-8),P.add(We),$e.push(We)}const at=new oa(480,320,1,1);at.rotateX(-Math.PI/2);const K=new tt({color:795192,roughness:.95}),re=new Ge(at,K);re.position.set(-40,-9.5,0),P.add(re);const me=new Ge(new op(1.2,2.2,24),new ja({color:8246268,side:hi,transparent:!0,opacity:0}));me.rotation.x=-Math.PI/2,P.add(me);const Ue=new Mn;P.add(Ue);const Xe=Wb(),qt=new tt({map:Xe,roughness:.82,metalness:.12}),St=new tt({color:1976635,roughness:.45,metalness:.75}),Ct=new Ge(new yt(270,6.5,76),qt);Ct.position.set(155,1.2,38),Ct.receiveShadow=!0,Ue.add(Ct);const Ot=new Ge(new yt(270,1.4,1.2),new tt({color:3718648,emissive:165063,emissiveIntensity:.65}));Ot.position.set(155,4.1,.2),Ue.add(Ot);const sn=new tt({color:16436245,roughness:.35,metalness:.3});for(let le=30;le<=250;le+=22){const We=new Ge(new Sn(.55,.7,1.5,10),sn);We.position.set(le,5.1,1.6),Ue.add(We)}for(let le=44;le<=200;le+=52){const We=new Ge(new Sn(.35,.5,20,8),St);We.position.set(le,14,46);const it=new Ge(new yt(3.2,1,1.4),new tt({color:16707722,emissive:16638023,emissiveIntensity:1.4}));it.position.set(le,24,45),Ue.add(We,it)}const B=Vb(),Vt=new Ge(new yt(44,11,1.2),new tt({map:B,emissive:1976635,emissiveIntensity:.35,roughness:.35}));Vt.position.set(86,22,50),Ue.add(Vt);for(const le of[68,104]){const We=new Ge(new Sn(.5,.6,18,8),St);We.position.set(le,13,50),Ue.add(We)}const Se=new Ge(new yt(10,22,10),new tt({color:1976635,roughness:.5}));Se.position.set(132,15,54);const Pe=new Ge(new yt(14,6,14),new tt({color:3718648,emissive:165063,emissiveIntensity:.55,roughness:.15,metalness:.7}));Pe.position.set(132,28,54);const oe=new Ge(new yt(16,1.2,16),new tt({color:16317180,roughness:.3}));oe.position.set(132,31.6,54),Ue.add(Se,Pe,oe);const Je=new tt({color:9741240,metalness:.9,roughness:.25});for(const le of[25.8,30.2]){const We=new Ge(new yt(265,.45,.35),Je);We.position.set(155,4.6,le),Ue.add(We)}const Le=new tt({color:2696484,roughness:.9});for(let le=24;le<=282;le+=3.5){const We=new Ge(new yt(.9,.3,6.2),Le);We.position.set(le,4.4,28),Ue.add(We)}const G=[959977,9133302,1096065,16096779];for(let le=0;le<4;le++){const We=new Ge(new yt(22,11+le%2*4,14),new tt({color:1976635,roughness:.7}));We.position.set(42+le*38,10,62);const it=new Ge(new yt(23,1.4,15),new tt({color:G[le],emissive:G[le],emissiveIntensity:.35}));it.position.set(42+le*38,16+le%2*4,62),Ue.add(We,it)}const A=new Ge(new Sn(1.6,2.6,22,12),new tt({color:16317180,roughness:.4}));A.position.set(24,15,6);const w=new Ge(new Qs(1.8,12,12),new tt({color:16707722,emissive:16436245,emissiveIntensity:1.4}));w.position.set(24,27,6),Ue.add(A,w);const j=new Mn;j.position.set(250,4.4,28);const ae=new Ge(new Sn(11.5,12.5,66,20,1,!1,0,Math.PI),new tt({color:1976635,roughness:.85}));ae.rotation.z=Math.PI/2,ae.rotation.y=Math.PI/2,ae.position.y=1;const ie=new Ge(new Pc(9.2,1.1,10,24,Math.PI),new tt({color:5195493,emissive:3718648,emissiveIntensity:.7,roughness:.3}));ie.rotation.y=Math.PI/2,ie.position.set(-33,1.2,0);const fe=new Ge(new ap(8.6,20,0,Math.PI),new ja({color:132631,side:hi}));fe.rotation.y=Math.PI/2,fe.position.set(-32.2,1.2,0),j.add(ae,ie,fe),P.add(j);const he=new Mn;P.add(he);const ee=new tt({color:993602,roughness:.45,metalness:.35}),Z=new tt({color:10033947,roughness:.5}),ue=new tt({color:1981023,roughness:.6}),D=new tt({color:16317180,roughness:.35}),se=new Ge(new yt(44,6.5,16),ee);se.position.set(-4,3.2,0),se.castShadow=!0,se.receiveShadow=!0,he.add(se);const te=new Ge(new yt(45,2.2,15.2),Z);te.position.set(-4,.2,0),he.add(te);const Me=new Ja(8.2,14,4);Me.rotateY(Math.PI/4),Me.rotateZ(-Math.PI/2);const ve=new Ge(Me,ee);ve.scale.set(1,.72,1.38),ve.position.set(24.5,3.6,0),ve.castShadow=!0,he.add(ve);const _e=new Ge(new yt(42,.5,15.2),ue);_e.position.set(-3.5,6.6,0),_e.receiveShadow=!0,he.add(_e);const He=new Ge(new yt(9,7,13.5),D);He.position.set(-20,10.2,0),He.castShadow=!0;const nt=new Ge(new yt(6.5,3.6,15),D);nt.position.set(-19.5,15.5,0);const ge=new Ge(new Sn(1.4,1.8,5,12),new tt({color:15357964,roughness:.4}));ge.position.set(-23.5,15.2,0),he.add(He,nt,ge);const Ve=new Mn;Ve.position.set(4,7,6.5);const et=new Ge(new Sn(.65,.85,9,10),new tt({color:16096779,roughness:.4}));et.position.y=4.5;const be=new Ge(new yt(.8,.8,12),new tt({color:16498468,roughness:.4}));be.position.set(0,8.8,5),be.rotation.x=-.22,Ve.add(et,be),he.add(Ve);const vt=new Mn;vt.position.set(22,4.5,7.2);const Wt=new Ge(new Pc(1.3,.34,8,14,Math.PI),St);Wt.rotation.z=Math.PI;const si=new Ge(new Sn(.24,.24,2.8,8),St);si.position.y=.6,vt.add(Wt,si),he.add(vt);const Io=new tt({color:6583435,metalness:.85,roughness:.3}),is=new Ge(new Sn(.15,.15,1,6),Io);is.position.set(22,4.5,7.2),he.add(is);const cr=new Mn,ur=new Ge(new yt(16,2.4,7),new tt({color:165063,roughness:.35}));ur.position.y=1.1,ur.castShadow=!0;const ss=new Ge(new Ja(3.5,5.5,4),new tt({color:223649,roughness:.35}));ss.rotation.y=Math.PI/4,ss.rotation.z=-Math.PI/2,ss.scale.set(1,.7,1.3),ss.position.set(10.5,1.2,0);const yi=new Ge(new yt(4.2,2.6,4.6),D);yi.position.set(-5,3.2,0),cr.add(ur,ss,yi),P.add(cr);const Rn=new Mn;Rn.position.set(82,4.4,16);const ma=new tt({color:14753096,roughness:.4,metalness:.4}),Do=new yt(1.8,32,1.8);for(const le of[-10,10])for(const We of[-8,8]){const it=new Ge(Do,ma);it.position.set(le,16,We),it.castShadow=!0,Rn.add(it)}const rs=new Ge(new yt(24,2.2,64),ma);rs.position.set(0,32,-2),rs.castShadow=!0,Rn.add(rs);const dr=new Ge(new yt(6,1.8,6),new tt({color:16436245,roughness:.3}));dr.position.set(0,30.2,0),Rn.add(dr);const fr=new Ge(new yt(7.2,.7,3.6),St);fr.position.set(0,24,0),Rn.add(fr);const Os=new ja({color:14870768}),ga=new Ge(new Sn(.12,.12,1,6),Os);Rn.add(ga),P.add(Rn);const xa=new Wv({color:16707722}),va=new bn().setFromPoints([new X,new X]),ko=new bn().setFromPoints([new X,new X]),hr=new pg(va,xa),pr=new pg(ko,xa);hr.visible=!1,pr.visible=!1,P.add(hr,pr);const Ui=new Mn;Ui.position.set(-40,4.8,28),P.add(Ui);const T=new Mn;T.position.set(42,0,0);const F=new Ge(new yt(13,4.6,4.2),new tt({color:959977,metalness:.5,roughness:.3}));F.position.y=2.8,F.castShadow=!0;const Q=new Ge(new yt(4.5,5.4,4.3),new tt({color:988970,roughness:.3}));Q.position.set(3.2,3.2,0);const W=new GM(16707722,.4,65,.45,.5);W.position.set(6.8,3.4,0),W.target.position.set(35,1,0),T.add(F,Q,W,W.target),Ui.add(T);const $=[27,15.5,4,-7.5,-19],we=new tt({color:4674921,metalness:.6,roughness:.45}),Oe=new tt({color:988970,metalness:.8,roughness:.3});for(const le of $){const We=new Ge(new yt(10.2,.8,4.2),we);We.position.set(le,1,0),We.castShadow=!0,We.receiveShadow=!0,Ui.add(We);for(const it of[le-3.6,le+3.6])for(const $t of[-2,2]){const qe=new Ge(new Sn(.65,.65,.35,10),Oe);qe.rotation.x=Math.PI/2,qe.position.set(it,.5,$t),Ui.add(qe)}}const Ee=[],Ce=Gb.map(le=>{const We=Hb(le.label,le.color,le.accent);Ee.push(We);const it=new tt({map:We,roughness:.42,metalness:.25}),$t=new Ge(new yt(8.8,3.6,3.6),it);return $t.castShadow=!0,$t.receiveShadow=!0,P.add($t),$t}),Ae=Xb();P.add(Ae);const Ye=()=>{const le=k.clientWidth,We=k.clientHeight;le>0&&We>0&&(O.setSize(le,We,!1),z.aspect=le/We,z.updateProjectionMatrix())};Ye();const ot=new ResizeObserver(Ye);ot.observe(k);let De=null,st=performance.now(),Et=0;const lt=new X,pt=new X,Zt=new X(-42,26,36),ze=new X(-12,3,-10),rn=le=>{if(De=requestAnimationFrame(rn),document.hidden||!m.current){st=le;return}const We=Math.min(.05,(le-st)/1e3);st=le,Et+=We;const it=l.current-c.current,$t=u.current*We;if(Math.abs(it)>5e-4){const Qe=Math.sign(it)*Math.min(Math.abs(it),$t);c.current+=Qe,y(c.current),x(Math.abs(l.current-c.current)>.005)}else c.current!==l.current&&(c.current=l.current,y(c.current)),x(!1),d.current=!1;const qe=c.current;let _i=-1;for(let Qe=0;Qe<Hi.length;Qe++)qe>=Hi[Qe].targetP-.008&&(_i=Qe);g(Qe=>Math.max(Qe,_i));const ct=Nn(0,.45,qe),At=Nn(.55,1,qe);I.setRGB(wt(.07,.16,ct)*(1-At)+.05*At,wt(.18,.36,ct)*(1-At)+.09*At,wt(.34,.58,ct)*(1-At)+.24*At),P.fog.color.copy(I),ne.position.y=wt(58,22,At),H.intensity=wt(2.5,1.4,At),q.intensity=wt(.8,5.2,At),W.intensity=qe>.86?6:.6;for(let Qe=0;Qe<Ie.length;Qe++)Ie[Qe].position.x+=We*1.1,Ie[Qe].position.x>280&&(Ie[Qe].position.x=-120);for(let Qe=0;Qe<$e.length;Qe++)$e[Qe].position.y=.8+Math.sin(Et*2.2+Qe)*.3;for(let Qe=0;Qe<ce.count;Qe++){const Yn=ce.getX(Qe),mr=ce.getZ(Qe),jo=Math.sin(Yn*.09+Et*1.8)*.55+Math.cos(mr*.11+Et*1.4)*.45;ce.setY(Qe,ke[Qe]+jo)}ce.needsUpdate=!0,xe.computeVertexNormals();const Rt=qe<.12?wt(-78,-52,Nn(0,.12,qe)):wt(-52,-18,Nn(.12,.22,qe)),ut=-26,kt=Math.sin(Et*1.3)*.38;he.position.set(Rt,kt,ut),he.rotation.z=Math.sin(Et*1.1)*.015;const ri=Nn(.16,.24,qe),ya=wt(4.5,-8.2,ri);vt.position.y=ya;const mp=Math.max(.5,4.5-ya);if(is.scale.y=mp,is.position.y=4.5-mp*.5,qe>.16&&qe<.28){const Qe=Et*.8%1;me.position.set(Rt+22,.15,ut+7.2),me.scale.setScalar(1+Qe*3.2),me.material.opacity=(1-Qe)*.65}else me.material.opacity=0;const eu=Nn(.24,.31,qe),cy=Nn(.38,.56,qe),_a=Nn(.54,.64,qe);let $n,Fi,Si,Uo;qe<.38?($n=Rt+4,Fi=wt(8.5,.15,eu)+(eu>.85?Math.sin(Et*2)*.22:0),Si=ut+wt(8,14.5,eu),Uo=0):($n=wt(Rt+4,82,cy),Fi=Math.sin(Et*1.8)*.2*(1-_a),Si=wt(-14,-5.8,_a),Uo=-Math.sin(_a*Math.PI)*.55),cr.position.set($n,Fi,Si),cr.rotation.y=Uo,qe>=.58&&qe<.88?(hr.visible=!0,pr.visible=!0,va.setFromPoints([new X($n+8,Fi+2.2,Si+3.2),new X(96,5.4,1.6)]),ko.setFromPoints([new X($n-7,Fi+2.2,Si+3.2),new X(74,5.4,1.6)])):(hr.visible=!1,pr.visible=!1);const uy=Nn(.62,.7,qe),gp=Nn(.86,1,qe),Fo=qe<.86?wt(-25,80,uy):wt(80,238,gp*gp);Ui.position.set(Fo,4.8,28);let Oo=0,zo=0,Bo=25;for(let Qe=0;Qe<5;Qe++){const Yn=Ce[Qe],mr=.31+Qe*.014,jo=mr+.014,Go=.66+Qe*.04,yp=Go+.038,_p=Rt+Qe%3*10-12,Sp=8.6+Math.floor(Qe/3)*3.8+kt,Mp=ut+(Qe<3?-3.5:3.5),tu=$n+(Qe-2)*3.1,Ep=Fi+3.2+Qe%2*1.4,nu=Si,wp=Fo+$[Qe],Tp=7.6,bp=28;if(qe<mr)Yn.position.set(_p,Sp,Mp),Yn.scale.setScalar(1);else if(qe>=mr&&qe<jo){const Kn=Nn(mr,jo,qe);Ve.rotation.y=wt(0,-1.2,Kn),Yn.position.set(wt(_p,tu,Kn),wt(Sp,Ep,Kn)+Math.sin(Kn*Math.PI)*6,wt(Mp,nu,Kn)),Yn.scale.setScalar(wt(1,.72,Kn))}else if(qe<Go)Yn.position.set(tu,Ep,nu),Yn.scale.setScalar(.72);else if(qe>=Go&&qe<yp){const Kn=Nn(Go,yp,qe),Ap=wt(tu,wp,Kn),Cp=wt(nu,bp,Kn),Rp=wt(Fi+4,Tp,Kn)+Math.sin(Kn*Math.PI)*15.5;Yn.position.set(Ap,Rp,Cp),Yn.scale.setScalar(wt(.72,1,Kn)),Oo=Ap-Rn.position.x,zo=Cp-Rn.position.z,Bo=Rp+2.2-Rn.position.y}else Yn.position.set(wp,Tp,bp),Yn.scale.setScalar(1)}dr.position.set(Oo,30.2,zo),fr.position.set(Oo,Bo,zo);const xp=Math.max(.5,30.2-Bo);if(ga.scale.y=xp,ga.position.set(Oo,Bo+xp*.5,zo),qe<.12)Ae.position.set(Rt+14,7+kt,ut+5.2),Ae.rotation.y=-.2,lt.set(Rt+26,23,ut+42),pt.set(Rt+8,5,ut+2);else if(qe<.24){const Qe=Nn(.16,.24,qe);Ae.position.set(Rt+14,7+kt,ut+5.2),Ae.rotation.y=-.3,lt.set(Rt+wt(28,34,Qe),wt(23,20,Qe),ut+42),pt.set(Rt+6,wt(4,-3.5,Qe),ut+2)}else qe<.38?(Ae.position.set(Rt+2,7+kt,ut+5.5),Ae.rotation.y=0,lt.set(Rt+24,24,ut+46),pt.set(Rt+2,4.5,ut+6)):qe<.5?(Ae.position.set($n-2,Fi+2.4,Si),Ae.rotation.y=0,lt.set($n-20,18,Si-26),pt.set($n+35,8,10)):qe<.64?(Ae.position.set($n-2,Fi+2.4,Si),Ae.rotation.y=Uo,lt.set($n-18,16.5,Si-24),pt.set(wt($n+35,86,_a),7.5,wt(-4,6,_a))):qe<.86?(Ae.position.set(52,4.6,8),Ae.rotation.y=.3,lt.set(34,24,-18),pt.set(84,9.5,22)):(Ae.position.set(wt(52,68,Nn(.86,.96,qe)),4.6,10),Ae.rotation.y=.4,lt.set(Fo-16,22,-12),pt.set(Math.min(244,Fo+36),8.5,28));lt.x+=h.current.x*3.5,lt.y-=h.current.y*2;const vp=1-Math.exp(-5*We);Zt.lerp(lt,vp),ze.lerp(pt,vp),z.position.copy(Zt),z.lookAt(ze),O.render(P,z)};return De=requestAnimationFrame(rn),()=>{De&&cancelAnimationFrame(De),ot.disconnect(),Xe.dispose(),B.dispose();for(const le of Ee)le.dispose();P.traverse(le=>{le.geometry&&le.geometry.dispose(),le.material&&(Array.isArray(le.material)?le.material.forEach(We=>We.dispose()):le.material.dispose())}),O.dispose()}},[]);const b=Y.useMemo(()=>p<.12?0:p<.24?1:p<.38?2:p<.5?3:p<.64?4:p<.86?5:6,[p]),C=Y.useMemo(()=>p<.66?0:p>=.86?5:Math.min(5,Math.floor((p-.66)/.2*5)+1),[p]),v=k=>{if(_)return;const O=Hi[k];if(!O||k>f+1)return;const P=Math.abs(O.targetP-c.current);u.current=Math.max(.04,P/O.durationSec),d.current=!0,l.current=O.targetP,x(!0);const I=r.current;if(I){const z=Math.max(300,I.offsetHeight-window.innerHeight*.92),U=I.getBoundingClientRect().top+window.scrollY-60+O.targetP*z;window.scrollTo({top:Math.max(0,U),behavior:"smooth"})}},E=Math.min(Hi.length-1,f+1),N=Hi[b],R=N.icon;return a.jsx("section",{ref:r,className:"cinema-voyage-runway",children:a.jsxs("div",{className:"cinema-sticky-viewport",onMouseMove:k=>{const O=k.currentTarget.getBoundingClientRect(),P=((k.clientX-O.left)/O.width-.5)*2,I=((k.clientY-O.top)/O.height-.5)*2;h.current={x:P,y:I},S({x:P,y:I})},onMouseLeave:()=>{h.current={x:0,y:0},S({x:0,y:0})},children:[a.jsx("div",{ref:o,className:"cinema-canvas-3d"}),a.jsxs("div",{className:"cinema-hud-top",children:[a.jsxs("div",{className:"cinema-glass-overlay",style:{transform:`perspective(1100px) rotateX(${(-M.y*2).toFixed(2)}deg) rotateY(${(M.x*2.2).toFixed(2)}deg)`},children:[a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[a.jsxs("span",{className:"prism-tag blue",style:{color:"#bae6fd",borderColor:"rgba(56,189,248,0.45)"},children:[a.jsx(R,{size:12})," ",N.tag]}),a.jsxs("span",{className:"prism-tag purple",style:{color:"#ddd6fe",borderColor:"rgba(167,139,250,0.4)"},children:[a.jsx(Hh,{size:12})," 4D Man Perspective • ",t]})]}),a.jsx("h1",{style:{margin:"0 0 6px",fontSize:"clamp(19px, 2.3vw, 27px)",fontWeight:800,letterSpacing:"-0.02em",lineHeight:1.18},children:N.title}),a.jsx("p",{style:{margin:0,fontSize:13,lineHeight:1.55,color:"rgba(226, 232, 240, 0.90)"},children:N.desc})]}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",pointerEvents:"auto"},children:[a.jsx("button",{type:"button",disabled:_||f>=Hi.length-1,className:"btn-prism-glass btn-prism-sm",style:{background:_?"rgba(245, 158, 11, 0.25)":"rgba(14, 165, 233, 0.35)",color:"#f8fafc",borderColor:"rgba(56,189,248,0.5)",opacity:_?.72:1,cursor:_?"not-allowed":"pointer"},onClick:()=>v(E),children:_?a.jsxs(a.Fragment,{children:[a.jsx(Gm,{size:13})," Animating (",N.durationSec,"s)..."]}):f>=Hi.length-1?a.jsxs(a.Fragment,{children:[a.jsx(Ls,{size:13})," Voyage Complete"]}):a.jsxs(a.Fragment,{children:["Next Step (",Hi[E].durationSec,"s) ",a.jsx(Jd,{size:13})]})}),a.jsxs("button",{type:"button",disabled:_,className:"btn-prism-glass btn-prism-sm",style:{background:"rgba(15, 23, 42, 0.66)",color:"#e2e8f0",borderColor:"rgba(148,163,184,0.35)",opacity:_?.55:1},onClick:s,children:["Skip to Studio Hub ",a.jsx(V_,{size:13})]}),a.jsxs("button",{type:"button",disabled:_,className:"btn-prism-primary",style:{padding:"7px 15px",fontSize:12.5,opacity:_?.6:1},onClick:()=>i({field:t,mode:"ml-mock-2027"}),children:[a.jsx(vo,{size:14})," Launch ",t," CBT"]})]})]}),a.jsxs("div",{className:"cinema-callout-layer",children:[b===0&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"12%",bottom:"26%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#7dd3fc"},children:"OPEN SEA VOYAGE"}),a.jsxs("div",{style:{fontSize:12.5,fontWeight:700},children:[e," • ",((L=n==null?void 0:n.counts)==null?void 0:L.totalPapersAllFields)??560," Papers Onboard"]})]}),b===1&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"12%",bottom:"26%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#fbbf24"},children:"ANCHOR TOUCHING SEABED"}),a.jsx("div",{style:{fontSize:13,fontWeight:700},children:"Anchored Near Coastline"})]}),b===2&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"14%",top:"40%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#38bdf8"},children:"SMALL BOAT LOWERED"}),a.jsx("div",{style:{fontSize:13,fontWeight:700},children:"Fitting All 5 GATE Containers Aboard"})]}),b===3&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"14%",top:"38%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#a78bfa"},children:"COASTAL RUN ALONG LAND"}),a.jsx("div",{style:{fontSize:13,fontWeight:700},children:"Passing Lighthouse & Port Skyline"})]}),b===4&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"12%",top:"38%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#34d399"},children:"TURNING RIGHT & THROWING ROPES"}),a.jsx("div",{style:{fontSize:13,fontWeight:700},children:"Mooring Alongside Illuminated Dock"})]}),b===5&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"12%",top:"38%",borderColor:"rgba(250,204,21,0.65)"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#fcd34d"},children:"CRANE TO 5-CAR TRAIN"}),a.jsxs("div",{style:{fontSize:13,fontWeight:700},children:["Container ",C," / 5 Placed Into Train Car ",C]})]}),b===6&&a.jsxs("div",{className:"cinema-3d-chip",style:{left:"50%",top:"40%",transform:"translate(-50%, -50%)",borderColor:"rgba(16,185,129,0.75)"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#34d399"},children:"5 / 5 FILLED • ENTERING TUNNEL"}),a.jsxs("div",{style:{fontSize:13.5,fontWeight:800},children:["Delivering ",t," Exam Center!"]})]})]}),a.jsxs("div",{className:"cinema-hud-bottom",children:[a.jsx("div",{className:"prism-progress-track",style:{height:5,marginBottom:10,background:"rgba(255,255,255,0.14)"},children:a.jsx("div",{className:"prism-progress-fill",style:{width:`${Math.max(6,Math.round(p*100))}%`}})}),a.jsxs("div",{className:"cinema-sandwich-dots",children:[a.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Hi.map((k,O)=>{const P=_||O>f+1||O<=f;return a.jsxs("button",{type:"button",disabled:P,onClick:()=>v(O),className:`prism-pill ${b===O?"active":""}`,style:{fontSize:11.5,padding:"5px 11px",color:b===O?"#fff":"rgba(226,232,240,0.82)",opacity:_&&b!==O?.5:1,cursor:P?"not-allowed":"pointer"},children:[O<=f&&a.jsx(Ls,{size:11}),_&&O>f&&a.jsx(Gm,{size:10}),k.tag]},k.id)})}),a.jsx("span",{style:{fontSize:11.5,color:"rgba(186,230,253,0.85)",fontWeight:600},children:_?"Completing animation...":`Scroll or click Next Step • ${Math.round(p*100)}%`})]})]})]})})}function $b({license:t,onVerify:e}){const[n,i]=Y.useState(!1),[s,r]=Y.useState(""),[o,l]=Y.useState(""),[c,u]=Y.useState(""),[h,m]=Y.useState(""),[d,p]=Y.useState(!1),[y,_]=Y.useState(""),x=async(g=!1)=>{p(!0),_("");try{const M=g?{...s.trim()?{licenseKey:s.trim()}:{},...o.trim()?{authKey:o.trim()}:{},...c.trim()?{tokenKey:c.trim()}:{},...h.trim()?{vercelKey:h.trim()}:{},saveToEnv:!0}:{},S=await e(M);_((S==null?void 0:S.message)||(S!=null&&S.ok?"License Verified!":"Verification failed."))}catch(M){_(M.message)}finally{p(!1)}},f=(t==null?void 0:t.configuredKeys)||{};return a.jsxs("div",{className:"glass-card prism-edge",style:{padding:"14px 20px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"},children:[a.jsx("div",{style:{width:36,height:36,borderRadius:12,display:"grid",placeItems:"center",background:t!=null&&t.verified?"linear-gradient(135deg, #10b981, #059669)":"linear-gradient(135deg, #f59e0b, #d97706)",color:"#fff"},children:t!=null&&t.verified?a.jsx(Ii,{size:18}):a.jsx(jm,{size:18})}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[a.jsx("strong",{style:{fontSize:14.5},children:"License & Credits"}),a.jsx("span",{className:`prism-tag ${t!=null&&t.verified?"green":"amber"}`,children:(t==null?void 0:t.statusText)||"Not Verified"}),a.jsxs("span",{className:"prism-tag blue",children:[a.jsx(lv,{size:13})," ",(t==null?void 0:t.credits)??0," Credits"]}),(t==null?void 0:t.plan)&&a.jsx("span",{className:"prism-tag purple",children:t.plan})]})]}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:d,onClick:()=>x(!1),children:[a.jsx(fv,{size:13}),d?"Verifying...":"Verify"]}),a.jsxs("button",{className:"btn-prism-primary",style:{padding:"6px 14px",fontSize:12},onClick:()=>i(g=>!g),children:[a.jsx(jm,{size:13}),n?"Close Keys":"License Keys"]}),(t==null?void 0:t.loginUrl)&&a.jsxs("a",{href:t.loginUrl,target:"_blank",rel:"noreferrer",className:"btn-prism-glass btn-prism-sm",style:{textDecoration:"none"},children:[a.jsx(Z_,{size:13})," Portal"]})]})]}),y&&a.jsxs("div",{className:"glass-subcard prism-page-enter",style:{marginTop:10,padding:"8px 12px",fontSize:12.5,color:t!=null&&t.verified?"#10b981":"#f59e0b",display:"flex",alignItems:"center",gap:8},children:[t!=null&&t.verified?a.jsx(Ii,{size:15}):a.jsx(Wh,{size:15}),a.jsx("span",{children:y})]}),n&&a.jsxs("div",{className:"glass-subcard prism-page-enter",style:{marginTop:12,padding:16},children:[a.jsxs("div",{style:{fontSize:12,marginBottom:10},className:"prism-muted",children:["Server: ",a.jsx("code",{children:(t==null?void 0:t.serverUrl)||"https://license-server-8k98-git-main-quantum-physics-065s-projects.vercel.app"})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"LIENCE_Key"}),a.jsx("input",{className:"prism-input",value:s,onChange:g=>r(g.target.value),placeholder:f.licenseKeyMasked||"Enter LIENCE_Key"})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"AUTH_Key"}),a.jsx("input",{className:"prism-input",value:o,onChange:g=>l(g.target.value),placeholder:f.authKeyMasked||"Enter AUTH_Key"})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"TOKEN_KEY"}),a.jsx("input",{className:"prism-input",value:c,onChange:g=>u(g.target.value),placeholder:f.tokenKeyMasked||"Enter TOKEN_KEY"})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"VERCEL_KEY (Bypass Secret)"}),a.jsx("input",{className:"prism-input",value:h,onChange:g=>m(g.target.value),placeholder:f.vercelKeyMasked||"Enter VERCEL_KEY"})]})]}),a.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:12},children:a.jsx("button",{className:"btn-prism-primary",disabled:d,onClick:()=>x(!0),children:d?"Syncing...":"Save to .env & Verify Credits"})})]})]})}const rd=[{id:"step-1",phase:"Phase 1",title:"Strict Syllabus Boundary Lock",duration:"Week 1",summary:"Stay 100% inside the official GATE 2027 syllabus (15m GA + 85m Core) — zero out-of-syllabus waste.",actionLabel:"Syllabus",tab:"syllabus"},{id:"step-2",phase:"Phase 2",title:"Core Concepts & Formula Mastery",duration:"Weeks 2–14",summary:"Build high-yield fundamentals sequentially and lock key equations in your Formula Vault.",actionLabel:"Vault",tab:"vault"},{id:"step-3",phase:"Phase 3",title:"25-Year Paper Archive & Solver",duration:"Weeks 15–20",summary:"Practice authentic past papers side-by-side with step-by-step solutions and answer-key verification.",actionLabel:"Papers",tab:"papers"},{id:"step-4",phase:"Phase 4",title:"ML Blueprint & Rank Calibration",duration:"Weeks 21–24",summary:"Prioritize high-weightage ML-predicted sections and eliminate weak-topic negative marking.",actionLabel:"ML Lab",tab:"ml"},{id:"step-5",phase:"Phase 5",title:"180-Min Official CBT Simulation",duration:"Final 4 Weeks",summary:"Simulate the exact 65-question, 100-mark IIT Madras Exam Center environment under timed pacing.",actionLabel:"Start CBT",actionType:"start-ml-mock"}],Yb=["IIT Madras 65-Question Official CBT Simulator","Strict Official GATE 2027 Syllabus Boundary","25-Year Paper Archive & Split-Pane Reader","Live Study Clock & Persistent Backend Calendar"],Kb=["Full 35-Branch GATE Corpus (560+ Papers, 27,700+ Qs)","Unlimited 3x Answer-Key Verified Step-by-Step Solutions","5-Algorithm ML Blueprint Forecast & AIR Rank Simulator","Cloud Vercel License Verification, Credits & Priority Sync"];function Qb({activeField:t="CS",fieldName:e="Computer Science & IT",health:n,syllabus:i,mlMetrics:s,license:r,onVerifyLicense:o,verificationReport:l,progress:c,history:u,onToggleStep:h,onToggleTopic:m,onUpdateName:d,onStartExam:p,onNavigate:y,loadingExam:_}){var O,P;const[x,f]=Y.useState("procedure"),[g,M]=Y.useState("ALL"),S=(i==null?void 0:i.sections)||[],b=Y.useMemo(()=>new Map(((s==null?void 0:s.blueprint2027)||[]).map(I=>[I.code,I])),[s]),C=new Set((c==null?void 0:c.completedSteps)||[]),v=new Set((c==null?void 0:c.completedTopics)||[]),E=Math.round(C.size/rd.length*100),N=S.length?Math.round(v.size/S.length*100):0,R=Y.useMemo(()=>g==="GA"?S.filter(I=>I.paper==="GA"):g==="CORE"?S.filter(I=>I.paper!=="GA"):S,[S,g]),L=!!(r!=null&&r.verified),k=()=>{var I;(I=document.getElementById("home-studio-hub"))==null||I.scrollIntoView({behavior:"smooth",block:"start"})};return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:26},children:[a.jsx(qb,{activeField:t,fieldName:e,health:n,onStartExam:p,onScrollToHub:k}),a.jsxs("section",{id:"home-studio-hub",className:"glass-card prism-edge unified-home-shell prism-page-enter",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:22,flexWrap:"wrap"},children:[a.jsxs("div",{style:{flex:"1 1 500px",minWidth:0},children:[a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10},children:[a.jsxs("span",{className:"prism-tag blue",children:[a.jsx(Ii,{size:13})," GATE 2027 [",t,"] Studio Hub"]}),a.jsxs("span",{className:`prism-tag ${L?"green":"amber"}`,children:[L?a.jsx(sf,{size:12}):a.jsx(ia,{size:12}),"Current Plan: ",L?"Paid Pro Active":"Free Tier"]})]}),a.jsxs("h1",{style:{margin:"0 0 8px",fontSize:"clamp(24px, 2.7vw, 31px)",fontWeight:800,letterSpacing:"-0.03em",lineHeight:1.15},children:[e," Command Center"]}),a.jsx("p",{style:{margin:"0 0 16px",fontSize:13.5,lineHeight:1.55,maxWidth:640},className:"prism-muted",children:"Everything unified in one glass workspace: launch authentic CBT mocks, review preparation steps, track subject coverage, and manage your subscription plan."}),a.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"},children:[a.jsxs("button",{className:"btn-prism-primary",disabled:_,onClick:()=>p({field:t,mode:"ml-mock-2027"}),children:[a.jsx(vo,{size:15}),_?"Preparing Exam...":`Launch 65-Q ${t} CBT Mock`]}),a.jsxs("button",{className:"btn-prism-glass",disabled:_,onClick:()=>p({field:t,mode:"verified-mock"}),children:[a.jsx(dv,{size:14})," Verified Keyed Mock"]}),a.jsxs("button",{className:"btn-prism-glass",onClick:()=>y("papers"),children:[a.jsx(q_,{size:14})," Past Papers"]}),a.jsxs("button",{className:"btn-prism-glass",onClick:()=>y("vault"),children:[a.jsx(Xh,{size:14})," 5-Min Blitz"]})]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:"16px 18px",flex:"0 1 285px",minWidth:245},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[a.jsx("span",{style:{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em"},className:"prism-muted",children:"Candidate Readiness"}),a.jsx("span",{className:"prism-tag blue",children:t})]}),a.jsx("input",{className:"prism-input",style:{padding:"8px 12px",marginBottom:12},value:(c==null?void 0:c.candidateName)||"John Smith",onChange:I=>d(I.target.value),placeholder:"Candidate Name"}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4},children:[a.jsx("span",{className:"prism-muted",children:"Roadmap Phases"}),a.jsxs("strong",{children:[C.size,"/",rd.length," (",E,"%)"]})]}),a.jsx("div",{className:"prism-progress-track",style:{marginBottom:10},children:a.jsx("div",{className:"prism-progress-fill",style:{width:`${E}%`}})}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4},children:[a.jsx("span",{className:"prism-muted",children:"Subjects Covered"}),a.jsxs("strong",{children:[v.size,"/",S.length||14," (",N,"%)"]})]}),a.jsx("div",{className:"prism-progress-track",children:a.jsx("div",{className:"prism-progress-fill",style:{width:`${N}%`}})})]})]}),a.jsxs("div",{className:"prism-grid-4 prism-stagger",children:[a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"In-Syllabus Qs"}),a.jsx(gS,{size:16,color:"#0071e3"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:((O=n==null?void 0:n.counts)==null?void 0:O.inSyllabusQuestions)??"—"}),a.jsxs("div",{style:{fontSize:11.5,color:"#10b981",fontWeight:600},children:[((P=n==null?void 0:n.counts)==null?void 0:P.outOfSyllabusFiltered)??0," outside syllabus blocked"]})]}),a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"Exam Blueprint"}),a.jsx(jh,{size:16,color:"#6366f1"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:"65 Qs / 180m"}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["15m Aptitude + 85m ",t]})]}),a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"ML Classifier CV"}),a.jsx(Gh,{size:16,color:"#0ea5e9"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:n!=null&&n.mlAccuracy?`${(n.mlAccuracy*100).toFixed(1)}%`:"—"}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["Macro-F1: ",n!=null&&n.mlMacroF1?`${(n.mlMacroF1*100).toFixed(1)}%`:"—"]})]}),a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"Keyed & Audited"}),a.jsx(rv,{size:16,color:"#10b981"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:(l==null?void 0:l.totalKeyedQuestions)??(u==null?void 0:u.length)??0}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:[(u==null?void 0:u.length)??0," saved CBT attempt(s)"]})]})]}),a.jsxs("div",{id:"subscription-panel",className:"glass-subcard",style:{padding:"18px 20px",display:"flex",flexDirection:"column",gap:16},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10},children:[a.jsxs("div",{children:[a.jsx("h3",{style:{margin:0,fontSize:17,fontWeight:800},children:"Subscription & Plan Benefits"}),a.jsx("p",{style:{margin:"3px 0 0",fontSize:12.5},className:"prism-muted",children:"Compare what is included in your current Free tier versus upgrading to Paid Pro with a verified license key."})]}),a.jsx("span",{className:`prism-tag ${L?"green":"amber"}`,children:L?"Active: Paid Pro Subscription":"Current Plan: Free Tier"})]}),a.jsxs("div",{className:"sub-plan-grid",children:[a.jsxs("div",{className:"sub-tier-card",children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[a.jsx("strong",{style:{fontSize:15},children:"Free Edition"}),a.jsx("span",{className:`prism-tag ${L?"":"green"}`,children:L?"Included":"Current Plan"})]}),a.jsx("div",{style:{fontSize:12.5,marginBottom:10},className:"prism-muted",children:"Core exam simulation and study clock tracking ready out of the box."}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:Yb.map(I=>a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontSize:12.5},children:[a.jsx(tf,{size:14,color:"#10b981",style:{flexShrink:0}}),a.jsx("span",{children:I})]},I))})]}),a.jsx("div",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"Price: ₹0 / Free Forever"})]}),a.jsxs("div",{className:"sub-tier-card pro",children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[a.jsxs("strong",{style:{fontSize:15,display:"inline-flex",alignItems:"center",gap:6},children:[a.jsx(sf,{size:15,color:"#f59e0b"})," Paid Pro Subscription"]}),a.jsx("span",{className:`prism-tag ${L?"green":"purple"}`,children:L?"Active Now":"Unlock with Key"})]}),a.jsx("div",{style:{fontSize:12.5,marginBottom:10},className:"prism-muted",children:"Full 35-field AI prep suite, triple-verified keys, and cloud license credits."}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:Kb.map(I=>a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontSize:12.5},children:[a.jsx(tf,{size:14,color:"#38bdf8",style:{flexShrink:0}}),a.jsx("span",{children:I})]},I))})]}),a.jsx("div",{style:{fontSize:12,fontWeight:700,color:L?"#10b981":"var(--prism-accent)"},children:L?`Verified • ${(r==null?void 0:r.credits)??0} Credits Available`:"Enter your LIENCE_Key / AUTH_Key below to unlock Paid Pro"})]})]}),a.jsx($b,{license:r,onVerify:o})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:"18px 20px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12,marginBottom:16},children:[a.jsxs("div",{className:"prism-segmented",children:[a.jsxs("button",{className:`prism-pill ${x==="procedure"?"active":""}`,onClick:()=>f("procedure"),children:[a.jsx(ia,{size:13})," Preparation Procedure (",C.size,"/5)"]}),a.jsxs("button",{className:`prism-pill ${x==="contents"?"active":""}`,onClick:()=>f("contents"),children:[a.jsx(uv,{size:13})," Subject Contents (",S.length,")"]}),a.jsxs("button",{className:`prism-pill ${x==="attempts"?"active":""}`,onClick:()=>f("attempts"),children:[a.jsx(cv,{size:13})," Recent Attempts (",(u==null?void 0:u.length)??0,")"]})]}),x==="contents"&&a.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center"},children:[["ALL","GA","CORE"].map(I=>a.jsx("button",{className:`prism-pill ${g===I?"active":""}`,style:{padding:"5px 11px",fontSize:11.5},onClick:()=>M(I),children:I==="ALL"?"All Sections":I==="GA"?"Aptitude (GA)":`${t} Core`},I)),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>y("syllabus"),children:["Full Syllabus ",a.jsx(Jd,{size:12})]})]})]}),x==="procedure"&&a.jsx("div",{className:"prism-page-enter prism-grid-2 prism-stagger",children:rd.map(I=>{const z=C.has(I.id);return a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px",display:"flex",flexDirection:"column",justifyContent:"space-between",gap:10,borderColor:z?"rgba(16, 185, 129, 0.45)":void 0},children:[a.jsxs("div",{style:{display:"flex",gap:12,alignItems:"flex-start"},children:[a.jsx("button",{onClick:()=>h(I.id),style:{background:"transparent",border:"none",cursor:"pointer",padding:2,color:z?"#10b981":"var(--prism-muted)",flexShrink:0},title:"Mark phase complete",children:z?a.jsx(Ls,{size:20}):a.jsx(zm,{size:20})}),a.jsxs("div",{style:{minWidth:0},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:4},children:[a.jsx("span",{className:"prism-tag blue",children:I.phase}),a.jsx("span",{className:"prism-tag",children:I.duration})]}),a.jsx("div",{style:{fontWeight:700,fontSize:14,textDecoration:z?"line-through":"none"},children:I.title}),a.jsx("p",{style:{margin:"4px 0 0",fontSize:12.5,lineHeight:1.5},className:"prism-muted",children:I.summary})]})]}),a.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>I.actionType==="start-ml-mock"?p({field:t,mode:"ml-mock-2027"}):y(I.tab),children:[I.actionLabel," ",a.jsx(Jd,{size:12})]})})]},I.id)})},"procedure"),x==="contents"&&a.jsx("div",{className:"prism-page-enter prism-grid-2 prism-stagger",children:R.map(I=>{const z=b.get(I.code),U=v.has(I.code);return a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"13px 15px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,borderColor:U?"rgba(16, 185, 129, 0.45)":void 0},children:[a.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,minWidth:0,flex:1},children:[a.jsx("button",{onClick:()=>m(I.code),style:{background:"transparent",border:"none",cursor:"pointer",padding:2,color:U?"#10b981":"var(--prism-muted)",flexShrink:0,marginTop:2},title:"Mark subject covered",children:U?a.jsx(Ls,{size:18}):a.jsx(zm,{size:18})}),a.jsxs("div",{style:{minWidth:0},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:3},children:[a.jsx("span",{className:`prism-tag ${I.paper==="GA"?"amber":"blue"}`,children:I.code}),a.jsx("span",{className:"prism-tag purple",children:z?`${z.mlPredicted2027Marks}m`:`${I.avgMarks}m`})]}),a.jsx("div",{style:{fontWeight:700,fontSize:13.5},children:I.title}),a.jsx("div",{style:{fontSize:12,marginTop:2,overflow:"hidden",textOverflow:"ellipsis",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"},className:"prism-muted",children:I.officialDescription})]})]}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:_,onClick:()=>p({field:t,mode:"section-drill",syllabusCode:I.code}),children:"Drill"})]},I.code)})},"contents"),x==="attempts"&&a.jsx("div",{className:"prism-page-enter",children:(u==null?void 0:u.length)>0?a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Attempt"}),a.jsx("th",{children:"Exam Title"}),a.jsx("th",{children:"Mode"}),a.jsx("th",{children:"Status"}),a.jsx("th",{children:"Score"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:u.slice(0,10).map(I=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsx("code",{children:I.attemptId})}),a.jsx("td",{children:I.title}),a.jsx("td",{children:a.jsx("span",{className:"prism-tag",children:I.mode})}),a.jsx("td",{children:a.jsx("span",{className:`prism-tag ${I.status==="submitted"?"green":"amber"}`,children:I.status})}),a.jsx("td",{children:I.scoreSummary?`${I.scoreSummary.rawScore} / ${I.scoreSummary.maxKeyedMarks} (${I.scoreSummary.percentage}%)`:"In Progress"}),a.jsx("td",{children:a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>y("resume-attempt",I.attemptId),children:I.status==="submitted"?"Scorecard":"Resume"})})]},I.attemptId))})]})}):a.jsxs("div",{className:"glass-subcard",style:{padding:26,textAlign:"center"},children:[a.jsxs("p",{style:{margin:"0 0 12px",fontSize:13.5},className:"prism-muted",children:["No CBT exam attempts recorded yet for ",t,"."]}),a.jsxs("button",{className:"btn-prism-primary",disabled:_,onClick:()=>p({field:t,mode:"ml-mock-2027"}),children:[a.jsx(vo,{size:15})," Launch First ",t," Mock"]})]})},"attempts")]})]})]})}function Zb({activeField:t="CS",fieldName:e="Computer Science & IT",syllabus:n,onStartExam:i,loadingExam:s}){const[r,o]=Y.useState("ALL"),l=(n==null?void 0:n.sections)||[],c=(n==null?void 0:n.outOfSyllabusRules)||[],u=l.filter(h=>r==="ALL"||h.paper===r);return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsx("div",{className:"glass-card prism-edge",style:{padding:24},children:a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:14},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Ii,{size:14})," Strict Syllabus Boundary Policy"]}),a.jsxs("h1",{style:{margin:"10px 0 6px",fontSize:25},children:["Official GATE 2027 [",t,"] ",e," Syllabus"]}),a.jsx("p",{style:{margin:0,fontSize:13.5,maxWidth:780},className:"prism-muted",children:(n==null?void 0:n.strictBoundaryPolicy)||"Nothing outside CS_GATE2027_Syllabus.pdf and GA_GATE2027_Syllabus.pdf is asked in exams or generated by ML."})]}),a.jsx("div",{className:"prism-nav-pills",children:["ALL","GA","CS"].map(h=>a.jsx("button",{className:`prism-pill ${r===h?"active":""}`,onClick:()=>o(h),children:h==="ALL"?`All ${l.length} Sections`:h==="GA"?"General Aptitude (15m)":`${t} Core (85m)`},h))})]})}),a.jsx("div",{className:"prism-grid-2",children:u.map(h=>a.jsxs("div",{className:"glass-card glass-card-hover",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:10},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",marginBottom:6},children:[a.jsx("span",{className:`prism-tag ${h.paper==="GA"?"amber":"blue"}`,children:h.code}),a.jsxs("span",{className:"prism-tag",children:["~",h.avgMarks," Marks"]})]}),a.jsx("h3",{style:{margin:0,fontSize:18},children:h.title})]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:s,onClick:()=>i({field:t,mode:"section-drill",syllabusCode:h.code}),children:[a.jsx(dv,{size:13})," Practice"]})]}),a.jsx("div",{style:{marginTop:14,display:"flex",flexDirection:"column",gap:8},children:(h.subtopics||[]).map((m,d)=>a.jsxs("div",{className:"glass-subcard",style:{padding:"9px 12px"},children:[a.jsxs("div",{style:{fontSize:12.5,fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[a.jsx(W_,{size:14,color:"#0071e3"}),m.name]}),a.jsx("div",{style:{fontSize:12.5,marginTop:4},className:"prism-muted",children:(m.topics||[]).join(" • ")})]},d))})]},h.code))}),a.jsxs("div",{className:"glass-card prism-edge",style:{padding:24,borderColor:"rgba(239, 68, 68, 0.35)"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:10},children:[a.jsx(Wh,{size:22,color:"#ef4444"}),a.jsx("h2",{style:{margin:0,fontSize:20,color:"#ef4444"},children:"Out-of-Syllabus Guardrail (Excluded Topics — Never Asked)"})]}),a.jsx("p",{style:{margin:"0 0 14px",fontSize:13.5},className:"prism-muted",children:"Our ML Boundary Classifier automatically flags and blocks historical or external questions from these excluded areas so your preparation stays strictly inside the GATE 2027 syllabus pages:"}),a.jsx("div",{className:"prism-grid-3",children:c.map((h,m)=>a.jsxs("div",{className:"glass-subcard",style:{borderColor:"rgba(239,68,68,0.28)",padding:14},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,fontWeight:700,fontSize:13,color:"#ef4444"},children:[a.jsx(SS,{size:14})," ",h.topic]}),a.jsxs("div",{style:{fontSize:12,marginTop:6},className:"prism-muted",children:["Filtered terms: ",h.patterns.slice(0,7).join(", "),"..."]})]},m))})]})]})}function Gg(t){const{qType:e="MCQ",marks:n=1,userAns:i,keyAns:s}=t,r=i!=null&&String(i).trim()!==""&&!(Array.isArray(i)&&i.length===0),o=s!=null&&String(s).trim()!=="";if(!r)return{status:"blank",delta:0};if(!o)return{status:"unkeyed",delta:0};const l=Array.isArray(i)?[...i].map(d=>d.trim().toUpperCase()).sort().join(","):String(i).trim().toUpperCase(),c=String(s).trim().toUpperCase();if(c==="MTA")return{status:"correct",delta:n};if(e==="MCQ")return l===c?{status:"correct",delta:n}:{status:"wrong",delta:-(n/3)};if(e==="MSQ"){const d=c.split(/[;,]/).map(p=>p.trim()).filter(Boolean).sort().join(",");return l===d?{status:"correct",delta:n}:{status:"wrong",delta:0}}const u=Number(l),h=c.match(/(-?\d+(?:\.\d+)?)\s+to\s+(-?\d+(?:\.\d+)?)/i);if(!Number.isNaN(u)&&h)return u>=Number(h[1])&&u<=Number(h[2])?{status:"correct",delta:n}:{status:"wrong",delta:0};const m=Number(c);return!Number.isNaN(u)&&!Number.isNaN(m)&&Math.abs(u-m)<=.05?{status:"correct",delta:n}:{status:"wrong",delta:0}}function Jb({field:t="CS",fieldName:e="Computer Science & IT",papers:n,contentSettings:i={},bookmarks:s=[],onToggleBookmark:r,onStartExam:o,loadingExam:l}){var Vt,Se,Pe,oe,Je,Le;const[c,u]=Y.useState(((Vt=n==null?void 0:n[0])==null?void 0:Vt.paperId)||""),[h,m]=Y.useState(null),[d,p]=Y.useState((i==null?void 0:i.defaultPaperView)||"pdf-omr"),[y,_]=Y.useState((i==null?void 0:i.strictSyllabusOnly)===!1),[x,f]=Y.useState(""),[g,M]=Y.useState("ALL"),[S,b]=Y.useState("ALL"),[C,v]=Y.useState(!1),[E,N]=Y.useState(1),[R,L]=Y.useState({}),[k,O]=Y.useState(!0),[P,I]=Y.useState(null),[z,U]=Y.useState(0),[H,V]=Y.useState({}),[q,ne]=Y.useState({}),[pe,Ie]=Y.useState({}),[J,xe]=Y.useState({}),[ce,ke]=Y.useState(!1),Te=new Set(s.map(G=>G.qid));Y.useEffect(()=>{i!=null&&i.defaultPaperView&&p(i.defaultPaperView)},[i==null?void 0:i.defaultPaperView]),Y.useEffect(()=>{n!=null&&n.length?n.some(G=>G.paperId===c)||u(n[0].paperId):(u(""),m(null))},[n,c,t]),Y.useEffect(()=>{if(!c)return;let G=!0;return v(!0),U(0),N(1),mt.getPaperDetail(c,t,y).then(A=>{var ie,fe,he,ee;if(!G)return;m(A);const w=`gate_omr_${t}_${c}`;let j={};try{j=JSON.parse(localStorage.getItem(w)||"{}")}catch{j={}}const ae={};for(let Z=1;Z<=65;Z++){const ue=(A.questions||[]).find(se=>se.qNum===Z),D=Z<=5?1:Z<=10?2:Z<=35?1:2;ae[Z]={qNum:Z,qType:(ue==null?void 0:ue.qType)||((ie=j[Z])==null?void 0:ie.qType)||"MCQ",marks:(ue==null?void 0:ue.marks)||((fe=j[Z])==null?void 0:fe.marks)||D,userAns:((he=j[Z])==null?void 0:he.userAns)??"",keyAns:(ue==null?void 0:ue.answer)||((ee=j[Z])==null?void 0:ee.keyAns)||""}}L(ae)}).catch(()=>{}).finally(()=>{G&&v(!1)}),()=>{G=!1}},[c,t,y]),Y.useEffect(()=>{if(!(!c||Object.keys(R).length===0))try{localStorage.setItem(`gate_omr_${t}_${c}`,JSON.stringify(R))}catch{}},[R,t,c]);const de=Y.useMemo(()=>((h==null?void 0:h.questions)||[]).find(G=>G.qNum===E)||null,[h,E]),je=R[E]||{qNum:E,qType:(de==null?void 0:de.qType)||"MCQ",marks:(de==null?void 0:de.marks)||(E<=5?1:E<=10?2:E<=35?1:2),userAns:"",keyAns:(de==null?void 0:de.answer)||""};Y.useEffect(()=>{if(!k||!c)return;let G=!0;return mt.solveAssist({qid:de==null?void 0:de.qid,userResponse:je.userAns,stem:(de==null?void 0:de.stem)||`Question ${E} from ${c}`,options:(de==null?void 0:de.options)||{},syllabusCode:de==null?void 0:de.syllabusCode,syllabusTitle:de==null?void 0:de.syllabusTitle,qType:je.qType,marks:je.marks,answer:je.keyAns||(de==null?void 0:de.answer)}).then(A=>{G&&I(A)}).catch(()=>{}),()=>{G=!1}},[E,c,k,de,je.userAns,je.keyAns,je.qType,je.marks]);const Fe=Y.useMemo(()=>{let G=0,A=0,w=0,j=0,ae=0,ie=0;const fe={};for(let ee=1;ee<=65;ee++){const Z=R[ee]||{qType:"MCQ",marks:ee<=5?1:ee<=10?2:ee<=35?1:2},ue=Gg(Z);fe[ee]=ue.status,ue.status!=="blank"&&(G+=1),Z.keyAns&&String(Z.keyAns).trim()!==""&&(j+=1,ie+=Z.marks||1),ue.status==="correct"?(A+=1,ae+=ue.delta):ue.status==="wrong"&&(w+=1,ae+=ue.delta)}const he=A+w>0?Math.round(A/(A+w)*100):0;return{attempted:G,correct:A,wrong:w,keyedCount:j,score:Number(ae.toFixed(2)),maxKeyedMarks:ie,accuracy:he,statusMap:fe}},[R]),$e=G=>{L(A=>({...A,[E]:{...je,...G}}))},at=G=>{const A=Array.isArray(je.userAns)?je.userAns:je.userAns?String(je.userAns).split(/[;,]/).filter(Boolean):[],w=A.includes(G)?A.filter(j=>j!==G):[...A,G];$e({userAns:w})},K=((h==null?void 0:h.questions)||[]).filter(G=>{if(g!=="ALL"&&G.qType!==g||S!=="ALL"&&G.difficulty!==S)return!1;if(!x.trim())return!0;const A=x.toLowerCase();return G.stem.toLowerCase().includes(A)||(G.syllabusTitle||"").toLowerCase().includes(A)||(G.syllabusCode||"").toLowerCase().includes(A)}),re=K[z]||K[0]||null,me=re?!!pe[re.qid]:!1,Ue=re?J[re.qid]:null,Xe=re?H[re.qid]:void 0,qt=async()=>{if(!re)return;const G=!pe[re.qid];if(Ie(A=>({...A,[re.qid]:G})),G){ke(!0);try{const A=await mt.solveAssist({qid:re.qid,userResponse:Xe,stem:re.stem,options:re.options,syllabusCode:re.syllabusCode,syllabusTitle:re.syllabusTitle,qType:re.qType,marks:re.marks,answer:re.answer});xe(w=>({...w,[re.qid]:A}))}catch{}finally{ke(!1)}}},St=(G,A)=>{const w=Array.isArray(H[G])?H[G]:[],j=w.includes(A)?w.filter(ae=>ae!==A):[...w,A];V(ae=>({...ae,[G]:j}))},Ct=K.filter(G=>G.section==="GA"||G.sectionGroup==="GA"),Ot=K.filter(G=>G.section!=="GA"&&G.sectionGroup!=="GA"),sn=c?`/api/papers/${encodeURIComponent(c)}/pdf?field=${encodeURIComponent(t)}#view=FitH`:"",B=(de==null?void 0:de.options)instanceof Map?Object.fromEntries(de.options.entries()):(de==null?void 0:de.options)||{};return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[a.jsxs("div",{className:"glass-card prism-edge no-print",style:{padding:"12px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[a.jsxs("span",{className:"prism-tag blue",children:[t," — ",e]}),a.jsxs("h2",{style:{margin:0,fontSize:18},children:["Papers Archive (",(n==null?void 0:n.length)||0," PDFs)"]})]}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[a.jsxs("div",{className:"prism-nav-pills",children:[a.jsxs("button",{className:`prism-pill ${d==="pdf-omr"?"active":""}`,onClick:()=>p("pdf-omr"),children:[a.jsx(tS,{size:13})," Full PDF + Confirm & Solve"]}),a.jsxs("button",{className:`prism-pill ${d==="sheet"?"active":""}`,onClick:()=>p("sheet"),children:[a.jsx(Vh,{size:13})," Parsed Sheet"]}),a.jsxs("button",{className:`prism-pill ${d==="raw"?"active":""}`,onClick:()=>p("raw"),children:[a.jsx(eS,{size:13})," .TXT"]})]}),a.jsxs("button",{className:"btn-prism-primary",style:{padding:"7px 14px",fontSize:12.5},disabled:l||!c,onClick:()=>o({field:t,mode:"past-paper",paperId:c}),children:[a.jsx(vo,{size:14})," CBT Exam"]})]})]}),a.jsx("div",{style:{display:"flex",gap:5,flexWrap:"wrap",marginTop:10,maxHeight:74,overflowY:"auto"},children:(n||[]).map(G=>a.jsx("button",{className:`prism-pill ${c===G.paperId?"active":""}`,style:{padding:"4px 10px",fontSize:11.5,border:"1px solid var(--glass-border)",background:c===G.paperId?"linear-gradient(135deg, #0071e3, #4f46e5)":"var(--glass-surface-subtle)"},onClick:()=>u(G.paperId),children:G.paperId.replace(/_/g," ")},G.paperId))})]}),d==="pdf-omr"&&a.jsxs("div",{style:{display:"flex",gap:14,alignItems:"stretch",width:"100%",height:"calc(100vh - 205px)",minHeight:560},children:[a.jsx("div",{className:"glass-card",style:{flex:1.5,minWidth:0,height:"100%",overflow:"hidden",padding:6,display:"flex",flexDirection:"column"},children:c?a.jsx("iframe",{src:sn,title:`${c} Original PDF`,style:{width:"100%",height:"100%",border:"none",borderRadius:16,background:"#ffffff"}},`${t}_${c}`):a.jsx("div",{style:{margin:"auto"},className:"prism-muted",children:"Select a paper above to view its original PDF."})}),a.jsxs("div",{className:"glass-card prism-edge",style:{width:450,maxWidth:"46%",minWidth:340,height:"100%",overflowY:"auto",padding:15,display:"flex",flexDirection:"column",gap:11},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:11},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[a.jsx("strong",{style:{fontSize:13},children:"Live GATE Scorer & Answer Confirm"}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",style:{padding:"3px 8px",fontSize:11},onClick:()=>{const G={};for(let A=1;A<=65;A++)G[A]={...R[A],userAns:""};L(G)},children:[a.jsx(hv,{size:11})," Reset"]})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:6,textAlign:"center"},children:[a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Tried"}),a.jsxs("div",{style:{fontSize:15,fontWeight:800},children:[Fe.attempted,"/65"]})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Correct"}),a.jsx("div",{style:{fontSize:15,fontWeight:800,color:"#10b981"},children:Fe.correct})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Wrong"}),a.jsx("div",{style:{fontSize:15,fontWeight:800,color:"#ef4444"},children:Fe.wrong})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Score"}),a.jsx("div",{style:{fontSize:15,fontWeight:800,color:"#0071e3"},children:Fe.score})]})]}),a.jsxs("div",{style:{fontSize:11,marginTop:5,display:"flex",justifyContent:"space-between"},className:"prism-muted",children:[a.jsxs("span",{children:["Accuracy: ",a.jsxs("strong",{children:[Fe.accuracy,"%"]})]}),a.jsxs("span",{children:["Official Keys Loaded: ",a.jsxs("strong",{children:[Fe.keyedCount,"/65"]})," (Max ",Fe.maxKeyedMarks,"m)"]})]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:12},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,marginBottom:8},children:[a.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"},children:[a.jsxs("span",{className:"prism-tag blue",children:["Q.",E," (",E<=10?"GA":t,")"]}),a.jsxs("span",{className:"prism-tag purple",children:[je.qType," • ",je.marks,"m"]}),(de==null?void 0:de.syllabusCode)&&a.jsx("span",{className:"prism-tag",children:de.syllabusCode})]}),a.jsxs("div",{style:{display:"flex",gap:5},children:[a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:E<=1,onClick:()=>N(G=>Math.max(1,G-1)),children:a.jsx(Sc,{size:13})}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:E>=65,onClick:()=>N(G=>Math.min(65,G+1)),children:a.jsx(Mc,{size:13})})]})]}),a.jsxs("div",{style:{fontSize:11,fontWeight:700,marginBottom:4,display:"flex",alignItems:"center",gap:5},className:"prism-muted",children:[a.jsx(Ii,{size:12,color:"#10b981"}),"Confirm Question Taken from Left PDF:"]}),a.jsx("div",{style:{fontSize:13,lineHeight:1.5,whiteSpace:"pre-wrap",maxHeight:145,overflowY:"auto",padding:"8px 10px",borderRadius:10,background:"var(--glass-surface)",border:"1px solid var(--glass-border)"},children:de!=null&&de.stem?de.stem:`Question ${E} (Scanned/diagram PDF — verify stem on the left PDF and enter your answer & key below).`})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:12},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[a.jsxs("strong",{style:{fontSize:12.5,display:"flex",alignItems:"center",gap:6},children:[a.jsx(ia,{size:14,color:"#0071e3"}),"How It Is Solved & Verified Answer"]}),a.jsxs("button",{type:"button",className:"prism-pill",style:{padding:"2px 8px",fontSize:11},onClick:()=>O(G=>!G),children:[k?a.jsx(J_,{size:11}):a.jsx(Hh,{size:11}),k?"Hide":"Show"]})]}),k&&a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:7,fontSize:12.5},children:[a.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[je.keyAns?a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Ii,{size:12})," Verified Answer Key: ",je.keyAns]}):a.jsx("span",{className:"prism-tag amber",children:"No Embedded Key — Enter Manually Below"}),(de==null?void 0:de.keySource)&&a.jsx("span",{className:"prism-tag",children:de.keySource})]}),((P==null?void 0:P.solutionSteps)||[]).map((G,A)=>a.jsxs("div",{style:{padding:"6px 9px",borderRadius:8,background:"var(--glass-surface)",border:"1px solid var(--glass-border)"},children:[a.jsx("div",{style:{fontWeight:700,fontSize:11.5,color:"var(--prism-accent)"},children:G.step}),a.jsx("div",{style:{fontSize:12,marginTop:2,lineHeight:1.45},children:G.detail})]},A))]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:12,display:"flex",flexDirection:"column",gap:8},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsxs("strong",{style:{fontSize:12.5},children:["Confirm Data (",je.qType==="NAT"?"NAT Numeric Input":"4 MCQ Options A–D","):"]}),a.jsxs("div",{style:{display:"flex",gap:4},children:[a.jsxs("select",{className:"prism-select",style:{width:"auto",padding:"3px 6px",fontSize:11},value:je.qType,onChange:G=>$e({qType:G.target.value,userAns:""}),children:[a.jsx("option",{value:"MCQ",children:"MCQ"}),a.jsx("option",{value:"MSQ",children:"MSQ"}),a.jsx("option",{value:"NAT",children:"NAT"})]}),a.jsxs("select",{className:"prism-select",style:{width:"auto",padding:"3px 6px",fontSize:11},value:je.marks,onChange:G=>$e({marks:Number(G.target.value)}),children:[a.jsx("option",{value:1,children:"1m"}),a.jsx("option",{value:2,children:"2m"})]})]})]}),je.qType==="NAT"?a.jsx("input",{className:"prism-input",style:{padding:"8px 10px",fontSize:13},value:je.userAns||"",onChange:G=>$e({userAns:G.target.value}),placeholder:"Enter numeric value to confirm..."}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:["A","B","C","D"].map(G=>{const A=Array.isArray(je.userAns)?je.userAns:String(je.userAns||"").split(/[;,]/).filter(Boolean),w=je.qType==="MSQ"?A.includes(G):String(je.userAns||"").toUpperCase()===G,j=String(je.keyAns||"").toUpperCase(),ae=j&&(je.qType==="MSQ"?j.split(/[;,]/).includes(G):j===G);let ie=w?"#0071e3":"var(--glass-border)",fe=w?"rgba(0, 113, 227, 0.16)":"var(--glass-surface)";return k&&w&&j?(ie=ae?"#10b981":"#ef4444",fe=ae?"rgba(16, 185, 129, 0.18)":"rgba(239, 68, 68, 0.18)"):k&&ae&&je.userAns&&(ie="#10b981",fe="rgba(16, 185, 129, 0.12)"),a.jsxs("button",{type:"button",onClick:()=>je.qType==="MSQ"?at(G):$e({userAns:w?"":G}),style:{textAlign:"left",padding:"8px 10px",borderRadius:10,border:`1.5px solid ${ie}`,background:fe,color:"var(--prism-ink)",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,fontSize:12.5},children:[a.jsxs("span",{children:[a.jsxs("strong",{children:["(",G,")"]})," ",B[G]?B[G]:`Option ${G}`]}),k&&ae&&je.userAns&&a.jsx(Ls,{size:15,color:"#10b981"}),k&&w&&j&&!ae&&a.jsx(nf,{size:15,color:"#ef4444"})]},G)})}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginTop:2},children:[a.jsx("span",{style:{fontSize:11,fontWeight:700,whiteSpace:"nowrap"},className:"prism-muted",children:"Official / Manual Key:"}),a.jsx("input",{className:"prism-input",style:{padding:"5px 8px",fontSize:12},value:je.keyAns||"",onChange:G=>$e({keyAns:G.target.value}),placeholder:"A/B/C/D or number..."})]}),(()=>{const G=Gg(je);return G.status==="correct"?a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Ls,{size:13})," Q.",E," Confirmed Correct (+",G.delta,")"]}):G.status==="wrong"?a.jsxs("span",{className:"prism-tag red",children:[a.jsx(nf,{size:13})," Q.",E," Incorrect (",Number(G.delta.toFixed(2)),")"]}):null})(),a.jsxs("button",{className:"btn-prism-primary",style:{justifyContent:"center",padding:"8px 12px",fontSize:12.5},onClick:()=>N(G=>G<65?G+1:1),children:["Confirm & Next Question (",E<65?`Q.${E+1}`:"Q.1",")"]})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,marginBottom:5},className:"prism-muted",children:"Jump to Question (1–65):"}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(8, 1fr)",gap:4},children:Array.from({length:65},(G,A)=>A+1).map(G=>{const A=Fe.statusMap[G];let w="var(--glass-surface-subtle)",j="var(--prism-ink)";return A==="correct"?(w="rgba(16, 185, 129, 0.28)",j="#10b981"):A==="wrong"?(w="rgba(239, 68, 68, 0.25)",j="#ef4444"):A==="unkeyed"&&(w="rgba(0, 113, 227, 0.22)",j="#0071e3"),a.jsx("button",{type:"button",onClick:()=>N(G),style:{padding:"4px 0",fontSize:11,fontWeight:700,borderRadius:6,border:G===E?"2px solid var(--prism-accent)":"1px solid var(--glass-border)",background:w,color:j,cursor:"pointer"},children:G},G)})})]})]})]}),d==="sheet"&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"glass-card no-print",style:{padding:14,display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[a.jsxs("div",{style:{position:"relative",minWidth:200,flex:"1 1 210px",maxWidth:300},children:[a.jsx(pv,{size:14,style:{position:"absolute",left:12,top:12,opacity:.6}}),a.jsx("input",{className:"prism-input",style:{paddingLeft:32},value:x,onChange:G=>{f(G.target.value),U(0)},placeholder:"Search stem or syllabus topic..."})]}),a.jsxs("select",{className:"prism-select",style:{width:"auto"},value:g,onChange:G=>M(G.target.value),children:[a.jsx("option",{value:"ALL",children:"All Types"}),a.jsx("option",{value:"MCQ",children:"MCQ"}),a.jsx("option",{value:"MSQ",children:"MSQ"}),a.jsx("option",{value:"NAT",children:"NAT"})]}),a.jsxs("select",{className:"prism-select",style:{width:"auto"},value:S,onChange:G=>b(G.target.value),children:[a.jsx("option",{value:"ALL",children:"All Difficulty"}),a.jsx("option",{value:"Easy",children:"Easy"}),a.jsx("option",{value:"Medium",children:"Medium"}),a.jsx("option",{value:"Hard",children:"Hard"})]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:6,fontSize:12.5,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:y,onChange:G=>_(G.target.checked)}),"Show Out-of-Syllabus"]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>window.print(),children:[a.jsx(uS,{size:14})," Print"]})]}),C?a.jsxs("div",{className:"glass-card",style:{padding:40,textAlign:"center"},children:["Loading ",c,"..."]}):a.jsxs("div",{className:`paper-split-layout ${me?"answer-open":""}`,children:[a.jsx("div",{className:"paper-left-pane",children:a.jsxs("div",{className:"paper-sheet-container",style:{padding:"26px 30px",maxWidth:"100%",fontSize:(i==null?void 0:i.paperFontSize)||15},children:[a.jsxs("div",{className:"paper-sheet-header",children:[a.jsxs("h2",{children:["GATE ",(Se=h==null?void 0:h.paper)==null?void 0:Se.year," — ",e," (",t,")"]}),a.jsxs("div",{className:"paper-sheet-meta",children:[a.jsxs("span",{children:["Paper: ",c]}),a.jsxs("span",{children:["Extraction: ",(Pe=h==null?void 0:h.paper)==null?void 0:Pe.extractionMethod]}),a.jsxs("span",{children:["Questions: ",K.length]})]})]}),Ct.length>0&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"paper-section-banner",children:"Section A: General Aptitude (GA)"}),Ct.map(G=>{const A=K.findIndex(w=>w.qid===G.qid);return a.jsx(Hg,{q:G,isActive:(re==null?void 0:re.qid)===G.qid,onSelect:()=>U(A),bookmarked:Te.has(G.qid),onToggleBookmark:r,showConfidence:(i==null?void 0:i.showConfidenceBadges)!==!1},G.qid)})]}),Ot.length>0&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"paper-section-banner",children:["Section B: ",e," (",t,")"]}),Ot.map(G=>{const A=K.findIndex(w=>w.qid===G.qid);return a.jsx(Hg,{q:G,isActive:(re==null?void 0:re.qid)===G.qid,onSelect:()=>U(A),bookmarked:Te.has(G.qid),onToggleBookmark:r,showConfidence:(i==null?void 0:i.showConfidenceBadges)!==!1},G.qid)})]})]})}),a.jsx("div",{className:"solver-pane glass-card prism-edge",style:{padding:20},children:re?a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8},children:[a.jsxs("span",{className:"prism-tag blue",children:["Q.",re.qNum," (",z+1,"/",K.length,")"]}),a.jsxs("div",{style:{display:"flex",gap:5},children:[a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:z<=0,onClick:()=>U(G=>G-1),children:[a.jsx(Sc,{size:14})," Prev"]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:z>=K.length-1,onClick:()=>U(G=>G+1),children:["Next ",a.jsx(Mc,{size:14})]})]})]}),a.jsx("div",{style:{fontSize:13.5,whiteSpace:"pre-wrap",maxHeight:160,overflowY:"auto"},children:re.stem}),re.options&&Object.keys(re.options).length>0?a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:["A","B","C","D"].map(G=>re.options[G]?a.jsxs("label",{className:"glass-subcard",style:{padding:"8px 10px",display:"flex",gap:8,cursor:"pointer"},children:[a.jsx("input",{type:re.qType==="MSQ"?"checkbox":"radio",name:`s_${re.qid}`,checked:re.qType==="MSQ"?Array.isArray(Xe)&&Xe.includes(G):Xe===G,onChange:()=>re.qType==="MSQ"?St(re.qid,G):V(A=>({...A,[re.qid]:G}))}),a.jsxs("span",{style:{fontSize:13},children:[a.jsxs("strong",{children:["(",G,")"]})," ",re.options[G]]})]},G):null)}):a.jsx("input",{className:"prism-input",value:Xe||"",onChange:G=>V(A=>({...A,[re.qid]:G.target.value})),placeholder:"Enter NAT value..."}),a.jsx("textarea",{className:"prism-textarea",rows:2,value:q[re.qid]||"",onChange:G=>ne(A=>({...A,[re.qid]:G.target.value})),placeholder:"Rough work..."}),a.jsxs("button",{className:"btn-prism-primary",style:{justifyContent:"center"},disabled:ce,onClick:qt,children:[a.jsx(cS,{size:14})," ",me?"Hide Answer":"Show Answer & Details"]}),a.jsx("div",{className:`answer-slide-drawer ${me?"open":""}`,children:Ue&&a.jsxs("div",{className:"glass-subcard",style:{padding:12,fontSize:13},children:[Ue.officialAnswer&&a.jsxs("div",{style:{marginBottom:6},children:[a.jsx("strong",{children:"Key:"})," ",Ue.officialAnswer]}),a.jsx("div",{style:{whiteSpace:"pre-wrap"},children:Ue.explanation})]})})]}):a.jsx("div",{style:{padding:20,textAlign:"center"},className:"prism-muted",children:"No parsed text questions available. Use Original PDF + Confirm & Solve view."})})]})]}),d==="raw"&&a.jsxs("div",{className:"glass-card",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:12,flexWrap:"wrap",gap:8},children:[a.jsxs("strong",{children:["Extracted Plain Text: data/extracted_fields/",t,"/",c,".txt"]}),a.jsxs("span",{className:"prism-tag",children:["Method: ",(oe=h==null?void 0:h.paper)==null?void 0:oe.extractionMethod," • ",(Le=(Je=h==null?void 0:h.paper)==null?void 0:Je.textChars)==null?void 0:Le.toLocaleString()," chars"]})]}),a.jsx("pre",{className:"paper-raw-text",children:(h==null?void 0:h.rawText)||"No extracted text available."})]})]})}function Hg({q:t,isActive:e,onSelect:n,bookmarked:i,onToggleBookmark:s,showConfidence:r=!0}){const o=t.options||{};return a.jsxs("div",{className:`paper-question-block ${e?"active-q":""}`,style:{cursor:"pointer"},onClick:n,children:[a.jsxs("div",{className:"paper-q-header",children:[a.jsxs("span",{className:"paper-q-num",children:["Q.",t.qNum," ",a.jsxs("span",{style:{fontWeight:500,fontSize:12,opacity:.75},children:["(",t.qType," • ",t.marks,"m)"]})]}),a.jsxs("div",{className:"paper-q-badges",children:[t.answer&&a.jsxs("span",{className:"paper-q-badge",style:{background:"#dcfce7",color:"#166534",borderColor:"#86efac"},children:["Key: ",t.answer]}),r&&a.jsxs("span",{className:"paper-q-badge syl",children:[a.jsx(ia,{size:10,style:{marginRight:3,verticalAlign:"middle"}}),t.syllabusCode," (",Math.round((t.mlConfidence||0)*100),"%)"]}),a.jsxs("button",{className:"paper-q-badge no-print",style:{cursor:"pointer",background:i?"#fef3c7":void 0,color:i?"#b45309":void 0},onClick:l=>{l.stopPropagation(),s&&s(t)},children:[a.jsx(av,{size:10,style:{verticalAlign:"middle",marginRight:2}}),i?"Saved":"Save"]})]})]}),a.jsx("div",{className:"paper-q-stem",children:t.stem}),Object.keys(o).length>0&&a.jsx("div",{className:"paper-options-grid",children:["A","B","C","D"].map(l=>o[l]?a.jsxs("div",{className:"paper-option-item",children:[a.jsxs("span",{className:"paper-option-label",children:["(",l,")"]}),a.jsx("span",{children:o[l]})]},l):null)})]})}function eA({blueprint:t=[]}){const[e,n]=Y.useState(11),[i,s]=Y.useState(48),[r,o]=Y.useState(null),l=e+i,c=Math.min(1e3,Math.max(120,Math.round(350+(l-28.5)/(76-28.5)*550)));let u="Below Qualifying Cutoff (~28.5 Marks)",h="Focus on PYQ Drilling & Conceptual Clarity",m="#ef4444";l>=74?(u="AIR 1 – 80",h="IISc Bengaluru / IIT Bombay / IIT Madras (Top CS)",m="#10b981"):l>=62?(u="AIR 80 – 350",h="Old IITs (IIT Delhi, Kanpur, Kharagpur, Roorkee)",m="#0071e3"):l>=50?(u="AIR 350 – 1,200",h="IIT Hyderabad, Guwahati, BHU, Top NITs",m="#6366f1"):l>=38?(u="AIR 1,200 – 4,500",h="NIT Trichy, Surathkal, Warangal / New IITs / IIITs",m="#0ea5e9"):l>=28.5&&(u="AIR 4,500 – 16,000 (GATE Qualified)",h="State Govt / NITs / PSU Shortlists (with higher score)",m="#f59e0b");const d=Math.max(14,...t.map(p=>Math.max(p.officialTargetMarks||0,p.mlPredicted2027Marks||0)));return a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12,flexWrap:"wrap",gap:8},children:[a.jsxs("h3",{style:{margin:0,display:"flex",alignItems:"center",gap:8,fontSize:17},children:[a.jsx(Y_,{size:18,color:"#0071e3"}),"GATE 2027 Weightage: Target vs ML Forecast"]}),a.jsxs("div",{style:{display:"flex",gap:10,fontSize:11.5},children:[a.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[a.jsx("span",{style:{width:10,height:10,borderRadius:3,background:"rgba(148,163,184,0.6)",display:"inline-block"}}),"Official"]}),a.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[a.jsx("span",{style:{width:10,height:10,borderRadius:3,background:"#0071e3",display:"inline-block"}}),"ML 2027"]})]})]}),a.jsx("div",{style:{width:"100%",overflowX:"auto"},children:a.jsxs("svg",{viewBox:"0 0 640 245",style:{width:"100%",height:"auto",minWidth:440},children:[[0,5,10,15].map(p=>{const y=200-p/d*170;return a.jsxs("g",{children:[a.jsx("line",{x1:"32",y1:y,x2:"625",y2:y,stroke:"rgba(148,163,184,0.25)",strokeDasharray:"3,3"}),a.jsxs("text",{x:"24",y:y+4,fontSize:"10",fill:"currentColor",opacity:"0.6",textAnchor:"end",children:[p,"m"]})]},p)}),t.map((p,y)=>{const _=42+y*41.5,x=(p.officialTargetMarks||0)/d*170,f=(p.mlPredicted2027Marks||0)/d*170,g=r===p.code;return a.jsxs("g",{onMouseEnter:()=>o(p.code),onMouseLeave:()=>o(null),style:{cursor:"pointer"},children:[a.jsx("rect",{x:_,y:200-x,width:"13",height:Math.max(2,x),rx:"3",fill:"rgba(148,163,184,0.55)"}),a.jsx("rect",{x:_+15,y:200-f,width:"13",height:Math.max(2,f),rx:"3",fill:g?"#6366f1":"#0071e3"}),a.jsx("text",{x:_+14,y:"218",fontSize:"9.5",fontWeight:g?"700":"500",fill:"currentColor",opacity:g?"1":"0.75",textAnchor:"middle",children:p.code})]},p.code)})]})}),a.jsx("div",{style:{fontSize:12.5,minHeight:20},className:"prism-muted",children:r?(()=>{const p=t.find(y=>y.code===r);return p?`${p.code} (${p.title}): Official ~${p.officialTargetMarks}m | ML 2027 Forecast: ${p.mlPredicted2027Marks}m (${p.historicalQuestions} PYQs)`:""})():"Hover any bar to compare official syllabus target vs ML 25-year Ridge forecast."})]}),a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 12px",display:"flex",alignItems:"center",gap:8,fontSize:17},children:[a.jsx(pS,{size:18,color:"#6366f1"}),"GATE 2027 Score & AIR Rank Predictor"]}),a.jsx("p",{style:{margin:"0 0 16px",fontSize:13},className:"prism-muted",children:"Simulate your target GA + CS marks to estimate your normalized GATE Score (/1000) and All-India Rank admission tier."}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:14},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:4},children:[a.jsx("span",{children:"General Aptitude (GA) Target"}),a.jsxs("strong",{children:[e," / 15 Marks"]})]}),a.jsx("input",{type:"range",min:"0",max:"15",step:"0.5",value:e,onChange:p=>n(Number(p.target.value)),style:{width:"100%",accentColor:"#0071e3"}})]}),a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:4},children:[a.jsx("span",{children:"CS Core + Engg. Math Target"}),a.jsxs("strong",{children:[i," / 85 Marks"]})]}),a.jsx("input",{type:"range",min:"0",max:"85",step:"0.5",value:i,onChange:p=>s(Number(p.target.value)),style:{width:"100%",accentColor:"#6366f1"}})]})]}),a.jsxs("div",{className:"glass-subcard",style:{marginTop:18,padding:16,display:"flex",flexDirection:"column",gap:8},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8},children:[a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Projected Raw Marks"}),a.jsxs("div",{style:{fontSize:26,fontWeight:800,color:m},children:[l.toFixed(1)," ",a.jsx("span",{style:{fontSize:14,opacity:.7},children:"/ 100"})]})]}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Est. GATE Score"}),a.jsxs("div",{style:{fontSize:26,fontWeight:800},children:[c," ",a.jsx("span",{style:{fontSize:13,opacity:.7},children:"/ 1000"})]})]})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginTop:4},children:[a.jsx(rv,{size:16,color:m}),a.jsx("strong",{style:{fontSize:14,color:m},children:u})]}),a.jsxs("div",{style:{fontSize:12.5},className:"prism-muted",children:[a.jsx(_S,{size:13,style:{verticalAlign:"middle",marginRight:5}}),h]})]})]})]})}function tA({activeField:t="CS",fieldName:e="Computer Science & IT",mlMetrics:n,verificationReport:i,onRetrained:s}){var C,v,E,N,R,L,k,O,P,I,z;const[r,o]=Y.useState("Consider a 4-way set-associative cache of size 64 KB with 64-byte blocks and 32-bit physical addresses. Find the number of tag bits."),[l,c]=Y.useState(null),[u,h]=Y.useState(!1),[m,d]=Y.useState(!1),p=async()=>{if(r.trim()){h(!0);try{const U=await mt.classifyQuestion(r);c(U)}catch(U){c({error:U.message})}finally{h(!1)}}},y=async()=>{d(!0);try{await mt.retrainMl(),await s()}finally{d(!1)}},_=n==null?void 0:n.evaluation,x=n==null?void 0:n.split40_60,f=n==null?void 0:n.marksModel,g=n==null?void 0:n.trainingStats,M=(n==null?void 0:n.classes)||[],S=(_==null?void 0:_.confusionMatrix)||[],b=Math.max(1,...S.flat());return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsxs("div",{className:"glass-card prism-edge",style:{padding:26},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:14},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag purple",children:[a.jsx(ef,{size:14})," Trained on 25 Years of GATE CS PDFs (Converted to Text)"]}),a.jsxs("h1",{style:{margin:"10px 0 6px",fontSize:25},children:["[",t,"] ",e," — ML Prediction Suite & Pattern Analyzer"]}),(n==null?void 0:n.pattern)&&a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:8},children:[a.jsxs("span",{className:"prism-tag blue",children:["Exam Pattern: ",n.pattern.gaQuestionsPerPaper," GA + ",n.pattern.coreQuestionsPerPaper," Core = 100 Marks"]}),a.jsxs("span",{className:"prism-tag green",children:["MCQ: ",n.pattern.mcqPct,"%"]}),a.jsxs("span",{className:"prism-tag purple",children:["NAT: ",n.pattern.natPct,"%"]}),a.jsxs("span",{className:"prism-tag amber",children:["MSQ: ",n.pattern.msqPct,"%"]}),(n==null?void 0:n.branchClassifier)&&a.jsxs("span",{className:"prism-tag",children:["35-Field Branch Classifier CV: ",(n.branchClassifier.accuracy*100).toFixed(1),"%"]})]}),a.jsxs("p",{style:{margin:0,fontSize:13.5,maxWidth:820},className:"prism-muted",children:[a.jsx("strong",{children:"Architecture:"})," ",(n==null?void 0:n.architecture)||"TF-IDF + Balanced-NB + Class-Weighted LogReg + CosineCentroid + Ridge Trend"]})]}),a.jsxs("button",{className:"btn-prism-glass",disabled:m,onClick:y,children:[a.jsx(fv,{size:15}),m?"Retraining on Corpus...":"Retrain All 3 ML Models"]})]}),a.jsxs("div",{className:"prism-grid-4",style:{marginTop:18},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Model 1: Topic CV Accuracy"}),a.jsx("div",{style:{fontSize:28,fontWeight:800,color:"#0071e3"},children:_?`${(_.accuracy*100).toFixed(2)}%`:"—"}),a.jsxs("div",{style:{fontSize:12,color:"#10b981",fontWeight:600},children:["Macro-F1: ",_?`${(_.macroF1*100).toFixed(2)}%`:"—"]}),x&&a.jsxs("div",{style:{fontSize:11.5,marginTop:4,color:"#38bdf8",fontWeight:600},children:["40/60 Split Acc: ",(x.accuracy*100).toFixed(2),"% (",x.trainSamples,"tr / ",x.testSamples,"te)"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Model 2: Marks (1m vs 2m) CV"}),a.jsx("div",{style:{fontSize:28,fontWeight:800,color:"#6366f1"},children:f!=null&&f.cvAccuracy?`${(f.cvAccuracy*100).toFixed(2)}%`:"—"}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:["Trained on ",(f==null?void 0:f.samples)??0," digital Qs"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Training Corpus"}),a.jsx("div",{style:{fontSize:28,fontWeight:800},children:(g==null?void 0:g.totalCorpusQuestions)??"—"}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(g==null?void 0:g.highConfidenceTrainingSamples)??0," labeled + ",(g==null?void 0:g.syllabusAnchorSamples)??0," anchors"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"TF-IDF Vocabulary"}),a.jsx("div",{style:{fontSize:28,fontWeight:800},children:((C=g==null?void 0:g.vocabSize)==null?void 0:C.toLocaleString())??"—"}),a.jsxs("div",{style:{fontSize:12,color:"#ef4444",fontWeight:600},children:[(g==null?void 0:g.outOfSyllabusFiltered)??0," out-of-syllabus rejected"]})]})]})]}),a.jsx(eA,{blueprint:(n==null?void 0:n.blueprint2027)||[]}),i&&a.jsxs("div",{className:"glass-card prism-edge",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 8px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(Ii,{size:18,color:"#10b981"}),"3-Pass Answer Key & ML Prediction Audit (",i.totalKeyedQuestions," Keyed Questions / ",i.keyedPapersCount," Papers)"]}),a.jsxs("div",{className:"prism-grid-3",style:{marginTop:12},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Pass 1: Key & Marking Integrity"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800,color:"#10b981",marginTop:4},children:[(v=i.pass1_keyAndMarkingIntegrity)==null?void 0:v.ratePct,"%"]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(E=i.pass1_keyAndMarkingIntegrity)==null?void 0:E.passed," / ",(N=i.pass1_keyAndMarkingIntegrity)==null?void 0:N.total," verified"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Pass 2: MCQ Option Alignment"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800,color:"#0071e3",marginTop:4},children:[(R=i.pass2_optionAndPaperAlignment)==null?void 0:R.ratePct,"%"]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(L=i.pass2_optionAndPaperAlignment)==null?void 0:L.passed," / ",(k=i.pass2_optionAndPaperAlignment)==null?void 0:k.total," options matched"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Pass 3: ML Syllabus Consistency"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800,color:"#6366f1",marginTop:4},children:[(O=i.pass3_mlSyllabusAlignment)==null?void 0:O.ratePct,"%"]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(P=i.pass3_mlSyllabusAlignment)==null?void 0:P.passed," / ",(I=i.pass3_mlSyllabusAlignment)==null?void 0:I.total," aligned"]})]})]})]}),((z=n==null?void 0:n.algorithmBenchmarks)==null?void 0:z.length)>0&&a.jsxs("div",{className:"glass-card prism-edge",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 6px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(ef,{size:18,color:"#6366f1"}),"Multi-Algorithm 5-Fold Cross-Validation Leaderboard (",t,")"]}),a.jsx("p",{style:{margin:"0 0 12px",fontSize:13},className:"prism-muted",children:"Long-run benchmark comparing 5 distinct ML architectures + Stacked Meta-Ensemble on the same stratified folds."}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Rank"}),a.jsx("th",{children:"ML Algorithm"}),a.jsx("th",{children:"5-Fold CV Accuracy"}),a.jsx("th",{children:"Macro-F1 Score"}),a.jsx("th",{children:"Training Time"})]})}),a.jsx("tbody",{children:n.algorithmBenchmarks.map((U,H)=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsxs("strong",{children:["#",H+1]})}),a.jsxs("td",{children:[a.jsx("strong",{children:U.algorithm}),H===0&&a.jsx("span",{className:"prism-tag green",style:{marginLeft:8},children:"Best"})]}),a.jsx("td",{children:a.jsxs("strong",{children:[(U.accuracy*100).toFixed(2),"%"]})}),a.jsxs("td",{children:[(U.macroF1*100).toFixed(2),"%"]}),a.jsxs("td",{children:[U.cvSeconds,"s"]})]},U.algorithm))})]})})]}),a.jsxs("div",{className:"glass-card prism-edge",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8},children:[a.jsx(ia,{size:18,color:"#0071e3"}),a.jsx("h2",{style:{margin:0,fontSize:20},children:"Live GATE 2027 Syllabus Boundary, Topic & Marks Predictor"})]}),a.jsx("p",{style:{margin:"0 0 12px",fontSize:13.5},className:"prism-muted",children:"Paste any question below to predict its GATE 2027 syllabus section, expected marks tier (1m vs 2m), and verify whether it passes the strict Out-of-Syllabus Gate."}),a.jsx("textarea",{className:"prism-textarea",rows:3,value:r,onChange:U=>o(U.target.value)}),a.jsxs("div",{style:{display:"flex",gap:10,marginTop:10,flexWrap:"wrap"},children:[a.jsxs("button",{className:"btn-prism-primary",disabled:u,onClick:p,children:[a.jsx(Gh,{size:16}),u?"Predicting...":"Predict Topic, Marks & Syllabus Gate"]}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o("Compute the cyclomatic complexity of a control flow graph in software engineering testing using COCOMO."),children:"Test Out-of-Syllabus Example"}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o("Find the conflict serializability precedence graph and B+ tree order for a relational database transaction."),children:"Test DBMS Example"})]}),l&&!l.error&&a.jsxs("div",{className:"glass-subcard",style:{marginTop:16,padding:18,borderColor:l.inSyllabus?"rgba(16,185,129,0.45)":"rgba(239,68,68,0.45)"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[l.inSyllabus?a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Ii,{size:14})," IN GATE 2027 SYLLABUS"]}):a.jsxs("span",{className:"prism-tag red",children:[a.jsx(Wh,{size:14})," OUT OF GATE 2027 SYLLABUS — BLOCKED"]}),a.jsxs("strong",{style:{fontSize:16},children:[l.predictedCode,": ",l.predictedTitle]}),a.jsxs("span",{className:"prism-tag blue",children:["Confidence: ",(l.confidence*100).toFixed(1),"%"]}),l.predictedMarks&&a.jsxs("span",{className:"prism-tag amber",children:[a.jsx(iS,{size:13})," Est. ",l.predictedMarks,"-Mark Tier"]})]}),l.outOfSyllabusReason&&a.jsxs("div",{style:{marginTop:8,color:"#ef4444",fontSize:13.5,fontWeight:600},children:["Boundary Gate Reason: ",l.outOfSyllabusReason]}),a.jsx("div",{style:{display:"flex",gap:10,marginTop:10,flexWrap:"wrap"},children:(l.top3||[]).map(U=>a.jsxs("span",{className:"prism-tag",children:[U.code," (",U.title,"): ",(U.probability*100).toFixed(1),"%"]},U.code))})]})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 12px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(G_,{size:18,color:"#0071e3"}),"GATE 2027 Predicted Blueprint (Ridge Trend)"]}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Section"}),a.jsx("th",{children:"Hist Qs"}),a.jsx("th",{children:"Recent (22–26)"}),a.jsx("th",{children:"ML 2027 Marks"})]})}),a.jsx("tbody",{children:((n==null?void 0:n.blueprint2027)||[]).map(U=>a.jsxs("tr",{children:[a.jsxs("td",{children:[a.jsx("strong",{children:U.code})," ",U.title]}),a.jsx("td",{children:U.historicalQuestions}),a.jsxs("td",{children:[U.recent2022_2026Marks,"m"]}),a.jsx("td",{children:a.jsxs("span",{className:"prism-tag purple",children:[U.mlPredicted2027Marks,"m"]})})]},U.code))})]})})]}),a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 12px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(Ls,{size:18,color:"#10b981"}),"Per-Section Precision / Recall / F1 (5-Fold CV)"]}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Class"}),a.jsx("th",{children:"Support"}),a.jsx("th",{children:"Precision"}),a.jsx("th",{children:"Recall"}),a.jsx("th",{children:"F1"})]})}),a.jsx("tbody",{children:((_==null?void 0:_.perClass)||[]).map(U=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsx("strong",{children:U.code})}),a.jsx("td",{children:U.support}),a.jsxs("td",{children:[(U.precision*100).toFixed(1),"%"]}),a.jsxs("td",{children:[(U.recall*100).toFixed(1),"%"]}),a.jsx("td",{children:a.jsxs("strong",{children:[(U.f1*100).toFixed(1),"%"]})})]},U.code))})]})})]})]}),S.length>0&&a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsx("h3",{style:{margin:"0 0 12px"},children:"14 × 14 Syllabus Confusion Matrix (Out-of-Fold CV)"}),a.jsx("div",{style:{overflowX:"auto"},children:a.jsxs("table",{style:{borderCollapse:"collapse",fontSize:11.5,width:"100%"},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{style:{padding:6,textAlign:"left"},children:"True \\ Pred"}),M.map(U=>a.jsx("th",{style:{padding:6,textAlign:"center"},children:U},U))]})}),a.jsx("tbody",{children:S.map((U,H)=>a.jsxs("tr",{children:[a.jsx("td",{style:{padding:6,fontWeight:700},children:M[H]}),U.map((V,q)=>{const ne=V/b,pe=H===q,Ie=pe?`rgba(16, 185, 129, ${.14+ne*.72})`:V>0?`rgba(239, 68, 68, ${.14+ne*.52})`:"transparent";return a.jsx("td",{style:{padding:6,textAlign:"center",background:Ie,border:"1px solid rgba(148,163,184,0.22)",fontWeight:pe?700:400},children:V},q)})]},M[H]))})]})})]})]})}const nA=[{code:"CS-1",title:"Discrete Math & Probability",formulas:["Euler Planar Formula: V - E + F = 2 (connected planar graph); E <= 3V - 6","Bayes Theorem: P(A|B) = P(B|A)P(A) / P(B); Variance Var(X) = E[X²] - (E[X])²","Poisson: P(X=k) = (e^-λ λ^k)/k!, Mean = Var = λ; Exponential Mean = 1/λ","Eigenvalues of f(A): f(λ); det(A) = Π λ_i; trace(A) = Σ λ_i"]},{code:"CS-2",title:"Digital Logic & IEEE 754",formulas:["n-bit 2's Complement Range: -2^(n-1) to +(2^(n-1) - 1)","Boolean: A + A'B = A + B; (A+B)(A+C) = A + BC; De Morgan: (AB)' = A' + B'","IEEE-754 Single (32-bit): 1 Sign + 8 Exp (bias 127) + 23 Mantissa: (-1)^S × 1.M × 2^(E-127)","Mod-N Ripple Counter needs ceil(log2(N)) flip-flops"]},{code:"CS-3",title:"COA: Cache & Pipelining",formulas:["Address = [Tag | Index | Block Offset]; Offset = log2(Block Size), Index = log2(#Sets)","k-stage Pipeline Speedup S = (k · n) / (k + n - 1) -> k as n -> ∞","Effective CPI = Base CPI + Stall Cycles/Inst; AMAT = Hit Time + Miss Rate × Miss Penalty","DMA Cycle Stealing vs Burst Mode: Data transfer rate = Bus Width / Bus Cycle"]},{code:"CS-4 / CS-5",title:"DS, Algorithms & Recurrences",formulas:["Master Theorem: T(n) = aT(n/b) + Θ(n^d): compare log_b(a) vs d","Binary Tree: Leaf nodes n0 = n2 + 1; Max nodes at height h = 2^(h+1) - 1","Sorting Worst Case: Merge/Heap = Θ(n log n); Quick/Insertion = Θ(n²)","Dijkstra (Min-Heap): O((V+E) log V); Bellman-Ford: O(VE); Floyd-Warshall: O(V³)"]},{code:"CS-6 / CS-7",title:"TOC & Compiler Design",formulas:["Closure: Regular closed under Union, Concat, Kleene*, Complement, Intersection, Reversal","CFL NOT closed under Intersection and Complement (DCFL closed under Complement)","Parser Power: LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)","LL(1) requires no Left Recursion, Left Factored, disjoint FIRST/FOLLOW sets"]},{code:"CS-8",title:"Operating Systems",formulas:["Turnaround = Completion - Arrival; Waiting = Turnaround - Burst","Effective Memory Access Time (TLB): EMAT = α(t_TLB + t_mem) + (1-α)(t_TLB + 2·t_mem)","Page Fault EMAT = (1-p)·t_mem + p·t_pagefault; Multi-level page table reduces memory","Deadlock Avoidance (Banker's): Safe sequence exists => No deadlock"]},{code:"CS-9",title:"Databases & Transactions",formulas:["BCNF: For every X -> Y (non-trivial), X must be a Superkey","3NF: X -> Y either X is Superkey OR Y is a Prime Attribute","Conflict Serializability: Precedence graph must be acyclic (DAG)","B+ Tree Order p: Max pointers = p, Max keys = p-1; Leaf has data pointers + next pointer"]},{code:"CS-10",title:"Computer Networks",formulas:["Transmission Delay Tt = L / BW; Propagation Delay Tp = d / v; Efficiency (Stop&Wait) = 1 / (1 + 2a), a = Tp/Tt","Go-Back-N max window = 2^k - 1; Selective Repeat max window = 2^(k-1)","IPv4 Fragmentation: Fragment Offset is in units of 8 bytes; Payload must be multiple of 8","TCP Throughput <= W_max / RTT; Slow Start doubles cwnd per RTT until ssthresh"]}],ka=[{id:"BLZ-1",code:"CS-3",stem:"A direct-mapped cache has 256 KB capacity with 64-byte block size. For a 32-bit physical address, how many bits are used for the TAG?",options:{A:"14",B:"16",C:"18",D:"12"},ans:"A",exp:"256 KB / 64 B = 4096 blocks => Index = 12 bits. Offset = log2(64) = 6 bits. Tag = 32 - 12 - 6 = 14 bits."},{id:"BLZ-2",code:"CS-8",stem:"If TLB hit ratio is 90%, TLB access time is 10 ns, and main memory access time is 100 ns (single-level paging), what is the Effective Memory Access Time (ns)?",options:{A:"110 ns",B:"120 ns",C:"130 ns",D:"140 ns"},ans:"B",exp:"EMAT = 0.9*(10 + 100) + 0.1*(10 + 200) = 99 + 21 = 120 ns."},{id:"BLZ-3",code:"CS-9",stem:"Which normal form eliminates all partial functional dependencies of non-prime attributes on candidate keys, while still permitting transitive dependencies?",options:{A:"1NF",B:"2NF",C:"3NF",D:"BCNF"},ans:"B",exp:"2NF eliminates partial dependencies; 3NF eliminates transitive dependencies."},{id:"BLZ-4",code:"CS-10",stem:"In Selective Repeat ARQ with 4-bit sequence numbers, what is the maximum sender window size?",options:{A:"15",B:"16",C:"8",D:"7"},ans:"C",exp:"Selective Repeat max window = 2^(k-1) = 2^(4-1) = 8."},{id:"BLZ-5",code:"GA-3",stem:"In a knock-out tournament with 128 players and no ties, how many total matches are needed to determine the champion?",options:{A:"128",B:"127",C:"64",D:"63"},ans:"B",exp:"Each match eliminates 1 player; 127 eliminations require 127 matches."}];function iA({bookmarks:t=[],onRemoveBookmark:e,onClearBookmarks:n}){const[i,s]=Y.useState("formulas"),[r,o]=Y.useState(0),[l,c]=Y.useState({}),u=ka[r],h=l[u.id],m=ka.filter(d=>l[d.id]===d.ans).length;return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsx("div",{className:"glass-card prism-edge",style:{padding:24},children:a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag purple",children:[a.jsx(Xh,{size:14})," High-Yield Revision Suite"]}),a.jsx("h1",{style:{margin:"8px 0 4px",fontSize:25},children:"Formula Vault, 5-Min Quick Blitz & Saved Bookmarks"}),a.jsx("p",{style:{margin:0,fontSize:13.5},className:"prism-muted",children:"Rapidly revise GATE 2027 formulas, drill 60-second conceptual questions, and review your bookmarked PYQs."})]}),a.jsxs("div",{className:"prism-nav-pills",children:[a.jsxs("button",{className:`prism-pill ${i==="formulas"?"active":""}`,onClick:()=>s("formulas"),children:[a.jsx(X_,{size:14})," Formula Vault (8)"]}),a.jsxs("button",{className:`prism-pill ${i==="blitz"?"active":""}`,onClick:()=>s("blitz"),children:[a.jsx(nS,{size:14})," Quick Blitz (5 Qs)"]}),a.jsxs("button",{className:`prism-pill ${i==="bookmarks"?"active":""}`,onClick:()=>s("bookmarks"),children:[a.jsx(av,{size:14})," Bookmarks (",t.length,")"]})]})]})}),i==="formulas"&&a.jsx("div",{className:"prism-grid-2",children:nA.map(d=>a.jsxs("div",{className:"glass-card glass-card-hover",style:{padding:20},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:10},children:[a.jsx("span",{className:"prism-tag blue",children:d.code}),a.jsx("h3",{style:{margin:0,fontSize:17},children:d.title})]}),a.jsx("ul",{style:{margin:0,paddingLeft:18,display:"flex",flexDirection:"column",gap:8,fontSize:13.5,lineHeight:1.5},children:d.formulas.map((p,y)=>a.jsx("li",{children:p},y))})]},d.code))}),i==="blitz"&&a.jsxs("div",{className:"glass-card prism-edge",style:{padding:26,maxWidth:820,margin:"0 auto",width:"100%"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[a.jsxs("span",{className:"prism-tag blue",children:["Question ",r+1," / ",ka.length]}),a.jsx("span",{className:"prism-tag purple",children:u.code})]}),a.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center"},children:[a.jsxs("span",{className:"prism-tag green",children:["Score: ",m," / ",ka.length]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>{c({}),o(0)},children:[a.jsx(hv,{size:13})," Reset"]})]})]}),a.jsx("p",{style:{fontSize:16,fontWeight:600,lineHeight:1.55,margin:"0 0 16px"},children:u.stem}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:["A","B","C","D"].map(d=>{const p=h===d,y=u.ans===d;let _="var(--glass-surface-subtle)",x="var(--glass-border)";return h&&(y?(_="rgba(16, 185, 129, 0.18)",x="#10b981"):p&&(_="rgba(239, 68, 68, 0.18)",x="#ef4444")),a.jsxs("button",{onClick:()=>c(f=>({...f,[u.id]:d})),style:{textAlign:"left",padding:"12px 16px",borderRadius:14,border:`1.5px solid ${x}`,background:_,color:"var(--prism-ink)",fontSize:14.5,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsxs("span",{children:[a.jsxs("strong",{children:["(",d,")"]})," ",u.options[d]]}),h&&y&&a.jsx(Ls,{size:18,color:"#10b981"}),h&&p&&!y&&a.jsx(nf,{size:18,color:"#ef4444"})]},d)})}),h&&a.jsxs("div",{className:"glass-subcard",style:{marginTop:16,padding:14,fontSize:13.5},children:[a.jsx("strong",{children:"Explanation:"})," ",u.exp]}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginTop:18},children:[a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:r===0,onClick:()=>o(d=>d-1),children:"Previous"}),a.jsx("button",{className:"btn-prism-primary",style:{padding:"7px 16px",fontSize:13},disabled:r===ka.length-1,onClick:()=>o(d=>d+1),children:"Next Question"})]})]}),i==="bookmarks"&&a.jsxs("div",{className:"glass-card",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("h3",{style:{margin:0},children:["Saved Revision Bookmarks (",t.length,")"]}),t.length>0&&a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:n,children:[a.jsx(yS,{size:13})," Clear All"]})]}),t.length===0?a.jsxs("p",{className:"prism-muted",children:["No questions bookmarked yet. Open the ",a.jsx("strong",{children:"25-Year Papers"})," tab and click the Bookmark icon on any tricky question to save it here for final revision."]}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:t.map(d=>a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:10,marginBottom:6},children:[a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[a.jsxs("span",{className:"prism-tag blue",children:[d.paperId," Q.",d.qNum]}),a.jsxs("span",{className:"prism-tag purple",children:[d.syllabusCode,": ",d.syllabusTitle]})]}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>e(d.qid),children:"Remove"})]}),a.jsx("div",{style:{fontSize:14,whiteSpace:"pre-wrap"},children:d.stem})]},d.qid))})]})]})}function Nl(t){const e=Math.max(0,Math.floor(t||0)),n=Math.floor(e/3600),i=Math.floor(e%3600/60),s=e%60;return n>0?`${n}h ${i}m ${s}s`:i>0?`${i}m ${s}s`:`${s}s`}function sA(t){const e=Math.max(0,Math.floor(t||0)),n=Math.floor(e/3600),i=Math.floor(e%3600/60);return n>0?`${n}h ${i}m`:i>0?`${i}m`:e>0?`${e}s`:""}function Vg(t){return t?new Date(t).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"—"}function rA({calendarData:t,sessionStartTime:e,elapsedSeconds:n,activeField:i,onRefresh:s}){var S;const[r,o]=Y.useState(()=>new Date),[l,c]=Y.useState(()=>{const b=new Date;return`${b.getFullYear()}-${String(b.getMonth()+1).padStart(2,"0")}-${String(b.getDate()).padStart(2,"0")}`}),[u,h]=Y.useState(()=>new Date);Y.useEffect(()=>{const b=setInterval(()=>h(new Date),1e3);return()=>clearInterval(b)},[]),Y.useEffect(()=>{s&&s()},[]);const m=Y.useMemo(()=>{const b=new Map;for(const C of(t==null?void 0:t.days)||[])b.set(C.dateKey,C);return b},[t]),d=r.getFullYear(),p=r.getMonth(),y=r.toLocaleDateString([],{month:"long",year:"numeric"}),_=new Date(d,p,1).getDay(),x=new Date(d,p+1,0).getDate(),f=Y.useMemo(()=>((t==null?void 0:t.days)||[]).reduce((b,C)=>b+(C.totalSeconds||0),0),[t]),g=m.get(l),M=[];for(let b=0;b<_;b++)M.push(null);for(let b=1;b<=x;b++)M.push(b);return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsxs("div",{className:"glass-card prism-edge",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:14},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag blue",children:[a.jsx(jh,{size:14})," Live App Clock & Study Time Tracker"]}),a.jsx("h1",{style:{margin:"8px 0 4px",fontSize:25},children:"Study Calendar & Session Activity Log"}),a.jsx("p",{style:{margin:0,fontSize:13.5},className:"prism-muted",children:"Automatically logs when you start and close the app, writing daily study time into your persistent calendar."})]}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Current Wall Clock"}),a.jsx("div",{style:{fontSize:24,fontWeight:800,fontFamily:"monospace"},children:u.toLocaleTimeString()})]})]}),a.jsxs("div",{className:"prism-grid-4",style:{marginTop:18},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"App Started At"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,color:"#0071e3",marginTop:4},children:e?e.toLocaleTimeString():"—"}),a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:e?e.toLocaleDateString():""})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Current Session Time"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,color:"#10b981",fontFamily:"monospace",marginTop:4},children:Nl(n)}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["Active Field: ",i]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Total Logged Study Time"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,color:"#6366f1",marginTop:4},children:Nl(f)}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["Across ",((t==null?void 0:t.days)||[]).length," active day(s)"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Recorded Sessions"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,marginTop:4},children:((t==null?void 0:t.recentSessions)||[]).length}),a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Auto-saved on close"})]})]})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("h3",{style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[a.jsx(Bh,{size:18,color:"#0071e3"})," ",y]}),a.jsxs("div",{style:{display:"flex",gap:6},children:[a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o(new Date(d,p-1,1)),children:a.jsx(Sc,{size:14})}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o(new Date),children:"Today"}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o(new Date(d,p+1,1)),children:a.jsx(Mc,{size:14})})]})]}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(7, 1fr)",gap:6,textAlign:"center",fontSize:11.5,fontWeight:700,marginBottom:6},className:"prism-muted",children:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(b=>a.jsx("div",{children:b},b))}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(7, 1fr)",gap:6},children:M.map((b,C)=>{if(!b)return a.jsx("div",{},`empty-${C}`);const v=`${d}-${String(p+1).padStart(2,"0")}-${String(b).padStart(2,"0")}`,E=m.get(v),N=(E==null?void 0:E.totalSeconds)||0,R=l===v,L=Math.min(.45,N/7200);return a.jsxs("button",{onClick:()=>c(v),style:{minHeight:56,padding:6,borderRadius:12,border:R?"2px solid var(--prism-accent)":"1px solid var(--glass-border)",background:N>0?`rgba(16, 185, 129, ${.12+L})`:"var(--glass-surface-subtle)",color:"var(--prism-ink)",cursor:"pointer",display:"flex",flexDirection:"column",justifyContent:"space-between",alignItems:"flex-start"},children:[a.jsx("span",{style:{fontSize:12.5,fontWeight:700},children:b}),N>0&&a.jsx("span",{style:{fontSize:10.5,fontWeight:700,color:"#10b981"},children:sA(N)})]},v)})})]}),a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("h3",{style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[a.jsx(cv,{size:18,color:"#6366f1"})," Sessions on ",l]}),a.jsxs("span",{className:"prism-tag green",children:[a.jsx(xS,{size:13})," Total: ",Nl((g==null?void 0:g.totalSeconds)||0)]})]}),(S=g==null?void 0:g.sessions)!=null&&S.length?a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10,maxHeight:360,overflowY:"auto"},children:g.sessions.map(b=>a.jsxs("div",{className:"glass-subcard",style:{padding:"10px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{fontSize:13.5,fontWeight:700},children:[Vg(b.startedAt)," → ",b.status==="active"?"Active Now":Vg(b.endedAt)]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:["Field: ",a.jsx("strong",{children:b.field})," • Status: ",b.status]})]}),a.jsx("span",{className:"prism-tag blue",children:Nl(b.durationSeconds)})]},b.sessionId))}):a.jsxs("p",{className:"prism-muted",children:["No app sessions recorded for ",l,"."]})]})]})]})}function aA({onClose:t}){const[e,n]=Y.useState("0"),[i,s]=Y.useState(""),[r,o]=Y.useState(0),[l,c]=Y.useState(!0),[u,h]=Y.useState(null),[m,d]=Y.useState(null),[p,y]=Y.useState(!1),_=R=>l?R*Math.PI/180:R,x=R=>l?R*180/Math.PI:R,f=R=>{const L=Math.floor(R);if(L<0||L>170)return NaN;let k=1;for(let O=2;O<=L;O++)k*=O;return k},g=R=>Number.isFinite(R)?String(Number(R.toPrecision(12))):"Error",M=R=>{if(p||e==="0"||e==="Error")n(R==="."?"0.":R),y(!1);else{if(R==="."&&e.includes("."))return;n(e+R)}},S=(R,L)=>{const k=parseFloat(e);if(Number.isNaN(k))return;const O=L(k);s(`${R}(${e})`),n(g(O)),y(!0)},b=R=>{const L=parseFloat(e);if(!Number.isNaN(L)){if(u&&m!==null&&!p){const k=C(m,L,u);d(k),n(g(k)),s(`${g(k)} ${R}`)}else d(L),s(`${e} ${R}`);h(R),y(!0)}},C=(R,L,k)=>{switch(k){case"+":return R+L;case"-":return R-L;case"*":return R*L;case"/":return L===0?NaN:R/L;case"^":return Math.pow(R,L);case"mod":return R%L;case"yroot":return Math.pow(R,1/L);default:return L}},v=()=>{if(!u||m===null)return;const R=parseFloat(e),L=C(m,R,u);s(`${m} ${u} ${R} =`),n(g(L)),d(null),h(null),y(!0)},E=()=>{n("0"),s(""),h(null),d(null),y(!1)},N=(R="#f8fafc",L="#111827")=>({padding:"6px 4px",fontSize:12,fontWeight:700,border:"1px solid #cbd5e1",borderRadius:3,background:R,color:L,cursor:"pointer"});return a.jsxs("div",{style:{position:"fixed",top:96,right:280,width:390,background:"#e5e7eb",border:"2px solid #2b77b5",borderRadius:6,boxShadow:"0 18px 42px rgba(0,0,0,0.32)",zIndex:280,fontFamily:"Arial, sans-serif"},children:[a.jsxs("div",{style:{background:"#2b77b5",color:"#fff",padding:"7px 12px",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:13,fontWeight:700},children:[a.jsx("span",{children:"Scientific Calculator (GATE Official)"}),a.jsx("button",{onClick:t,style:{background:"transparent",border:"none",color:"#fff",cursor:"pointer",display:"grid",placeItems:"center"},children:a.jsx(gv,{size:16})})]}),a.jsxs("div",{style:{padding:10},children:[a.jsxs("div",{style:{background:"#fff",border:"1px solid #9ca3af",padding:"6px 10px",marginBottom:8,borderRadius:3,textAlign:"right"},children:[a.jsxs("div",{style:{fontSize:11,color:"#64748b",minHeight:15,fontFamily:"monospace"},children:[i," ",r!==0?`[M=${g(r)}]`:""]}),a.jsx("div",{style:{fontSize:20,fontWeight:700,fontFamily:"monospace",color:"#0f172a"},children:e})]}),a.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8,alignItems:"center",fontSize:12},children:[a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:4,cursor:"pointer"},children:[a.jsx("input",{type:"radio",checked:l,onChange:()=>c(!0)})," Deg"]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:4,cursor:"pointer"},children:[a.jsx("input",{type:"radio",checked:!l,onChange:()=>c(!1)})," Rad"]}),a.jsxs("div",{style:{marginLeft:"auto",display:"flex",gap:4},children:[a.jsx("button",{style:N("#fef2f2","#b91c1c"),onClick:()=>o(0),children:"MC"}),a.jsx("button",{style:N(),onClick:()=>{n(g(r)),y(!0)},children:"MR"}),a.jsx("button",{style:N(),onClick:()=>o(parseFloat(e)||0),children:"MS"}),a.jsx("button",{style:N(),onClick:()=>o(R=>R+(parseFloat(e)||0)),children:"M+"}),a.jsx("button",{style:N(),onClick:()=>o(R=>R-(parseFloat(e)||0)),children:"M-"})]})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(6, 1fr)",gap:5},children:[a.jsx("button",{style:N(),onClick:()=>S("sin",R=>Math.sin(_(R))),children:"sin"}),a.jsx("button",{style:N(),onClick:()=>S("cos",R=>Math.cos(_(R))),children:"cos"}),a.jsx("button",{style:N(),onClick:()=>S("tan",R=>Math.tan(_(R))),children:"tan"}),a.jsx("button",{style:N(),onClick:()=>S("ln",Math.log),children:"ln"}),a.jsx("button",{style:N(),onClick:()=>S("log",Math.log10),children:"log"}),a.jsx("button",{style:N("#fee2e2","#b91c1c"),onClick:E,children:"C"}),a.jsx("button",{style:N(),onClick:()=>S("asin",R=>x(Math.asin(R))),children:"sin⁻¹"}),a.jsx("button",{style:N(),onClick:()=>S("acos",R=>x(Math.acos(R))),children:"cos⁻¹"}),a.jsx("button",{style:N(),onClick:()=>S("atan",R=>x(Math.atan(R))),children:"tan⁻¹"}),a.jsx("button",{style:N(),onClick:()=>S("e^x",Math.exp),children:"eˣ"}),a.jsx("button",{style:N(),onClick:()=>S("10^x",R=>Math.pow(10,R)),children:"10ˣ"}),a.jsx("button",{style:N("#fee2e2","#b91c1c"),onClick:()=>n(R=>R.length>1?R.slice(0,-1):"0"),children:"⌫"}),a.jsx("button",{style:N(),onClick:()=>S("x^2",R=>R*R),children:"x²"}),a.jsx("button",{style:N(),onClick:()=>S("x^3",R=>R*R*R),children:"x³"}),a.jsx("button",{style:N(),onClick:()=>b("^"),children:"xʸ"}),a.jsx("button",{style:N(),onClick:()=>S("sqrt",Math.sqrt),children:"√x"}),a.jsx("button",{style:N(),onClick:()=>S("1/x",R=>1/R),children:"1/x"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>b("/"),children:"÷"}),a.jsx("button",{style:N(),onClick:()=>S("n!",f),children:"n!"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("7"),children:"7"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("8"),children:"8"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("9"),children:"9"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>b("mod"),children:"Mod"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>b("*"),children:"×"}),a.jsx("button",{style:N(),onClick:()=>{n(g(Math.PI)),y(!0)},children:"π"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("4"),children:"4"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("5"),children:"5"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("6"),children:"6"}),a.jsx("button",{style:N(),onClick:()=>{n(g(Math.E)),y(!0)},children:"e"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>b("-"),children:"−"}),a.jsx("button",{style:N(),onClick:()=>S("+/-",R=>-R),children:"±"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("1"),children:"1"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("2"),children:"2"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("3"),children:"3"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("0"),children:"0"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>b("+"),children:"+"}),a.jsx("button",{style:N(),onClick:()=>S("log2",Math.log2),children:"log₂"}),a.jsx("button",{style:N(),onClick:()=>b("yroot"),children:"ʸ√x"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("."),children:"."}),a.jsx("button",{style:N(),onClick:()=>S("|x|",Math.abs),children:"|x|"}),a.jsx("button",{style:{...N("#16a34a","#ffffff"),gridColumn:"span 2"},onClick:v,children:"="})]})]})]})}function Wg(t){const e=Math.max(0,Math.floor(t)),n=Math.floor(e/60),i=e%60;return`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function oA({initialAttempt:t,onExitToStudio:e}){var at;const[n,i]=Y.useState(t),s=n.questionsSnapshot||[],[r,o]=Y.useState(s.some(K=>K.section==="GA")?"GA":((at=s[0])==null?void 0:at.section)||"CORE"),[l,c]=Y.useState(0),[u,h]=Y.useState(n.responses||{}),[m,d]=Y.useState(n.paletteStates||{}),[p,y]=Y.useState(n.timeLeftSeconds??180*60),[_,x]=Y.useState(!0),[f,g]=Y.useState(!1),[M,S]=Y.useState(!1),[b,C]=Y.useState(!1),[v,E]=Y.useState(!1),[N,R]=Y.useState(!1),[L,k]=Y.useState(!1),[O,P]=Y.useState(!1),I=Y.useRef(null),z=s[l],U=(K,re=u)=>{const me=re[K];return me==null?!1:Array.isArray(me)?me.length>0:String(me).trim()!==""};Y.useEffect(()=>{if(n.status==="submitted")return;const K=setInterval(()=>{y(re=>re<=1?(clearInterval(K),Fe(!0),0):re-1)},1e3);return()=>clearInterval(K)},[n.status]),Y.useEffect(()=>{if(n.status==="submitted")return;const K=setInterval(()=>{mt.saveExam(n.attemptId,{responses:u,paletteStates:m,timeLeftSeconds:p}).catch(()=>{})},2e4);return()=>clearInterval(K)},[n.attemptId,n.status,u,m,p]);const H=Y.useMemo(()=>s.map((K,re)=>({...K,globalIdx:re})).filter(K=>K.section===r),[s,r]),V=Y.useMemo(()=>s.filter(K=>K.section==="GA").length,[s]),q=Y.useMemo(()=>{var K;return((K=s.find(re=>re.section!=="GA"))==null?void 0:K.section)||"CORE"},[s]),ne=Y.useMemo(()=>s.filter(K=>K.section!=="GA").length,[s]),pe=Y.useMemo(()=>{const K=H.length?H:s,re={answered:0,not_answered:0,not_visited:0,marked:0,answered_marked:0};for(const me of K){const Ue=m[me.qid]||"not_visited";re[Ue]!==void 0&&(re[Ue]+=1)}return re},[H,s,m]),Ie=Y.useMemo(()=>{const K={answered:0,not_answered:0,not_visited:0,marked:0,answered_marked:0};for(const re of s){const me=m[re.qid]||"not_visited";K[me]!==void 0&&(K[me]+=1)}return K},[s,m]),J=K=>{if(K<0||K>=s.length)return;const re=s[K];d(me=>{const Ue={...me};return(!Ue[re.qid]||Ue[re.qid]==="not_visited")&&(Ue[re.qid]="not_answered"),Ue}),o(re.section),c(K),I.current&&(I.current.scrollTop=0)},xe=K=>{o(K);const re=s.findIndex(me=>me.section===K);re!==-1&&J(re)},ce=(K,re)=>{h(me=>({...me,[K]:re}))},ke=(K,re)=>{const me=Array.isArray(u[K])?u[K]:[],Xe=me.includes(re)?me.filter(qt=>qt!==re):[...me,re];ce(K,Xe)},Te=()=>{if(!z)return;const re=U(z.qid)?"answered":"not_answered",me={...m,[z.qid]:re};if(d(me),mt.saveExam(n.attemptId,{responses:u,paletteStates:me,timeLeftSeconds:p}).catch(()=>{}),l+1<s.length){const Ue=s[l+1];d(Xe=>({...Xe,[z.qid]:re,[Ue.qid]:!Xe[Ue.qid]||Xe[Ue.qid]==="not_visited"?"not_answered":Xe[Ue.qid]})),o(Ue.section),c(l+1),I.current&&(I.current.scrollTop=0)}},de=()=>{if(!z)return;const re=U(z.qid)?"answered_marked":"marked",me={...m,[z.qid]:re};if(d(me),l+1<s.length){const Ue=s[l+1];d(Xe=>({...Xe,[z.qid]:re,[Ue.qid]:!Xe[Ue.qid]||Xe[Ue.qid]==="not_visited"?"not_answered":Xe[Ue.qid]})),o(Ue.section),c(l+1),I.current&&(I.current.scrollTop=0)}},je=()=>{if(!z)return;const K={...u};delete K[z.qid],h(K),d(re=>({...re,[z.qid]:"not_answered"}))},Fe=async(K=!1)=>{if(!O){P(!0);try{const{attempt:re}=await mt.submitExam(n.attemptId,{responses:u,paletteStates:m,timeLeftSeconds:K?0:p});i(re),E(!1),N&&await $e(!1)}finally{P(!1)}}},$e=async(K=null)=>{var me;const re=K!==null?K:!N;try{if((me=window.electronAPI)!=null&&me.setFullscreen){const Ue=await window.electronAPI.setFullscreen(re);R(Ue)}else re&&document.documentElement.requestFullscreen?(await document.documentElement.requestFullscreen(),R(!0)):!re&&document.fullscreenElement&&(await document.exitFullscreen(),R(!1));re&&(k(!0),setTimeout(()=>k(!1),3500))}catch{R(re)}};if(n.status==="submitted"&&n.scoreSummary){const K=n.scoreSummary,re=new Map((K.detailed||[]).map(me=>[me.qid,me]));return a.jsx("div",{className:"prism-shell",style:{padding:"24px 20px 60px"},children:a.jsxs("div",{className:"prism-container",children:[a.jsxs("div",{className:"glass-card prism-edge",style:{padding:28,marginBottom:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[a.jsxs("div",{children:[a.jsx("span",{className:"prism-tag blue",children:"Official GATE 2027 CBT Result"}),a.jsx("h1",{style:{margin:"10px 0 4px",fontSize:26},children:n.title}),a.jsxs("div",{style:{color:"#475569",fontSize:13.5},children:["Attempt ID: ",a.jsx("code",{children:n.attemptId})," • Candidate: ",a.jsx("strong",{children:n.candidateName})]})]}),a.jsx("button",{className:"btn-prism-primary",onClick:e,children:"Return to Home Studio"})]}),a.jsxs("div",{className:"prism-grid-4",style:{marginTop:20},children:[a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Raw Score (Keyed Qs)"}),a.jsxs("div",{style:{fontSize:28,fontWeight:800,color:"#0071e3"},children:[K.rawScore," ",a.jsxs("span",{style:{fontSize:15,color:"#64748b"},children:["/ ",K.maxKeyedMarks]})]}),a.jsxs("div",{style:{fontSize:12,color:"#059669",fontWeight:600},children:[K.percentage,"% Accuracy"]})]}),a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Correct / Wrong / Skipped"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800},children:[a.jsx("span",{style:{color:"#16a34a"},children:K.correctCount})," / ",a.jsx("span",{style:{color:"#dc2626"},children:K.wrongCount})," / ",a.jsx("span",{style:{color:"#64748b"},children:K.unattemptedCount})]}),a.jsx("div",{style:{fontSize:12,color:"#475569"},children:K.unkeyedCount>0?`${K.unkeyedCount} archive Qs unkeyed`:"All questions keyed"})]}),a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Projected AIR Band"}),a.jsx("div",{style:{fontSize:16,fontWeight:800,color:"#4338ca",marginTop:4},children:K.estimatedRankBand})]}),a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Time Utilized"}),a.jsx("div",{style:{fontSize:22,fontWeight:800},children:Wg((n.durationSeconds||10800)-(n.timeLeftSeconds||0))}),a.jsxs("div",{style:{fontSize:12,color:"#475569"},children:["of ",Math.round((n.durationSeconds||10800)/60)," mins"]})]})]}),a.jsx("h3",{style:{margin:"24px 0 10px"},children:"Syllabus Section-Wise Breakdown"}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Section"}),a.jsx("th",{children:"Questions"}),a.jsx("th",{children:"Attempted"}),a.jsx("th",{children:"Correct"}),a.jsx("th",{children:"Wrong"}),a.jsx("th",{children:"Marks Earned"})]})}),a.jsx("tbody",{children:(K.bySection||[]).map(me=>a.jsxs("tr",{children:[a.jsxs("td",{children:[a.jsx("strong",{children:me.code})," — ",me.title]}),a.jsx("td",{children:me.total}),a.jsx("td",{children:me.attempted}),a.jsx("td",{style:{color:"#15803d",fontWeight:700},children:me.correct}),a.jsx("td",{style:{color:"#dc2626",fontWeight:700},children:me.wrong}),a.jsxs("td",{children:[a.jsx("strong",{children:Number(me.marksEarned.toFixed(2))})," / ",me.maxMarks]})]},me.code))})]})})]}),a.jsxs("div",{className:"paper-sheet-container",children:[a.jsxs("div",{className:"paper-sheet-header",children:[a.jsx("h2",{children:"Detailed Solution & Response Sheet"}),a.jsxs("div",{className:"paper-sheet-meta",children:[a.jsx("span",{children:"GATE 2027 Syllabus-Strict Review"}),a.jsx("span",{children:"Negative Marking: -1/3 (1m MCQ), -2/3 (2m MCQ), 0 (MSQ/NAT)"})]})]}),s.map(me=>{var St;const Ue=re.get(me.qid),Xe=(St=n.responses)==null?void 0:St[me.qid],qt=Array.isArray(Xe)?Xe.join(", "):Xe??"Not Attempted";return a.jsxs("div",{className:"paper-question-block",children:[a.jsxs("div",{className:"paper-q-header",children:[a.jsxs("span",{className:"paper-q-num",children:["Q.",me.displayNum," (",me.section," • ",me.qType," • +",me.marks,"/-",me.negativeMarks,")"]}),a.jsxs("div",{className:"paper-q-badges",children:[a.jsxs("span",{className:"paper-q-badge syl",children:[me.syllabusCode,": ",me.syllabusTitle]}),Ue&&a.jsxs("span",{className:"paper-q-badge",style:{background:Ue.status==="correct"?"#dcfce7":Ue.status==="wrong"?"#fee2e2":"#f1f5f9",color:Ue.status==="correct"?"#166534":Ue.status==="wrong"?"#991b1b":"#475569"},children:[Ue.status.toUpperCase()," (",Ue.delta>=0?`+${Ue.delta}`:Ue.delta,")"]})]})]}),a.jsx("div",{className:"paper-q-stem",children:me.stem}),me.options&&Object.keys(me.options).length>0&&a.jsx("div",{className:"paper-options-grid",children:["A","B","C","D"].map(Ct=>me.options[Ct]&&a.jsxs("div",{className:"paper-option-item",children:[a.jsxs("span",{className:"paper-option-label",children:["(",Ct,")"]}),a.jsx("span",{children:me.options[Ct]})]},Ct))}),a.jsxs("div",{className:"paper-answer-box",children:[a.jsx("strong",{children:"Your Response:"})," ",String(qt),me.answer&&a.jsxs(a.Fragment,{children:[" ","| ",a.jsx("strong",{children:"Official Key:"})," ",me.answer]}),me.explanation&&a.jsx("div",{style:{marginTop:4},children:me.explanation})]})]},me.qid)})]})]})})}return a.jsxs("div",{className:"cbt-root",children:[L&&a.jsxs("div",{className:"cbt-fs-toast",children:["To exit full screen, press and hold ",a.jsx("span",{className:"cbt-fs-kbd",children:"Esc"})]}),a.jsxs("div",{className:"cbt-top-banner",children:[a.jsx("div",{className:"cbt-emblem",children:"IITM"}),a.jsxs("div",{className:"cbt-banner-text",children:[a.jsx("div",{className:"cbt-banner-title",children:"GRADUATE APTITUDE TEST IN ENGINEERING 2027"}),a.jsx("div",{className:"cbt-banner-sub",children:"Organizing Institute : INDIAN INSTITUTE OF TECHNOLOGY MADRAS"})]}),a.jsx("div",{className:"cbt-emblem",children:"GATE"})]}),a.jsxs("div",{className:"cbt-dark-bar",children:[a.jsx("span",{children:n.title}),a.jsxs("div",{className:"cbt-dark-actions",children:[a.jsxs("button",{className:"cbt-dark-btn",onClick:()=>S(!0),children:[a.jsx("span",{className:"cbt-icon-circle",style:{background:"#2b77b5"},children:"i"}),"Instructions"]}),a.jsxs("button",{className:"cbt-dark-btn",onClick:()=>C(!0),children:[a.jsx("span",{className:"cbt-icon-circle",style:{background:"#16a34a"},children:a.jsx(Vh,{size:11})}),"Question Paper"]}),a.jsxs("button",{className:"cbt-dark-btn",onClick:()=>$e(),children:[N?a.jsx(oS,{size:14}):a.jsx(rS,{size:14}),N?"Exit Fullscreen":"Fullscreen"]}),a.jsx("button",{className:"cbt-dark-btn",onClick:e,style:{color:"#fca5a5"},children:"Exit Exam"})]})]}),a.jsxs("div",{className:"cbt-workspace",children:[a.jsxs("div",{className:"cbt-left-pane",children:[a.jsx("button",{className:"cbt-collapse-handle",onClick:()=>x(K=>!K),title:_?"Collapse Question Palette":"Expand Question Palette",children:_?a.jsx(Mc,{size:12}):a.jsx(Sc,{size:12})}),a.jsxs("div",{className:"cbt-sub-bar",children:[a.jsxs("div",{className:"cbt-paper-pill",children:[n.field||"CS"," — ",n.fieldName||"Computer Science and Information Technology",a.jsx("span",{className:"cbt-icon-circle",style:{background:"#1e5685",width:16,height:16},children:"i"})]}),a.jsx("button",{className:"cbt-calc-btn",onClick:()=>g(K=>!K),title:"Open Official GATE Scientific Calculator",children:a.jsx($_,{size:18})})]}),a.jsxs("div",{className:"cbt-sections-meta",children:[a.jsx("span",{children:"Sections"}),a.jsxs("span",{className:`cbt-timer ${p<300?"danger":""}`,children:["Time Left : ",Wg(p)]})]}),a.jsxs("div",{className:"cbt-sections-tabs",children:[V>0&&a.jsxs("button",{className:`cbt-sec-tab ${r==="GA"?"active":""}`,onClick:()=>xe("GA"),children:["General Aptitude",a.jsx(Bm,{size:13})]}),ne>0&&a.jsxs("button",{className:`cbt-sec-tab ${r!=="GA"?"active":""}`,onClick:()=>xe(q),children:[n.field||"CS"," ",(n.fieldName||"Technical Core").slice(0,22),"...",a.jsx(Bm,{size:13})]})]}),z&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"cbt-qtype-bar",children:[a.jsxs("span",{children:["Question Type: ",z.qType]}),a.jsxs("span",{className:"cbt-marks-info",children:["Marks for correct answer:"," ",a.jsx("span",{className:"cbt-marks-pos",children:z.marks})," | ","Negative Marks:"," ",a.jsx("span",{className:"cbt-marks-neg",children:z.qType==="MCQ"?z.marks===1?"1/3":"2/3":"0"})]})]}),a.jsxs("div",{className:"cbt-qno-bar",children:[a.jsxs("span",{children:["Question No. ",z.displayNum,a.jsxs("span",{style:{fontWeight:500,fontSize:11.5,color:"#64748b",marginLeft:10},children:["[",z.syllabusCode,": ",z.syllabusTitle,"]"]})]}),a.jsx(K_,{size:18,color:"#2b77b5",style:{cursor:"pointer"},onClick:()=>{I.current&&I.current.scrollTo({top:I.current.scrollHeight,behavior:"smooth"})}})]}),a.jsxs("div",{className:"cbt-question-canvas",ref:I,children:[a.jsx("div",{className:"cbt-q-stem",children:z.stem}),z.qType==="MCQ"&&a.jsx("div",{className:"cbt-options-list",children:["A","B","C","D"].map(K=>{var re;return(re=z.options)!=null&&re[K]?a.jsxs("label",{className:`cbt-option-row ${u[z.qid]===K?"selected":""}`,children:[a.jsx("input",{type:"radio",name:`q_${z.qid}`,checked:u[z.qid]===K,onChange:()=>ce(z.qid,K)}),a.jsx("span",{children:z.options[K]})]},K):null})}),z.qType==="MSQ"&&a.jsxs("div",{className:"cbt-options-list",children:[a.jsx("div",{style:{fontSize:12,color:"#1d4ed8",fontWeight:700},children:"Multiple Select Question — Select all correct option(s):"}),["A","B","C","D"].map(K=>{var re;return(re=z.options)!=null&&re[K]?a.jsxs("label",{className:`cbt-option-row ${Array.isArray(u[z.qid])&&u[z.qid].includes(K)?"selected":""}`,children:[a.jsx("input",{type:"checkbox",checked:Array.isArray(u[z.qid])&&u[z.qid].includes(K),onChange:()=>ke(z.qid,K)}),a.jsx("span",{children:z.options[K]})]},K):null})]}),z.qType==="NAT"&&a.jsxs("div",{className:"cbt-nat-box",children:[a.jsx("div",{style:{fontSize:12,fontWeight:700,marginBottom:6},children:"Virtual Numeric Keypad (NAT):"}),a.jsx("input",{className:"cbt-nat-input",type:"text",value:u[z.qid]||"",onChange:K=>ce(z.qid,K.target.value),placeholder:"Enter numeric value..."}),a.jsxs("div",{className:"cbt-nat-grid",children:[["7","8","9","4","5","6","1","2","3","0",".","-"].map(K=>a.jsx("button",{type:"button",className:"cbt-nat-key",onClick:()=>ce(z.qid,`${u[z.qid]||""}${K}`),children:K},K)),a.jsx("button",{type:"button",className:"cbt-nat-key",onClick:()=>ce(z.qid,String(u[z.qid]||"").slice(0,-1)),children:"Backspace"}),a.jsx("button",{type:"button",className:"cbt-nat-key wide",onClick:()=>ce(z.qid,""),children:"Clear All"})]})]})]})]}),a.jsxs("div",{className:"cbt-bottom-actions",children:[a.jsxs("div",{style:{display:"flex",gap:10},children:[a.jsx("button",{className:"cbt-btn",onClick:de,children:"Mark for Review & Next"}),a.jsx("button",{className:"cbt-btn",onClick:je,children:"Clear Response"})]}),a.jsxs("div",{style:{display:"flex",gap:10},children:[a.jsx("button",{className:"cbt-btn",disabled:l===0,onClick:()=>J(l-1),children:"Previous"}),a.jsx("button",{className:"cbt-btn cbt-btn-save",onClick:Te,children:"Save & Next"})]})]})]}),_&&a.jsxs("div",{className:"cbt-right-pane",children:[a.jsxs("div",{className:"cbt-candidate-box",children:[a.jsx("div",{className:"cbt-avatar",children:a.jsx(MS,{size:32})}),a.jsx("div",{className:"cbt-candidate-name",children:n.candidateName||"John Smith"})]}),a.jsxs("div",{className:"cbt-legend",children:[a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge answered",children:pe.answered}),a.jsx("span",{children:"Answered"})]}),a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge not_answered",children:pe.not_answered}),a.jsx("span",{children:"Not Answered"})]}),a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge not_visited",children:pe.not_visited}),a.jsx("span",{children:"Not Visited"})]}),a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge marked",children:pe.marked}),a.jsx("span",{children:"Marked for Review"})]}),a.jsxs("div",{className:"cbt-legend-item full",children:[a.jsx("span",{className:"cbt-badge answered_marked",children:pe.answered_marked}),a.jsx("span",{children:"Answered & Marked for Review (will also be evaluated)"})]})]}),a.jsx("div",{className:"cbt-palette-header",children:r==="GA"?"General Aptitude":`${n.field||"CS"} ${n.fieldName||"Technical Core"}`}),a.jsxs("div",{className:"cbt-palette-area",children:[a.jsx("div",{className:"cbt-palette-subtitle",children:"Choose a Question"}),a.jsx("div",{className:"cbt-palette-grid",children:H.map((K,re)=>{const me=m[K.qid]||"not_visited";return a.jsx("button",{className:`cbt-pal-btn ${K.globalIdx===l?"current":""}`,onClick:()=>J(K.globalIdx),children:a.jsx("span",{className:`cbt-badge ${me}`,children:re+1})},K.qid)})})]}),a.jsx("div",{className:"cbt-submit-wrap",children:a.jsx("button",{className:"cbt-btn-submit",onClick:()=>E(!0),children:"Submit"})})]})]}),a.jsx("div",{className:"cbt-version-footer",children:"Version : 17.07.00"}),f&&a.jsx(aA,{onClose:()=>g(!1)}),M&&a.jsx("div",{className:"cbt-modal-backdrop",children:a.jsxs("div",{className:"cbt-modal",children:[a.jsxs("div",{className:"cbt-modal-head",children:[a.jsx("span",{children:"GATE 2027 General Instructions during Examination"}),a.jsx("button",{className:"cbt-dark-btn",onClick:()=>S(!1),children:"✕"})]}),a.jsx("div",{className:"cbt-modal-body",children:a.jsxs("ol",{style:{paddingLeft:18},children:[a.jsxs("li",{children:["Total duration of the GATE CS examination is ",a.jsx("strong",{children:"180 minutes"})," (65 Questions, 100 Marks)."]}),a.jsxs("li",{children:[a.jsx("strong",{children:"General Aptitude (GA)"})," carries 15 marks (5 × 1-mark + 5 × 2-mark). ",a.jsx("strong",{children:"Technical CS"})," carries 85 marks (25 × 1-mark + 30 × 2-mark)."]}),a.jsxs("li",{children:[a.jsx("strong",{children:"Negative Marking:"})," 1-mark MCQ deducts 1/3 mark; 2-mark MCQ deducts 2/3 mark. ",a.jsx("strong",{children:"MSQ and NAT carry ZERO negative marking."})]}),a.jsxs("li",{children:["Click ",a.jsx("strong",{children:"Save & Next"})," to save your answer for the current question and proceed."]}),a.jsxs("li",{children:["Questions marked as ",a.jsx("strong",{children:"Answered & Marked for Review"})," WILL be evaluated in the final score."]}),a.jsxs("li",{children:["Use the built-in ",a.jsx("strong",{children:"Scientific Calculator"})," (orange icon) and ",a.jsx("strong",{children:"NAT Virtual Keypad"})," just like at the official GATE center."]})]})}),a.jsx("div",{className:"cbt-modal-foot",children:a.jsx("button",{className:"cbt-btn cbt-btn-save",onClick:()=>S(!1),children:"Close"})})]})}),b&&a.jsx("div",{className:"cbt-modal-backdrop",children:a.jsxs("div",{className:"cbt-modal",style:{maxWidth:980},children:[a.jsxs("div",{className:"cbt-modal-head",children:[a.jsx("span",{children:"Complete Question Paper View"}),a.jsx("button",{className:"cbt-dark-btn",onClick:()=>C(!1),children:"✕"})]}),a.jsx("div",{className:"cbt-modal-body",style:{background:"#f3f4f6"},children:a.jsxs("div",{className:"paper-sheet-container",style:{padding:"24px 28px"},children:[a.jsxs("div",{className:"paper-sheet-header",children:[a.jsx("h2",{children:n.title}),a.jsxs("div",{className:"paper-sheet-meta",children:[a.jsxs("span",{children:["Total Questions: ",s.length]}),a.jsx("span",{children:"Strict GATE 2027 Syllabus"})]})]}),s.map(K=>a.jsxs("div",{className:"paper-question-block",children:[a.jsxs("div",{className:"paper-q-header",children:[a.jsxs("span",{className:"paper-q-num",children:["Q.",K.displayNum," [",K.section," • ",K.qType," • ",K.marks," Mark(s)]"]}),a.jsx("span",{className:"paper-q-badge syl",children:K.syllabusCode})]}),a.jsx("div",{className:"paper-q-stem",children:K.stem}),K.options&&Object.keys(K.options).length>0&&a.jsx("div",{className:"paper-options-grid",children:["A","B","C","D"].map(re=>K.options[re]&&a.jsxs("div",{className:"paper-option-item",children:[a.jsxs("span",{className:"paper-option-label",children:["(",re,")"]}),a.jsx("span",{children:K.options[re]})]},re))})]},K.qid))]})}),a.jsx("div",{className:"cbt-modal-foot",children:a.jsx("button",{className:"cbt-btn cbt-btn-save",onClick:()=>C(!1),children:"Back to Exam"})})]})}),v&&a.jsx("div",{className:"cbt-modal-backdrop",children:a.jsxs("div",{className:"cbt-modal",style:{maxWidth:560},children:[a.jsxs("div",{className:"cbt-modal-head",children:[a.jsx("span",{children:"Exam Summary — Confirm Submission"}),a.jsx("button",{className:"cbt-dark-btn",onClick:()=>E(!1),children:"✕"})]}),a.jsxs("div",{className:"cbt-modal-body",children:[a.jsx("p",{style:{marginTop:0},children:"Are you sure you want to submit your examination? Once submitted, responses cannot be modified."}),a.jsx("table",{className:"prism-table",style:{border:"1px solid #cbd5e1"},children:a.jsxs("tbody",{children:[a.jsxs("tr",{children:[a.jsx("td",{children:"Answered"}),a.jsx("td",{children:a.jsx("strong",{children:Ie.answered})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Answered & Marked for Review (Evaluated)"}),a.jsx("td",{children:a.jsx("strong",{children:Ie.answered_marked})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Marked for Review (Not Answered)"}),a.jsx("td",{children:a.jsx("strong",{children:Ie.marked})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Not Answered"}),a.jsx("td",{children:a.jsx("strong",{children:Ie.not_answered})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Not Visited"}),a.jsx("td",{children:a.jsx("strong",{children:Ie.not_visited})})]})]})})]}),a.jsxs("div",{className:"cbt-modal-foot",children:[a.jsx("button",{className:"cbt-btn",onClick:()=>E(!1),children:"Cancel"}),a.jsx("button",{className:"cbt-btn cbt-btn-save",disabled:O,onClick:()=>Fe(!1),children:O?"Grading...":"Confirm & Submit"})]})]})})]})}const Pl={Popular:new Set(["CS","EE","EC","ME","CE","DA","IN","AE"]),Sciences:new Set(["MA","PH","CY","BT","XL","ST","GG","ES","EY"]),Humanities:new Set(["XH-C1","XH-C2","XH-C3","XH-C4","XH-C5","XH-C6"])};function lA({activeField:t,fieldsList:e=[],onSelect:n}){const[i,s]=Y.useState(!1),[r,o]=Y.useState(""),[l,c]=Y.useState("All"),u=Y.useRef(null);Y.useEffect(()=>{const d=y=>{u.current&&!u.current.contains(y.target)&&s(!1)},p=y=>{y.key==="Escape"&&s(!1)};return document.addEventListener("mousedown",d),document.addEventListener("keydown",p),()=>{document.removeEventListener("mousedown",d),document.removeEventListener("keydown",p)}},[]);const h=e.find(d=>d.field===t),m=Y.useMemo(()=>{const d=r.trim().toLowerCase();return e.filter(p=>{var y;if(l!=="All"){if(l==="Other"){if(Pl.Popular.has(p.field)||Pl.Sciences.has(p.field)||Pl.Humanities.has(p.field))return!1}else if(!((y=Pl[l])!=null&&y.has(p.field)))return!1}return d?p.field.toLowerCase().includes(d)||(p.fieldName||"").toLowerCase().includes(d):!0})},[e,r,l]);return a.jsxs("div",{ref:u,style:{position:"relative"},children:[a.jsxs("button",{type:"button",onClick:()=>s(d=>!d),className:"btn-prism-glass btn-prism-sm",style:{padding:"6px 12px",borderRadius:12,display:"flex",alignItems:"center",gap:8,maxWidth:260},title:"Change GATE Subject / Field",children:[a.jsx(uv,{size:14,color:"#0071e3"}),a.jsx("span",{style:{fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:h?`${h.field} — ${h.fieldName}`:`${t} — GATE 2027`}),a.jsx(ov,{size:14,style:{opacity:.7,flexShrink:0}})]}),i&&a.jsxs("div",{className:"glass-card prism-edge",style:{position:"absolute",top:"calc(100% + 8px)",left:0,width:380,maxWidth:"90vw",zIndex:120,padding:14,background:"var(--glass-surface-strong)"},children:[a.jsxs("div",{style:{position:"relative",marginBottom:10},children:[a.jsx(pv,{size:14,style:{position:"absolute",left:11,top:11,opacity:.6}}),a.jsx("input",{className:"prism-input",style:{paddingLeft:32,paddingTop:8,paddingBottom:8,fontSize:13},placeholder:"Search 35 GATE subjects (e.g. EE, EC, CS, ME)...",value:r,onChange:d=>o(d.target.value),autoFocus:!0})]}),a.jsx("div",{style:{display:"flex",gap:4,flexWrap:"wrap",marginBottom:10},children:["All","Popular","Sciences","Humanities","Other"].map(d=>a.jsx("button",{type:"button",className:`prism-pill ${l===d?"active":""}`,style:{padding:"4px 10px",fontSize:11.5},onClick:()=>c(d),children:d},d))}),a.jsx("div",{style:{maxHeight:310,overflowY:"auto",display:"flex",flexDirection:"column",gap:5},children:m.length===0?a.jsx("div",{style:{padding:14,textAlign:"center",fontSize:12.5},className:"prism-muted",children:"No matching subject found."}):m.map(d=>{const p=d.field===t;return a.jsxs("button",{type:"button",onClick:()=>{n(d.field),s(!1)},style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,width:"100%",textAlign:"left",padding:"8px 10px",borderRadius:11,border:p?"1.5px solid var(--prism-accent)":"1px solid transparent",background:p?"rgba(0, 113, 227, 0.14)":"var(--glass-surface-subtle)",color:"var(--prism-ink)",cursor:"pointer"},children:[a.jsxs("div",{style:{minWidth:0},children:[a.jsxs("div",{style:{fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[a.jsx("span",{children:d.field}),a.jsx("span",{style:{fontWeight:500,opacity:.9,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:d.fieldName})]}),a.jsxs("div",{style:{fontSize:11},className:"prism-muted",children:[d.papers," PDFs • ",d.questions," Qs",d.topicCvAccuracy?` • ML ${(d.topicCvAccuracy*100).toFixed(0)}%`:""]})]}),p&&a.jsx(tf,{size:16,color:"#0071e3"})]},d.field)})})]})]})}function cA({progress:t,onSave:e,onClose:n}){const i=(t==null?void 0:t.contentSettings)||{},[s,r]=Y.useState((t==null?void 0:t.candidateName)||"John Smith"),[o,l]=Y.useState((t==null?void 0:t.dailyGoalHours)??4),[c,u]=Y.useState(i.defaultPaperView||"pdf-omr"),[h,m]=Y.useState(i.strictSyllabusOnly!==void 0?i.strictSyllabusOnly:!0),[d,p]=Y.useState(i.targetScore??68),[y,_]=Y.useState(i.paperFontSize??15),[x,f]=Y.useState(i.showConfidenceBadges!==void 0?i.showConfidenceBadges:!0),[g,M]=Y.useState(Array.isArray(i.preferredTypes)?i.preferredTypes:["MCQ","MSQ","NAT"]),[S,b]=Y.useState(!1),C=E=>{M(N=>N.includes(E)?N.length>1?N.filter(R=>R!==E):N:[...N,E])},v=async()=>{b(!0);try{await e({candidateName:s,dailyGoalHours:Number(o),contentSettings:{defaultPaperView:c,strictSyllabusOnly:h,targetScore:Number(d),paperFontSize:Number(y),showConfidenceBadges:x,preferredTypes:g}}),n()}finally{b(!1)}};return a.jsx("div",{style:{position:"fixed",inset:0,zIndex:200,background:"rgba(15, 23, 42, 0.55)",backdropFilter:"blur(8px)",display:"grid",placeItems:"center",padding:20},children:a.jsxs("div",{className:"glass-card prism-edge",style:{width:"100%",maxWidth:620,maxHeight:"88vh",overflowY:"auto",padding:24,background:"var(--glass-surface-strong)"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsx(mv,{size:20,color:"#0071e3"}),a.jsx("h2",{style:{margin:0,fontSize:20},children:"Content & Study Preferences"})]}),a.jsx("button",{className:"prism-theme-btn",onClick:n,children:a.jsx(gv,{size:16})})]}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:"Candidate Display Name"}),a.jsx("input",{className:"prism-input",value:s,onChange:E=>r(E.target.value)})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:"Daily Study Goal (Hours/Day)"}),a.jsx("input",{className:"prism-input",type:"number",min:1,max:16,value:o,onChange:E=>l(E.target.value)})]})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:"Default Past Paper Layout"}),a.jsxs("select",{className:"prism-select",value:c,onChange:E=>u(E.target.value),children:[a.jsx("option",{value:"pdf-omr",children:"Original PDF (Full Screen) + Manual OMR Scorer"}),a.jsx("option",{value:"sheet",children:"Parsed Paper Sheet + AI Solver"}),a.jsx("option",{value:"raw",children:"Raw Extracted .TXT"})]})]}),a.jsxs("div",{children:[a.jsxs("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:["Target GATE Score (",d," / 100)"]}),a.jsx("input",{type:"range",min:30,max:95,value:d,onChange:E=>p(E.target.value),style:{width:"100%",marginTop:8,accentColor:"#0071e3"}})]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14,display:"flex",flexDirection:"column",gap:10},children:[a.jsxs("div",{style:{fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[a.jsx(hS,{size:15,color:"#6366f1"})," Exam & Question Filtering"]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:h,onChange:E=>m(E.target.checked)}),"Strict GATE 2027 Syllabus Only (exclude out-of-syllabus questions)"]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:x,onChange:E=>f(E.target.checked)}),"Show ML Topic Confidence Badges on Questions"]}),a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginTop:4},children:[a.jsx("span",{style:{fontSize:12.5,fontWeight:600},children:"Included Question Types:"}),["MCQ","MSQ","NAT"].map(E=>a.jsx("button",{type:"button",className:`prism-pill ${g.includes(E)?"active":""}`,style:{border:"1px solid var(--glass-border)",padding:"4px 12px"},onClick:()=>C(E),children:E},E))]}),a.jsxs("div",{children:[a.jsxs("label",{style:{fontSize:12.5,fontWeight:600},children:["Paper Sheet Font Size: ",y,"px"]}),a.jsx("input",{type:"range",min:13,max:18,value:y,onChange:E=>_(E.target.value),style:{width:"100%",accentColor:"#6366f1"}})]})]}),a.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[a.jsx("button",{className:"btn-prism-glass",onClick:n,children:"Cancel"}),a.jsxs("button",{className:"btn-prism-primary",disabled:S,onClick:v,children:[a.jsx(dS,{size:15}),S?"Saving...":"Save Content Settings"]})]})]})]})})}function uA({candidateName:t="John Smith",activeField:e="CS",theme:n="light",onToggleTheme:i,license:s,onOpenSettings:r,onOpenCalendar:o,onOpenSubscription:l}){const[c,u]=Y.useState(!1),h=Y.useRef(null);Y.useEffect(()=>{const p=_=>{h.current&&!h.current.contains(_.target)&&u(!1)},y=_=>{_.key==="Escape"&&u(!1)};return document.addEventListener("mousedown",p),document.addEventListener("keydown",y),()=>{document.removeEventListener("mousedown",p),document.removeEventListener("keydown",y)}},[]);const m=String(t||"JS").trim().split(/\s+/).slice(0,2).map(p=>{var y;return((y=p[0])==null?void 0:y.toUpperCase())||""}).join("")||"U",d=!!(s!=null&&s.verified);return a.jsxs("div",{ref:h,className:"profile-menu-wrap",children:[a.jsxs("button",{type:"button",className:`profile-trigger-btn ${c?"open":""}`,onClick:()=>u(p=>!p),title:"Account, Credits, Theme & Settings",children:[a.jsx("span",{className:"profile-avatar",children:m}),a.jsx("span",{className:`profile-plan-dot ${d?"pro":"free"}`}),a.jsx(ov,{size:13,style:{transition:"transform 0.2s ease",transform:c?"rotate(180deg)":"rotate(0deg)"}})]}),c&&a.jsxs("div",{className:"profile-dropdown glass-card prism-edge prism-page-enter",children:[a.jsxs("div",{className:"profile-dropdown-header",children:[a.jsx("div",{className:"profile-avatar profile-avatar-lg",children:m}),a.jsxs("div",{style:{minWidth:0,flex:1},children:[a.jsx("div",{style:{fontWeight:700,fontSize:14,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:t||"Candidate"}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginTop:3,flexWrap:"wrap"},children:[a.jsxs("span",{className:`prism-tag ${d?"green":"amber"}`,style:{padding:"2px 8px",fontSize:11},children:[d?a.jsx(sf,{size:11}):a.jsx(ia,{size:11}),d?"Pro Verified":"Free Plan"]}),a.jsx("span",{className:"prism-tag blue",style:{padding:"2px 8px",fontSize:11},children:e})]})]})]}),a.jsx("div",{className:"profile-dropdown-divider"}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>{u(!1),l==null||l()},children:[a.jsx("span",{className:"profile-menu-icon blue",children:a.jsx(lv,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsx("span",{style:{display:"block",fontWeight:600,fontSize:13},children:"Credits & Subscription"}),a.jsxs("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:[(s==null?void 0:s.credits)??0," Credits • ",d?"All Pro features active":"Upgrade with License Key"]})]}),a.jsxs("span",{className:`prism-tag ${d?"green":"blue"}`,style:{fontSize:11,padding:"2px 8px"},children:[(s==null?void 0:s.credits)??0," Cr"]})]}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>i==null?void 0:i(),children:[a.jsx("span",{className:"profile-menu-icon purple",children:n==="dark"?a.jsx(mS,{size:15}):a.jsx(lS,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsxs("span",{style:{display:"block",fontWeight:600,fontSize:13},children:["Appearance: ",n==="dark"?"Dark Prism":"Light Prism"]}),a.jsxs("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:["Switch to ",n==="dark"?"Light":"Dark"," glass theme"]})]}),a.jsx("span",{className:`profile-switch ${n==="dark"?"on":""}`,children:a.jsx("span",{className:"profile-switch-thumb"})})]}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>{u(!1),r==null||r()},children:[a.jsx("span",{className:"profile-menu-icon teal",children:a.jsx(mv,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsx("span",{style:{display:"block",fontWeight:600,fontSize:13},children:"Content & Study Settings"}),a.jsx("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:"Syllabus gate, mock size, target score"})]})]}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>{u(!1),o==null||o()},children:[a.jsx("span",{className:"profile-menu-icon green",children:a.jsx(Bh,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsx("span",{style:{display:"block",fontWeight:600,fontSize:13},children:"Study Clock & Calendar"}),a.jsx("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:"View daily logged study sessions"})]})]}),a.jsx("div",{className:"profile-dropdown-divider"}),a.jsxs("div",{style:{padding:"6px 10px 2px",fontSize:11,display:"flex",alignItems:"center",gap:6},className:"prism-muted",children:[a.jsx(Ii,{size:13,color:"#10b981"}),a.jsx("span",{children:"Backend session sync & Vercel licensing active"})]})]})]})}function dA(t){const e=Math.max(0,Math.floor(t)),n=Math.floor(e/3600),i=Math.floor(e%3600/60),s=e%60;return`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function fA(){var Vt;const[t,e]=Y.useState("home"),[n,i]=Y.useState(()=>localStorage.getItem("gate_theme")||"light"),[s,r]=Y.useState(()=>localStorage.getItem("gate_field")||"CS"),[o,l]=Y.useState([]),[c,u]=Y.useState(()=>{try{return JSON.parse(localStorage.getItem("gate_bookmarks")||"[]")}catch{return[]}}),[h,m]=Y.useState(null),[d,p]=Y.useState(null),[y,_]=Y.useState([]),[x,f]=Y.useState(null),[g,M]=Y.useState({candidateName:"John Smith",selectedField:"CS",completedSteps:[],completedTopics:[]}),[S,b]=Y.useState([]),[C,v]=Y.useState(null),[E,N]=Y.useState(null),[R,L]=Y.useState(null),[k,O]=Y.useState(!1),[P,I]=Y.useState(!1),[z,U]=Y.useState(""),[H,V]=Y.useState(null),[q,ne]=Y.useState(()=>new Date),[pe,Ie]=Y.useState(0),[J,xe]=Y.useState({days:[],recentSessions:[]}),[ce,ke]=Y.useState(null),[Te,de]=Y.useState(!1),[je,Fe]=Y.useState(!1),$e=Y.useRef(null);Y.useEffect(()=>{document.documentElement.setAttribute("data-theme",n),localStorage.setItem("gate_theme",n)},[n]),Y.useEffect(()=>{localStorage.setItem("gate_bookmarks",JSON.stringify(c))},[c]),Y.useEffect(()=>{localStorage.setItem("gate_field",s)},[s]);const at=async Se=>{try{const[Pe,oe,Je,Le,G,A,w,j]=await Promise.all([mt.getHealth(Se),mt.getSyllabus(Se),mt.getPapers(Se),mt.getExamHistory(Se),mt.getProgress(),mt.getFields(),mt.getLicenseStatus().catch(()=>({})),mt.getVerificationReport().catch(()=>({}))]);m(Pe),p(oe),_(Je.papers||[]),b(Le.attempts||[]),G.progress&&M(G.progress),A.fields&&l(A.fields),w.license&&v(w.license),j.report&&N(j.report),mt.getMlMetrics(Se).then(f).catch(()=>{})}catch(Pe){U(Pe.message)}};Y.useEffect(()=>{at(s)},[s]),Y.useEffect(()=>{let Se=!0;mt.startStudySession(s).then(Je=>{var A,w;if(!Se)return;const Le=(A=Je.session)==null?void 0:A.sessionId,G=new Date(((w=Je.session)==null?void 0:w.startedAt)||Date.now());$e.current=Le,V(Le),ne(G),Ie(Math.max(0,Math.round((Date.now()-G.getTime())/1e3))),mt.getStudyCalendar().then(xe).catch(()=>{})}).catch(()=>{});const Pe=setInterval(()=>{Ie(Je=>Je+1)},1e3),oe=()=>{if($e.current&&navigator.sendBeacon){const Je=new Blob([JSON.stringify({sessionId:$e.current})],{type:"application/json"});navigator.sendBeacon("/api/sessions/end",Je)}};return window.addEventListener("beforeunload",oe),()=>{Se=!1,clearInterval(Pe),window.removeEventListener("beforeunload",oe)}},[]),Y.useEffect(()=>{if(!H)return;const Se=setInterval(()=>{mt.heartbeatStudySession(H,s).catch(()=>{})},15e3);return()=>clearInterval(Se)},[H,s]),Y.useEffect(()=>{let Se=!0;const Pe=async()=>{var Je;try{const[Le,G]=await Promise.all([mt.getSystemMetrics().catch(()=>null),(Je=window.electronAPI)!=null&&Je.getSystemMetrics?window.electronAPI.getSystemMetrics().catch(()=>null):Promise.resolve(null)]);if(!Se||!Le)return;const A=typeof performance<"u"&&performance.memory?Math.round(performance.memory.usedJSHeapSize/(1024*1024)*10)/10:0,w=Math.round(((Le.appRamMb||0)+((G==null?void 0:G.electronRamMb)||0)+(G?0:A))*10)/10,j=Math.min(100,Math.round(((Le.appCpuPct||0)+((G==null?void 0:G.electronCpuPct)||0))*10)/10),ae=Le.systemRamTotalMb>0?Math.min(100,Math.round(w/Le.systemRamTotalMb*1e3)/10):0;ke({ramMb:w,ramPct:ae,cpuPct:j,heapMb:Le.heapUsedMb||0,cores:Le.cpuCores||1,isElectron:!!G})}catch{}};Pe();const oe=setInterval(Pe,2500);return()=>{Se=!1,clearInterval(oe)}},[]);const K=()=>{H?mt.heartbeatStudySession(H,s).then(()=>mt.getStudyCalendar().then(xe)).catch(()=>mt.getStudyCalendar().then(xe).catch(()=>{})):mt.getStudyCalendar().then(xe).catch(()=>{})},re=async Se=>{r(Se),U(""),await mt.saveProgress({selectedField:Se}).catch(()=>{})},me=async Se=>{const Pe=g.completedSteps||[],oe=Pe.includes(Se)?Pe.filter(Je=>Je!==Se):[...Pe,Se];M(Je=>({...Je,completedSteps:oe})),await mt.saveProgress({completedSteps:oe}).catch(()=>{})},Ue=async Se=>{const Pe=g.completedTopics||[],oe=Pe.includes(Se)?Pe.filter(Je=>Je!==Se):[...Pe,Se];M(Je=>({...Je,completedTopics:oe})),await mt.saveProgress({completedTopics:oe}).catch(()=>{})},Xe=async Se=>{M(Pe=>({...Pe,candidateName:Se})),await mt.saveProgress({candidateName:Se}).catch(()=>{})},qt=async Se=>{const Pe=await mt.saveProgress(Se);Pe.progress&&M(Pe.progress)},St=async Se=>{const Pe=await mt.verifyLicense(Se),oe=await mt.getLicenseStatus();return oe.license&&v(oe.license),Pe},Ct=Se=>{u(Pe=>Pe.some(oe=>oe.qid===Se.qid)?Pe.filter(oe=>oe.qid!==Se.qid):[Se,...Pe])},Ot=async Se=>{O(!0),U("");try{const{attempt:Pe}=await mt.startExam({field:s,...Se,candidateName:(g==null?void 0:g.candidateName)||"John Smith"});L(Pe)}catch(Pe){U(Pe.message)}finally{O(!1)}},sn=async(Se,Pe)=>{if(Se==="resume-attempt"&&Pe){O(!0);try{const{attempt:oe}=await mt.getExamAttempt(Pe);L(oe)}catch(oe){U(oe.message)}finally{O(!1)}return}e(Se),window.scrollTo({top:0,behavior:"smooth"})},B=((Vt=o.find(Se=>Se.field===s))==null?void 0:Vt.fieldName)||(d==null?void 0:d.fieldName)||s;return R?a.jsx(oA,{initialAttempt:R,onExitToStudio:()=>{L(null),at(s)}}):a.jsxs("div",{className:"prism-shell",children:[a.jsx("div",{className:"prism-orb prism-orb-1"}),a.jsx("div",{className:"prism-orb prism-orb-2"}),a.jsxs("header",{className:"prism-static-bar no-print",children:[a.jsxs("div",{className:"prism-brand",children:[a.jsx("div",{className:"prism-brand-badge",children:s}),a.jsx(lA,{activeField:s,fieldsList:o,onSelect:re})]}),a.jsxs("nav",{className:"prism-nav-pills",children:[a.jsxs("button",{className:`prism-pill ${t==="home"?"active":""}`,onClick:()=>e("home"),children:[a.jsx(sS,{size:13})," Home"]}),a.jsxs("button",{className:`prism-pill ${t==="syllabus"?"active":""}`,onClick:()=>e("syllabus"),children:[a.jsx(Ii,{size:13})," Syllabus"]}),a.jsxs("button",{className:`prism-pill ${t==="papers"?"active":""}`,onClick:()=>e("papers"),children:[a.jsx(Vh,{size:13})," Papers & Solve"]}),a.jsxs("button",{className:`prism-pill ${t==="ml"?"active":""}`,onClick:()=>e("ml"),children:[a.jsx(ef,{size:13})," ML & Rank"]}),a.jsxs("button",{className:`prism-pill ${t==="vault"?"active":""}`,onClick:()=>e("vault"),children:[a.jsx(Xh,{size:13})," Vault"]}),a.jsxs("button",{className:`prism-pill ${t==="calendar"?"active":""}`,onClick:()=>e("calendar"),children:[a.jsx(Bh,{size:13})," Calendar"]})]}),a.jsxs("div",{className:"prism-bar-actions",children:[a.jsxs("button",{className:"prism-tag blue",style:{cursor:"pointer",fontFamily:"monospace",padding:"6px 10px"},onClick:()=>e("calendar"),title:`Session started at ${q.toLocaleTimeString()} — Click to open Study Calendar`,children:[a.jsx("span",{className:"prism-live-dot"}),a.jsx(jh,{size:13}),dA(pe)]}),a.jsxs("button",{className:"btn-prism-primary",style:{padding:"8px 14px",fontSize:12.5},disabled:k,onClick:()=>Ot({field:s,mode:"ml-mock-2027"}),children:[a.jsx(vo,{size:14}),k?"Launching...":"Exam Center"]}),a.jsx(uA,{candidateName:(g==null?void 0:g.candidateName)||"John Smith",activeField:s,theme:n,onToggleTheme:()=>i(Se=>Se==="dark"?"light":"dark"),license:C,onOpenSettings:()=>I(!0),onOpenCalendar:()=>e("calendar"),onOpenSubscription:()=>{e("home"),setTimeout(()=>{var Se;(Se=document.getElementById("subscription-panel"))==null||Se.scrollIntoView({behavior:"smooth",block:"center"})},120)}})]})]}),a.jsxs("main",{className:"prism-container",children:[z&&a.jsx("div",{className:"glass-card",style:{padding:"12px 18px",marginBottom:18,borderColor:"rgba(239,68,68,0.45)",color:"#ef4444",fontWeight:600},children:z}),a.jsxs("div",{className:"prism-page-enter",children:[t==="home"&&a.jsx(Qb,{activeField:s,fieldName:B,health:h,syllabus:d,mlMetrics:x,license:C,onVerifyLicense:St,verificationReport:E,progress:g,history:S,onToggleStep:me,onToggleTopic:Ue,onUpdateName:Xe,onStartExam:Ot,onNavigate:sn,loadingExam:k}),t==="syllabus"&&a.jsx(Zb,{activeField:s,fieldName:B,syllabus:d,onStartExam:Ot,loadingExam:k}),t==="papers"&&a.jsx(Jb,{field:s,fieldName:B,papers:y,contentSettings:g==null?void 0:g.contentSettings,bookmarks:c,onToggleBookmark:Ct,onStartExam:Ot,loadingExam:k}),t==="ml"&&a.jsx(tA,{activeField:s,fieldName:B,mlMetrics:x,verificationReport:E,onRetrained:()=>at(s)}),t==="vault"&&a.jsx(iA,{bookmarks:c,onRemoveBookmark:Se=>u(Pe=>Pe.filter(oe=>oe.qid!==Se)),onClearBookmarks:()=>u([])}),t==="calendar"&&a.jsx(rA,{calendarData:J,sessionStartTime:q,elapsedSeconds:pe,activeField:s,onRefresh:K})]},t)]}),P&&a.jsx(cA,{progress:g,onSave:qt,onClose:()=>I(!1)}),Te&&a.jsxs("div",{className:"system-status-popover glass-card",role:"dialog","aria-label":"System Status Details",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,fontWeight:700,fontSize:13},children:[a.jsx("span",{className:"telemetry-dot"}),"System Status & Memory"]}),a.jsx("button",{type:"button",className:"btn-prism-glass btn-prism-sm",style:{padding:"3px 10px",fontSize:11},disabled:je,onClick:async()=>{Fe(!0);try{await mt.optimizeSystemMemory();const Se=await mt.getSystemMetrics();Se&&ke(Pe=>({...Pe||{},ramMb:Se.appRamMb,heapMb:Se.heapUsedMb,cpuPct:Se.appCpuPct}))}finally{Fe(!1)}},children:je?"Optimizing...":"Optimize Memory"})]}),a.jsxs("div",{className:"system-status-grid",children:[a.jsxs("div",{className:"system-status-item",children:[a.jsx("span",{className:"prism-muted",children:"App RAM"}),a.jsx("strong",{children:ce?`${ce.ramMb.toFixed(1)} MB (${ce.ramPct.toFixed(1)}%)`:"—"})]}),a.jsxs("div",{className:"system-status-item",children:[a.jsx("span",{className:"prism-muted",children:"App CPU"}),a.jsx("strong",{children:ce?`${ce.cpuPct.toFixed(1)}% (${ce.cores} cores)`:"—"})]}),a.jsxs("div",{className:"system-status-item",children:[a.jsx("span",{className:"prism-muted",children:"JS Heap"}),a.jsx("strong",{children:ce?`${ce.heapMb.toFixed(1)} MB`:"—"})]}),a.jsxs("div",{className:"system-status-item",children:[a.jsx("span",{className:"prism-muted",children:"Runtime"}),a.jsx("strong",{children:ce!=null&&ce.isElectron?"Electron Desktop":"Web Studio"})]})]})]}),a.jsxs("button",{type:"button",className:"sys-mini-badge",onClick:()=>de(Se=>!Se),title:"System Status — Click for details & memory optimization","aria-label":"System CPU and RAM Usage",children:[a.jsx("span",{className:"telemetry-dot"}),a.jsx(aS,{size:11,className:"telemetry-icon-ram"}),a.jsx("span",{children:ce?`${Math.round(ce.ramMb)}M`:"—"}),a.jsx("span",{style:{opacity:.45},children:"/"}),a.jsx(Gh,{size:11,className:"telemetry-icon-cpu"}),a.jsx("span",{children:ce?`${ce.cpuPct.toFixed(1)}%`:"—"})]})]})}ad.createRoot(document.getElementById("root")).render(a.jsx(Ay.StrictMode,{children:a.jsx(fA,{})}));
