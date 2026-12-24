(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();function xy(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Kg={exports:{}},Fc={},Qg={exports:{}},pt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var To=Symbol.for("react.element"),vy=Symbol.for("react.portal"),yy=Symbol.for("react.fragment"),_y=Symbol.for("react.strict_mode"),Sy=Symbol.for("react.profiler"),My=Symbol.for("react.provider"),Ey=Symbol.for("react.context"),wy=Symbol.for("react.forward_ref"),Ty=Symbol.for("react.suspense"),by=Symbol.for("react.memo"),Ay=Symbol.for("react.lazy"),Ip=Symbol.iterator;function Cy(t){return t===null||typeof t!="object"?null:(t=Ip&&t[Ip]||t["@@iterator"],typeof t=="function"?t:null)}var Zg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Jg=Object.assign,e0={};function ca(t,e,n){this.props=t,this.context=e,this.refs=e0,this.updater=n||Zg}ca.prototype.isReactComponent={};ca.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ca.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function t0(){}t0.prototype=ca.prototype;function Yf(t,e,n){this.props=t,this.context=e,this.refs=e0,this.updater=n||Zg}var Kf=Yf.prototype=new t0;Kf.constructor=Yf;Jg(Kf,ca.prototype);Kf.isPureReactComponent=!0;var Dp=Array.isArray,n0=Object.prototype.hasOwnProperty,Qf={current:null},i0={key:!0,ref:!0,__self:!0,__source:!0};function s0(t,e,n){var i,s={},r=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(r=""+e.key),e)n0.call(e,i)&&!i0.hasOwnProperty(i)&&(s[i]=e[i]);var l=arguments.length-2;if(l===1)s.children=n;else if(1<l){for(var c=Array(l),u=0;u<l;u++)c[u]=arguments[u+2];s.children=c}if(t&&t.defaultProps)for(i in l=t.defaultProps,l)s[i]===void 0&&(s[i]=l[i]);return{$$typeof:To,type:t,key:r,ref:o,props:s,_owner:Qf.current}}function Ry(t,e){return{$$typeof:To,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Zf(t){return typeof t=="object"&&t!==null&&t.$$typeof===To}function Ny(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var kp=/\/+/g;function au(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Ny(""+t.key):e.toString(36)}function Il(t,e,n,i,s){var r=typeof t;(r==="undefined"||r==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(r){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case To:case vy:o=!0}}if(o)return o=t,s=s(o),t=i===""?"."+au(o,0):i,Dp(s)?(n="",t!=null&&(n=t.replace(kp,"$&/")+"/"),Il(s,e,n,"",function(u){return u})):s!=null&&(Zf(s)&&(s=Ry(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(kp,"$&/")+"/")+t)),e.push(s)),1;if(o=0,i=i===""?".":i+":",Dp(t))for(var l=0;l<t.length;l++){r=t[l];var c=i+au(r,l);o+=Il(r,e,n,c,s)}else if(c=Cy(t),typeof c=="function")for(t=c.call(t),l=0;!(r=t.next()).done;)r=r.value,c=i+au(r,l++),o+=Il(r,e,n,c,s);else if(r==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Ho(t,e,n){if(t==null)return t;var i=[],s=0;return Il(t,i,"","",function(r){return e.call(n,r,s++)}),i}function Py(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var An={current:null},Dl={transition:null},Ly={ReactCurrentDispatcher:An,ReactCurrentBatchConfig:Dl,ReactCurrentOwner:Qf};function r0(){throw Error("act(...) is not supported in production builds of React.")}pt.Children={map:Ho,forEach:function(t,e,n){Ho(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Ho(t,function(){e++}),e},toArray:function(t){return Ho(t,function(e){return e})||[]},only:function(t){if(!Zf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};pt.Component=ca;pt.Fragment=yy;pt.Profiler=Sy;pt.PureComponent=Yf;pt.StrictMode=_y;pt.Suspense=Ty;pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ly;pt.act=r0;pt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Jg({},t.props),s=t.key,r=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(r=e.ref,o=Qf.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var l=t.type.defaultProps;for(c in e)n0.call(e,c)&&!i0.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&l!==void 0?l[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){l=Array(c);for(var u=0;u<c;u++)l[u]=arguments[u+2];i.children=l}return{$$typeof:To,type:t.type,key:s,ref:r,props:i,_owner:o}};pt.createContext=function(t){return t={$$typeof:Ey,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:My,_context:t},t.Consumer=t};pt.createElement=s0;pt.createFactory=function(t){var e=s0.bind(null,t);return e.type=t,e};pt.createRef=function(){return{current:null}};pt.forwardRef=function(t){return{$$typeof:wy,render:t}};pt.isValidElement=Zf;pt.lazy=function(t){return{$$typeof:Ay,_payload:{_status:-1,_result:t},_init:Py}};pt.memo=function(t,e){return{$$typeof:by,type:t,compare:e===void 0?null:e}};pt.startTransition=function(t){var e=Dl.transition;Dl.transition={};try{t()}finally{Dl.transition=e}};pt.unstable_act=r0;pt.useCallback=function(t,e){return An.current.useCallback(t,e)};pt.useContext=function(t){return An.current.useContext(t)};pt.useDebugValue=function(){};pt.useDeferredValue=function(t){return An.current.useDeferredValue(t)};pt.useEffect=function(t,e){return An.current.useEffect(t,e)};pt.useId=function(){return An.current.useId()};pt.useImperativeHandle=function(t,e,n){return An.current.useImperativeHandle(t,e,n)};pt.useInsertionEffect=function(t,e){return An.current.useInsertionEffect(t,e)};pt.useLayoutEffect=function(t,e){return An.current.useLayoutEffect(t,e)};pt.useMemo=function(t,e){return An.current.useMemo(t,e)};pt.useReducer=function(t,e,n){return An.current.useReducer(t,e,n)};pt.useRef=function(t){return An.current.useRef(t)};pt.useState=function(t){return An.current.useState(t)};pt.useSyncExternalStore=function(t,e,n){return An.current.useSyncExternalStore(t,e,n)};pt.useTransition=function(){return An.current.useTransition()};pt.version="18.3.1";Qg.exports=pt;var X=Qg.exports;const Iy=xy(X);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dy=X,ky=Symbol.for("react.element"),Uy=Symbol.for("react.fragment"),Fy=Object.prototype.hasOwnProperty,Oy=Dy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,zy={key:!0,ref:!0,__self:!0,__source:!0};function a0(t,e,n){var i,s={},r=null,o=null;n!==void 0&&(r=""+n),e.key!==void 0&&(r=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Fy.call(e,i)&&!zy.hasOwnProperty(i)&&(s[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)s[i]===void 0&&(s[i]=e[i]);return{$$typeof:ky,type:t,key:r,ref:o,props:s,_owner:Oy.current}}Fc.Fragment=Uy;Fc.jsx=a0;Fc.jsxs=a0;Kg.exports=Fc;var a=Kg.exports,ud={},o0={exports:{}},Xn={},l0={exports:{}},c0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,G){var Y=H.length;H.push(G);e:for(;0<Y;){var ne=Y-1>>>1,fe=H[ne];if(0<s(fe,G))H[ne]=G,H[Y]=fe,Y=ne;else break e}}function n(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var G=H[0],Y=H.pop();if(Y!==G){H[0]=Y;e:for(var ne=0,fe=H.length,De=fe>>>1;ne<De;){var te=2*(ne+1)-1,ve=H[te],ye=te+1,Pe=H[ye];if(0>s(ve,Y))ye<fe&&0>s(Pe,ve)?(H[ne]=Pe,H[ye]=Y,ne=ye):(H[ne]=ve,H[te]=Y,ne=te);else if(ye<fe&&0>s(Pe,Y))H[ne]=Pe,H[ye]=Y,ne=ye;else break e}}return G}function s(H,G){var Y=H.sortIndex-G.sortIndex;return Y!==0?Y:H.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var r=performance;t.unstable_now=function(){return r.now()}}else{var o=Date,l=o.now();t.unstable_now=function(){return o.now()-l}}var c=[],u=[],h=1,m=null,f=3,p=!1,y=!1,_=!1,x=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(H){for(var G=n(u);G!==null;){if(G.callback===null)i(u);else if(G.startTime<=H)i(u),G.sortIndex=G.expirationTime,e(c,G);else break;G=n(u)}}function S(H){if(_=!1,M(H),!y)if(n(c)!==null)y=!0,j(T);else{var G=n(u);G!==null&&F(S,G.startTime-H)}}function T(H,G){y=!1,_&&(_=!1,d(E),E=-1),p=!0;var Y=f;try{for(M(G),m=n(c);m!==null&&(!(m.expirationTime>G)||H&&!I());){var ne=m.callback;if(typeof ne=="function"){m.callback=null,f=m.priorityLevel;var fe=ne(m.expirationTime<=G);G=t.unstable_now(),typeof fe=="function"?m.callback=fe:m===n(c)&&i(c),M(G)}else i(c);m=n(c)}if(m!==null)var De=!0;else{var te=n(u);te!==null&&F(S,te.startTime-G),De=!1}return De}finally{m=null,f=Y,p=!1}}var A=!1,v=null,E=-1,P=5,C=-1;function I(){return!(t.unstable_now()-C<P)}function k(){if(v!==null){var H=t.unstable_now();C=H;var G=!0;try{G=v(!0,H)}finally{G?B():(A=!1,v=null)}}else A=!1}var B;if(typeof g=="function")B=function(){g(k)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,D=L.port2;L.port1.onmessage=k,B=function(){D.postMessage(null)}}else B=function(){x(k,0)};function j(H){v=H,A||(A=!0,B())}function F(H,G){E=x(function(){H(t.unstable_now())},G)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){y||p||(y=!0,j(T))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(H){switch(f){case 1:case 2:case 3:var G=3;break;default:G=f}var Y=f;f=G;try{return H()}finally{f=Y}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,G){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var Y=f;f=H;try{return G()}finally{f=Y}},t.unstable_scheduleCallback=function(H,G,Y){var ne=t.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?ne+Y:ne):Y=ne,H){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=Y+fe,H={id:h++,callback:G,priorityLevel:H,startTime:Y,expirationTime:fe,sortIndex:-1},Y>ne?(H.sortIndex=Y,e(u,H),n(c)===null&&H===n(u)&&(_?(d(E),E=-1):_=!0,F(S,Y-ne))):(H.sortIndex=fe,e(c,H),y||p||(y=!0,j(T))),H},t.unstable_shouldYield=I,t.unstable_wrapCallback=function(H){var G=f;return function(){var Y=f;f=G;try{return H.apply(this,arguments)}finally{f=Y}}}})(c0);l0.exports=c0;var By=l0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jy=X,Wn=By;function xe(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var u0=new Set,eo={};function or(t,e){Qr(t,e),Qr(t+"Capture",e)}function Qr(t,e){for(eo[t]=e,t=0;t<e.length;t++)u0.add(e[t])}var Zi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),dd=Object.prototype.hasOwnProperty,Gy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Up={},Fp={};function Hy(t){return dd.call(Fp,t)?!0:dd.call(Up,t)?!1:Gy.test(t)?Fp[t]=!0:(Up[t]=!0,!1)}function Vy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Wy(t,e,n,i){if(e===null||typeof e>"u"||Vy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Cn(t,e,n,i,s,r,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=r,this.removeEmptyString=o}var fn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){fn[t]=new Cn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];fn[e]=new Cn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){fn[t]=new Cn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){fn[t]=new Cn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){fn[t]=new Cn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){fn[t]=new Cn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){fn[t]=new Cn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){fn[t]=new Cn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){fn[t]=new Cn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Jf=/[\-:]([a-z])/g;function eh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Jf,eh);fn[e]=new Cn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Jf,eh);fn[e]=new Cn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Jf,eh);fn[e]=new Cn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){fn[t]=new Cn(t,1,!1,t.toLowerCase(),null,!1,!1)});fn.xlinkHref=new Cn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){fn[t]=new Cn(t,1,!1,t.toLowerCase(),null,!0,!0)});function th(t,e,n,i){var s=fn.hasOwnProperty(e)?fn[e]:null;(s!==null?s.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Wy(e,n,s,i)&&(n=null),i||s===null?Hy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,i=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var is=jy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Vo=Symbol.for("react.element"),Pr=Symbol.for("react.portal"),Lr=Symbol.for("react.fragment"),nh=Symbol.for("react.strict_mode"),fd=Symbol.for("react.profiler"),d0=Symbol.for("react.provider"),f0=Symbol.for("react.context"),ih=Symbol.for("react.forward_ref"),hd=Symbol.for("react.suspense"),pd=Symbol.for("react.suspense_list"),sh=Symbol.for("react.memo"),hs=Symbol.for("react.lazy"),h0=Symbol.for("react.offscreen"),Op=Symbol.iterator;function Sa(t){return t===null||typeof t!="object"?null:(t=Op&&t[Op]||t["@@iterator"],typeof t=="function"?t:null)}var Vt=Object.assign,ou;function Ua(t){if(ou===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);ou=e&&e[1]||""}return`
`+ou+t}var lu=!1;function cu(t,e){if(!t||lu)return"";lu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var s=u.stack.split(`
`),r=i.stack.split(`
`),o=s.length-1,l=r.length-1;1<=o&&0<=l&&s[o]!==r[l];)l--;for(;1<=o&&0<=l;o--,l--)if(s[o]!==r[l]){if(o!==1||l!==1)do if(o--,l--,0>l||s[o]!==r[l]){var c=`
`+s[o].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=o&&0<=l);break}}}finally{lu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Ua(t):""}function Xy(t){switch(t.tag){case 5:return Ua(t.type);case 16:return Ua("Lazy");case 13:return Ua("Suspense");case 19:return Ua("SuspenseList");case 0:case 2:case 15:return t=cu(t.type,!1),t;case 11:return t=cu(t.type.render,!1),t;case 1:return t=cu(t.type,!0),t;default:return""}}function md(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Lr:return"Fragment";case Pr:return"Portal";case fd:return"Profiler";case nh:return"StrictMode";case hd:return"Suspense";case pd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case f0:return(t.displayName||"Context")+".Consumer";case d0:return(t._context.displayName||"Context")+".Provider";case ih:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case sh:return e=t.displayName||null,e!==null?e:md(t.type)||"Memo";case hs:e=t._payload,t=t._init;try{return md(t(e))}catch{}}return null}function qy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return md(e);case 8:return e===nh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Ps(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function p0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function $y(t){var e=p0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,r=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){i=""+o,r.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Wo(t){t._valueTracker||(t._valueTracker=$y(t))}function m0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=p0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Zl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function gd(t,e){var n=e.checked;return Vt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function zp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Ps(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function g0(t,e){e=e.checked,e!=null&&th(t,"checked",e,!1)}function xd(t,e){g0(t,e);var n=Ps(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?vd(t,e.type,n):e.hasOwnProperty("defaultValue")&&vd(t,e.type,Ps(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Bp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function vd(t,e,n){(e!=="number"||Zl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Fa=Array.isArray;function Hr(t,e,n,i){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Ps(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,i&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function yd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(xe(91));return Vt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function jp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(xe(92));if(Fa(n)){if(1<n.length)throw Error(xe(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Ps(n)}}function x0(t,e){var n=Ps(e.value),i=Ps(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Gp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function v0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function _d(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?v0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Xo,y0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Xo=Xo||document.createElement("div"),Xo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Xo.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function to(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ha={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Yy=["Webkit","ms","Moz","O"];Object.keys(Ha).forEach(function(t){Yy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ha[e]=Ha[t]})});function _0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ha.hasOwnProperty(t)&&Ha[t]?(""+e).trim():e+"px"}function S0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,s=_0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,s):t[n]=s}}var Ky=Vt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Sd(t,e){if(e){if(Ky[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(xe(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(xe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(xe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(xe(62))}}function Md(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ed=null;function rh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var wd=null,Vr=null,Wr=null;function Hp(t){if(t=Co(t)){if(typeof wd!="function")throw Error(xe(280));var e=t.stateNode;e&&(e=Gc(e),wd(t.stateNode,t.type,e))}}function M0(t){Vr?Wr?Wr.push(t):Wr=[t]:Vr=t}function E0(){if(Vr){var t=Vr,e=Wr;if(Wr=Vr=null,Hp(t),e)for(t=0;t<e.length;t++)Hp(e[t])}}function w0(t,e){return t(e)}function T0(){}var uu=!1;function b0(t,e,n){if(uu)return t(e,n);uu=!0;try{return w0(t,e,n)}finally{uu=!1,(Vr!==null||Wr!==null)&&(T0(),E0())}}function no(t,e){var n=t.stateNode;if(n===null)return null;var i=Gc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(xe(231,e,typeof n));return n}var Td=!1;if(Zi)try{var Ma={};Object.defineProperty(Ma,"passive",{get:function(){Td=!0}}),window.addEventListener("test",Ma,Ma),window.removeEventListener("test",Ma,Ma)}catch{Td=!1}function Qy(t,e,n,i,s,r,o,l,c){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(h){this.onError(h)}}var Va=!1,Jl=null,ec=!1,bd=null,Zy={onError:function(t){Va=!0,Jl=t}};function Jy(t,e,n,i,s,r,o,l,c){Va=!1,Jl=null,Qy.apply(Zy,arguments)}function e1(t,e,n,i,s,r,o,l,c){if(Jy.apply(this,arguments),Va){if(Va){var u=Jl;Va=!1,Jl=null}else throw Error(xe(198));ec||(ec=!0,bd=u)}}function lr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function A0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Vp(t){if(lr(t)!==t)throw Error(xe(188))}function t1(t){var e=t.alternate;if(!e){if(e=lr(t),e===null)throw Error(xe(188));return e!==t?null:t}for(var n=t,i=e;;){var s=n.return;if(s===null)break;var r=s.alternate;if(r===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===r.child){for(r=s.child;r;){if(r===n)return Vp(s),t;if(r===i)return Vp(s),e;r=r.sibling}throw Error(xe(188))}if(n.return!==i.return)n=s,i=r;else{for(var o=!1,l=s.child;l;){if(l===n){o=!0,n=s,i=r;break}if(l===i){o=!0,i=s,n=r;break}l=l.sibling}if(!o){for(l=r.child;l;){if(l===n){o=!0,n=r,i=s;break}if(l===i){o=!0,i=r,n=s;break}l=l.sibling}if(!o)throw Error(xe(189))}}if(n.alternate!==i)throw Error(xe(190))}if(n.tag!==3)throw Error(xe(188));return n.stateNode.current===n?t:e}function C0(t){return t=t1(t),t!==null?R0(t):null}function R0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=R0(t);if(e!==null)return e;t=t.sibling}return null}var N0=Wn.unstable_scheduleCallback,Wp=Wn.unstable_cancelCallback,n1=Wn.unstable_shouldYield,i1=Wn.unstable_requestPaint,qt=Wn.unstable_now,s1=Wn.unstable_getCurrentPriorityLevel,ah=Wn.unstable_ImmediatePriority,P0=Wn.unstable_UserBlockingPriority,tc=Wn.unstable_NormalPriority,r1=Wn.unstable_LowPriority,L0=Wn.unstable_IdlePriority,Oc=null,Ni=null;function a1(t){if(Ni&&typeof Ni.onCommitFiberRoot=="function")try{Ni.onCommitFiberRoot(Oc,t,void 0,(t.current.flags&128)===128)}catch{}}var gi=Math.clz32?Math.clz32:c1,o1=Math.log,l1=Math.LN2;function c1(t){return t>>>=0,t===0?32:31-(o1(t)/l1|0)|0}var qo=64,$o=4194304;function Oa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function nc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes,o=n&268435455;if(o!==0){var l=o&~s;l!==0?i=Oa(l):(r&=o,r!==0&&(i=Oa(r)))}else o=n&~s,o!==0?i=Oa(o):r!==0&&(i=Oa(r));if(i===0)return 0;if(e!==0&&e!==i&&!(e&s)&&(s=i&-i,r=e&-e,s>=r||s===16&&(r&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-gi(e),s=1<<n,i|=t[n],e&=~s;return i}function u1(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function d1(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,s=t.expirationTimes,r=t.pendingLanes;0<r;){var o=31-gi(r),l=1<<o,c=s[o];c===-1?(!(l&n)||l&i)&&(s[o]=u1(l,e)):c<=e&&(t.expiredLanes|=l),r&=~l}}function Ad(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function I0(){var t=qo;return qo<<=1,!(qo&4194240)&&(qo=64),t}function du(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function bo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-gi(e),t[e]=n}function f1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-gi(n),r=1<<s;e[s]=0,i[s]=-1,t[s]=-1,n&=~r}}function oh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-gi(n),s=1<<i;s&e|t[i]&e&&(t[i]|=e),n&=~s}}var Rt=0;function D0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var k0,lh,U0,F0,O0,Cd=!1,Yo=[],Es=null,ws=null,Ts=null,io=new Map,so=new Map,gs=[],h1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Xp(t,e){switch(t){case"focusin":case"focusout":Es=null;break;case"dragenter":case"dragleave":ws=null;break;case"mouseover":case"mouseout":Ts=null;break;case"pointerover":case"pointerout":io.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":so.delete(e.pointerId)}}function Ea(t,e,n,i,s,r){return t===null||t.nativeEvent!==r?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:r,targetContainers:[s]},e!==null&&(e=Co(e),e!==null&&lh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function p1(t,e,n,i,s){switch(e){case"focusin":return Es=Ea(Es,t,e,n,i,s),!0;case"dragenter":return ws=Ea(ws,t,e,n,i,s),!0;case"mouseover":return Ts=Ea(Ts,t,e,n,i,s),!0;case"pointerover":var r=s.pointerId;return io.set(r,Ea(io.get(r)||null,t,e,n,i,s)),!0;case"gotpointercapture":return r=s.pointerId,so.set(r,Ea(so.get(r)||null,t,e,n,i,s)),!0}return!1}function z0(t){var e=Xs(t.target);if(e!==null){var n=lr(e);if(n!==null){if(e=n.tag,e===13){if(e=A0(n),e!==null){t.blockedOn=e,O0(t.priority,function(){U0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function kl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Rd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Ed=i,n.target.dispatchEvent(i),Ed=null}else return e=Co(n),e!==null&&lh(e),t.blockedOn=n,!1;e.shift()}return!0}function qp(t,e,n){kl(t)&&n.delete(e)}function m1(){Cd=!1,Es!==null&&kl(Es)&&(Es=null),ws!==null&&kl(ws)&&(ws=null),Ts!==null&&kl(Ts)&&(Ts=null),io.forEach(qp),so.forEach(qp)}function wa(t,e){t.blockedOn===e&&(t.blockedOn=null,Cd||(Cd=!0,Wn.unstable_scheduleCallback(Wn.unstable_NormalPriority,m1)))}function ro(t){function e(s){return wa(s,t)}if(0<Yo.length){wa(Yo[0],t);for(var n=1;n<Yo.length;n++){var i=Yo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Es!==null&&wa(Es,t),ws!==null&&wa(ws,t),Ts!==null&&wa(Ts,t),io.forEach(e),so.forEach(e),n=0;n<gs.length;n++)i=gs[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<gs.length&&(n=gs[0],n.blockedOn===null);)z0(n),n.blockedOn===null&&gs.shift()}var Xr=is.ReactCurrentBatchConfig,ic=!0;function g1(t,e,n,i){var s=Rt,r=Xr.transition;Xr.transition=null;try{Rt=1,ch(t,e,n,i)}finally{Rt=s,Xr.transition=r}}function x1(t,e,n,i){var s=Rt,r=Xr.transition;Xr.transition=null;try{Rt=4,ch(t,e,n,i)}finally{Rt=s,Xr.transition=r}}function ch(t,e,n,i){if(ic){var s=Rd(t,e,n,i);if(s===null)Su(t,e,i,sc,n),Xp(t,i);else if(p1(s,t,e,n,i))i.stopPropagation();else if(Xp(t,i),e&4&&-1<h1.indexOf(t)){for(;s!==null;){var r=Co(s);if(r!==null&&k0(r),r=Rd(t,e,n,i),r===null&&Su(t,e,i,sc,n),r===s)break;s=r}s!==null&&i.stopPropagation()}else Su(t,e,i,null,n)}}var sc=null;function Rd(t,e,n,i){if(sc=null,t=rh(i),t=Xs(t),t!==null)if(e=lr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=A0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return sc=t,null}function B0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(s1()){case ah:return 1;case P0:return 4;case tc:case r1:return 16;case L0:return 536870912;default:return 16}default:return 16}}var ys=null,uh=null,Ul=null;function j0(){if(Ul)return Ul;var t,e=uh,n=e.length,i,s="value"in ys?ys.value:ys.textContent,r=s.length;for(t=0;t<n&&e[t]===s[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===s[r-i];i++);return Ul=s.slice(t,1<i?1-i:void 0)}function Fl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ko(){return!0}function $p(){return!1}function qn(t){function e(n,i,s,r,o){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=r,this.target=o,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(r):r[l]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Ko:$p,this.isPropagationStopped=$p,this}return Vt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ko)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ko)},persist:function(){},isPersistent:Ko}),e}var ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dh=qn(ua),Ao=Vt({},ua,{view:0,detail:0}),v1=qn(Ao),fu,hu,Ta,zc=Vt({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ta&&(Ta&&t.type==="mousemove"?(fu=t.screenX-Ta.screenX,hu=t.screenY-Ta.screenY):hu=fu=0,Ta=t),fu)},movementY:function(t){return"movementY"in t?t.movementY:hu}}),Yp=qn(zc),y1=Vt({},zc,{dataTransfer:0}),_1=qn(y1),S1=Vt({},Ao,{relatedTarget:0}),pu=qn(S1),M1=Vt({},ua,{animationName:0,elapsedTime:0,pseudoElement:0}),E1=qn(M1),w1=Vt({},ua,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),T1=qn(w1),b1=Vt({},ua,{data:0}),Kp=qn(b1),A1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},C1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},R1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function N1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=R1[t])?!!e[t]:!1}function fh(){return N1}var P1=Vt({},Ao,{key:function(t){if(t.key){var e=A1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?C1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fh,charCode:function(t){return t.type==="keypress"?Fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),L1=qn(P1),I1=Vt({},zc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qp=qn(I1),D1=Vt({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fh}),k1=qn(D1),U1=Vt({},ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),F1=qn(U1),O1=Vt({},zc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),z1=qn(O1),B1=[9,13,27,32],hh=Zi&&"CompositionEvent"in window,Wa=null;Zi&&"documentMode"in document&&(Wa=document.documentMode);var j1=Zi&&"TextEvent"in window&&!Wa,G0=Zi&&(!hh||Wa&&8<Wa&&11>=Wa),Zp=" ",Jp=!1;function H0(t,e){switch(t){case"keyup":return B1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function V0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ir=!1;function G1(t,e){switch(t){case"compositionend":return V0(e);case"keypress":return e.which!==32?null:(Jp=!0,Zp);case"textInput":return t=e.data,t===Zp&&Jp?null:t;default:return null}}function H1(t,e){if(Ir)return t==="compositionend"||!hh&&H0(t,e)?(t=j0(),Ul=uh=ys=null,Ir=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return G0&&e.locale!=="ko"?null:e.data;default:return null}}var V1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function em(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!V1[t.type]:e==="textarea"}function W0(t,e,n,i){M0(i),e=rc(e,"onChange"),0<e.length&&(n=new dh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Xa=null,ao=null;function W1(t){nx(t,0)}function Bc(t){var e=Ur(t);if(m0(e))return t}function X1(t,e){if(t==="change")return e}var X0=!1;if(Zi){var mu;if(Zi){var gu="oninput"in document;if(!gu){var tm=document.createElement("div");tm.setAttribute("oninput","return;"),gu=typeof tm.oninput=="function"}mu=gu}else mu=!1;X0=mu&&(!document.documentMode||9<document.documentMode)}function nm(){Xa&&(Xa.detachEvent("onpropertychange",q0),ao=Xa=null)}function q0(t){if(t.propertyName==="value"&&Bc(ao)){var e=[];W0(e,ao,t,rh(t)),b0(W1,e)}}function q1(t,e,n){t==="focusin"?(nm(),Xa=e,ao=n,Xa.attachEvent("onpropertychange",q0)):t==="focusout"&&nm()}function $1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Bc(ao)}function Y1(t,e){if(t==="click")return Bc(e)}function K1(t,e){if(t==="input"||t==="change")return Bc(e)}function Q1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var vi=typeof Object.is=="function"?Object.is:Q1;function oo(t,e){if(vi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!dd.call(e,s)||!vi(t[s],e[s]))return!1}return!0}function im(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function sm(t,e){var n=im(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=im(n)}}function $0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?$0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Y0(){for(var t=window,e=Zl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Zl(t.document)}return e}function ph(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Z1(t){var e=Y0(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&$0(n.ownerDocument.documentElement,n)){if(i!==null&&ph(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,r=Math.min(i.start,s);i=i.end===void 0?r:Math.min(i.end,s),!t.extend&&r>i&&(s=i,i=r,r=s),s=sm(n,r);var o=sm(n,i);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),r>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var J1=Zi&&"documentMode"in document&&11>=document.documentMode,Dr=null,Nd=null,qa=null,Pd=!1;function rm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Pd||Dr==null||Dr!==Zl(i)||(i=Dr,"selectionStart"in i&&ph(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),qa&&oo(qa,i)||(qa=i,i=rc(Nd,"onSelect"),0<i.length&&(e=new dh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Dr)))}function Qo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var kr={animationend:Qo("Animation","AnimationEnd"),animationiteration:Qo("Animation","AnimationIteration"),animationstart:Qo("Animation","AnimationStart"),transitionend:Qo("Transition","TransitionEnd")},xu={},K0={};Zi&&(K0=document.createElement("div").style,"AnimationEvent"in window||(delete kr.animationend.animation,delete kr.animationiteration.animation,delete kr.animationstart.animation),"TransitionEvent"in window||delete kr.transitionend.transition);function jc(t){if(xu[t])return xu[t];if(!kr[t])return t;var e=kr[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in K0)return xu[t]=e[n];return t}var Q0=jc("animationend"),Z0=jc("animationiteration"),J0=jc("animationstart"),ex=jc("transitionend"),tx=new Map,am="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Us(t,e){tx.set(t,e),or(e,[t])}for(var vu=0;vu<am.length;vu++){var yu=am[vu],e_=yu.toLowerCase(),t_=yu[0].toUpperCase()+yu.slice(1);Us(e_,"on"+t_)}Us(Q0,"onAnimationEnd");Us(Z0,"onAnimationIteration");Us(J0,"onAnimationStart");Us("dblclick","onDoubleClick");Us("focusin","onFocus");Us("focusout","onBlur");Us(ex,"onTransitionEnd");Qr("onMouseEnter",["mouseout","mouseover"]);Qr("onMouseLeave",["mouseout","mouseover"]);Qr("onPointerEnter",["pointerout","pointerover"]);Qr("onPointerLeave",["pointerout","pointerover"]);or("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));or("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));or("onBeforeInput",["compositionend","keypress","textInput","paste"]);or("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));or("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));or("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var za="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),n_=new Set("cancel close invalid load scroll toggle".split(" ").concat(za));function om(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,e1(i,e,void 0,t),t.currentTarget=null}function nx(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],s=i.event;i=i.listeners;e:{var r=void 0;if(e)for(var o=i.length-1;0<=o;o--){var l=i[o],c=l.instance,u=l.currentTarget;if(l=l.listener,c!==r&&s.isPropagationStopped())break e;om(s,l,u),r=c}else for(o=0;o<i.length;o++){if(l=i[o],c=l.instance,u=l.currentTarget,l=l.listener,c!==r&&s.isPropagationStopped())break e;om(s,l,u),r=c}}}if(ec)throw t=bd,ec=!1,bd=null,t}function Dt(t,e){var n=e[Ud];n===void 0&&(n=e[Ud]=new Set);var i=t+"__bubble";n.has(i)||(ix(e,t,2,!1),n.add(i))}function _u(t,e,n){var i=0;e&&(i|=4),ix(n,t,i,e)}var Zo="_reactListening"+Math.random().toString(36).slice(2);function lo(t){if(!t[Zo]){t[Zo]=!0,u0.forEach(function(n){n!=="selectionchange"&&(n_.has(n)||_u(n,!1,t),_u(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Zo]||(e[Zo]=!0,_u("selectionchange",!1,e))}}function ix(t,e,n,i){switch(B0(e)){case 1:var s=g1;break;case 4:s=x1;break;default:s=ch}n=s.bind(null,e,n,t),s=void 0,!Td||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),i?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function Su(t,e,n,i,s){var r=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var l=i.stateNode.containerInfo;if(l===s||l.nodeType===8&&l.parentNode===s)break;if(o===4)for(o=i.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===s||c.nodeType===8&&c.parentNode===s))return;o=o.return}for(;l!==null;){if(o=Xs(l),o===null)return;if(c=o.tag,c===5||c===6){i=r=o;continue e}l=l.parentNode}}i=i.return}b0(function(){var u=r,h=rh(n),m=[];e:{var f=tx.get(t);if(f!==void 0){var p=dh,y=t;switch(t){case"keypress":if(Fl(n)===0)break e;case"keydown":case"keyup":p=L1;break;case"focusin":y="focus",p=pu;break;case"focusout":y="blur",p=pu;break;case"beforeblur":case"afterblur":p=pu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Yp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=_1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=k1;break;case Q0:case Z0:case J0:p=E1;break;case ex:p=F1;break;case"scroll":p=v1;break;case"wheel":p=z1;break;case"copy":case"cut":case"paste":p=T1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Qp}var _=(e&4)!==0,x=!_&&t==="scroll",d=_?f!==null?f+"Capture":null:f;_=[];for(var g=u,M;g!==null;){M=g;var S=M.stateNode;if(M.tag===5&&S!==null&&(M=S,d!==null&&(S=no(g,d),S!=null&&_.push(co(g,S,M)))),x)break;g=g.return}0<_.length&&(f=new p(f,y,null,n,h),m.push({event:f,listeners:_}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",f&&n!==Ed&&(y=n.relatedTarget||n.fromElement)&&(Xs(y)||y[Ji]))break e;if((p||f)&&(f=h.window===h?h:(f=h.ownerDocument)?f.defaultView||f.parentWindow:window,p?(y=n.relatedTarget||n.toElement,p=u,y=y?Xs(y):null,y!==null&&(x=lr(y),y!==x||y.tag!==5&&y.tag!==6)&&(y=null)):(p=null,y=u),p!==y)){if(_=Yp,S="onMouseLeave",d="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(_=Qp,S="onPointerLeave",d="onPointerEnter",g="pointer"),x=p==null?f:Ur(p),M=y==null?f:Ur(y),f=new _(S,g+"leave",p,n,h),f.target=x,f.relatedTarget=M,S=null,Xs(h)===u&&(_=new _(d,g+"enter",y,n,h),_.target=M,_.relatedTarget=x,S=_),x=S,p&&y)t:{for(_=p,d=y,g=0,M=_;M;M=xr(M))g++;for(M=0,S=d;S;S=xr(S))M++;for(;0<g-M;)_=xr(_),g--;for(;0<M-g;)d=xr(d),M--;for(;g--;){if(_===d||d!==null&&_===d.alternate)break t;_=xr(_),d=xr(d)}_=null}else _=null;p!==null&&lm(m,f,p,_,!1),y!==null&&x!==null&&lm(m,x,y,_,!0)}}e:{if(f=u?Ur(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var T=X1;else if(em(f))if(X0)T=K1;else{T=$1;var A=q1}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(T=Y1);if(T&&(T=T(t,u))){W0(m,T,n,h);break e}A&&A(t,f,u),t==="focusout"&&(A=f._wrapperState)&&A.controlled&&f.type==="number"&&vd(f,"number",f.value)}switch(A=u?Ur(u):window,t){case"focusin":(em(A)||A.contentEditable==="true")&&(Dr=A,Nd=u,qa=null);break;case"focusout":qa=Nd=Dr=null;break;case"mousedown":Pd=!0;break;case"contextmenu":case"mouseup":case"dragend":Pd=!1,rm(m,n,h);break;case"selectionchange":if(J1)break;case"keydown":case"keyup":rm(m,n,h)}var v;if(hh)e:{switch(t){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Ir?H0(t,n)&&(E="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(G0&&n.locale!=="ko"&&(Ir||E!=="onCompositionStart"?E==="onCompositionEnd"&&Ir&&(v=j0()):(ys=h,uh="value"in ys?ys.value:ys.textContent,Ir=!0)),A=rc(u,E),0<A.length&&(E=new Kp(E,t,null,n,h),m.push({event:E,listeners:A}),v?E.data=v:(v=V0(n),v!==null&&(E.data=v)))),(v=j1?G1(t,n):H1(t,n))&&(u=rc(u,"onBeforeInput"),0<u.length&&(h=new Kp("onBeforeInput","beforeinput",null,n,h),m.push({event:h,listeners:u}),h.data=v))}nx(m,e)})}function co(t,e,n){return{instance:t,listener:e,currentTarget:n}}function rc(t,e){for(var n=e+"Capture",i=[];t!==null;){var s=t,r=s.stateNode;s.tag===5&&r!==null&&(s=r,r=no(t,n),r!=null&&i.unshift(co(t,r,s)),r=no(t,e),r!=null&&i.push(co(t,r,s))),t=t.return}return i}function xr(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function lm(t,e,n,i,s){for(var r=e._reactName,o=[];n!==null&&n!==i;){var l=n,c=l.alternate,u=l.stateNode;if(c!==null&&c===i)break;l.tag===5&&u!==null&&(l=u,s?(c=no(n,r),c!=null&&o.unshift(co(n,c,l))):s||(c=no(n,r),c!=null&&o.push(co(n,c,l)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var i_=/\r\n?/g,s_=/\u0000|\uFFFD/g;function cm(t){return(typeof t=="string"?t:""+t).replace(i_,`
`).replace(s_,"")}function Jo(t,e,n){if(e=cm(e),cm(t)!==e&&n)throw Error(xe(425))}function ac(){}var Ld=null,Id=null;function Dd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var kd=typeof setTimeout=="function"?setTimeout:void 0,r_=typeof clearTimeout=="function"?clearTimeout:void 0,um=typeof Promise=="function"?Promise:void 0,a_=typeof queueMicrotask=="function"?queueMicrotask:typeof um<"u"?function(t){return um.resolve(null).then(t).catch(o_)}:kd;function o_(t){setTimeout(function(){throw t})}function Mu(t,e){var n=e,i=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(i===0){t.removeChild(s),ro(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=s}while(n);ro(e)}function bs(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function dm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var da=Math.random().toString(36).slice(2),Ai="__reactFiber$"+da,uo="__reactProps$"+da,Ji="__reactContainer$"+da,Ud="__reactEvents$"+da,l_="__reactListeners$"+da,c_="__reactHandles$"+da;function Xs(t){var e=t[Ai];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ji]||n[Ai]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=dm(t);t!==null;){if(n=t[Ai])return n;t=dm(t)}return e}t=n,n=t.parentNode}return null}function Co(t){return t=t[Ai]||t[Ji],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ur(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(xe(33))}function Gc(t){return t[uo]||null}var Fd=[],Fr=-1;function Fs(t){return{current:t}}function kt(t){0>Fr||(t.current=Fd[Fr],Fd[Fr]=null,Fr--)}function Lt(t,e){Fr++,Fd[Fr]=t.current,t.current=e}var Ls={},yn=Fs(Ls),Dn=Fs(!1),Js=Ls;function Zr(t,e){var n=t.type.contextTypes;if(!n)return Ls;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var s={},r;for(r in n)s[r]=e[r];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function kn(t){return t=t.childContextTypes,t!=null}function oc(){kt(Dn),kt(yn)}function fm(t,e,n){if(yn.current!==Ls)throw Error(xe(168));Lt(yn,e),Lt(Dn,n)}function sx(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var s in i)if(!(s in e))throw Error(xe(108,qy(t)||"Unknown",s));return Vt({},n,i)}function lc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ls,Js=yn.current,Lt(yn,t),Lt(Dn,Dn.current),!0}function hm(t,e,n){var i=t.stateNode;if(!i)throw Error(xe(169));n?(t=sx(t,e,Js),i.__reactInternalMemoizedMergedChildContext=t,kt(Dn),kt(yn),Lt(yn,t)):kt(Dn),Lt(Dn,n)}var Wi=null,Hc=!1,Eu=!1;function rx(t){Wi===null?Wi=[t]:Wi.push(t)}function u_(t){Hc=!0,rx(t)}function Os(){if(!Eu&&Wi!==null){Eu=!0;var t=0,e=Rt;try{var n=Wi;for(Rt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Wi=null,Hc=!1}catch(s){throw Wi!==null&&(Wi=Wi.slice(t+1)),N0(ah,Os),s}finally{Rt=e,Eu=!1}}return null}var Or=[],zr=0,cc=null,uc=0,Zn=[],Jn=0,er=null,Xi=1,qi="";function Vs(t,e){Or[zr++]=uc,Or[zr++]=cc,cc=t,uc=e}function ax(t,e,n){Zn[Jn++]=Xi,Zn[Jn++]=qi,Zn[Jn++]=er,er=t;var i=Xi;t=qi;var s=32-gi(i)-1;i&=~(1<<s),n+=1;var r=32-gi(e)+s;if(30<r){var o=s-s%5;r=(i&(1<<o)-1).toString(32),i>>=o,s-=o,Xi=1<<32-gi(e)+s|n<<s|i,qi=r+t}else Xi=1<<r|n<<s|i,qi=t}function mh(t){t.return!==null&&(Vs(t,1),ax(t,1,0))}function gh(t){for(;t===cc;)cc=Or[--zr],Or[zr]=null,uc=Or[--zr],Or[zr]=null;for(;t===er;)er=Zn[--Jn],Zn[Jn]=null,qi=Zn[--Jn],Zn[Jn]=null,Xi=Zn[--Jn],Zn[Jn]=null}var Vn=null,Hn=null,zt=!1,fi=null;function ox(t,e){var n=ei(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function pm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Vn=t,Hn=bs(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Vn=t,Hn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=er!==null?{id:Xi,overflow:qi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ei(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Vn=t,Hn=null,!0):!1;default:return!1}}function Od(t){return(t.mode&1)!==0&&(t.flags&128)===0}function zd(t){if(zt){var e=Hn;if(e){var n=e;if(!pm(t,e)){if(Od(t))throw Error(xe(418));e=bs(n.nextSibling);var i=Vn;e&&pm(t,e)?ox(i,n):(t.flags=t.flags&-4097|2,zt=!1,Vn=t)}}else{if(Od(t))throw Error(xe(418));t.flags=t.flags&-4097|2,zt=!1,Vn=t}}}function mm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Vn=t}function el(t){if(t!==Vn)return!1;if(!zt)return mm(t),zt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Dd(t.type,t.memoizedProps)),e&&(e=Hn)){if(Od(t))throw lx(),Error(xe(418));for(;e;)ox(t,e),e=bs(e.nextSibling)}if(mm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(xe(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Hn=bs(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Hn=null}}else Hn=Vn?bs(t.stateNode.nextSibling):null;return!0}function lx(){for(var t=Hn;t;)t=bs(t.nextSibling)}function Jr(){Hn=Vn=null,zt=!1}function xh(t){fi===null?fi=[t]:fi.push(t)}var d_=is.ReactCurrentBatchConfig;function ba(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(xe(309));var i=n.stateNode}if(!i)throw Error(xe(147,t));var s=i,r=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===r?e.ref:(e=function(o){var l=s.refs;o===null?delete l[r]:l[r]=o},e._stringRef=r,e)}if(typeof t!="string")throw Error(xe(284));if(!n._owner)throw Error(xe(290,t))}return t}function tl(t,e){throw t=Object.prototype.toString.call(e),Error(xe(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function gm(t){var e=t._init;return e(t._payload)}function cx(t){function e(d,g){if(t){var M=d.deletions;M===null?(d.deletions=[g],d.flags|=16):M.push(g)}}function n(d,g){if(!t)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function s(d,g){return d=Ns(d,g),d.index=0,d.sibling=null,d}function r(d,g,M){return d.index=M,t?(M=d.alternate,M!==null?(M=M.index,M<g?(d.flags|=2,g):M):(d.flags|=2,g)):(d.flags|=1048576,g)}function o(d){return t&&d.alternate===null&&(d.flags|=2),d}function l(d,g,M,S){return g===null||g.tag!==6?(g=Nu(M,d.mode,S),g.return=d,g):(g=s(g,M),g.return=d,g)}function c(d,g,M,S){var T=M.type;return T===Lr?h(d,g,M.props.children,S,M.key):g!==null&&(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===hs&&gm(T)===g.type)?(S=s(g,M.props),S.ref=ba(d,g,M),S.return=d,S):(S=Vl(M.type,M.key,M.props,null,d.mode,S),S.ref=ba(d,g,M),S.return=d,S)}function u(d,g,M,S){return g===null||g.tag!==4||g.stateNode.containerInfo!==M.containerInfo||g.stateNode.implementation!==M.implementation?(g=Pu(M,d.mode,S),g.return=d,g):(g=s(g,M.children||[]),g.return=d,g)}function h(d,g,M,S,T){return g===null||g.tag!==7?(g=Ks(M,d.mode,S,T),g.return=d,g):(g=s(g,M),g.return=d,g)}function m(d,g,M){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Nu(""+g,d.mode,M),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Vo:return M=Vl(g.type,g.key,g.props,null,d.mode,M),M.ref=ba(d,null,g),M.return=d,M;case Pr:return g=Pu(g,d.mode,M),g.return=d,g;case hs:var S=g._init;return m(d,S(g._payload),M)}if(Fa(g)||Sa(g))return g=Ks(g,d.mode,M,null),g.return=d,g;tl(d,g)}return null}function f(d,g,M,S){var T=g!==null?g.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return T!==null?null:l(d,g,""+M,S);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Vo:return M.key===T?c(d,g,M,S):null;case Pr:return M.key===T?u(d,g,M,S):null;case hs:return T=M._init,f(d,g,T(M._payload),S)}if(Fa(M)||Sa(M))return T!==null?null:h(d,g,M,S,null);tl(d,M)}return null}function p(d,g,M,S,T){if(typeof S=="string"&&S!==""||typeof S=="number")return d=d.get(M)||null,l(g,d,""+S,T);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Vo:return d=d.get(S.key===null?M:S.key)||null,c(g,d,S,T);case Pr:return d=d.get(S.key===null?M:S.key)||null,u(g,d,S,T);case hs:var A=S._init;return p(d,g,M,A(S._payload),T)}if(Fa(S)||Sa(S))return d=d.get(M)||null,h(g,d,S,T,null);tl(g,S)}return null}function y(d,g,M,S){for(var T=null,A=null,v=g,E=g=0,P=null;v!==null&&E<M.length;E++){v.index>E?(P=v,v=null):P=v.sibling;var C=f(d,v,M[E],S);if(C===null){v===null&&(v=P);break}t&&v&&C.alternate===null&&e(d,v),g=r(C,g,E),A===null?T=C:A.sibling=C,A=C,v=P}if(E===M.length)return n(d,v),zt&&Vs(d,E),T;if(v===null){for(;E<M.length;E++)v=m(d,M[E],S),v!==null&&(g=r(v,g,E),A===null?T=v:A.sibling=v,A=v);return zt&&Vs(d,E),T}for(v=i(d,v);E<M.length;E++)P=p(v,d,E,M[E],S),P!==null&&(t&&P.alternate!==null&&v.delete(P.key===null?E:P.key),g=r(P,g,E),A===null?T=P:A.sibling=P,A=P);return t&&v.forEach(function(I){return e(d,I)}),zt&&Vs(d,E),T}function _(d,g,M,S){var T=Sa(M);if(typeof T!="function")throw Error(xe(150));if(M=T.call(M),M==null)throw Error(xe(151));for(var A=T=null,v=g,E=g=0,P=null,C=M.next();v!==null&&!C.done;E++,C=M.next()){v.index>E?(P=v,v=null):P=v.sibling;var I=f(d,v,C.value,S);if(I===null){v===null&&(v=P);break}t&&v&&I.alternate===null&&e(d,v),g=r(I,g,E),A===null?T=I:A.sibling=I,A=I,v=P}if(C.done)return n(d,v),zt&&Vs(d,E),T;if(v===null){for(;!C.done;E++,C=M.next())C=m(d,C.value,S),C!==null&&(g=r(C,g,E),A===null?T=C:A.sibling=C,A=C);return zt&&Vs(d,E),T}for(v=i(d,v);!C.done;E++,C=M.next())C=p(v,d,E,C.value,S),C!==null&&(t&&C.alternate!==null&&v.delete(C.key===null?E:C.key),g=r(C,g,E),A===null?T=C:A.sibling=C,A=C);return t&&v.forEach(function(k){return e(d,k)}),zt&&Vs(d,E),T}function x(d,g,M,S){if(typeof M=="object"&&M!==null&&M.type===Lr&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case Vo:e:{for(var T=M.key,A=g;A!==null;){if(A.key===T){if(T=M.type,T===Lr){if(A.tag===7){n(d,A.sibling),g=s(A,M.props.children),g.return=d,d=g;break e}}else if(A.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===hs&&gm(T)===A.type){n(d,A.sibling),g=s(A,M.props),g.ref=ba(d,A,M),g.return=d,d=g;break e}n(d,A);break}else e(d,A);A=A.sibling}M.type===Lr?(g=Ks(M.props.children,d.mode,S,M.key),g.return=d,d=g):(S=Vl(M.type,M.key,M.props,null,d.mode,S),S.ref=ba(d,g,M),S.return=d,d=S)}return o(d);case Pr:e:{for(A=M.key;g!==null;){if(g.key===A)if(g.tag===4&&g.stateNode.containerInfo===M.containerInfo&&g.stateNode.implementation===M.implementation){n(d,g.sibling),g=s(g,M.children||[]),g.return=d,d=g;break e}else{n(d,g);break}else e(d,g);g=g.sibling}g=Pu(M,d.mode,S),g.return=d,d=g}return o(d);case hs:return A=M._init,x(d,g,A(M._payload),S)}if(Fa(M))return y(d,g,M,S);if(Sa(M))return _(d,g,M,S);tl(d,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,g!==null&&g.tag===6?(n(d,g.sibling),g=s(g,M),g.return=d,d=g):(n(d,g),g=Nu(M,d.mode,S),g.return=d,d=g),o(d)):n(d,g)}return x}var ea=cx(!0),ux=cx(!1),dc=Fs(null),fc=null,Br=null,vh=null;function yh(){vh=Br=fc=null}function _h(t){var e=dc.current;kt(dc),t._currentValue=e}function Bd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function qr(t,e){fc=t,vh=Br=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Ln=!0),t.firstContext=null)}function ni(t){var e=t._currentValue;if(vh!==t)if(t={context:t,memoizedValue:e,next:null},Br===null){if(fc===null)throw Error(xe(308));Br=t,fc.dependencies={lanes:0,firstContext:t}}else Br=Br.next=t;return e}var qs=null;function Sh(t){qs===null?qs=[t]:qs.push(t)}function dx(t,e,n,i){var s=e.interleaved;return s===null?(n.next=n,Sh(e)):(n.next=s.next,s.next=n),e.interleaved=n,es(t,i)}function es(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var ps=!1;function Mh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function fx(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Yi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function As(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Mt&2){var s=i.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),i.pending=e,es(t,n)}return s=i.interleaved,s===null?(e.next=e,Sh(i)):(e.next=s.next,s.next=e),i.interleaved=e,es(t,n)}function Ol(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,oh(t,n)}}function xm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};r===null?s=r=o:r=r.next=o,n=n.next}while(n!==null);r===null?s=r=e:r=r.next=e}else s=r=e;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:r,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function hc(t,e,n,i){var s=t.updateQueue;ps=!1;var r=s.firstBaseUpdate,o=s.lastBaseUpdate,l=s.shared.pending;if(l!==null){s.shared.pending=null;var c=l,u=c.next;c.next=null,o===null?r=u:o.next=u,o=c;var h=t.alternate;h!==null&&(h=h.updateQueue,l=h.lastBaseUpdate,l!==o&&(l===null?h.firstBaseUpdate=u:l.next=u,h.lastBaseUpdate=c))}if(r!==null){var m=s.baseState;o=0,h=u=c=null,l=r;do{var f=l.lane,p=l.eventTime;if((i&f)===f){h!==null&&(h=h.next={eventTime:p,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var y=t,_=l;switch(f=e,p=n,_.tag){case 1:if(y=_.payload,typeof y=="function"){m=y.call(p,m,f);break e}m=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=_.payload,f=typeof y=="function"?y.call(p,m,f):y,f==null)break e;m=Vt({},m,f);break e;case 2:ps=!0}}l.callback!==null&&l.lane!==0&&(t.flags|=64,f=s.effects,f===null?s.effects=[l]:f.push(l))}else p={eventTime:p,lane:f,tag:l.tag,payload:l.payload,callback:l.callback,next:null},h===null?(u=h=p,c=m):h=h.next=p,o|=f;if(l=l.next,l===null){if(l=s.shared.pending,l===null)break;f=l,l=f.next,f.next=null,s.lastBaseUpdate=f,s.shared.pending=null}}while(!0);if(h===null&&(c=m),s.baseState=c,s.firstBaseUpdate=u,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else r===null&&(s.shared.lanes=0);nr|=o,t.lanes=o,t.memoizedState=m}}function vm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],s=i.callback;if(s!==null){if(i.callback=null,i=n,typeof s!="function")throw Error(xe(191,s));s.call(i)}}}var Ro={},Pi=Fs(Ro),fo=Fs(Ro),ho=Fs(Ro);function $s(t){if(t===Ro)throw Error(xe(174));return t}function Eh(t,e){switch(Lt(ho,e),Lt(fo,t),Lt(Pi,Ro),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:_d(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=_d(e,t)}kt(Pi),Lt(Pi,e)}function ta(){kt(Pi),kt(fo),kt(ho)}function hx(t){$s(ho.current);var e=$s(Pi.current),n=_d(e,t.type);e!==n&&(Lt(fo,t),Lt(Pi,n))}function wh(t){fo.current===t&&(kt(Pi),kt(fo))}var jt=Fs(0);function pc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var wu=[];function Th(){for(var t=0;t<wu.length;t++)wu[t]._workInProgressVersionPrimary=null;wu.length=0}var zl=is.ReactCurrentDispatcher,Tu=is.ReactCurrentBatchConfig,tr=0,Ht=null,Jt=null,on=null,mc=!1,$a=!1,po=0,f_=0;function hn(){throw Error(xe(321))}function bh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!vi(t[n],e[n]))return!1;return!0}function Ah(t,e,n,i,s,r){if(tr=r,Ht=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,zl.current=t===null||t.memoizedState===null?g_:x_,t=n(i,s),$a){r=0;do{if($a=!1,po=0,25<=r)throw Error(xe(301));r+=1,on=Jt=null,e.updateQueue=null,zl.current=v_,t=n(i,s)}while($a)}if(zl.current=gc,e=Jt!==null&&Jt.next!==null,tr=0,on=Jt=Ht=null,mc=!1,e)throw Error(xe(300));return t}function Ch(){var t=po!==0;return po=0,t}function Ti(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?Ht.memoizedState=on=t:on=on.next=t,on}function ii(){if(Jt===null){var t=Ht.alternate;t=t!==null?t.memoizedState:null}else t=Jt.next;var e=on===null?Ht.memoizedState:on.next;if(e!==null)on=e,Jt=t;else{if(t===null)throw Error(xe(310));Jt=t,t={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},on===null?Ht.memoizedState=on=t:on=on.next=t}return on}function mo(t,e){return typeof e=="function"?e(t):e}function bu(t){var e=ii(),n=e.queue;if(n===null)throw Error(xe(311));n.lastRenderedReducer=t;var i=Jt,s=i.baseQueue,r=n.pending;if(r!==null){if(s!==null){var o=s.next;s.next=r.next,r.next=o}i.baseQueue=s=r,n.pending=null}if(s!==null){r=s.next,i=i.baseState;var l=o=null,c=null,u=r;do{var h=u.lane;if((tr&h)===h)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var m={lane:h,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(l=c=m,o=i):c=c.next=m,Ht.lanes|=h,nr|=h}u=u.next}while(u!==null&&u!==r);c===null?o=i:c.next=l,vi(i,e.memoizedState)||(Ln=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=c,n.lastRenderedState=i}if(t=n.interleaved,t!==null){s=t;do r=s.lane,Ht.lanes|=r,nr|=r,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Au(t){var e=ii(),n=e.queue;if(n===null)throw Error(xe(311));n.lastRenderedReducer=t;var i=n.dispatch,s=n.pending,r=e.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do r=t(r,o.action),o=o.next;while(o!==s);vi(r,e.memoizedState)||(Ln=!0),e.memoizedState=r,e.baseQueue===null&&(e.baseState=r),n.lastRenderedState=r}return[r,i]}function px(){}function mx(t,e){var n=Ht,i=ii(),s=e(),r=!vi(i.memoizedState,s);if(r&&(i.memoizedState=s,Ln=!0),i=i.queue,Rh(vx.bind(null,n,i,t),[t]),i.getSnapshot!==e||r||on!==null&&on.memoizedState.tag&1){if(n.flags|=2048,go(9,xx.bind(null,n,i,s,e),void 0,null),ln===null)throw Error(xe(349));tr&30||gx(n,e,s)}return s}function gx(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ht.updateQueue,e===null?(e={lastEffect:null,stores:null},Ht.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function xx(t,e,n,i){e.value=n,e.getSnapshot=i,yx(e)&&_x(t)}function vx(t,e,n){return n(function(){yx(e)&&_x(t)})}function yx(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!vi(t,n)}catch{return!0}}function _x(t){var e=es(t,1);e!==null&&xi(e,t,1,-1)}function ym(t){var e=Ti();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:mo,lastRenderedState:t},e.queue=t,t=t.dispatch=m_.bind(null,Ht,t),[e.memoizedState,t]}function go(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ht.updateQueue,e===null?(e={lastEffect:null,stores:null},Ht.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Sx(){return ii().memoizedState}function Bl(t,e,n,i){var s=Ti();Ht.flags|=t,s.memoizedState=go(1|e,n,void 0,i===void 0?null:i)}function Vc(t,e,n,i){var s=ii();i=i===void 0?null:i;var r=void 0;if(Jt!==null){var o=Jt.memoizedState;if(r=o.destroy,i!==null&&bh(i,o.deps)){s.memoizedState=go(e,n,r,i);return}}Ht.flags|=t,s.memoizedState=go(1|e,n,r,i)}function _m(t,e){return Bl(8390656,8,t,e)}function Rh(t,e){return Vc(2048,8,t,e)}function Mx(t,e){return Vc(4,2,t,e)}function Ex(t,e){return Vc(4,4,t,e)}function wx(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Tx(t,e,n){return n=n!=null?n.concat([t]):null,Vc(4,4,wx.bind(null,e,t),n)}function Nh(){}function bx(t,e){var n=ii();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&bh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Ax(t,e){var n=ii();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&bh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Cx(t,e,n){return tr&21?(vi(n,e)||(n=I0(),Ht.lanes|=n,nr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Ln=!0),t.memoizedState=n)}function h_(t,e){var n=Rt;Rt=n!==0&&4>n?n:4,t(!0);var i=Tu.transition;Tu.transition={};try{t(!1),e()}finally{Rt=n,Tu.transition=i}}function Rx(){return ii().memoizedState}function p_(t,e,n){var i=Rs(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Nx(t))Px(e,n);else if(n=dx(t,e,n,i),n!==null){var s=Tn();xi(n,t,i,s),Lx(n,e,i)}}function m_(t,e,n){var i=Rs(t),s={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Nx(t))Px(e,s);else{var r=t.alternate;if(t.lanes===0&&(r===null||r.lanes===0)&&(r=e.lastRenderedReducer,r!==null))try{var o=e.lastRenderedState,l=r(o,n);if(s.hasEagerState=!0,s.eagerState=l,vi(l,o)){var c=e.interleaved;c===null?(s.next=s,Sh(e)):(s.next=c.next,c.next=s),e.interleaved=s;return}}catch{}finally{}n=dx(t,e,s,i),n!==null&&(s=Tn(),xi(n,t,i,s),Lx(n,e,i))}}function Nx(t){var e=t.alternate;return t===Ht||e!==null&&e===Ht}function Px(t,e){$a=mc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Lx(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,oh(t,n)}}var gc={readContext:ni,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useInsertionEffect:hn,useLayoutEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useMutableSource:hn,useSyncExternalStore:hn,useId:hn,unstable_isNewReconciler:!1},g_={readContext:ni,useCallback:function(t,e){return Ti().memoizedState=[t,e===void 0?null:e],t},useContext:ni,useEffect:_m,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Bl(4194308,4,wx.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Bl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Bl(4,2,t,e)},useMemo:function(t,e){var n=Ti();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Ti();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=p_.bind(null,Ht,t),[i.memoizedState,t]},useRef:function(t){var e=Ti();return t={current:t},e.memoizedState=t},useState:ym,useDebugValue:Nh,useDeferredValue:function(t){return Ti().memoizedState=t},useTransition:function(){var t=ym(!1),e=t[0];return t=h_.bind(null,t[1]),Ti().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ht,s=Ti();if(zt){if(n===void 0)throw Error(xe(407));n=n()}else{if(n=e(),ln===null)throw Error(xe(349));tr&30||gx(i,e,n)}s.memoizedState=n;var r={value:n,getSnapshot:e};return s.queue=r,_m(vx.bind(null,i,r,t),[t]),i.flags|=2048,go(9,xx.bind(null,i,r,n,e),void 0,null),n},useId:function(){var t=Ti(),e=ln.identifierPrefix;if(zt){var n=qi,i=Xi;n=(i&~(1<<32-gi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=po++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=f_++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},x_={readContext:ni,useCallback:bx,useContext:ni,useEffect:Rh,useImperativeHandle:Tx,useInsertionEffect:Mx,useLayoutEffect:Ex,useMemo:Ax,useReducer:bu,useRef:Sx,useState:function(){return bu(mo)},useDebugValue:Nh,useDeferredValue:function(t){var e=ii();return Cx(e,Jt.memoizedState,t)},useTransition:function(){var t=bu(mo)[0],e=ii().memoizedState;return[t,e]},useMutableSource:px,useSyncExternalStore:mx,useId:Rx,unstable_isNewReconciler:!1},v_={readContext:ni,useCallback:bx,useContext:ni,useEffect:Rh,useImperativeHandle:Tx,useInsertionEffect:Mx,useLayoutEffect:Ex,useMemo:Ax,useReducer:Au,useRef:Sx,useState:function(){return Au(mo)},useDebugValue:Nh,useDeferredValue:function(t){var e=ii();return Jt===null?e.memoizedState=t:Cx(e,Jt.memoizedState,t)},useTransition:function(){var t=Au(mo)[0],e=ii().memoizedState;return[t,e]},useMutableSource:px,useSyncExternalStore:mx,useId:Rx,unstable_isNewReconciler:!1};function ui(t,e){if(t&&t.defaultProps){e=Vt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function jd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Vt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Wc={isMounted:function(t){return(t=t._reactInternals)?lr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Tn(),s=Rs(t),r=Yi(i,s);r.payload=e,n!=null&&(r.callback=n),e=As(t,r,s),e!==null&&(xi(e,t,s,i),Ol(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Tn(),s=Rs(t),r=Yi(i,s);r.tag=1,r.payload=e,n!=null&&(r.callback=n),e=As(t,r,s),e!==null&&(xi(e,t,s,i),Ol(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Tn(),i=Rs(t),s=Yi(n,i);s.tag=2,e!=null&&(s.callback=e),e=As(t,s,i),e!==null&&(xi(e,t,i,n),Ol(e,t,i))}};function Sm(t,e,n,i,s,r,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,r,o):e.prototype&&e.prototype.isPureReactComponent?!oo(n,i)||!oo(s,r):!0}function Ix(t,e,n){var i=!1,s=Ls,r=e.contextType;return typeof r=="object"&&r!==null?r=ni(r):(s=kn(e)?Js:yn.current,i=e.contextTypes,r=(i=i!=null)?Zr(t,s):Ls),e=new e(n,r),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Wc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=r),e}function Mm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Wc.enqueueReplaceState(e,e.state,null)}function Gd(t,e,n,i){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},Mh(t);var r=e.contextType;typeof r=="object"&&r!==null?s.context=ni(r):(r=kn(e)?Js:yn.current,s.context=Zr(t,r)),s.state=t.memoizedState,r=e.getDerivedStateFromProps,typeof r=="function"&&(jd(t,e,r,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Wc.enqueueReplaceState(s,s.state,null),hc(t,n,s,i),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function na(t,e){try{var n="",i=e;do n+=Xy(i),i=i.return;while(i);var s=n}catch(r){s=`
Error generating stack: `+r.message+`
`+r.stack}return{value:t,source:e,stack:s,digest:null}}function Cu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Hd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var y_=typeof WeakMap=="function"?WeakMap:Map;function Dx(t,e,n){n=Yi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){vc||(vc=!0,Jd=i),Hd(t,e)},n}function kx(t,e,n){n=Yi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var s=e.value;n.payload=function(){return i(s)},n.callback=function(){Hd(t,e)}}var r=t.stateNode;return r!==null&&typeof r.componentDidCatch=="function"&&(n.callback=function(){Hd(t,e),typeof i!="function"&&(Cs===null?Cs=new Set([this]):Cs.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Em(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new y_;var s=new Set;i.set(e,s)}else s=i.get(e),s===void 0&&(s=new Set,i.set(e,s));s.has(n)||(s.add(n),t=I_.bind(null,t,e,n),e.then(t,t))}function wm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Tm(t,e,n,i,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Yi(-1,1),e.tag=2,As(n,e,1))),n.lanes|=1),t)}var __=is.ReactCurrentOwner,Ln=!1;function En(t,e,n,i){e.child=t===null?ux(e,null,n,i):ea(e,t.child,n,i)}function bm(t,e,n,i,s){n=n.render;var r=e.ref;return qr(e,s),i=Ah(t,e,n,i,r,s),n=Ch(),t!==null&&!Ln?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,ts(t,e,s)):(zt&&n&&mh(e),e.flags|=1,En(t,e,i,s),e.child)}function Am(t,e,n,i,s){if(t===null){var r=n.type;return typeof r=="function"&&!Oh(r)&&r.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=r,Ux(t,e,r,i,s)):(t=Vl(n.type,null,i,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(r=t.child,!(t.lanes&s)){var o=r.memoizedProps;if(n=n.compare,n=n!==null?n:oo,n(o,i)&&t.ref===e.ref)return ts(t,e,s)}return e.flags|=1,t=Ns(r,i),t.ref=e.ref,t.return=e,e.child=t}function Ux(t,e,n,i,s){if(t!==null){var r=t.memoizedProps;if(oo(r,i)&&t.ref===e.ref)if(Ln=!1,e.pendingProps=i=r,(t.lanes&s)!==0)t.flags&131072&&(Ln=!0);else return e.lanes=t.lanes,ts(t,e,s)}return Vd(t,e,n,i,s)}function Fx(t,e,n){var i=e.pendingProps,s=i.children,r=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Lt(Gr,Bn),Bn|=n;else{if(!(n&1073741824))return t=r!==null?r.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Lt(Gr,Bn),Bn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=r!==null?r.baseLanes:n,Lt(Gr,Bn),Bn|=i}else r!==null?(i=r.baseLanes|n,e.memoizedState=null):i=n,Lt(Gr,Bn),Bn|=i;return En(t,e,s,n),e.child}function Ox(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Vd(t,e,n,i,s){var r=kn(n)?Js:yn.current;return r=Zr(e,r),qr(e,s),n=Ah(t,e,n,i,r,s),i=Ch(),t!==null&&!Ln?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,ts(t,e,s)):(zt&&i&&mh(e),e.flags|=1,En(t,e,n,s),e.child)}function Cm(t,e,n,i,s){if(kn(n)){var r=!0;lc(e)}else r=!1;if(qr(e,s),e.stateNode===null)jl(t,e),Ix(e,n,i),Gd(e,n,i,s),i=!0;else if(t===null){var o=e.stateNode,l=e.memoizedProps;o.props=l;var c=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=ni(u):(u=kn(n)?Js:yn.current,u=Zr(e,u));var h=n.getDerivedStateFromProps,m=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";m||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==i||c!==u)&&Mm(e,o,i,u),ps=!1;var f=e.memoizedState;o.state=f,hc(e,i,o,s),c=e.memoizedState,l!==i||f!==c||Dn.current||ps?(typeof h=="function"&&(jd(e,n,h,i),c=e.memoizedState),(l=ps||Sm(e,n,l,i,f,c,u))?(m||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),o.props=i,o.state=c,o.context=u,i=l):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,fx(t,e),l=e.memoizedProps,u=e.type===e.elementType?l:ui(e.type,l),o.props=u,m=e.pendingProps,f=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=ni(c):(c=kn(n)?Js:yn.current,c=Zr(e,c));var p=n.getDerivedStateFromProps;(h=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==m||f!==c)&&Mm(e,o,i,c),ps=!1,f=e.memoizedState,o.state=f,hc(e,i,o,s);var y=e.memoizedState;l!==m||f!==y||Dn.current||ps?(typeof p=="function"&&(jd(e,n,p,i),y=e.memoizedState),(u=ps||Sm(e,n,u,i,f,y,c)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,y,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,y,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=y),o.props=i,o.state=y,o.context=c,i=u):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return Wd(t,e,n,i,r,s)}function Wd(t,e,n,i,s,r){Ox(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return s&&hm(e,n,!1),ts(t,e,r);i=e.stateNode,__.current=e;var l=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=ea(e,t.child,null,r),e.child=ea(e,null,l,r)):En(t,e,l,r),e.memoizedState=i.state,s&&hm(e,n,!0),e.child}function zx(t){var e=t.stateNode;e.pendingContext?fm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&fm(t,e.context,!1),Eh(t,e.containerInfo)}function Rm(t,e,n,i,s){return Jr(),xh(s),e.flags|=256,En(t,e,n,i),e.child}var Xd={dehydrated:null,treeContext:null,retryLane:0};function qd(t){return{baseLanes:t,cachePool:null,transitions:null}}function Bx(t,e,n){var i=e.pendingProps,s=jt.current,r=!1,o=(e.flags&128)!==0,l;if((l=o)||(l=t!==null&&t.memoizedState===null?!1:(s&2)!==0),l?(r=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),Lt(jt,s&1),t===null)return zd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,r?(i=e.mode,r=e.child,o={mode:"hidden",children:o},!(i&1)&&r!==null?(r.childLanes=0,r.pendingProps=o):r=$c(o,i,0,null),t=Ks(t,i,n,null),r.return=e,t.return=e,r.sibling=t,e.child=r,e.child.memoizedState=qd(n),e.memoizedState=Xd,t):Ph(e,o));if(s=t.memoizedState,s!==null&&(l=s.dehydrated,l!==null))return S_(t,e,o,i,l,s,n);if(r){r=i.fallback,o=e.mode,s=t.child,l=s.sibling;var c={mode:"hidden",children:i.children};return!(o&1)&&e.child!==s?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=Ns(s,c),i.subtreeFlags=s.subtreeFlags&14680064),l!==null?r=Ns(l,r):(r=Ks(r,o,n,null),r.flags|=2),r.return=e,i.return=e,i.sibling=r,e.child=i,i=r,r=e.child,o=t.child.memoizedState,o=o===null?qd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},r.memoizedState=o,r.childLanes=t.childLanes&~n,e.memoizedState=Xd,i}return r=t.child,t=r.sibling,i=Ns(r,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Ph(t,e){return e=$c({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function nl(t,e,n,i){return i!==null&&xh(i),ea(e,t.child,null,n),t=Ph(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function S_(t,e,n,i,s,r,o){if(n)return e.flags&256?(e.flags&=-257,i=Cu(Error(xe(422))),nl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(r=i.fallback,s=e.mode,i=$c({mode:"visible",children:i.children},s,0,null),r=Ks(r,s,o,null),r.flags|=2,i.return=e,r.return=e,i.sibling=r,e.child=i,e.mode&1&&ea(e,t.child,null,o),e.child.memoizedState=qd(o),e.memoizedState=Xd,r);if(!(e.mode&1))return nl(t,e,o,null);if(s.data==="$!"){if(i=s.nextSibling&&s.nextSibling.dataset,i)var l=i.dgst;return i=l,r=Error(xe(419)),i=Cu(r,i,void 0),nl(t,e,o,i)}if(l=(o&t.childLanes)!==0,Ln||l){if(i=ln,i!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(i.suspendedLanes|o)?0:s,s!==0&&s!==r.retryLane&&(r.retryLane=s,es(t,s),xi(i,t,s,-1))}return Fh(),i=Cu(Error(xe(421))),nl(t,e,o,i)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=D_.bind(null,t),s._reactRetry=e,null):(t=r.treeContext,Hn=bs(s.nextSibling),Vn=e,zt=!0,fi=null,t!==null&&(Zn[Jn++]=Xi,Zn[Jn++]=qi,Zn[Jn++]=er,Xi=t.id,qi=t.overflow,er=e),e=Ph(e,i.children),e.flags|=4096,e)}function Nm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Bd(t.return,e,n)}function Ru(t,e,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s)}function jx(t,e,n){var i=e.pendingProps,s=i.revealOrder,r=i.tail;if(En(t,e,i.children,n),i=jt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Nm(t,n,e);else if(t.tag===19)Nm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Lt(jt,i),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&pc(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),Ru(e,!1,s,n,r);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&pc(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}Ru(e,!0,n,null,r);break;case"together":Ru(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function jl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ts(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),nr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(xe(153));if(e.child!==null){for(t=e.child,n=Ns(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ns(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function M_(t,e,n){switch(e.tag){case 3:zx(e),Jr();break;case 5:hx(e);break;case 1:kn(e.type)&&lc(e);break;case 4:Eh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,s=e.memoizedProps.value;Lt(dc,i._currentValue),i._currentValue=s;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Lt(jt,jt.current&1),e.flags|=128,null):n&e.child.childLanes?Bx(t,e,n):(Lt(jt,jt.current&1),t=ts(t,e,n),t!==null?t.sibling:null);Lt(jt,jt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return jx(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Lt(jt,jt.current),i)break;return null;case 22:case 23:return e.lanes=0,Fx(t,e,n)}return ts(t,e,n)}var Gx,$d,Hx,Vx;Gx=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};$d=function(){};Hx=function(t,e,n,i){var s=t.memoizedProps;if(s!==i){t=e.stateNode,$s(Pi.current);var r=null;switch(n){case"input":s=gd(t,s),i=gd(t,i),r=[];break;case"select":s=Vt({},s,{value:void 0}),i=Vt({},i,{value:void 0}),r=[];break;case"textarea":s=yd(t,s),i=yd(t,i),r=[];break;default:typeof s.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=ac)}Sd(n,i);var o;n=null;for(u in s)if(!i.hasOwnProperty(u)&&s.hasOwnProperty(u)&&s[u]!=null)if(u==="style"){var l=s[u];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(eo.hasOwnProperty(u)?r||(r=[]):(r=r||[]).push(u,null));for(u in i){var c=i[u];if(l=s!=null?s[u]:void 0,i.hasOwnProperty(u)&&c!==l&&(c!=null||l!=null))if(u==="style")if(l){for(o in l)!l.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&l[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(r||(r=[]),r.push(u,n)),n=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,l=l?l.__html:void 0,c!=null&&l!==c&&(r=r||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(r=r||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(eo.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&Dt("scroll",t),r||l===c||(r=[])):(r=r||[]).push(u,c))}n&&(r=r||[]).push("style",n);var u=r;(e.updateQueue=u)&&(e.flags|=4)}};Vx=function(t,e,n,i){n!==i&&(e.flags|=4)};function Aa(t,e){if(!zt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function pn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&14680064,i|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function E_(t,e,n){var i=e.pendingProps;switch(gh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return pn(e),null;case 1:return kn(e.type)&&oc(),pn(e),null;case 3:return i=e.stateNode,ta(),kt(Dn),kt(yn),Th(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(el(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,fi!==null&&(nf(fi),fi=null))),$d(t,e),pn(e),null;case 5:wh(e);var s=$s(ho.current);if(n=e.type,t!==null&&e.stateNode!=null)Hx(t,e,n,i,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(xe(166));return pn(e),null}if(t=$s(Pi.current),el(e)){i=e.stateNode,n=e.type;var r=e.memoizedProps;switch(i[Ai]=e,i[uo]=r,t=(e.mode&1)!==0,n){case"dialog":Dt("cancel",i),Dt("close",i);break;case"iframe":case"object":case"embed":Dt("load",i);break;case"video":case"audio":for(s=0;s<za.length;s++)Dt(za[s],i);break;case"source":Dt("error",i);break;case"img":case"image":case"link":Dt("error",i),Dt("load",i);break;case"details":Dt("toggle",i);break;case"input":zp(i,r),Dt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!r.multiple},Dt("invalid",i);break;case"textarea":jp(i,r),Dt("invalid",i)}Sd(n,r),s=null;for(var o in r)if(r.hasOwnProperty(o)){var l=r[o];o==="children"?typeof l=="string"?i.textContent!==l&&(r.suppressHydrationWarning!==!0&&Jo(i.textContent,l,t),s=["children",l]):typeof l=="number"&&i.textContent!==""+l&&(r.suppressHydrationWarning!==!0&&Jo(i.textContent,l,t),s=["children",""+l]):eo.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&Dt("scroll",i)}switch(n){case"input":Wo(i),Bp(i,r,!0);break;case"textarea":Wo(i),Gp(i);break;case"select":case"option":break;default:typeof r.onClick=="function"&&(i.onclick=ac)}i=s,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=v0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Ai]=e,t[uo]=i,Gx(t,e,!1,!1),e.stateNode=t;e:{switch(o=Md(n,i),n){case"dialog":Dt("cancel",t),Dt("close",t),s=i;break;case"iframe":case"object":case"embed":Dt("load",t),s=i;break;case"video":case"audio":for(s=0;s<za.length;s++)Dt(za[s],t);s=i;break;case"source":Dt("error",t),s=i;break;case"img":case"image":case"link":Dt("error",t),Dt("load",t),s=i;break;case"details":Dt("toggle",t),s=i;break;case"input":zp(t,i),s=gd(t,i),Dt("invalid",t);break;case"option":s=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},s=Vt({},i,{value:void 0}),Dt("invalid",t);break;case"textarea":jp(t,i),s=yd(t,i),Dt("invalid",t);break;default:s=i}Sd(n,s),l=s;for(r in l)if(l.hasOwnProperty(r)){var c=l[r];r==="style"?S0(t,c):r==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&y0(t,c)):r==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&to(t,c):typeof c=="number"&&to(t,""+c):r!=="suppressContentEditableWarning"&&r!=="suppressHydrationWarning"&&r!=="autoFocus"&&(eo.hasOwnProperty(r)?c!=null&&r==="onScroll"&&Dt("scroll",t):c!=null&&th(t,r,c,o))}switch(n){case"input":Wo(t),Bp(t,i,!1);break;case"textarea":Wo(t),Gp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Ps(i.value));break;case"select":t.multiple=!!i.multiple,r=i.value,r!=null?Hr(t,!!i.multiple,r,!1):i.defaultValue!=null&&Hr(t,!!i.multiple,i.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=ac)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return pn(e),null;case 6:if(t&&e.stateNode!=null)Vx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(xe(166));if(n=$s(ho.current),$s(Pi.current),el(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ai]=e,(r=i.nodeValue!==n)&&(t=Vn,t!==null))switch(t.tag){case 3:Jo(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Jo(i.nodeValue,n,(t.mode&1)!==0)}r&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ai]=e,e.stateNode=i}return pn(e),null;case 13:if(kt(jt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(zt&&Hn!==null&&e.mode&1&&!(e.flags&128))lx(),Jr(),e.flags|=98560,r=!1;else if(r=el(e),i!==null&&i.dehydrated!==null){if(t===null){if(!r)throw Error(xe(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(xe(317));r[Ai]=e}else Jr(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;pn(e),r=!1}else fi!==null&&(nf(fi),fi=null),r=!0;if(!r)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||jt.current&1?en===0&&(en=3):Fh())),e.updateQueue!==null&&(e.flags|=4),pn(e),null);case 4:return ta(),$d(t,e),t===null&&lo(e.stateNode.containerInfo),pn(e),null;case 10:return _h(e.type._context),pn(e),null;case 17:return kn(e.type)&&oc(),pn(e),null;case 19:if(kt(jt),r=e.memoizedState,r===null)return pn(e),null;if(i=(e.flags&128)!==0,o=r.rendering,o===null)if(i)Aa(r,!1);else{if(en!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=pc(t),o!==null){for(e.flags|=128,Aa(r,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)r=n,t=i,r.flags&=14680066,o=r.alternate,o===null?(r.childLanes=0,r.lanes=t,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=o.childLanes,r.lanes=o.lanes,r.child=o.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=o.memoizedProps,r.memoizedState=o.memoizedState,r.updateQueue=o.updateQueue,r.type=o.type,t=o.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Lt(jt,jt.current&1|2),e.child}t=t.sibling}r.tail!==null&&qt()>ia&&(e.flags|=128,i=!0,Aa(r,!1),e.lanes=4194304)}else{if(!i)if(t=pc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Aa(r,!0),r.tail===null&&r.tailMode==="hidden"&&!o.alternate&&!zt)return pn(e),null}else 2*qt()-r.renderingStartTime>ia&&n!==1073741824&&(e.flags|=128,i=!0,Aa(r,!1),e.lanes=4194304);r.isBackwards?(o.sibling=e.child,e.child=o):(n=r.last,n!==null?n.sibling=o:e.child=o,r.last=o)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=qt(),e.sibling=null,n=jt.current,Lt(jt,i?n&1|2:n&1),e):(pn(e),null);case 22:case 23:return Uh(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Bn&1073741824&&(pn(e),e.subtreeFlags&6&&(e.flags|=8192)):pn(e),null;case 24:return null;case 25:return null}throw Error(xe(156,e.tag))}function w_(t,e){switch(gh(e),e.tag){case 1:return kn(e.type)&&oc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ta(),kt(Dn),kt(yn),Th(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return wh(e),null;case 13:if(kt(jt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(xe(340));Jr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return kt(jt),null;case 4:return ta(),null;case 10:return _h(e.type._context),null;case 22:case 23:return Uh(),null;case 24:return null;default:return null}}var il=!1,xn=!1,T_=typeof WeakSet=="function"?WeakSet:Set,ze=null;function jr(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Wt(t,e,i)}else n.current=null}function Yd(t,e,n){try{n()}catch(i){Wt(t,e,i)}}var Pm=!1;function b_(t,e){if(Ld=ic,t=Y0(),ph(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var o=0,l=-1,c=-1,u=0,h=0,m=t,f=null;t:for(;;){for(var p;m!==n||s!==0&&m.nodeType!==3||(l=o+s),m!==r||i!==0&&m.nodeType!==3||(c=o+i),m.nodeType===3&&(o+=m.nodeValue.length),(p=m.firstChild)!==null;)f=m,m=p;for(;;){if(m===t)break t;if(f===n&&++u===s&&(l=o),f===r&&++h===i&&(c=o),(p=m.nextSibling)!==null)break;m=f,f=m.parentNode}m=p}n=l===-1||c===-1?null:{start:l,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(Id={focusedElem:t,selectionRange:n},ic=!1,ze=e;ze!==null;)if(e=ze,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ze=t;else for(;ze!==null;){e=ze;try{var y=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var _=y.memoizedProps,x=y.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?_:ui(e.type,_),x);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(xe(163))}}catch(S){Wt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,ze=t;break}ze=e.return}return y=Pm,Pm=!1,y}function Ya(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var s=i=i.next;do{if((s.tag&t)===t){var r=s.destroy;s.destroy=void 0,r!==void 0&&Yd(e,n,r)}s=s.next}while(s!==i)}}function Xc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Kd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Wx(t){var e=t.alternate;e!==null&&(t.alternate=null,Wx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ai],delete e[uo],delete e[Ud],delete e[l_],delete e[c_])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Xx(t){return t.tag===5||t.tag===3||t.tag===4}function Lm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Xx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Qd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=ac));else if(i!==4&&(t=t.child,t!==null))for(Qd(t,e,n),t=t.sibling;t!==null;)Qd(t,e,n),t=t.sibling}function Zd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Zd(t,e,n),t=t.sibling;t!==null;)Zd(t,e,n),t=t.sibling}var cn=null,di=!1;function os(t,e,n){for(n=n.child;n!==null;)qx(t,e,n),n=n.sibling}function qx(t,e,n){if(Ni&&typeof Ni.onCommitFiberUnmount=="function")try{Ni.onCommitFiberUnmount(Oc,n)}catch{}switch(n.tag){case 5:xn||jr(n,e);case 6:var i=cn,s=di;cn=null,os(t,e,n),cn=i,di=s,cn!==null&&(di?(t=cn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):cn.removeChild(n.stateNode));break;case 18:cn!==null&&(di?(t=cn,n=n.stateNode,t.nodeType===8?Mu(t.parentNode,n):t.nodeType===1&&Mu(t,n),ro(t)):Mu(cn,n.stateNode));break;case 4:i=cn,s=di,cn=n.stateNode.containerInfo,di=!0,os(t,e,n),cn=i,di=s;break;case 0:case 11:case 14:case 15:if(!xn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){s=i=i.next;do{var r=s,o=r.destroy;r=r.tag,o!==void 0&&(r&2||r&4)&&Yd(n,e,o),s=s.next}while(s!==i)}os(t,e,n);break;case 1:if(!xn&&(jr(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(l){Wt(n,e,l)}os(t,e,n);break;case 21:os(t,e,n);break;case 22:n.mode&1?(xn=(i=xn)||n.memoizedState!==null,os(t,e,n),xn=i):os(t,e,n);break;default:os(t,e,n)}}function Im(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new T_),e.forEach(function(i){var s=k_.bind(null,t,i);n.has(i)||(n.add(i),i.then(s,s))})}}function ai(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];try{var r=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 5:cn=l.stateNode,di=!1;break e;case 3:cn=l.stateNode.containerInfo,di=!0;break e;case 4:cn=l.stateNode.containerInfo,di=!0;break e}l=l.return}if(cn===null)throw Error(xe(160));qx(r,o,s),cn=null,di=!1;var c=s.alternate;c!==null&&(c.return=null),s.return=null}catch(u){Wt(s,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)$x(e,t),e=e.sibling}function $x(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ai(e,t),Mi(t),i&4){try{Ya(3,t,t.return),Xc(3,t)}catch(_){Wt(t,t.return,_)}try{Ya(5,t,t.return)}catch(_){Wt(t,t.return,_)}}break;case 1:ai(e,t),Mi(t),i&512&&n!==null&&jr(n,n.return);break;case 5:if(ai(e,t),Mi(t),i&512&&n!==null&&jr(n,n.return),t.flags&32){var s=t.stateNode;try{to(s,"")}catch(_){Wt(t,t.return,_)}}if(i&4&&(s=t.stateNode,s!=null)){var r=t.memoizedProps,o=n!==null?n.memoizedProps:r,l=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{l==="input"&&r.type==="radio"&&r.name!=null&&g0(s,r),Md(l,o);var u=Md(l,r);for(o=0;o<c.length;o+=2){var h=c[o],m=c[o+1];h==="style"?S0(s,m):h==="dangerouslySetInnerHTML"?y0(s,m):h==="children"?to(s,m):th(s,h,m,u)}switch(l){case"input":xd(s,r);break;case"textarea":x0(s,r);break;case"select":var f=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!r.multiple;var p=r.value;p!=null?Hr(s,!!r.multiple,p,!1):f!==!!r.multiple&&(r.defaultValue!=null?Hr(s,!!r.multiple,r.defaultValue,!0):Hr(s,!!r.multiple,r.multiple?[]:"",!1))}s[uo]=r}catch(_){Wt(t,t.return,_)}}break;case 6:if(ai(e,t),Mi(t),i&4){if(t.stateNode===null)throw Error(xe(162));s=t.stateNode,r=t.memoizedProps;try{s.nodeValue=r}catch(_){Wt(t,t.return,_)}}break;case 3:if(ai(e,t),Mi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ro(e.containerInfo)}catch(_){Wt(t,t.return,_)}break;case 4:ai(e,t),Mi(t);break;case 13:ai(e,t),Mi(t),s=t.child,s.flags&8192&&(r=s.memoizedState!==null,s.stateNode.isHidden=r,!r||s.alternate!==null&&s.alternate.memoizedState!==null||(Dh=qt())),i&4&&Im(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(xn=(u=xn)||h,ai(e,t),xn=u):ai(e,t),Mi(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!h&&t.mode&1)for(ze=t,h=t.child;h!==null;){for(m=ze=h;ze!==null;){switch(f=ze,p=f.child,f.tag){case 0:case 11:case 14:case 15:Ya(4,f,f.return);break;case 1:jr(f,f.return);var y=f.stateNode;if(typeof y.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,y.props=e.memoizedProps,y.state=e.memoizedState,y.componentWillUnmount()}catch(_){Wt(i,n,_)}}break;case 5:jr(f,f.return);break;case 22:if(f.memoizedState!==null){km(m);continue}}p!==null?(p.return=f,ze=p):km(m)}h=h.sibling}e:for(h=null,m=t;;){if(m.tag===5){if(h===null){h=m;try{s=m.stateNode,u?(r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"):(l=m.stateNode,c=m.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,l.style.display=_0("display",o))}catch(_){Wt(t,t.return,_)}}}else if(m.tag===6){if(h===null)try{m.stateNode.nodeValue=u?"":m.memoizedProps}catch(_){Wt(t,t.return,_)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===t)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;h===m&&(h=null),m=m.return}h===m&&(h=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:ai(e,t),Mi(t),i&4&&Im(t);break;case 21:break;default:ai(e,t),Mi(t)}}function Mi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Xx(n)){var i=n;break e}n=n.return}throw Error(xe(160))}switch(i.tag){case 5:var s=i.stateNode;i.flags&32&&(to(s,""),i.flags&=-33);var r=Lm(t);Zd(t,r,s);break;case 3:case 4:var o=i.stateNode.containerInfo,l=Lm(t);Qd(t,l,o);break;default:throw Error(xe(161))}}catch(c){Wt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function A_(t,e,n){ze=t,Yx(t)}function Yx(t,e,n){for(var i=(t.mode&1)!==0;ze!==null;){var s=ze,r=s.child;if(s.tag===22&&i){var o=s.memoizedState!==null||il;if(!o){var l=s.alternate,c=l!==null&&l.memoizedState!==null||xn;l=il;var u=xn;if(il=o,(xn=c)&&!u)for(ze=s;ze!==null;)o=ze,c=o.child,o.tag===22&&o.memoizedState!==null?Um(s):c!==null?(c.return=o,ze=c):Um(s);for(;r!==null;)ze=r,Yx(r),r=r.sibling;ze=s,il=l,xn=u}Dm(t)}else s.subtreeFlags&8772&&r!==null?(r.return=s,ze=r):Dm(t)}}function Dm(t){for(;ze!==null;){var e=ze;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:xn||Xc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!xn)if(n===null)i.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:ui(e.type,n.memoizedProps);i.componentDidUpdate(s,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var r=e.updateQueue;r!==null&&vm(e,r,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}vm(e,o,n)}break;case 5:var l=e.stateNode;if(n===null&&e.flags&4){n=l;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var h=u.memoizedState;if(h!==null){var m=h.dehydrated;m!==null&&ro(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(xe(163))}xn||e.flags&512&&Kd(e)}catch(f){Wt(e,e.return,f)}}if(e===t){ze=null;break}if(n=e.sibling,n!==null){n.return=e.return,ze=n;break}ze=e.return}}function km(t){for(;ze!==null;){var e=ze;if(e===t){ze=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ze=n;break}ze=e.return}}function Um(t){for(;ze!==null;){var e=ze;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Xc(4,e)}catch(c){Wt(e,n,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var s=e.return;try{i.componentDidMount()}catch(c){Wt(e,s,c)}}var r=e.return;try{Kd(e)}catch(c){Wt(e,r,c)}break;case 5:var o=e.return;try{Kd(e)}catch(c){Wt(e,o,c)}}}catch(c){Wt(e,e.return,c)}if(e===t){ze=null;break}var l=e.sibling;if(l!==null){l.return=e.return,ze=l;break}ze=e.return}}var C_=Math.ceil,xc=is.ReactCurrentDispatcher,Lh=is.ReactCurrentOwner,ti=is.ReactCurrentBatchConfig,Mt=0,ln=null,Kt=null,dn=0,Bn=0,Gr=Fs(0),en=0,xo=null,nr=0,qc=0,Ih=0,Ka=null,Pn=null,Dh=0,ia=1/0,Vi=null,vc=!1,Jd=null,Cs=null,sl=!1,_s=null,yc=0,Qa=0,ef=null,Gl=-1,Hl=0;function Tn(){return Mt&6?qt():Gl!==-1?Gl:Gl=qt()}function Rs(t){return t.mode&1?Mt&2&&dn!==0?dn&-dn:d_.transition!==null?(Hl===0&&(Hl=I0()),Hl):(t=Rt,t!==0||(t=window.event,t=t===void 0?16:B0(t.type)),t):1}function xi(t,e,n,i){if(50<Qa)throw Qa=0,ef=null,Error(xe(185));bo(t,n,i),(!(Mt&2)||t!==ln)&&(t===ln&&(!(Mt&2)&&(qc|=n),en===4&&xs(t,dn)),Un(t,i),n===1&&Mt===0&&!(e.mode&1)&&(ia=qt()+500,Hc&&Os()))}function Un(t,e){var n=t.callbackNode;d1(t,e);var i=nc(t,t===ln?dn:0);if(i===0)n!==null&&Wp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Wp(n),e===1)t.tag===0?u_(Fm.bind(null,t)):rx(Fm.bind(null,t)),a_(function(){!(Mt&6)&&Os()}),n=null;else{switch(D0(i)){case 1:n=ah;break;case 4:n=P0;break;case 16:n=tc;break;case 536870912:n=L0;break;default:n=tc}n=iv(n,Kx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Kx(t,e){if(Gl=-1,Hl=0,Mt&6)throw Error(xe(327));var n=t.callbackNode;if($r()&&t.callbackNode!==n)return null;var i=nc(t,t===ln?dn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=_c(t,i);else{e=i;var s=Mt;Mt|=2;var r=Zx();(ln!==t||dn!==e)&&(Vi=null,ia=qt()+500,Ys(t,e));do try{P_();break}catch(l){Qx(t,l)}while(!0);yh(),xc.current=r,Mt=s,Kt!==null?e=0:(ln=null,dn=0,e=en)}if(e!==0){if(e===2&&(s=Ad(t),s!==0&&(i=s,e=tf(t,s))),e===1)throw n=xo,Ys(t,0),xs(t,i),Un(t,qt()),n;if(e===6)xs(t,i);else{if(s=t.current.alternate,!(i&30)&&!R_(s)&&(e=_c(t,i),e===2&&(r=Ad(t),r!==0&&(i=r,e=tf(t,r))),e===1))throw n=xo,Ys(t,0),xs(t,i),Un(t,qt()),n;switch(t.finishedWork=s,t.finishedLanes=i,e){case 0:case 1:throw Error(xe(345));case 2:Ws(t,Pn,Vi);break;case 3:if(xs(t,i),(i&130023424)===i&&(e=Dh+500-qt(),10<e)){if(nc(t,0)!==0)break;if(s=t.suspendedLanes,(s&i)!==i){Tn(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=kd(Ws.bind(null,t,Pn,Vi),e);break}Ws(t,Pn,Vi);break;case 4:if(xs(t,i),(i&4194240)===i)break;for(e=t.eventTimes,s=-1;0<i;){var o=31-gi(i);r=1<<o,o=e[o],o>s&&(s=o),i&=~r}if(i=s,i=qt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*C_(i/1960))-i,10<i){t.timeoutHandle=kd(Ws.bind(null,t,Pn,Vi),i);break}Ws(t,Pn,Vi);break;case 5:Ws(t,Pn,Vi);break;default:throw Error(xe(329))}}}return Un(t,qt()),t.callbackNode===n?Kx.bind(null,t):null}function tf(t,e){var n=Ka;return t.current.memoizedState.isDehydrated&&(Ys(t,e).flags|=256),t=_c(t,e),t!==2&&(e=Pn,Pn=n,e!==null&&nf(e)),t}function nf(t){Pn===null?Pn=t:Pn.push.apply(Pn,t)}function R_(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var s=n[i],r=s.getSnapshot;s=s.value;try{if(!vi(r(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function xs(t,e){for(e&=~Ih,e&=~qc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-gi(e),i=1<<n;t[n]=-1,e&=~i}}function Fm(t){if(Mt&6)throw Error(xe(327));$r();var e=nc(t,0);if(!(e&1))return Un(t,qt()),null;var n=_c(t,e);if(t.tag!==0&&n===2){var i=Ad(t);i!==0&&(e=i,n=tf(t,i))}if(n===1)throw n=xo,Ys(t,0),xs(t,e),Un(t,qt()),n;if(n===6)throw Error(xe(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Ws(t,Pn,Vi),Un(t,qt()),null}function kh(t,e){var n=Mt;Mt|=1;try{return t(e)}finally{Mt=n,Mt===0&&(ia=qt()+500,Hc&&Os())}}function ir(t){_s!==null&&_s.tag===0&&!(Mt&6)&&$r();var e=Mt;Mt|=1;var n=ti.transition,i=Rt;try{if(ti.transition=null,Rt=1,t)return t()}finally{Rt=i,ti.transition=n,Mt=e,!(Mt&6)&&Os()}}function Uh(){Bn=Gr.current,kt(Gr)}function Ys(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,r_(n)),Kt!==null)for(n=Kt.return;n!==null;){var i=n;switch(gh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&oc();break;case 3:ta(),kt(Dn),kt(yn),Th();break;case 5:wh(i);break;case 4:ta();break;case 13:kt(jt);break;case 19:kt(jt);break;case 10:_h(i.type._context);break;case 22:case 23:Uh()}n=n.return}if(ln=t,Kt=t=Ns(t.current,null),dn=Bn=e,en=0,xo=null,Ih=qc=nr=0,Pn=Ka=null,qs!==null){for(e=0;e<qs.length;e++)if(n=qs[e],i=n.interleaved,i!==null){n.interleaved=null;var s=i.next,r=n.pending;if(r!==null){var o=r.next;r.next=s,i.next=o}n.pending=i}qs=null}return t}function Qx(t,e){do{var n=Kt;try{if(yh(),zl.current=gc,mc){for(var i=Ht.memoizedState;i!==null;){var s=i.queue;s!==null&&(s.pending=null),i=i.next}mc=!1}if(tr=0,on=Jt=Ht=null,$a=!1,po=0,Lh.current=null,n===null||n.return===null){en=1,xo=e,Kt=null;break}e:{var r=t,o=n.return,l=n,c=e;if(e=dn,l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,h=l,m=h.tag;if(!(h.mode&1)&&(m===0||m===11||m===15)){var f=h.alternate;f?(h.updateQueue=f.updateQueue,h.memoizedState=f.memoizedState,h.lanes=f.lanes):(h.updateQueue=null,h.memoizedState=null)}var p=wm(o);if(p!==null){p.flags&=-257,Tm(p,o,l,r,e),p.mode&1&&Em(r,u,e),e=p,c=u;var y=e.updateQueue;if(y===null){var _=new Set;_.add(c),e.updateQueue=_}else y.add(c);break e}else{if(!(e&1)){Em(r,u,e),Fh();break e}c=Error(xe(426))}}else if(zt&&l.mode&1){var x=wm(o);if(x!==null){!(x.flags&65536)&&(x.flags|=256),Tm(x,o,l,r,e),xh(na(c,l));break e}}r=c=na(c,l),en!==4&&(en=2),Ka===null?Ka=[r]:Ka.push(r),r=o;do{switch(r.tag){case 3:r.flags|=65536,e&=-e,r.lanes|=e;var d=Dx(r,c,e);xm(r,d);break e;case 1:l=c;var g=r.type,M=r.stateNode;if(!(r.flags&128)&&(typeof g.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(Cs===null||!Cs.has(M)))){r.flags|=65536,e&=-e,r.lanes|=e;var S=kx(r,l,e);xm(r,S);break e}}r=r.return}while(r!==null)}ev(n)}catch(T){e=T,Kt===n&&n!==null&&(Kt=n=n.return);continue}break}while(!0)}function Zx(){var t=xc.current;return xc.current=gc,t===null?gc:t}function Fh(){(en===0||en===3||en===2)&&(en=4),ln===null||!(nr&268435455)&&!(qc&268435455)||xs(ln,dn)}function _c(t,e){var n=Mt;Mt|=2;var i=Zx();(ln!==t||dn!==e)&&(Vi=null,Ys(t,e));do try{N_();break}catch(s){Qx(t,s)}while(!0);if(yh(),Mt=n,xc.current=i,Kt!==null)throw Error(xe(261));return ln=null,dn=0,en}function N_(){for(;Kt!==null;)Jx(Kt)}function P_(){for(;Kt!==null&&!n1();)Jx(Kt)}function Jx(t){var e=nv(t.alternate,t,Bn);t.memoizedProps=t.pendingProps,e===null?ev(t):Kt=e,Lh.current=null}function ev(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=w_(n,e),n!==null){n.flags&=32767,Kt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{en=6,Kt=null;return}}else if(n=E_(n,e,Bn),n!==null){Kt=n;return}if(e=e.sibling,e!==null){Kt=e;return}Kt=e=t}while(e!==null);en===0&&(en=5)}function Ws(t,e,n){var i=Rt,s=ti.transition;try{ti.transition=null,Rt=1,L_(t,e,n,i)}finally{ti.transition=s,Rt=i}return null}function L_(t,e,n,i){do $r();while(_s!==null);if(Mt&6)throw Error(xe(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(xe(177));t.callbackNode=null,t.callbackPriority=0;var r=n.lanes|n.childLanes;if(f1(t,r),t===ln&&(Kt=ln=null,dn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||sl||(sl=!0,iv(tc,function(){return $r(),null})),r=(n.flags&15990)!==0,n.subtreeFlags&15990||r){r=ti.transition,ti.transition=null;var o=Rt;Rt=1;var l=Mt;Mt|=4,Lh.current=null,b_(t,n),$x(n,t),Z1(Id),ic=!!Ld,Id=Ld=null,t.current=n,A_(n),i1(),Mt=l,Rt=o,ti.transition=r}else t.current=n;if(sl&&(sl=!1,_s=t,yc=s),r=t.pendingLanes,r===0&&(Cs=null),a1(n.stateNode),Un(t,qt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],i(s.value,{componentStack:s.stack,digest:s.digest});if(vc)throw vc=!1,t=Jd,Jd=null,t;return yc&1&&t.tag!==0&&$r(),r=t.pendingLanes,r&1?t===ef?Qa++:(Qa=0,ef=t):Qa=0,Os(),null}function $r(){if(_s!==null){var t=D0(yc),e=ti.transition,n=Rt;try{if(ti.transition=null,Rt=16>t?16:t,_s===null)var i=!1;else{if(t=_s,_s=null,yc=0,Mt&6)throw Error(xe(331));var s=Mt;for(Mt|=4,ze=t.current;ze!==null;){var r=ze,o=r.child;if(ze.flags&16){var l=r.deletions;if(l!==null){for(var c=0;c<l.length;c++){var u=l[c];for(ze=u;ze!==null;){var h=ze;switch(h.tag){case 0:case 11:case 15:Ya(8,h,r)}var m=h.child;if(m!==null)m.return=h,ze=m;else for(;ze!==null;){h=ze;var f=h.sibling,p=h.return;if(Wx(h),h===u){ze=null;break}if(f!==null){f.return=p,ze=f;break}ze=p}}}var y=r.alternate;if(y!==null){var _=y.child;if(_!==null){y.child=null;do{var x=_.sibling;_.sibling=null,_=x}while(_!==null)}}ze=r}}if(r.subtreeFlags&2064&&o!==null)o.return=r,ze=o;else e:for(;ze!==null;){if(r=ze,r.flags&2048)switch(r.tag){case 0:case 11:case 15:Ya(9,r,r.return)}var d=r.sibling;if(d!==null){d.return=r.return,ze=d;break e}ze=r.return}}var g=t.current;for(ze=g;ze!==null;){o=ze;var M=o.child;if(o.subtreeFlags&2064&&M!==null)M.return=o,ze=M;else e:for(o=g;ze!==null;){if(l=ze,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:Xc(9,l)}}catch(T){Wt(l,l.return,T)}if(l===o){ze=null;break e}var S=l.sibling;if(S!==null){S.return=l.return,ze=S;break e}ze=l.return}}if(Mt=s,Os(),Ni&&typeof Ni.onPostCommitFiberRoot=="function")try{Ni.onPostCommitFiberRoot(Oc,t)}catch{}i=!0}return i}finally{Rt=n,ti.transition=e}}return!1}function Om(t,e,n){e=na(n,e),e=Dx(t,e,1),t=As(t,e,1),e=Tn(),t!==null&&(bo(t,1,e),Un(t,e))}function Wt(t,e,n){if(t.tag===3)Om(t,t,n);else for(;e!==null;){if(e.tag===3){Om(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Cs===null||!Cs.has(i))){t=na(n,t),t=kx(e,t,1),e=As(e,t,1),t=Tn(),e!==null&&(bo(e,1,t),Un(e,t));break}}e=e.return}}function I_(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Tn(),t.pingedLanes|=t.suspendedLanes&n,ln===t&&(dn&n)===n&&(en===4||en===3&&(dn&130023424)===dn&&500>qt()-Dh?Ys(t,0):Ih|=n),Un(t,e)}function tv(t,e){e===0&&(t.mode&1?(e=$o,$o<<=1,!($o&130023424)&&($o=4194304)):e=1);var n=Tn();t=es(t,e),t!==null&&(bo(t,e,n),Un(t,n))}function D_(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),tv(t,n)}function k_(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(xe(314))}i!==null&&i.delete(e),tv(t,n)}var nv;nv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Dn.current)Ln=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Ln=!1,M_(t,e,n);Ln=!!(t.flags&131072)}else Ln=!1,zt&&e.flags&1048576&&ax(e,uc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;jl(t,e),t=e.pendingProps;var s=Zr(e,yn.current);qr(e,n),s=Ah(null,e,i,t,s,n);var r=Ch();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,kn(i)?(r=!0,lc(e)):r=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,Mh(e),s.updater=Wc,e.stateNode=s,s._reactInternals=e,Gd(e,i,t,n),e=Wd(null,e,i,!0,r,n)):(e.tag=0,zt&&r&&mh(e),En(null,e,s,n),e=e.child),e;case 16:i=e.elementType;e:{switch(jl(t,e),t=e.pendingProps,s=i._init,i=s(i._payload),e.type=i,s=e.tag=F_(i),t=ui(i,t),s){case 0:e=Vd(null,e,i,t,n);break e;case 1:e=Cm(null,e,i,t,n);break e;case 11:e=bm(null,e,i,t,n);break e;case 14:e=Am(null,e,i,ui(i.type,t),n);break e}throw Error(xe(306,i,""))}return e;case 0:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:ui(i,s),Vd(t,e,i,s,n);case 1:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:ui(i,s),Cm(t,e,i,s,n);case 3:e:{if(zx(e),t===null)throw Error(xe(387));i=e.pendingProps,r=e.memoizedState,s=r.element,fx(t,e),hc(e,i,null,n);var o=e.memoizedState;if(i=o.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=r,e.memoizedState=r,e.flags&256){s=na(Error(xe(423)),e),e=Rm(t,e,i,n,s);break e}else if(i!==s){s=na(Error(xe(424)),e),e=Rm(t,e,i,n,s);break e}else for(Hn=bs(e.stateNode.containerInfo.firstChild),Vn=e,zt=!0,fi=null,n=ux(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Jr(),i===s){e=ts(t,e,n);break e}En(t,e,i,n)}e=e.child}return e;case 5:return hx(e),t===null&&zd(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,o=s.children,Dd(i,s)?o=null:r!==null&&Dd(i,r)&&(e.flags|=32),Ox(t,e),En(t,e,o,n),e.child;case 6:return t===null&&zd(e),null;case 13:return Bx(t,e,n);case 4:return Eh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ea(e,null,i,n):En(t,e,i,n),e.child;case 11:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:ui(i,s),bm(t,e,i,s,n);case 7:return En(t,e,e.pendingProps,n),e.child;case 8:return En(t,e,e.pendingProps.children,n),e.child;case 12:return En(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,s=e.pendingProps,r=e.memoizedProps,o=s.value,Lt(dc,i._currentValue),i._currentValue=o,r!==null)if(vi(r.value,o)){if(r.children===s.children&&!Dn.current){e=ts(t,e,n);break e}}else for(r=e.child,r!==null&&(r.return=e);r!==null;){var l=r.dependencies;if(l!==null){o=r.child;for(var c=l.firstContext;c!==null;){if(c.context===i){if(r.tag===1){c=Yi(-1,n&-n),c.tag=2;var u=r.updateQueue;if(u!==null){u=u.shared;var h=u.pending;h===null?c.next=c:(c.next=h.next,h.next=c),u.pending=c}}r.lanes|=n,c=r.alternate,c!==null&&(c.lanes|=n),Bd(r.return,n,e),l.lanes|=n;break}c=c.next}}else if(r.tag===10)o=r.type===e.type?null:r.child;else if(r.tag===18){if(o=r.return,o===null)throw Error(xe(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Bd(o,n,e),o=r.sibling}else o=r.child;if(o!==null)o.return=r;else for(o=r;o!==null;){if(o===e){o=null;break}if(r=o.sibling,r!==null){r.return=o.return,o=r;break}o=o.return}r=o}En(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,i=e.pendingProps.children,qr(e,n),s=ni(s),i=i(s),e.flags|=1,En(t,e,i,n),e.child;case 14:return i=e.type,s=ui(i,e.pendingProps),s=ui(i.type,s),Am(t,e,i,s,n);case 15:return Ux(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:ui(i,s),jl(t,e),e.tag=1,kn(i)?(t=!0,lc(e)):t=!1,qr(e,n),Ix(e,i,s),Gd(e,i,s,n),Wd(null,e,i,!0,t,n);case 19:return jx(t,e,n);case 22:return Fx(t,e,n)}throw Error(xe(156,e.tag))};function iv(t,e){return N0(t,e)}function U_(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(t,e,n,i){return new U_(t,e,n,i)}function Oh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function F_(t){if(typeof t=="function")return Oh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ih)return 11;if(t===sh)return 14}return 2}function Ns(t,e){var n=t.alternate;return n===null?(n=ei(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Vl(t,e,n,i,s,r){var o=2;if(i=t,typeof t=="function")Oh(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Lr:return Ks(n.children,s,r,e);case nh:o=8,s|=8;break;case fd:return t=ei(12,n,e,s|2),t.elementType=fd,t.lanes=r,t;case hd:return t=ei(13,n,e,s),t.elementType=hd,t.lanes=r,t;case pd:return t=ei(19,n,e,s),t.elementType=pd,t.lanes=r,t;case h0:return $c(n,s,r,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case d0:o=10;break e;case f0:o=9;break e;case ih:o=11;break e;case sh:o=14;break e;case hs:o=16,i=null;break e}throw Error(xe(130,t==null?t:typeof t,""))}return e=ei(o,n,e,s),e.elementType=t,e.type=i,e.lanes=r,e}function Ks(t,e,n,i){return t=ei(7,t,i,e),t.lanes=n,t}function $c(t,e,n,i){return t=ei(22,t,i,e),t.elementType=h0,t.lanes=n,t.stateNode={isHidden:!1},t}function Nu(t,e,n){return t=ei(6,t,null,e),t.lanes=n,t}function Pu(t,e,n){return e=ei(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function O_(t,e,n,i,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=du(0),this.expirationTimes=du(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=du(0),this.identifierPrefix=i,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function zh(t,e,n,i,s,r,o,l,c){return t=new O_(t,e,n,l,c),e===1?(e=1,r===!0&&(e|=8)):e=0,r=ei(3,null,null,e),t.current=r,r.stateNode=t,r.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Mh(r),t}function z_(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Pr,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function sv(t){if(!t)return Ls;t=t._reactInternals;e:{if(lr(t)!==t||t.tag!==1)throw Error(xe(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(kn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(xe(171))}if(t.tag===1){var n=t.type;if(kn(n))return sx(t,n,e)}return e}function rv(t,e,n,i,s,r,o,l,c){return t=zh(n,i,!0,t,s,r,o,l,c),t.context=sv(null),n=t.current,i=Tn(),s=Rs(n),r=Yi(i,s),r.callback=e??null,As(n,r,s),t.current.lanes=s,bo(t,s,i),Un(t,i),t}function Yc(t,e,n,i){var s=e.current,r=Tn(),o=Rs(s);return n=sv(n),e.context===null?e.context=n:e.pendingContext=n,e=Yi(r,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=As(s,e,o),t!==null&&(xi(t,s,o,r),Ol(t,s,o)),o}function Sc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function zm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Bh(t,e){zm(t,e),(t=t.alternate)&&zm(t,e)}function B_(){return null}var av=typeof reportError=="function"?reportError:function(t){console.error(t)};function jh(t){this._internalRoot=t}Kc.prototype.render=jh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(xe(409));Yc(t,e,null,null)};Kc.prototype.unmount=jh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ir(function(){Yc(null,t,null,null)}),e[Ji]=null}};function Kc(t){this._internalRoot=t}Kc.prototype.unstable_scheduleHydration=function(t){if(t){var e=F0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<gs.length&&e!==0&&e<gs[n].priority;n++);gs.splice(n,0,t),n===0&&z0(t)}};function Gh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Qc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Bm(){}function j_(t,e,n,i,s){if(s){if(typeof i=="function"){var r=i;i=function(){var u=Sc(o);r.call(u)}}var o=rv(e,i,t,0,null,!1,!1,"",Bm);return t._reactRootContainer=o,t[Ji]=o.current,lo(t.nodeType===8?t.parentNode:t),ir(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof i=="function"){var l=i;i=function(){var u=Sc(c);l.call(u)}}var c=zh(t,0,!1,null,null,!1,!1,"",Bm);return t._reactRootContainer=c,t[Ji]=c.current,lo(t.nodeType===8?t.parentNode:t),ir(function(){Yc(e,c,n,i)}),c}function Zc(t,e,n,i,s){var r=n._reactRootContainer;if(r){var o=r;if(typeof s=="function"){var l=s;s=function(){var c=Sc(o);l.call(c)}}Yc(e,o,t,s)}else o=j_(n,e,t,s,i);return Sc(o)}k0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Oa(e.pendingLanes);n!==0&&(oh(e,n|1),Un(e,qt()),!(Mt&6)&&(ia=qt()+500,Os()))}break;case 13:ir(function(){var i=es(t,1);if(i!==null){var s=Tn();xi(i,t,1,s)}}),Bh(t,1)}};lh=function(t){if(t.tag===13){var e=es(t,134217728);if(e!==null){var n=Tn();xi(e,t,134217728,n)}Bh(t,134217728)}};U0=function(t){if(t.tag===13){var e=Rs(t),n=es(t,e);if(n!==null){var i=Tn();xi(n,t,e,i)}Bh(t,e)}};F0=function(){return Rt};O0=function(t,e){var n=Rt;try{return Rt=t,e()}finally{Rt=n}};wd=function(t,e,n){switch(e){case"input":if(xd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var s=Gc(i);if(!s)throw Error(xe(90));m0(i),xd(i,s)}}}break;case"textarea":x0(t,n);break;case"select":e=n.value,e!=null&&Hr(t,!!n.multiple,e,!1)}};w0=kh;T0=ir;var G_={usingClientEntryPoint:!1,Events:[Co,Ur,Gc,M0,E0,kh]},Ca={findFiberByHostInstance:Xs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},H_={bundleType:Ca.bundleType,version:Ca.version,rendererPackageName:Ca.rendererPackageName,rendererConfig:Ca.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:is.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=C0(t),t===null?null:t.stateNode},findFiberByHostInstance:Ca.findFiberByHostInstance||B_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var rl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!rl.isDisabled&&rl.supportsFiber)try{Oc=rl.inject(H_),Ni=rl}catch{}}Xn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=G_;Xn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Gh(e))throw Error(xe(200));return z_(t,e,null,n)};Xn.createRoot=function(t,e){if(!Gh(t))throw Error(xe(299));var n=!1,i="",s=av;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=zh(t,1,!1,null,null,n,!1,i,s),t[Ji]=e.current,lo(t.nodeType===8?t.parentNode:t),new jh(e)};Xn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(xe(188)):(t=Object.keys(t).join(","),Error(xe(268,t)));return t=C0(e),t=t===null?null:t.stateNode,t};Xn.flushSync=function(t){return ir(t)};Xn.hydrate=function(t,e,n){if(!Qc(e))throw Error(xe(200));return Zc(null,t,e,!0,n)};Xn.hydrateRoot=function(t,e,n){if(!Gh(t))throw Error(xe(405));var i=n!=null&&n.hydratedSources||null,s=!1,r="",o=av;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=rv(e,null,t,1,n??null,s,!1,r,o),t[Ji]=e.current,lo(t),i)for(t=0;t<i.length;t++)n=i[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new Kc(e)};Xn.render=function(t,e,n){if(!Qc(e))throw Error(xe(200));return Zc(null,t,e,!1,n)};Xn.unmountComponentAtNode=function(t){if(!Qc(t))throw Error(xe(40));return t._reactRootContainer?(ir(function(){Zc(null,null,t,!1,function(){t._reactRootContainer=null,t[Ji]=null})}),!0):!1};Xn.unstable_batchedUpdates=kh;Xn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Qc(n))throw Error(xe(200));if(t==null||t._reactInternals===void 0)throw Error(xe(38));return Zc(t,e,n,!1,i)};Xn.version="18.3.1-next-f1338f8080-20240426";function ov(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ov)}catch(t){console.error(t)}}ov(),o0.exports=Xn;var V_=o0.exports,jm=V_;ud.createRoot=jm.createRoot,ud.hydrateRoot=jm.hydrateRoot;/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),lv=(...t)=>t.filter((e,n,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var X_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=X.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:s="",children:r,iconNode:o,...l},c)=>X.createElement("svg",{ref:c,...X_,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:lv("lucide",s),...l},[...o.map(([u,h])=>X.createElement(u,h)),...Array.isArray(r)?r:[r]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Re=(t,e)=>{const n=X.forwardRef(({className:i,...s},r)=>X.createElement(q_,{ref:r,iconNode:e,className:lv(`lucide-${W_(t)}`,i),...s}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=Re("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=Re("Anchor",[["path",{d:"M12 22V8",key:"qkxhtm"}],["path",{d:"M5 12H2a10 10 0 0 0 20 0h-3",key:"1hv3nh"}],["circle",{cx:"12",cy:"5",r:"3",key:"rqqgnr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=Re("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sf=Re("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=Re("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=Re("BookCheck",[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",key:"k3hazp"}],["path",{d:"m9 9.5 2 2 4-4",key:"1dth82"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=Re("BookOpenCheck",[["path",{d:"M12 21V7",key:"gj6g52"}],["path",{d:"m16 12 2 2 4-4",key:"mdajum"}],["path",{d:"M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3",key:"8arnkb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=Re("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=Re("Bookmark",[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rf=Re("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=Re("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=Re("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=Re("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const af=Re("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=Re("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mc=Re("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ec=Re("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=Re("CircleArrowDown",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 8v8",key:"napkw2"}],["path",{d:"m8 12 4 4 4-4",key:"k98ssh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ns=Re("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const of=Re("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gm=Re("Circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh=Re("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=Re("Coins",[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=Re("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xh=Re("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wc=Re("Crown",[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=Re("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=Re("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qh=Re("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=Re("FileCode2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=Re("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tc=Re("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=Re("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=Re("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fv=Re("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=Re("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=Re("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hm=Re("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vm=Re("KeyRound",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pv=Re("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wm=Re("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=Re("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=Re("MemoryStick",[["path",{d:"M6 19v-3",key:"1nvgqn"}],["path",{d:"M10 19v-3",key:"iu8nkm"}],["path",{d:"M14 19v-3",key:"kcehxu"}],["path",{d:"M18 19v-3",key:"1vh91z"}],["path",{d:"M8 11V9",key:"63erz4"}],["path",{d:"M16 11V9",key:"fru6f3"}],["path",{d:"M12 11V9",key:"ha00sb"}],["path",{d:"M2 15h20",key:"16ne18"}],["path",{d:"M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.1a2 2 0 0 0 0 3.837V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5.1a2 2 0 0 0 0-3.837Z",key:"lhddv3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=Re("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vo=Re("MonitorPlay",[["path",{d:"M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z",key:"1pctta"}],["path",{d:"M12 17v4",key:"1riwvh"}],["path",{d:"M8 21h8",key:"1ev6f3"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2",key:"x3v2xh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=Re("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xm=Re("PackageCheck",[["path",{d:"m16 16 2 2 4-4",key:"gfu2re"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=Re("PenTool",[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=Re("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=Re("Printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=Re("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xv=Re("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=Re("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=Re("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yv=Re("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $h=Re("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ii=Re("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=Re("Ship",[["path",{d:"M12 10.189V14",key:"1p8cqu"}],["path",{d:"M12 2v3",key:"qbqxhf"}],["path",{d:"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6",key:"qpkstq"}],["path",{d:"M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76",key:"7tigtc"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"1924j5"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=Re("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=Re("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Is=Re("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=Re("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=Re("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=Re("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=Re("TrainFront",[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1",key:"1v71zp"}],["path",{d:"m9 15-1-1",key:"1yrq24"}],["path",{d:"m15 15 1-1",key:"1t0d6s"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z",key:"1p0hjs"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m16 19 2 3",key:"xo31yx"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=Re("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=Re("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=Re("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const al=Re("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sv=Re("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=Re("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yh=Re("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),AS="/api";async function It(t,e={}){const n=await fetch(`${AS}${t}`,{headers:{"Content-Type":"application/json",...e.headers||{}},...e}),i=await n.json();if(!n.ok)throw new Error(i.error||`Request failed (${n.status})`);return i}const lt={getFields:()=>It("/fields"),getHealth:(t="CS")=>It(`/health?field=${encodeURIComponent(t)}`),getSyllabus:(t="CS")=>It(`/syllabus?field=${encodeURIComponent(t)}`),getPapers:(t="CS")=>It(`/papers?field=${encodeURIComponent(t)}`),getPaperDetail:(t,e="CS",n=!1)=>It(`/papers/${encodeURIComponent(t)}?field=${encodeURIComponent(e)}&includeOut=${n?"1":"0"}`),solveAssist:t=>It("/questions/solve-assist",{method:"POST",body:JSON.stringify(t)}),getMlMetrics:(t="CS")=>It(`/ml/metrics?field=${encodeURIComponent(t)}`),classifyQuestion:t=>It("/ml/classify",{method:"POST",body:JSON.stringify({text:t})}),retrainMl:()=>It("/ml/retrain",{method:"POST"}),startExam:t=>It("/exams/start",{method:"POST",body:JSON.stringify(t)}),saveExam:(t,e)=>It(`/exams/${encodeURIComponent(t)}/save`,{method:"POST",body:JSON.stringify(e)}),submitExam:(t,e)=>It(`/exams/${encodeURIComponent(t)}/submit`,{method:"POST",body:JSON.stringify(e)}),getExamHistory:(t=null)=>It(`/exams/history${t?`?field=${encodeURIComponent(t)}`:""}`),getExamAttempt:t=>It(`/exams/${encodeURIComponent(t)}`),getProgress:()=>It("/progress"),saveProgress:t=>It("/progress",{method:"POST",body:JSON.stringify(t)}),startStudySession:(t="CS")=>It("/sessions/start",{method:"POST",body:JSON.stringify({field:t})}),heartbeatStudySession:(t,e)=>It("/sessions/heartbeat",{method:"POST",body:JSON.stringify({sessionId:t,field:e})}),endStudySession:t=>It("/sessions/end",{method:"POST",body:JSON.stringify({sessionId:t})}),getStudyCalendar:()=>It("/sessions/calendar"),getLicenseStatus:()=>It("/license/status"),verifyLicense:t=>It("/license/verify",{method:"POST",body:JSON.stringify(t||{})}),getVerificationReport:()=>It("/verification-report"),getSystemMetrics:()=>It("/system/metrics"),optimizeSystemMemory:()=>It("/system/optimize",{method:"POST"})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kh="187",CS=0,qm=1,RS=2,Wl=1,Ev=2,Ba=3,sr=0,Fn=1,hi=2,Yr=0,Za=1,$m=2,Ym=3,Km=4,NS=5,Nr=100,PS=101,LS=102,IS=103,DS=104,kS=200,US=201,FS=202,OS=203,wv=204,Tv=205,zS=206,BS=207,jS=208,GS=209,HS=210,VS=211,WS=212,XS=213,qS=214,lf=0,cf=1,uf=2,yo=3,df=4,ff=5,hf=6,pf=7,bv=0,$S=1,YS=2,Ki=0,Av=1,Cv=2,Rv=3,Qh=4,Nv=5,Pv=6,Lv=7,Iv=300,sa=301,_o=302,Lu=303,Iu=304,So=1e3,$i=1001,mf=1002,un=1003,KS=1004,ol=1005,In=1006,Du=1007,Ss=1008,Gn=1009,Dv=1010,kv=1011,Mo=1012,Zh=1013,Di=1014,Ci=1015,ki=1016,Jh=1017,ep=1018,ra=1020,Uv=35902,Fv=35899,Ov=1021,zv=1022,Ri=1023,Ds=1026,Ms=1027,Bv=1028,tp=1029,rr=1030,np=1031,ip=1033,Xl=33776,ql=33777,$l=33778,Yl=33779,gf=35840,xf=35841,vf=35842,yf=35843,_f=36196,Sf=37492,Mf=37496,Ef=37488,wf=37489,bc=37490,Tf=37491,bf=37808,Af=37809,Cf=37810,Rf=37811,Nf=37812,Pf=37813,Lf=37814,If=37815,Df=37816,kf=37817,Uf=37818,Ff=37819,Of=37820,zf=37821,Bf=36492,jf=36494,Gf=36495,Hf=36283,Vf=36284,Ac=36285,Wf=36286,QS=3200,Xf=0,ZS=1,vs="",wn="srgb",Cc="srgb-linear",Rc="linear",Ct="srgb",ku=7680,JS=519,eM=512,tM=513,nM=514,jv=515,iM=516,sM=517,Gv=518,Hv=519,rM=35044,Qm="300 es",mi=2e3,Eo=2001;function aM(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Nc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function oM(){const t=Nc("canvas");return t.style.display="block",t}const Zm={};function Jm(...t){const e="THREE."+t.shift();console.log(e,...t)}function Vv(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Qe(...t){t=Vv(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function wt(...t){t=Vv(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Kl(...t){const e=t.join(" ");e in Zm||(Zm[e]=!0,Qe(...t))}function lM(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const cM={[lf]:lf,[uf]:hf,[df]:df,[yo]:ff,[cf]:cf,[hf]:uf,[pf]:pf,[ff]:yo};class cr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uu=Math.PI/180,Pc=180/Math.PI;function No(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[t&255]+mn[t>>8&255]+mn[t>>16&255]+mn[t>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function yt(t,e,n){return Math.max(e,Math.min(n,t))}function uM(t,e){return(t%e+e)%e}function Fu(t,e,n){return(1-n)*t+n*e}function dM(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function sp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fM(t,e){if(e.constructor===Float32Array)return t;const n=sp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function hM(t,e){if(e.constructor===Float32Array)return t;const n=sp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const pp=class pp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=yt(this.x,e.x,n.x),this.y=yt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=yt(this.x,e,n),this.y=yt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pp.prototype.isVector2=!0;let ht=pp;class fa{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,o,l){let c=i[s+0],u=i[s+1],h=i[s+2],m=i[s+3],f=r[o+0],p=r[o+1],y=r[o+2],_=r[o+3];if(m!==_||c!==f||u!==p||h!==y){let x=c*f+u*p+h*y+m*_;x<0&&(f=-f,p=-p,y=-y,_=-_,x=-x);let d=1-l;if(x<.9995){const g=Math.acos(x),M=Math.sin(g);d=Math.sin(d*g)/M,l=Math.sin(l*g)/M,c=c*d+f*l,u=u*d+p*l,h=h*d+y*l,m=m*d+_*l}else{c=c*d+f*l,u=u*d+p*l,h=h*d+y*l,m=m*d+_*l;const g=1/Math.sqrt(c*c+u*u+h*h+m*m);c*=g,u*=g,h*=g,m*=g}}e[n]=c,e[n+1]=u,e[n+2]=h,e[n+3]=m}static multiplyQuaternionsFlat(e,n,i,s,r,o){const l=i[s],c=i[s+1],u=i[s+2],h=i[s+3],m=r[o],f=r[o+1],p=r[o+2],y=r[o+3];return e[n]=l*y+h*m+c*p-u*f,e[n+1]=c*y+h*f+u*m-l*p,e[n+2]=u*y+h*p+l*f-c*m,e[n+3]=h*y-l*m-c*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,c=Math.sin,u=l(i/2),h=l(s/2),m=l(r/2),f=c(i/2),p=c(s/2),y=c(r/2);switch(o){case"XYZ":this._x=f*h*m+u*p*y,this._y=u*p*m-f*h*y,this._z=u*h*y+f*p*m,this._w=u*h*m-f*p*y;break;case"YXZ":this._x=f*h*m+u*p*y,this._y=u*p*m-f*h*y,this._z=u*h*y-f*p*m,this._w=u*h*m+f*p*y;break;case"ZXY":this._x=f*h*m-u*p*y,this._y=u*p*m+f*h*y,this._z=u*h*y+f*p*m,this._w=u*h*m-f*p*y;break;case"ZYX":this._x=f*h*m-u*p*y,this._y=u*p*m+f*h*y,this._z=u*h*y-f*p*m,this._w=u*h*m+f*p*y;break;case"YZX":this._x=f*h*m+u*p*y,this._y=u*p*m+f*h*y,this._z=u*h*y-f*p*m,this._w=u*h*m-f*p*y;break;case"XZY":this._x=f*h*m-u*p*y,this._y=u*p*m-f*h*y,this._z=u*h*y+f*p*m,this._w=u*h*m+f*p*y;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],s=n[4],r=n[8],o=n[1],l=n[5],c=n[9],u=n[2],h=n[6],m=n[10],f=i+l+m;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-u)*p,this._z=(o-s)*p}else if(i>l&&i>m){const p=2*Math.sqrt(1+i-l-m);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+u)/p}else if(l>m){const p=2*Math.sqrt(1+l-i-m);this._w=(r-u)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+m-i-l);this._w=(o-s)/p,this._x=(r+u)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,s=e._y,r=e._z,o=e._w,l=n._x,c=n._y,u=n._z,h=n._w;return this._x=i*h+o*l+s*u-r*c,this._y=s*h+o*c+r*l-i*u,this._z=r*h+o*u+i*c-s*l,this._w=o*h-i*l-s*c-r*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let c=1-n;if(l<.9995){const u=Math.acos(l),h=Math.sin(u);c=Math.sin(c*u)/h,n=Math.sin(n*u)/h,this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+o*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const mp=class mp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(eg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(eg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,c=e.w,u=2*(o*s-l*i),h=2*(l*n-r*s),m=2*(r*i-o*n);return this.x=n+c*u+o*m-l*h,this.y=i+c*h+l*u-r*m,this.z=s+c*m+r*h-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=yt(this.x,e.x,n.x),this.y=yt(this.y,e.y,n.y),this.z=yt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=yt(this.x,e,n),this.y=yt(this.y,e,n),this.z=yt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,s=e.y,r=e.z,o=n.x,l=n.y,c=n.z;return this.x=s*c-r*l,this.y=r*o-i*c,this.z=i*l-s*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ou.copy(this).projectOnVector(e),this.sub(Ou)}reflect(e){return this.sub(Ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mp.prototype.isVector3=!0;let $=mp;const Ou=new $,eg=new fa,gp=class gp{constructor(e,n,i,s,r,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,l,c,u)}set(e,n,i,s,r,o,l,c,u){const h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=n,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],l=i[3],c=i[6],u=i[1],h=i[4],m=i[7],f=i[2],p=i[5],y=i[8],_=s[0],x=s[3],d=s[6],g=s[1],M=s[4],S=s[7],T=s[2],A=s[5],v=s[8];return r[0]=o*_+l*g+c*T,r[3]=o*x+l*M+c*A,r[6]=o*d+l*S+c*v,r[1]=u*_+h*g+m*T,r[4]=u*x+h*M+m*A,r[7]=u*d+h*S+m*v,r[2]=f*_+p*g+y*T,r[5]=f*x+p*M+y*A,r[8]=f*d+p*S+y*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],u=e[7],h=e[8];return n*o*h-n*l*u-i*r*h+i*l*c+s*r*u-s*o*c}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],u=e[7],h=e[8],m=h*o-l*u,f=l*c-h*r,p=u*r-o*c,y=n*m+i*f+s*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/y;return e[0]=m*_,e[1]=(s*u-h*i)*_,e[2]=(l*i-s*o)*_,e[3]=f*_,e[4]=(h*n-s*c)*_,e[5]=(s*r-l*n)*_,e[6]=p*_,e[7]=(i*c-u*n)*_,e[8]=(o*n-i*r)*_,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,o,l){const c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*o+u*l)+o+e,-s*u,s*c,-s*(-u*o+c*l)+l+n,0,0,1),this}scale(e,n){return Kl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zu.makeScale(e,n)),this}rotate(e){return Kl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zu.makeRotation(-e)),this}translate(e,n){return Kl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gp.prototype.isMatrix3=!0;let et=gp;const zu=new et,tg=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ng=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pM(){const t={enabled:!0,workingColorSpace:Cc,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ct&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?Rc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Cc]:{primaries:e,whitePoint:i,transfer:Rc,toXYZ:tg,fromXYZ:ng,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:tg,fromXYZ:ng,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),t}const vt=pM();function Qi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Kr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let vr;class mM{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vr===void 0&&(vr=Nc("canvas")),vr.width=e.width,vr.height=e.height;const s=vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=vr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Nc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Qi(n[i]/255)*255):n[i]=Qi(n[i]);return{data:n,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gM=0;class rp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gM++}),this.uuid=No(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Bu(s[o].image)):r.push(Bu(s[o]))}else r=Bu(s);i.url=r}return n||(e.images[this.uuid]=i),i}}function Bu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?mM.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}let xM=0;const ju=new $;class vn extends cr{constructor(e=vn.DEFAULT_IMAGE,n=vn.DEFAULT_MAPPING,i=$i,s=$i,r=In,o=Ss,l=Ri,c=Gn,u=vn.DEFAULT_ANISOTROPY,h=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xM++}),this.uuid=No(),this.name="",this.source=new rp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ju).x}get height(){return this.source.getSize(ju).y}get depth(){return this.source.getSize(ju).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Qe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Qe(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Iv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case So:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case mf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case So:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case mf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Iv;vn.DEFAULT_ANISOTROPY=1;const xp=class xp{constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r;const c=e.elements,u=c[0],h=c[4],m=c[8],f=c[1],p=c[5],y=c[9],_=c[2],x=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(m-_)<.01&&Math.abs(y-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(m+_)<.1&&Math.abs(y+x)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(u+1)/2,S=(p+1)/2,T=(d+1)/2,A=(h+f)/4,v=(m+_)/4,E=(y+x)/4;return M>S&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=A/i,r=v/i):S>T?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=E/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=v/r,s=E/r),this.set(i,s,r,n),this}let g=Math.sqrt((x-y)*(x-y)+(m-_)*(m-_)+(f-h)*(f-h));return Math.abs(g)<.001&&(g=1),this.x=(x-y)/g,this.y=(m-_)/g,this.z=(f-h)/g,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=yt(this.x,e.x,n.x),this.y=yt(this.y,e.y,n.y),this.z=yt(this.z,e.z,n.z),this.w=yt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=yt(this.x,e,n),this.y=yt(this.y,e,n),this.z=yt(this.z,e,n),this.w=yt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xp.prototype.isVector4=!0;let Gt=xp;class vM extends cr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Gt(0,0,e,n),this.scissorTest=!1,this.viewport=new Gt(0,0,e,n),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new rp(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends vM{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Wv extends vn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yM extends vn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Uc=class Uc{constructor(e,n,i,s,r,o,l,c,u,h,m,f,p,y,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,l,c,u,h,m,f,p,y,_,x)}set(e,n,i,s,r,o,l,c,u,h,m,f,p,y,_,x){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=l,d[13]=c,d[2]=u,d[6]=h,d[10]=m,d[14]=f,d[3]=p,d[7]=y,d[11]=_,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,s=1/yr.setFromMatrixColumn(e,0).length(),r=1/yr.setFromMatrixColumn(e,1).length(),o=1/yr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){const f=o*h,p=o*m,y=l*h,_=l*m;n[0]=c*h,n[4]=-c*m,n[8]=u,n[1]=p+y*u,n[5]=f-_*u,n[9]=-l*c,n[2]=_-f*u,n[6]=y+p*u,n[10]=o*c}else if(e.order==="YXZ"){const f=c*h,p=c*m,y=u*h,_=u*m;n[0]=f+_*l,n[4]=y*l-p,n[8]=o*u,n[1]=o*m,n[5]=o*h,n[9]=-l,n[2]=p*l-y,n[6]=_+f*l,n[10]=o*c}else if(e.order==="ZXY"){const f=c*h,p=c*m,y=u*h,_=u*m;n[0]=f-_*l,n[4]=-o*m,n[8]=y+p*l,n[1]=p+y*l,n[5]=o*h,n[9]=_-f*l,n[2]=-o*u,n[6]=l,n[10]=o*c}else if(e.order==="ZYX"){const f=o*h,p=o*m,y=l*h,_=l*m;n[0]=c*h,n[4]=y*u-p,n[8]=f*u+_,n[1]=c*m,n[5]=_*u+f,n[9]=p*u-y,n[2]=-u,n[6]=l*c,n[10]=o*c}else if(e.order==="YZX"){const f=o*c,p=o*u,y=l*c,_=l*u;n[0]=c*h,n[4]=_-f*m,n[8]=y*m+p,n[1]=m,n[5]=o*h,n[9]=-l*h,n[2]=-u*h,n[6]=p*m+y,n[10]=f-_*m}else if(e.order==="XZY"){const f=o*c,p=o*u,y=l*c,_=l*u;n[0]=c*h,n[4]=-m,n[8]=u*h,n[1]=f*m+_,n[5]=o*h,n[9]=p*m-y,n[2]=y*m-p,n[6]=l*h,n[10]=_*m+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_M,e,SM)}lookAt(e,n,i){const s=this.elements;return On.subVectors(e,n),On.lengthSq()===0&&(On.z=1),On.normalize(),ls.crossVectors(i,On),ls.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ls.crossVectors(i,On)),ls.normalize(),ll.crossVectors(On,ls),s[0]=ls.x,s[4]=ll.x,s[8]=On.x,s[1]=ls.y,s[5]=ll.y,s[9]=On.y,s[2]=ls.z,s[6]=ll.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],l=i[4],c=i[8],u=i[12],h=i[1],m=i[5],f=i[9],p=i[13],y=i[2],_=i[6],x=i[10],d=i[14],g=i[3],M=i[7],S=i[11],T=i[15],A=s[0],v=s[4],E=s[8],P=s[12],C=s[1],I=s[5],k=s[9],B=s[13],L=s[2],D=s[6],j=s[10],F=s[14],H=s[3],G=s[7],Y=s[11],ne=s[15];return r[0]=o*A+l*C+c*L+u*H,r[4]=o*v+l*I+c*D+u*G,r[8]=o*E+l*k+c*j+u*Y,r[12]=o*P+l*B+c*F+u*ne,r[1]=h*A+m*C+f*L+p*H,r[5]=h*v+m*I+f*D+p*G,r[9]=h*E+m*k+f*j+p*Y,r[13]=h*P+m*B+f*F+p*ne,r[2]=y*A+_*C+x*L+d*H,r[6]=y*v+_*I+x*D+d*G,r[10]=y*E+_*k+x*j+d*Y,r[14]=y*P+_*B+x*F+d*ne,r[3]=g*A+M*C+S*L+T*H,r[7]=g*v+M*I+S*D+T*G,r[11]=g*E+M*k+S*j+T*Y,r[15]=g*P+M*B+S*F+T*ne,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],c=e[9],u=e[13],h=e[2],m=e[6],f=e[10],p=e[14],y=e[3],_=e[7],x=e[11],d=e[15],g=c*p-u*f,M=l*p-u*m,S=l*f-c*m,T=o*p-u*h,A=o*f-c*h,v=o*m-l*h;return n*(_*g-x*M+d*S)-i*(y*g-x*T+d*A)+s*(y*M-_*T+d*v)-r*(y*S-_*A+x*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10];return n*(o*h-l*u)-i*(r*h-l*c)+s*(r*u-o*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],u=e[7],h=e[8],m=e[9],f=e[10],p=e[11],y=e[12],_=e[13],x=e[14],d=e[15],g=n*l-i*o,M=n*c-s*o,S=n*u-r*o,T=i*c-s*l,A=i*u-r*l,v=s*u-r*c,E=h*_-m*y,P=h*x-f*y,C=h*d-p*y,I=m*x-f*_,k=m*d-p*_,B=f*d-p*x,L=g*B-M*k+S*I+T*C-A*P+v*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/L;return e[0]=(l*B-c*k+u*I)*D,e[1]=(s*k-i*B-r*I)*D,e[2]=(_*v-x*A+d*T)*D,e[3]=(f*A-m*v-p*T)*D,e[4]=(c*C-o*B-u*P)*D,e[5]=(n*B-s*C+r*P)*D,e[6]=(x*S-y*v-d*M)*D,e[7]=(h*v-f*S+p*M)*D,e[8]=(o*k-l*C+u*E)*D,e[9]=(i*C-n*k-r*E)*D,e[10]=(y*A-_*S+d*g)*D,e[11]=(m*S-h*A-p*g)*D,e[12]=(l*P-o*I-c*E)*D,e[13]=(n*I-i*P+s*E)*D,e[14]=(_*M-y*T-x*g)*D,e[15]=(h*T-m*M+f*g)*D,this}scale(e){const n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=e.x,l=e.y,c=e.z,u=r*o,h=r*l;return this.set(u*o+i,u*l-s*c,u*c+s*l,0,u*l+s*c,h*l+i,h*c-s*o,0,u*c-s*l,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){const s=this.elements,r=n._x,o=n._y,l=n._z,c=n._w,u=r+r,h=o+o,m=l+l,f=r*u,p=r*h,y=r*m,_=o*h,x=o*m,d=l*m,g=c*u,M=c*h,S=c*m,T=i.x,A=i.y,v=i.z;return s[0]=(1-(_+d))*T,s[1]=(p+S)*T,s[2]=(y-M)*T,s[3]=0,s[4]=(p-S)*A,s[5]=(1-(f+d))*A,s[6]=(x+g)*A,s[7]=0,s[8]=(y+M)*v,s[9]=(x-g)*v,s[10]=(1-(f+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let o=yr.set(s[0],s[1],s[2]).length();const l=yr.set(s[4],s[5],s[6]).length(),c=yr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),oi.copy(this);const u=1/o,h=1/l,m=1/c;return oi.elements[0]*=u,oi.elements[1]*=u,oi.elements[2]*=u,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=m,oi.elements[9]*=m,oi.elements[10]*=m,n.setFromRotationMatrix(oi),i.x=o,i.y=l,i.z=c,this}makePerspective(e,n,i,s,r,o,l=mi,c=!1){const u=this.elements,h=2*r/(n-e),m=2*r/(i-s),f=(n+e)/(n-e),p=(i+s)/(i-s);let y,_;if(c)y=r/(o-r),_=o*r/(o-r);else if(l===mi)y=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===Eo)y=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=m,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,s,r,o,l=mi,c=!1){const u=this.elements,h=2/(n-e),m=2/(i-s),f=-(n+e)/(n-e),p=-(i+s)/(i-s);let y,_;if(c)y=1/(o-r),_=o/(o-r);else if(l===mi)y=-2/(o-r),_=-(o+r)/(o-r);else if(l===Eo)y=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=m,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=y,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Uc.prototype.isMatrix4=!0;let Bt=Uc;const yr=new $,oi=new Bt,_M=new $(0,0,0),SM=new $(1,1,1),ls=new $,ll=new $,On=new $,ig=new Bt,sg=new fa;class ks{constructor(e=0,n=0,i=0,s=ks.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],l=s[8],c=s[1],u=s[5],h=s[9],m=s[2],f=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-yt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return ig.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ig,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return sg.setFromEuler(this),this.setFromQuaternion(sg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ks.DEFAULT_ORDER="XYZ";class Xv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let MM=0;const rg=new $,_r=new fa,Oi=new Bt,cl=new $,Ra=new $,EM=new $,wM=new fa,ag=new $(1,0,0),og=new $(0,1,0),lg=new $(0,0,1),cg={type:"added"},TM={type:"removed"},Sr={type:"childadded",child:null},Gu={type:"childremoved",child:null};class Qt extends cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:MM++}),this.uuid=No(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new $,n=new ks,i=new fa,s=new $(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new et}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return _r.setFromAxisAngle(e,n),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,n){return _r.setFromAxisAngle(e,n),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(ag,e)}rotateY(e){return this.rotateOnAxis(og,e)}rotateZ(e){return this.rotateOnAxis(lg,e)}translateOnAxis(e,n){return rg.copy(e).applyQuaternion(this.quaternion),this.position.add(rg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(ag,e)}translateY(e){return this.translateOnAxis(og,e)}translateZ(e){return this.translateOnAxis(lg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?cl.copy(e):cl.set(e,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Ra,cl,this.up):Oi.lookAt(cl,Ra,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Oi),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cg),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(TM),Gu.child=e,this.dispatchEvent(Gu),Gu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cg),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,EM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,wM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){const m=c[u];r(e.shapes,m)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(r(e.animations,c))}}if(n){const l=o(e.geometries),c=o(e.materials),u=o(e.textures),h=o(e.images),m=o(e.shapes),f=o(e.skeletons),p=o(e.animations),y=o(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),y.length>0&&(i.nodes=y)}return i.object=s,i;function o(l){const c=[];for(const u in l){const h=l[u];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Qt.DEFAULT_UP=new $(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Mn extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bM={type:"move"};class Hu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,o=null;const l=this._targetRay,c=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const _ of e.hand.values()){const x=n.getJointPose(_,i),d=this._getHandJoint(u,_);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}const h=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],f=h.position.distanceTo(m.position),p=.02,y=.005;u.inputState.pinching&&f>p+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(bM)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const qv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},ul={h:0,s:0,l:0};function Vu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class ft{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=vt.workingColorSpace){return this.r=e,this.g=n,this.b=i,vt.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=vt.workingColorSpace){if(e=uM(e,1),n=yt(n,0,1),i=yt(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Vu(o,r,e+1/3),this.g=Vu(o,r,e),this.b=Vu(o,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,n=wn){function i(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=wn){const i=qv[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=Kr(e.r),this.g=Kr(e.g),this.b=Kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return vt.workingToColorSpace(gn.copy(this),e),Math.round(yt(gn.r*255,0,255))*65536+Math.round(yt(gn.g*255,0,255))*256+Math.round(yt(gn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=vt.workingColorSpace){vt.workingToColorSpace(gn.copy(this),n);const i=gn.r,s=gn.g,r=gn.b,o=Math.max(i,s,r),l=Math.min(i,s,r);let c,u;const h=(l+o)/2;if(l===o)c=0,u=0;else{const m=o-l;switch(u=h<=.5?m/(o+l):m/(2-o-l),o){case i:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-i)/m+2;break;case r:c=(i-s)/m+4;break}c/=6}return e.h=c,e.s=u,e.l=h,e}getRGB(e,n=vt.workingColorSpace){return vt.workingToColorSpace(gn.copy(this),n),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=wn){vt.workingToColorSpace(gn.copy(this),e);const n=gn.r,i=gn.g,s=gn.b;return e!==wn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+n,cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(cs),e.getHSL(ul);const i=Fu(cs.h,ul.h,n),s=Fu(cs.s,ul.s,n),r=Fu(cs.l,ul.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new ft;ft.NAMES=qv;class ap{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new ft(e),this.density=n}clone(){return new ap(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class AM extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ks,this.environmentIntensity=1,this.environmentRotation=new ks,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const li=new $,zi=new $,Wu=new $,Bi=new $,Mr=new $,Er=new $,ug=new $,Xu=new $,qu=new $,$u=new $,Yu=new Gt,Ku=new Gt,Qu=new Gt;class pi{constructor(e=new $,n=new $,i=new $){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),li.subVectors(e,n),s.cross(li);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){li.subVectors(s,n),zi.subVectors(i,n),Wu.subVectors(e,n);const o=li.dot(li),l=li.dot(zi),c=li.dot(Wu),u=zi.dot(zi),h=zi.dot(Wu),m=o*u-l*l;if(m===0)return r.set(0,0,0),null;const f=1/m,p=(u*c-l*h)*f,y=(o*h-l*c)*f;return r.set(1-p-y,y,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,n,i,s,r,o,l,c){return this.getBarycoord(e,n,i,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(l,Bi.z),c)}static getInterpolatedAttribute(e,n,i,s,r,o){return Yu.setScalar(0),Ku.setScalar(0),Qu.setScalar(0),Yu.fromBufferAttribute(e,n),Ku.fromBufferAttribute(e,i),Qu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Yu,r.x),o.addScaledVector(Ku,r.y),o.addScaledVector(Qu,r.z),o}static isFrontFacing(e,n,i,s){return li.subVectors(i,n),zi.subVectors(e,n),li.cross(zi).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),li.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return pi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return pi.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,s=this.b,r=this.c;let o,l;Mr.subVectors(s,i),Er.subVectors(r,i),Xu.subVectors(e,i);const c=Mr.dot(Xu),u=Er.dot(Xu);if(c<=0&&u<=0)return n.copy(i);qu.subVectors(e,s);const h=Mr.dot(qu),m=Er.dot(qu);if(h>=0&&m<=h)return n.copy(s);const f=c*m-h*u;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),n.copy(i).addScaledVector(Mr,o);$u.subVectors(e,r);const p=Mr.dot($u),y=Er.dot($u);if(y>=0&&p<=y)return n.copy(r);const _=p*u-c*y;if(_<=0&&u>=0&&y<=0)return l=u/(u-y),n.copy(i).addScaledVector(Er,l);const x=h*y-p*m;if(x<=0&&m-h>=0&&p-y>=0)return ug.subVectors(r,s),l=(m-h)/(m-h+(p-y)),n.copy(s).addScaledVector(ug,l);const d=1/(x+_+f);return o=_*d,l=f*d,n.copy(i).addScaledVector(Mr,o).addScaledVector(Er,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Po{constructor(e=new $(1/0,1/0,1/0),n=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ci.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ci.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ci.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dl.copy(i.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Na),fl.subVectors(this.max,Na),wr.subVectors(e.a,Na),Tr.subVectors(e.b,Na),br.subVectors(e.c,Na),us.subVectors(Tr,wr),ds.subVectors(br,Tr),Bs.subVectors(wr,br);let n=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Bs.z,Bs.y,us.z,0,-us.x,ds.z,0,-ds.x,Bs.z,0,-Bs.x,-us.y,us.x,0,-ds.y,ds.x,0,-Bs.y,Bs.x,0];return!Zu(n,wr,Tr,br,fl)||(n=[1,0,0,0,1,0,0,0,1],!Zu(n,wr,Tr,br,fl))?!1:(hl.crossVectors(us,ds),n=[hl.x,hl.y,hl.z],Zu(n,wr,Tr,br,fl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ji=[new $,new $,new $,new $,new $,new $,new $,new $],ci=new $,dl=new Po,wr=new $,Tr=new $,br=new $,us=new $,ds=new $,Bs=new $,Na=new $,fl=new $,hl=new $,js=new $;function Zu(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){js.fromArray(t,r);const l=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),c=e.dot(js),u=n.dot(js),h=i.dot(js);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>l)return!1}return!0}const Yt=new $,pl=new ht;let CM=0;class Qs extends cr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:CM++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=rM,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?sp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)pl.fromBufferAttribute(this,n),pl.applyMatrix3(e),this.setXY(n,pl.x,pl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix3(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix4(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyNormalMatrix(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.transformDirection(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):fM(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):hM(e,this.array)}}class $v extends Qs{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Yv extends Qs{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Ut extends Qs{constructor(e,n,i){super(new Float32Array(e),n,i)}}const RM=new Po,Pa=new $,Ju=new $;class Jc{constructor(e=new $,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):RM.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);const n=Pa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Pa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(Ju)),this.expandByPoint(Pa.copy(e.center).sub(Ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let NM=0;const Qn=new Bt,ed=new Qt,Ar=new $,zn=new Po,La=new Po,an=new $;class bn extends cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:NM++}),this.uuid=No(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(aM(e)?Yv:$v)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,n,i){return Qn.makeTranslation(e,n,i),this.applyMatrix4(Qn),this}scale(e,n,i){return Qn.makeScale(e,n,i),this.applyMatrix4(Qn),this}lookAt(e){return ed.lookAt(e),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(i,3))}else{const i=Math.min(e.length,n.count);for(let s=0;s<i;s++){const r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Po);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const l=n[r];La.setFromBufferAttribute(l),this.morphTargetsRelative?(an.addVectors(zn.min,La.min),zn.expandByPoint(an),an.addVectors(zn.max,La.max),zn.expandByPoint(an)):(zn.expandByPoint(La.min),zn.expandByPoint(La.max))}zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(an));if(n)for(let r=0,o=n.length;r<o;r++){const l=n[r],c=this.morphTargetsRelative;for(let u=0,h=l.count;u<h;u++)an.fromBufferAttribute(l,u),c&&(Ar.fromBufferAttribute(e,u),an.add(Ar)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qs(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const l=[],c=[],u=new Uint8Array(i.count);for(let P=0;P<i.count;P++)l[P]=new $,c[P]=new $;const h=new $,m=new $,f=new $,p=new ht,y=new ht,_=new ht,x=new $,d=new $;function g(P,C,I){u[P]=u[C]=u[I]=1,h.fromBufferAttribute(i,P),m.fromBufferAttribute(i,C),f.fromBufferAttribute(i,I),p.fromBufferAttribute(r,P),y.fromBufferAttribute(r,C),_.fromBufferAttribute(r,I),m.sub(h),f.sub(h),y.sub(p),_.sub(p);const k=1/(y.x*_.y-_.x*y.y);isFinite(k)&&(x.copy(m).multiplyScalar(_.y).addScaledVector(f,-y.y).multiplyScalar(k),d.copy(f).multiplyScalar(y.x).addScaledVector(m,-_.x).multiplyScalar(k),l[P].add(x),l[C].add(x),l[I].add(x),c[P].add(d),c[C].add(d),c[I].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,C=M.length;P<C;++P){const I=M[P],k=I.start,B=I.count;for(let L=k,D=k+B;L<D;L+=3)g(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const S=new $,T=new $,A=new $,v=new $;function E(P){A.fromBufferAttribute(s,P),v.copy(A);const C=l[P];S.copy(C),S.sub(A.multiplyScalar(A.dot(C))).normalize(),T.crossVectors(v,C);const k=T.dot(c[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,k)}for(let P=0,C=i.count;P<C;++P)u[P]&&E(P);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Qs(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new $,r=new $,o=new $,l=new $,c=new $,u=new $,h=new $,m=new $;if(e)for(let f=0,p=e.count;f<p;f+=3){const y=e.getX(f+0),_=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(n,y),r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,x),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,_),u.fromBufferAttribute(i,x),l.add(h),c.add(h),u.add(h),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(x,u.x,u.y,u.z)}else for(let f=0,p=n.count;f<p;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)an.fromBufferAttribute(e,n),an.normalize(),e.setXYZ(n,an.x,an.y,an.z)}toNonIndexed(){function e(l,c){const u=l.array,h=l.itemSize,m=l.normalized,f=new u.constructor(c.length*h);let p=0,y=0;for(let _=0,x=c.length;_<x;_++){l.isInterleavedBufferAttribute?p=c[_]*l.data.stride+l.offset:p=c[_]*h;for(let d=0;d<h;d++)f[y++]=u[p++]}return new Qs(f,h,m)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new bn,i=this.index.array,s=this.attributes;for(const l in s){const c=s[l],u=e(c,i);n.setAttribute(l,u)}const r=this.morphAttributes;for(const l in r){const c=[],u=r[l];for(let h=0,m=u.length;h<m;h++){const f=u[h],p=e(f,i);c.push(p)}n.morphAttributes[l]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const u=o[l];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],h=[];for(let m=0,f=u.length;m<f;m++){const p=u[m];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const h=s[u];this.setAttribute(u,h.clone(n))}const r=e.morphAttributes;for(const u in r){const h=[],m=r[u];for(let f=0,p=m.length;f<p;f++)h.push(m[f].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,h=o.length;u<h;u++){const m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const td=new $,PM=new $,LM=new et;class ms{constructor(e=new $(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const s=td.subVectors(i,n).cross(PM.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const s=e.delta(td),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||LM.getNormalMatrix(e),s=this.coplanarPoint(td).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let IM=0;class ha extends cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:IM++}),this.uuid=No(),this.name="",this.type="Material",this.blending=Za,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wv,this.blendDst=Tv,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=JS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ku,this.stencilZFail=ku,this.stencilZPass=ku,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Qe(`Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Qe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const l in r){const c=r[l];delete c.metadata,o.push(c)}return o}if(n){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ms().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ht().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Gi=new $,nd=new $,ml=new $,gl=new $;class Kv{constructor(e=new $,n=new $(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Gi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,n),Gi.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){nd.copy(e).add(n).multiplyScalar(.5),ml.copy(n).sub(e).normalize(),gl.copy(this.origin).sub(nd);const r=e.distanceTo(n)*.5,o=-this.direction.dot(ml),l=gl.dot(this.direction),c=-gl.dot(ml),u=gl.lengthSq(),h=Math.abs(1-o*o);let m,f,p,y;if(h>0)if(m=o*c-l,f=o*l-c,y=r*h,m>=0)if(f>=-y)if(f<=y){const _=1/h;m*=_,f*=_,p=m*(m+o*f+2*l)+f*(o*m+f+2*c)+u}else f=r,m=Math.max(0,-(o*f+l)),p=-m*m+f*(f+2*c)+u;else f=-r,m=Math.max(0,-(o*f+l)),p=-m*m+f*(f+2*c)+u;else f<=-y?(m=Math.max(0,-(-o*r+l)),f=m>0?-r:Math.min(Math.max(-r,-c),r),p=-m*m+f*(f+2*c)+u):f<=y?(m=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+u):(m=Math.max(0,-(o*r+l)),f=m>0?r:Math.min(Math.max(-r,-c),r),p=-m*m+f*(f+2*c)+u);else f=o>0?-r:r,m=Math.max(0,-(o*f+l)),p=-m*m+f*(f+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(nd).addScaledVector(ml,f),p}intersectSphere(e,n){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);const i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,o,l,c;const u=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(e.min.z-f.z)*m,c=(e.max.z-f.z)*m):(l=(e.max.z-f.z)*m,c=(e.min.z-f.z)*m),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,n,i,s,r){const o=this.origin,l=this.direction,c=l.x,u=l.y,h=l.z,m=e.x-o.x,f=e.y-o.y,p=e.z-o.z,y=n.x-o.x,_=n.y-o.y,x=n.z-o.z,d=i.x-o.x,g=i.y-o.y,M=i.z-o.z,S=Math.abs(c),T=Math.abs(u),A=Math.abs(h);let v,E,P,C,I,k,B,L,D,j,F,H;if(S>=T&&S>=A?(P=c,k=m,D=y,H=d,c>=0?(v=u,E=h,C=f,I=p,B=_,L=x,j=g,F=M):(v=h,E=u,C=p,I=f,B=x,L=_,j=M,F=g)):T>=A?(P=u,k=f,D=_,H=g,u>=0?(v=h,E=c,C=p,I=m,B=x,L=y,j=M,F=d):(v=c,E=h,C=m,I=p,B=y,L=x,j=d,F=M)):(P=h,k=p,D=x,H=M,h>=0?(v=c,E=u,C=m,I=f,B=y,L=_,j=d,F=g):(v=u,E=c,C=f,I=m,B=_,L=y,j=g,F=d)),P===0)return null;const G=v/P,Y=E/P,ne=1/P,fe=C-G*k,De=I-Y*k,te=B-G*D,ve=L-Y*D,ye=j-G*H,Pe=F-Y*H,pe=ye*ve-Pe*te,He=fe*Pe-De*ye,At=te*De-ve*fe;if(s){if(pe<0||He<0||At<0)return null}else if((pe<0||He<0||At<0)&&(pe>0||He>0||At>0))return null;const Ve=pe+He+At;if(Ve===0)return null;const nt=ne*(pe*k+He*D+At*H);return(Ve>0?nt<0:nt>0)?null:this.at(nt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ja extends ha{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ks,this.combine=bv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dg=new Bt,Gs=new Kv,xl=new Jc,fg=new $,vl=new $,yl=new $,_l=new $,id=new $,Sl=new $,hg=new $,Ml=new $;class Ge extends Qt{constructor(e=new bn,n=new ja){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){Sl.set(0,0,0);for(let c=0,u=r.length;c<u;c++){const h=l[c],m=r[c];h!==0&&(id.fromBufferAttribute(m,e),o?Sl.addScaledVector(id,h):Sl.addScaledVector(id.sub(n),h))}n.add(Sl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xl.copy(i.boundingSphere),xl.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(xl.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(xl,fg)===null||Gs.origin.distanceToSquared(fg)>(e.far-e.near)**2))&&(dg.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(dg),!(i.boundingBox!==null&&Gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Gs)))}_computeIntersections(e,n,i){let s;const r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let y=0,_=f.length;y<_;y++){const x=f[y],d=o[x.materialIndex],g=Math.max(x.start,p.start),M=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let S=g,T=M;S<T;S+=3){const A=l.getX(S),v=l.getX(S+1),E=l.getX(S+2);s=El(this,d,e,i,u,h,m,A,v,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{const y=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let x=y,d=_;x<d;x+=3){const g=l.getX(x),M=l.getX(x+1),S=l.getX(x+2);s=El(this,o,e,i,u,h,m,g,M,S),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,_=f.length;y<_;y++){const x=f[y],d=o[x.materialIndex],g=Math.max(x.start,p.start),M=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let S=g,T=M;S<T;S+=3){const A=S,v=S+1,E=S+2;s=El(this,d,e,i,u,h,m,A,v,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{const y=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let x=y,d=_;x<d;x+=3){const g=x,M=x+1,S=x+2;s=El(this,o,e,i,u,h,m,g,M,S),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}}}function DM(t,e,n,i,s,r,o,l){let c;if(e.side===Fn?c=i.intersectTriangle(o,r,s,!0,l):c=i.intersectTriangle(s,r,o,e.side===sr,l),c===null)return null;Ml.copy(l),Ml.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Ml);return u<n.near||u>n.far?null:{distance:u,point:Ml.clone(),object:t}}function El(t,e,n,i,s,r,o,l,c,u){t.getVertexPosition(l,vl),t.getVertexPosition(c,yl),t.getVertexPosition(u,_l);const h=DM(t,e,n,i,vl,yl,_l,hg);if(h){const m=new $;pi.getBarycoord(hg,vl,yl,_l,m),s&&(h.uv=pi.getInterpolatedAttribute(s,l,c,u,m,new ht)),r&&(h.uv1=pi.getInterpolatedAttribute(r,l,c,u,m,new ht)),o&&(h.normal=pi.getInterpolatedAttribute(o,l,c,u,m,new $),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:l,b:c,c:u,normal:new $,materialIndex:0};pi.getNormal(vl,yl,_l,f.normal),h.face=f,h.barycoord=m}return h}class kM extends vn{constructor(e=null,n=1,i=1,s,r,o,l,c,u=un,h=un,m,f){super(null,o,l,c,u,h,s,r,m,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hs=new Jc,UM=new ht(.5,.5),wl=new $;class wo{constructor(e=new ms,n=new ms,i=new ms,s=new ms,r=new ms,o=new ms){this.planes=[e,n,i,s,r,o]}set(e,n,i,s,r,o){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=mi,i=!1){const s=this.planes,r=e.elements,o=r[0],l=r[1],c=r[2],u=r[3],h=r[4],m=r[5],f=r[6],p=r[7],y=r[8],_=r[9],x=r[10],d=r[11],g=r[12],M=r[13],S=r[14],T=r[15];if(s[0].setComponents(u-o,p-h,d-y,T-g).normalize(),s[1].setComponents(u+o,p+h,d+y,T+g).normalize(),s[2].setComponents(u+l,p+m,d+_,T+M).normalize(),s[3].setComponents(u-l,p-m,d-_,T-M).normalize(),i)s[4].setComponents(c,f,x,S).normalize(),s[5].setComponents(u-c,p-f,d-x,T-S).normalize();else if(s[4].setComponents(u-c,p-f,d-x,T-S).normalize(),n===mi)s[5].setComponents(u+c,p+f,d+x,T+S).normalize();else if(n===Eo)s[5].setComponents(c,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);const n=UM.distanceTo(e.center);return Hs.radius=.7071067811865476+n,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){const n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(wl.x=s.normal.x>0?e.max.x:e.min.x,wl.y=s.normal.y>0?e.max.y:e.min.y,wl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const pg=new Bt;class op{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){const r=n[s];pg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new wo),i[s].setFromProjectionMatrix(pg,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new wo),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new op().copy(this)}}class Qv extends ha{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Lc=new $,Ic=new $,mg=new Bt,Ia=new Kv,Tl=new Jc,sd=new $,gg=new $;class xg extends Qt{constructor(e=new bn,n=new Qv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)Lc.fromBufferAttribute(n,s-1),Ic.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=Lc.distanceTo(Ic);e.setAttribute("lineDistance",new Ut(i,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tl.copy(i.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,e.ray.intersectsSphere(Tl)===!1)return;mg.copy(s).invert(),Ia.copy(e.ray).applyMatrix4(mg);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,u=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const p=Math.max(0,o.start),y=Math.min(h.count,o.start+o.count);for(let _=p,x=y-1;_<x;_+=u){const d=h.getX(_),g=h.getX(_+1),M=bl(this,e,Ia,c,d,g,_);M&&n.push(M)}if(this.isLineLoop){const _=h.getX(y-1),x=h.getX(p),d=bl(this,e,Ia,c,_,x,y-1);d&&n.push(d)}}else{const p=Math.max(0,o.start),y=Math.min(f.count,o.start+o.count);for(let _=p,x=y-1;_<x;_+=u){const d=bl(this,e,Ia,c,_,_+1,_);d&&n.push(d)}if(this.isLineLoop){const _=bl(this,e,Ia,c,y-1,p,y-1);_&&n.push(_)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function bl(t,e,n,i,s,r,o){const l=t.geometry.attributes.position;if(Lc.fromBufferAttribute(l,s),Ic.fromBufferAttribute(l,r),n.distanceSqToSegment(Lc,Ic,sd,gg)>i)return;sd.applyMatrix4(t.matrixWorld);const u=e.ray.origin.distanceTo(sd);if(!(u<e.near||u>e.far))return{distance:u,point:gg.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}class Zv extends vn{constructor(e=[],n=sa,i,s,r,o,l,c,u,h){super(e,n,i,s,r,o,l,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lp extends vn{constructor(e,n,i,s,r,o,l,c,u){super(e,n,i,s,r,o,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class aa extends vn{constructor(e,n,i=Di,s,r,o,l=un,c=un,u,h=Ds,m=1){if(h!==Ds&&h!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:n,depth:m};super(f,s,r,o,l,c,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Jv extends aa{constructor(e,n=Di,i=sa,s,r,o=un,l=un,c,u=Ds){const h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,n,i,s,r,o,l,c,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ey extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class St extends bn{constructor(e=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],u=[],h=[],m=[];let f=0,p=0;y("z","y","x",-1,-1,i,n,e,o,r,0),y("z","y","x",1,-1,i,n,-e,o,r,1),y("x","z","y",1,1,e,i,n,s,o,2),y("x","z","y",1,-1,e,i,-n,s,o,3),y("x","y","z",1,-1,e,n,i,s,r,4),y("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(m,2));function y(_,x,d,g,M,S,T,A,v,E,P){const C=S/v,I=T/E,k=S/2,B=T/2,L=A/2,D=v+1,j=E+1;let F=0,H=0;const G=new $;for(let Y=0;Y<j;Y++){const ne=Y*I-B;for(let fe=0;fe<D;fe++){const De=fe*C-k;G[_]=De*g,G[x]=ne*M,G[d]=L,u.push(G.x,G.y,G.z),G[_]=0,G[x]=0,G[d]=A>0?1:-1,h.push(G.x,G.y,G.z),m.push(fe/v),m.push(1-Y/E),F+=1}}for(let Y=0;Y<E;Y++)for(let ne=0;ne<v;ne++){const fe=f+ne+D*Y,De=f+ne+D*(Y+1),te=f+(ne+1)+D*(Y+1),ve=f+(ne+1)+D*Y;c.push(fe,De,ve),c.push(De,te,ve),H+=6}l.addGroup(p,H,P),p+=H,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class cp extends bn{constructor(e=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);const r=[],o=[],l=[],c=[],u=new $,h=new ht;o.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let m=0,f=3;m<=n;m++,f+=3){const p=i+m/n*s;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),l.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let m=1;m<=n;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Sn extends bn{constructor(e=1,n=1,i=1,s=32,r=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c};const u=this;s=Math.floor(s),r=Math.floor(r);const h=[],m=[],f=[],p=[];let y=0;const _=[],x=i/2;let d=0;g(),o===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(p,2));function g(){const S=new $,T=new $;let A=0;const v=(n-e)/i;for(let E=0;E<=r;E++){const P=[],C=E/r,I=C*(n-e)+e;for(let k=0;k<=s;k++){const B=k/s,L=B*c+l,D=Math.sin(L),j=Math.cos(L);T.x=I*D,T.y=-C*i+x,T.z=I*j,m.push(T.x,T.y,T.z),S.set(D,v,j).normalize(),f.push(S.x,S.y,S.z),p.push(B,1-C),P.push(y++)}_.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){const C=_[P][E],I=_[P+1][E],k=_[P+1][E+1],B=_[P][E+1];(e>0||P!==0)&&(h.push(C,I,B),A+=3),(n>0||P!==r-1)&&(h.push(I,k,B),A+=3)}u.addGroup(d,A,0),d+=A}function M(S){const T=y,A=new ht,v=new $;let E=0;const P=S===!0?e:n,C=S===!0?1:-1;for(let k=1;k<=s;k++)m.push(0,x*C,0),f.push(0,C,0),p.push(.5,.5),y++;const I=y;for(let k=0;k<=s;k++){const L=k/s*c+l,D=Math.cos(L),j=Math.sin(L);v.x=P*j,v.y=x*C,v.z=P*D,m.push(v.x,v.y,v.z),f.push(0,C,0),A.x=D*.5+.5,A.y=j*.5*C+.5,p.push(A.x,A.y),y++}for(let k=0;k<s;k++){const B=T+k,L=I+k;S===!0?h.push(L,L+1,B):h.push(L+1,L,B),E+=3}u.addGroup(d,E,S===!0?1:2),d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ja extends Sn{constructor(e=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,n,i,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new Ja(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oa extends bn{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};const r=e/2,o=n/2,l=Math.floor(i),c=Math.floor(s),u=l+1,h=c+1,m=e/l,f=n/c,p=[],y=[],_=[],x=[];for(let d=0;d<h;d++){const g=d*f-o;for(let M=0;M<u;M++){const S=M*m-r;y.push(S,-g,0),_.push(0,0,1),x.push(M/l),x.push(1-d/c)}}for(let d=0;d<c;d++)for(let g=0;g<l;g++){const M=g+u*d,S=g+u*(d+1),T=g+1+u*(d+1),A=g+1+u*d;p.push(M,S,A),p.push(S,T,A)}this.setIndex(p),this.setAttribute("position",new Ut(y,3)),this.setAttribute("normal",new Ut(_,3)),this.setAttribute("uv",new Ut(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.width,e.height,e.widthSegments,e.heightSegments)}}class up extends bn{constructor(e=.5,n=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const l=[],c=[],u=[],h=[];let m=e;const f=(n-e)/s,p=new $,y=new ht;for(let _=0;_<=s;_++){for(let x=0;x<=i;x++){const d=r+x/i*o;p.x=m*Math.cos(d),p.y=m*Math.sin(d),c.push(p.x,p.y,p.z),u.push(0,0,1),y.x=(p.x/n+1)/2,y.y=(p.y/n+1)/2,h.push(y.x,y.y)}m+=f}for(let _=0;_<s;_++){const x=_*(i+1);for(let d=0;d<i;d++){const g=d+x,M=g,S=g+i+1,T=g+i+2,A=g+1;l.push(M,S,A),l.push(S,T,A)}}this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new up(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Zs extends bn{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(o+l,Math.PI);let u=0;const h=[],m=new $,f=new $,p=[],y=[],_=[],x=[];for(let d=0;d<=i;d++){const g=[],M=d/i,S=o+M*l,T=e*Math.cos(S),A=Math.sqrt(e*e-T*T);let v=0;d===0&&o===0?v=.5/n:d===i&&c===Math.PI&&(v=-.5/n);for(let E=0;E<=n;E++){const P=E/n,C=s+P*r;m.x=-A*Math.cos(C),m.y=T,m.z=A*Math.sin(C),y.push(m.x,m.y,m.z),f.copy(m).normalize(),_.push(f.x,f.y,f.z),x.push(P+v,1-M),g.push(u++)}h.push(g)}for(let d=0;d<i;d++)for(let g=0;g<n;g++){const M=h[d][g+1],S=h[d][g],T=h[d+1][g],A=h[d+1][g+1];(d!==0||o>0)&&p.push(M,S,A),(d!==i-1||c<Math.PI)&&p.push(S,T,A)}this.setIndex(p),this.setAttribute("position",new Ut(y,3)),this.setAttribute("normal",new Ut(_,3)),this.setAttribute("uv",new Ut(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dc extends bn{constructor(e=1,n=.4,i=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},i=Math.floor(i),s=Math.floor(s);const c=[],u=[],h=[],m=[],f=new $,p=new $,y=new $;for(let _=0;_<=i;_++){const x=o+_/i*l;for(let d=0;d<=s;d++){const g=d/s*r;p.x=(e+n*Math.cos(x))*Math.cos(g),p.y=(e+n*Math.cos(x))*Math.sin(g),p.z=n*Math.sin(x),u.push(p.x,p.y,p.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),y.subVectors(p,f).normalize(),h.push(y.x,y.y,y.z),m.push(d/s),m.push(_/i)}}for(let _=1;_<=i;_++)for(let x=1;x<=s;x++){const d=(s+1)*_+x-1,g=(s+1)*(_-1)+x-1,M=(s+1)*(_-1)+x,S=(s+1)*_+x;c.push(d,g,S),c.push(g,M,S)}this.setIndex(c),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function la(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const s=t[n][i];if(vg(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(vg(s[0])){const r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function _n(t){const e={};for(let n=0;n<t.length;n++){const i=la(t[n]);for(const s in i)e[s]=i[s]}return e}function vg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function FM(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function ty(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const OM={clone:la,merge:_n};var zM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ar extends ha{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zM,this.fragmentShader=BM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=la(e.uniforms),this.uniformsGroups=FM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Gt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class jM extends ar{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tt extends ha{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xf,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ks,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class GM extends ha{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=QS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class HM extends ha{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class eu extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class VM extends eu{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const rd=new Bt,yg=new $,_g=new $;class dp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wo,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;yg.setFromMatrixPosition(e.matrixWorld),n.position.copy(yg),_g.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(_g),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,s){rd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(rd,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===Eo||e.reversedDepth?n.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),n.multiply(rd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Al=new $,Cl=new fa,Ei=new $;class ny extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Al,Cl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Cl,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Al,Cl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Cl,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const fs=new $,Sg=new ht,Mg=new ht;class jn extends ny{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Pc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Uu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pc*2*Math.atan(Math.tan(Uu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,n){return this.getViewBounds(e,Sg,Mg),n.subVectors(Mg,Sg)}setViewOffset(e,n,i,s,r,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Uu*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/u,s*=o.width/c,i*=o.height/u}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class WM extends dp{constructor(){super(new jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=Pc*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||n.far;(i!==n.fov||s!==n.aspect||r!==n.far)&&(n.fov=i,n.aspect=s,n.far=r,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class XM extends eu{constructor(e,n,i=0,s=Math.PI/3,r=0,o=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new WM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class qM extends dp{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class $M extends eu{constructor(e,n,i=0,s=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new qM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class iy extends ny{constructor(e=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,l=s+n,c=s-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class YM extends dp{constructor(){super(new iy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class KM extends eu{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new YM}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Cr=-90,Rr=1;class qf extends Qt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jn(Cr,Rr,e,n);s.layers=this.layers,this.add(s);const r=new jn(Cr,Rr,e,n);r.layers=this.layers,this.add(r);const o=new jn(Cr,Rr,e,n);o.layers=this.layers,this.add(o);const l=new jn(Cr,Rr,e,n);l.layers=this.layers,this.add(l);const c=new jn(Cr,Rr,e,n);c.layers=this.layers,this.add(c);const u=new jn(Cr,Rr,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,l,c]=n;for(const u of n)this.remove(u);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,l,c,u,h]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(m,f,p),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}}class QM extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Eg(t,e,n,i){const s=ZM(i);switch(n){case Ov:return t*e;case Bv:return t*e/s.components*s.byteLength;case tp:return t*e/s.components*s.byteLength;case rr:return t*e*2/s.components*s.byteLength;case np:return t*e*2/s.components*s.byteLength;case zv:return t*e*3/s.components*s.byteLength;case Ri:return t*e*4/s.components*s.byteLength;case ip:return t*e*4/s.components*s.byteLength;case Xl:case ql:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case $l:case Yl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xf:case yf:return Math.max(t,16)*Math.max(e,8)/4;case gf:case vf:return Math.max(t,8)*Math.max(e,8)/2;case _f:case Sf:case Ef:case wf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Mf:case bc:case Tf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case bf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Af:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Cf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Rf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Nf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Pf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Lf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case If:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Df:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case kf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Uf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Ff:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Of:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case zf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Bf:case jf:case Gf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Hf:case Vf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Ac:case Wf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function ZM(t){switch(t){case Gn:case Dv:return{byteLength:1,components:1};case Mo:case kv:case ki:return{byteLength:2,components:1};case Jh:case ep:return{byteLength:2,components:4};case Di:case Zh:case Ci:return{byteLength:4,components:1};case Uv:case Fv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kh}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sy(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function JM(t){const e=new WeakMap;function n(l,c){const u=l.array,h=l.usage,m=u.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function i(l,c,u){const h=c.array,m=c.updateRanges;if(t.bindBuffer(u,l),m.length===0)t.bufferSubData(u,0,h);else{m.sort((p,y)=>p.start-y.start);let f=0;for(let p=1;p<m.length;p++){const y=m[f],_=m[p];_.start<=y.start+y.count+1?y.count=Math.max(y.count,_.start+_.count-y.start):(++f,m[f]=_)}m.length=f+1;for(let p=0,y=m.length;p<y;p++){const _=m[p];t.bufferSubData(u,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:r,update:o}}var eE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tE=`#ifdef USE_ALPHAHASH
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
#endif`,nE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rE=`#ifdef USE_ALPHATEST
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
#endif`,oE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lE=`#ifdef USE_BATCHING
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
#endif`,uE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hE=`#ifdef USE_IRIDESCENCE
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
#endif`,pE=`#ifdef USE_BUMPMAP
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
#endif`,mE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_E=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,SE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ME=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,wE=`vec3 transformedNormal = objectNormal;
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
#endif`,TE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,AE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,CE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,RE="gl_FragColor = linearToOutputTexel( gl_FragColor );",NE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PE=`#ifdef USE_ENVMAP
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
#endif`,LE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,IE=`#ifdef USE_ENVMAP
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
#endif`,DE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kE=`#ifdef USE_ENVMAP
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
#endif`,UE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,FE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,OE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BE=`#ifdef USE_GRADIENTMAP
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
}`,jE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,GE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,WE=`#ifdef USE_ENVMAP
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
#endif`,XE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$E=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,YE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,KE=`PhysicalMaterial material;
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
}`,ZE=`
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
#endif`,JE=`#if defined( RE_IndirectDiffuse )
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
#endif`,e2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c2=`#if defined( USE_POINTS_UV )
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
#endif`,u2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h2=`#if defined( USE_MORPHCOLORS )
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
#endif`,p2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m2=`#ifdef USE_MORPHTARGETS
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
#endif`,g2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M2=`#ifdef USE_NORMALMAP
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
#endif`,E2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O2=`float getShadowMask() {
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
}`,z2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B2=`#ifdef USE_SKINNING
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
#endif`,j2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G2=`#ifdef USE_SKINNING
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
#endif`,H2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q2=`#ifdef USE_TRANSMISSION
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
#endif`,$2=`#ifdef USE_TRANSMISSION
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
#endif`,Y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const J2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ew=`uniform sampler2D t2D;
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
}`,tw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nw=`uniform float backgroundBlurriness;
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
}`,iw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rw=`#include <common>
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
}`,aw=`#if DEPTH_PACKING == 3200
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
}`,ow=`#define DISTANCE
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
}`,lw=`#define DISTANCE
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
}`,cw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dw=`uniform float scale;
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
}`,fw=`uniform vec3 diffuse;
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
}`,hw=`#include <common>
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
}`,pw=`uniform vec3 diffuse;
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
}`,mw=`#define LAMBERT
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
}`,gw=`#define LAMBERT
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
}`,xw=`#define MATCAP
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
}`,vw=`#define MATCAP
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
}`,yw=`#define NORMAL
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
}`,_w=`#define NORMAL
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
}`,Sw=`#define PHONG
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
}`,Mw=`#define PHONG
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
}`,Ew=`#define STANDARD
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
}`,ww=`#define STANDARD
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
}`,Tw=`#define TOON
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
}`,bw=`#define TOON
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
}`,Aw=`uniform float size;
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
}`,Cw=`uniform vec3 diffuse;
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
}`,Rw=`#include <common>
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
}`,Nw=`uniform vec3 color;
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
}`,Pw=`uniform float rotation;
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
}`,Lw=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:eE,alphahash_pars_fragment:tE,alphamap_fragment:nE,alphamap_pars_fragment:iE,alphatest_fragment:sE,alphatest_pars_fragment:rE,aomap_fragment:aE,aomap_pars_fragment:oE,batching_pars_vertex:lE,batching_vertex:cE,begin_vertex:uE,beginnormal_vertex:dE,bsdfs:fE,iridescence_fragment:hE,bumpmap_pars_fragment:pE,clipping_planes_fragment:mE,clipping_planes_pars_fragment:gE,clipping_planes_pars_vertex:xE,clipping_planes_vertex:vE,color_fragment:yE,color_pars_fragment:_E,color_pars_vertex:SE,color_vertex:ME,common:EE,defaultnormal_vertex:wE,displacementmap_pars_vertex:TE,displacementmap_vertex:bE,emissivemap_fragment:AE,emissivemap_pars_fragment:CE,colorspace_fragment:RE,colorspace_pars_fragment:NE,envmap_fragment:PE,envmap_common_pars_fragment:LE,envmap_pars_fragment:IE,envmap_pars_vertex:DE,envmap_physical_pars_fragment:WE,envmap_vertex:kE,fog_vertex:UE,fog_pars_vertex:FE,fog_fragment:OE,fog_pars_fragment:zE,gradientmap_pars_fragment:BE,lightmap_pars_fragment:jE,lights_lambert_fragment:GE,lights_lambert_pars_fragment:HE,lights_pars_begin:VE,lights_toon_fragment:XE,lights_toon_pars_fragment:qE,lights_phong_fragment:$E,lights_phong_pars_fragment:YE,lights_physical_fragment:KE,lights_physical_pars_fragment:QE,lights_fragment_begin:ZE,lights_fragment_maps:JE,lights_fragment_end:e2,lightprobes_pars_fragment:t2,logdepthbuf_fragment:n2,logdepthbuf_pars_fragment:i2,logdepthbuf_pars_vertex:s2,logdepthbuf_vertex:r2,map_fragment:a2,map_pars_fragment:o2,map_particle_fragment:l2,map_particle_pars_fragment:c2,metalnessmap_fragment:u2,metalnessmap_pars_fragment:d2,morphinstance_vertex:f2,morphcolor_vertex:h2,morphnormal_vertex:p2,morphtarget_pars_vertex:m2,morphtarget_vertex:g2,normal_fragment_begin:x2,normal_fragment_maps:v2,normal_pars_fragment:y2,normal_pars_vertex:_2,normal_vertex:S2,normalmap_pars_fragment:M2,clearcoat_normal_fragment_begin:E2,clearcoat_normal_fragment_maps:w2,clearcoat_pars_fragment:T2,iridescence_pars_fragment:b2,opaque_fragment:A2,packing:C2,premultiplied_alpha_fragment:R2,project_vertex:N2,dithering_fragment:P2,dithering_pars_fragment:L2,roughnessmap_fragment:I2,roughnessmap_pars_fragment:D2,shadowmap_pars_fragment:k2,shadowmap_pars_vertex:U2,shadowmap_vertex:F2,shadowmask_pars_fragment:O2,skinbase_vertex:z2,skinning_pars_vertex:B2,skinning_vertex:j2,skinnormal_vertex:G2,specularmap_fragment:H2,specularmap_pars_fragment:V2,tonemapping_fragment:W2,tonemapping_pars_fragment:X2,transmission_fragment:q2,transmission_pars_fragment:$2,uv_pars_fragment:Y2,uv_pars_vertex:K2,uv_vertex:Q2,worldpos_vertex:Z2,background_vert:J2,background_frag:ew,backgroundCube_vert:tw,backgroundCube_frag:nw,cube_vert:iw,cube_frag:sw,depth_vert:rw,depth_frag:aw,distance_vert:ow,distance_frag:lw,equirect_vert:cw,equirect_frag:uw,linedashed_vert:dw,linedashed_frag:fw,meshbasic_vert:hw,meshbasic_frag:pw,meshlambert_vert:mw,meshlambert_frag:gw,meshmatcap_vert:xw,meshmatcap_frag:vw,meshnormal_vert:yw,meshnormal_frag:_w,meshphong_vert:Sw,meshphong_frag:Mw,meshphysical_vert:Ew,meshphysical_frag:ww,meshtoon_vert:Tw,meshtoon_frag:bw,points_vert:Aw,points_frag:Cw,shadow_vert:Rw,shadow_frag:Nw,sprite_vert:Pw,sprite_frag:Lw},Ce={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},bi={basic:{uniforms:_n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:_n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:_n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:_n([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:_n([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new ft(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:_n([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:_n([Ce.points,Ce.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:_n([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:_n([Ce.common,Ce.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:_n([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:_n([Ce.sprite,Ce.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:_n([Ce.common,Ce.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:_n([Ce.lights,Ce.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};bi.physical={uniforms:_n([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Rl={r:0,b:0,g:0},Iw=new Bt,ry=new et;ry.set(-1,0,0,0,1,0,0,0,1);function Dw(t,e,n,i,s,r){const o=new ft(0);let l=s===!0?0:1,c,u,h=null,m=0,f=null;function p(g){let M=g.isScene===!0?g.background:null;if(M&&M.isTexture){const S=g.backgroundBlurriness>0;M=e.get(M,S)}return M}function y(g){let M=!1;const S=p(g);S===null?x(o,l):S&&S.isColor&&(x(S,1),M=!0);const T=t.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function _(g,M){const S=p(M);S&&S.isCubeTexture?(u===void 0&&(u=new Ge(new St(1,1,1),new ar({name:"BackgroundCubeMaterial",uniforms:la(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Iw.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ry),u.material.toneMapped=vt.getTransfer(S.colorSpace)!==Ct,(h!==S||m!==S.version||f!==t.toneMapping)&&(u.material.needsUpdate=!0,h=S,m=S.version,f=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ge(new oa(2,2),new ar({name:"BackgroundMaterial",uniforms:la(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=vt.getTransfer(S.colorSpace)!==Ct,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||m!==S.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,h=S,m=S.version,f=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function x(g,M){g.getRGB(Rl,ty(t)),n.buffers.color.setClear(Rl.r,Rl.g,Rl.b,M,r)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,M=1){o.set(g),l=M,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(o,l)},render:y,addToRenderList:_,dispose:d}}function kw(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function l(I,k,B,L,D){let j=!1;const F=m(I,L,B,k);r!==F&&(r=F,u(r.object)),j=p(I,L,B,D),j&&y(I,L,B,D),D!==null&&e.update(D,t.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,S(I,k,B,L),D!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return t.createVertexArray()}function u(I){return t.bindVertexArray(I)}function h(I){return t.deleteVertexArray(I)}function m(I,k,B,L){const D=L.wireframe===!0;let j=i[k.id];j===void 0&&(j={},i[k.id]=j);const F=I.isInstancedMesh===!0?I.id:0;let H=j[F];H===void 0&&(H={},j[F]=H);let G=H[B.id];G===void 0&&(G={},H[B.id]=G);let Y=G[D];return Y===void 0&&(Y=f(c()),G[D]=Y),Y}function f(I){const k=[],B=[],L=[];for(let D=0;D<n;D++)k[D]=0,B[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:L,object:I,attributes:{},index:null}}function p(I,k,B,L){const D=r.attributes,j=k.attributes;let F=0;const H=B.getAttributes();for(const G in H)if(H[G].location>=0){const ne=D[G];let fe=j[G];if(fe===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(fe=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(fe=I.instanceColor)),ne===void 0||ne.attribute!==fe||fe&&ne.data!==fe.data)return!0;F++}return r.attributesNum!==F||r.index!==L}function y(I,k,B,L){const D={},j=k.attributes;let F=0;const H=B.getAttributes();for(const G in H)if(H[G].location>=0){let ne=j[G];ne===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor));const fe={};fe.attribute=ne,ne&&ne.data&&(fe.data=ne.data),D[G]=fe,F++}r.attributes=D,r.attributesNum=F,r.index=L}function _(){const I=r.newAttributes;for(let k=0,B=I.length;k<B;k++)I[k]=0}function x(I){d(I,0)}function d(I,k){const B=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;B[I]=1,L[I]===0&&(t.enableVertexAttribArray(I),L[I]=1),D[I]!==k&&(t.vertexAttribDivisor(I,k),D[I]=k)}function g(){const I=r.newAttributes,k=r.enabledAttributes;for(let B=0,L=k.length;B<L;B++)k[B]!==I[B]&&(t.disableVertexAttribArray(B),k[B]=0)}function M(I,k,B,L,D,j,F){F===!0?t.vertexAttribIPointer(I,k,B,D,j):t.vertexAttribPointer(I,k,B,L,D,j)}function S(I,k,B,L){_();const D=L.attributes,j=B.getAttributes(),F=k.defaultAttributeValues;for(const H in j){const G=j[H];if(G.location>=0){let Y=D[H];if(Y===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),Y!==void 0){const ne=Y.normalized,fe=Y.itemSize,De=e.get(Y);if(De===void 0)continue;const te=De.buffer,ve=De.type,ye=De.bytesPerElement,Pe=ve===t.INT||ve===t.UNSIGNED_INT||Y.gpuType===Zh;if(Y.isInterleavedBufferAttribute){const pe=Y.data,He=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,At=Y.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ve=0;Ve<G.locationSize;Ve++)d(G.location+Ve,pe.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ve=0;Ve<G.locationSize;Ve++)x(G.location+Ve);t.bindBuffer(t.ARRAY_BUFFER,te);for(let Ve=0;Ve<G.locationSize;Ve++)M(G.location+Ve,fe/G.locationSize,ve,ne,He*ye,(At+fe/G.locationSize*Ve)*ye,Pe)}else{if(Y.isInstancedBufferAttribute){for(let pe=0;pe<G.locationSize;pe++)d(G.location+pe,Y.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let pe=0;pe<G.locationSize;pe++)x(G.location+pe);t.bindBuffer(t.ARRAY_BUFFER,te);for(let pe=0;pe<G.locationSize;pe++)M(G.location+pe,fe/G.locationSize,ve,ne,fe*ye,fe/G.locationSize*pe*ye,Pe)}}else if(F!==void 0){const ne=F[H];if(ne!==void 0)switch(ne.length){case 2:t.vertexAttrib2fv(G.location,ne);break;case 3:t.vertexAttrib3fv(G.location,ne);break;case 4:t.vertexAttrib4fv(G.location,ne);break;default:t.vertexAttrib1fv(G.location,ne)}}}}g()}function T(){P();for(const I in i){const k=i[I];for(const B in k){const L=k[B];for(const D in L){const j=L[D];for(const F in j)h(j[F].object),delete j[F];delete L[D]}}delete i[I]}}function A(I){if(i[I.id]===void 0)return;const k=i[I.id];for(const B in k){const L=k[B];for(const D in L){const j=L[D];for(const F in j)h(j[F].object),delete j[F];delete L[D]}}delete i[I.id]}function v(I){for(const k in i){const B=i[k];for(const L in B){const D=B[L];if(D[I.id]===void 0)continue;const j=D[I.id];for(const F in j)h(j[F].object),delete j[F];delete D[I.id]}}}function E(I){for(const k in i){const B=i[k],L=I.isInstancedMesh===!0?I.id:0,D=B[L];if(D!==void 0){for(const j in D){const F=D[j];for(const H in F)h(F[H].object),delete F[H];delete D[j]}delete B[L],Object.keys(B).length===0&&delete i[k]}}}function P(){C(),o=!0,r!==s&&(r=s,u(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:P,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:x,disableUnusedAttributes:g}}function Uw(t,e,n){let i;function s(c){i=c}function r(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function o(c,u,h){h!==0&&(t.drawArraysInstanced(i,c,u,h),n.update(u,i,h))}function l(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let p=0;p<h;p++)f+=u[p];n.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Fw(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ri&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){const E=v===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Gn&&v!==Ci&&!E&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const h=c(u);h!==u&&(Qe("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const m=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&m===!1;n.reversedDepthBuffer===!0&&m===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&m===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:S,maxSamples:T,samples:A}}function Ow(t){const e=this;let n=null,i=0,s=!1,r=!1;const o=new ms,l=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){const p=m.length!==0||f||i!==0||s;return s=f,i=m.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){n=h(m,f,0)},this.setState=function(m,f,p){const y=m.clippingPlanes,_=m.clipIntersection,x=m.clipShadows,d=t.get(m);if(!s||y===null||y.length===0||r&&!x)r?h(null):u();else{const g=r?0:i,M=g*4;let S=d.clippingState||null;c.value=S,S=h(y,f,M,p);for(let T=0;T!==M;++T)S[T]=n[T];d.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function u(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(m,f,p,y){const _=m!==null?m.length:0;let x=null;if(_!==0){if(x=c.value,y!==!0||x===null){const d=p+_*4,g=f.matrixWorldInverse;l.getNormalMatrix(g),(x===null||x.length<d)&&(x=new Float32Array(d));for(let M=0,S=p;M!==_;++M,S+=4)o.copy(m[M]).applyMatrix4(g,l),o.normal.toArray(x,S),x[S+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}class fp extends Li{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zv(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new St(5,5,5),r=new ar({name:"CubemapFromEquirect",uniforms:la(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:Yr});r.uniforms.tEquirect.value=n;const o=new Ge(s,r),l=n.minFilter;return n.minFilter===Ss&&(n.minFilter=In),new qf(1,10,this).update(e,o),n.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,s);e.setRenderTarget(r)}}const wg=256,zw=3,Bw=20,ay=256,oy=16,jw=3,Gw=new $,Hw=new ft;class kc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qf(1,10,null),this._boxMesh=new Ge(new St(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){const{size:o=256,position:l=Gw}=r,c=this._renderer;this._setSize(o);const u=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const m=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,y=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Hw));const x=new qf(i,s,h);return x.position.copy(l),x.update(c,e),c.autoClear=m,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=y,e.background=_,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ag(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(wg,dM(e))}_fromTexture(e,n){e.mapping===sa||e.mapping===_o?this._setSize(e.image.length===0?wg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Tg(e,!1,!1),i=Math.log2(e)-zw;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Tg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===sa||e.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ag()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vw(),this._integrationMaterial=Ww());const n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/oy);for(let o=0;o<=i;o++){const l=kc.lodToRoughness(o,i);if(o>i-jw)r.roughness.value=l,this._renderCube(e,o,this._integrationMaterial);else{const c=l>0?Math.log2(n)+.5*Math.log2(6/(ay*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=Xw());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function Tg(t,e,n){return new fp(t,{minFilter:Ss,generateMipmaps:e,type:ki,colorSpace:Cc,depthBuffer:n})}function Lo(t,e,n){return new ar({name:t,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:n,side:Fn,blending:Yr,depthTest:!1,depthWrite:!1})}function Vw(){return Lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ay}u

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
	`)}function Ww(){return Lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:oy}},`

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
	`)}function Xw(){return Lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bw}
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
	`)}function bg(){return Lo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ag(){return Lo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qw(t){let e=new WeakMap,n=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===Lu||p===Iu)if(e.has(f)){const y=e.get(f).texture;return l(y,f.mapping)}else{const y=f.image;if(y&&y.height>0){const _=new fp(y.height);return _.fromEquirectangularTexture(t,f),e.set(f,_),f.addEventListener("dispose",u),l(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,y=p===Lu||p===Iu,_=p===sa||p===_o;if(y||_){let x=n.get(f);const d=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new kc(t)),x=y?i.fromEquirectangular(f,x):i.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,n.set(f,x),x.texture;if(x!==void 0)return x.texture;{const g=f.image;return y&&g&&g.height>0||_&&g&&c(g)?(i===null&&(i=new kc(t)),x=y?i.fromEquirectangular(f):i.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,n.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function l(f,p){return p===Lu?f.mapping=sa:p===Iu&&(f.mapping=_o),f}function c(f){let p=0;const y=6;for(let _=0;_<y;_++)f[_]!==void 0&&p++;return p===y}function u(f){const p=f.target;p.removeEventListener("dispose",u);const y=e.get(p);y!==void 0&&(e.delete(p),y.dispose())}function h(f){const p=f.target;p.removeEventListener("dispose",h);const y=n.get(p);y!==void 0&&(n.delete(p),y.dispose())}function m(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function $w(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&Kl("WebGLRenderer: "+i+" extension not supported."),s}}}function Yw(t,e,n,i){const s={},r=new WeakMap,o=new FinalizationRegistry(y=>delete s[y]);function l(y){c(y.target)}function c(y){y.index!==null&&e.remove(y.index);for(const x in y.attributes)e.remove(y.attributes[x]);y.removeEventListener("dispose",l),delete s[y.id],o.unregister(y);const _=r.get(y);_&&(e.remove(_),r.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function u(y,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),n.memory.geometries++),_}function h(y){const _=y.attributes;for(const x in _)e.update(_[x],t.ARRAY_BUFFER)}function m(y){const _=y.index,x=y.attributes.position;let d=0;if(x===void 0)return;const g=_!==null?_.array.length:x.array.length/3-1,M=x.count>=65535?Yv:$v,S=new M(Math.ceil(g/3)*6,1),T=S.array;if(_!==null){const v=_.array;d=_.version;for(let E=0,P=0;E<g;E+=3){const C=v[E+0],I=v[E+1],k=v[E+2];T[P++]=C,T[P++]=I,T[P++]=I,T[P++]=k,T[P++]=k,T[P++]=C}}else{d=x.version;for(let v=0,E=0;v<g;v+=3){const P=v+0,C=v+1,I=v+2;T[E++]=P,T[E++]=C,T[E++]=C,T[E++]=I,T[E++]=I,T[E++]=P}}S.version=d;const A=r.get(y);A&&e.remove(A),r.set(y,S)}function f(y){const _=r.get(y);if(_){const x=y.index;x!==null&&_.version<x.version&&m(y)}else m(y);return r.get(y)}function p(){for(const y in s){const _=s[y].deref();_!==void 0&&c(_)}}return{get:u,update:h,getWireframeAttribute:f,dispose:p}}function Kw(t,e,n){let i;function s(m){i=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function c(m,f){t.drawElements(i,f,r,m*o),n.update(f,i,1)}function u(m,f,p){p!==0&&(t.drawElementsInstanced(i,f,r,m*o,p),n.update(f,i,p))}function h(m,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,m,0,p);let _=0;for(let x=0;x<p;x++)_+=f[x];n.update(_,i,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=h}function Qw(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=l*(r/3);break;case t.LINES:n.lines+=l*(r/2);break;case t.LINE_STRIP:n.lines+=l*(r-1);break;case t.LINE_LOOP:n.lines+=l*r;break;case t.POINTS:n.points+=l*r;break;default:wt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Zw(t,e,n){const i=new WeakMap,s=new Gt;function r(o,l,c){const u=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=h!==void 0?h.length:0;let f=i.get(l);if(f===void 0||f.count!==m){let C=function(){E.dispose(),i.delete(l),l.removeEventListener("dispose",C)};var p=C;f!==void 0&&f.texture.dispose();const y=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let S=0;y===!0&&(S=1),_===!0&&(S=2),x===!0&&(S=3);let T=l.attributes.position.count*S,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const v=new Float32Array(T*A*4*m),E=new Wv(v,T,A,m);E.type=Ci,E.needsUpdate=!0;const P=S*4;for(let I=0;I<m;I++){const k=d[I],B=g[I],L=M[I],D=T*A*4*I;for(let j=0;j<k.count;j++){const F=j*P;y===!0&&(s.fromBufferAttribute(k,j),v[D+F+0]=s.x,v[D+F+1]=s.y,v[D+F+2]=s.z,v[D+F+3]=0),_===!0&&(s.fromBufferAttribute(B,j),v[D+F+4]=s.x,v[D+F+5]=s.y,v[D+F+6]=s.z,v[D+F+7]=0),x===!0&&(s.fromBufferAttribute(L,j),v[D+F+8]=s.x,v[D+F+9]=s.y,v[D+F+10]=s.z,v[D+F+11]=L.itemSize===4?s.w:1)}}f={count:m,texture:E,size:new ht(T,A)},i.set(l,f),l.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let y=0;for(let x=0;x<u.length;x++)y+=u[x];const _=l.morphTargetsRelative?1:1-y;c.getUniforms().setValue(t,"morphTargetBaseInfluence",_),c.getUniforms().setValue(t,"morphTargetInfluences",u)}c.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:r}}function Jw(t,e,n,i,s){let r=new WeakMap;function o(u){const h=s.render.frame,m=u.geometry,f=e.get(u,m);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==h&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){const p=u.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function l(){r=new WeakMap}function c(u){const h=u.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:l}}const eT={[Av]:"LINEAR_TONE_MAPPING",[Cv]:"REINHARD_TONE_MAPPING",[Rv]:"CINEON_TONE_MAPPING",[Qh]:"ACES_FILMIC_TONE_MAPPING",[Pv]:"AGX_TONE_MAPPING",[Lv]:"NEUTRAL_TONE_MAPPING",[Nv]:"CUSTOM_TONE_MAPPING"};function tT(t,e,n,i,s,r){const o=new Li(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,u=null;const h=new bn;h.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ut([0,2,0,0,2,0],2));const m=new jM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ge(h,m),p=new iy(-1,1,1,-1,0,1);let y=null,_=null,x=!1,d,g=null,M=[],S=!1;this.setSize=function(T,A){o.setSize(T,A),l!==null&&l.setSize(T,A),c!==null&&c.setSize(T,A);for(let v=0;v<M.length;v++){const E=M[v];E.setSize&&E.setSize(T,A)}},this.setEffects=function(T){M=T,S=M.length>0&&M[0].isRenderPass===!0;const A=o.width,v=o.height;M.length>0&&l===null&&(l=new Li(A,v,{type:ki,depthBuffer:!1,stencilBuffer:!1}),c=new Li(A,v,{type:ki,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&M.some(P=>P.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&u===null&&(u=new aa(A,v),r===!0&&(u.format=Ms,u.type=ra)),o.dispose(),o.depthTexture=E?u:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let P=0;P<M.length;P++){const C=M[P];C.setSize&&C.setSize(A,v),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(T,A){if(x||T.toneMapping===Ki&&M.length===0)return!1;if(g=A,A!==null){const v=A.width,E=A.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return S===!1&&T.setRenderTarget(o),d=T.toneMapping,T.toneMapping=Ki,!0},this.hasRenderPass=function(){return S},this.end=function(T,A){T.toneMapping=d,x=!0;let v=o,E=l;for(let P=0;P<M.length;P++){const C=M[P];C.enabled!==!1&&(C.render(T,E,v,A),C.needsSwap!==!1&&(v=E,E=E===l?c:l))}if(y!==T.outputColorSpace||_!==T.toneMapping){y=T.outputColorSpace,_=T.toneMapping,m.defines={},vt.getTransfer(y)===Ct&&(m.defines.SRGB_TRANSFER="");const P=eT[_];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(g),T.render(f,p),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}const ly=new vn,cy=new aa(1,1),uy=new Jv(1),dy=new Wv,fy=new yM,hy=new Zv,Cg=[],Rg=[],Ng=new Float32Array(16),Pg=new Float32Array(9),Lg=new Float32Array(4);function pa(t,e,n){const i=t[0];if(i<=0||i>0)return t;const s=e*n;let r=Cg[s];if(r===void 0&&(r=new Float32Array(s),Cg[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=n,t[o].toArray(r,l)}return r}function tn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function nn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function tu(t,e){let n=Rg[e];n===void 0&&(n=new Int32Array(e),Rg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function nT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function iT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;t.uniform2fv(this.addr,e),nn(n,e)}}function sT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(tn(n,e))return;t.uniform3fv(this.addr,e),nn(n,e)}}function rT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;t.uniform4fv(this.addr,e),nn(n,e)}}function aT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(tn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,i))return;Lg.set(i),t.uniformMatrix2fv(this.addr,!1,Lg),nn(n,i)}}function oT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(tn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,i))return;Pg.set(i),t.uniformMatrix3fv(this.addr,!1,Pg),nn(n,i)}}function lT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(tn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,i))return;Ng.set(i),t.uniformMatrix4fv(this.addr,!1,Ng),nn(n,i)}}function cT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function uT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;t.uniform2iv(this.addr,e),nn(n,e)}}function dT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(tn(n,e))return;t.uniform3iv(this.addr,e),nn(n,e)}}function fT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;t.uniform4iv(this.addr,e),nn(n,e)}}function hT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function pT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;t.uniform2uiv(this.addr,e),nn(n,e)}}function mT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(tn(n,e))return;t.uniform3uiv(this.addr,e),nn(n,e)}}function gT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;t.uniform4uiv(this.addr,e),nn(n,e)}}function nu(t){return t.version===0&&(t.compareFunction=Hv,t.needsUpdate=!0),t}function xT(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?r=nu(cy):r=ly,n.setTexture2D(e||r,s)}function vT(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||fy,s)}function yT(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_CUBE_SHADOW?r=nu(uy):r=hy,n.setTextureCube(e||r,s)}function _T(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||dy,s)}function ST(t){switch(t){case 5126:return nT;case 35664:return iT;case 35665:return sT;case 35666:return rT;case 35674:return aT;case 35675:return oT;case 35676:return lT;case 5124:case 35670:return cT;case 35667:case 35671:return uT;case 35668:case 35672:return dT;case 35669:case 35673:return fT;case 5125:return hT;case 36294:return pT;case 36295:return mT;case 36296:return gT;case 35678:case 36198:case 36298:case 36306:case 35682:return xT;case 35679:case 36299:case 36307:return vT;case 35680:case 36300:case 36308:case 36293:return yT;case 36289:case 36303:case 36311:case 36292:return _T}}function MT(t,e){t.uniform1fv(this.addr,e)}function ET(t,e){const n=pa(e,this.size,2);t.uniform2fv(this.addr,n)}function wT(t,e){const n=pa(e,this.size,3);t.uniform3fv(this.addr,n)}function TT(t,e){const n=pa(e,this.size,4);t.uniform4fv(this.addr,n)}function bT(t,e){const n=pa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function AT(t,e){const n=pa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function CT(t,e){const n=pa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function RT(t,e){t.uniform1iv(this.addr,e)}function NT(t,e){t.uniform2iv(this.addr,e)}function PT(t,e){t.uniform3iv(this.addr,e)}function LT(t,e){t.uniform4iv(this.addr,e)}function IT(t,e){t.uniform1uiv(this.addr,e)}function DT(t,e){t.uniform2uiv(this.addr,e)}function kT(t,e){t.uniform3uiv(this.addr,e)}function UT(t,e){t.uniform4uiv(this.addr,e)}function FT(t,e,n){const i=this.cache,s=e.length,r=tu(n,s);tn(i,r)||(t.uniform1iv(this.addr,r),nn(i,r));let o;this.type===t.SAMPLER_2D_SHADOW?o=nu(cy):o=ly;for(let l=0;l!==s;++l)n.setTexture2D(e[l]||o,r[l])}function OT(t,e,n){const i=this.cache,s=e.length,r=tu(n,s);tn(i,r)||(t.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)n.setTexture3D(e[o]||fy,r[o])}function zT(t,e,n){const i=this.cache,s=e.length,r=tu(n,s);tn(i,r)||(t.uniform1iv(this.addr,r),nn(i,r));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=nu(uy):o=hy;for(let l=0;l!==s;++l)n.setTextureCube(e[l]||o,r[l])}function BT(t,e,n){const i=this.cache,s=e.length,r=tu(n,s);tn(i,r)||(t.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||dy,r[o])}function jT(t){switch(t){case 5126:return MT;case 35664:return ET;case 35665:return wT;case 35666:return TT;case 35674:return bT;case 35675:return AT;case 35676:return CT;case 5124:case 35670:return RT;case 35667:case 35671:return NT;case 35668:case 35672:return PT;case 35669:case 35673:return LT;case 5125:return IT;case 36294:return DT;case 36295:return kT;case 36296:return UT;case 35678:case 36198:case 36298:case 36306:case 35682:return FT;case 35679:case 36299:case 36307:return OT;case 35680:case 36300:case 36308:case 36293:return zT;case 36289:case 36303:case 36311:case 36292:return BT}}class GT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=ST(n.type)}}class HT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=jT(n.type)}}class VT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const l=s[r];l.setValue(e,n[l.id],i)}}}const ad=/(\w+)(\])?(\[|\.)?/g;function Ig(t,e){t.seq.push(e),t.map[e.id]=e}function WT(t,e,n){const i=t.name,s=i.length;for(ad.lastIndex=0;;){const r=ad.exec(i),o=ad.lastIndex;let l=r[1];const c=r[2]==="]",u=r[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===s){Ig(n,u===void 0?new GT(l,t,e):new HT(l,t,e));break}else{let m=n.map[l];m===void 0&&(m=new VT(l),Ig(n,m)),n=m}}}class Ql{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const l=e.getActiveUniform(n,o),c=e.getUniformLocation(n,l.name);WT(l,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){const s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,o=n.length;r!==o;++r){const l=n[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,n){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in n&&i.push(o)}return i}}function Dg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const XT=37297;let qT=0;function $T(t,e){const n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){const l=o+1;i.push(`${l===e?">":" "} ${l}: ${n[o]}`)}return i.join(`
`)}const kg=new et;function YT(t){vt._getMatrix(kg,vt.workingColorSpace,t);const e=`mat3( ${kg.elements.map(n=>n.toFixed(4))} )`;switch(vt.getTransfer(t)){case Rc:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ug(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const l=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+$T(t.getShaderSource(e),l)}else return r}function KT(t,e){const n=YT(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const QT={[Av]:"Linear",[Cv]:"Reinhard",[Rv]:"Cineon",[Qh]:"ACESFilmic",[Pv]:"AgX",[Lv]:"Neutral",[Nv]:"Custom"};function ZT(t,e){const n=QT[e];return n===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Nl=new $;function JT(){vt.getLuminanceCoefficients(Nl);const t=Nl.x.toFixed(4),e=Nl.y.toFixed(4),n=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function tb(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function nb(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=t.getActiveAttrib(e,s),o=r.name;let l=1;r.type===t.FLOAT_MAT2&&(l=2),r.type===t.FLOAT_MAT3&&(l=3),r.type===t.FLOAT_MAT4&&(l=4),n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:l}}return n}function Ga(t){return t!==""}function Fg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Og(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function $f(t){return t.replace(ib,sb)}function sb(t,e){const n=rt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $f(n)}const rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zg(t){return t.replace(rb,ab)}function ab(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const ob={[Wl]:"SHADOWMAP_TYPE_PCF",[Ba]:"SHADOWMAP_TYPE_VSM"};function lb(t){return ob[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const cb={[_o]:"ENVMAP_MODE_REFRACTION"};function ub(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":cb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const db={[bv]:"ENVMAP_BLENDING_MULTIPLY",[$S]:"ENVMAP_BLENDING_MIX",[YS]:"ENVMAP_BLENDING_ADD"};function fb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":db[t.combine]||"ENVMAP_BLENDING_NONE"}function hb(t,e,n,i){const s=t.getContext(),r=n.defines;let o=n.vertexShader,l=n.fragmentShader;const c=lb(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ub(n),m=fb(n),f=eb(n),p=tb(r),y=s.createProgram();let _,x,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Ga).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Ga).join(`
`),x.length>0&&(x+=`
`)):(_=[Bg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),x=[Bg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+m:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ki?"#define TONE_MAPPING":"",n.toneMapping!==Ki?rt.tonemapping_pars_fragment:"",n.toneMapping!==Ki?ZT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,KT("linearToOutputTexel",n.outputColorSpace),JT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ga).join(`
`)),o=$f(o),o=Fg(o,n),o=Og(o,n),l=$f(l),l=Fg(l,n),l=Og(l,n),o=zg(o),l=zg(l),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",n.glslVersion===Qm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Qm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const g=d+_+o,M=d+x+l,S=Dg(s,s.VERTEX_SHADER,g),T=Dg(s,s.FRAGMENT_SHADER,M);s.attachShader(y,S),s.attachShader(y,T),n.index0AttributeName!==void 0?s.bindAttribLocation(y,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(C){if(t.debug.checkShaderErrors){const I=s.getProgramInfoLog(y)||"",k=s.getShaderInfoLog(S)||"",B=s.getShaderInfoLog(T)||"",L=I.trim(),D=k.trim(),j=B.trim();let F=!0,H=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,y,S,T);else{const G=Ug(s,S,"vertex"),Y=Ug(s,T,"fragment");wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+G+`
`+Y)}else L!==""?Qe("WebGLProgram: Program Info Log:",L):(D===""||j==="")&&(H=!1);H&&(C.diagnostics={runnable:F,programLog:L,vertexShader:{log:D,prefix:_},fragmentShader:{log:j,prefix:x}})}s.deleteShader(S),s.deleteShader(T),v=new Ql(s,y),E=nb(s,y)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(y,XT)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=qT++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=T,this}let pb=0;class mb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new gb(e),n.set(e,i)),i}}class gb{constructor(e){this.id=pb++,this.code=e,this.usedTimes=0}}function xb(t){return t===rr||t===bc||t===Ac}function vb(t,e,n,i,s,r){const o=new Xv,l=new mb,c=new Set,u=[],h=new Map,m=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function y(v,E,P,C,I,k){const B=C.fog,L=I.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=e.get(v.envMap||D,j),H=f[v.type];let G=i.precision;v.precision!==null&&(G=i.getMaxPrecision(v.precision),G!==v.precision&&Qe("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));const Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ne=Y!==void 0?Y.length:0;let fe=0;L.morphAttributes.position!==void 0&&(fe=1),L.morphAttributes.normal!==void 0&&(fe=2),L.morphAttributes.color!==void 0&&(fe=3);let De,te,ve,ye;if(H){const we=bi[H];De=we.vertexShader,te=we.fragmentShader}else{De=v.vertexShader,te=v.fragmentShader;const we=l.getVertexShaderStage(v),_t=l.getFragmentShaderStage(v);l.update(v,we,_t),ve=we.id,ye=_t.id}const Pe=t.getRenderTarget(),pe=t.state.buffers.depth.getReversed(),He=I.isInstancedMesh===!0,At=I.isBatchedMesh===!0,Ve=!!v.map,nt=!!v.matcap,ot=!!F,J=ot&&F.isPMREMTexture===!0,_e=!!v.aoMap,me=!!v.lightMap,Be=!!v.bumpMap&&v.wireframe===!1,Ye=!!v.normalMap,ke=!!v.displacementMap,je=!!v.emissiveMap,Et=!!v.metalnessMap,Ft=!!v.roughnessMap,sn=v.anisotropy>0,z=v.clearcoat>0,We=v.diffuseRoughness>0,mt=v.dispersion>0,xt=v.retroreflectivity>0,Z=v.iridescence>0,Le=v.sheen>0,Ee=v.transmission>0,Ne=sn&&!!v.anisotropyMap,R=z&&!!v.clearcoatMap,w=z&&!!v.clearcoatNormalMap,W=z&&!!v.clearcoatRoughnessMap,oe=We&&!!v.diffuseRoughnessMap,se=Z&&!!v.iridescenceMap,ge=Z&&!!v.iridescenceThicknessMap,he=Le&&!!v.sheenColorMap,ie=Le&&!!v.sheenRoughnessMap,re=!!v.specularMap,U=!!v.specularColorMap,N=!!v.specularIntensityMap,K=Ee&&!!v.transmissionMap,V=Ee&&!!v.thicknessMap,ce=!!v.gradientMap,ue=!!v.alphaMap,de=v.alphaTest>0,Ue=!!v.alphaHash,qe=!!v.extensions;let ae=Ki;v.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ae=t.toneMapping);const Te=J?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ze={shaderID:H,shaderType:v.type,shaderName:v.name,vertexShader:De,fragmentShader:te,defines:v.defines,customVertexShaderID:ve,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:At,batchingColor:At&&I._colorsTexture!==null,instancing:He,instancingColor:He&&I.instanceColor!==null,instancingMorph:He&&I.morphTexture!==null,outputColorSpace:Pe===null?t.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ve,matcap:nt,envMap:ot,envMapMode:ot&&F.mapping,envMapPMREM:J,envMapMaxLod:J?Te.length-1:null,envMapSize:J?Te[0].width:null,aoMap:_e,lightMap:me,bumpMap:Be,normalMap:Ye,displacementMap:ke,emissiveMap:je,normalMapObjectSpace:Ye&&v.normalMapType===ZS,normalMapTangentSpace:Ye&&v.normalMapType===Xf,packedNormalMap:Ye&&v.normalMapType===Xf&&xb(v.normalMap.format),metalnessMap:Et,roughnessMap:Ft,anisotropy:sn,anisotropyMap:Ne,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:We,diffuseRoughnessMap:oe,dispersion:mt,retroreflection:xt,iridescence:Z,iridescenceMap:se,iridescenceThicknessMap:ge,sheen:Le,sheenColorMap:he,sheenRoughnessMap:ie,specularMap:re,specularColorMap:U,specularIntensityMap:N,transmission:Ee,transmissionMap:K,thicknessMap:V,gradientMap:ce,opaque:v.transparent===!1&&v.blending===Za&&v.alphaToCoverage===!1,alphaMap:ue,alphaTest:de,alphaHash:Ue,combine:v.combine,mapUv:Ve&&p(v.map.channel),aoMapUv:_e&&p(v.aoMap.channel),lightMapUv:me&&p(v.lightMap.channel),bumpMapUv:Be&&p(v.bumpMap.channel),normalMapUv:Ye&&p(v.normalMap.channel),displacementMapUv:ke&&p(v.displacementMap.channel),emissiveMapUv:je&&p(v.emissiveMap.channel),metalnessMapUv:Et&&p(v.metalnessMap.channel),roughnessMapUv:Ft&&p(v.roughnessMap.channel),anisotropyMapUv:Ne&&p(v.anisotropyMap.channel),clearcoatMapUv:R&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:se&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(v.sheenRoughnessMap.channel),specularMapUv:re&&p(v.specularMap.channel),specularColorMapUv:U&&p(v.specularColorMap.channel),specularIntensityMapUv:N&&p(v.specularIntensityMap.channel),transmissionMapUv:K&&p(v.transmissionMap.channel),thicknessMapUv:V&&p(v.thicknessMap.channel),alphaMapUv:ue&&p(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ye||sn),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ve||ue),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Ye===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:pe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:fe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ve&&v.map.isVideoTexture===!0&&vt.getTransfer(v.map.colorSpace)===Ct,decodeVideoTextureEmissive:je&&v.emissiveMap.isVideoTexture===!0&&vt.getTransfer(v.emissiveMap.colorSpace)===Ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===hi,flipSided:v.side===Fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qe&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&v.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ze.vertexUv1s=c.has(1),Ze.vertexUv2s=c.has(2),Ze.vertexUv3s=c.has(3),c.clear(),Ze}function _(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)E.push(P),E.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(x(E,v),d(E,v),E.push(t.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function x(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function d(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function g(v){const E=f[v.type];let P;if(E){const C=bi[E];P=OM.clone(C.uniforms)}else P=v.uniforms;return P}function M(v,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new hb(t,E,v,s),u.push(P),h.set(E,P)),P}function S(v){if(--v.usedTimes===0){const E=u.indexOf(v);u[E]=u[u.length-1],u.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){l.remove(v)}function A(){l.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:g,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:A}}function yb(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let l=t.get(o);return l===void 0&&(l={},t.set(o,l)),l}function i(o){t.delete(o)}function s(o,l,c){t.get(o)[l]=c}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function _b(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function jg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Gg(){const t=[];let e=0;const n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,y,_,x,d){let g=t[e];return g===void 0?(g={id:f.id,object:f,geometry:p,material:y,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:x,group:d},t[e]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=y,g.materialVariant=o(f),g.groupOrder=_,g.renderOrder=f.renderOrder,g.z=x,g.group=d),e++,g}function c(f,p,y,_,x,d,g){g.reversedDepth===!0&&(x=-x);const M=l(f,p,y,_,x,d);y.transmission>0?i.push(M):y.transparent===!0?s.push(M):n.push(M)}function u(f,p,y,_,x,d){const g=l(f,p,y,_,x,d);y.transmission>0?i.unshift(g):y.transparent===!0?s.unshift(g):n.unshift(g)}function h(f,p){n.length>1&&n.sort(f||_b),i.length>1&&i.sort(p||jg),s.length>1&&s.sort(p||jg)}function m(){for(let f=e,p=t.length;f<p;f++){const y=t[f];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:c,unshift:u,finish:m,sort:h}}function Sb(){let t=new WeakMap;function e(i,s){const r=t.get(i);let o;return r===void 0?(o=new Gg,t.set(i,[o])):s>=r.length?(o=new Gg,r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Mb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new $,color:new ft};break;case"SpotLight":n={position:new $,direction:new $,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new $,color:new ft,distance:0,decay:0};break;case"HemisphereLight":n={direction:new $,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":n={color:new ft,position:new $,halfWidth:new $,halfHeight:new $};break}return t[e.id]=n,n}}}function Eb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let wb=0;function Tb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function bb(t){const e=new Mb,n=Eb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new $);const s=new $,r=new Bt,o=new Bt;function l(u){let h=0,m=0,f=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,y=0,_=0,x=0,d=0,g=0,M=0,S=0,T=0,A=0,v=0,E=0,P=0,C=0;u.sort(Tb);for(let k=0,B=u.length;k<B;k++){const L=u[k],D=L.color,j=L.intensity,F=L.distance;let H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===rr?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=D.r*j,m+=D.g*j,f+=D.b*j;else if(L.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(L.sh.coefficients[G],j);C++}else if(L.isSunLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,ne=n.get(L);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[y]=ne,i.sunShadowMap[y]=H;const fe=Y.getViewportCount();for(let De=0;De<fe;De++)i.sunShadowMatrix[_+De]=Y.getMatrix(De),i.sunShadowCascade[_+De]=Y._cascadeData[De];_+=fe,y++}i.sun[p]=G,p++}else if(L.isDirectionalLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,ne=n.get(L);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,i.directionalShadow[x]=ne,i.directionalShadowMap[x]=H,i.directionalShadowMatrix[x]=L.shadow.matrix,T++}i.directional[x]=G,x++}else if(L.isSpotLight){const G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(D).multiplyScalar(j),G.distance=F,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,i.spot[g]=G;const Y=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,Y.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[g]=Y.matrix,L.castShadow){const ne=n.get(L);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,i.spotShadow[g]=ne,i.spotShadowMap[g]=H,v++}g++}else if(L.isRectAreaLight){const G=e.get(L);G.color.copy(D).multiplyScalar(j),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=G,M++}else if(L.isPointLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const Y=L.shadow,ne=n.get(L);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,ne.shadowCameraNear=Y.camera.near,ne.shadowCameraFar=Y.camera.far,i.pointShadow[d]=ne,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=L.shadow.matrix,A++}i.point[d]=G,d++}else if(L.isHemisphereLight){const G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(j),G.groundColor.copy(L.groundColor).multiplyScalar(j),i.hemi[S]=G,S++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=f;const I=i.hash;(I.sunLength!==p||I.directionalLength!==x||I.pointLength!==d||I.spotLength!==g||I.rectAreaLength!==M||I.hemiLength!==S||I.numSunShadows!==y||I.numDirectionalShadows!==T||I.numPointShadows!==A||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=x,i.spot.length=g,i.rectArea.length=M,i.point.length=d,i.hemi.length=S,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,I.sunLength=p,I.directionalLength=x,I.pointLength=d,I.spotLength=g,I.rectAreaLength=M,I.hemiLength=S,I.numSunShadows=y,I.numDirectionalShadows=T,I.numPointShadows=A,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=C,i.version=wb++)}function c(u,h){let m=0,f=0,p=0,y=0,_=0,x=0;const d=h.matrixWorldInverse;for(let g=0,M=u.length;g<M;g++){const S=u[g];if(S.isSunLight){const T=i.sun[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(d),m++}else if(S.isDirectionalLight){const T=i.directional[f];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),f++}else if(S.isSpotLight){const T=i.spot[y];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),y++}else if(S.isRectAreaLight){const T=i.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(d),o.identity(),r.copy(S.matrixWorld),r.premultiply(d),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const T=i.point[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){const T=i.hemi[x];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(d),x++}}}return{setup:l,setupView:c,state:i}}function Hg(t){const e=new bb(t),n=[],i=[],s=[];function r(m){h.camera=m,n.length=0,i.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):n.push(m)}function l(m){i.push(m)}function c(){e.setup(n),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function u(m){e.setupView(n,m)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function Ab(t){let e=new WeakMap;function n(s,r=0){const o=e.get(s);let l;return o===void 0?(l=new Hg(t),e.set(s,[l])):r>=o.length?(l=new Hg(t),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:n,dispose:i}}const Cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rb=`uniform sampler2D shadow_pass;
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
}`,Nb=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],Pb=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Vg=new Bt,Da=new $,od=new $;function Lb(t,e,n){let i=new wo;const s=new ht,r=new ht,o=new Gt,l=new GM,c=new HM,u={},h=n.maxTextureSize,m={[sr]:Fn,[Fn]:sr,[hi]:hi},f=new ar({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Cb,fragmentShader:Rb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const y=new bn;y.setAttribute("position",new Qs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ge(y,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wl;let d=this.type;this.render=function(A,v,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===Ev&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wl);const P=t.getRenderTarget(),C=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),k=t.state;k.setBlending(Yr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const B=d!==this.type;B&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=A.length;L<D;L++){const j=A[L],F=j.shadow;if(F===void 0){Qe("WebGLShadowMap:",j,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const H=F.getFrameExtents();s.multiply(H),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,F.mapSize.y=r.y));const G=t.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||B===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ba){if(j.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Li(s.x,s.y,{format:rr,type:ki,minFilter:In,magFilter:In,generateMipmaps:!1}),F.map.texture.name=j.name+".shadowMap",F.map.depthTexture=new aa(s.x,s.y,Ci),F.map.depthTexture.name=j.name+".shadowMapDepth",F.map.depthTexture.format=Ds,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=un,F.map.depthTexture.magFilter=un}else j.isPointLight?(F.map=new fp(s.x),F.map.depthTexture=new Jv(s.x,Di)):(F.map=new Li(s.x,s.y),F.map.depthTexture=new aa(s.x,s.y,Di)),F.map.depthTexture.name=j.name+".shadowMap",F.map.depthTexture.format=Ds,this.type===Wl?(F.map.depthTexture.compareFunction=G?Gv:jv,F.map.depthTexture.minFilter=In,F.map.depthTexture.magFilter=In):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=un,F.map.depthTexture.magFilter=un);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);const Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();j.isPointLight!==!0&&F.updateMatrices(j,E);const ne=F.camera.layers.mask&4294967294?F.camera.layers:E.layers;for(let fe=0;fe<Y;fe++){const De=F.getCamera(fe);if(j.isPointLight){const te=F.camera,ve=F.matrix,ye=j.distance||te.far;ye!==te.far&&(te.far=ye,te.updateProjectionMatrix()),Da.setFromMatrixPosition(j.matrixWorld),te.position.copy(Da),od.copy(te.position),od.add(Nb[fe]),te.up.copy(Pb[fe]),te.lookAt(od),te.updateMatrixWorld(),ve.makeTranslation(-Da.x,-Da.y,-Da.z),Vg.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Vg,te.coordinateSystem,te.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)t.setRenderTarget(F.map,fe),t.clear();else{fe===0&&(t.setRenderTarget(F.map),t.clear());const te=F.getViewport(fe);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),k.viewport(o)}i=F.getFrustum(fe),S(v,E,De,j,ne,this.type)}F.isPointLightShadow!==!0&&this.type===Ba&&g(F,E),F.needsUpdate=!1}d=this.type,x.needsUpdate=!1,t.setRenderTarget(P,C,I)};function g(A,v){const E=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Li(s.x,s.y,{format:rr,type:ki}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(v,null,E,f,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(v,null,E,p,_,null)}function M(A,v,E,P){let C=null;const I=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)C=I;else if(C=E.isPointLight===!0?c:l,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const k=C.uuid,B=v.uuid;let L=u[k];L===void 0&&(L={},u[k]=L);let D=L[B];D===void 0&&(D=C.clone(),L[B]=D,v.addEventListener("dispose",T)),C=D}if(C.visible=v.visible,C.wireframe=v.wireframe,P===Ba?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:m[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const k=t.properties.get(C);k.light=E}return C}function S(A,v,E,P,C,I){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===Ba)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const L=e.update(A),D=A.material;if(Array.isArray(D)){const j=L.groups;for(let F=0,H=j.length;F<H;F++){const G=j[F],Y=D[G.materialIndex];if(Y&&Y.visible){const ne=M(A,Y,P,I);A.onBeforeShadow(t,A,v,E,L,ne,G),t.renderBufferDirect(E,null,L,ne,A,G),A.onAfterShadow(t,A,v,E,L,ne,G)}}}else if(D.visible){const j=M(A,D,P,I);A.onBeforeShadow(t,A,v,E,L,j,null),t.renderBufferDirect(E,null,L,j,A,null),A.onAfterShadow(t,A,v,E,L,j,null)}}const B=A.children;for(let L=0,D=B.length;L<D;L++)S(B[L],v,E,P,C,I)}function T(A){A.target.removeEventListener("dispose",T);for(const E in u){const P=u[E],C=A.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Ib(t,e){function n(){let N=!1;const K=new Gt;let V=null;const ce=new Gt(0,0,0,0);return{setMask:function(ue){V!==ue&&!N&&(t.colorMask(ue,ue,ue,ue),V=ue)},setLocked:function(ue){N=ue},setClear:function(ue,de,Ue,qe,ae){ae===!0&&(ue*=qe,de*=qe,Ue*=qe),K.set(ue,de,Ue,qe),ce.equals(K)===!1&&(t.clearColor(ue,de,Ue,qe),ce.copy(K))},reset:function(){N=!1,V=null,ce.set(-1,0,0,0)}}}function i(){let N=!1,K=!1,V=null,ce=null,ue=null;return{setReversed:function(de){if(K!==de){const Ue=e.get("EXT_clip_control");de?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),K=de;const qe=ue;ue=null,this.setClear(qe)}},getReversed:function(){return K},setTest:function(de){de?pe(t.DEPTH_TEST):He(t.DEPTH_TEST)},setMask:function(de){V!==de&&!N&&(t.depthMask(de),V=de)},setFunc:function(de){if(K&&(de=cM[de]),ce!==de){switch(de){case lf:t.depthFunc(t.NEVER);break;case cf:t.depthFunc(t.ALWAYS);break;case uf:t.depthFunc(t.LESS);break;case yo:t.depthFunc(t.LEQUAL);break;case df:t.depthFunc(t.EQUAL);break;case ff:t.depthFunc(t.GEQUAL);break;case hf:t.depthFunc(t.GREATER);break;case pf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ce=de}},setLocked:function(de){N=de},setClear:function(de){ue!==de&&(ue=de,K&&(de=1-de),t.clearDepth(de))},reset:function(){N=!1,V=null,ce=null,ue=null,K=!1}}}function s(){let N=!1,K=null,V=null,ce=null,ue=null,de=null,Ue=null,qe=null,ae=null;return{setTest:function(Te){N||(Te?pe(t.STENCIL_TEST):He(t.STENCIL_TEST))},setMask:function(Te){K!==Te&&!N&&(t.stencilMask(Te),K=Te)},setFunc:function(Te,Ze,we){(V!==Te||ce!==Ze||ue!==we)&&(t.stencilFunc(Te,Ze,we),V=Te,ce=Ze,ue=we)},setOp:function(Te,Ze,we){(de!==Te||Ue!==Ze||qe!==we)&&(t.stencilOp(Te,Ze,we),de=Te,Ue=Ze,qe=we)},setLocked:function(Te){N=Te},setClear:function(Te){ae!==Te&&(t.clearStencil(Te),ae=Te)},reset:function(){N=!1,K=null,V=null,ce=null,ue=null,de=null,Ue=null,qe=null,ae=null}}}const r=new n,o=new i,l=new s;let c={};const u=new WeakMap;let h={},m={},f={},p=new WeakMap,y=[],_=null,x=!1,d=null,g=null,M=null,S=null,T=null,A=null,v=null,E=new ft(0,0,0),P=0,C=!1,I=null,k=null,B=null,L=null,D=null;const j=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,H=0;const G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=H>=2);let Y=null,ne={};const fe=t.getParameter(t.SCISSOR_BOX),De=t.getParameter(t.VIEWPORT),te=new Gt().fromArray(fe),ve=new Gt().fromArray(De);function ye(N,K,V,ce){const ue=new Uint8Array(4),de=t.createTexture();t.bindTexture(N,de),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ue=0;Ue<V;Ue++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(K,0,t.RGBA,1,1,ce,0,t.RGBA,t.UNSIGNED_BYTE,ue):t.texImage2D(K+Ue,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ue);return de}const Pe={};Pe[t.TEXTURE_2D]=ye(t.TEXTURE_2D,t.TEXTURE_2D,1),Pe[t.TEXTURE_CUBE_MAP]=ye(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[t.TEXTURE_2D_ARRAY]=ye(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Pe[t.TEXTURE_3D]=ye(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),pe(t.DEPTH_TEST),o.setFunc(yo),Be(!1),Ye(qm),pe(t.CULL_FACE),_e(Yr);function pe(N){h[N]!==!0&&(t.enable(N),h[N]=!0)}function He(N){h[N]!==!1&&(t.disable(N),h[N]=!1)}function At(N,K){return f[N]!==K?(t.bindFramebuffer(N,K),f[N]=K,N===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=K),N===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=K),!0):!1}function Ve(N,K){let V=y,ce=!1;if(N){V=p.get(K),V===void 0&&(V=[],p.set(K,V));const ue=N.textures;if(V.length!==ue.length||V[0]!==t.COLOR_ATTACHMENT0){for(let de=0,Ue=ue.length;de<Ue;de++)V[de]=t.COLOR_ATTACHMENT0+de;V.length=ue.length,ce=!0}}else V[0]!==t.BACK&&(V[0]=t.BACK,ce=!0);ce&&t.drawBuffers(V)}function nt(N){return _!==N?(t.useProgram(N),_=N,!0):!1}const ot={[Nr]:t.FUNC_ADD,[PS]:t.FUNC_SUBTRACT,[LS]:t.FUNC_REVERSE_SUBTRACT};ot[IS]=t.MIN,ot[DS]=t.MAX;const J={[kS]:t.ZERO,[US]:t.ONE,[FS]:t.SRC_COLOR,[wv]:t.SRC_ALPHA,[HS]:t.SRC_ALPHA_SATURATE,[jS]:t.DST_COLOR,[zS]:t.DST_ALPHA,[OS]:t.ONE_MINUS_SRC_COLOR,[Tv]:t.ONE_MINUS_SRC_ALPHA,[GS]:t.ONE_MINUS_DST_COLOR,[BS]:t.ONE_MINUS_DST_ALPHA,[VS]:t.CONSTANT_COLOR,[WS]:t.ONE_MINUS_CONSTANT_COLOR,[XS]:t.CONSTANT_ALPHA,[qS]:t.ONE_MINUS_CONSTANT_ALPHA};function _e(N,K,V,ce,ue,de,Ue,qe,ae,Te){if(N===Yr){x===!0&&(He(t.BLEND),x=!1);return}if(x===!1&&(pe(t.BLEND),x=!0),N!==NS){if(N!==d||Te!==C){if((g!==Nr||T!==Nr)&&(t.blendEquation(t.FUNC_ADD),g=Nr,T=Nr),Te)switch(N){case Za:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case $m:t.blendFunc(t.ONE,t.ONE);break;case Ym:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Km:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:wt("WebGLState: Invalid blending: ",N);break}else switch(N){case Za:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case $m:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Ym:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Km:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",N);break}M=null,S=null,A=null,v=null,E.set(0,0,0),P=0,d=N,C=Te}return}ue=ue||K,de=de||V,Ue=Ue||ce,(K!==g||ue!==T)&&(t.blendEquationSeparate(ot[K],ot[ue]),g=K,T=ue),(V!==M||ce!==S||de!==A||Ue!==v)&&(t.blendFuncSeparate(J[V],J[ce],J[de],J[Ue]),M=V,S=ce,A=de,v=Ue),(qe.equals(E)===!1||ae!==P)&&(t.blendColor(qe.r,qe.g,qe.b,ae),E.copy(qe),P=ae),d=N,C=!1}function me(N,K){N.side===hi?He(t.CULL_FACE):pe(t.CULL_FACE);let V=N.side===Fn;K&&(V=!V),Be(V),N.blending===Za&&N.transparent===!1?_e(Yr):_e(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const ce=N.stencilWrite;l.setTest(ce),ce&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),je(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?pe(t.SAMPLE_ALPHA_TO_COVERAGE):He(t.SAMPLE_ALPHA_TO_COVERAGE)}function Be(N){I!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),I=N)}function Ye(N){N!==CS?(pe(t.CULL_FACE),N!==k&&(N===qm?t.cullFace(t.BACK):N===RS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):He(t.CULL_FACE),k=N}function ke(N){N!==B&&(F&&t.lineWidth(N),B=N)}function je(N,K,V){N?(pe(t.POLYGON_OFFSET_FILL),(L!==K||D!==V)&&(L=K,D=V,o.getReversed()&&(K=-K,V=-V),t.polygonOffset(K,V))):He(t.POLYGON_OFFSET_FILL)}function Et(N){N?pe(t.SCISSOR_TEST):He(t.SCISSOR_TEST)}function Ft(N){N===void 0&&(N=t.TEXTURE0+j-1),Y!==N&&(t.activeTexture(N),Y=N)}function sn(N,K,V){V===void 0&&(Y===null?V=t.TEXTURE0+j-1:V=Y);let ce=ne[V];ce===void 0&&(ce={type:void 0,texture:void 0},ne[V]=ce),(ce.type!==N||ce.texture!==K)&&(Y!==V&&(t.activeTexture(V),Y=V),t.bindTexture(N,K||Pe[N]),ce.type=N,ce.texture=K)}function z(){const N=ne[Y];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function We(){try{t.compressedTexImage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function mt(){try{t.compressedTexImage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function xt(){try{t.texSubImage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function Z(){try{t.texSubImage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function Le(){try{t.compressedTexSubImage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function Ee(){try{t.compressedTexSubImage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function Ne(){try{t.texStorage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function R(){try{t.texStorage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function w(){try{t.texImage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function W(){try{t.texImage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function oe(N){return m[N]!==void 0?m[N]:t.getParameter(N)}function se(N,K){m[N]!==K&&(t.pixelStorei(N,K),m[N]=K)}function ge(N){te.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),te.copy(N))}function he(N){ve.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),ve.copy(N))}function ie(N,K){let V=u.get(K);V===void 0&&(V=new WeakMap,u.set(K,V));let ce=V.get(N);ce===void 0&&(ce=t.getUniformBlockIndex(K,N.name),t.uniformBlockBinding(K,ce,ce),V.set(N,ce))}function re(N,K,V){const ue=u.get(K).get(N);c[ue]!==V&&(t.bindBufferBase(t.UNIFORM_BUFFER,ue,V),c[ue]=V)}function U(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},m={},Y=null,ne={},f={},c={},p=new WeakMap,y=[],_=null,x=!1,d=null,g=null,M=null,S=null,T=null,A=null,v=null,E=new ft(0,0,0),P=0,C=!1,I=null,k=null,B=null,L=null,D=null,te.set(0,0,t.canvas.width,t.canvas.height),ve.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:pe,disable:He,bindFramebuffer:At,drawBuffers:Ve,useProgram:nt,setBlending:_e,setMaterial:me,setFlipSided:Be,setCullFace:Ye,setLineWidth:ke,setPolygonOffset:je,setScissorTest:Et,activeTexture:Ft,bindTexture:sn,unbindTexture:z,compressedTexImage2D:We,compressedTexImage3D:mt,texImage2D:w,texImage3D:W,pixelStorei:se,getParameter:oe,updateUBOMapping:ie,uniformBlockBinding:re,texStorage2D:Ne,texStorage3D:R,texSubImage2D:xt,texSubImage3D:Z,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ee,scissor:ge,viewport:he,reset:U}}function Db(t,e,n,i,s,r,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ht,h=new WeakMap,m=new Set;let f;const p=new WeakMap,y=new Set,_=new FinalizationRegistry(R=>y.delete(R));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,w){return x?new OffscreenCanvas(R,w):Nc("canvas")}function g(R,w,W){let oe=1;const se=Ne(R);if((se.width>W||se.height>W)&&(oe=W/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ge=Math.floor(oe*se.width),he=Math.floor(oe*se.height);f===void 0&&(f=d(ge,he));const ie=w?d(ge,he):f;return ie.width=ge,ie.height=he,ie.getContext("2d").drawImage(R,0,0,ge,he),Qe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ge+"x"+he+")."),ie}else return"data"in R&&Qe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function M(R){return R.generateMipmaps}function S(R){t.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function A(R,w,W,oe,se,ge=!1){if(R!==null){if(t[R]!==void 0)return t[R];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let he;oe&&(he=e.get("EXT_texture_norm16"),he||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===t.RED&&(W===t.FLOAT&&(ie=t.R32F),W===t.HALF_FLOAT&&(ie=t.R16F),W===t.UNSIGNED_BYTE&&(ie=t.R8),W===t.UNSIGNED_SHORT&&he&&(ie=he.R16_EXT),W===t.SHORT&&he&&(ie=he.R16_SNORM_EXT)),w===t.RED_INTEGER&&(W===t.UNSIGNED_BYTE&&(ie=t.R8UI),W===t.UNSIGNED_SHORT&&(ie=t.R16UI),W===t.UNSIGNED_INT&&(ie=t.R32UI),W===t.BYTE&&(ie=t.R8I),W===t.SHORT&&(ie=t.R16I),W===t.INT&&(ie=t.R32I)),w===t.RG&&(W===t.FLOAT&&(ie=t.RG32F),W===t.HALF_FLOAT&&(ie=t.RG16F),W===t.UNSIGNED_BYTE&&(ie=t.RG8),W===t.UNSIGNED_SHORT&&he&&(ie=he.RG16_EXT),W===t.SHORT&&he&&(ie=he.RG16_SNORM_EXT)),w===t.RG_INTEGER&&(W===t.UNSIGNED_BYTE&&(ie=t.RG8UI),W===t.UNSIGNED_SHORT&&(ie=t.RG16UI),W===t.UNSIGNED_INT&&(ie=t.RG32UI),W===t.BYTE&&(ie=t.RG8I),W===t.SHORT&&(ie=t.RG16I),W===t.INT&&(ie=t.RG32I)),w===t.RGB_INTEGER&&(W===t.UNSIGNED_BYTE&&(ie=t.RGB8UI),W===t.UNSIGNED_SHORT&&(ie=t.RGB16UI),W===t.UNSIGNED_INT&&(ie=t.RGB32UI),W===t.BYTE&&(ie=t.RGB8I),W===t.SHORT&&(ie=t.RGB16I),W===t.INT&&(ie=t.RGB32I)),w===t.RGBA_INTEGER&&(W===t.UNSIGNED_BYTE&&(ie=t.RGBA8UI),W===t.UNSIGNED_SHORT&&(ie=t.RGBA16UI),W===t.UNSIGNED_INT&&(ie=t.RGBA32UI),W===t.BYTE&&(ie=t.RGBA8I),W===t.SHORT&&(ie=t.RGBA16I),W===t.INT&&(ie=t.RGBA32I)),w===t.RGB&&(W===t.UNSIGNED_SHORT&&he&&(ie=he.RGB16_EXT),W===t.SHORT&&he&&(ie=he.RGB16_SNORM_EXT),W===t.UNSIGNED_INT_5_9_9_9_REV&&(ie=t.RGB9_E5),W===t.UNSIGNED_INT_10F_11F_11F_REV&&(ie=t.R11F_G11F_B10F)),w===t.RGBA){const re=ge?Rc:vt.getTransfer(se);W===t.FLOAT&&(ie=t.RGBA32F),W===t.HALF_FLOAT&&(ie=t.RGBA16F),W===t.UNSIGNED_BYTE&&(ie=re===Ct?t.SRGB8_ALPHA8:t.RGBA8),W===t.UNSIGNED_SHORT&&he&&(ie=he.RGBA16_EXT),W===t.SHORT&&he&&(ie=he.RGBA16_SNORM_EXT),W===t.UNSIGNED_SHORT_4_4_4_4&&(ie=t.RGBA4),W===t.UNSIGNED_SHORT_5_5_5_1&&(ie=t.RGB5_A1)}return(ie===t.R16F||ie===t.R32F||ie===t.RG16F||ie===t.RG32F||ie===t.RGBA16F||ie===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(R,w){let W;return R?w===null||w===Di||w===ra?W=t.DEPTH24_STENCIL8:w===Ci?W=t.DEPTH32F_STENCIL8:w===Mo&&(W=t.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Di||w===ra?W=t.DEPTH_COMPONENT24:w===Ci?W=t.DEPTH_COMPONENT32F:w===Mo&&(W=t.DEPTH_COMPONENT16),W}function E(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==un&&R.minFilter!==In?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function P(R){const w=new WeakRef(R);i.get(R).__ref=w,y.add(w),_.register(R,w,w)}function C(R){const w=i.get(R).__ref;w!==void 0&&(y.delete(w),_.unregister(w))}function I(R){B(R.target)}function k(R){L(R.target)}function B(R){R.removeEventListener("dispose",I),C(R),j(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&m.delete(R)}function L(R){R.removeEventListener("dispose",k),C(R),H(R)}function D(){for(const R of y){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):B(w))}y.clear(),m.clear()}function j(R){const w=i.get(R);if(w.__webglInit===void 0)return;const W=R.source,oe=p.get(W);if(oe){const se=oe[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&F(R),Object.keys(oe).length===0&&p.delete(W)}i.remove(R)}function F(R){const w=i.get(R);t.deleteTexture(w.__webglTexture);const W=R.source,oe=p.get(W);delete oe[w.__cacheKey],o.memory.textures--}function H(R){const w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const W=R.depthTexture;if(W&&W.renderTarget===R&&B(W),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let ge=0;ge<w.__webglFramebuffer[se].length;ge++)t.deleteFramebuffer(w.__webglFramebuffer[se][ge]);else t.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)t.deleteFramebuffer(w.__webglFramebuffer[se]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const oe=R.textures;for(let se=0,ge=oe.length;se<ge;se++){const he=i.get(oe[se]);he.__webglTexture&&(t.deleteTexture(he.__webglTexture),o.memory.textures--),i.remove(oe[se])}i.remove(R)}let G=0;function Y(){G=0}function ne(){return G}function fe(R){G=R}function De(){const R=G;return R>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,R}function te(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ve(R,w){const W=i.get(R);if(R.isVideoTexture&&Le(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const oe=R.image;if(oe===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{me(W,R,w);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,W.__webglTexture,t.TEXTURE0+w)}function ye(R,w){const W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){me(W,R,w);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,W.__webglTexture,t.TEXTURE0+w)}function Pe(R,w){const W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){me(W,R,w);return}n.bindTexture(t.TEXTURE_3D,W.__webglTexture,t.TEXTURE0+w)}function pe(R,w){const W=i.get(R);if(R.version>0&&W.__version!==R.version){Be(W,R,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,W.__webglTexture,t.TEXTURE0+w)}const He={[So]:t.REPEAT,[$i]:t.CLAMP_TO_EDGE,[mf]:t.MIRRORED_REPEAT},At={[un]:t.NEAREST,[KS]:t.NEAREST_MIPMAP_NEAREST,[ol]:t.NEAREST_MIPMAP_LINEAR,[In]:t.LINEAR,[Du]:t.LINEAR_MIPMAP_NEAREST,[Ss]:t.LINEAR_MIPMAP_LINEAR},Ve={[eM]:t.NEVER,[Hv]:t.ALWAYS,[tM]:t.LESS,[jv]:t.LEQUAL,[nM]:t.EQUAL,[Gv]:t.GEQUAL,[iM]:t.GREATER,[sM]:t.NOTEQUAL};function nt(R,w){if(w.type===Ci&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===In||w.magFilter===Du||w.magFilter===ol||w.magFilter===Ss||w.minFilter===In||w.minFilter===Du||w.minFilter===ol||w.minFilter===Ss)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,He[w.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,He[w.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,He[w.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,At[w.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,At[w.minFilter]),w.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,Ve[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===un||w.minFilter!==ol&&w.minFilter!==Ss||w.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ot(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",I),P(w));const oe=w.source;let se=p.get(oe);se===void 0&&(se={},p.set(oe,se));const ge=te(w);if(ge!==R.__cacheKey){se[ge]===void 0&&(se[ge]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,W=!0),se[ge].usedTimes++;const he=se[R.__cacheKey];he!==void 0&&(se[R.__cacheKey].usedTimes--,he.usedTimes===0&&F(w)),R.__cacheKey=ge,R.__webglTexture=se[ge].texture}return W}function J(R,w,W){return Math.floor(Math.floor(R/W)/w)}function _e(R,w,W,oe){const ge=R.updateRanges;if(ge.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,w.width,w.height,W,oe,w.data);else{ge.sort((N,K)=>N.start-K.start);let he=0;for(let N=1;N<ge.length;N++){const K=ge[he],V=ge[N],ce=K.start+K.count,ue=J(V.start,w.width,4),de=J(K.start,w.width,4);V.start<=ce+1&&ue===de&&J(V.start+V.count-1,w.width,4)===ue?K.count=Math.max(K.count,V.start+V.count-K.start):(++he,ge[he]=V)}ge.length=he+1;const ie=n.getParameter(t.UNPACK_ROW_LENGTH),re=n.getParameter(t.UNPACK_SKIP_PIXELS),U=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,w.width);for(let N=0,K=ge.length;N<K;N++){const V=ge[N],ce=Math.floor(V.start/4),ue=Math.ceil(V.count/4),de=ce%w.width,Ue=Math.floor(ce/w.width),qe=ue,ae=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,de),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ue),n.texSubImage2D(t.TEXTURE_2D,0,de,Ue,qe,ae,W,oe,w.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ie),n.pixelStorei(t.UNPACK_SKIP_PIXELS,re),n.pixelStorei(t.UNPACK_SKIP_ROWS,U)}}function me(R,w,W){let oe=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=t.TEXTURE_3D);const se=ot(R,w),ge=w.source;n.bindTexture(oe,R.__webglTexture,t.TEXTURE0+W);const he=i.get(ge);if(ge.version!==he.__version||se===!0){if(n.activeTexture(t.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ae=vt.getPrimaries(vt.workingColorSpace),Te=w.colorSpace===vs?null:vt.getPrimaries(w.colorSpace),Ze=w.colorSpace===vs||ae===Te?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment);let re=g(w.image,!1,s.maxTextureSize);re=Ee(w,re);const U=r.convert(w.format,w.colorSpace),N=r.convert(w.type);let K=A(w.internalFormat,U,N,w.normalized,w.colorSpace,w.isVideoTexture);nt(oe,w);let V;const ce=w.mipmaps,ue=w.isVideoTexture!==!0,de=he.__version===void 0||se===!0,Ue=ge.dataReady,qe=E(w,re);if(w.isDepthTexture)K=v(w.format===Ms,w.type),de&&(ue?n.texStorage2D(t.TEXTURE_2D,1,K,re.width,re.height):n.texImage2D(t.TEXTURE_2D,0,K,re.width,re.height,0,U,N,null));else if(w.isDataTexture)if(ce.length>0){ue&&de&&n.texStorage2D(t.TEXTURE_2D,qe,K,ce[0].width,ce[0].height);for(let ae=0,Te=ce.length;ae<Te;ae++)V=ce[ae],ue?Ue&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,V.width,V.height,U,N,V.data):n.texImage2D(t.TEXTURE_2D,ae,K,V.width,V.height,0,U,N,V.data);w.generateMipmaps=!1}else ue?(de&&n.texStorage2D(t.TEXTURE_2D,qe,K,re.width,re.height),Ue&&_e(w,re,U,N)):n.texImage2D(t.TEXTURE_2D,0,K,re.width,re.height,0,U,N,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ue&&de&&n.texStorage3D(t.TEXTURE_2D_ARRAY,qe,K,ce[0].width,ce[0].height,re.depth);for(let ae=0,Te=ce.length;ae<Te;ae++)if(V=ce[ae],w.format!==Ri)if(U!==null)if(ue){if(Ue)if(w.layerUpdates.size>0){const Ze=Eg(V.width,V.height,w.format,w.type);for(const we of w.layerUpdates){const _t=V.data.subarray(we*Ze/V.data.BYTES_PER_ELEMENT,(we+1)*Ze/V.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,we,V.width,V.height,1,U,_t)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,V.width,V.height,re.depth,U,V.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,K,V.width,V.height,re.depth,0,V.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Ue&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,V.width,V.height,re.depth,U,N,V.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ae,K,V.width,V.height,re.depth,0,U,N,V.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ue&&de&&n.texStorage2D(t.TEXTURE_2D,qe,K,ce[0].width,ce[0].height);for(let ae=0,Te=ce.length;ae<Te;ae++)V=ce[ae],w.format!==Ri?U!==null?ue?Ue&&n.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,V.width,V.height,U,V.data):n.compressedTexImage2D(t.TEXTURE_2D,ae,K,V.width,V.height,0,V.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Ue&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,V.width,V.height,U,N,V.data):n.texImage2D(t.TEXTURE_2D,ae,K,V.width,V.height,0,U,N,V.data)}else if(w.isDataArrayTexture)if(ue){if(de&&n.texStorage3D(t.TEXTURE_2D_ARRAY,qe,K,re.width,re.height,re.depth),Ue)if(w.layerUpdates.size>0){const ae=Eg(re.width,re.height,w.format,w.type);for(const Te of w.layerUpdates){const Ze=re.data.subarray(Te*ae/re.data.BYTES_PER_ELEMENT,(Te+1)*ae/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Te,re.width,re.height,1,U,N,Ze)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,U,N,re.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,K,re.width,re.height,re.depth,0,U,N,re.data);else if(w.isData3DTexture)ue?(de&&n.texStorage3D(t.TEXTURE_3D,qe,K,re.width,re.height,re.depth),Ue&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,U,N,re.data)):n.texImage3D(t.TEXTURE_3D,0,K,re.width,re.height,re.depth,0,U,N,re.data);else if(w.isFramebufferTexture){if(de)if(ue)n.texStorage2D(t.TEXTURE_2D,qe,K,re.width,re.height);else{let ae=re.width,Te=re.height;for(let Ze=0;Ze<qe;Ze++)n.texImage2D(t.TEXTURE_2D,Ze,K,ae,Te,0,U,N,null),ae>>=1,Te>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in t){const ae=t.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),re.parentNode!==ae){ae.appendChild(re),m.add(w),ae.onpaint=Te=>{const Ze=Te.changedElements;for(const we of m)Ze.includes(we.image)&&(we.needsUpdate=!0)},ae.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,re);else{const Ze=t.RGBA,we=t.RGBA,_t=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ze,we,_t,re)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ue&&de){const ae=Ne(ce[0]);n.texStorage2D(t.TEXTURE_2D,qe,K,ae.width,ae.height)}for(let ae=0,Te=ce.length;ae<Te;ae++)V=ce[ae],ue?Ue&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,U,N,V):n.texImage2D(t.TEXTURE_2D,ae,K,U,N,V);w.generateMipmaps=!1}else if(ue){if(de){const ae=Ne(re);n.texStorage2D(t.TEXTURE_2D,qe,K,ae.width,ae.height)}Ue&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,U,N,re)}else n.texImage2D(t.TEXTURE_2D,0,K,U,N,re);M(w)&&w.mipmapsAutoUpdate===!0&&S(oe),he.__version=ge.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Be(R,w,W){if(w.image.length!==6)return;const oe=ot(R,w),se=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+W);const ge=i.get(se);if(se.version!==ge.__version||oe===!0){n.activeTexture(t.TEXTURE0+W);const he=vt.getPrimaries(vt.workingColorSpace),ie=w.colorSpace===vs?null:vt.getPrimaries(w.colorSpace),re=w.colorSpace===vs||he===ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const U=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,K=[];for(let we=0;we<6;we++)!U&&!N?K[we]=g(w.image[we],!0,s.maxCubemapSize):K[we]=N?w.image[we].image:w.image[we],K[we]=Ee(w,K[we]);const V=K[0],ce=r.convert(w.format,w.colorSpace),ue=r.convert(w.type);let de=A(w.internalFormat,ce,ue,w.normalized,w.colorSpace);const Ue=w.isVideoTexture!==!0,qe=ge.__version===void 0||oe===!0,ae=se.dataReady;let Te=E(w,V);nt(t.TEXTURE_CUBE_MAP,w);let Ze;if(w.isDepthTexture){if(de=v(w.format===Ms,w.type),qe)if(Ue)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,de,V.width,V.height);else for(let we=0;we<6;we++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,de,V.width,V.height,0,ce,ue,null)}else if(U){Ue&&qe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Te,de,V.width,V.height);for(let we=0;we<6;we++){Ze=K[we].mipmaps;for(let _t=0;_t<Ze.length;_t++){const Xt=Ze[_t];w.format!==Ri?ce!==null?Ue?ae&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t,0,0,Xt.width,Xt.height,ce,Xt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t,de,Xt.width,Xt.height,0,Xt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t,0,0,Xt.width,Xt.height,ce,ue,Xt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t,de,Xt.width,Xt.height,0,ce,ue,Xt.data)}}}else{if(Ze=w.mipmaps,Ue&&qe){Ze.length>0&&Te++;const we=Ne(K[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Te,de,we.width,we.height)}for(let we=0;we<6;we++)if(N){Ue?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,K[we].width,K[we].height,ce,ue,K[we].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,de,K[we].width,K[we].height,0,ce,ue,K[we].data);for(let _t=0;_t<Ze.length;_t++){const si=Ze[_t].image[we].image;Ue?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t+1,0,0,si.width,si.height,ce,ue,si.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t+1,de,si.width,si.height,0,ce,ue,si.data)}}else{Ue?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ce,ue,K[we]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,de,ce,ue,K[we]);for(let _t=0;_t<Ze.length;_t++){const Xt=Ze[_t];Ue?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t+1,0,0,ce,ue,Xt.image[we]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,_t+1,de,ce,ue,Xt.image[we])}}}M(w)&&w.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),ge.__version=se.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ye(R,w,W,oe,se,ge){const he=r.convert(W.format,W.colorSpace),ie=r.convert(W.type),re=A(W.internalFormat,he,ie,W.normalized,W.colorSpace),U=i.get(w),N=i.get(W);if(N.__renderTarget=w,!U.__hasExternalTextures){const K=Math.max(1,w.width>>ge),V=Math.max(1,w.height>>ge);se===t.TEXTURE_3D||se===t.TEXTURE_2D_ARRAY?n.texImage3D(se,ge,re,K,V,w.depth,0,he,ie,null):n.texImage2D(se,ge,re,K,V,0,he,ie,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),Z(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,oe,se,N.__webglTexture,0,xt(w)):(se===t.TEXTURE_2D||se>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,oe,se,N.__webglTexture,ge),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ke(R,w,W){if(t.bindRenderbuffer(t.RENDERBUFFER,R),w.depthBuffer){const oe=w.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,ge=v(w.stencilBuffer,se),he=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Z(w)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,xt(w),ge,w.width,w.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,xt(w),ge,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,ge,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,he,t.RENDERBUFFER,R)}else{const oe=w.textures;for(let se=0;se<oe.length;se++){const ge=oe[se],he=r.convert(ge.format,ge.colorSpace),ie=r.convert(ge.type),re=A(ge.internalFormat,he,ie,ge.normalized,ge.colorSpace);Z(w)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,xt(w),re,w.width,w.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,xt(w),re,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,re,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function je(R,w,W){const oe=w.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=i.get(w.depthTexture);se.__renderTarget=w;const ge=oe?w.depthTexture.image[0]:w.depthTexture.image;(!se.__webglTexture||ge.width!==w.width||ge.height!==w.height)&&(ge.width=w.width,ge.height=w.height,w.depthTexture.needsUpdate=!0),oe?pe(w.depthTexture,0):ve(w.depthTexture,0);const he=se.__webglTexture,ie=xt(w),re=oe?t.TEXTURE_CUBE_MAP_POSITIVE_X+W:t.TEXTURE_2D,U=w.depthTexture.format===Ms?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ds)Z(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,U,re,he,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,U,re,he,0);else if(w.depthTexture.format===Ms)Z(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,U,re,he,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,U,re,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(R){const w=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const oe=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){const se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=oe}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let oe=0;oe<6;oe++)je(w.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?je(w.__webglFramebuffer[0],R,0):je(w.__webglFramebuffer,R,0);else if(W){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=t.createRenderbuffer(),ke(w.__webglDepthbuffer[oe],R,!1);else{const se=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer[oe];t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,ge)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),ke(w.__webglDepthbuffer,R,!1);else{const se=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,ge)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ft(R,w,W){const oe=i.get(R);w!==void 0&&Ye(oe.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),W!==void 0&&Et(R)}function sn(R){const w=R.texture,W=i.get(R),oe=i.get(w);R.addEventListener("dispose",k),P(R);const se=R.textures,ge=R.isWebGLCubeRenderTarget===!0,he=se.length>1;if(he||(oe.__webglTexture===void 0&&(oe.__webglTexture=t.createTexture()),oe.__version=w.version,o.memory.textures++),ge){W.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0){W.__webglFramebuffer[ie]=[];for(let re=0;re<w.mipmaps.length;re++)W.__webglFramebuffer[ie][re]=t.createFramebuffer()}else W.__webglFramebuffer[ie]=t.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)W.__webglFramebuffer[ie]=t.createFramebuffer()}else W.__webglFramebuffer=t.createFramebuffer();if(he)for(let ie=0,re=se.length;ie<re;ie++){const U=i.get(se[ie]);U.__webglTexture===void 0&&(U.__webglTexture=t.createTexture(),o.memory.textures++)}if(R.samples>0&&Z(R)===!1){W.__webglMultisampledFramebuffer=t.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ie=0;ie<se.length;ie++){const re=se[ie];W.__webglColorRenderbuffer[ie]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,W.__webglColorRenderbuffer[ie]);const U=r.convert(re.format,re.colorSpace),N=r.convert(re.type),K=A(re.internalFormat,U,N,re.normalized,re.colorSpace,R.isXRRenderTarget===!0),V=xt(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,V,K,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ie,t.RENDERBUFFER,W.__webglColorRenderbuffer[ie])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=t.createRenderbuffer(),ke(W.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ge){n.bindTexture(t.TEXTURE_CUBE_MAP,oe.__webglTexture),nt(t.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)Ye(W.__webglFramebuffer[ie][re],R,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re);else Ye(W.__webglFramebuffer[ie],R,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);M(w)?S(t.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}else if(he){for(let ie=0,re=se.length;ie<re;ie++){const U=se[ie],N=i.get(U);let K=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(K,N.__webglTexture),nt(K,U),Ye(W.__webglFramebuffer,R,U,t.COLOR_ATTACHMENT0+ie,K,0),M(U)&&S(K)}n.unbindTexture()}else{let ie=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ie,oe.__webglTexture),nt(ie,w),w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)Ye(W.__webglFramebuffer[re],R,w,t.COLOR_ATTACHMENT0,ie,re);else Ye(W.__webglFramebuffer,R,w,t.COLOR_ATTACHMENT0,ie,0);M(w)?S(ie):w.mipmaps.length>0&&t.texParameteri(ie,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&Et(R)}function z(R){const w=R.textures;for(let W=0,oe=w.length;W<oe;W++){const se=w[W];if(M(se)&&se.mipmapsAutoUpdate===!0){const ge=T(R),he=i.get(se).__webglTexture;n.bindTexture(ge,he),S(ge),n.unbindTexture()}}}const We=[];function mt(R){if(R.samples>0){if(Z(R)===!1){const w=R.textures,W=R.width,oe=R.height;let se=t.COLOR_BUFFER_BIT;const ge=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=i.get(R),ie=w.length>1;if(ie)for(let U=0;U<w.length;U++)n.bindFramebuffer(t.FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+U,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,he.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+U,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let U=0;U<w.length;U++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=t.STENCIL_BUFFER_BIT)),ie){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,he.__webglColorRenderbuffer[U]);const N=i.get(w[U]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,N,0)}t.blitFramebuffer(0,0,W,oe,0,0,W,oe,se,t.NEAREST),c===!0&&(We.length=0,We.push(t.COLOR_ATTACHMENT0+U),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&We.push(ge),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,We))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ie)for(let U=0;U<w.length;U++){n.bindFramebuffer(t.FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+U,t.RENDERBUFFER,he.__webglColorRenderbuffer[U]);const N=i.get(w[U]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,he.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+U,t.TEXTURE_2D,N,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){const w=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function xt(R){return Math.min(s.maxSamples,R.samples)}function Z(R){const w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Le(R){const w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Ee(R,w){const W=R.colorSpace,oe=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Cc&&W!==vs&&(vt.getTransfer(W)===Ct?(oe!==Ri||se!==Gn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",W)),w}function Ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=De,this.resetTextureUnits=Y,this.getTextureUnits=ne,this.setTextureUnits=fe,this.setTexture2D=ve,this.setTexture2DArray=ye,this.setTexture3D=Pe,this.setTextureCube=pe,this.rebindTextures=Ft,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=Z,this.dispose=D}function kb(t,e){function n(i,s=vs){let r;const o=vt.getTransfer(s);if(i===Gn)return t.UNSIGNED_BYTE;if(i===Jh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===ep)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Uv)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Fv)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dv)return t.BYTE;if(i===kv)return t.SHORT;if(i===Mo)return t.UNSIGNED_SHORT;if(i===Zh)return t.INT;if(i===Di)return t.UNSIGNED_INT;if(i===Ci)return t.FLOAT;if(i===ki)return t.HALF_FLOAT;if(i===Ov)return t.ALPHA;if(i===zv)return t.RGB;if(i===Ri)return t.RGBA;if(i===Ds)return t.DEPTH_COMPONENT;if(i===Ms)return t.DEPTH_STENCIL;if(i===Bv)return t.RED;if(i===tp)return t.RED_INTEGER;if(i===rr)return t.RG;if(i===np)return t.RG_INTEGER;if(i===ip)return t.RGBA_INTEGER;if(i===Xl||i===ql||i===$l||i===Yl)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ql)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$l)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gf||i===xf||i===vf||i===yf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_f||i===Sf||i===Mf||i===Ef||i===wf||i===bc||i===Tf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_f||i===Sf)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mf)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ef)return r.COMPRESSED_R11_EAC;if(i===wf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===bc)return r.COMPRESSED_RG11_EAC;if(i===Tf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bf||i===Af||i===Cf||i===Rf||i===Nf||i===Pf||i===Lf||i===If||i===Df||i===kf||i===Uf||i===Ff||i===Of||i===zf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bf)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Af)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cf)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rf)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nf)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pf)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lf)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===If)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Df)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kf)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uf)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ff)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Of)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zf)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bf||i===jf||i===Gf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Bf)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hf||i===Vf||i===Ac||i===Wf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ra?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Ub=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fb=`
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

}`;class Ob{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new ey(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ar({vertexShader:Ub,fragmentShader:Fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ge(new oa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zb extends cr{constructor(e,n){super();const i=this;let s=null,r=1,o=null,l="local-floor",c=1,u=null,h=null,m=null,f=null,p=null,y=null;const _=typeof XRWebGLBinding<"u",x=new Ob,d={},g=n.getContextAttributes();let M=null,S=null;const T=[],A=[],v=new ht;let E=null,P=null;const C=new jn;C.viewport=new Gt;const I=new jn;I.viewport=new Gt;const k=[C,I],B=new QM;let L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ve=T[te];return ve===void 0&&(ve=new Hu,T[te]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(te){let ve=T[te];return ve===void 0&&(ve=new Hu,T[te]=ve),ve.getGripSpace()},this.getHand=function(te){let ve=T[te];return ve===void 0&&(ve=new Hu,T[te]=ve),ve.getHandSpace()};function j(te){const ve=A.indexOf(te.inputSource);if(ve===-1)return;const ye=T[ve];ye!==void 0&&(ye.update(te.inputSource,te.frame,u||o),ye.dispatchEvent({type:te.type,data:te.inputSource}))}function F(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let te=0;te<T.length;te++){const ve=A[te];ve!==null&&(A[te]=null,T[te].disconnect(ve))}L=null,D=null,x.reset();for(const te in d)delete d[te];if(e.setRenderTarget(M),p=null,f=null,m=null,s=null,S=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),P!==null){const te=P.camera;te.fov=P.fov,te.zoom=P.zoom,te.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){l=te,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(te){u=te},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,n)),m},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await n.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Pe=null,pe=null;g.depth&&(pe=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ye=g.stencil?Ms:Ds,Pe=g.stencil?ra:Di);const He={colorFormat:n.RGBA8,depthFormat:pe,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(He),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Li(f.textureWidth,f.textureHeight,{format:Ri,type:Gn,depthTexture:new aa(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ye={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,ye),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Li(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(l),De.setContext(s),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(te){for(let ve=0;ve<te.removed.length;ve++){const ye=te.removed[ve],Pe=A.indexOf(ye);Pe>=0&&(A[Pe]=null,T[Pe].disconnect(ye))}for(let ve=0;ve<te.added.length;ve++){const ye=te.added[ve];let Pe=A.indexOf(ye);if(Pe===-1){for(let He=0;He<T.length;He++)if(He>=A.length){A.push(ye),Pe=He;break}else if(A[He]===null){A[He]=ye,Pe=He;break}if(Pe===-1)break}const pe=T[Pe];pe&&pe.connect(ye)}}function G(te,ve){ve===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ve.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let ve=te.near,ye=te.far;x.texture!==null&&(x.depthNear>0&&(ve=x.depthNear),x.depthFar>0&&(ye=x.depthFar)),B.near=I.near=C.near=ve,B.far=I.far=C.far=ye,(L!==B.near||D!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,D=B.far),B.layers.mask=te.layers.mask|6,C.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;const Pe=te.parent,pe=B.cameras;G(B,Pe);for(let He=0;He<pe.length;He++)G(pe[He],Pe);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&te.isPerspectiveCamera&&(P={camera:te,fov:te.fov,zoom:te.zoom}),Y(te,B,Pe)};function Y(te,ve,ye){ye===null?te.matrix.copy(ve.matrixWorld):(te.matrix.copy(ye.matrixWorld),te.matrix.invert(),te.matrix.multiply(ve.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ve.projectionMatrix),te.projectionMatrixInverse.copy(ve.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Pc*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(te){c=te,f!==null&&(f.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(B)},this.getCameraTexture=function(te){return d[te]};let ne=null;function fe(te,ve){if(h=ve.getViewerPose(u||o),y=ve,h!==null){const ye=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Pe=!1;ye.length!==B.cameras.length&&(B.cameras.length=0,Pe=!0);for(let Ve=0;Ve<ye.length;Ve++){const nt=ye[Ve];let ot=null;if(p!==null)ot=p.getViewport(nt);else{const _e=m.getViewSubImage(f,nt);ot=_e.viewport,Ve===0&&(e.setRenderTargetTextures(S,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(S))}let J=k[Ve];J===void 0&&(J=new jn,J.layers.enable(Ve),J.viewport=new Gt,k[Ve]=J),J.matrix.fromArray(nt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(nt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ot.x,ot.y,ot.width,ot.height),Ve===0&&(B.matrix.copy(J.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Pe===!0&&B.cameras.push(J)}const pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=i.getBinding();const Ve=m.getDepthInformation(ye[0]);Ve&&Ve.isValid&&Ve.texture&&x.init(Ve,s.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),m=i.getBinding();for(let Ve=0;Ve<ye.length;Ve++){const nt=ye[Ve].camera;if(nt){let ot=d[nt];ot||(ot=new ey,d[nt]=ot);const J=m.getCameraImage(nt);ot.sourceTexture=J}}}}for(let ye=0;ye<T.length;ye++){const Pe=A[ye],pe=T[ye];Pe!==null&&pe!==void 0&&pe.update(Pe,ve,u||o)}ne&&ne(te,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),y=null}const De=new sy;De.setAnimationLoop(fe),this.setAnimationLoop=function(te){ne=te},this.dispose=function(){}}}const Bb=new Bt,py=new et;py.set(-1,0,0,0,1,0,0,0,1);function jb(t,e){function n(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function i(x,d){d.color.getRGB(x.fogColor.value,ty(t)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function s(x,d,g,M,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(x,d):d.isMeshLambertMaterial?(r(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(x,d),m(x,d)):d.isMeshPhongMaterial?(r(x,d),h(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(x,d),f(x,d),d.isMeshPhysicalMaterial&&p(x,d,S)):d.isMeshMatcapMaterial?(r(x,d),y(x,d)):d.isMeshDepthMaterial?r(x,d):d.isMeshDistanceMaterial?(r(x,d),_(x,d)):d.isMeshNormalMaterial?r(x,d):d.isLineBasicMaterial?(o(x,d),d.isLineDashedMaterial&&l(x,d)):d.isPointsMaterial?c(x,d,g,M):d.isSpriteMaterial?u(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,n(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,n(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,n(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===Fn&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,n(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===Fn&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,n(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,n(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);const g=e.get(d),M=g.envMap,S=g.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(py),x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,x.aoMapTransform))}function o(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,n(d.map,x.mapTransform))}function l(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function c(x,d,g,M){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*g,x.scale.value=M*.5,d.map&&(x.map.value=d.map,n(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,n(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function u(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,n(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,n(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function h(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function m(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function f(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function p(x,d,g){x.ior.value=d.ior,d.diffuseRoughness>0&&(x.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Fn&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.retroreflectivity>0&&(x.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=g.texture,x.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,d){d.matcap&&(x.matcap.value=d.matcap)}function _(x,d){const g=e.get(d).light;x.referencePosition.value.setFromMatrixPosition(g.matrixWorld),x.nearDistance.value=g.shadow.camera.near,x.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gb(t,e,n,i){let s={},r={};function o(g,M){const S=M.program;i.uniformBlockBinding(g,S,s[g.id])}function l(g,M){let S=s[g.id];S===void 0&&(y(g),S=c(g),s[g.id]=S,g.addEventListener("dispose",x));const T=M.program;i.updateUBOMapping(g,T);const A=e.render.frame;r[g.id]!==A&&(u(g),r[g.id]=A)}function c(g){const M=t.createBuffer(),S=g.__size,T=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,S,T),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function u(g){const M=s[g.id],S=g.uniforms,T=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let A=0,v=S.length;A<v;A++){const E=S[A];if(Array.isArray(E))for(let P=0,C=E.length;P<C;P++)h(E[P],A,P,T);else h(E,A,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(g,M,S,T){if(f(g,M,S,T)===!0){const A=g.__offset,v=g.value;if(Array.isArray(v)){let E=0;for(let P=0;P<v.length;P++){const C=v[P],I=_(C,!0);m(C,g.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,g.__data)}}function m(g,M,S){typeof g=="number"||typeof g=="boolean"?M[S]=g:g.isMatrix3?(M[S]=g.elements[0],M[S+1]=g.elements[1],M[S+2]=g.elements[2],M[S+3]=0,M[S+4]=g.elements[3],M[S+5]=g.elements[4],M[S+6]=g.elements[5],M[S+7]=0,M[S+8]=g.elements[6],M[S+9]=g.elements[7],M[S+10]=g.elements[8],M[S+11]=0):ArrayBuffer.isView(g)?M.set(g.subarray(0,M.length-S),S):g.toArray(M,S)}function f(g,M,S,T){const A=g.value,v=M+"_"+S;if(Array.isArray(A)){T[v]===void 0&&(T[v]=[]);const E=T[v];let P=!1;for(let C=0;C<A.length;C++)p(A[C],E,C)===!0&&(P=!0);return P}return p(A,T,v)}function p(g,M,S){if(M[S]===void 0)return typeof g=="number"||typeof g=="boolean"?M[S]=g:ArrayBuffer.isView(g)?M[S]=g.slice():M[S]=g.clone(),!0;{const T=M[S];if(typeof g=="number"||typeof g=="boolean"){if(T!==g)return M[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(T.equals(g)===!1)return T.copy(g),!0}}return!1}function y(g){const M=g.uniforms;let S=0;const T=16;for(let v=0,E=M.length;v<E;v++){const P=Array.isArray(M[v])?M[v]:[M[v]];for(let C=0,I=P.length;C<I;C++){const k=P[C],B=Array.isArray(k.value)?k.value:[k.value],L=Array.isArray(M[v])||Array.isArray(k.value);let D=S;for(let F=0,H=B.length;F<H;F++){const G=B[F],Y=_(G,L),ne=S%T,fe=ne%Y.boundary,De=ne+fe;S+=fe,De!==0&&T-De<Y.storage&&(S+=T-De),F===0&&(D=S),S+=Y.storage}const j=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new j((S-D)/Float32Array.BYTES_PER_ELEMENT),k.__offset=D}}const A=S%T;return A>0&&(S+=T-A),g.__size=S,g.__cache={},this}function _(g,M){const S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=16,S.storage=48):g.isMatrix4?(S.boundary=16,S.storage=64):g.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",g),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(g){const M=g.target;M.removeEventListener("dispose",x),t.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(const g in s)t.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:l,dispose:d}}const Hb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wi=null;function Vb(){return wi===null&&(wi=new kM(Hb,16,16,rr,ki),wi.name="DFG_LUT",wi.minFilter=In,wi.magFilter=In,wi.wrapS=$i,wi.wrapT=$i,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}class Wb{constructor(e={}){const{canvas:n=oM(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Gn}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=o;const _=p,x=new Set([ip,np,tp]),d=new Set([Gn,Di,Mo,ra,Jh,ep]),g=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let T=null,A=null;const v=[],E=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let I=!1,k=null,B=null,L=null,D=null;this._outputColorSpace=wn;let j=0,F=0,H=null,G=-1,Y=null;const ne=new Gt,fe=new Gt;let De=null;const te=new ft(0);let ve=0,ye=n.width,Pe=n.height,pe=1,He=null,At=null;const Ve=new Gt(0,0,ye,Pe),nt=new Gt(0,0,ye,Pe);let ot=!1;const J=new wo,_e=new op;let me=!1,Be=!1;const Ye=new Bt,ke=new $,je=new Gt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function sn(){return H===null?pe:1}let z=i;function We(b,O){return n.getContext(b,O)}let mt,xt,Z,Le,Ee,Ne,R,w,W,oe,se,ge,he,ie,re,U,N,K,V,ce,ue,de,Ue;try{const b={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Kh}`),n.addEventListener("webglcontextlost",Te,!1),n.addEventListener("webglcontextrestored",Ze,!1),n.addEventListener("webglcontextcreationerror",we,!1),z===null){const O="webgl2";if(z=We(O,b),z===null)throw We(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(b){throw n.removeEventListener("webglcontextlost",Te,!1),n.removeEventListener("webglcontextrestored",Ze,!1),n.removeEventListener("webglcontextcreationerror",we,!1),wt("WebGLRenderer: "+b.message),b}function qe(){mt=new $w(z),mt.init(),ue=new kb(z,mt),xt=new Fw(z,mt,e,ue),Z=new Ib(z,mt),xt.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),B=z.createFramebuffer(),L=z.createFramebuffer(),D=z.createFramebuffer(),Le=new Qw(z),Ee=new yb,Ne=new Db(z,mt,Z,Ee,xt,ue,Le),R=new qw(C),w=new JM(z),de=new kw(z,w),W=new Yw(z,w,Le,de),oe=new Jw(z,W,w,de,Le),K=new Zw(z,xt,Ne),re=new Ow(Ee),se=new vb(C,R,mt,xt,de,re),ge=new jb(C,Ee),he=new Sb,ie=new Ab(mt),N=new Dw(C,R,Z,oe,y,c),U=new Lb(C,oe,xt),Ue=new Gb(z,Le,xt,Z),V=new Uw(z,mt,Le),ce=new Kw(z,mt,Le),Le.programs=se.programs,C.capabilities=xt,C.extensions=mt,C.properties=Ee,C.renderLists=he,C.shadowMap=U,C.state=Z,C.info=Le}_!==Gn&&(P=new tT(_,n.width,n.height,l,s,r));const ae=new zb(C,z);this.xr=ae,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const b=mt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=mt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(b){b!==void 0&&(pe=b,this.setSize(ye,Pe,!1))},this.getSize=function(b){return b.set(ye,Pe)},this.setSize=function(b,O,ee=!0){if(ae.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=b,Pe=O,n.width=Math.floor(b*pe),n.height=Math.floor(O*pe),ee===!0&&(n.style.width=b+"px",n.style.height=O+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(ye*pe,Pe*pe).floor()},this.setDrawingBufferSize=function(b,O,ee){ye=b,Pe=O,pe=ee,n.width=Math.floor(b*ee),n.height=Math.floor(O*ee),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(_===Gn){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ne)},this.getViewport=function(b){return b.copy(Ve)},this.setViewport=function(b,O,ee,q){b.isVector4?Ve.set(b.x,b.y,b.z,b.w):Ve.set(b,O,ee,q),Z.viewport(ne.copy(Ve).multiplyScalar(sn()).round())},this.getScissor=function(b){return b.copy(nt)},this.setScissor=function(b,O,ee,q){b.isVector4?nt.set(b.x,b.y,b.z,b.w):nt.set(b,O,ee,q),Z.scissor(fe.copy(nt).multiplyScalar(sn()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(b){Z.setScissorTest(ot=b)},this.setOpaqueSort=function(b){He=b},this.setTransparentSort=function(b){At=b},this.getClearColor=function(b){return b.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,ee=!0){let q=0;if(b){let Q=!1;if(H!==null){const Me=H.texture.format;Q=x.has(Me)}if(Q){const Me=H.texture.type,Fe=d.has(Me),Se=N.getClearColor(),Ae=N.getClearAlpha(),be=Se.r,Ke=Se.g,at=Se.b;Fe?(g[0]=be,g[1]=Ke,g[2]=at,g[3]=Ae,z.clearBufferuiv(z.COLOR,0,g)):(M[0]=be,M[1]=Ke,M[2]=at,M[3]=Ae,z.clearBufferiv(z.COLOR,0,M))}else q|=z.COLOR_BUFFER_BIT}O&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),k=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Te,!1),n.removeEventListener("webglcontextrestored",Ze,!1),n.removeEventListener("webglcontextcreationerror",we,!1),N.dispose(),he.dispose(),ie.dispose(),Ne.dispose(),Ee.dispose(),R.dispose(),oe.dispose(),W.dispose(),de.dispose(),Ue.dispose(),se.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",dr),ae.removeEventListener("sessionend",rs),yi.stop()};function Te(b){b.preventDefault(),Jm("WebGLRenderer: Context Lost."),I=!0}function Ze(){Jm("WebGLRenderer: Context Restored."),I=!1;const b=Le.autoReset,O=U.enabled,ee=U.autoUpdate,q=U.needsUpdate,Q=U.type;qe(),Le.autoReset=b,U.enabled=O,U.autoUpdate=ee,U.needsUpdate=q,U.type=Q}function we(b){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function _t(b){const O=b.target;O.removeEventListener("dispose",_t),Xt(O)}function Xt(b){si(b),Ee.remove(b)}function si(b){const O=Ee.get(b).programs;O!==void 0&&(O.forEach(function(ee){se.releaseProgram(ee)}),b.isShaderMaterial&&se.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,ee,q,Q,Me){O===null&&(O=Et);const Fe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Se=ko(b,O,ee,q,Q);Z.setMaterial(q,Fe);let Ae=ee.index,be=1;if(q.wireframe===!0){if(Ae=W.getWireframeAttribute(ee),Ae===void 0)return;be=2}const Ke=ee.drawRange,at=ee.attributes.position;let Ie=Ke.start*be,st=(Ke.start+Ke.count)*be;Me!==null&&(Ie=Math.max(Ie,Me.start*be),st=Math.min(st,(Me.start+Me.count)*be)),Ae!==null?(Ie=Math.max(Ie,0),st=Math.min(st,Ae.count)):at!=null&&(Ie=Math.max(Ie,0),st=Math.min(st,at.count));const Tt=st-Ie;if(Tt<0||Tt===1/0)return;de.setup(Q,q,Se,ee,Ae);let ct,gt=V;if(Ae!==null&&(ct=w.get(Ae),gt=ce,gt.setIndex(ct)),Q.isMesh)q.wireframe===!0?(Z.setLineWidth(q.wireframeLinewidth*sn()),gt.setMode(z.LINES)):gt.setMode(z.TRIANGLES);else if(Q.isLine){let Zt=q.linewidth;Zt===void 0&&(Zt=1),Z.setLineWidth(Zt*sn()),Q.isLineSegments?gt.setMode(z.LINES):Q.isLineLoop?gt.setMode(z.LINE_LOOP):gt.setMode(z.LINE_STRIP)}else Q.isPoints?gt.setMode(z.POINTS):Q.isSprite&&gt.setMode(z.TRIANGLES);if(Q.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))gt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Zt=Q._multiDrawStarts,Oe=Q._multiDrawCounts,rn=Q._multiDrawCount,le=Ae?w.get(Ae).bytesPerElement:1,Xe=Ee.get(q).currentProgram.getUniforms();for(let it=0;it<rn;it++)Xe.setValue(z,"_gl_DrawID",it),gt.render(Zt[it]/le,Oe[it])}else if(Q.isInstancedMesh)gt.renderInstances(Ie,Tt,Q.count);else if(ee.isInstancedBufferGeometry){const Zt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Oe=Math.min(ee.instanceCount,Zt);gt.renderInstances(Ie,Tt,Oe)}else gt.render(Ie,Tt)};function Io(b,O,ee,q){k!==null&&b.isNodeMaterial&&k.setObject(q,b),me===!0&&re.setState(b,ee,!1),b.transparent===!0&&b.side===hi&&b.forceSinglePass===!1?(b.side=Fn,b.needsUpdate=!0,zs(b,O,q),b.side=sr,b.needsUpdate=!0,zs(b,O,q),b.side=hi):zs(b,O,q)}this.compile=function(b,O,ee=null){ee===null&&(ee=b),k!==null&&k.renderStart(b,O,ee),A=ie.get(ee),A.init(O),E.push(A),ee.traverseVisible(function(Q){Q.isLight&&Q.layers.test(O.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),b!==ee&&b.traverseVisible(function(Q){Q.isLight&&Q.layers.test(O.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),A.setupLights(),k!==null&&k.updateLights(A.state.lightsArray),Be=this.localClippingEnabled,me=re.init(this.clippingPlanes,Be),me===!0&&re.setGlobalState(this.clippingPlanes,O),k!==null&&U.render(A.state.shadowsArray,ee,O);const q=new Set;return b.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Me=Q.material;if(Me)if(Array.isArray(Me))for(let Fe=0;Fe<Me.length;Fe++){const Se=Me[Fe];Io(Se,ee,O,Q),q.add(Se)}else Io(Me,ee,O,Q),q.add(Me)}),A=E.pop(),k!==null&&k.renderEnd(),q},this.compileAsync=function(b,O,ee=null){const q=this.compile(b,O,ee);return new Promise(Q=>{function Me(){if(q.forEach(function(Fe){const Ae=Ee.get(Fe).currentProgram;(Ae===void 0||Ae.isReady())&&q.delete(Fe)}),q.size===0){Q(b);return}setTimeout(Me,10)}mt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let ss=null;function ur(b){ss&&ss(b)}function dr(){yi.stop()}function rs(){yi.start()}const yi=new sy;yi.setAnimationLoop(ur),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(b){ss=b,ae.setAnimationLoop(b),b===null?yi.stop():yi.start()},ae.addEventListener("sessionstart",dr),ae.addEventListener("sessionend",rs),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(b,O);const ee=ae.enabled===!0&&ae.isPresenting===!0,q=P!==null&&(H===null||ee)&&P.begin(C,H);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,O,H),A=ie.get(b,E.length),A.init(O),A.state.textureUnits=Ne.getTextureUnits(),E.push(A),Ye.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?_e.setFromArrayCamera(O):J.setFromProjectionMatrix(Ye,mi,O.reversedDepth),Be=this.localClippingEnabled,me=re.init(this.clippingPlanes,Be),T=he.get(b,v.length),T.init(),v.push(T),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Fe=C.xr.getDepthSensingMesh();Fe!==null&&Rn(Fe,O,-1/0,C.sortObjects)}Rn(b,O,0,C.sortObjects),T.finish(),k!==null&&k.updateLights(A.state.lightsArray),C.sortObjects===!0&&T.sort(He,At),Ft=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Ft&&N.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),me===!0&&re.beginShadows();const Q=A.state.shadowsArray;if(U.render(Q,b,O),me===!0&&re.endShadows(),(q&&P.hasRenderPass())===!1){const Fe=T.opaque,Se=T.transmissive;if(A.setupLights(),O.isArrayCamera){const Ae=O.cameras;if(Se.length>0)for(let be=0,Ke=Ae.length;be<Ke;be++){const at=Ae[be];Do(Fe,Se,b,at)}Ft&&N.render(b);for(let be=0,Ke=Ae.length;be<Ke;be++){const at=Ae[be];ma(T,b,at,at.viewport)}}else Se.length>0&&Do(Fe,Se,b,O),Ft&&N.render(b),ma(T,b,O)}H!==null&&F===0&&(Ne.updateMultisampleRenderTarget(H),Ne.updateRenderTargetMipmap(H)),q&&P.end(C),b.isScene===!0&&b.onAfterRender(C,b,O),de.resetDefaultState(),G=-1,Y=null,E.pop(),E.length>0?(A=E[E.length-1],Ne.setTextureUnits(A.state.textureUnits),me===!0&&re.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,k!==null&&k.renderEnd()};function Rn(b,O,ee,q){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)ee=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){const Fe=O.isArrayCamera?_e:J;if(!b.frustumCulled||b.intersectsFrustum(Fe)){q&&je.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ye);const Se=oe.update(b),Ae=b.material;Ae.visible&&T.push(b,Se,Ae,ee,je.z,null,O)}}else if(b.isMesh||b.isLine||b.isPoints){const Fe=O.isArrayCamera?_e:J;if(!b.frustumCulled||b.intersectsFrustum(Fe)){const Se=oe.update(b),Ae=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),je.copy(b.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),je.copy(Se.boundingSphere.center)),je.applyMatrix4(b.matrixWorld).applyMatrix4(Ye)),Array.isArray(Ae)){const be=Se.groups;for(let Ke=0,at=be.length;Ke<at;Ke++){const Ie=be[Ke],st=Ae[Ie.materialIndex];st&&st.visible&&T.push(b,Se,st,ee,je.z,Ie,O)}}else Ae.visible&&T.push(b,Se,Ae,ee,je.z,null,O)}}}const Me=b.children;for(let Fe=0,Se=Me.length;Fe<Se;Fe++)Rn(Me[Fe],O,ee,q)}function ma(b,O,ee,q){const{opaque:Q,transmissive:Me,transparent:Fe}=b;A.setupLightsView(ee),me===!0&&re.setGlobalState(C.clippingPlanes,ee),q&&Z.viewport(ne.copy(q)),Q.length>0&&as(Q,O,ee),Me.length>0&&as(Me,O,ee),Fe.length>0&&as(Fe,O,ee),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Do(b,O,ee,q){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){const Ie=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new Li(1,1,{generateMipmaps:!0,type:Ie?ki:Gn,minFilter:Ss,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}const Me=A.state.transmissionRenderTarget[q.id],Fe=q.viewport||ne;Me.setSize(Fe.z*C.transmissionResolutionScale,Fe.w*C.transmissionResolutionScale);const Se=C.getRenderTarget(),Ae=C.getActiveCubeFace(),be=C.getActiveMipmapLevel();C.setRenderTarget(Me),C.getClearColor(te),ve=C.getClearAlpha(),ve<1&&C.setClearColor(16777215,.5),C.clear(),Ft&&N.render(ee);const Ke=C.toneMapping;C.toneMapping=Ki;const at=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),me===!0&&re.setGlobalState(C.clippingPlanes,q),as(b,ee,q),Ne.updateMultisampleRenderTarget(Me),Ne.updateRenderTargetMipmap(Me),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let st=0,Tt=O.length;st<Tt;st++){const ct=O[st],{object:gt,geometry:Zt,material:Oe,group:rn}=ct;if(Oe.side===hi&&gt.layers.test(q.layers)){const le=Oe.side;Oe.side=Fn,Oe.needsUpdate=!0,fr(gt,ee,q,Zt,Oe,rn),Oe.side=le,Oe.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ne.updateMultisampleRenderTarget(Me),Ne.updateRenderTargetMipmap(Me))}C.setRenderTarget(Se,Ae,be),C.setClearColor(te,ve),at!==void 0&&(q.viewport=at),C.toneMapping=Ke}function as(b,O,ee){const q=O.isScene===!0?O.overrideMaterial:null;for(let Q=0,Me=b.length;Q<Me;Q++){const Fe=b[Q],{object:Se,geometry:Ae,group:be}=Fe;let Ke=Fe.material;Ke.allowOverride===!0&&q!==null&&(Ke=q),Se.layers.test(ee.layers)&&fr(Se,O,ee,Ae,Ke,be)}}function fr(b,O,ee,q,Q,Me){k!==null&&Q.isNodeMaterial&&k.setObject(b,Q),b.onBeforeRender(C,O,ee,q,Q,Me),b.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Q.onBeforeRender(C,O,ee,q,b,Me),Q.transparent===!0&&Q.side===hi&&Q.forceSinglePass===!1?(Q.side=Fn,Q.needsUpdate=!0,C.renderBufferDirect(ee,O,q,Q,b,Me),Q.side=sr,Q.needsUpdate=!0,C.renderBufferDirect(ee,O,q,Q,b,Me),Q.side=hi):C.renderBufferDirect(ee,O,q,Q,b,Me),b.onAfterRender(C,O,ee,q,Q,Me)}function hr(b){let O=0;for(const ee of b)ee.texture!==null&&O++;return O}function zs(b,O,ee){O.isScene!==!0&&(O=Et);const q=Ee.get(b),Q=A.state.lights,Me=A.state.shadowsArray,Fe=Q.state.version,Se=se.getParameters(b,Q.state,Me,O,ee,A.state.lightProbeGridArray),Ae=se.getProgramCacheKey(Se);let be=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;const Ke=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=R.get(b.envMap||q.environment,Ke),q.envMapRotation=q.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,be===void 0&&(b.addEventListener("dispose",_t),be=new Map,q.programs=be,q.programVariants=new Map);let at=be.get(Ae);if(at!==void 0){if(q.currentProgram===at&&q.lightsStateVersion===Fe)return va(b,Se),at}else Se.uniforms=se.getUniforms(b),k!==null&&b.isNodeMaterial&&k.build(b,ee,Se),b.onBeforeCompile(Se,C),at=se.acquireProgram(Se,Ae),be.set(Ae,at),q.uniforms=Se.uniforms;const Ie=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ie.clippingPlanes=re.uniform),va(b,Se),q.needsLights=mr(b),q.lightsStateVersion=Fe,q.needsLights&&(Ie.ambientLightColor.value=Q.state.ambient,Ie.lightProbe.value=Q.state.probe,Ie.sunLights.value=Q.state.sun,Ie.sunLightShadows.value=Q.state.sunShadow,Ie.directionalLights.value=Q.state.directional,Ie.directionalLightShadows.value=Q.state.directionalShadow,Ie.spotLights.value=Q.state.spot,Ie.spotLightShadows.value=Q.state.spotShadow,Ie.rectAreaLights.value=Q.state.rectArea,Ie.ltc_1.value=Q.state.rectAreaLTC1,Ie.ltc_2.value=Q.state.rectAreaLTC2,Ie.pointLights.value=Q.state.point,Ie.pointLightShadows.value=Q.state.pointShadow,Ie.hemisphereLights.value=Q.state.hemi,Ie.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ie.sunShadowCascade.value=Q.state.sunShadowCascade,Ie.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ie.spotLightMatrix.value=Q.state.spotLightMatrix,Ie.spotLightMap.value=Q.state.spotLightMap,Ie.pointShadowMatrix.value=Q.state.pointShadowMatrix),q.numLightProbeGrids=hr(A.state.lightProbeGridArray),q.currentProgram=at,q.uniformsList=null,at}function ga(b,O,ee,q,Q){const Me=Ee.get(b),Fe=Me.currentProgram.id+","+q+","+Q;let Se=Me.programVariants.get(Fe);return Se===void 0?(Se=zs(b,O,ee),Me.programVariants.set(Fe,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=q,Me.toneMapping=Q),Se}function xa(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=Ql.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function va(b,O){const ee=Ee.get(b);ee.outputColorSpace=O.outputColorSpace,ee.batching=O.batching,ee.batchingColor=O.batchingColor,ee.instancing=O.instancing,ee.instancingColor=O.instancingColor,ee.instancingMorph=O.instancingMorph,ee.skinning=O.skinning,ee.morphTargets=O.morphTargets,ee.morphNormals=O.morphNormals,ee.morphColors=O.morphColors,ee.morphTargetsCount=O.morphTargetsCount,ee.numClippingPlanes=O.numClippingPlanes,ee.numIntersection=O.numClipIntersection,ee.vertexAlphas=O.vertexAlphas,ee.vertexTangents=O.vertexTangents,ee.toneMapping=O.toneMapping}function ko(b,O,ee,q,Q){O.isScene!==!0&&(O=Et),Ne.resetTextureUnits();const Me=O.fog,Fe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,Se=H===null?C.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:vt.workingColorSpace,Ae=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,be=R.get(q.envMap||Fe,Ae),Ke=q.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,at=!!ee.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ie=!!ee.morphAttributes.position,st=!!ee.morphAttributes.normal,Tt=!!ee.morphAttributes.color;let ct=Ki;q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ct=C.toneMapping);const gt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Zt=gt!==void 0?gt.length:0,Oe=Ee.get(q),rn=A.state.lights;if(me===!0&&(Be===!0||b!==Y)){const dt=b===Y&&q.id===G;re.setState(q,b,dt)}let le=!1,Xe=!1;q.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==rn.state.version||Q.isBatchedMesh&&Oe.batching===!1||!Q.isBatchedMesh&&Oe.batching===!0||Q.isBatchedMesh&&Oe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Oe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Oe.instancing===!1||!Q.isInstancedMesh&&Oe.instancing===!0||Q.isSkinnedMesh&&Oe.skinning===!1||!Q.isSkinnedMesh&&Oe.skinning===!0||Q.isInstancedMesh&&Oe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Oe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Oe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Oe.instancingMorph===!1&&Q.morphTexture!==null||Oe.envMap!==be||q.fog===!0&&Oe.fog!==Me||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==re.numPlanes||Oe.numIntersection!==re.numIntersection)||Oe.vertexAlphas!==Ke||Oe.vertexTangents!==at||Oe.morphTargets!==Ie||Oe.morphNormals!==st||Oe.morphColors!==Tt||Oe.morphTargetsCount!==Zt||Oe.numLightProbeGrids!==hr(A.state.lightProbeGridArray)?le=!0:(Oe.outputColorSpace!==Se||Oe.toneMapping!==ct)&&(Xe=!0):(le=!0,Oe.__version=q.version);let it=Oe.currentProgram;(le===!0||Xe===!0)&&(it=Xe===!0?ga(q,O,Q,Se,ct):zs(q,O,Q),k&&q.isNodeMaterial&&k.onUpdateProgram(q,it,Oe));let $t=!1,$e=!1,_i=!1;const ut=it.getUniforms(),Nt=Oe.uniforms;if(Z.useProgram(it.program)&&($t=!0,$e=!0,_i=!0),q.id!==G&&(G=q.id,$e=!0),$t||Y!==b){Z.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ut.setValue(z,"projectionMatrix",b.projectionMatrix),ut.setValue(z,"viewMatrix",b.matrixWorldInverse);const Ot=ut.map.cameraPosition;Ot!==void 0&&Ot.setValue(z,ke.setFromMatrixPosition(b.matrixWorld)),xt.logarithmicDepthBuffer&&ut.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ut.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),Y!==b&&(Y=b,$e=!0,_i=!0)}if(Oe.needsLights&&(rn.state.sunShadowMap.length>0&&ut.setValue(z,"sunShadowMap",rn.state.sunShadowMap,Ne),rn.state.directionalShadowMap.length>0&&ut.setValue(z,"directionalShadowMap",rn.state.directionalShadowMap,Ne),rn.state.spotShadowMap.length>0&&ut.setValue(z,"spotShadowMap",rn.state.spotShadowMap,Ne),rn.state.pointShadowMap.length>0&&ut.setValue(z,"pointShadowMap",rn.state.pointShadowMap,Ne)),Q.isSkinnedMesh){ut.setOptional(z,Q,"bindMatrix"),ut.setOptional(z,Q,"bindMatrixInverse");const dt=Q.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),ut.setValue(z,"boneTexture",dt.boneTexture,Ne))}Q.isBatchedMesh&&(ut.setOptional(z,Q,"batchingTexture"),ut.setValue(z,"batchingTexture",Q._matricesTexture,Ne),ut.setOptional(z,Q,"batchingIdTexture"),ut.setValue(z,"batchingIdTexture",Q._indirectTexture,Ne),ut.setOptional(z,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ut.setValue(z,"batchingColorTexture",Q._colorsTexture,Ne));const Pt=ee.morphAttributes;if((Pt.position!==void 0||Pt.normal!==void 0||Pt.color!==void 0)&&K.update(Q,ee,it),($e||Oe.receiveShadow!==Q.receiveShadow)&&(Oe.receiveShadow=Q.receiveShadow,ut.setValue(z,"receiveShadow",Q.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Nt.envMapIntensity.value=O.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=Vb()),$e){if(ut.setValue(z,"toneMappingExposure",C.toneMappingExposure),Oe.needsLights&&pr(Nt,_i),Me&&q.fog===!0&&ge.refreshFogUniforms(Nt,Me),ge.refreshMaterialUniforms(Nt,q,pe,Pe,A.state.transmissionRenderTarget[b.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){const dt=S;let Ot=0;for(const ri of A.state.lightProbeGridArray)ri.texture!==null&&(dt.textures[Ot]=ri.texture,dt.min[Ot]=ri.boundingBox.min,dt.max[Ot]=ri.boundingBox.max,dt.resolution[Ot]=ri.resolution,Ot++);for(const ri in dt)dt[ri].length=Ot;Nt.probesSH.value=dt.textures,Nt.probesMin.value=dt.min,Nt.probesMax.value=dt.max,Nt.probesResolution.value=dt.resolution}Ql.upload(z,xa(Oe),Nt,Ne)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ql.upload(z,xa(Oe),Nt,Ne),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ut.setValue(z,"center",Q.center),ut.setValue(z,"modelViewMatrix",Q.modelViewMatrix),ut.setValue(z,"normalMatrix",Q.normalMatrix),ut.setValue(z,"modelMatrix",Q.matrixWorld),q.uniformsGroups!==void 0){const dt=q.uniformsGroups;for(let Ot=0,ri=dt.length;Ot<ri;Ot++){const ya=dt[Ot];Ue.update(ya,it),Ue.bind(ya,it)}}return it}function pr(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function mr(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(b,O,ee){const q=Ee.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ee.get(b.texture).__webglTexture=O,Ee.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:ee,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){const ee=Ee.get(b);ee.__webglFramebuffer=O,ee.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,ee=0){H=b,j=O,F=ee;let q=null,Q=!1,Me=!1;if(b){const Se=Ee.get(b);if(Se.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer(z.FRAMEBUFFER,Se.__webglFramebuffer),ne.copy(b.viewport),fe.copy(b.scissor),De=b.scissorTest,Z.viewport(ne),Z.scissor(fe),Z.setScissorTest(De),G=-1;return}else if(Se.__webglFramebuffer===void 0)Ne.setupRenderTarget(b);else if(Se.__hasExternalTextures)Ne.rebindTextures(b,Ee.get(b.texture).__webglTexture,Ee.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ke=b.depthTexture;if(Se.__boundDepthTexture!==Ke){if(Ke!==null&&Ee.has(Ke)&&(b.width!==Ke.image.width||b.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(b)}}const Ae=b.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Me=!0);const be=Ee.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(be[O])?q=be[O][ee]:q=be[O],Q=!0):b.samples>0&&Ne.useMultisampledRTT(b)===!1?q=Ee.get(b).__webglMultisampledFramebuffer:Array.isArray(be)?q=be[ee]:q=be,ne.copy(b.viewport),fe.copy(b.scissor),De=b.scissorTest}else ne.copy(Ve).multiplyScalar(pe).floor(),fe.copy(nt).multiplyScalar(pe).floor(),De=ot;if(ee!==0&&(q=B),Z.bindFramebuffer(z.FRAMEBUFFER,q)&&Z.drawBuffers(b,q),Z.viewport(ne),Z.scissor(fe),Z.setScissorTest(De),Q){const Se=Ee.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,ee)}else if(Me){const Se=O;for(let Ae=0;Ae<b.textures.length;Ae++){const be=Ee.get(b.textures[Ae]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ae,be.__webglTexture,ee,Se)}}else if(b!==null&&ee!==0){const Se=Ee.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Se.__webglTexture,ee)}G=-1};function Ui(b){const O=Ee.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=xt.textureFormatReadable(b.format),O.__typeReadable=xt.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,ee,q,Q,Me,Fe,Se=0){if(!(b&&b.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ee.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ae=Ae[Fe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){Z.bindFramebuffer(z.FRAMEBUFFER,Ae);try{const be=b.textures[Se],Ke=be.format,at=be.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Se);const Ie=Ui(be);if(Ie.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-q&&ee>=0&&ee<=b.height-Q&&z.readPixels(O,ee,q,Q,ue.convert(Ke),ue.convert(at),Me)}finally{const be=H!==null?Ee.get(H).__webglFramebuffer:null;Z.bindFramebuffer(z.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(b,O,ee,q,Q,Me,Fe,Se=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ee.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ae=Ae[Fe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(O>=0&&O<=b.width-q&&ee>=0&&ee<=b.height-Q){Z.bindFramebuffer(z.FRAMEBUFFER,Ae);const be=b.textures[Se],Ke=be.format,at=be.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Se);const Ie=Ui(be);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,st),z.bufferData(z.PIXEL_PACK_BUFFER,Me.byteLength,z.STREAM_READ),z.readPixels(O,ee,q,Q,ue.convert(Ke),ue.convert(at),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Tt=H!==null?Ee.get(H).__webglFramebuffer:null;Z.bindFramebuffer(z.FRAMEBUFFER,Tt);const ct=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await lM(z,ct,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,st),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Me),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(st),z.deleteSync(ct),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,ee=0){const q=Math.pow(2,-ee),Q=Math.floor(b.image.width*q),Me=Math.floor(b.image.height*q),Fe=O!==null?O.x:0,Se=O!==null?O.y:0;Ne.setTexture2D(b,0),z.copyTexSubImage2D(z.TEXTURE_2D,ee,0,0,Fe,Se,Q,Me),Z.unbindTexture()},this.copyTextureToTexture=function(b,O,ee=null,q=null,Q=0,Me=0){let Fe,Se,Ae,be,Ke,at,Ie,st,Tt;const ct=b.isCompressedTexture?b.mipmaps[Me]:b.image;if(ee!==null)Fe=ee.max.x-ee.min.x,Se=ee.max.y-ee.min.y,Ae=ee.isBox3?ee.max.z-ee.min.z:1,be=ee.min.x,Ke=ee.min.y,at=ee.isBox3?ee.min.z:0;else{const ut=Math.pow(2,-Q);Fe=Math.floor(ct.width*ut),Se=Math.floor(ct.height*ut),b.isDataArrayTexture?Ae=ct.depth:b.isData3DTexture?Ae=Math.floor(ct.depth*ut):Ae=1,be=0,Ke=0,at=0}q!==null?(Ie=q.x,st=q.y,Tt=q.z):(Ie=0,st=0,Tt=0);const gt=ue.convert(O.format),Zt=ue.convert(O.type);let Oe;O.isData3DTexture?(Ne.setTexture3D(O,0),Oe=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ne.setTexture2DArray(O,0),Oe=z.TEXTURE_2D_ARRAY):(Ne.setTexture2D(O,0),Oe=z.TEXTURE_2D),Z.activeTexture(z.TEXTURE0),Z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),Z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Z.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);const rn=Z.getParameter(z.UNPACK_ROW_LENGTH),le=Z.getParameter(z.UNPACK_IMAGE_HEIGHT),Xe=Z.getParameter(z.UNPACK_SKIP_PIXELS),it=Z.getParameter(z.UNPACK_SKIP_ROWS),$t=Z.getParameter(z.UNPACK_SKIP_IMAGES);Z.pixelStorei(z.UNPACK_ROW_LENGTH,ct.width),Z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ct.height),Z.pixelStorei(z.UNPACK_SKIP_PIXELS,be),Z.pixelStorei(z.UNPACK_SKIP_ROWS,Ke),Z.pixelStorei(z.UNPACK_SKIP_IMAGES,at);const $e=b.isDataArrayTexture||b.isData3DTexture,_i=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const ut=Ee.get(b),Nt=Ee.get(O),Pt=Ee.get(ut.__renderTarget),dt=Ee.get(Nt.__renderTarget);Z.bindFramebuffer(z.READ_FRAMEBUFFER,Pt.__webglFramebuffer),Z.bindFramebuffer(z.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Ot=0;Ot<Ae;Ot++)$e&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ee.get(b).__webglTexture,Q,at+Ot),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ee.get(O).__webglTexture,Me,Tt+Ot)),z.blitFramebuffer(be,Ke,be+Fe,Ke+Se,Ie,st,Ie+Fe,st+Se,z.DEPTH_BUFFER_BIT,z.NEAREST);Z.bindFramebuffer(z.READ_FRAMEBUFFER,null),Z.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Q!==0||b.isRenderTargetTexture||Ee.has(b)){const ut=Ee.get(b),Nt=Ee.get(O);Z.bindFramebuffer(z.READ_FRAMEBUFFER,L),Z.bindFramebuffer(z.DRAW_FRAMEBUFFER,D);for(let Pt=0;Pt<Ae;Pt++)$e?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ut.__webglTexture,Q,at+Pt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ut.__webglTexture,Q),_i?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.__webglTexture,Me,Tt+Pt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Nt.__webglTexture,Me),Q!==0?z.blitFramebuffer(be,Ke,be+Fe,Ke+Se,Ie,st,Ie+Fe,st+Se,z.COLOR_BUFFER_BIT,z.NEAREST):_i?z.copyTexSubImage3D(Oe,Me,Ie,st,Tt+Pt,be,Ke,Fe,Se):z.copyTexSubImage2D(Oe,Me,Ie,st,be,Ke,Fe,Se);Z.bindFramebuffer(z.READ_FRAMEBUFFER,null),Z.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else _i?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Oe,Me,Ie,st,Tt,Fe,Se,Ae,gt,Zt,ct.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Oe,Me,Ie,st,Tt,Fe,Se,Ae,gt,ct.data):z.texSubImage3D(Oe,Me,Ie,st,Tt,Fe,Se,Ae,gt,Zt,ct):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Me,Ie,st,Fe,Se,gt,Zt,ct.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Me,Ie,st,ct.width,ct.height,gt,ct.data):z.texSubImage2D(z.TEXTURE_2D,Me,Ie,st,Fe,Se,gt,Zt,ct);Z.pixelStorei(z.UNPACK_ROW_LENGTH,rn),Z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,le),Z.pixelStorei(z.UNPACK_SKIP_PIXELS,Xe),Z.pixelStorei(z.UNPACK_SKIP_ROWS,it),Z.pixelStorei(z.UNPACK_SKIP_IMAGES,$t),Me===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Oe),Z.unbindTexture()},this.initRenderTarget=function(b){Ee.get(b).__webglFramebuffer===void 0&&Ne.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ne.setTextureCube(b,0):b.isData3DTexture?Ne.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ne.setTexture2DArray(b,0):Ne.setTexture2D(b,0),Z.unbindTexture()},this.resetState=function(){j=0,F=0,H=null,Z.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),n.unpackColorSpace=vt._getUnpackColorSpace()}}const hp=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),bt=(t,e,n)=>t+(e-t)*hp(n),Nn=(t,e,n)=>{const i=hp((n-t)/Math.max(1e-4,e-t));return i*i*(3-2*i)},Xb=[{label:"01 • GA 15M",color:"#0284c7",accent:"#bae6fd"},{label:"02 • ALGO & DS",color:"#7c3aed",accent:"#ddd6fe"},{label:"03 • OS & DBMS",color:"#059669",accent:"#a7f3d0"},{label:"04 • CN & COA",color:"#d97706",accent:"#fde68a"},{label:"05 • ML & MATH",color:"#dc2626",accent:"#fecaca"}],Hi=[{id:0,targetP:.12,durationSec:3.5,tag:"01 • Open Sea Voyage",title:"Sailing Open Ocean Past Coastal Buoys & Lighthouse",desc:"Under golden dawn skies, the flagship container ship glides across deep sapphire waves past blinking sea buoys toward the coast.",icon:vS},{id:1,targetP:.24,durationSec:4.5,tag:"02 • Anchor Touchdown",title:"Arriving Near Land — Dropping Steel Anchor to Seabed",desc:"Approaching the illuminated coastline, the captain slows the ship and drops the heavy steel anchor down to the seabed.",icon:Y_},{id:2,targetP:.38,durationSec:4,tag:"03 • Lower & Load Boat",title:"Small Cruiser Lowered — Fitting All 5 GATE Containers",desc:"The vibrant cruiser lowers from the ship's davits into the water channel while all 5 color-coded GATE containers are fitted aboard.",icon:Xm},{id:3,targetP:.5,durationSec:3.5,tag:"04 • Coastal Run",title:"Driving Along the Coastline Toward Port Skyline",desc:"Cruising parallel along the side of the land with coastal mountains, warehouses, and the towering port skyline ahead.",icon:iS},{id:4,targetP:.64,durationSec:4,tag:"05 • Cabin Turn & Ropes",title:"Cabin View: Turning Right & Throwing Mooring Ropes",desc:"Seeing the massive illuminated docking station ahead, you turn right toward the pier, throw mooring ropes to the bollards, and dock.",icon:qh},{id:5,targetP:.86,durationSec:4.8,tag:"06 • Crane Loads 5-Car Train",title:"Freight Train Arrives — Gantry Crane Loads 5 Containers",desc:"The colorful freight train rolls onto the dockside track as the gantry crane hoists all 5 containers one by one onto 5 cars.",icon:Xm},{id:6,targetP:1,durationSec:3.8,tag:"07 • Train Enters Tunnel",title:"All 5 Cars Filled — Express Train Surges Into Mountain Tunnel",desc:"With all 5 containers locked, the locomotive's beam ignites and drives the express train straight into the neon-lit mountain tunnel.",icon:ES}];function qb(t,e,n){const i=document.createElement("canvas");i.width=256,i.height=128;const s=i.getContext("2d");s.fillStyle=e,s.fillRect(0,0,256,128);for(let o=0;o<256;o+=12)s.fillStyle="rgba(0,0,0,0.18)",s.fillRect(o,0,5,128),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(o+5,0,2,128);s.strokeStyle="rgba(255,255,255,0.35)",s.lineWidth=5,s.strokeRect(3,3,250,122),s.fillStyle="rgba(15, 23, 42, 0.8)",s.fillRect(22,36,212,56),s.strokeStyle=n,s.lineWidth=2,s.strokeRect(22,36,212,56),s.fillStyle="#f8fafc",s.font="bold 19px Inter, system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(t,128,58),s.fillStyle=n,s.font="600 10px ui-monospace, monospace",s.fillText("GATE 2027 • VERIFIED",128,79);const r=new lp(i);return r.colorSpace=wn,r}function $b(){const t=document.createElement("canvas");t.width=1024,t.height=256;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,1024,256);n.addColorStop(0,"#0f172a"),n.addColorStop(.5,"#1e1b4b"),n.addColorStop(1,"#0c4a6e"),e.fillStyle=n,e.fillRect(0,0,1024,256),e.strokeStyle="#38bdf8",e.lineWidth=8,e.strokeRect(8,8,1008,240),e.fillStyle="#38bdf8",e.font="bold 30px ui-monospace, monospace",e.textAlign="center",e.fillText("BERTH 01  •  AUTOMATED RAIL INTERCHANGE",512,68),e.fillStyle="#ffffff",e.font="bold 62px Inter, system-ui, sans-serif",e.fillText("GATE 2027 PORT TERMINAL",512,145),e.fillStyle="#34d399",e.font="bold 26px Inter, system-ui, sans-serif",e.fillText("IITM MARITIME LOGISTICS  •  EXPRESS EXAM RAIL",512,206);const i=new lp(t);return i.colorSpace=wn,i}function Yb(){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d");e.fillStyle="#334155",e.fillRect(0,0,512,256),e.strokeStyle="rgba(15, 23, 42, 0.28)",e.lineWidth=2;for(let i=0;i<512;i+=64)e.beginPath(),e.moveTo(i,0),e.lineTo(i,256),e.stroke();for(let i=0;i<512;i+=32)e.fillStyle=i/32%2===0?"#facc15":"#0f172a",e.fillRect(i,0,32,14);const n=new lp(t);return n.wrapS=So,n.wrapT=So,n.repeat.set(8,2),n.colorSpace=wn,n}function Kb(){const t=new Mn,e=new tt({color:1976635,roughness:.7}),n=new tt({color:16347926,roughness:.5}),i=new tt({color:15843965,roughness:.6}),s=new tt({color:16436245,roughness:.3,metalness:.2}),r=new Ge(new St(.9,1.3,.45),e);r.position.y=.65,r.castShadow=!0,t.add(r);const o=new Ge(new St(1.05,1.25,.55),n);o.position.y=1.9,o.castShadow=!0,t.add(o);const l=new Ge(new Zs(.36,12,12),i);l.position.y=2.85,l.castShadow=!0,t.add(l);const c=new Ge(new Zs(.4,12,10,0,Math.PI*2,0,Math.PI*.55),s);return c.position.y=2.92,t.add(c),t}function Qb({activeField:t="CS",fieldName:e="Computer Science & IT",health:n,onStartExam:i,onScrollToHub:s}){var I;const r=X.useRef(null),o=X.useRef(null),l=X.useRef(0),c=X.useRef(0),u=X.useRef(.11),h=X.useRef({x:0,y:0}),m=X.useRef(!0),f=X.useRef(!1),[p,y]=X.useState(0),[_,x]=X.useState(!1),[d,g]=X.useState(-1),[M,S]=X.useState({x:0,y:0});X.useEffect(()=>{const k=r.current;if(!k||typeof IntersectionObserver>"u")return;const B=new IntersectionObserver(([L])=>{m.current=L.isIntersecting},{threshold:.05});return B.observe(k),()=>B.disconnect()},[]),X.useEffect(()=>{const k=()=>{if(f.current)return;const B=r.current;if(!B)return;const L=B.getBoundingClientRect(),D=Math.max(300,B.offsetHeight-window.innerHeight*.92),j=hp(-L.top/D);u.current=.12,l.current=j};return k(),window.addEventListener("scroll",k,{passive:!0}),window.addEventListener("resize",k),()=>{window.removeEventListener("scroll",k),window.removeEventListener("resize",k)}},[]),X.useEffect(()=>{const k=o.current;if(!k)return;const B=new Wb({antialias:!0,powerPreference:"high-performance"});B.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),B.shadowMap.enabled=!0,B.shadowMap.type=Ev,B.toneMapping=Qh,B.toneMappingExposure=1.12,B.domElement.style.width="100%",B.domElement.style.height="100%",B.domElement.style.display="block",k.innerHTML="",k.appendChild(B.domElement);const L=new AM,D=new ft(795720);L.background=D,L.fog=new ap(1125199,.0036);const j=new jn(54,16/9,.5,620),F=new VM(12248829,988970,1.05);L.add(F);const H=new KM(16772565,2.4);H.position.set(55,78,42),H.castShadow=!0,H.shadow.mapSize.set(1024,1024),H.shadow.camera.near=10,H.shadow.camera.far=240;const G=105;H.shadow.camera.left=-G,H.shadow.camera.right=G,H.shadow.camera.top=G,H.shadow.camera.bottom=-G,L.add(H);const Y=new $M(3718648,1.2,160);Y.position.set(65,36,10),L.add(Y);const ne=new Ge(new Zs(14,20,20),new ja({color:16639626}));ne.position.set(150,62,-160),L.add(ne);const fe=new tt({color:14742270,roughness:.9,transparent:!0,opacity:.72}),De=[];for(let le=0;le<10;le++){const Xe=new Mn;for(let it=0;it<3;it++){const $t=new Ge(new Zs(5+it*1.4,10,10),fe);$t.position.set((it-1)*5.5,it%2*1.5,0),$t.scale.set(1.5,.7,1),Xe.add($t)}Xe.position.set(-100+le*42,48+le%3*8,-95-le%4*20),L.add(Xe),De.push(Xe)}const te=[1981023,3223169,1976635,1002588];for(let le=0;le<12;le++){const Xe=28+le%4*14,it=22+le%3*10,$t=new Ge(new Ja(it,Xe,7),new tt({color:te[le%te.length],roughness:.92}));$t.position.set(-20+le*34,Xe*.45,92+le%2*18),L.add($t)}const ve=new oa(540,360,64,48);ve.rotateX(-Math.PI/2);const ye=ve.attributes.position,Pe=new Float32Array(ye.count);for(let le=0;le<ye.count;le++)Pe[le]=ye.getY(le);const pe=new tt({color:813982,roughness:.14,metalness:.58,transparent:!0,opacity:.85}),He=new Ge(ve,pe);He.position.set(-20,0,-20),He.receiveShadow=!0,L.add(He);const At=new tt({color:1096065,emissive:1096065,emissiveIntensity:.9}),Ve=new tt({color:16007006,emissive:16007006,emissiveIntensity:.9}),nt=[];for(let le=0;le<4;le++){const Xe=new Ge(new Sn(.6,1.1,2.8,10),le%2===0?At:Ve);Xe.position.set(-55+le*32,1,le%2===0?-42:-8),L.add(Xe),nt.push(Xe)}const ot=new oa(480,320,1,1);ot.rotateX(-Math.PI/2);const J=new tt({color:795192,roughness:.95}),_e=new Ge(ot,J);_e.position.set(-40,-9.5,0),L.add(_e);const me=new Ge(new up(1.2,2.2,24),new ja({color:8246268,side:hi,transparent:!0,opacity:0}));me.rotation.x=-Math.PI/2,L.add(me);const Be=new Mn;L.add(Be);const Ye=Yb(),ke=new tt({map:Ye,roughness:.82,metalness:.12}),je=new tt({color:1976635,roughness:.45,metalness:.75}),Et=new Ge(new St(270,6.5,76),ke);Et.position.set(155,1.2,38),Et.receiveShadow=!0,Be.add(Et);const Ft=new Ge(new St(270,1.4,1.2),new tt({color:3718648,emissive:165063,emissiveIntensity:.65}));Ft.position.set(155,4.1,.2),Be.add(Ft);const sn=new tt({color:16436245,roughness:.35,metalness:.3});for(let le=30;le<=250;le+=22){const Xe=new Ge(new Sn(.55,.7,1.5,10),sn);Xe.position.set(le,5.1,1.6),Be.add(Xe)}for(let le=44;le<=200;le+=52){const Xe=new Ge(new Sn(.35,.5,20,8),je);Xe.position.set(le,14,46);const it=new Ge(new St(3.2,1,1.4),new tt({color:16707722,emissive:16638023,emissiveIntensity:1.4}));it.position.set(le,24,45),Be.add(Xe,it)}const z=$b(),We=new Ge(new St(44,11,1.2),new tt({map:z,emissive:1976635,emissiveIntensity:.35,roughness:.35}));We.position.set(86,22,50),Be.add(We);for(const le of[68,104]){const Xe=new Ge(new Sn(.5,.6,18,8),je);Xe.position.set(le,13,50),Be.add(Xe)}const mt=new Ge(new St(10,22,10),new tt({color:1976635,roughness:.5}));mt.position.set(132,15,54);const xt=new Ge(new St(14,6,14),new tt({color:3718648,emissive:165063,emissiveIntensity:.55,roughness:.15,metalness:.7}));xt.position.set(132,28,54);const Z=new Ge(new St(16,1.2,16),new tt({color:16317180,roughness:.3}));Z.position.set(132,31.6,54),Be.add(mt,xt,Z);const Le=new tt({color:9741240,metalness:.9,roughness:.25});for(const le of[25.8,30.2]){const Xe=new Ge(new St(265,.45,.35),Le);Xe.position.set(155,4.6,le),Be.add(Xe)}const Ee=new tt({color:2696484,roughness:.9});for(let le=24;le<=282;le+=3.5){const Xe=new Ge(new St(.9,.3,6.2),Ee);Xe.position.set(le,4.4,28),Be.add(Xe)}const Ne=[959977,9133302,1096065,16096779];for(let le=0;le<4;le++){const Xe=new Ge(new St(22,11+le%2*4,14),new tt({color:1976635,roughness:.7}));Xe.position.set(42+le*38,10,62);const it=new Ge(new St(23,1.4,15),new tt({color:Ne[le],emissive:Ne[le],emissiveIntensity:.35}));it.position.set(42+le*38,16+le%2*4,62),Be.add(Xe,it)}const R=new Ge(new Sn(1.6,2.6,22,12),new tt({color:16317180,roughness:.4}));R.position.set(24,15,6);const w=new Ge(new Zs(1.8,12,12),new tt({color:16707722,emissive:16436245,emissiveIntensity:1.4}));w.position.set(24,27,6),Be.add(R,w);const W=new Mn;W.position.set(250,4.4,28);const oe=new Ge(new Sn(11.5,12.5,66,20,1,!1,0,Math.PI),new tt({color:1976635,roughness:.85}));oe.rotation.z=Math.PI/2,oe.rotation.y=Math.PI/2,oe.position.y=1;const se=new Ge(new Dc(9.2,1.1,10,24,Math.PI),new tt({color:5195493,emissive:3718648,emissiveIntensity:.7,roughness:.3}));se.rotation.y=Math.PI/2,se.position.set(-33,1.2,0);const ge=new Ge(new cp(8.6,20,0,Math.PI),new ja({color:132631,side:hi}));ge.rotation.y=Math.PI/2,ge.position.set(-32.2,1.2,0),W.add(oe,se,ge),L.add(W);const he=new Mn;L.add(he);const ie=new tt({color:993602,roughness:.45,metalness:.35}),re=new tt({color:10033947,roughness:.5}),U=new tt({color:1981023,roughness:.6}),N=new tt({color:16317180,roughness:.35}),K=new Ge(new St(44,6.5,16),ie);K.position.set(-4,3.2,0),K.castShadow=!0,K.receiveShadow=!0,he.add(K);const V=new Ge(new St(45,2.2,15.2),re);V.position.set(-4,.2,0),he.add(V);const ce=new Ja(8.2,14,4);ce.rotateY(Math.PI/4),ce.rotateZ(-Math.PI/2);const ue=new Ge(ce,ie);ue.scale.set(1,.72,1.38),ue.position.set(24.5,3.6,0),ue.castShadow=!0,he.add(ue);const de=new Ge(new St(42,.5,15.2),U);de.position.set(-3.5,6.6,0),de.receiveShadow=!0,he.add(de);const Ue=new Ge(new St(9,7,13.5),N);Ue.position.set(-20,10.2,0),Ue.castShadow=!0;const qe=new Ge(new St(6.5,3.6,15),N);qe.position.set(-19.5,15.5,0);const ae=new Ge(new Sn(1.4,1.8,5,12),new tt({color:15357964,roughness:.4}));ae.position.set(-23.5,15.2,0),he.add(Ue,qe,ae);const Te=new Mn;Te.position.set(4,7,6.5);const Ze=new Ge(new Sn(.65,.85,9,10),new tt({color:16096779,roughness:.4}));Ze.position.y=4.5;const we=new Ge(new St(.8,.8,12),new tt({color:16498468,roughness:.4}));we.position.set(0,8.8,5),we.rotation.x=-.22,Te.add(Ze,we),he.add(Te);const _t=new Mn;_t.position.set(22,4.5,7.2);const Xt=new Ge(new Dc(1.3,.34,8,14,Math.PI),je);Xt.rotation.z=Math.PI;const si=new Ge(new Sn(.24,.24,2.8,8),je);si.position.y=.6,_t.add(Xt,si),he.add(_t);const Io=new tt({color:6583435,metalness:.85,roughness:.3}),ss=new Ge(new Sn(.15,.15,1,6),Io);ss.position.set(22,4.5,7.2),he.add(ss);const ur=new Mn,dr=new Ge(new St(16,2.4,7),new tt({color:165063,roughness:.35}));dr.position.y=1.1,dr.castShadow=!0;const rs=new Ge(new Ja(3.5,5.5,4),new tt({color:223649,roughness:.35}));rs.rotation.y=Math.PI/4,rs.rotation.z=-Math.PI/2,rs.scale.set(1,.7,1.3),rs.position.set(10.5,1.2,0);const yi=new Ge(new St(4.2,2.6,4.6),N);yi.position.set(-5,3.2,0),ur.add(dr,rs,yi),L.add(ur);const Rn=new Mn;Rn.position.set(82,4.4,16);const ma=new tt({color:14753096,roughness:.4,metalness:.4}),Do=new St(1.8,32,1.8);for(const le of[-10,10])for(const Xe of[-8,8]){const it=new Ge(Do,ma);it.position.set(le,16,Xe),it.castShadow=!0,Rn.add(it)}const as=new Ge(new St(24,2.2,64),ma);as.position.set(0,32,-2),as.castShadow=!0,Rn.add(as);const fr=new Ge(new St(6,1.8,6),new tt({color:16436245,roughness:.3}));fr.position.set(0,30.2,0),Rn.add(fr);const hr=new Ge(new St(7.2,.7,3.6),je);hr.position.set(0,24,0),Rn.add(hr);const zs=new ja({color:14870768}),ga=new Ge(new Sn(.12,.12,1,6),zs);Rn.add(ga),L.add(Rn);const xa=new Qv({color:16707722}),va=new bn().setFromPoints([new $,new $]),ko=new bn().setFromPoints([new $,new $]),pr=new xg(va,xa),mr=new xg(ko,xa);pr.visible=!1,mr.visible=!1,L.add(pr,mr);const Ui=new Mn;Ui.position.set(-40,4.8,28),L.add(Ui);const b=new Mn;b.position.set(42,0,0);const O=new Ge(new St(13,4.6,4.2),new tt({color:959977,metalness:.5,roughness:.3}));O.position.y=2.8,O.castShadow=!0;const ee=new Ge(new St(4.5,5.4,4.3),new tt({color:988970,roughness:.3}));ee.position.set(3.2,3.2,0);const q=new XM(16707722,.4,65,.45,.5);q.position.set(6.8,3.4,0),q.target.position.set(35,1,0),b.add(O,ee,q,q.target),Ui.add(b);const Q=[27,15.5,4,-7.5,-19],Me=new tt({color:4674921,metalness:.6,roughness:.45}),Fe=new tt({color:988970,metalness:.8,roughness:.3});for(const le of Q){const Xe=new Ge(new St(10.2,.8,4.2),Me);Xe.position.set(le,1,0),Xe.castShadow=!0,Xe.receiveShadow=!0,Ui.add(Xe);for(const it of[le-3.6,le+3.6])for(const $t of[-2,2]){const $e=new Ge(new Sn(.65,.65,.35,10),Fe);$e.rotation.x=Math.PI/2,$e.position.set(it,.5,$t),Ui.add($e)}}const Se=[],Ae=Xb.map(le=>{const Xe=qb(le.label,le.color,le.accent);Se.push(Xe);const it=new tt({map:Xe,roughness:.42,metalness:.25}),$t=new Ge(new St(8.8,3.6,3.6),it);return $t.castShadow=!0,$t.receiveShadow=!0,L.add($t),$t}),be=Kb();L.add(be);const Ke=()=>{const le=k.clientWidth,Xe=k.clientHeight;le>0&&Xe>0&&(B.setSize(le,Xe,!1),j.aspect=le/Xe,j.updateProjectionMatrix())};Ke();const at=new ResizeObserver(Ke);at.observe(k);let Ie=null,st=performance.now(),Tt=0;const ct=new $,gt=new $,Zt=new $(-42,26,36),Oe=new $(-12,3,-10),rn=le=>{if(Ie=requestAnimationFrame(rn),document.hidden||!m.current){st=le;return}const Xe=Math.min(.05,(le-st)/1e3);st=le,Tt+=Xe;const it=l.current-c.current,$t=u.current*Xe;if(Math.abs(it)>5e-4){const Je=Math.sign(it)*Math.min(Math.abs(it),$t);c.current+=Je,y(c.current),x(Math.abs(l.current-c.current)>.005)}else c.current!==l.current&&(c.current=l.current,y(c.current)),x(!1),f.current=!1;const $e=c.current;let _i=-1;for(let Je=0;Je<Hi.length;Je++)$e>=Hi[Je].targetP-.008&&(_i=Je);g(Je=>Math.max(Je,_i));const ut=Nn(0,.45,$e),Nt=Nn(.55,1,$e);D.setRGB(bt(.07,.16,ut)*(1-Nt)+.05*Nt,bt(.18,.36,ut)*(1-Nt)+.09*Nt,bt(.34,.58,ut)*(1-Nt)+.24*Nt),L.fog.color.copy(D),ne.position.y=bt(58,22,Nt),H.intensity=bt(2.5,1.4,Nt),Y.intensity=bt(.8,5.2,Nt),q.intensity=$e>.86?6:.6;for(let Je=0;Je<De.length;Je++)De[Je].position.x+=Xe*1.1,De[Je].position.x>280&&(De[Je].position.x=-120);for(let Je=0;Je<nt.length;Je++)nt[Je].position.y=.8+Math.sin(Tt*2.2+Je)*.3;for(let Je=0;Je<ye.count;Je++){const Yn=ye.getX(Je),gr=ye.getZ(Je),jo=Math.sin(Yn*.09+Tt*1.8)*.55+Math.cos(gr*.11+Tt*1.4)*.45;ye.setY(Je,Pe[Je]+jo)}ye.needsUpdate=!0,ve.computeVertexNormals();const Pt=$e<.12?bt(-78,-52,Nn(0,.12,$e)):bt(-52,-18,Nn(.12,.22,$e)),dt=-26,Ot=Math.sin(Tt*1.3)*.38;he.position.set(Pt,Ot,dt),he.rotation.z=Math.sin(Tt*1.1)*.015;const ri=Nn(.16,.24,$e),ya=bt(4.5,-8.2,ri);_t.position.y=ya;const vp=Math.max(.5,4.5-ya);if(ss.scale.y=vp,ss.position.y=4.5-vp*.5,$e>.16&&$e<.28){const Je=Tt*.8%1;me.position.set(Pt+22,.15,dt+7.2),me.scale.setScalar(1+Je*3.2),me.material.opacity=(1-Je)*.65}else me.material.opacity=0;const iu=Nn(.24,.31,$e),my=Nn(.38,.56,$e),_a=Nn(.54,.64,$e);let $n,Fi,Si,Uo;$e<.38?($n=Pt+4,Fi=bt(8.5,.15,iu)+(iu>.85?Math.sin(Tt*2)*.22:0),Si=dt+bt(8,14.5,iu),Uo=0):($n=bt(Pt+4,82,my),Fi=Math.sin(Tt*1.8)*.2*(1-_a),Si=bt(-14,-5.8,_a),Uo=-Math.sin(_a*Math.PI)*.55),ur.position.set($n,Fi,Si),ur.rotation.y=Uo,$e>=.58&&$e<.88?(pr.visible=!0,mr.visible=!0,va.setFromPoints([new $($n+8,Fi+2.2,Si+3.2),new $(96,5.4,1.6)]),ko.setFromPoints([new $($n-7,Fi+2.2,Si+3.2),new $(74,5.4,1.6)])):(pr.visible=!1,mr.visible=!1);const gy=Nn(.62,.7,$e),yp=Nn(.86,1,$e),Fo=$e<.86?bt(-25,80,gy):bt(80,238,yp*yp);Ui.position.set(Fo,4.8,28);let Oo=0,zo=0,Bo=25;for(let Je=0;Je<5;Je++){const Yn=Ae[Je],gr=.31+Je*.014,jo=gr+.014,Go=.66+Je*.04,Mp=Go+.038,Ep=Pt+Je%3*10-12,wp=8.6+Math.floor(Je/3)*3.8+Ot,Tp=dt+(Je<3?-3.5:3.5),su=$n+(Je-2)*3.1,bp=Fi+3.2+Je%2*1.4,ru=Si,Ap=Fo+Q[Je],Cp=7.6,Rp=28;if($e<gr)Yn.position.set(Ep,wp,Tp),Yn.scale.setScalar(1);else if($e>=gr&&$e<jo){const Kn=Nn(gr,jo,$e);Te.rotation.y=bt(0,-1.2,Kn),Yn.position.set(bt(Ep,su,Kn),bt(wp,bp,Kn)+Math.sin(Kn*Math.PI)*6,bt(Tp,ru,Kn)),Yn.scale.setScalar(bt(1,.72,Kn))}else if($e<Go)Yn.position.set(su,bp,ru),Yn.scale.setScalar(.72);else if($e>=Go&&$e<Mp){const Kn=Nn(Go,Mp,$e),Np=bt(su,Ap,Kn),Pp=bt(ru,Rp,Kn),Lp=bt(Fi+4,Cp,Kn)+Math.sin(Kn*Math.PI)*15.5;Yn.position.set(Np,Lp,Pp),Yn.scale.setScalar(bt(.72,1,Kn)),Oo=Np-Rn.position.x,zo=Pp-Rn.position.z,Bo=Lp+2.2-Rn.position.y}else Yn.position.set(Ap,Cp,Rp),Yn.scale.setScalar(1)}fr.position.set(Oo,30.2,zo),hr.position.set(Oo,Bo,zo);const _p=Math.max(.5,30.2-Bo);if(ga.scale.y=_p,ga.position.set(Oo,Bo+_p*.5,zo),$e<.12)be.position.set(Pt+14,7+Ot,dt+5.2),be.rotation.y=-.2,ct.set(Pt+26,23,dt+42),gt.set(Pt+8,5,dt+2);else if($e<.24){const Je=Nn(.16,.24,$e);be.position.set(Pt+14,7+Ot,dt+5.2),be.rotation.y=-.3,ct.set(Pt+bt(28,34,Je),bt(23,20,Je),dt+42),gt.set(Pt+6,bt(4,-3.5,Je),dt+2)}else $e<.38?(be.position.set(Pt+2,7+Ot,dt+5.5),be.rotation.y=0,ct.set(Pt+24,24,dt+46),gt.set(Pt+2,4.5,dt+6)):$e<.5?(be.position.set($n-2,Fi+2.4,Si),be.rotation.y=0,ct.set($n-20,18,Si-26),gt.set($n+35,8,10)):$e<.64?(be.position.set($n-2,Fi+2.4,Si),be.rotation.y=Uo,ct.set($n-18,16.5,Si-24),gt.set(bt($n+35,86,_a),7.5,bt(-4,6,_a))):$e<.86?(be.position.set(52,4.6,8),be.rotation.y=.3,ct.set(34,24,-18),gt.set(84,9.5,22)):(be.position.set(bt(52,68,Nn(.86,.96,$e)),4.6,10),be.rotation.y=.4,ct.set(Fo-16,22,-12),gt.set(Math.min(244,Fo+36),8.5,28));ct.x+=h.current.x*3.5,ct.y-=h.current.y*2;const Sp=1-Math.exp(-5*Xe);Zt.lerp(ct,Sp),Oe.lerp(gt,Sp),j.position.copy(Zt),j.lookAt(Oe),B.render(L,j)};return Ie=requestAnimationFrame(rn),()=>{Ie&&cancelAnimationFrame(Ie),at.disconnect(),Ye.dispose(),z.dispose();for(const le of Se)le.dispose();L.traverse(le=>{le.geometry&&le.geometry.dispose(),le.material&&(Array.isArray(le.material)?le.material.forEach(Xe=>Xe.dispose()):le.material.dispose())}),B.dispose()}},[]);const T=X.useMemo(()=>p<.12?0:p<.24?1:p<.38?2:p<.5?3:p<.64?4:p<.86?5:6,[p]),A=X.useMemo(()=>p<.66?0:p>=.86?5:Math.min(5,Math.floor((p-.66)/.2*5)+1),[p]),v=k=>{if(_)return;const B=Hi[k];if(!B||k>d+1)return;const L=Math.abs(B.targetP-c.current);u.current=Math.max(.04,L/B.durationSec),f.current=!0,l.current=B.targetP,x(!0);const D=r.current;if(D){const j=Math.max(300,D.offsetHeight-window.innerHeight*.92),F=D.getBoundingClientRect().top+window.scrollY-60+B.targetP*j;window.scrollTo({top:Math.max(0,F),behavior:"smooth"})}},E=Math.min(Hi.length-1,d+1),P=Hi[T],C=P.icon;return a.jsx("section",{ref:r,className:"cinema-voyage-runway",children:a.jsxs("div",{className:"cinema-sticky-viewport",onMouseMove:k=>{const B=k.currentTarget.getBoundingClientRect(),L=((k.clientX-B.left)/B.width-.5)*2,D=((k.clientY-B.top)/B.height-.5)*2;h.current={x:L,y:D},S({x:L,y:D})},onMouseLeave:()=>{h.current={x:0,y:0},S({x:0,y:0})},children:[a.jsx("div",{ref:o,className:"cinema-canvas-3d"}),a.jsxs("div",{className:"cinema-hud-top",children:[a.jsxs("div",{className:"cinema-glass-overlay",style:{transform:`perspective(1100px) rotateX(${(-M.y*2).toFixed(2)}deg) rotateY(${(M.x*2.2).toFixed(2)}deg)`},children:[a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[a.jsxs("span",{className:"prism-tag blue",style:{color:"#bae6fd",borderColor:"rgba(56,189,248,0.45)"},children:[a.jsx(C,{size:12})," ",P.tag]}),a.jsxs("span",{className:"prism-tag purple",style:{color:"#ddd6fe",borderColor:"rgba(167,139,250,0.4)"},children:[a.jsx(qh,{size:12})," 4D Man Perspective • ",t]})]}),a.jsx("h1",{style:{margin:"0 0 6px",fontSize:"clamp(19px, 2.3vw, 27px)",fontWeight:800,letterSpacing:"-0.02em",lineHeight:1.18},children:P.title}),a.jsx("p",{style:{margin:0,fontSize:13,lineHeight:1.55,color:"rgba(226, 232, 240, 0.90)"},children:P.desc})]}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",pointerEvents:"auto"},children:[a.jsx("button",{type:"button",disabled:_||d>=Hi.length-1,className:"btn-prism-glass btn-prism-sm",style:{background:_?"rgba(245, 158, 11, 0.25)":"rgba(14, 165, 233, 0.35)",color:"#f8fafc",borderColor:"rgba(56,189,248,0.5)",opacity:_?.72:1,cursor:_?"not-allowed":"pointer"},onClick:()=>v(E),children:_?a.jsxs(a.Fragment,{children:[a.jsx(Wm,{size:13})," Animating (",P.durationSec,"s)..."]}):d>=Hi.length-1?a.jsxs(a.Fragment,{children:[a.jsx(ns,{size:13})," Voyage Complete"]}):a.jsxs(a.Fragment,{children:["Next Step (",Hi[E].durationSec,"s) ",a.jsx(sf,{size:13})]})}),a.jsxs("button",{type:"button",disabled:_,className:"btn-prism-glass btn-prism-sm",style:{background:"rgba(15, 23, 42, 0.66)",color:"#e2e8f0",borderColor:"rgba(148,163,184,0.35)",opacity:_?.55:1},onClick:s,children:["Skip to Studio Hub ",a.jsx(K_,{size:13})]}),a.jsxs("button",{type:"button",disabled:_,className:"btn-prism-primary",style:{padding:"7px 15px",fontSize:12.5,opacity:_?.6:1},onClick:()=>i({field:t,mode:"ml-mock-2027"}),children:[a.jsx(vo,{size:14})," Launch ",t," CBT"]})]})]}),a.jsxs("div",{className:"cinema-callout-layer",children:[T===0&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"12%",bottom:"26%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#7dd3fc"},children:"OPEN SEA VOYAGE"}),a.jsxs("div",{style:{fontSize:12.5,fontWeight:700},children:[e," • ",((I=n==null?void 0:n.counts)==null?void 0:I.totalPapersAllFields)??560," Papers Onboard"]})]}),T===1&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"12%",bottom:"26%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#fbbf24"},children:"ANCHOR TOUCHING SEABED"}),a.jsx("div",{style:{fontSize:13,fontWeight:700},children:"Anchored Near Coastline"})]}),T===2&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"14%",top:"40%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#38bdf8"},children:"SMALL BOAT LOWERED"}),a.jsx("div",{style:{fontSize:13,fontWeight:700},children:"Fitting All 5 GATE Containers Aboard"})]}),T===3&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"14%",top:"38%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#a78bfa"},children:"COASTAL RUN ALONG LAND"}),a.jsx("div",{style:{fontSize:13,fontWeight:700},children:"Passing Lighthouse & Port Skyline"})]}),T===4&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"12%",top:"38%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#34d399"},children:"TURNING RIGHT & THROWING ROPES"}),a.jsx("div",{style:{fontSize:13,fontWeight:700},children:"Mooring Alongside Illuminated Dock"})]}),T===5&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"12%",top:"38%",borderColor:"rgba(250,204,21,0.65)"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#fcd34d"},children:"CRANE TO 5-CAR TRAIN"}),a.jsxs("div",{style:{fontSize:13,fontWeight:700},children:["Container ",A," / 5 Placed Into Train Car ",A]})]}),T===6&&a.jsxs("div",{className:"cinema-3d-chip",style:{left:"50%",top:"40%",transform:"translate(-50%, -50%)",borderColor:"rgba(16,185,129,0.75)"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#34d399"},children:"5 / 5 FILLED • ENTERING TUNNEL"}),a.jsxs("div",{style:{fontSize:13.5,fontWeight:800},children:["Delivering ",t," Exam Center!"]})]})]}),a.jsxs("div",{className:"cinema-hud-bottom",children:[a.jsx("div",{className:"prism-progress-track",style:{height:5,marginBottom:10,background:"rgba(255,255,255,0.14)"},children:a.jsx("div",{className:"prism-progress-fill",style:{width:`${Math.max(6,Math.round(p*100))}%`}})}),a.jsxs("div",{className:"cinema-sandwich-dots",children:[a.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Hi.map((k,B)=>{const L=_||B>d+1||B<=d;return a.jsxs("button",{type:"button",disabled:L,onClick:()=>v(B),className:`prism-pill ${T===B?"active":""}`,style:{fontSize:11.5,padding:"5px 11px",color:T===B?"#fff":"rgba(226,232,240,0.82)",opacity:_&&T!==B?.5:1,cursor:L?"not-allowed":"pointer"},children:[B<=d&&a.jsx(ns,{size:11}),_&&B>d&&a.jsx(Wm,{size:10}),k.tag]},k.id)})}),a.jsx("span",{style:{fontSize:11.5,color:"rgba(186,230,253,0.85)",fontWeight:600},children:_?"Completing animation...":`Scroll or click Next Step • ${Math.round(p*100)}%`})]})]})]})})}function Zb({license:t,history:e=[],onVerify:n}){const[i,s]=X.useState(!1),[r,o]=X.useState(""),[l,c]=X.useState(""),[u,h]=X.useState(""),[m,f]=X.useState(""),[p,y]=X.useState(!1),[_,x]=X.useState(""),d=X.useMemo(()=>{const S=(e||[]).filter(P=>P.status==="submitted"&&P.scoreSummary);let T=0,A=0,v="";for(const P of S){const C=Number(P.scoreSummary.accuracyPct||0),I=Number(P.scoreSummary.netMarks||0);(C>T||I>A)&&(T=Math.max(T,C),A=Math.max(A,I),v=P.title||P.paperId||"GATE Mock Exam")}return{unlocked:T>=60||A>=50,bestAcc:T,bestMarks:A,bestTitle:v,attemptsCount:S.length}},[e]),g=async(S=!1)=>{y(!0),x("");try{const T=S?{...r.trim()?{licenseKey:r.trim()}:{},...l.trim()?{authKey:l.trim()}:{},...u.trim()?{tokenKey:u.trim()}:{},...m.trim()?{vercelKey:m.trim()}:{},saveToEnv:!0}:{},A=await n(T);x((A==null?void 0:A.message)||(A!=null&&A.ok?"License Verified!":"Verification failed."))}catch(T){x(T.message)}finally{y(!1)}},M=(t==null?void 0:t.configuredKeys)||{};return a.jsxs("div",{className:"glass-card prism-edge",style:{padding:"14px 20px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"},children:[a.jsx("div",{style:{width:36,height:36,borderRadius:12,display:"grid",placeItems:"center",background:t!=null&&t.verified?"linear-gradient(135deg, #10b981, #059669)":"linear-gradient(135deg, #f59e0b, #d97706)",color:"#fff"},children:t!=null&&t.verified?a.jsx(Ii,{size:18}):a.jsx(Vm,{size:18})}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[a.jsx("strong",{style:{fontSize:14.5},children:"License & Credits"}),a.jsx("span",{className:`prism-tag ${t!=null&&t.verified?"green":"amber"}`,children:(t==null?void 0:t.statusText)||"Not Verified"}),a.jsxs("span",{className:"prism-tag blue",children:[a.jsx(dv,{size:13})," ",(t==null?void 0:t.credits)??0," Credits"]}),(t==null?void 0:t.plan)&&a.jsx("span",{className:"prism-tag purple",children:t.plan})]})]}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:p,onClick:()=>g(!1),children:[a.jsx(gv,{size:13}),p?"Verifying...":"Verify"]}),a.jsxs("button",{className:"btn-prism-primary",style:{padding:"6px 14px",fontSize:12},onClick:()=>s(S=>!S),children:[a.jsx(Vm,{size:13}),i?"Close Keys":"License Keys"]}),(t==null?void 0:t.loginUrl)&&a.jsxs("a",{href:t.loginUrl,target:"_blank",rel:"noreferrer",className:"btn-prism-glass btn-prism-sm",style:{textDecoration:"none"},children:[a.jsx(sS,{size:13})," Portal"]})]})]}),_&&a.jsxs("div",{className:"glass-subcard prism-page-enter",style:{marginTop:10,padding:"8px 12px",fontSize:12.5,color:t!=null&&t.verified?"#10b981":"#f59e0b",display:"flex",alignItems:"center",gap:8},children:[t!=null&&t.verified?a.jsx(Ii,{size:15}):a.jsx($h,{size:15}),a.jsx("span",{children:_})]}),a.jsxs("div",{className:"glass-subcard",style:{marginTop:12,padding:"12px 16px",background:d.unlocked?"linear-gradient(135deg, rgba(245, 158, 11, 0.22), rgba(99, 102, 241, 0.24), rgba(16, 185, 129, 0.18))":"rgba(148, 163, 184, 0.08)",border:d.unlocked?"1px solid rgba(250, 204, 21, 0.55)":"1px dashed rgba(148, 163, 184, 0.32)",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsx("div",{style:{width:34,height:34,borderRadius:10,display:"grid",placeItems:"center",background:d.unlocked?"linear-gradient(135deg, #facc15, #f97316)":"rgba(148, 163, 184, 0.2)",color:d.unlocked?"#0f172a":"inherit"},children:d.unlocked?a.jsx(wc,{size:18}):a.jsx(Hh,{size:18})}),a.jsxs("div",{children:[a.jsxs("div",{style:{fontWeight:800,fontSize:13.5,display:"flex",alignItems:"center",gap:6},children:[d.unlocked?"MERIT SCHOLAR PREMIUM CARD UNLOCKED":"Merit Scholar Premium Card (Locked)",d.unlocked&&a.jsxs("span",{className:"prism-tag amber",style:{fontSize:10.5,padding:"2px 7px"},children:[a.jsx(Is,{size:10})," VIP Scholar"]})]}),a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:d.unlocked?`Unlocked via ${d.bestTitle} • Best: ${d.bestAcc.toFixed(1)}% Acc / ${d.bestMarks.toFixed(1)} Marks`:"Score ≥ 60% accuracy or ≥ 50 marks in any Exam to unlock your Merit Scholar Premium Card."})]})]}),a.jsx("span",{className:`prism-tag ${d.unlocked?"green":"blue"}`,style:{fontSize:11.5},children:d.unlocked?"Premium Perks Active":`Best: ${d.bestAcc.toFixed(0)}%`})]}),i&&a.jsxs("div",{className:"glass-subcard prism-page-enter",style:{marginTop:12,padding:16},children:[a.jsxs("div",{style:{fontSize:12,marginBottom:10},className:"prism-muted",children:["Server: ",a.jsx("code",{children:(t==null?void 0:t.serverUrl)||"https://license-server-8k98-git-main-quantum-physics-065s-projects.vercel.app"})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"LIENCE_Key"}),a.jsx("input",{className:"prism-input",value:r,onChange:S=>o(S.target.value),placeholder:M.licenseKeyMasked||"Enter LIENCE_Key"})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"AUTH_Key"}),a.jsx("input",{className:"prism-input",value:l,onChange:S=>c(S.target.value),placeholder:M.authKeyMasked||"Enter AUTH_Key"})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"TOKEN_KEY"}),a.jsx("input",{className:"prism-input",value:u,onChange:S=>h(S.target.value),placeholder:M.tokenKeyMasked||"Enter TOKEN_KEY"})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"VERCEL_KEY (Bypass Secret)"}),a.jsx("input",{className:"prism-input",value:m,onChange:S=>f(S.target.value),placeholder:M.vercelKeyMasked||"Enter VERCEL_KEY"})]})]}),a.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:12},children:a.jsx("button",{className:"btn-prism-primary",disabled:p,onClick:()=>g(!0),children:p?"Syncing...":"Save to .env & Verify Credits"})})]})]})}const ld=[{id:"step-1",phase:"Phase 1",title:"Strict Syllabus Boundary Lock",duration:"Week 1",summary:"Stay 100% inside the official GATE 2027 syllabus (15m GA + 85m Core) — zero out-of-syllabus waste.",actionLabel:"Syllabus",tab:"syllabus"},{id:"step-2",phase:"Phase 2",title:"Core Concepts & Formula Mastery",duration:"Weeks 2–14",summary:"Build high-yield fundamentals sequentially and lock key equations in your Formula Vault.",actionLabel:"Vault",tab:"vault"},{id:"step-3",phase:"Phase 3",title:"25-Year Paper Archive & Solver",duration:"Weeks 15–20",summary:"Practice authentic past papers side-by-side with step-by-step solutions and answer-key verification.",actionLabel:"Papers",tab:"papers"},{id:"step-4",phase:"Phase 4",title:"ML Blueprint & Rank Calibration",duration:"Weeks 21–24",summary:"Prioritize high-weightage ML-predicted sections and eliminate weak-topic negative marking.",actionLabel:"ML Lab",tab:"ml"},{id:"step-5",phase:"Phase 5",title:"180-Min Official CBT Simulation",duration:"Final 4 Weeks",summary:"Simulate the exact 65-question, 100-mark IIT Madras Exam Center environment under timed pacing.",actionLabel:"Start CBT",actionType:"start-ml-mock"}],Jb=["IIT Madras 65-Question Official CBT Simulator","Strict Official GATE 2027 Syllabus Boundary","25-Year Paper Archive & Split-Pane Reader","Live Study Clock & Persistent Backend Calendar"],eA=["Full 35-Branch GATE Corpus (560+ Papers, 27,700+ Qs)","Unlimited 3x Answer-Key Verified Step-by-Step Solutions","5-Algorithm ML Blueprint Forecast & AIR Rank Simulator","Cloud Vercel License Verification, Credits & Priority Sync"];function tA({activeField:t="CS",fieldName:e="Computer Science & IT",health:n,syllabus:i,mlMetrics:s,license:r,onVerifyLicense:o,verificationReport:l,progress:c,history:u,onToggleStep:h,onToggleTopic:m,onUpdateName:f,onStartExam:p,onNavigate:y,loadingExam:_}){var B,L;const[x,d]=X.useState("procedure"),[g,M]=X.useState("ALL"),S=(i==null?void 0:i.sections)||[],T=X.useMemo(()=>new Map(((s==null?void 0:s.blueprint2027)||[]).map(D=>[D.code,D])),[s]),A=new Set((c==null?void 0:c.completedSteps)||[]),v=new Set((c==null?void 0:c.completedTopics)||[]),E=Math.round(A.size/ld.length*100),P=S.length?Math.round(v.size/S.length*100):0,C=X.useMemo(()=>g==="GA"?S.filter(D=>D.paper==="GA"):g==="CORE"?S.filter(D=>D.paper!=="GA"):S,[S,g]),I=!!(r!=null&&r.verified),k=()=>{var D;(D=document.getElementById("home-studio-hub"))==null||D.scrollIntoView({behavior:"smooth",block:"start"})};return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:26},children:[a.jsx(Qb,{activeField:t,fieldName:e,health:n,onStartExam:p,onScrollToHub:k}),a.jsxs("section",{id:"home-studio-hub",className:"glass-card prism-edge unified-home-shell prism-page-enter",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:22,flexWrap:"wrap"},children:[a.jsxs("div",{style:{flex:"1 1 500px",minWidth:0},children:[a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10},children:[a.jsxs("span",{className:"prism-tag blue",children:[a.jsx(Ii,{size:13})," GATE 2027 [",t,"] Studio Hub"]}),a.jsxs("span",{className:`prism-tag ${I?"green":"amber"}`,children:[I?a.jsx(wc,{size:12}):a.jsx(Is,{size:12}),"Current Plan: ",I?"Paid Pro Active":"Free Tier"]})]}),a.jsxs("h1",{style:{margin:"0 0 8px",fontSize:"clamp(24px, 2.7vw, 31px)",fontWeight:800,letterSpacing:"-0.03em",lineHeight:1.15},children:[e," Command Center"]}),a.jsx("p",{style:{margin:"0 0 16px",fontSize:13.5,lineHeight:1.55,maxWidth:640},className:"prism-muted",children:"Everything unified in one glass workspace: launch authentic CBT mocks, review preparation steps, track subject coverage, and manage your subscription plan."}),a.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"},children:[a.jsxs("button",{className:"btn-prism-primary",disabled:_,onClick:()=>p({field:t,mode:"ml-mock-2027"}),children:[a.jsx(vo,{size:15}),_?"Preparing Exam...":`Launch 65-Q ${t} CBT Mock`]}),a.jsxs("button",{className:"btn-prism-glass",disabled:_,onClick:()=>p({field:t,mode:"verified-mock"}),children:[a.jsx(mv,{size:14})," Verified Keyed Mock"]}),a.jsxs("button",{className:"btn-prism-glass",onClick:()=>y("papers"),children:[a.jsx(J_,{size:14})," Past Papers"]}),a.jsxs("button",{className:"btn-prism-glass",onClick:()=>y("vault"),children:[a.jsx(Yh,{size:14})," 5-Min Blitz"]})]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:"16px 18px",flex:"0 1 285px",minWidth:245},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[a.jsx("span",{style:{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em"},className:"prism-muted",children:"Candidate Readiness"}),a.jsx("span",{className:"prism-tag blue",children:t})]}),a.jsx("input",{className:"prism-input",style:{padding:"8px 12px",marginBottom:12},value:(c==null?void 0:c.candidateName)||"John Smith",onChange:D=>f(D.target.value),placeholder:"Candidate Name"}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4},children:[a.jsx("span",{className:"prism-muted",children:"Roadmap Phases"}),a.jsxs("strong",{children:[A.size,"/",ld.length," (",E,"%)"]})]}),a.jsx("div",{className:"prism-progress-track",style:{marginBottom:10},children:a.jsx("div",{className:"prism-progress-fill",style:{width:`${E}%`}})}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4},children:[a.jsx("span",{className:"prism-muted",children:"Subjects Covered"}),a.jsxs("strong",{children:[v.size,"/",S.length||14," (",P,"%)"]})]}),a.jsx("div",{className:"prism-progress-track",children:a.jsx("div",{className:"prism-progress-fill",style:{width:`${P}%`}})})]})]}),a.jsxs("div",{className:"prism-grid-4 prism-stagger",children:[a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"In-Syllabus Qs"}),a.jsx(_v,{size:16,color:"#0071e3"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:((B=n==null?void 0:n.counts)==null?void 0:B.inSyllabusQuestions)??"—"}),a.jsxs("div",{style:{fontSize:11.5,color:"#10b981",fontWeight:600},children:[((L=n==null?void 0:n.counts)==null?void 0:L.outOfSyllabusFiltered)??0," outside syllabus blocked"]})]}),a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"Exam Blueprint"}),a.jsx(Wh,{size:16,color:"#6366f1"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:"65 Qs / 180m"}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["15m Aptitude + 85m ",t]})]}),a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"ML Classifier CV"}),a.jsx(Xh,{size:16,color:"#0ea5e9"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:n!=null&&n.mlAccuracy?`${(n.mlAccuracy*100).toFixed(1)}%`:"—"}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["Macro-F1: ",n!=null&&n.mlMacroF1?`${(n.mlMacroF1*100).toFixed(1)}%`:"—"]})]}),a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"Keyed & Audited"}),a.jsx(Hh,{size:16,color:"#10b981"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:(l==null?void 0:l.totalKeyedQuestions)??(u==null?void 0:u.length)??0}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:[(u==null?void 0:u.length)??0," saved CBT attempt(s)"]})]})]}),a.jsxs("div",{id:"subscription-panel",className:"glass-subcard",style:{padding:"18px 20px",display:"flex",flexDirection:"column",gap:16},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10},children:[a.jsxs("div",{children:[a.jsx("h3",{style:{margin:0,fontSize:17,fontWeight:800},children:"Subscription & Plan Benefits"}),a.jsx("p",{style:{margin:"3px 0 0",fontSize:12.5},className:"prism-muted",children:"Compare what is included in your current Free tier versus upgrading to Paid Pro with a verified license key."})]}),a.jsx("span",{className:`prism-tag ${I?"green":"amber"}`,children:I?"Active: Paid Pro Subscription":"Current Plan: Free Tier"})]}),a.jsxs("div",{className:"sub-plan-grid",children:[a.jsxs("div",{className:"sub-tier-card",children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[a.jsx("strong",{style:{fontSize:15},children:"Free Edition"}),a.jsx("span",{className:`prism-tag ${I?"":"green"}`,children:I?"Included":"Current Plan"})]}),a.jsx("div",{style:{fontSize:12.5,marginBottom:10},className:"prism-muted",children:"Core exam simulation and study clock tracking ready out of the box."}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:Jb.map(D=>a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontSize:12.5},children:[a.jsx(af,{size:14,color:"#10b981",style:{flexShrink:0}}),a.jsx("span",{children:D})]},D))})]}),a.jsx("div",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"Price: ₹0 / Free Forever"})]}),a.jsxs("div",{className:"sub-tier-card pro",children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[a.jsxs("strong",{style:{fontSize:15,display:"inline-flex",alignItems:"center",gap:6},children:[a.jsx(wc,{size:15,color:"#f59e0b"})," Paid Pro Subscription"]}),a.jsx("span",{className:`prism-tag ${I?"green":"purple"}`,children:I?"Active Now":"Unlock with Key"})]}),a.jsx("div",{style:{fontSize:12.5,marginBottom:10},className:"prism-muted",children:"Full 35-field AI prep suite, triple-verified keys, and cloud license credits."}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:eA.map(D=>a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontSize:12.5},children:[a.jsx(af,{size:14,color:"#38bdf8",style:{flexShrink:0}}),a.jsx("span",{children:D})]},D))})]}),a.jsx("div",{style:{fontSize:12,fontWeight:700,color:I?"#10b981":"var(--prism-accent)"},children:I?`Verified • ${(r==null?void 0:r.credits)??0} Credits Available`:"Enter your LIENCE_Key / AUTH_Key below to unlock Paid Pro"})]})]}),a.jsx(Zb,{license:r,history:u,onVerify:o})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:"18px 20px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12,marginBottom:16},children:[a.jsxs("div",{className:"prism-segmented",children:[a.jsxs("button",{className:`prism-pill ${x==="procedure"?"active":""}`,onClick:()=>d("procedure"),children:[a.jsx(Is,{size:13})," Preparation Procedure (",A.size,"/5)"]}),a.jsxs("button",{className:`prism-pill ${x==="contents"?"active":""}`,onClick:()=>d("contents"),children:[a.jsx(pv,{size:13})," Subject Contents (",S.length,")"]}),a.jsxs("button",{className:`prism-pill ${x==="attempts"?"active":""}`,onClick:()=>d("attempts"),children:[a.jsx(hv,{size:13})," Recent Attempts (",(u==null?void 0:u.length)??0,")"]})]}),x==="contents"&&a.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center"},children:[["ALL","GA","CORE"].map(D=>a.jsx("button",{className:`prism-pill ${g===D?"active":""}`,style:{padding:"5px 11px",fontSize:11.5},onClick:()=>M(D),children:D==="ALL"?"All Sections":D==="GA"?"Aptitude (GA)":`${t} Core`},D)),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>y("syllabus"),children:["Full Syllabus ",a.jsx(sf,{size:12})]})]})]}),x==="procedure"&&a.jsx("div",{className:"prism-page-enter prism-grid-2 prism-stagger",children:ld.map(D=>{const j=A.has(D.id);return a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px",display:"flex",flexDirection:"column",justifyContent:"space-between",gap:10,borderColor:j?"rgba(16, 185, 129, 0.45)":void 0},children:[a.jsxs("div",{style:{display:"flex",gap:12,alignItems:"flex-start"},children:[a.jsx("button",{onClick:()=>h(D.id),style:{background:"transparent",border:"none",cursor:"pointer",padding:2,color:j?"#10b981":"var(--prism-muted)",flexShrink:0},title:"Mark phase complete",children:j?a.jsx(ns,{size:20}):a.jsx(Gm,{size:20})}),a.jsxs("div",{style:{minWidth:0},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:4},children:[a.jsx("span",{className:"prism-tag blue",children:D.phase}),a.jsx("span",{className:"prism-tag",children:D.duration})]}),a.jsx("div",{style:{fontWeight:700,fontSize:14,textDecoration:j?"line-through":"none"},children:D.title}),a.jsx("p",{style:{margin:"4px 0 0",fontSize:12.5,lineHeight:1.5},className:"prism-muted",children:D.summary})]})]}),a.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>D.actionType==="start-ml-mock"?p({field:t,mode:"ml-mock-2027"}):y(D.tab),children:[D.actionLabel," ",a.jsx(sf,{size:12})]})})]},D.id)})},"procedure"),x==="contents"&&a.jsx("div",{className:"prism-page-enter prism-grid-2 prism-stagger",children:C.map(D=>{const j=T.get(D.code),F=v.has(D.code);return a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"13px 15px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,borderColor:F?"rgba(16, 185, 129, 0.45)":void 0},children:[a.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,minWidth:0,flex:1},children:[a.jsx("button",{onClick:()=>m(D.code),style:{background:"transparent",border:"none",cursor:"pointer",padding:2,color:F?"#10b981":"var(--prism-muted)",flexShrink:0,marginTop:2},title:"Mark subject covered",children:F?a.jsx(ns,{size:18}):a.jsx(Gm,{size:18})}),a.jsxs("div",{style:{minWidth:0},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:3},children:[a.jsx("span",{className:`prism-tag ${D.paper==="GA"?"amber":"blue"}`,children:D.code}),a.jsx("span",{className:"prism-tag purple",children:j?`${j.mlPredicted2027Marks}m`:`${D.avgMarks}m`})]}),a.jsx("div",{style:{fontWeight:700,fontSize:13.5},children:D.title}),a.jsx("div",{style:{fontSize:12,marginTop:2,overflow:"hidden",textOverflow:"ellipsis",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"},className:"prism-muted",children:D.officialDescription})]})]}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:_,onClick:()=>p({field:t,mode:"section-drill",syllabusCode:D.code}),children:"Drill"})]},D.code)})},"contents"),x==="attempts"&&a.jsx("div",{className:"prism-page-enter",children:(u==null?void 0:u.length)>0?a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Attempt"}),a.jsx("th",{children:"Exam Title"}),a.jsx("th",{children:"Mode"}),a.jsx("th",{children:"Status"}),a.jsx("th",{children:"Score"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:u.slice(0,10).map(D=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsx("code",{children:D.attemptId})}),a.jsx("td",{children:D.title}),a.jsx("td",{children:a.jsx("span",{className:"prism-tag",children:D.mode})}),a.jsx("td",{children:a.jsx("span",{className:`prism-tag ${D.status==="submitted"?"green":"amber"}`,children:D.status})}),a.jsx("td",{children:D.scoreSummary?`${D.scoreSummary.rawScore} / ${D.scoreSummary.maxKeyedMarks} (${D.scoreSummary.percentage}%)`:"In Progress"}),a.jsx("td",{children:a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>y("resume-attempt",D.attemptId),children:D.status==="submitted"?"Scorecard":"Resume"})})]},D.attemptId))})]})}):a.jsxs("div",{className:"glass-subcard",style:{padding:26,textAlign:"center"},children:[a.jsxs("p",{style:{margin:"0 0 12px",fontSize:13.5},className:"prism-muted",children:["No CBT exam attempts recorded yet for ",t,"."]}),a.jsxs("button",{className:"btn-prism-primary",disabled:_,onClick:()=>p({field:t,mode:"ml-mock-2027"}),children:[a.jsx(vo,{size:15})," Launch First ",t," Mock"]})]})},"attempts")]})]})]})}function nA({activeField:t="CS",fieldName:e="Computer Science & IT",syllabus:n,onStartExam:i,loadingExam:s}){const[r,o]=X.useState("ALL"),l=(n==null?void 0:n.sections)||[],c=(n==null?void 0:n.outOfSyllabusRules)||[],u=l.filter(h=>r==="ALL"||h.paper===r);return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsx("div",{className:"glass-card prism-edge",style:{padding:24},children:a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:14},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Ii,{size:14})," Strict Syllabus Boundary Policy"]}),a.jsxs("h1",{style:{margin:"10px 0 6px",fontSize:25},children:["Official GATE 2027 [",t,"] ",e," Syllabus"]}),a.jsx("p",{style:{margin:0,fontSize:13.5,maxWidth:780},className:"prism-muted",children:(n==null?void 0:n.strictBoundaryPolicy)||"Nothing outside CS_GATE2027_Syllabus.pdf and GA_GATE2027_Syllabus.pdf is asked in exams or generated by ML."})]}),a.jsx("div",{className:"prism-nav-pills",children:["ALL","GA","CS"].map(h=>a.jsx("button",{className:`prism-pill ${r===h?"active":""}`,onClick:()=>o(h),children:h==="ALL"?`All ${l.length} Sections`:h==="GA"?"General Aptitude (15m)":`${t} Core (85m)`},h))})]})}),a.jsx("div",{className:"prism-grid-2",children:u.map(h=>a.jsxs("div",{className:"glass-card glass-card-hover",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:10},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",marginBottom:6},children:[a.jsx("span",{className:`prism-tag ${h.paper==="GA"?"amber":"blue"}`,children:h.code}),a.jsxs("span",{className:"prism-tag",children:["~",h.avgMarks," Marks"]})]}),a.jsx("h3",{style:{margin:0,fontSize:18},children:h.title})]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:s,onClick:()=>i({field:t,mode:"section-drill",syllabusCode:h.code}),children:[a.jsx(mv,{size:13})," Practice"]})]}),a.jsx("div",{style:{marginTop:14,display:"flex",flexDirection:"column",gap:8},children:(h.subtopics||[]).map((m,f)=>a.jsxs("div",{className:"glass-subcard",style:{padding:"9px 12px"},children:[a.jsxs("div",{style:{fontSize:12.5,fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[a.jsx(Q_,{size:14,color:"#0071e3"}),m.name]}),a.jsx("div",{style:{fontSize:12.5,marginTop:4},className:"prism-muted",children:(m.topics||[]).join(" • ")})]},f))})]},h.code))}),a.jsxs("div",{className:"glass-card prism-edge",style:{padding:24,borderColor:"rgba(239, 68, 68, 0.35)"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:10},children:[a.jsx($h,{size:22,color:"#ef4444"}),a.jsx("h2",{style:{margin:0,fontSize:20,color:"#ef4444"},children:"Out-of-Syllabus Guardrail (Excluded Topics — Never Asked)"})]}),a.jsx("p",{style:{margin:"0 0 14px",fontSize:13.5},className:"prism-muted",children:"Our ML Boundary Classifier automatically flags and blocks historical or external questions from these excluded areas so your preparation stays strictly inside the GATE 2027 syllabus pages:"}),a.jsx("div",{className:"prism-grid-3",children:c.map((h,m)=>a.jsxs("div",{className:"glass-subcard",style:{borderColor:"rgba(239,68,68,0.28)",padding:14},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,fontWeight:700,fontSize:13,color:"#ef4444"},children:[a.jsx(bS,{size:14})," ",h.topic]}),a.jsxs("div",{style:{fontSize:12,marginTop:6},className:"prism-muted",children:["Filtered terms: ",h.patterns.slice(0,7).join(", "),"..."]})]},m))})]})]})}function Wg(t){const e=String(t||"").trim();if(!e)return[];if(e.startsWith("[")||e.startsWith("{"))try{const i=JSON.parse(e);return(Array.isArray(i)?i:i.questions||[]).map((r,o)=>({qid:r.qid||`UPLOAD-${o+1}`,qNum:Number(r.qNum||o+1),qType:(r.qType||"MCQ").toUpperCase(),marks:Number(r.marks||1),sectionGroup:Number(r.qNum||o+1)<=10?"GA":"CORE",stem:r.stem||r.question||`Question ${o+1}`,options:r.options||{A:r.A||"",B:r.B||"",C:r.C||"",D:r.D||""},answer:r.answer||r.correct||null,syllabusCode:r.syllabusCode||"CUSTOM-MCQ"}))}catch{}return e.split(/(?=^\s*(?:Q\.?\s*\d+|Question\s+\d+))/im).filter(i=>i.trim().length>5).map((i,s)=>{const r=i.match(/(?:Q\.?|Question)\s*(\d+)/i),o=r?Number(r[1]):s+1,l=i.match(/(?:Ans(?:wer)?|Key)\s*[:\-]\s*([A-D](?:[,;][A-D])*|-?\d+(?:\.\d+)?)/i),c=i.replace(/(?:Ans(?:wer)?|Key)\s*[:\-].*$/im,"").trim(),u=[...c.matchAll(/\(([A-D])\)\s*([^\n(]+)/gi)],h={};let m=c;if(u.length>=2){m=c.slice(0,u[0].index).replace(/^(?:Q\.?|Question)\s*\d+[\.\):]?\s*/i,"").trim();for(const f of u)h[f[1].toUpperCase()]=f[2].trim()}else m=c.replace(/^(?:Q\.?|Question)\s*\d+[\.\):]?\s*/i,"").trim();return{qid:`UPLOAD-${o}-${s}`,qNum:o,qType:Object.keys(h).length>=2?"MCQ":"NAT",marks:1,sectionGroup:o<=10?"GA":"CORE",stem:m,options:h,answer:l?l[1].toUpperCase():null,syllabusCode:"CUSTOM-MCQ"}})}function Xg(t){const{qType:e="MCQ",marks:n=1,userAns:i,keyAns:s}=t,r=i!=null&&String(i).trim()!==""&&!(Array.isArray(i)&&i.length===0),o=s!=null&&String(s).trim()!=="";if(!r)return{status:"blank",delta:0};if(!o)return{status:"unkeyed",delta:0};const l=Array.isArray(i)?[...i].map(f=>f.trim().toUpperCase()).sort().join(","):String(i).trim().toUpperCase(),c=String(s).trim().toUpperCase();if(c==="MTA")return{status:"correct",delta:n};if(e==="MCQ")return l===c?{status:"correct",delta:n}:{status:"wrong",delta:-(n/3)};if(e==="MSQ"){const f=c.split(/[;,]/).map(p=>p.trim()).filter(Boolean).sort().join(",");return l===f?{status:"correct",delta:n}:{status:"wrong",delta:0}}const u=Number(l),h=c.match(/(-?\d+(?:\.\d+)?)\s+to\s+(-?\d+(?:\.\d+)?)/i);if(!Number.isNaN(u)&&h)return u>=Number(h[1])&&u<=Number(h[2])?{status:"correct",delta:n}:{status:"wrong",delta:0};const m=Number(c);return!Number.isNaN(u)&&!Number.isNaN(m)&&Math.abs(u-m)<=.05?{status:"correct",delta:n}:{status:"wrong",delta:0}}function iA({field:t="CS",fieldName:e="Computer Science & IT",papers:n,contentSettings:i={},bookmarks:s=[],onToggleBookmark:r,onStartExam:o,loadingExam:l}){var oe,se,ge,he,ie,re;const[c,u]=X.useState(((oe=n==null?void 0:n[0])==null?void 0:oe.paperId)||""),[h,m]=X.useState(null),[f,p]=X.useState((i==null?void 0:i.defaultPaperView)||"pdf-omr"),[y,_]=X.useState((i==null?void 0:i.strictSyllabusOnly)===!1),[x,d]=X.useState(""),[g,M]=X.useState("ALL"),[S,T]=X.useState("ALL"),[A,v]=X.useState(!1),[E,P]=X.useState(1),[C,I]=X.useState({}),[k,B]=X.useState(!0),[L,D]=X.useState(null),[j,F]=X.useState(0),[H,G]=X.useState({}),[Y,ne]=X.useState({}),[fe,De]=X.useState({}),[te,ve]=X.useState({}),[ye,Pe]=X.useState(!1),[pe,He]=X.useState(!1),[At,Ve]=X.useState(""),[nt,ot]=X.useState(""),[J,_e]=X.useState(""),me=(U,N="Uploaded MCQ Set")=>{if(!U.length){_e("No valid MCQs detected. Use JSON or Q.1 ... (A) ... (B) ... format.");return}const K={};for(let V=1;V<=65;V++)K[V]={qNum:V,qType:"MCQ",marks:V<=5||V>=11&&V<=35?1:2,userAns:"",keyAns:""};for(const V of U)V.qNum>=1&&V.qNum<=65&&(K[V.qNum]={qNum:V.qNum,qType:V.qType||"MCQ",marks:V.marks||1,userAns:"",keyAns:V.answer||""});I(K),P(U[0].qNum||1),m({paper:{paperId:N,year:2027,session:t},questions:U,rawText:U.map(V=>`Q.${V.qNum} ${V.stem}`).join(`

`)}),_e(`Loaded ${U.length} MCQs from ${N}!`),He(!1)},Be=async U=>{var ce;const N=(ce=U.target.files)==null?void 0:ce[0];if(!N)return;if(N.type==="application/pdf"||N.name.toLowerCase().endsWith(".pdf")){const ue=URL.createObjectURL(N);ot(ue),p("pdf-omr"),_e(`Loaded local PDF: ${N.name}`),He(!1);return}const K=await N.text(),V=Wg(K);me(V,N.name)},Ye=new Set(s.map(U=>U.qid));X.useEffect(()=>{i!=null&&i.defaultPaperView&&p(i.defaultPaperView)},[i==null?void 0:i.defaultPaperView]),X.useEffect(()=>{n!=null&&n.length?n.some(U=>U.paperId===c)||u(n[0].paperId):(u(""),m(null))},[n,c,t]),X.useEffect(()=>{if(!c)return;let U=!0;return v(!0),F(0),P(1),lt.getPaperDetail(c,t,y).then(N=>{var ue,de,Ue,qe;if(!U)return;m(N);const K=`gate_omr_${t}_${c}`;let V={};try{V=JSON.parse(localStorage.getItem(K)||"{}")}catch{V={}}const ce={};for(let ae=1;ae<=65;ae++){const Te=(N.questions||[]).find(we=>we.qNum===ae),Ze=ae<=5?1:ae<=10?2:ae<=35?1:2;ce[ae]={qNum:ae,qType:(Te==null?void 0:Te.qType)||((ue=V[ae])==null?void 0:ue.qType)||"MCQ",marks:(Te==null?void 0:Te.marks)||((de=V[ae])==null?void 0:de.marks)||Ze,userAns:((Ue=V[ae])==null?void 0:Ue.userAns)??"",keyAns:(Te==null?void 0:Te.answer)||((qe=V[ae])==null?void 0:qe.keyAns)||""}}I(ce)}).catch(()=>{}).finally(()=>{U&&v(!1)}),()=>{U=!1}},[c,t,y]),X.useEffect(()=>{if(!(!c||Object.keys(C).length===0))try{localStorage.setItem(`gate_omr_${t}_${c}`,JSON.stringify(C))}catch{}},[C,t,c]);const ke=X.useMemo(()=>((h==null?void 0:h.questions)||[]).find(U=>U.qNum===E)||null,[h,E]),je=C[E]||{qNum:E,qType:(ke==null?void 0:ke.qType)||"MCQ",marks:(ke==null?void 0:ke.marks)||(E<=5?1:E<=10?2:E<=35?1:2),userAns:"",keyAns:(ke==null?void 0:ke.answer)||""};X.useEffect(()=>{if(!k||!c)return;let U=!0;return lt.solveAssist({qid:ke==null?void 0:ke.qid,userResponse:je.userAns,stem:(ke==null?void 0:ke.stem)||`Question ${E} from ${c}`,options:(ke==null?void 0:ke.options)||{},syllabusCode:ke==null?void 0:ke.syllabusCode,syllabusTitle:ke==null?void 0:ke.syllabusTitle,qType:je.qType,marks:je.marks,answer:je.keyAns||(ke==null?void 0:ke.answer)}).then(N=>{U&&D(N)}).catch(()=>{}),()=>{U=!1}},[E,c,k,ke,je.userAns,je.keyAns,je.qType,je.marks]);const Et=X.useMemo(()=>{let U=0,N=0,K=0,V=0,ce=0,ue=0;const de={};for(let qe=1;qe<=65;qe++){const ae=C[qe]||{qType:"MCQ",marks:qe<=5?1:qe<=10?2:qe<=35?1:2},Te=Xg(ae);de[qe]=Te.status,Te.status!=="blank"&&(U+=1),ae.keyAns&&String(ae.keyAns).trim()!==""&&(V+=1,ue+=ae.marks||1),Te.status==="correct"?(N+=1,ce+=Te.delta):Te.status==="wrong"&&(K+=1,ce+=Te.delta)}const Ue=N+K>0?Math.round(N/(N+K)*100):0;return{attempted:U,correct:N,wrong:K,keyedCount:V,score:Number(ce.toFixed(2)),maxKeyedMarks:ue,accuracy:Ue,statusMap:de}},[C]),Ft=U=>{I(N=>({...N,[E]:{...je,...U}}))},sn=U=>{const N=Array.isArray(je.userAns)?je.userAns:je.userAns?String(je.userAns).split(/[;,]/).filter(Boolean):[],K=N.includes(U)?N.filter(V=>V!==U):[...N,U];Ft({userAns:K})},z=((h==null?void 0:h.questions)||[]).filter(U=>{if(g!=="ALL"&&U.qType!==g||S!=="ALL"&&U.difficulty!==S)return!1;if(!x.trim())return!0;const N=x.toLowerCase();return U.stem.toLowerCase().includes(N)||(U.syllabusTitle||"").toLowerCase().includes(N)||(U.syllabusCode||"").toLowerCase().includes(N)}),We=z[j]||z[0]||null,mt=We?!!fe[We.qid]:!1,xt=We?te[We.qid]:null,Z=We?H[We.qid]:void 0,Le=async()=>{if(!We)return;const U=!fe[We.qid];if(De(N=>({...N,[We.qid]:U})),U){Pe(!0);try{const N=await lt.solveAssist({qid:We.qid,userResponse:Z,stem:We.stem,options:We.options,syllabusCode:We.syllabusCode,syllabusTitle:We.syllabusTitle,qType:We.qType,marks:We.marks,answer:We.answer});ve(K=>({...K,[We.qid]:N}))}catch{}finally{Pe(!1)}}},Ee=(U,N)=>{const K=Array.isArray(H[U])?H[U]:[],V=K.includes(N)?K.filter(ce=>ce!==N):[...K,N];G(ce=>({...ce,[U]:V}))},Ne=z.filter(U=>U.section==="GA"||U.sectionGroup==="GA"),R=z.filter(U=>U.section!=="GA"&&U.sectionGroup!=="GA"),w=nt?`${nt}#view=FitH`:c?`/api/papers/${encodeURIComponent(c)}/pdf?field=${encodeURIComponent(t)}#view=FitH`:"",W=(ke==null?void 0:ke.options)instanceof Map?Object.fromEntries(ke.options.entries()):(ke==null?void 0:ke.options)||{};return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[a.jsxs("div",{className:"glass-card prism-edge no-print",style:{padding:"12px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[a.jsxs("span",{className:"prism-tag blue",children:[t," — ",e]}),a.jsxs("h2",{style:{margin:0,fontSize:18},children:["Papers Archive (",(n==null?void 0:n.length)||0," PDFs)"]})]}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[a.jsxs("div",{className:"prism-nav-pills",children:[a.jsxs("button",{className:`prism-pill ${f==="pdf-omr"?"active":""}`,onClick:()=>p("pdf-omr"),children:[a.jsx(oS,{size:13})," Full PDF + Confirm & Solve"]}),a.jsxs("button",{className:`prism-pill ${f==="sheet"?"active":""}`,onClick:()=>p("sheet"),children:[a.jsx(Tc,{size:13})," Parsed Sheet"]}),a.jsxs("button",{className:`prism-pill ${f==="raw"?"active":""}`,onClick:()=>p("raw"),children:[a.jsx(aS,{size:13})," .TXT"]})]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>He(U=>!U),children:[a.jsx(al,{size:13})," Upload MCQ / PDF"]}),a.jsxs("button",{className:"btn-prism-primary",style:{padding:"7px 14px",fontSize:12.5},disabled:l||!c,onClick:()=>o({field:t,mode:"past-paper",paperId:c}),children:[a.jsx(vo,{size:14})," CBT Exam"]})]})]}),J&&a.jsx("div",{style:{marginTop:8,fontSize:12,color:"#10b981",fontWeight:600},children:J}),pe&&a.jsxs("div",{className:"glass-subcard prism-page-enter",style:{marginTop:10,padding:14,display:"flex",flexDirection:"column",gap:10},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8},children:[a.jsx("strong",{style:{fontSize:13},children:"Upload MCQ Set (.json / .txt) or Local .PDF"}),a.jsxs("label",{className:"btn-prism-glass btn-prism-sm",style:{cursor:"pointer"},children:[a.jsx(al,{size:13})," Choose File",a.jsx("input",{type:"file",accept:".json,.txt,.pdf",style:{display:"none"},onChange:Be})]})]}),a.jsx("textarea",{className:"prism-input",rows:4,value:At,onChange:U=>Ve(U.target.value),placeholder:`Or paste MCQs here:
Q.1 What is the time complexity of binary search?
(A) O(1) (B) O(log n) (C) O(n) (D) O(n log n)
Ans: B`}),a.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8},children:[a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>He(!1),children:"Cancel"}),a.jsx("button",{className:"btn-prism-primary",style:{padding:"6px 14px",fontSize:12},onClick:()=>me(Wg(At),"Pasted MCQ Set"),children:"Load Pasted MCQs"})]})]}),a.jsx("div",{style:{display:"flex",gap:5,flexWrap:"wrap",marginTop:10,maxHeight:74,overflowY:"auto"},children:(n||[]).map(U=>a.jsx("button",{className:`prism-pill ${c===U.paperId?"active":""}`,style:{padding:"4px 10px",fontSize:11.5,border:"1px solid var(--glass-border)",background:c===U.paperId?"linear-gradient(135deg, #0071e3, #4f46e5)":"var(--glass-surface-subtle)"},onClick:()=>u(U.paperId),children:U.paperId.replace(/_/g," ")},U.paperId))})]}),f==="pdf-omr"&&a.jsxs("div",{style:{display:"flex",gap:14,alignItems:"stretch",width:"100%",height:"calc(100vh - 205px)",minHeight:560},children:[a.jsx("div",{className:"glass-card",style:{flex:1.5,minWidth:0,height:"100%",overflow:"hidden",padding:6,display:"flex",flexDirection:"column"},children:c?a.jsx("iframe",{src:w,title:`${c} Original PDF`,style:{width:"100%",height:"100%",border:"none",borderRadius:16,background:"#ffffff"}},`${t}_${c}`):a.jsxs("div",{style:{margin:"auto",textAlign:"center",padding:24,maxWidth:400},className:"prism-muted",children:[a.jsx(al,{size:34,style:{opacity:.6,marginBottom:10}}),a.jsx("div",{style:{fontWeight:700,fontSize:14,marginBottom:6},children:"No PDF Selected or Bundled"}),a.jsx("p",{style:{fontSize:12.5,marginBottom:14},children:"Upload your own MCQ file (.json / .txt) or local .pdf to solve right here, or switch to Parsed Sheet."}),a.jsxs("div",{style:{display:"flex",gap:8,justifyContent:"center",flexWrap:"wrap"},children:[a.jsxs("button",{className:"btn-prism-primary",style:{padding:"7px 14px",fontSize:12.5},onClick:()=>He(!0),children:[a.jsx(al,{size:13})," Upload MCQ / PDF"]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>p("sheet"),children:[a.jsx(Tc,{size:13})," Open Parsed Sheet"]})]})]})}),a.jsxs("div",{className:"glass-card prism-edge",style:{width:450,maxWidth:"46%",minWidth:340,height:"100%",overflowY:"auto",padding:15,display:"flex",flexDirection:"column",gap:11},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:11},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[a.jsx("strong",{style:{fontSize:13},children:"Live GATE Scorer & Answer Confirm"}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",style:{padding:"3px 8px",fontSize:11},onClick:()=>{const U={};for(let N=1;N<=65;N++)U[N]={...C[N],userAns:""};I(U)},children:[a.jsx(xv,{size:11})," Reset"]})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:6,textAlign:"center"},children:[a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Tried"}),a.jsxs("div",{style:{fontSize:15,fontWeight:800},children:[Et.attempted,"/65"]})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Correct"}),a.jsx("div",{style:{fontSize:15,fontWeight:800,color:"#10b981"},children:Et.correct})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Wrong"}),a.jsx("div",{style:{fontSize:15,fontWeight:800,color:"#ef4444"},children:Et.wrong})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Score"}),a.jsx("div",{style:{fontSize:15,fontWeight:800,color:"#0071e3"},children:Et.score})]})]}),a.jsxs("div",{style:{fontSize:11,marginTop:5,display:"flex",justifyContent:"space-between"},className:"prism-muted",children:[a.jsxs("span",{children:["Accuracy: ",a.jsxs("strong",{children:[Et.accuracy,"%"]})]}),a.jsxs("span",{children:["Official Keys Loaded: ",a.jsxs("strong",{children:[Et.keyedCount,"/65"]})," (Max ",Et.maxKeyedMarks,"m)"]})]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:12},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,marginBottom:8},children:[a.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"},children:[a.jsxs("span",{className:"prism-tag blue",children:["Q.",E," (",E<=10?"GA":t,")"]}),a.jsxs("span",{className:"prism-tag purple",children:[je.qType," • ",je.marks,"m"]}),(ke==null?void 0:ke.syllabusCode)&&a.jsx("span",{className:"prism-tag",children:ke.syllabusCode})]}),a.jsxs("div",{style:{display:"flex",gap:5},children:[a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:E<=1,onClick:()=>P(U=>Math.max(1,U-1)),children:a.jsx(Mc,{size:13})}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:E>=65,onClick:()=>P(U=>Math.min(65,U+1)),children:a.jsx(Ec,{size:13})})]})]}),a.jsxs("div",{style:{fontSize:11,fontWeight:700,marginBottom:4,display:"flex",alignItems:"center",gap:5},className:"prism-muted",children:[a.jsx(Ii,{size:12,color:"#10b981"}),"Confirm Question Taken from Left PDF:"]}),a.jsx("div",{style:{fontSize:13,lineHeight:1.5,whiteSpace:"pre-wrap",maxHeight:145,overflowY:"auto",padding:"8px 10px",borderRadius:10,background:"var(--glass-surface)",border:"1px solid var(--glass-border)"},children:ke!=null&&ke.stem?ke.stem:`Question ${E} (Scanned/diagram PDF — verify stem on the left PDF and enter your answer & key below).`})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:12},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[a.jsxs("strong",{style:{fontSize:12.5,display:"flex",alignItems:"center",gap:6},children:[a.jsx(Is,{size:14,color:"#0071e3"}),"How It Is Solved & Verified Answer"]}),a.jsxs("button",{type:"button",className:"prism-pill",style:{padding:"2px 8px",fontSize:11},onClick:()=>B(U=>!U),children:[k?a.jsx(rS,{size:11}):a.jsx(qh,{size:11}),k?"Hide":"Show"]})]}),k&&a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:7,fontSize:12.5},children:[a.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[je.keyAns?a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Ii,{size:12})," Verified Answer Key: ",je.keyAns]}):a.jsx("span",{className:"prism-tag amber",children:"No Embedded Key — Enter Manually Below"}),(ke==null?void 0:ke.keySource)&&a.jsx("span",{className:"prism-tag",children:ke.keySource})]}),((L==null?void 0:L.solutionSteps)||[]).map((U,N)=>a.jsxs("div",{style:{padding:"6px 9px",borderRadius:8,background:"var(--glass-surface)",border:"1px solid var(--glass-border)"},children:[a.jsx("div",{style:{fontWeight:700,fontSize:11.5,color:"var(--prism-accent)"},children:U.step}),a.jsx("div",{style:{fontSize:12,marginTop:2,lineHeight:1.45},children:U.detail})]},N))]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:12,display:"flex",flexDirection:"column",gap:8},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsxs("strong",{style:{fontSize:12.5},children:["Confirm Data (",je.qType==="NAT"?"NAT Numeric Input":"4 MCQ Options A–D","):"]}),a.jsxs("div",{style:{display:"flex",gap:4},children:[a.jsxs("select",{className:"prism-select",style:{width:"auto",padding:"3px 6px",fontSize:11},value:je.qType,onChange:U=>Ft({qType:U.target.value,userAns:""}),children:[a.jsx("option",{value:"MCQ",children:"MCQ"}),a.jsx("option",{value:"MSQ",children:"MSQ"}),a.jsx("option",{value:"NAT",children:"NAT"})]}),a.jsxs("select",{className:"prism-select",style:{width:"auto",padding:"3px 6px",fontSize:11},value:je.marks,onChange:U=>Ft({marks:Number(U.target.value)}),children:[a.jsx("option",{value:1,children:"1m"}),a.jsx("option",{value:2,children:"2m"})]})]})]}),je.qType==="NAT"?a.jsx("input",{className:"prism-input",style:{padding:"8px 10px",fontSize:13},value:je.userAns||"",onChange:U=>Ft({userAns:U.target.value}),placeholder:"Enter numeric value to confirm..."}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:["A","B","C","D"].map(U=>{const N=Array.isArray(je.userAns)?je.userAns:String(je.userAns||"").split(/[;,]/).filter(Boolean),K=je.qType==="MSQ"?N.includes(U):String(je.userAns||"").toUpperCase()===U,V=String(je.keyAns||"").toUpperCase(),ce=V&&(je.qType==="MSQ"?V.split(/[;,]/).includes(U):V===U);let ue=K?"#0071e3":"var(--glass-border)",de=K?"rgba(0, 113, 227, 0.16)":"var(--glass-surface)";return k&&K&&V?(ue=ce?"#10b981":"#ef4444",de=ce?"rgba(16, 185, 129, 0.18)":"rgba(239, 68, 68, 0.18)"):k&&ce&&je.userAns&&(ue="#10b981",de="rgba(16, 185, 129, 0.12)"),a.jsxs("button",{type:"button",onClick:()=>je.qType==="MSQ"?sn(U):Ft({userAns:K?"":U}),style:{textAlign:"left",padding:"8px 10px",borderRadius:10,border:`1.5px solid ${ue}`,background:de,color:"var(--prism-ink)",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,fontSize:12.5},children:[a.jsxs("span",{children:[a.jsxs("strong",{children:["(",U,")"]})," ",W[U]?W[U]:`Option ${U}`]}),k&&ce&&je.userAns&&a.jsx(ns,{size:15,color:"#10b981"}),k&&K&&V&&!ce&&a.jsx(of,{size:15,color:"#ef4444"})]},U)})}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginTop:2},children:[a.jsx("span",{style:{fontSize:11,fontWeight:700,whiteSpace:"nowrap"},className:"prism-muted",children:"Official / Manual Key:"}),a.jsx("input",{className:"prism-input",style:{padding:"5px 8px",fontSize:12},value:je.keyAns||"",onChange:U=>Ft({keyAns:U.target.value}),placeholder:"A/B/C/D or number..."})]}),(()=>{const U=Xg(je);return U.status==="correct"?a.jsxs("span",{className:"prism-tag green",children:[a.jsx(ns,{size:13})," Q.",E," Confirmed Correct (+",U.delta,")"]}):U.status==="wrong"?a.jsxs("span",{className:"prism-tag red",children:[a.jsx(of,{size:13})," Q.",E," Incorrect (",Number(U.delta.toFixed(2)),")"]}):null})(),a.jsxs("button",{className:"btn-prism-primary",style:{justifyContent:"center",padding:"8px 12px",fontSize:12.5},onClick:()=>P(U=>U<65?U+1:1),children:["Confirm & Next Question (",E<65?`Q.${E+1}`:"Q.1",")"]})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,marginBottom:5},className:"prism-muted",children:"Jump to Question (1–65):"}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(8, 1fr)",gap:4},children:Array.from({length:65},(U,N)=>N+1).map(U=>{const N=Et.statusMap[U];let K="var(--glass-surface-subtle)",V="var(--prism-ink)";return N==="correct"?(K="rgba(16, 185, 129, 0.28)",V="#10b981"):N==="wrong"?(K="rgba(239, 68, 68, 0.25)",V="#ef4444"):N==="unkeyed"&&(K="rgba(0, 113, 227, 0.22)",V="#0071e3"),a.jsx("button",{type:"button",onClick:()=>P(U),style:{padding:"4px 0",fontSize:11,fontWeight:700,borderRadius:6,border:U===E?"2px solid var(--prism-accent)":"1px solid var(--glass-border)",background:K,color:V,cursor:"pointer"},children:U},U)})})]})]})]}),f==="sheet"&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"glass-card no-print",style:{padding:14,display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[a.jsxs("div",{style:{position:"relative",minWidth:200,flex:"1 1 210px",maxWidth:300},children:[a.jsx(vv,{size:14,style:{position:"absolute",left:12,top:12,opacity:.6}}),a.jsx("input",{className:"prism-input",style:{paddingLeft:32},value:x,onChange:U=>{d(U.target.value),F(0)},placeholder:"Search stem or syllabus topic..."})]}),a.jsxs("select",{className:"prism-select",style:{width:"auto"},value:g,onChange:U=>M(U.target.value),children:[a.jsx("option",{value:"ALL",children:"All Types"}),a.jsx("option",{value:"MCQ",children:"MCQ"}),a.jsx("option",{value:"MSQ",children:"MSQ"}),a.jsx("option",{value:"NAT",children:"NAT"})]}),a.jsxs("select",{className:"prism-select",style:{width:"auto"},value:S,onChange:U=>T(U.target.value),children:[a.jsx("option",{value:"ALL",children:"All Difficulty"}),a.jsx("option",{value:"Easy",children:"Easy"}),a.jsx("option",{value:"Medium",children:"Medium"}),a.jsx("option",{value:"Hard",children:"Hard"})]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:6,fontSize:12.5,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:y,onChange:U=>_(U.target.checked)}),"Show Out-of-Syllabus"]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>window.print(),children:[a.jsx(gS,{size:14})," Print"]})]}),A?a.jsxs("div",{className:"glass-card",style:{padding:40,textAlign:"center"},children:["Loading ",c,"..."]}):a.jsxs("div",{className:`paper-split-layout ${mt?"answer-open":""}`,children:[a.jsx("div",{className:"paper-left-pane",children:a.jsxs("div",{className:"paper-sheet-container",style:{padding:"26px 30px",maxWidth:"100%",fontSize:(i==null?void 0:i.paperFontSize)||15},children:[a.jsxs("div",{className:"paper-sheet-header",children:[a.jsxs("h2",{children:["GATE ",(se=h==null?void 0:h.paper)==null?void 0:se.year," — ",e," (",t,")"]}),a.jsxs("div",{className:"paper-sheet-meta",children:[a.jsxs("span",{children:["Paper: ",c]}),a.jsxs("span",{children:["Extraction: ",(ge=h==null?void 0:h.paper)==null?void 0:ge.extractionMethod]}),a.jsxs("span",{children:["Questions: ",z.length]})]})]}),Ne.length>0&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"paper-section-banner",children:"Section A: General Aptitude (GA)"}),Ne.map(U=>{const N=z.findIndex(K=>K.qid===U.qid);return a.jsx(qg,{q:U,isActive:(We==null?void 0:We.qid)===U.qid,onSelect:()=>F(N),bookmarked:Ye.has(U.qid),onToggleBookmark:r,showConfidence:(i==null?void 0:i.showConfidenceBadges)!==!1},U.qid)})]}),R.length>0&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"paper-section-banner",children:["Section B: ",e," (",t,")"]}),R.map(U=>{const N=z.findIndex(K=>K.qid===U.qid);return a.jsx(qg,{q:U,isActive:(We==null?void 0:We.qid)===U.qid,onSelect:()=>F(N),bookmarked:Ye.has(U.qid),onToggleBookmark:r,showConfidence:(i==null?void 0:i.showConfidenceBadges)!==!1},U.qid)})]})]})}),a.jsx("div",{className:"solver-pane glass-card prism-edge",style:{padding:20},children:We?a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8},children:[a.jsxs("span",{className:"prism-tag blue",children:["Q.",We.qNum," (",j+1,"/",z.length,")"]}),a.jsxs("div",{style:{display:"flex",gap:5},children:[a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:j<=0,onClick:()=>F(U=>U-1),children:[a.jsx(Mc,{size:14})," Prev"]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:j>=z.length-1,onClick:()=>F(U=>U+1),children:["Next ",a.jsx(Ec,{size:14})]})]})]}),a.jsx("div",{style:{fontSize:13.5,whiteSpace:"pre-wrap",maxHeight:160,overflowY:"auto"},children:We.stem}),We.options&&Object.keys(We.options).length>0?a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:["A","B","C","D"].map(U=>We.options[U]?a.jsxs("label",{className:"glass-subcard",style:{padding:"8px 10px",display:"flex",gap:8,cursor:"pointer"},children:[a.jsx("input",{type:We.qType==="MSQ"?"checkbox":"radio",name:`s_${We.qid}`,checked:We.qType==="MSQ"?Array.isArray(Z)&&Z.includes(U):Z===U,onChange:()=>We.qType==="MSQ"?Ee(We.qid,U):G(N=>({...N,[We.qid]:U}))}),a.jsxs("span",{style:{fontSize:13},children:[a.jsxs("strong",{children:["(",U,")"]})," ",We.options[U]]})]},U):null)}):a.jsx("input",{className:"prism-input",value:Z||"",onChange:U=>G(N=>({...N,[We.qid]:U.target.value})),placeholder:"Enter NAT value..."}),a.jsx("textarea",{className:"prism-textarea",rows:2,value:Y[We.qid]||"",onChange:U=>ne(N=>({...N,[We.qid]:U.target.value})),placeholder:"Rough work..."}),a.jsxs("button",{className:"btn-prism-primary",style:{justifyContent:"center"},disabled:ye,onClick:Le,children:[a.jsx(mS,{size:14})," ",mt?"Hide Answer":"Show Answer & Details"]}),a.jsx("div",{className:`answer-slide-drawer ${mt?"open":""}`,children:xt&&a.jsxs("div",{className:"glass-subcard",style:{padding:12,fontSize:13},children:[xt.officialAnswer&&a.jsxs("div",{style:{marginBottom:6},children:[a.jsx("strong",{children:"Key:"})," ",xt.officialAnswer]}),a.jsx("div",{style:{whiteSpace:"pre-wrap"},children:xt.explanation})]})})]}):a.jsx("div",{style:{padding:20,textAlign:"center"},className:"prism-muted",children:"No parsed text questions available. Use Original PDF + Confirm & Solve view."})})]})]}),f==="raw"&&a.jsxs("div",{className:"glass-card",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:12,flexWrap:"wrap",gap:8},children:[a.jsxs("strong",{children:["Extracted Plain Text: data/extracted_fields/",t,"/",c,".txt"]}),a.jsxs("span",{className:"prism-tag",children:["Method: ",(he=h==null?void 0:h.paper)==null?void 0:he.extractionMethod," • ",(re=(ie=h==null?void 0:h.paper)==null?void 0:ie.textChars)==null?void 0:re.toLocaleString()," chars"]})]}),a.jsx("pre",{className:"paper-raw-text",children:(h==null?void 0:h.rawText)||"No extracted text available."})]})]})}function qg({q:t,isActive:e,onSelect:n,bookmarked:i,onToggleBookmark:s,showConfidence:r=!0}){const o=t.options||{};return a.jsxs("div",{className:`paper-question-block ${e?"active-q":""}`,style:{cursor:"pointer"},onClick:n,children:[a.jsxs("div",{className:"paper-q-header",children:[a.jsxs("span",{className:"paper-q-num",children:["Q.",t.qNum," ",a.jsxs("span",{style:{fontWeight:500,fontSize:12,opacity:.75},children:["(",t.qType," • ",t.marks,"m)"]})]}),a.jsxs("div",{className:"paper-q-badges",children:[t.answer&&a.jsxs("span",{className:"paper-q-badge",style:{background:"#dcfce7",color:"#166534",borderColor:"#86efac"},children:["Key: ",t.answer]}),r&&a.jsxs("span",{className:"paper-q-badge syl",children:[a.jsx(Is,{size:10,style:{marginRight:3,verticalAlign:"middle"}}),t.syllabusCode," (",Math.round((t.mlConfidence||0)*100),"%)"]}),a.jsxs("button",{className:"paper-q-badge no-print",style:{cursor:"pointer",background:i?"#fef3c7":void 0,color:i?"#b45309":void 0},onClick:l=>{l.stopPropagation(),s&&s(t)},children:[a.jsx(cv,{size:10,style:{verticalAlign:"middle",marginRight:2}}),i?"Saved":"Save"]})]})]}),a.jsx("div",{className:"paper-q-stem",children:t.stem}),Object.keys(o).length>0&&a.jsx("div",{className:"paper-options-grid",children:["A","B","C","D"].map(l=>o[l]?a.jsxs("div",{className:"paper-option-item",children:[a.jsxs("span",{className:"paper-option-label",children:["(",l,")"]}),a.jsx("span",{children:o[l]})]},l):null)})]})}function sA({blueprint:t=[]}){const[e,n]=X.useState(11),[i,s]=X.useState(48),[r,o]=X.useState(null),l=e+i,c=Math.min(1e3,Math.max(120,Math.round(350+(l-28.5)/(76-28.5)*550)));let u="Below Qualifying Cutoff (~28.5 Marks)",h="Focus on PYQ Drilling & Conceptual Clarity",m="#ef4444";l>=74?(u="AIR 1 – 80",h="IISc Bengaluru / IIT Bombay / IIT Madras (Top CS)",m="#10b981"):l>=62?(u="AIR 80 – 350",h="Old IITs (IIT Delhi, Kanpur, Kharagpur, Roorkee)",m="#0071e3"):l>=50?(u="AIR 350 – 1,200",h="IIT Hyderabad, Guwahati, BHU, Top NITs",m="#6366f1"):l>=38?(u="AIR 1,200 – 4,500",h="NIT Trichy, Surathkal, Warangal / New IITs / IIITs",m="#0ea5e9"):l>=28.5&&(u="AIR 4,500 – 16,000 (GATE Qualified)",h="State Govt / NITs / PSU Shortlists (with higher score)",m="#f59e0b");const f=Math.max(14,...t.map(p=>Math.max(p.officialTargetMarks||0,p.mlPredicted2027Marks||0)));return a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12,flexWrap:"wrap",gap:8},children:[a.jsxs("h3",{style:{margin:0,display:"flex",alignItems:"center",gap:8,fontSize:17},children:[a.jsx(tS,{size:18,color:"#0071e3"}),"GATE 2027 Weightage: Target vs ML Forecast"]}),a.jsxs("div",{style:{display:"flex",gap:10,fontSize:11.5},children:[a.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[a.jsx("span",{style:{width:10,height:10,borderRadius:3,background:"rgba(148,163,184,0.6)",display:"inline-block"}}),"Official"]}),a.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[a.jsx("span",{style:{width:10,height:10,borderRadius:3,background:"#0071e3",display:"inline-block"}}),"ML 2027"]})]})]}),a.jsx("div",{style:{width:"100%",overflowX:"auto"},children:a.jsxs("svg",{viewBox:"0 0 640 245",style:{width:"100%",height:"auto",minWidth:440},children:[[0,5,10,15].map(p=>{const y=200-p/f*170;return a.jsxs("g",{children:[a.jsx("line",{x1:"32",y1:y,x2:"625",y2:y,stroke:"rgba(148,163,184,0.25)",strokeDasharray:"3,3"}),a.jsxs("text",{x:"24",y:y+4,fontSize:"10",fill:"currentColor",opacity:"0.6",textAnchor:"end",children:[p,"m"]})]},p)}),t.map((p,y)=>{const _=42+y*41.5,x=(p.officialTargetMarks||0)/f*170,d=(p.mlPredicted2027Marks||0)/f*170,g=r===p.code;return a.jsxs("g",{onMouseEnter:()=>o(p.code),onMouseLeave:()=>o(null),style:{cursor:"pointer"},children:[a.jsx("rect",{x:_,y:200-x,width:"13",height:Math.max(2,x),rx:"3",fill:"rgba(148,163,184,0.55)"}),a.jsx("rect",{x:_+15,y:200-d,width:"13",height:Math.max(2,d),rx:"3",fill:g?"#6366f1":"#0071e3"}),a.jsx("text",{x:_+14,y:"218",fontSize:"9.5",fontWeight:g?"700":"500",fill:"currentColor",opacity:g?"1":"0.75",textAnchor:"middle",children:p.code})]},p.code)})]})}),a.jsx("div",{style:{fontSize:12.5,minHeight:20},className:"prism-muted",children:r?(()=>{const p=t.find(y=>y.code===r);return p?`${p.code} (${p.title}): Official ~${p.officialTargetMarks}m | ML 2027 Forecast: ${p.mlPredicted2027Marks}m (${p.historicalQuestions} PYQs)`:""})():"Hover any bar to compare official syllabus target vs ML 25-year Ridge forecast."})]}),a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 12px",display:"flex",alignItems:"center",gap:8,fontSize:17},children:[a.jsx(_S,{size:18,color:"#6366f1"}),"GATE 2027 Score & AIR Rank Predictor"]}),a.jsx("p",{style:{margin:"0 0 16px",fontSize:13},className:"prism-muted",children:"Simulate your target GA + CS marks to estimate your normalized GATE Score (/1000) and All-India Rank admission tier."}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:14},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:4},children:[a.jsx("span",{children:"General Aptitude (GA) Target"}),a.jsxs("strong",{children:[e," / 15 Marks"]})]}),a.jsx("input",{type:"range",min:"0",max:"15",step:"0.5",value:e,onChange:p=>n(Number(p.target.value)),style:{width:"100%",accentColor:"#0071e3"}})]}),a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:4},children:[a.jsx("span",{children:"CS Core + Engg. Math Target"}),a.jsxs("strong",{children:[i," / 85 Marks"]})]}),a.jsx("input",{type:"range",min:"0",max:"85",step:"0.5",value:i,onChange:p=>s(Number(p.target.value)),style:{width:"100%",accentColor:"#6366f1"}})]})]}),a.jsxs("div",{className:"glass-subcard",style:{marginTop:18,padding:16,display:"flex",flexDirection:"column",gap:8},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8},children:[a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Projected Raw Marks"}),a.jsxs("div",{style:{fontSize:26,fontWeight:800,color:m},children:[l.toFixed(1)," ",a.jsx("span",{style:{fontSize:14,opacity:.7},children:"/ 100"})]})]}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Est. GATE Score"}),a.jsxs("div",{style:{fontSize:26,fontWeight:800},children:[c," ",a.jsx("span",{style:{fontSize:13,opacity:.7},children:"/ 1000"})]})]})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginTop:4},children:[a.jsx(Hh,{size:16,color:m}),a.jsx("strong",{style:{fontSize:14,color:m},children:u})]}),a.jsxs("div",{style:{fontSize:12.5},className:"prism-muted",children:[a.jsx(TS,{size:13,style:{verticalAlign:"middle",marginRight:5}}),h]})]})]})]})}function rA({activeField:t="CS",fieldName:e="Computer Science & IT",mlMetrics:n,verificationReport:i,onRetrained:s}){var A,v,E,P,C,I,k,B,L,D,j;const[r,o]=X.useState("Consider a 4-way set-associative cache of size 64 KB with 64-byte blocks and 32-bit physical addresses. Find the number of tag bits."),[l,c]=X.useState(null),[u,h]=X.useState(!1),[m,f]=X.useState(!1),p=async()=>{if(r.trim()){h(!0);try{const F=await lt.classifyQuestion(r);c(F)}catch(F){c({error:F.message})}finally{h(!1)}}},y=async()=>{f(!0);try{await lt.retrainMl(),await s()}finally{f(!1)}},_=n==null?void 0:n.evaluation,x=n==null?void 0:n.split40_60,d=n==null?void 0:n.marksModel,g=n==null?void 0:n.trainingStats,M=(n==null?void 0:n.classes)||[],S=(_==null?void 0:_.confusionMatrix)||[],T=Math.max(1,...S.flat());return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsxs("div",{className:"glass-card prism-edge",style:{padding:26},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:14},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag purple",children:[a.jsx(rf,{size:14})," Trained on 25 Years of GATE CS PDFs (Converted to Text)"]}),a.jsxs("h1",{style:{margin:"10px 0 6px",fontSize:25},children:["[",t,"] ",e," — ML Prediction Suite & Pattern Analyzer"]}),(n==null?void 0:n.pattern)&&a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:8},children:[a.jsxs("span",{className:"prism-tag blue",children:["Exam Pattern: ",n.pattern.gaQuestionsPerPaper," GA + ",n.pattern.coreQuestionsPerPaper," Core = 100 Marks"]}),a.jsxs("span",{className:"prism-tag green",children:["MCQ: ",n.pattern.mcqPct,"%"]}),a.jsxs("span",{className:"prism-tag purple",children:["NAT: ",n.pattern.natPct,"%"]}),a.jsxs("span",{className:"prism-tag amber",children:["MSQ: ",n.pattern.msqPct,"%"]}),(n==null?void 0:n.branchClassifier)&&a.jsxs("span",{className:"prism-tag",children:["35-Field Branch Classifier CV: ",(n.branchClassifier.accuracy*100).toFixed(1),"%"]})]}),a.jsxs("p",{style:{margin:0,fontSize:13.5,maxWidth:820},className:"prism-muted",children:[a.jsx("strong",{children:"Architecture:"})," ",(n==null?void 0:n.architecture)||"TF-IDF + Balanced-NB + Class-Weighted LogReg + CosineCentroid + Ridge Trend"]})]}),a.jsxs("button",{className:"btn-prism-glass",disabled:m,onClick:y,children:[a.jsx(gv,{size:15}),m?"Retraining on Corpus...":"Retrain All 3 ML Models"]})]}),a.jsxs("div",{className:"prism-grid-4",style:{marginTop:18},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Model 1: Topic CV Accuracy"}),a.jsx("div",{style:{fontSize:28,fontWeight:800,color:"#0071e3"},children:_?`${(_.accuracy*100).toFixed(2)}%`:"—"}),a.jsxs("div",{style:{fontSize:12,color:"#10b981",fontWeight:600},children:["Macro-F1: ",_?`${(_.macroF1*100).toFixed(2)}%`:"—"]}),x&&a.jsxs("div",{style:{fontSize:11.5,marginTop:4,color:"#38bdf8",fontWeight:600},children:["40/60 Split Acc: ",(x.accuracy*100).toFixed(2),"% (",x.trainSamples,"tr / ",x.testSamples,"te)"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Model 2: Marks (1m vs 2m) CV"}),a.jsx("div",{style:{fontSize:28,fontWeight:800,color:"#6366f1"},children:d!=null&&d.cvAccuracy?`${(d.cvAccuracy*100).toFixed(2)}%`:"—"}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:["Trained on ",(d==null?void 0:d.samples)??0," digital Qs"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Training Corpus"}),a.jsx("div",{style:{fontSize:28,fontWeight:800},children:(g==null?void 0:g.totalCorpusQuestions)??"—"}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(g==null?void 0:g.highConfidenceTrainingSamples)??0," labeled + ",(g==null?void 0:g.syllabusAnchorSamples)??0," anchors"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"TF-IDF Vocabulary"}),a.jsx("div",{style:{fontSize:28,fontWeight:800},children:((A=g==null?void 0:g.vocabSize)==null?void 0:A.toLocaleString())??"—"}),a.jsxs("div",{style:{fontSize:12,color:"#ef4444",fontWeight:600},children:[(g==null?void 0:g.outOfSyllabusFiltered)??0," out-of-syllabus rejected"]})]})]})]}),a.jsx(sA,{blueprint:(n==null?void 0:n.blueprint2027)||[]}),i&&a.jsxs("div",{className:"glass-card prism-edge",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 8px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(Ii,{size:18,color:"#10b981"}),"3-Pass Answer Key & ML Prediction Audit (",i.totalKeyedQuestions," Keyed Questions / ",i.keyedPapersCount," Papers)"]}),a.jsxs("div",{className:"prism-grid-3",style:{marginTop:12},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Pass 1: Key & Marking Integrity"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800,color:"#10b981",marginTop:4},children:[(v=i.pass1_keyAndMarkingIntegrity)==null?void 0:v.ratePct,"%"]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(E=i.pass1_keyAndMarkingIntegrity)==null?void 0:E.passed," / ",(P=i.pass1_keyAndMarkingIntegrity)==null?void 0:P.total," verified"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Pass 2: MCQ Option Alignment"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800,color:"#0071e3",marginTop:4},children:[(C=i.pass2_optionAndPaperAlignment)==null?void 0:C.ratePct,"%"]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(I=i.pass2_optionAndPaperAlignment)==null?void 0:I.passed," / ",(k=i.pass2_optionAndPaperAlignment)==null?void 0:k.total," options matched"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Pass 3: ML Syllabus Consistency"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800,color:"#6366f1",marginTop:4},children:[(B=i.pass3_mlSyllabusAlignment)==null?void 0:B.ratePct,"%"]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(L=i.pass3_mlSyllabusAlignment)==null?void 0:L.passed," / ",(D=i.pass3_mlSyllabusAlignment)==null?void 0:D.total," aligned"]})]})]})]}),((j=n==null?void 0:n.algorithmBenchmarks)==null?void 0:j.length)>0&&a.jsxs("div",{className:"glass-card prism-edge",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 6px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(rf,{size:18,color:"#6366f1"}),"Multi-Algorithm 5-Fold Cross-Validation Leaderboard (",t,")"]}),a.jsx("p",{style:{margin:"0 0 12px",fontSize:13},className:"prism-muted",children:"Long-run benchmark comparing 5 distinct ML architectures + Stacked Meta-Ensemble on the same stratified folds."}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Rank"}),a.jsx("th",{children:"ML Algorithm"}),a.jsx("th",{children:"5-Fold CV Accuracy"}),a.jsx("th",{children:"Macro-F1 Score"}),a.jsx("th",{children:"Training Time"})]})}),a.jsx("tbody",{children:n.algorithmBenchmarks.map((F,H)=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsxs("strong",{children:["#",H+1]})}),a.jsxs("td",{children:[a.jsx("strong",{children:F.algorithm}),H===0&&a.jsx("span",{className:"prism-tag green",style:{marginLeft:8},children:"Best"})]}),a.jsx("td",{children:a.jsxs("strong",{children:[(F.accuracy*100).toFixed(2),"%"]})}),a.jsxs("td",{children:[(F.macroF1*100).toFixed(2),"%"]}),a.jsxs("td",{children:[F.cvSeconds,"s"]})]},F.algorithm))})]})})]}),a.jsxs("div",{className:"glass-card prism-edge",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8},children:[a.jsx(Is,{size:18,color:"#0071e3"}),a.jsx("h2",{style:{margin:0,fontSize:20},children:"Live GATE 2027 Syllabus Boundary, Topic & Marks Predictor"})]}),a.jsx("p",{style:{margin:"0 0 12px",fontSize:13.5},className:"prism-muted",children:"Paste any question below to predict its GATE 2027 syllabus section, expected marks tier (1m vs 2m), and verify whether it passes the strict Out-of-Syllabus Gate."}),a.jsx("textarea",{className:"prism-textarea",rows:3,value:r,onChange:F=>o(F.target.value)}),a.jsxs("div",{style:{display:"flex",gap:10,marginTop:10,flexWrap:"wrap"},children:[a.jsxs("button",{className:"btn-prism-primary",disabled:u,onClick:p,children:[a.jsx(Xh,{size:16}),u?"Predicting...":"Predict Topic, Marks & Syllabus Gate"]}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o("Compute the cyclomatic complexity of a control flow graph in software engineering testing using COCOMO."),children:"Test Out-of-Syllabus Example"}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o("Find the conflict serializability precedence graph and B+ tree order for a relational database transaction."),children:"Test DBMS Example"})]}),l&&!l.error&&a.jsxs("div",{className:"glass-subcard",style:{marginTop:16,padding:18,borderColor:l.inSyllabus?"rgba(16,185,129,0.45)":"rgba(239,68,68,0.45)"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[l.inSyllabus?a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Ii,{size:14})," IN GATE 2027 SYLLABUS"]}):a.jsxs("span",{className:"prism-tag red",children:[a.jsx($h,{size:14})," OUT OF GATE 2027 SYLLABUS — BLOCKED"]}),a.jsxs("strong",{style:{fontSize:16},children:[l.predictedCode,": ",l.predictedTitle]}),a.jsxs("span",{className:"prism-tag blue",children:["Confidence: ",(l.confidence*100).toFixed(1),"%"]}),l.predictedMarks&&a.jsxs("span",{className:"prism-tag amber",children:[a.jsx(cS,{size:13})," Est. ",l.predictedMarks,"-Mark Tier"]})]}),l.outOfSyllabusReason&&a.jsxs("div",{style:{marginTop:8,color:"#ef4444",fontSize:13.5,fontWeight:600},children:["Boundary Gate Reason: ",l.outOfSyllabusReason]}),a.jsx("div",{style:{display:"flex",gap:10,marginTop:10,flexWrap:"wrap"},children:(l.top3||[]).map(F=>a.jsxs("span",{className:"prism-tag",children:[F.code," (",F.title,"): ",(F.probability*100).toFixed(1),"%"]},F.code))})]})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 12px",display:"flex",alignItems:"center",gap:8},children:[a.jsx($_,{size:18,color:"#0071e3"}),"GATE 2027 Predicted Blueprint (Ridge Trend)"]}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Section"}),a.jsx("th",{children:"Hist Qs"}),a.jsx("th",{children:"Recent (22–26)"}),a.jsx("th",{children:"ML 2027 Marks"})]})}),a.jsx("tbody",{children:((n==null?void 0:n.blueprint2027)||[]).map(F=>a.jsxs("tr",{children:[a.jsxs("td",{children:[a.jsx("strong",{children:F.code})," ",F.title]}),a.jsx("td",{children:F.historicalQuestions}),a.jsxs("td",{children:[F.recent2022_2026Marks,"m"]}),a.jsx("td",{children:a.jsxs("span",{className:"prism-tag purple",children:[F.mlPredicted2027Marks,"m"]})})]},F.code))})]})})]}),a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 12px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(ns,{size:18,color:"#10b981"}),"Per-Section Precision / Recall / F1 (5-Fold CV)"]}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Class"}),a.jsx("th",{children:"Support"}),a.jsx("th",{children:"Precision"}),a.jsx("th",{children:"Recall"}),a.jsx("th",{children:"F1"})]})}),a.jsx("tbody",{children:((_==null?void 0:_.perClass)||[]).map(F=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsx("strong",{children:F.code})}),a.jsx("td",{children:F.support}),a.jsxs("td",{children:[(F.precision*100).toFixed(1),"%"]}),a.jsxs("td",{children:[(F.recall*100).toFixed(1),"%"]}),a.jsx("td",{children:a.jsxs("strong",{children:[(F.f1*100).toFixed(1),"%"]})})]},F.code))})]})})]})]}),S.length>0&&a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsx("h3",{style:{margin:"0 0 12px"},children:"14 × 14 Syllabus Confusion Matrix (Out-of-Fold CV)"}),a.jsx("div",{style:{overflowX:"auto"},children:a.jsxs("table",{style:{borderCollapse:"collapse",fontSize:11.5,width:"100%"},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{style:{padding:6,textAlign:"left"},children:"True \\ Pred"}),M.map(F=>a.jsx("th",{style:{padding:6,textAlign:"center"},children:F},F))]})}),a.jsx("tbody",{children:S.map((F,H)=>a.jsxs("tr",{children:[a.jsx("td",{style:{padding:6,fontWeight:700},children:M[H]}),F.map((G,Y)=>{const ne=G/T,fe=H===Y,De=fe?`rgba(16, 185, 129, ${.14+ne*.72})`:G>0?`rgba(239, 68, 68, ${.14+ne*.52})`:"transparent";return a.jsx("td",{style:{padding:6,textAlign:"center",background:De,border:"1px solid rgba(148,163,184,0.22)",fontWeight:fe?700:400},children:G},Y)})]},M[H]))})]})})]})]})}const aA=[{code:"CS-1",title:"Discrete Math & Probability",formulas:["Euler Planar Formula: V - E + F = 2 (connected planar graph); E <= 3V - 6","Bayes Theorem: P(A|B) = P(B|A)P(A) / P(B); Variance Var(X) = E[X²] - (E[X])²","Poisson: P(X=k) = (e^-λ λ^k)/k!, Mean = Var = λ; Exponential Mean = 1/λ","Eigenvalues of f(A): f(λ); det(A) = Π λ_i; trace(A) = Σ λ_i"]},{code:"CS-2",title:"Digital Logic & IEEE 754",formulas:["n-bit 2's Complement Range: -2^(n-1) to +(2^(n-1) - 1)","Boolean: A + A'B = A + B; (A+B)(A+C) = A + BC; De Morgan: (AB)' = A' + B'","IEEE-754 Single (32-bit): 1 Sign + 8 Exp (bias 127) + 23 Mantissa: (-1)^S × 1.M × 2^(E-127)","Mod-N Ripple Counter needs ceil(log2(N)) flip-flops"]},{code:"CS-3",title:"COA: Cache & Pipelining",formulas:["Address = [Tag | Index | Block Offset]; Offset = log2(Block Size), Index = log2(#Sets)","k-stage Pipeline Speedup S = (k · n) / (k + n - 1) -> k as n -> ∞","Effective CPI = Base CPI + Stall Cycles/Inst; AMAT = Hit Time + Miss Rate × Miss Penalty","DMA Cycle Stealing vs Burst Mode: Data transfer rate = Bus Width / Bus Cycle"]},{code:"CS-4 / CS-5",title:"DS, Algorithms & Recurrences",formulas:["Master Theorem: T(n) = aT(n/b) + Θ(n^d): compare log_b(a) vs d","Binary Tree: Leaf nodes n0 = n2 + 1; Max nodes at height h = 2^(h+1) - 1","Sorting Worst Case: Merge/Heap = Θ(n log n); Quick/Insertion = Θ(n²)","Dijkstra (Min-Heap): O((V+E) log V); Bellman-Ford: O(VE); Floyd-Warshall: O(V³)"]},{code:"CS-6 / CS-7",title:"TOC & Compiler Design",formulas:["Closure: Regular closed under Union, Concat, Kleene*, Complement, Intersection, Reversal","CFL NOT closed under Intersection and Complement (DCFL closed under Complement)","Parser Power: LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)","LL(1) requires no Left Recursion, Left Factored, disjoint FIRST/FOLLOW sets"]},{code:"CS-8",title:"Operating Systems",formulas:["Turnaround = Completion - Arrival; Waiting = Turnaround - Burst","Effective Memory Access Time (TLB): EMAT = α(t_TLB + t_mem) + (1-α)(t_TLB + 2·t_mem)","Page Fault EMAT = (1-p)·t_mem + p·t_pagefault; Multi-level page table reduces memory","Deadlock Avoidance (Banker's): Safe sequence exists => No deadlock"]},{code:"CS-9",title:"Databases & Transactions",formulas:["BCNF: For every X -> Y (non-trivial), X must be a Superkey","3NF: X -> Y either X is Superkey OR Y is a Prime Attribute","Conflict Serializability: Precedence graph must be acyclic (DAG)","B+ Tree Order p: Max pointers = p, Max keys = p-1; Leaf has data pointers + next pointer"]},{code:"CS-10",title:"Computer Networks",formulas:["Transmission Delay Tt = L / BW; Propagation Delay Tp = d / v; Efficiency (Stop&Wait) = 1 / (1 + 2a), a = Tp/Tt","Go-Back-N max window = 2^k - 1; Selective Repeat max window = 2^(k-1)","IPv4 Fragmentation: Fragment Offset is in units of 8 bytes; Payload must be multiple of 8","TCP Throughput <= W_max / RTT; Slow Start doubles cwnd per RTT until ssthresh"]}],ka=[{id:"BLZ-1",code:"CS-3",stem:"A direct-mapped cache has 256 KB capacity with 64-byte block size. For a 32-bit physical address, how many bits are used for the TAG?",options:{A:"14",B:"16",C:"18",D:"12"},ans:"A",exp:"256 KB / 64 B = 4096 blocks => Index = 12 bits. Offset = log2(64) = 6 bits. Tag = 32 - 12 - 6 = 14 bits."},{id:"BLZ-2",code:"CS-8",stem:"If TLB hit ratio is 90%, TLB access time is 10 ns, and main memory access time is 100 ns (single-level paging), what is the Effective Memory Access Time (ns)?",options:{A:"110 ns",B:"120 ns",C:"130 ns",D:"140 ns"},ans:"B",exp:"EMAT = 0.9*(10 + 100) + 0.1*(10 + 200) = 99 + 21 = 120 ns."},{id:"BLZ-3",code:"CS-9",stem:"Which normal form eliminates all partial functional dependencies of non-prime attributes on candidate keys, while still permitting transitive dependencies?",options:{A:"1NF",B:"2NF",C:"3NF",D:"BCNF"},ans:"B",exp:"2NF eliminates partial dependencies; 3NF eliminates transitive dependencies."},{id:"BLZ-4",code:"CS-10",stem:"In Selective Repeat ARQ with 4-bit sequence numbers, what is the maximum sender window size?",options:{A:"15",B:"16",C:"8",D:"7"},ans:"C",exp:"Selective Repeat max window = 2^(k-1) = 2^(4-1) = 8."},{id:"BLZ-5",code:"GA-3",stem:"In a knock-out tournament with 128 players and no ties, how many total matches are needed to determine the champion?",options:{A:"128",B:"127",C:"64",D:"63"},ans:"B",exp:"Each match eliminates 1 player; 127 eliminations require 127 matches."}];function oA({bookmarks:t=[],onRemoveBookmark:e,onClearBookmarks:n}){const[i,s]=X.useState("formulas"),[r,o]=X.useState(0),[l,c]=X.useState({}),u=ka[r],h=l[u.id],m=ka.filter(f=>l[f.id]===f.ans).length;return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsx("div",{className:"glass-card prism-edge",style:{padding:24},children:a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag purple",children:[a.jsx(Yh,{size:14})," High-Yield Revision Suite"]}),a.jsx("h1",{style:{margin:"8px 0 4px",fontSize:25},children:"Formula Vault, 5-Min Quick Blitz & Saved Bookmarks"}),a.jsx("p",{style:{margin:0,fontSize:13.5},className:"prism-muted",children:"Rapidly revise GATE 2027 formulas, drill 60-second conceptual questions, and review your bookmarked PYQs."})]}),a.jsxs("div",{className:"prism-nav-pills",children:[a.jsxs("button",{className:`prism-pill ${i==="formulas"?"active":""}`,onClick:()=>s("formulas"),children:[a.jsx(Z_,{size:14})," Formula Vault (8)"]}),a.jsxs("button",{className:`prism-pill ${i==="blitz"?"active":""}`,onClick:()=>s("blitz"),children:[a.jsx(lS,{size:14})," Quick Blitz (5 Qs)"]}),a.jsxs("button",{className:`prism-pill ${i==="bookmarks"?"active":""}`,onClick:()=>s("bookmarks"),children:[a.jsx(cv,{size:14})," Bookmarks (",t.length,")"]})]})]})}),i==="formulas"&&a.jsx("div",{className:"prism-grid-2",children:aA.map(f=>a.jsxs("div",{className:"glass-card glass-card-hover",style:{padding:20},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:10},children:[a.jsx("span",{className:"prism-tag blue",children:f.code}),a.jsx("h3",{style:{margin:0,fontSize:17},children:f.title})]}),a.jsx("ul",{style:{margin:0,paddingLeft:18,display:"flex",flexDirection:"column",gap:8,fontSize:13.5,lineHeight:1.5},children:f.formulas.map((p,y)=>a.jsx("li",{children:p},y))})]},f.code))}),i==="blitz"&&a.jsxs("div",{className:"glass-card prism-edge",style:{padding:26,maxWidth:820,margin:"0 auto",width:"100%"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[a.jsxs("span",{className:"prism-tag blue",children:["Question ",r+1," / ",ka.length]}),a.jsx("span",{className:"prism-tag purple",children:u.code})]}),a.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center"},children:[a.jsxs("span",{className:"prism-tag green",children:["Score: ",m," / ",ka.length]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>{c({}),o(0)},children:[a.jsx(xv,{size:13})," Reset"]})]})]}),a.jsx("p",{style:{fontSize:16,fontWeight:600,lineHeight:1.55,margin:"0 0 16px"},children:u.stem}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:["A","B","C","D"].map(f=>{const p=h===f,y=u.ans===f;let _="var(--glass-surface-subtle)",x="var(--glass-border)";return h&&(y?(_="rgba(16, 185, 129, 0.18)",x="#10b981"):p&&(_="rgba(239, 68, 68, 0.18)",x="#ef4444")),a.jsxs("button",{onClick:()=>c(d=>({...d,[u.id]:f})),style:{textAlign:"left",padding:"12px 16px",borderRadius:14,border:`1.5px solid ${x}`,background:_,color:"var(--prism-ink)",fontSize:14.5,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsxs("span",{children:[a.jsxs("strong",{children:["(",f,")"]})," ",u.options[f]]}),h&&y&&a.jsx(ns,{size:18,color:"#10b981"}),h&&p&&!y&&a.jsx(of,{size:18,color:"#ef4444"})]},f)})}),h&&a.jsxs("div",{className:"glass-subcard",style:{marginTop:16,padding:14,fontSize:13.5},children:[a.jsx("strong",{children:"Explanation:"})," ",u.exp]}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginTop:18},children:[a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:r===0,onClick:()=>o(f=>f-1),children:"Previous"}),a.jsx("button",{className:"btn-prism-primary",style:{padding:"7px 16px",fontSize:13},disabled:r===ka.length-1,onClick:()=>o(f=>f+1),children:"Next Question"})]})]}),i==="bookmarks"&&a.jsxs("div",{className:"glass-card",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("h3",{style:{margin:0},children:["Saved Revision Bookmarks (",t.length,")"]}),t.length>0&&a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:n,children:[a.jsx(wS,{size:13})," Clear All"]})]}),t.length===0?a.jsxs("p",{className:"prism-muted",children:["No questions bookmarked yet. Open the ",a.jsx("strong",{children:"25-Year Papers"})," tab and click the Bookmark icon on any tricky question to save it here for final revision."]}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:t.map(f=>a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:10,marginBottom:6},children:[a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[a.jsxs("span",{className:"prism-tag blue",children:[f.paperId," Q.",f.qNum]}),a.jsxs("span",{className:"prism-tag purple",children:[f.syllabusCode,": ",f.syllabusTitle]})]}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>e(f.qid),children:"Remove"})]}),a.jsx("div",{style:{fontSize:14,whiteSpace:"pre-wrap"},children:f.stem})]},f.qid))})]})]})}function Pl(t){const e=Math.max(0,Math.floor(t||0)),n=Math.floor(e/3600),i=Math.floor(e%3600/60),s=e%60;return n>0?`${n}h ${i}m ${s}s`:i>0?`${i}m ${s}s`:`${s}s`}function lA(t){const e=Math.max(0,Math.floor(t||0)),n=Math.floor(e/3600),i=Math.floor(e%3600/60);return n>0?`${n}h ${i}m`:i>0?`${i}m`:e>0?`${e}s`:""}function $g(t){return t?new Date(t).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"—"}function cA({calendarData:t,sessionStartTime:e,elapsedSeconds:n,activeField:i,onRefresh:s}){var S;const[r,o]=X.useState(()=>new Date),[l,c]=X.useState(()=>{const T=new Date;return`${T.getFullYear()}-${String(T.getMonth()+1).padStart(2,"0")}-${String(T.getDate()).padStart(2,"0")}`}),[u,h]=X.useState(()=>new Date);X.useEffect(()=>{const T=setInterval(()=>h(new Date),1e3);return()=>clearInterval(T)},[]),X.useEffect(()=>{s&&s()},[]);const m=X.useMemo(()=>{const T=new Map;for(const A of(t==null?void 0:t.days)||[])T.set(A.dateKey,A);return T},[t]),f=r.getFullYear(),p=r.getMonth(),y=r.toLocaleDateString([],{month:"long",year:"numeric"}),_=new Date(f,p,1).getDay(),x=new Date(f,p+1,0).getDate(),d=X.useMemo(()=>((t==null?void 0:t.days)||[]).reduce((T,A)=>T+(A.totalSeconds||0),0),[t]),g=m.get(l),M=[];for(let T=0;T<_;T++)M.push(null);for(let T=1;T<=x;T++)M.push(T);return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsxs("div",{className:"glass-card prism-edge",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:14},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag blue",children:[a.jsx(Wh,{size:14})," Live App Clock & Study Time Tracker"]}),a.jsx("h1",{style:{margin:"8px 0 4px",fontSize:25},children:"Study Calendar & Session Activity Log"}),a.jsx("p",{style:{margin:0,fontSize:13.5},className:"prism-muted",children:"Automatically logs when you start and close the app, writing daily study time into your persistent calendar."})]}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Current Wall Clock"}),a.jsx("div",{style:{fontSize:24,fontWeight:800,fontFamily:"monospace"},children:u.toLocaleTimeString()})]})]}),a.jsxs("div",{className:"prism-grid-4",style:{marginTop:18},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"App Started At"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,color:"#0071e3",marginTop:4},children:e?e.toLocaleTimeString():"—"}),a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:e?e.toLocaleDateString():""})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Current Session Time"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,color:"#10b981",fontFamily:"monospace",marginTop:4},children:Pl(n)}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["Active Field: ",i]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Total Logged Study Time"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,color:"#6366f1",marginTop:4},children:Pl(d)}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["Across ",((t==null?void 0:t.days)||[]).length," active day(s)"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Recorded Sessions"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,marginTop:4},children:((t==null?void 0:t.recentSessions)||[]).length}),a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Auto-saved on close"})]})]})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("h3",{style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[a.jsx(Vh,{size:18,color:"#0071e3"})," ",y]}),a.jsxs("div",{style:{display:"flex",gap:6},children:[a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o(new Date(f,p-1,1)),children:a.jsx(Mc,{size:14})}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o(new Date),children:"Today"}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o(new Date(f,p+1,1)),children:a.jsx(Ec,{size:14})})]})]}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(7, 1fr)",gap:6,textAlign:"center",fontSize:11.5,fontWeight:700,marginBottom:6},className:"prism-muted",children:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(T=>a.jsx("div",{children:T},T))}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(7, 1fr)",gap:6},children:M.map((T,A)=>{if(!T)return a.jsx("div",{},`empty-${A}`);const v=`${f}-${String(p+1).padStart(2,"0")}-${String(T).padStart(2,"0")}`,E=m.get(v),P=(E==null?void 0:E.totalSeconds)||0,C=l===v,I=Math.min(.45,P/7200);return a.jsxs("button",{onClick:()=>c(v),style:{minHeight:56,padding:6,borderRadius:12,border:C?"2px solid var(--prism-accent)":"1px solid var(--glass-border)",background:P>0?`rgba(16, 185, 129, ${.12+I})`:"var(--glass-surface-subtle)",color:"var(--prism-ink)",cursor:"pointer",display:"flex",flexDirection:"column",justifyContent:"space-between",alignItems:"flex-start"},children:[a.jsx("span",{style:{fontSize:12.5,fontWeight:700},children:T}),P>0&&a.jsx("span",{style:{fontSize:10.5,fontWeight:700,color:"#10b981"},children:lA(P)})]},v)})})]}),a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("h3",{style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[a.jsx(hv,{size:18,color:"#6366f1"})," Sessions on ",l]}),a.jsxs("span",{className:"prism-tag green",children:[a.jsx(MS,{size:13})," Total: ",Pl((g==null?void 0:g.totalSeconds)||0)]})]}),(S=g==null?void 0:g.sessions)!=null&&S.length?a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10,maxHeight:360,overflowY:"auto"},children:g.sessions.map(T=>a.jsxs("div",{className:"glass-subcard",style:{padding:"10px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{fontSize:13.5,fontWeight:700},children:[$g(T.startedAt)," → ",T.status==="active"?"Active Now":$g(T.endedAt)]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:["Field: ",a.jsx("strong",{children:T.field})," • Status: ",T.status]})]}),a.jsx("span",{className:"prism-tag blue",children:Pl(T.durationSeconds)})]},T.sessionId))}):a.jsxs("p",{className:"prism-muted",children:["No app sessions recorded for ",l,"."]})]})]})]})}function uA({onClose:t}){const[e,n]=X.useState("0"),[i,s]=X.useState(""),[r,o]=X.useState(0),[l,c]=X.useState(!0),[u,h]=X.useState(null),[m,f]=X.useState(null),[p,y]=X.useState(!1),_=C=>l?C*Math.PI/180:C,x=C=>l?C*180/Math.PI:C,d=C=>{const I=Math.floor(C);if(I<0||I>170)return NaN;let k=1;for(let B=2;B<=I;B++)k*=B;return k},g=C=>Number.isFinite(C)?String(Number(C.toPrecision(12))):"Error",M=C=>{if(p||e==="0"||e==="Error")n(C==="."?"0.":C),y(!1);else{if(C==="."&&e.includes("."))return;n(e+C)}},S=(C,I)=>{const k=parseFloat(e);if(Number.isNaN(k))return;const B=I(k);s(`${C}(${e})`),n(g(B)),y(!0)},T=C=>{const I=parseFloat(e);if(!Number.isNaN(I)){if(u&&m!==null&&!p){const k=A(m,I,u);f(k),n(g(k)),s(`${g(k)} ${C}`)}else f(I),s(`${e} ${C}`);h(C),y(!0)}},A=(C,I,k)=>{switch(k){case"+":return C+I;case"-":return C-I;case"*":return C*I;case"/":return I===0?NaN:C/I;case"^":return Math.pow(C,I);case"mod":return C%I;case"yroot":return Math.pow(C,1/I);default:return I}},v=()=>{if(!u||m===null)return;const C=parseFloat(e),I=A(m,C,u);s(`${m} ${u} ${C} =`),n(g(I)),f(null),h(null),y(!0)},E=()=>{n("0"),s(""),h(null),f(null),y(!1)},P=(C="#f8fafc",I="#111827")=>({padding:"6px 4px",fontSize:12,fontWeight:700,border:"1px solid #cbd5e1",borderRadius:3,background:C,color:I,cursor:"pointer"});return a.jsxs("div",{style:{position:"fixed",top:96,right:280,width:390,background:"#e5e7eb",border:"2px solid #2b77b5",borderRadius:6,boxShadow:"0 18px 42px rgba(0,0,0,0.32)",zIndex:280,fontFamily:"Arial, sans-serif"},children:[a.jsxs("div",{style:{background:"#2b77b5",color:"#fff",padding:"7px 12px",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:13,fontWeight:700},children:[a.jsx("span",{children:"Scientific Calculator (GATE Official)"}),a.jsx("button",{onClick:t,style:{background:"transparent",border:"none",color:"#fff",cursor:"pointer",display:"grid",placeItems:"center"},children:a.jsx(Mv,{size:16})})]}),a.jsxs("div",{style:{padding:10},children:[a.jsxs("div",{style:{background:"#fff",border:"1px solid #9ca3af",padding:"6px 10px",marginBottom:8,borderRadius:3,textAlign:"right"},children:[a.jsxs("div",{style:{fontSize:11,color:"#64748b",minHeight:15,fontFamily:"monospace"},children:[i," ",r!==0?`[M=${g(r)}]`:""]}),a.jsx("div",{style:{fontSize:20,fontWeight:700,fontFamily:"monospace",color:"#0f172a"},children:e})]}),a.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8,alignItems:"center",fontSize:12},children:[a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:4,cursor:"pointer"},children:[a.jsx("input",{type:"radio",checked:l,onChange:()=>c(!0)})," Deg"]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:4,cursor:"pointer"},children:[a.jsx("input",{type:"radio",checked:!l,onChange:()=>c(!1)})," Rad"]}),a.jsxs("div",{style:{marginLeft:"auto",display:"flex",gap:4},children:[a.jsx("button",{style:P("#fef2f2","#b91c1c"),onClick:()=>o(0),children:"MC"}),a.jsx("button",{style:P(),onClick:()=>{n(g(r)),y(!0)},children:"MR"}),a.jsx("button",{style:P(),onClick:()=>o(parseFloat(e)||0),children:"MS"}),a.jsx("button",{style:P(),onClick:()=>o(C=>C+(parseFloat(e)||0)),children:"M+"}),a.jsx("button",{style:P(),onClick:()=>o(C=>C-(parseFloat(e)||0)),children:"M-"})]})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(6, 1fr)",gap:5},children:[a.jsx("button",{style:P(),onClick:()=>S("sin",C=>Math.sin(_(C))),children:"sin"}),a.jsx("button",{style:P(),onClick:()=>S("cos",C=>Math.cos(_(C))),children:"cos"}),a.jsx("button",{style:P(),onClick:()=>S("tan",C=>Math.tan(_(C))),children:"tan"}),a.jsx("button",{style:P(),onClick:()=>S("ln",Math.log),children:"ln"}),a.jsx("button",{style:P(),onClick:()=>S("log",Math.log10),children:"log"}),a.jsx("button",{style:P("#fee2e2","#b91c1c"),onClick:E,children:"C"}),a.jsx("button",{style:P(),onClick:()=>S("asin",C=>x(Math.asin(C))),children:"sin⁻¹"}),a.jsx("button",{style:P(),onClick:()=>S("acos",C=>x(Math.acos(C))),children:"cos⁻¹"}),a.jsx("button",{style:P(),onClick:()=>S("atan",C=>x(Math.atan(C))),children:"tan⁻¹"}),a.jsx("button",{style:P(),onClick:()=>S("e^x",Math.exp),children:"eˣ"}),a.jsx("button",{style:P(),onClick:()=>S("10^x",C=>Math.pow(10,C)),children:"10ˣ"}),a.jsx("button",{style:P("#fee2e2","#b91c1c"),onClick:()=>n(C=>C.length>1?C.slice(0,-1):"0"),children:"⌫"}),a.jsx("button",{style:P(),onClick:()=>S("x^2",C=>C*C),children:"x²"}),a.jsx("button",{style:P(),onClick:()=>S("x^3",C=>C*C*C),children:"x³"}),a.jsx("button",{style:P(),onClick:()=>T("^"),children:"xʸ"}),a.jsx("button",{style:P(),onClick:()=>S("sqrt",Math.sqrt),children:"√x"}),a.jsx("button",{style:P(),onClick:()=>S("1/x",C=>1/C),children:"1/x"}),a.jsx("button",{style:P("#e0f2fe","#0369a1"),onClick:()=>T("/"),children:"÷"}),a.jsx("button",{style:P(),onClick:()=>S("n!",d),children:"n!"}),a.jsx("button",{style:P("#fff"),onClick:()=>M("7"),children:"7"}),a.jsx("button",{style:P("#fff"),onClick:()=>M("8"),children:"8"}),a.jsx("button",{style:P("#fff"),onClick:()=>M("9"),children:"9"}),a.jsx("button",{style:P("#e0f2fe","#0369a1"),onClick:()=>T("mod"),children:"Mod"}),a.jsx("button",{style:P("#e0f2fe","#0369a1"),onClick:()=>T("*"),children:"×"}),a.jsx("button",{style:P(),onClick:()=>{n(g(Math.PI)),y(!0)},children:"π"}),a.jsx("button",{style:P("#fff"),onClick:()=>M("4"),children:"4"}),a.jsx("button",{style:P("#fff"),onClick:()=>M("5"),children:"5"}),a.jsx("button",{style:P("#fff"),onClick:()=>M("6"),children:"6"}),a.jsx("button",{style:P(),onClick:()=>{n(g(Math.E)),y(!0)},children:"e"}),a.jsx("button",{style:P("#e0f2fe","#0369a1"),onClick:()=>T("-"),children:"−"}),a.jsx("button",{style:P(),onClick:()=>S("+/-",C=>-C),children:"±"}),a.jsx("button",{style:P("#fff"),onClick:()=>M("1"),children:"1"}),a.jsx("button",{style:P("#fff"),onClick:()=>M("2"),children:"2"}),a.jsx("button",{style:P("#fff"),onClick:()=>M("3"),children:"3"}),a.jsx("button",{style:P("#fff"),onClick:()=>M("0"),children:"0"}),a.jsx("button",{style:P("#e0f2fe","#0369a1"),onClick:()=>T("+"),children:"+"}),a.jsx("button",{style:P(),onClick:()=>S("log2",Math.log2),children:"log₂"}),a.jsx("button",{style:P(),onClick:()=>T("yroot"),children:"ʸ√x"}),a.jsx("button",{style:P("#fff"),onClick:()=>M("."),children:"."}),a.jsx("button",{style:P(),onClick:()=>S("|x|",Math.abs),children:"|x|"}),a.jsx("button",{style:{...P("#16a34a","#ffffff"),gridColumn:"span 2"},onClick:v,children:"="})]})]})]})}function Yg(t){const e=Math.max(0,Math.floor(t)),n=Math.floor(e/60),i=e%60;return`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function dA({initialAttempt:t,onExitToStudio:e}){var ot;const[n,i]=X.useState(t),s=n.questionsSnapshot||[],[r,o]=X.useState(s.some(J=>J.section==="GA")?"GA":((ot=s[0])==null?void 0:ot.section)||"CORE"),[l,c]=X.useState(0),[u,h]=X.useState(n.responses||{}),[m,f]=X.useState(n.paletteStates||{}),[p,y]=X.useState(n.timeLeftSeconds??180*60),[_,x]=X.useState(!0),[d,g]=X.useState(!1),[M,S]=X.useState(!1),[T,A]=X.useState(!1),[v,E]=X.useState(!1),[P,C]=X.useState(!1),[I,k]=X.useState(!1),[B,L]=X.useState(!1),D=X.useRef(null),j=s[l],F=(J,_e=u)=>{const me=_e[J];return me==null?!1:Array.isArray(me)?me.length>0:String(me).trim()!==""};X.useEffect(()=>{if(n.status==="submitted")return;const J=setInterval(()=>{y(_e=>_e<=1?(clearInterval(J),Ve(!0),0):_e-1)},1e3);return()=>clearInterval(J)},[n.status]),X.useEffect(()=>{if(n.status==="submitted")return;const J=setInterval(()=>{lt.saveExam(n.attemptId,{responses:u,paletteStates:m,timeLeftSeconds:p}).catch(()=>{})},2e4);return()=>clearInterval(J)},[n.attemptId,n.status,u,m,p]);const H=X.useMemo(()=>s.map((J,_e)=>({...J,globalIdx:_e})).filter(J=>J.section===r),[s,r]),G=X.useMemo(()=>s.filter(J=>J.section==="GA").length,[s]),Y=X.useMemo(()=>{var J;return((J=s.find(_e=>_e.section!=="GA"))==null?void 0:J.section)||"CORE"},[s]),ne=X.useMemo(()=>s.filter(J=>J.section!=="GA").length,[s]),fe=X.useMemo(()=>{const J=H.length?H:s,_e={answered:0,not_answered:0,not_visited:0,marked:0,answered_marked:0};for(const me of J){const Be=m[me.qid]||"not_visited";_e[Be]!==void 0&&(_e[Be]+=1)}return _e},[H,s,m]),De=X.useMemo(()=>{const J={answered:0,not_answered:0,not_visited:0,marked:0,answered_marked:0};for(const _e of s){const me=m[_e.qid]||"not_visited";J[me]!==void 0&&(J[me]+=1)}return J},[s,m]),te=J=>{if(J<0||J>=s.length)return;const _e=s[J];f(me=>{const Be={...me};return(!Be[_e.qid]||Be[_e.qid]==="not_visited")&&(Be[_e.qid]="not_answered"),Be}),o(_e.section),c(J),D.current&&(D.current.scrollTop=0)},ve=J=>{o(J);const _e=s.findIndex(me=>me.section===J);_e!==-1&&te(_e)},ye=(J,_e)=>{h(me=>({...me,[J]:_e}))},Pe=(J,_e)=>{const me=Array.isArray(u[J])?u[J]:[],Ye=me.includes(_e)?me.filter(ke=>ke!==_e):[...me,_e];ye(J,Ye)},pe=()=>{if(!j)return;const _e=F(j.qid)?"answered":"not_answered",me={...m,[j.qid]:_e};if(f(me),lt.saveExam(n.attemptId,{responses:u,paletteStates:me,timeLeftSeconds:p}).catch(()=>{}),l+1<s.length){const Be=s[l+1];f(Ye=>({...Ye,[j.qid]:_e,[Be.qid]:!Ye[Be.qid]||Ye[Be.qid]==="not_visited"?"not_answered":Ye[Be.qid]})),o(Be.section),c(l+1),D.current&&(D.current.scrollTop=0)}},He=()=>{if(!j)return;const _e=F(j.qid)?"answered_marked":"marked",me={...m,[j.qid]:_e};if(f(me),l+1<s.length){const Be=s[l+1];f(Ye=>({...Ye,[j.qid]:_e,[Be.qid]:!Ye[Be.qid]||Ye[Be.qid]==="not_visited"?"not_answered":Ye[Be.qid]})),o(Be.section),c(l+1),D.current&&(D.current.scrollTop=0)}},At=()=>{if(!j)return;const J={...u};delete J[j.qid],h(J),f(_e=>({..._e,[j.qid]:"not_answered"}))},Ve=async(J=!1)=>{if(!B){L(!0);try{const{attempt:_e}=await lt.submitExam(n.attemptId,{responses:u,paletteStates:m,timeLeftSeconds:J?0:p});i(_e),E(!1),P&&await nt(!1)}finally{L(!1)}}},nt=async(J=null)=>{var me;const _e=J!==null?J:!P;try{if((me=window.electronAPI)!=null&&me.setFullscreen){const Be=await window.electronAPI.setFullscreen(_e);C(Be)}else _e&&document.documentElement.requestFullscreen?(await document.documentElement.requestFullscreen(),C(!0)):!_e&&document.fullscreenElement&&(await document.exitFullscreen(),C(!1));_e&&(k(!0),setTimeout(()=>k(!1),3500))}catch{C(_e)}};if(n.status==="submitted"&&n.scoreSummary){const J=n.scoreSummary,_e=new Map((J.detailed||[]).map(me=>[me.qid,me]));return a.jsx("div",{className:"prism-shell",style:{padding:"24px 20px 60px"},children:a.jsxs("div",{className:"prism-container",children:[a.jsxs("div",{className:"glass-card prism-edge",style:{padding:28,marginBottom:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[a.jsxs("div",{children:[a.jsx("span",{className:"prism-tag blue",children:"Official GATE 2027 CBT Result"}),a.jsx("h1",{style:{margin:"10px 0 4px",fontSize:26},children:n.title}),a.jsxs("div",{style:{color:"#475569",fontSize:13.5},children:["Attempt ID: ",a.jsx("code",{children:n.attemptId})," • Candidate: ",a.jsx("strong",{children:n.candidateName})]})]}),a.jsx("button",{className:"btn-prism-primary",onClick:e,children:"Return to Home Studio"})]}),a.jsxs("div",{className:"prism-grid-4",style:{marginTop:20},children:[a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Raw Score (Keyed Qs)"}),a.jsxs("div",{style:{fontSize:28,fontWeight:800,color:"#0071e3"},children:[J.rawScore," ",a.jsxs("span",{style:{fontSize:15,color:"#64748b"},children:["/ ",J.maxKeyedMarks]})]}),a.jsxs("div",{style:{fontSize:12,color:"#059669",fontWeight:600},children:[J.percentage,"% Accuracy"]})]}),a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Correct / Wrong / Skipped"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800},children:[a.jsx("span",{style:{color:"#16a34a"},children:J.correctCount})," / ",a.jsx("span",{style:{color:"#dc2626"},children:J.wrongCount})," / ",a.jsx("span",{style:{color:"#64748b"},children:J.unattemptedCount})]}),a.jsx("div",{style:{fontSize:12,color:"#475569"},children:J.unkeyedCount>0?`${J.unkeyedCount} archive Qs unkeyed`:"All questions keyed"})]}),a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Projected AIR Band"}),a.jsx("div",{style:{fontSize:16,fontWeight:800,color:"#4338ca",marginTop:4},children:J.estimatedRankBand})]}),a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Time Utilized"}),a.jsx("div",{style:{fontSize:22,fontWeight:800},children:Yg((n.durationSeconds||10800)-(n.timeLeftSeconds||0))}),a.jsxs("div",{style:{fontSize:12,color:"#475569"},children:["of ",Math.round((n.durationSeconds||10800)/60)," mins"]})]})]}),a.jsx("h3",{style:{margin:"24px 0 10px"},children:"Syllabus Section-Wise Breakdown"}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Section"}),a.jsx("th",{children:"Questions"}),a.jsx("th",{children:"Attempted"}),a.jsx("th",{children:"Correct"}),a.jsx("th",{children:"Wrong"}),a.jsx("th",{children:"Marks Earned"})]})}),a.jsx("tbody",{children:(J.bySection||[]).map(me=>a.jsxs("tr",{children:[a.jsxs("td",{children:[a.jsx("strong",{children:me.code})," — ",me.title]}),a.jsx("td",{children:me.total}),a.jsx("td",{children:me.attempted}),a.jsx("td",{style:{color:"#15803d",fontWeight:700},children:me.correct}),a.jsx("td",{style:{color:"#dc2626",fontWeight:700},children:me.wrong}),a.jsxs("td",{children:[a.jsx("strong",{children:Number(me.marksEarned.toFixed(2))})," / ",me.maxMarks]})]},me.code))})]})})]}),a.jsxs("div",{className:"paper-sheet-container",children:[a.jsxs("div",{className:"paper-sheet-header",children:[a.jsx("h2",{children:"Detailed Solution & Response Sheet"}),a.jsxs("div",{className:"paper-sheet-meta",children:[a.jsx("span",{children:"GATE 2027 Syllabus-Strict Review"}),a.jsx("span",{children:"Negative Marking: -1/3 (1m MCQ), -2/3 (2m MCQ), 0 (MSQ/NAT)"})]})]}),s.map(me=>{var je;const Be=_e.get(me.qid),Ye=(je=n.responses)==null?void 0:je[me.qid],ke=Array.isArray(Ye)?Ye.join(", "):Ye??"Not Attempted";return a.jsxs("div",{className:"paper-question-block",children:[a.jsxs("div",{className:"paper-q-header",children:[a.jsxs("span",{className:"paper-q-num",children:["Q.",me.displayNum," (",me.section," • ",me.qType," • +",me.marks,"/-",me.negativeMarks,")"]}),a.jsxs("div",{className:"paper-q-badges",children:[a.jsxs("span",{className:"paper-q-badge syl",children:[me.syllabusCode,": ",me.syllabusTitle]}),Be&&a.jsxs("span",{className:"paper-q-badge",style:{background:Be.status==="correct"?"#dcfce7":Be.status==="wrong"?"#fee2e2":"#f1f5f9",color:Be.status==="correct"?"#166534":Be.status==="wrong"?"#991b1b":"#475569"},children:[Be.status.toUpperCase()," (",Be.delta>=0?`+${Be.delta}`:Be.delta,")"]})]})]}),a.jsx("div",{className:"paper-q-stem",children:me.stem}),me.options&&Object.keys(me.options).length>0&&a.jsx("div",{className:"paper-options-grid",children:["A","B","C","D"].map(Et=>me.options[Et]&&a.jsxs("div",{className:"paper-option-item",children:[a.jsxs("span",{className:"paper-option-label",children:["(",Et,")"]}),a.jsx("span",{children:me.options[Et]})]},Et))}),a.jsxs("div",{className:"paper-answer-box",children:[a.jsx("strong",{children:"Your Response:"})," ",String(ke),me.answer&&a.jsxs(a.Fragment,{children:[" ","| ",a.jsx("strong",{children:"Official Key:"})," ",me.answer]}),me.explanation&&a.jsx("div",{style:{marginTop:4},children:me.explanation})]})]},me.qid)})]})]})})}return a.jsxs("div",{className:"cbt-root",children:[I&&a.jsxs("div",{className:"cbt-fs-toast",children:["To exit full screen, press and hold ",a.jsx("span",{className:"cbt-fs-kbd",children:"Esc"})]}),a.jsxs("div",{className:"cbt-top-banner",children:[a.jsx("div",{className:"cbt-emblem",children:"IITM"}),a.jsxs("div",{className:"cbt-banner-text",children:[a.jsx("div",{className:"cbt-banner-title",children:"GRADUATE APTITUDE TEST IN ENGINEERING 2027"}),a.jsx("div",{className:"cbt-banner-sub",children:"Organizing Institute : INDIAN INSTITUTE OF TECHNOLOGY MADRAS"})]}),a.jsx("div",{className:"cbt-emblem",children:"GATE"})]}),a.jsxs("div",{className:"cbt-dark-bar",children:[a.jsx("span",{children:n.title}),a.jsxs("div",{className:"cbt-dark-actions",children:[a.jsxs("button",{className:"cbt-dark-btn",onClick:()=>S(!0),children:[a.jsx("span",{className:"cbt-icon-circle",style:{background:"#2b77b5"},children:"i"}),"Instructions"]}),a.jsxs("button",{className:"cbt-dark-btn",onClick:()=>A(!0),children:[a.jsx("span",{className:"cbt-icon-circle",style:{background:"#16a34a"},children:a.jsx(Tc,{size:11})}),"Question Paper"]}),a.jsxs("button",{className:"cbt-dark-btn",onClick:()=>nt(),children:[P?a.jsx(hS,{size:14}):a.jsx(dS,{size:14}),P?"Exit Fullscreen":"Fullscreen"]}),a.jsx("button",{className:"cbt-dark-btn",onClick:e,style:{color:"#fca5a5"},children:"Exit Exam"})]})]}),a.jsxs("div",{className:"cbt-workspace",children:[a.jsxs("div",{className:"cbt-left-pane",children:[a.jsx("button",{className:"cbt-collapse-handle",onClick:()=>x(J=>!J),title:_?"Collapse Question Palette":"Expand Question Palette",children:_?a.jsx(Ec,{size:12}):a.jsx(Mc,{size:12})}),a.jsxs("div",{className:"cbt-sub-bar",children:[a.jsxs("div",{className:"cbt-paper-pill",children:[n.field||"CS"," — ",n.fieldName||"Computer Science and Information Technology",a.jsx("span",{className:"cbt-icon-circle",style:{background:"#1e5685",width:16,height:16},children:"i"})]}),a.jsx("button",{className:"cbt-calc-btn",onClick:()=>g(J=>!J),title:"Open Official GATE Scientific Calculator",children:a.jsx(eS,{size:18})})]}),a.jsxs("div",{className:"cbt-sections-meta",children:[a.jsx("span",{children:"Sections"}),a.jsxs("span",{className:`cbt-timer ${p<300?"danger":""}`,children:["Time Left : ",Yg(p)]})]}),a.jsxs("div",{className:"cbt-sections-tabs",children:[G>0&&a.jsxs("button",{className:`cbt-sec-tab ${r==="GA"?"active":""}`,onClick:()=>ve("GA"),children:["General Aptitude",a.jsx(Hm,{size:13})]}),ne>0&&a.jsxs("button",{className:`cbt-sec-tab ${r!=="GA"?"active":""}`,onClick:()=>ve(Y),children:[n.field||"CS"," ",(n.fieldName||"Technical Core").slice(0,22),"...",a.jsx(Hm,{size:13})]})]}),j&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"cbt-qtype-bar",children:[a.jsxs("span",{children:["Question Type: ",j.qType]}),a.jsxs("span",{className:"cbt-marks-info",children:["Marks for correct answer:"," ",a.jsx("span",{className:"cbt-marks-pos",children:j.marks})," | ","Negative Marks:"," ",a.jsx("span",{className:"cbt-marks-neg",children:j.qType==="MCQ"?j.marks===1?"1/3":"2/3":"0"})]})]}),a.jsxs("div",{className:"cbt-qno-bar",children:[a.jsxs("span",{children:["Question No. ",j.displayNum,a.jsxs("span",{style:{fontWeight:500,fontSize:11.5,color:"#64748b",marginLeft:10},children:["[",j.syllabusCode,": ",j.syllabusTitle,"]"]})]}),a.jsx(nS,{size:18,color:"#2b77b5",style:{cursor:"pointer"},onClick:()=>{D.current&&D.current.scrollTo({top:D.current.scrollHeight,behavior:"smooth"})}})]}),a.jsxs("div",{className:"cbt-question-canvas",ref:D,children:[a.jsx("div",{className:"cbt-q-stem",children:j.stem}),j.qType==="MCQ"&&a.jsx("div",{className:"cbt-options-list",children:["A","B","C","D"].map(J=>{var _e;return(_e=j.options)!=null&&_e[J]?a.jsxs("label",{className:`cbt-option-row ${u[j.qid]===J?"selected":""}`,children:[a.jsx("input",{type:"radio",name:`q_${j.qid}`,checked:u[j.qid]===J,onChange:()=>ye(j.qid,J)}),a.jsx("span",{children:j.options[J]})]},J):null})}),j.qType==="MSQ"&&a.jsxs("div",{className:"cbt-options-list",children:[a.jsx("div",{style:{fontSize:12,color:"#1d4ed8",fontWeight:700},children:"Multiple Select Question — Select all correct option(s):"}),["A","B","C","D"].map(J=>{var _e;return(_e=j.options)!=null&&_e[J]?a.jsxs("label",{className:`cbt-option-row ${Array.isArray(u[j.qid])&&u[j.qid].includes(J)?"selected":""}`,children:[a.jsx("input",{type:"checkbox",checked:Array.isArray(u[j.qid])&&u[j.qid].includes(J),onChange:()=>Pe(j.qid,J)}),a.jsx("span",{children:j.options[J]})]},J):null})]}),j.qType==="NAT"&&a.jsxs("div",{className:"cbt-nat-box",children:[a.jsx("div",{style:{fontSize:12,fontWeight:700,marginBottom:6},children:"Virtual Numeric Keypad (NAT):"}),a.jsx("input",{className:"cbt-nat-input",type:"text",value:u[j.qid]||"",onChange:J=>ye(j.qid,J.target.value),placeholder:"Enter numeric value..."}),a.jsxs("div",{className:"cbt-nat-grid",children:[["7","8","9","4","5","6","1","2","3","0",".","-"].map(J=>a.jsx("button",{type:"button",className:"cbt-nat-key",onClick:()=>ye(j.qid,`${u[j.qid]||""}${J}`),children:J},J)),a.jsx("button",{type:"button",className:"cbt-nat-key",onClick:()=>ye(j.qid,String(u[j.qid]||"").slice(0,-1)),children:"Backspace"}),a.jsx("button",{type:"button",className:"cbt-nat-key wide",onClick:()=>ye(j.qid,""),children:"Clear All"})]})]})]})]}),a.jsxs("div",{className:"cbt-bottom-actions",children:[a.jsxs("div",{style:{display:"flex",gap:10},children:[a.jsx("button",{className:"cbt-btn",onClick:He,children:"Mark for Review & Next"}),a.jsx("button",{className:"cbt-btn",onClick:At,children:"Clear Response"})]}),a.jsxs("div",{style:{display:"flex",gap:10},children:[a.jsx("button",{className:"cbt-btn",disabled:l===0,onClick:()=>te(l-1),children:"Previous"}),a.jsx("button",{className:"cbt-btn cbt-btn-save",onClick:pe,children:"Save & Next"})]})]})]}),_&&a.jsxs("div",{className:"cbt-right-pane",children:[a.jsxs("div",{className:"cbt-candidate-box",children:[a.jsx("div",{className:"cbt-avatar",children:a.jsx(Sv,{size:32})}),a.jsx("div",{className:"cbt-candidate-name",children:n.candidateName||"John Smith"})]}),a.jsxs("div",{className:"cbt-legend",children:[a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge answered",children:fe.answered}),a.jsx("span",{children:"Answered"})]}),a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge not_answered",children:fe.not_answered}),a.jsx("span",{children:"Not Answered"})]}),a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge not_visited",children:fe.not_visited}),a.jsx("span",{children:"Not Visited"})]}),a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge marked",children:fe.marked}),a.jsx("span",{children:"Marked for Review"})]}),a.jsxs("div",{className:"cbt-legend-item full",children:[a.jsx("span",{className:"cbt-badge answered_marked",children:fe.answered_marked}),a.jsx("span",{children:"Answered & Marked for Review (will also be evaluated)"})]})]}),a.jsx("div",{className:"cbt-palette-header",children:r==="GA"?"General Aptitude":`${n.field||"CS"} ${n.fieldName||"Technical Core"}`}),a.jsxs("div",{className:"cbt-palette-area",children:[a.jsx("div",{className:"cbt-palette-subtitle",children:"Choose a Question"}),a.jsx("div",{className:"cbt-palette-grid",children:H.map((J,_e)=>{const me=m[J.qid]||"not_visited";return a.jsx("button",{className:`cbt-pal-btn ${J.globalIdx===l?"current":""}`,onClick:()=>te(J.globalIdx),children:a.jsx("span",{className:`cbt-badge ${me}`,children:_e+1})},J.qid)})})]}),a.jsx("div",{className:"cbt-submit-wrap",children:a.jsx("button",{className:"cbt-btn-submit",onClick:()=>E(!0),children:"Submit"})})]})]}),a.jsx("div",{className:"cbt-version-footer",children:"Version : 17.07.00"}),d&&a.jsx(uA,{onClose:()=>g(!1)}),M&&a.jsx("div",{className:"cbt-modal-backdrop",children:a.jsxs("div",{className:"cbt-modal",children:[a.jsxs("div",{className:"cbt-modal-head",children:[a.jsx("span",{children:"GATE 2027 General Instructions during Examination"}),a.jsx("button",{className:"cbt-dark-btn",onClick:()=>S(!1),children:"✕"})]}),a.jsx("div",{className:"cbt-modal-body",children:a.jsxs("ol",{style:{paddingLeft:18},children:[a.jsxs("li",{children:["Total duration of the GATE CS examination is ",a.jsx("strong",{children:"180 minutes"})," (65 Questions, 100 Marks)."]}),a.jsxs("li",{children:[a.jsx("strong",{children:"General Aptitude (GA)"})," carries 15 marks (5 × 1-mark + 5 × 2-mark). ",a.jsx("strong",{children:"Technical CS"})," carries 85 marks (25 × 1-mark + 30 × 2-mark)."]}),a.jsxs("li",{children:[a.jsx("strong",{children:"Negative Marking:"})," 1-mark MCQ deducts 1/3 mark; 2-mark MCQ deducts 2/3 mark. ",a.jsx("strong",{children:"MSQ and NAT carry ZERO negative marking."})]}),a.jsxs("li",{children:["Click ",a.jsx("strong",{children:"Save & Next"})," to save your answer for the current question and proceed."]}),a.jsxs("li",{children:["Questions marked as ",a.jsx("strong",{children:"Answered & Marked for Review"})," WILL be evaluated in the final score."]}),a.jsxs("li",{children:["Use the built-in ",a.jsx("strong",{children:"Scientific Calculator"})," (orange icon) and ",a.jsx("strong",{children:"NAT Virtual Keypad"})," just like at the official GATE center."]})]})}),a.jsx("div",{className:"cbt-modal-foot",children:a.jsx("button",{className:"cbt-btn cbt-btn-save",onClick:()=>S(!1),children:"Close"})})]})}),T&&a.jsx("div",{className:"cbt-modal-backdrop",children:a.jsxs("div",{className:"cbt-modal",style:{maxWidth:980},children:[a.jsxs("div",{className:"cbt-modal-head",children:[a.jsx("span",{children:"Complete Question Paper View"}),a.jsx("button",{className:"cbt-dark-btn",onClick:()=>A(!1),children:"✕"})]}),a.jsx("div",{className:"cbt-modal-body",style:{background:"#f3f4f6"},children:a.jsxs("div",{className:"paper-sheet-container",style:{padding:"24px 28px"},children:[a.jsxs("div",{className:"paper-sheet-header",children:[a.jsx("h2",{children:n.title}),a.jsxs("div",{className:"paper-sheet-meta",children:[a.jsxs("span",{children:["Total Questions: ",s.length]}),a.jsx("span",{children:"Strict GATE 2027 Syllabus"})]})]}),s.map(J=>a.jsxs("div",{className:"paper-question-block",children:[a.jsxs("div",{className:"paper-q-header",children:[a.jsxs("span",{className:"paper-q-num",children:["Q.",J.displayNum," [",J.section," • ",J.qType," • ",J.marks," Mark(s)]"]}),a.jsx("span",{className:"paper-q-badge syl",children:J.syllabusCode})]}),a.jsx("div",{className:"paper-q-stem",children:J.stem}),J.options&&Object.keys(J.options).length>0&&a.jsx("div",{className:"paper-options-grid",children:["A","B","C","D"].map(_e=>J.options[_e]&&a.jsxs("div",{className:"paper-option-item",children:[a.jsxs("span",{className:"paper-option-label",children:["(",_e,")"]}),a.jsx("span",{children:J.options[_e]})]},_e))})]},J.qid))]})}),a.jsx("div",{className:"cbt-modal-foot",children:a.jsx("button",{className:"cbt-btn cbt-btn-save",onClick:()=>A(!1),children:"Back to Exam"})})]})}),v&&a.jsx("div",{className:"cbt-modal-backdrop",children:a.jsxs("div",{className:"cbt-modal",style:{maxWidth:560},children:[a.jsxs("div",{className:"cbt-modal-head",children:[a.jsx("span",{children:"Exam Summary — Confirm Submission"}),a.jsx("button",{className:"cbt-dark-btn",onClick:()=>E(!1),children:"✕"})]}),a.jsxs("div",{className:"cbt-modal-body",children:[a.jsx("p",{style:{marginTop:0},children:"Are you sure you want to submit your examination? Once submitted, responses cannot be modified."}),a.jsx("table",{className:"prism-table",style:{border:"1px solid #cbd5e1"},children:a.jsxs("tbody",{children:[a.jsxs("tr",{children:[a.jsx("td",{children:"Answered"}),a.jsx("td",{children:a.jsx("strong",{children:De.answered})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Answered & Marked for Review (Evaluated)"}),a.jsx("td",{children:a.jsx("strong",{children:De.answered_marked})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Marked for Review (Not Answered)"}),a.jsx("td",{children:a.jsx("strong",{children:De.marked})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Not Answered"}),a.jsx("td",{children:a.jsx("strong",{children:De.not_answered})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Not Visited"}),a.jsx("td",{children:a.jsx("strong",{children:De.not_visited})})]})]})})]}),a.jsxs("div",{className:"cbt-modal-foot",children:[a.jsx("button",{className:"cbt-btn",onClick:()=>E(!1),children:"Cancel"}),a.jsx("button",{className:"cbt-btn cbt-btn-save",disabled:B,onClick:()=>Ve(!1),children:B?"Grading...":"Confirm & Submit"})]})]})})]})}const Ll={Popular:new Set(["CS","EE","EC","ME","CE","DA","IN","AE"]),Sciences:new Set(["MA","PH","CY","BT","XL","ST","GG","ES","EY"]),Humanities:new Set(["XH-C1","XH-C2","XH-C3","XH-C4","XH-C5","XH-C6"])};function fA({activeField:t,fieldsList:e=[],onSelect:n}){const[i,s]=X.useState(!1),[r,o]=X.useState(""),[l,c]=X.useState("All"),u=X.useRef(null);X.useEffect(()=>{const f=y=>{u.current&&!u.current.contains(y.target)&&s(!1)},p=y=>{y.key==="Escape"&&s(!1)};return document.addEventListener("mousedown",f),document.addEventListener("keydown",p),()=>{document.removeEventListener("mousedown",f),document.removeEventListener("keydown",p)}},[]);const h=e.find(f=>f.field===t),m=X.useMemo(()=>{const f=r.trim().toLowerCase();return e.filter(p=>{var y;if(l!=="All"){if(l==="Other"){if(Ll.Popular.has(p.field)||Ll.Sciences.has(p.field)||Ll.Humanities.has(p.field))return!1}else if(!((y=Ll[l])!=null&&y.has(p.field)))return!1}return f?p.field.toLowerCase().includes(f)||(p.fieldName||"").toLowerCase().includes(f):!0})},[e,r,l]);return a.jsxs("div",{ref:u,style:{position:"relative"},children:[a.jsxs("button",{type:"button",onClick:()=>s(f=>!f),className:"btn-prism-glass btn-prism-sm",style:{padding:"6px 12px",borderRadius:12,display:"flex",alignItems:"center",gap:8,maxWidth:260},title:"Change GATE Subject / Field",children:[a.jsx(pv,{size:14,color:"#0071e3"}),a.jsx("span",{style:{fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:h?`${h.field} — ${h.fieldName}`:`${t} — GATE 2027`}),a.jsx(uv,{size:14,style:{opacity:.7,flexShrink:0}})]}),i&&a.jsxs("div",{className:"glass-card prism-edge",style:{position:"absolute",top:"calc(100% + 8px)",left:0,width:380,maxWidth:"90vw",zIndex:120,padding:14,background:"var(--glass-surface-strong)"},children:[a.jsxs("div",{style:{position:"relative",marginBottom:10},children:[a.jsx(vv,{size:14,style:{position:"absolute",left:11,top:11,opacity:.6}}),a.jsx("input",{className:"prism-input",style:{paddingLeft:32,paddingTop:8,paddingBottom:8,fontSize:13},placeholder:"Search 35 GATE subjects (e.g. EE, EC, CS, ME)...",value:r,onChange:f=>o(f.target.value),autoFocus:!0})]}),a.jsx("div",{style:{display:"flex",gap:4,flexWrap:"wrap",marginBottom:10},children:["All","Popular","Sciences","Humanities","Other"].map(f=>a.jsx("button",{type:"button",className:`prism-pill ${l===f?"active":""}`,style:{padding:"4px 10px",fontSize:11.5},onClick:()=>c(f),children:f},f))}),a.jsx("div",{style:{maxHeight:310,overflowY:"auto",display:"flex",flexDirection:"column",gap:5},children:m.length===0?a.jsx("div",{style:{padding:14,textAlign:"center",fontSize:12.5},className:"prism-muted",children:"No matching subject found."}):m.map(f=>{const p=f.field===t;return a.jsxs("button",{type:"button",onClick:()=>{n(f.field),s(!1)},style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,width:"100%",textAlign:"left",padding:"8px 10px",borderRadius:11,border:p?"1.5px solid var(--prism-accent)":"1px solid transparent",background:p?"rgba(0, 113, 227, 0.14)":"var(--glass-surface-subtle)",color:"var(--prism-ink)",cursor:"pointer"},children:[a.jsxs("div",{style:{minWidth:0},children:[a.jsxs("div",{style:{fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[a.jsx("span",{children:f.field}),a.jsx("span",{style:{fontWeight:500,opacity:.9,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:f.fieldName})]}),a.jsxs("div",{style:{fontSize:11},className:"prism-muted",children:[f.papers," PDFs • ",f.questions," Qs",f.topicCvAccuracy?` • ML ${(f.topicCvAccuracy*100).toFixed(0)}%`:""]})]}),p&&a.jsx(af,{size:16,color:"#0071e3"})]},f.field)})})]})]})}function hA({progress:t,onSave:e,onClose:n}){const i=(t==null?void 0:t.contentSettings)||{},[s,r]=X.useState((t==null?void 0:t.candidateName)||"John Smith"),[o,l]=X.useState((t==null?void 0:t.dailyGoalHours)??4),[c,u]=X.useState(i.defaultPaperView||"pdf-omr"),[h,m]=X.useState(i.strictSyllabusOnly!==void 0?i.strictSyllabusOnly:!0),[f,p]=X.useState(i.targetScore??68),[y,_]=X.useState(i.paperFontSize??15),[x,d]=X.useState(i.showConfidenceBadges!==void 0?i.showConfidenceBadges:!0),[g,M]=X.useState(Array.isArray(i.preferredTypes)?i.preferredTypes:["MCQ","MSQ","NAT"]),[S,T]=X.useState(!1),A=E=>{M(P=>P.includes(E)?P.length>1?P.filter(C=>C!==E):P:[...P,E])},v=async()=>{T(!0);try{await e({candidateName:s,dailyGoalHours:Number(o),contentSettings:{defaultPaperView:c,strictSyllabusOnly:h,targetScore:Number(f),paperFontSize:Number(y),showConfidenceBadges:x,preferredTypes:g}}),n()}finally{T(!1)}};return a.jsx("div",{style:{position:"fixed",inset:0,zIndex:200,background:"rgba(15, 23, 42, 0.55)",backdropFilter:"blur(8px)",display:"grid",placeItems:"center",padding:20},children:a.jsxs("div",{className:"glass-card prism-edge",style:{width:"100%",maxWidth:620,maxHeight:"88vh",overflowY:"auto",padding:24,background:"var(--glass-surface-strong)"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsx(yv,{size:20,color:"#0071e3"}),a.jsx("h2",{style:{margin:0,fontSize:20},children:"Content & Study Preferences"})]}),a.jsx("button",{className:"prism-theme-btn",onClick:n,children:a.jsx(Mv,{size:16})})]}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:"Candidate Display Name"}),a.jsx("input",{className:"prism-input",value:s,onChange:E=>r(E.target.value)})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:"Daily Study Goal (Hours/Day)"}),a.jsx("input",{className:"prism-input",type:"number",min:1,max:16,value:o,onChange:E=>l(E.target.value)})]})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:"Default Past Paper Layout"}),a.jsxs("select",{className:"prism-select",value:c,onChange:E=>u(E.target.value),children:[a.jsx("option",{value:"pdf-omr",children:"Original PDF (Full Screen) + Manual OMR Scorer"}),a.jsx("option",{value:"sheet",children:"Parsed Paper Sheet + AI Solver"}),a.jsx("option",{value:"raw",children:"Raw Extracted .TXT"})]})]}),a.jsxs("div",{children:[a.jsxs("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:["Target GATE Score (",f," / 100)"]}),a.jsx("input",{type:"range",min:30,max:95,value:f,onChange:E=>p(E.target.value),style:{width:"100%",marginTop:8,accentColor:"#0071e3"}})]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14,display:"flex",flexDirection:"column",gap:10},children:[a.jsxs("div",{style:{fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[a.jsx(yS,{size:15,color:"#6366f1"})," Exam & Question Filtering"]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:h,onChange:E=>m(E.target.checked)}),"Strict GATE 2027 Syllabus Only (exclude out-of-syllabus questions)"]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:x,onChange:E=>d(E.target.checked)}),"Show ML Topic Confidence Badges on Questions"]}),a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginTop:4},children:[a.jsx("span",{style:{fontSize:12.5,fontWeight:600},children:"Included Question Types:"}),["MCQ","MSQ","NAT"].map(E=>a.jsx("button",{type:"button",className:`prism-pill ${g.includes(E)?"active":""}`,style:{border:"1px solid var(--glass-border)",padding:"4px 12px"},onClick:()=>A(E),children:E},E))]}),a.jsxs("div",{children:[a.jsxs("label",{style:{fontSize:12.5,fontWeight:600},children:["Paper Sheet Font Size: ",y,"px"]}),a.jsx("input",{type:"range",min:13,max:18,value:y,onChange:E=>_(E.target.value),style:{width:"100%",accentColor:"#6366f1"}})]})]}),a.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[a.jsx("button",{className:"btn-prism-glass",onClick:n,children:"Cancel"}),a.jsxs("button",{className:"btn-prism-primary",disabled:S,onClick:v,children:[a.jsx(xS,{size:15}),S?"Saving...":"Save Content Settings"]})]})]})]})})}const pA=["English","Hindi","Gujarati","Tamil","Telugu","Marathi","Bengali","Kannada"],cd=["Top 100 AIR (IISc / IIT Bombay)","Top 500 AIR (Old IIT M.Tech)","PSU Qualification (70+ Marks)","GATE Qualify & Concept Mastery"];function mA({initialName:t="John Smith",initialField:e="CS",initialLanguage:n="English",initialGoal:i=cd[1],fieldsList:s=[],onComplete:r}){const[o,l]=X.useState(t==="John Smith"?"":t),[c,u]=X.useState(e||"CS"),[h,m]=X.useState(n||"English"),[f,p]=X.useState(i||cd[1]),[y,_]=X.useState(!1),x=async d=>{d.preventDefault(),_(!0);try{await r({candidateName:o.trim()||"GATE Aspirant",selectedField:c,language:h,targetGoal:f,onboardingCompleted:!0})}finally{_(!1)}};return a.jsx("div",{style:{position:"fixed",inset:0,zIndex:140,background:"rgba(2, 6, 23, 0.72)",backdropFilter:"blur(10px)",display:"grid",placeItems:"center",padding:16},children:a.jsxs("form",{onSubmit:x,className:"glass-card prism-edge prism-page-enter",style:{width:"min(540px, 100%)",padding:26,display:"flex",flexDirection:"column",gap:16},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsxs("span",{className:"prism-tag blue",children:[a.jsx(Is,{size:13})," Welcome to ApexGate Studio"]}),a.jsx("span",{className:"prism-tag purple",children:"First-Time Setup"})]}),a.jsxs("div",{children:[a.jsx("h2",{style:{margin:"0 0 6px",fontSize:22},children:"Personalize Your GATE 2027 Studio"}),a.jsx("p",{style:{margin:0,fontSize:13},className:"prism-muted",children:"Answer a few quick questions and choose your preferred language. Your profile is saved permanently in the database."})]}),a.jsxs("div",{children:[a.jsxs("label",{style:{fontSize:12,fontWeight:700,display:"flex",alignItems:"center",gap:6,marginBottom:6},children:[a.jsx(Sv,{size:13})," Your Name"]}),a.jsx("input",{className:"prism-input",value:o,onChange:d=>l(d.target.value),placeholder:"e.g., Yash Gajjar"})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{children:[a.jsxs("label",{style:{fontSize:12,fontWeight:700,display:"flex",alignItems:"center",gap:6,marginBottom:6},children:[a.jsx(fv,{size:13})," Preferred Language"]}),a.jsx("select",{className:"prism-input",value:h,onChange:d=>m(d.target.value),children:pA.map(d=>a.jsx("option",{value:d,children:d},d))})]}),a.jsxs("div",{children:[a.jsxs("label",{style:{fontSize:12,fontWeight:700,display:"flex",alignItems:"center",gap:6,marginBottom:6},children:[a.jsx(_v,{size:13})," Target GATE Branch"]}),a.jsx("select",{className:"prism-input",value:c,onChange:d=>u(d.target.value),children:(s.length>0?s:[{field:"CS",fieldName:"Computer Science & IT"}]).map(d=>a.jsxs("option",{value:d.field,children:[d.field," — ",d.fieldName]},d.field))})]})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:12,fontWeight:700,display:"block",marginBottom:6},children:"Preparation Goal"}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:8},children:cd.map(d=>a.jsxs("button",{type:"button",className:`prism-pill ${f===d?"active":""}`,style:{justifyContent:"flex-start",textAlign:"left",padding:"8px 10px",fontSize:11.5},onClick:()=>p(d),children:[f===d&&a.jsx(ns,{size:12}),a.jsx("span",{children:d})]},d))})]}),a.jsx("button",{type:"submit",className:"btn-prism-primary",disabled:y,style:{width:"100%",padding:"11px 18px"},children:y?"Saving Profile to Database...":"Save & Launch ApexGate Studio"})]})})}const gA=["English","Hindi","Gujarati","Tamil","Telugu","Marathi","Bengali","Kannada"];function xA({candidateName:t="John Smith",activeField:e="CS",language:n="English",onChangeLanguage:i,theme:s="light",onToggleTheme:r,license:o,onOpenSettings:l,onOpenCalendar:c,onOpenSubscription:u}){const[h,m]=X.useState(!1),f=X.useRef(null);X.useEffect(()=>{const _=d=>{f.current&&!f.current.contains(d.target)&&m(!1)},x=d=>{d.key==="Escape"&&m(!1)};return document.addEventListener("mousedown",_),document.addEventListener("keydown",x),()=>{document.removeEventListener("mousedown",_),document.removeEventListener("keydown",x)}},[]);const p=String(t||"JS").trim().split(/\s+/).slice(0,2).map(_=>{var x;return((x=_[0])==null?void 0:x.toUpperCase())||""}).join("")||"U",y=!!(o!=null&&o.verified);return a.jsxs("div",{ref:f,className:"profile-menu-wrap",children:[a.jsxs("button",{type:"button",className:`profile-trigger-btn ${h?"open":""}`,onClick:()=>m(_=>!_),title:"Account, Credits, Theme & Settings",children:[a.jsx("span",{className:"profile-avatar",children:p}),a.jsx("span",{className:`profile-plan-dot ${y?"pro":"free"}`}),a.jsx(uv,{size:13,style:{transition:"transform 0.2s ease",transform:h?"rotate(180deg)":"rotate(0deg)"}})]}),h&&a.jsxs("div",{className:"profile-dropdown glass-card prism-edge prism-page-enter",children:[a.jsxs("div",{className:"profile-dropdown-header",children:[a.jsx("div",{className:"profile-avatar profile-avatar-lg",children:p}),a.jsxs("div",{style:{minWidth:0,flex:1},children:[a.jsx("div",{style:{fontWeight:700,fontSize:14,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:t||"Candidate"}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginTop:3,flexWrap:"wrap"},children:[a.jsxs("span",{className:`prism-tag ${y?"green":"amber"}`,style:{padding:"2px 8px",fontSize:11},children:[y?a.jsx(wc,{size:11}):a.jsx(Is,{size:11}),y?"Pro Verified":"Free Plan"]}),a.jsx("span",{className:"prism-tag blue",style:{padding:"2px 8px",fontSize:11},children:e})]})]})]}),a.jsx("div",{className:"profile-dropdown-divider"}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>{m(!1),u==null||u()},children:[a.jsx("span",{className:"profile-menu-icon blue",children:a.jsx(dv,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsx("span",{style:{display:"block",fontWeight:600,fontSize:13},children:"Credits & Subscription"}),a.jsxs("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:[(o==null?void 0:o.credits)??0," Credits • ",y?"All Pro features active":"Upgrade with License Key"]})]}),a.jsxs("span",{className:`prism-tag ${y?"green":"blue"}`,style:{fontSize:11,padding:"2px 8px"},children:[(o==null?void 0:o.credits)??0," Cr"]})]}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>r==null?void 0:r(),children:[a.jsx("span",{className:"profile-menu-icon purple",children:s==="dark"?a.jsx(SS,{size:15}):a.jsx(pS,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsxs("span",{style:{display:"block",fontWeight:600,fontSize:13},children:["Appearance: ",s==="dark"?"Dark Prism":"Light Prism"]}),a.jsxs("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:["Switch to ",s==="dark"?"Light":"Dark"," glass theme"]})]}),a.jsx("span",{className:`profile-switch ${s==="dark"?"on":""}`,children:a.jsx("span",{className:"profile-switch-thumb"})})]}),a.jsxs("div",{className:"profile-menu-item",style:{cursor:"default"},children:[a.jsx("span",{className:"profile-menu-icon blue",children:a.jsx(fv,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsx("span",{style:{display:"block",fontWeight:600,fontSize:13},children:"Language"}),a.jsx("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:"Saved to profile"})]}),a.jsx("select",{className:"prism-input",style:{width:112,padding:"4px 8px",fontSize:12},value:n,onChange:_=>i==null?void 0:i(_.target.value),children:gA.map(_=>a.jsx("option",{value:_,children:_},_))})]}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>{m(!1),l==null||l()},children:[a.jsx("span",{className:"profile-menu-icon teal",children:a.jsx(yv,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsx("span",{style:{display:"block",fontWeight:600,fontSize:13},children:"Content & Study Settings"}),a.jsx("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:"Syllabus gate, mock size, target score"})]})]}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>{m(!1),c==null||c()},children:[a.jsx("span",{className:"profile-menu-icon green",children:a.jsx(Vh,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsx("span",{style:{display:"block",fontWeight:600,fontSize:13},children:"Study Clock & Calendar"}),a.jsx("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:"View daily logged study sessions"})]})]}),a.jsx("div",{className:"profile-dropdown-divider"}),a.jsxs("div",{style:{padding:"6px 10px 2px",fontSize:11,display:"flex",alignItems:"center",gap:6},className:"prism-muted",children:[a.jsx(Ii,{size:13,color:"#10b981"}),a.jsx("span",{children:"Backend session sync & Vercel licensing active"})]})]})]})}function vA(t){const e=Math.max(0,Math.floor(t)),n=Math.floor(e/3600),i=Math.floor(e%3600/60),s=e%60;return`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function yA(){var xt;const[t,e]=X.useState("home"),[n,i]=X.useState(()=>localStorage.getItem("gate_theme")||"light"),[s,r]=X.useState(()=>localStorage.getItem("gate_field")||"CS"),[o,l]=X.useState([]),[c,u]=X.useState(()=>{try{return JSON.parse(localStorage.getItem("gate_bookmarks")||"[]")}catch{return[]}}),[h,m]=X.useState(null),[f,p]=X.useState(null),[y,_]=X.useState([]),[x,d]=X.useState(null),[g,M]=X.useState({candidateName:"John Smith",selectedField:"CS",completedSteps:[],completedTopics:[]}),[S,T]=X.useState([]),[A,v]=X.useState(null),[E,P]=X.useState(null),[C,I]=X.useState(null),[k,B]=X.useState(!1),[L,D]=X.useState(!1),[j,F]=X.useState(!1),[H,G]=X.useState(""),[Y,ne]=X.useState(null),[fe,De]=X.useState(()=>new Date),[te,ve]=X.useState(0),[ye,Pe]=X.useState({days:[],recentSessions:[]}),[pe,He]=X.useState(null),[At,Ve]=X.useState(!1),[nt,ot]=X.useState(!1),J=X.useRef(null);X.useEffect(()=>{document.documentElement.setAttribute("data-theme",n),localStorage.setItem("gate_theme",n)},[n]),X.useEffect(()=>{localStorage.setItem("gate_bookmarks",JSON.stringify(c))},[c]),X.useEffect(()=>{localStorage.setItem("gate_field",s)},[s]);const _e=async Z=>{try{const[Le,Ee,Ne,R,w,W,oe,se]=await Promise.all([lt.getHealth(Z),lt.getSyllabus(Z),lt.getPapers(Z),lt.getExamHistory(Z),lt.getProgress(),lt.getFields(),lt.getLicenseStatus().catch(()=>({})),lt.getVerificationReport().catch(()=>({}))]);m(Le),p(Ee),_(Ne.papers||[]),T(R.attempts||[]),w.progress&&M(w.progress),F(!0),W.fields&&l(W.fields),oe.license&&v(oe.license),se.report&&P(se.report),lt.getMlMetrics(Z).then(d).catch(()=>{})}catch(Le){G(Le.message)}};X.useEffect(()=>{_e(s)},[s]),X.useEffect(()=>{let Z=!0;lt.startStudySession(s).then(Ne=>{var W,oe;if(!Z)return;const R=(W=Ne.session)==null?void 0:W.sessionId,w=new Date(((oe=Ne.session)==null?void 0:oe.startedAt)||Date.now());J.current=R,ne(R),De(w),ve(Math.max(0,Math.round((Date.now()-w.getTime())/1e3))),lt.getStudyCalendar().then(Pe).catch(()=>{})}).catch(()=>{});const Le=setInterval(()=>{ve(Ne=>Ne+1)},1e3),Ee=()=>{if(J.current&&navigator.sendBeacon){const Ne=new Blob([JSON.stringify({sessionId:J.current})],{type:"application/json"});navigator.sendBeacon("/api/sessions/end",Ne)}};return window.addEventListener("beforeunload",Ee),()=>{Z=!1,clearInterval(Le),window.removeEventListener("beforeunload",Ee)}},[]),X.useEffect(()=>{if(!Y)return;const Z=setInterval(()=>{lt.heartbeatStudySession(Y,s).catch(()=>{})},15e3);return()=>clearInterval(Z)},[Y,s]),X.useEffect(()=>{let Z=!0;const Le=async()=>{var Ne;try{const[R,w]=await Promise.all([lt.getSystemMetrics().catch(()=>null),(Ne=window.electronAPI)!=null&&Ne.getSystemMetrics?window.electronAPI.getSystemMetrics().catch(()=>null):Promise.resolve(null)]);if(!Z||!R)return;const W=typeof performance<"u"&&performance.memory?Math.round(performance.memory.usedJSHeapSize/(1024*1024)*10)/10:0,oe=Math.round(((R.appRamMb||0)+((w==null?void 0:w.electronRamMb)||0)+(w?0:W))*10)/10,se=Math.min(100,Math.round(((R.appCpuPct||0)+((w==null?void 0:w.electronCpuPct)||0))*10)/10),ge=R.systemRamTotalMb>0?Math.min(100,Math.round(oe/R.systemRamTotalMb*1e3)/10):0;He({ramMb:oe,ramPct:ge,cpuPct:se,heapMb:R.heapUsedMb||0,cores:R.cpuCores||1,isElectron:!!w})}catch{}};Le();const Ee=setInterval(Le,2500);return()=>{Z=!1,clearInterval(Ee)}},[]);const me=()=>{Y?lt.heartbeatStudySession(Y,s).then(()=>lt.getStudyCalendar().then(Pe)).catch(()=>lt.getStudyCalendar().then(Pe).catch(()=>{})):lt.getStudyCalendar().then(Pe).catch(()=>{})},Be=async Z=>{r(Z),G(""),await lt.saveProgress({selectedField:Z}).catch(()=>{})},Ye=async Z=>{const Le=g.completedSteps||[],Ee=Le.includes(Z)?Le.filter(Ne=>Ne!==Z):[...Le,Z];M(Ne=>({...Ne,completedSteps:Ee})),await lt.saveProgress({completedSteps:Ee}).catch(()=>{})},ke=async Z=>{const Le=g.completedTopics||[],Ee=Le.includes(Z)?Le.filter(Ne=>Ne!==Z):[...Le,Z];M(Ne=>({...Ne,completedTopics:Ee})),await lt.saveProgress({completedTopics:Ee}).catch(()=>{})},je=async Z=>{M(Le=>({...Le,candidateName:Z})),await lt.saveProgress({candidateName:Z}).catch(()=>{})},Et=async Z=>{const Le=await lt.saveProgress(Z);Le.progress&&M(Le.progress)},Ft=async Z=>{const Le=await lt.verifyLicense(Z),Ee=await lt.getLicenseStatus();return Ee.license&&v(Ee.license),Le},sn=Z=>{u(Le=>Le.some(Ee=>Ee.qid===Z.qid)?Le.filter(Ee=>Ee.qid!==Z.qid):[Z,...Le])},z=async Z=>{B(!0),G("");try{const{attempt:Le}=await lt.startExam({field:s,...Z,candidateName:(g==null?void 0:g.candidateName)||"John Smith"});I(Le)}catch(Le){G(Le.message)}finally{B(!1)}},We=async(Z,Le)=>{if(Z==="resume-attempt"&&Le){B(!0);try{const{attempt:Ee}=await lt.getExamAttempt(Le);I(Ee)}catch(Ee){G(Ee.message)}finally{B(!1)}return}e(Z),window.scrollTo({top:0,behavior:"smooth"})},mt=((xt=o.find(Z=>Z.field===s))==null?void 0:xt.fieldName)||(f==null?void 0:f.fieldName)||s;return C?a.jsx(dA,{initialAttempt:C,onExitToStudio:()=>{I(null),_e(s)}}):a.jsxs("div",{className:"prism-shell",children:[a.jsx("div",{className:"prism-orb prism-orb-1"}),a.jsx("div",{className:"prism-orb prism-orb-2"}),a.jsxs("header",{className:"prism-static-bar no-print",children:[a.jsxs("div",{className:"prism-brand",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginRight:4},children:[a.jsx("div",{className:"prism-brand-badge",style:{background:"linear-gradient(135deg, #0ea5e9, #6366f1, #a855f7)",boxShadow:"0 4px 14px rgba(99, 102, 241, 0.4)"},children:a.jsxs("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("polygon",{points:"12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"}),a.jsx("path",{d:"M12 22V12"}),a.jsx("path",{d:"m22 8.5-10 3.5-10-3.5"})]})}),a.jsxs("div",{style:{lineHeight:1.05},children:[a.jsxs("div",{style:{fontWeight:900,fontSize:13.5,letterSpacing:"-0.02em"},children:["Apex",a.jsx("span",{style:{color:"#38bdf8"},children:"Gate"})]}),a.jsx("div",{style:{fontSize:9.5,fontWeight:700,letterSpacing:"0.08em",opacity:.68},children:"NEXUS • 2027"})]})]}),a.jsx(fA,{activeField:s,fieldsList:o,onSelect:Be})]}),a.jsxs("nav",{className:"prism-nav-pills",children:[a.jsxs("button",{className:`prism-pill ${t==="home"?"active":""}`,onClick:()=>e("home"),children:[a.jsx(uS,{size:13})," Home"]}),a.jsxs("button",{className:`prism-pill ${t==="syllabus"?"active":""}`,onClick:()=>e("syllabus"),children:[a.jsx(Ii,{size:13})," Syllabus"]}),a.jsxs("button",{className:`prism-pill ${t==="papers"?"active":""}`,onClick:()=>e("papers"),children:[a.jsx(Tc,{size:13})," Papers & Solve"]}),a.jsxs("button",{className:`prism-pill ${t==="ml"?"active":""}`,onClick:()=>e("ml"),children:[a.jsx(rf,{size:13})," ML & Rank"]}),a.jsxs("button",{className:`prism-pill ${t==="vault"?"active":""}`,onClick:()=>e("vault"),children:[a.jsx(Yh,{size:13})," Vault"]}),a.jsxs("button",{className:`prism-pill ${t==="calendar"?"active":""}`,onClick:()=>e("calendar"),children:[a.jsx(Vh,{size:13})," Calendar"]})]}),a.jsxs("div",{className:"prism-bar-actions",children:[a.jsxs("button",{className:"prism-tag blue",style:{cursor:"pointer",fontFamily:"monospace",padding:"6px 10px"},onClick:()=>e("calendar"),title:`Session started at ${fe.toLocaleTimeString()} — Click to open Study Calendar`,children:[a.jsx("span",{className:"prism-live-dot"}),a.jsx(Wh,{size:13}),vA(te)]}),a.jsxs("button",{className:"btn-prism-primary",style:{padding:"8px 14px",fontSize:12.5},disabled:k,onClick:()=>z({field:s,mode:"ml-mock-2027"}),children:[a.jsx(vo,{size:14}),k?"Launching...":"Exam Center"]}),a.jsx(xA,{candidateName:(g==null?void 0:g.candidateName)||"John Smith",activeField:s,language:(g==null?void 0:g.language)||"English",onChangeLanguage:async Z=>{M(Le=>({...Le,language:Z})),await lt.saveProgress({language:Z}).catch(()=>{})},theme:n,onToggleTheme:()=>i(Z=>Z==="dark"?"light":"dark"),license:A,onOpenSettings:()=>D(!0),onOpenCalendar:()=>e("calendar"),onOpenSubscription:()=>{e("home"),setTimeout(()=>{var Z;(Z=document.getElementById("subscription-panel"))==null||Z.scrollIntoView({behavior:"smooth",block:"center"})},120)}})]})]}),a.jsxs("main",{className:"prism-container",children:[H&&a.jsx("div",{className:"glass-card",style:{padding:"12px 18px",marginBottom:18,borderColor:"rgba(239,68,68,0.45)",color:"#ef4444",fontWeight:600},children:H}),a.jsxs("div",{className:"prism-page-enter",children:[t==="home"&&a.jsx(tA,{activeField:s,fieldName:mt,health:h,syllabus:f,mlMetrics:x,license:A,onVerifyLicense:Ft,verificationReport:E,progress:g,history:S,onToggleStep:Ye,onToggleTopic:ke,onUpdateName:je,onStartExam:z,onNavigate:We,loadingExam:k}),t==="syllabus"&&a.jsx(nA,{activeField:s,fieldName:mt,syllabus:f,onStartExam:z,loadingExam:k}),t==="papers"&&a.jsx(iA,{field:s,fieldName:mt,papers:y,contentSettings:g==null?void 0:g.contentSettings,bookmarks:c,onToggleBookmark:sn,onStartExam:z,loadingExam:k}),t==="ml"&&a.jsx(rA,{activeField:s,fieldName:mt,mlMetrics:x,verificationReport:E,onRetrained:()=>_e(s)}),t==="vault"&&a.jsx(oA,{bookmarks:c,onRemoveBookmark:Z=>u(Le=>Le.filter(Ee=>Ee.qid!==Z)),onClearBookmarks:()=>u([])}),t==="calendar"&&a.jsx(cA,{calendarData:ye,sessionStartTime:fe,elapsedSeconds:te,activeField:s,onRefresh:me})]},t)]}),L&&a.jsx(hA,{progress:g,onSave:Et,onClose:()=>D(!1)}),j&&g&&g.onboardingCompleted===!1&&a.jsx(mA,{initialName:g.candidateName,initialField:g.selectedField||s,initialLanguage:g.language||"English",initialGoal:g.targetGoal,fieldsList:o,onComplete:async Z=>{const Le=await lt.saveProgress(Z);Le!=null&&Le.progress&&M(Le.progress),Z.selectedField&&Z.selectedField!==s&&r(Z.selectedField)}}),At&&a.jsxs("div",{className:"system-status-popover glass-card",role:"dialog","aria-label":"System Status Details",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,fontWeight:700,fontSize:13},children:[a.jsx("span",{className:"telemetry-dot"}),"System Status & Memory"]}),a.jsx("button",{type:"button",className:"btn-prism-glass btn-prism-sm",style:{padding:"3px 10px",fontSize:11},disabled:nt,onClick:async()=>{ot(!0);try{await lt.optimizeSystemMemory();const Z=await lt.getSystemMetrics();Z&&He(Le=>({...Le||{},ramMb:Z.appRamMb,heapMb:Z.heapUsedMb,cpuPct:Z.appCpuPct}))}finally{ot(!1)}},children:nt?"Optimizing...":"Optimize Memory"})]}),a.jsxs("div",{className:"system-status-grid",children:[a.jsxs("div",{className:"system-status-item",children:[a.jsx("span",{className:"prism-muted",children:"App RAM"}),a.jsx("strong",{children:pe?`${pe.ramMb.toFixed(1)} MB (${pe.ramPct.toFixed(1)}%)`:"—"})]}),a.jsxs("div",{className:"system-status-item",children:[a.jsx("span",{className:"prism-muted",children:"App CPU"}),a.jsx("strong",{children:pe?`${pe.cpuPct.toFixed(1)}% (${pe.cores} cores)`:"—"})]}),a.jsxs("div",{className:"system-status-item",children:[a.jsx("span",{className:"prism-muted",children:"JS Heap"}),a.jsx("strong",{children:pe?`${pe.heapMb.toFixed(1)} MB`:"—"})]}),a.jsxs("div",{className:"system-status-item",children:[a.jsx("span",{className:"prism-muted",children:"Runtime"}),a.jsx("strong",{children:pe!=null&&pe.isElectron?"Electron Desktop":"Web Studio"})]})]})]}),a.jsxs("button",{type:"button",className:"sys-mini-badge",onClick:()=>Ve(Z=>!Z),title:"System Status — Click for details & memory optimization","aria-label":"System CPU and RAM Usage",children:[a.jsx("span",{className:"telemetry-dot"}),a.jsx(fS,{size:11,className:"telemetry-icon-ram"}),a.jsx("span",{children:pe?`${Math.round(pe.ramMb)}M`:"—"}),a.jsx("span",{style:{opacity:.45},children:"/"}),a.jsx(Xh,{size:11,className:"telemetry-icon-cpu"}),a.jsx("span",{children:pe?`${pe.cpuPct.toFixed(1)}%`:"—"})]})]})}ud.createRoot(document.getElementById("root")).render(a.jsx(Iy.StrictMode,{children:a.jsx(yA,{})}));
