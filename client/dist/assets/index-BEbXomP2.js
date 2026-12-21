(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();function Xv(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Ag={exports:{}},Mc={},Cg={exports:{}},ot={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mo=Symbol.for("react.element"),qv=Symbol.for("react.portal"),$v=Symbol.for("react.fragment"),Yv=Symbol.for("react.strict_mode"),Kv=Symbol.for("react.profiler"),Qv=Symbol.for("react.provider"),Zv=Symbol.for("react.context"),Jv=Symbol.for("react.forward_ref"),ey=Symbol.for("react.suspense"),ty=Symbol.for("react.memo"),ny=Symbol.for("react.lazy"),fp=Symbol.iterator;function iy(t){return t===null||typeof t!="object"?null:(t=fp&&t[fp]||t["@@iterator"],typeof t=="function"?t:null)}var Rg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ng=Object.assign,Pg={};function sa(t,e,n){this.props=t,this.context=e,this.refs=Pg,this.updater=n||Rg}sa.prototype.isReactComponent={};sa.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};sa.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Lg(){}Lg.prototype=sa.prototype;function Df(t,e,n){this.props=t,this.context=e,this.refs=Pg,this.updater=n||Rg}var kf=Df.prototype=new Lg;kf.constructor=Df;Ng(kf,sa.prototype);kf.isPureReactComponent=!0;var hp=Array.isArray,Ig=Object.prototype.hasOwnProperty,Uf={current:null},Dg={key:!0,ref:!0,__self:!0,__source:!0};function kg(t,e,n){var i,s={},r=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(r=""+e.key),e)Ig.call(e,i)&&!Dg.hasOwnProperty(i)&&(s[i]=e[i]);var l=arguments.length-2;if(l===1)s.children=n;else if(1<l){for(var c=Array(l),u=0;u<l;u++)c[u]=arguments[u+2];s.children=c}if(t&&t.defaultProps)for(i in l=t.defaultProps,l)s[i]===void 0&&(s[i]=l[i]);return{$$typeof:mo,type:t,key:r,ref:o,props:s,_owner:Uf.current}}function sy(t,e){return{$$typeof:mo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Ff(t){return typeof t=="object"&&t!==null&&t.$$typeof===mo}function ry(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var pp=/\/+/g;function Vc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?ry(""+t.key):e.toString(36)}function xl(t,e,n,i,s){var r=typeof t;(r==="undefined"||r==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(r){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case mo:case qv:o=!0}}if(o)return o=t,s=s(o),t=i===""?"."+Vc(o,0):i,hp(s)?(n="",t!=null&&(n=t.replace(pp,"$&/")+"/"),xl(s,e,n,"",function(u){return u})):s!=null&&(Ff(s)&&(s=sy(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(pp,"$&/")+"/")+t)),e.push(s)),1;if(o=0,i=i===""?".":i+":",hp(t))for(var l=0;l<t.length;l++){r=t[l];var c=i+Vc(r,l);o+=xl(r,e,n,c,s)}else if(c=iy(t),typeof c=="function")for(t=c.call(t),l=0;!(r=t.next()).done;)r=r.value,c=i+Vc(r,l++),o+=xl(r,e,n,c,s);else if(r==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Co(t,e,n){if(t==null)return t;var i=[],s=0;return xl(t,i,"","",function(r){return e.call(n,r,s++)}),i}function ay(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var wn={current:null},vl={transition:null},oy={ReactCurrentDispatcher:wn,ReactCurrentBatchConfig:vl,ReactCurrentOwner:Uf};function Ug(){throw Error("act(...) is not supported in production builds of React.")}ot.Children={map:Co,forEach:function(t,e,n){Co(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Co(t,function(){e++}),e},toArray:function(t){return Co(t,function(e){return e})||[]},only:function(t){if(!Ff(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ot.Component=sa;ot.Fragment=$v;ot.Profiler=Kv;ot.PureComponent=Df;ot.StrictMode=Yv;ot.Suspense=ey;ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=oy;ot.act=Ug;ot.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Ng({},t.props),s=t.key,r=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(r=e.ref,o=Uf.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var l=t.type.defaultProps;for(c in e)Ig.call(e,c)&&!Dg.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&l!==void 0?l[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){l=Array(c);for(var u=0;u<c;u++)l[u]=arguments[u+2];i.children=l}return{$$typeof:mo,type:t.type,key:s,ref:r,props:i,_owner:o}};ot.createContext=function(t){return t={$$typeof:Zv,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Qv,_context:t},t.Consumer=t};ot.createElement=kg;ot.createFactory=function(t){var e=kg.bind(null,t);return e.type=t,e};ot.createRef=function(){return{current:null}};ot.forwardRef=function(t){return{$$typeof:Jv,render:t}};ot.isValidElement=Ff;ot.lazy=function(t){return{$$typeof:ny,_payload:{_status:-1,_result:t},_init:ay}};ot.memo=function(t,e){return{$$typeof:ty,type:t,compare:e===void 0?null:e}};ot.startTransition=function(t){var e=vl.transition;vl.transition={};try{t()}finally{vl.transition=e}};ot.unstable_act=Ug;ot.useCallback=function(t,e){return wn.current.useCallback(t,e)};ot.useContext=function(t){return wn.current.useContext(t)};ot.useDebugValue=function(){};ot.useDeferredValue=function(t){return wn.current.useDeferredValue(t)};ot.useEffect=function(t,e){return wn.current.useEffect(t,e)};ot.useId=function(){return wn.current.useId()};ot.useImperativeHandle=function(t,e,n){return wn.current.useImperativeHandle(t,e,n)};ot.useInsertionEffect=function(t,e){return wn.current.useInsertionEffect(t,e)};ot.useLayoutEffect=function(t,e){return wn.current.useLayoutEffect(t,e)};ot.useMemo=function(t,e){return wn.current.useMemo(t,e)};ot.useReducer=function(t,e,n){return wn.current.useReducer(t,e,n)};ot.useRef=function(t){return wn.current.useRef(t)};ot.useState=function(t){return wn.current.useState(t)};ot.useSyncExternalStore=function(t,e,n){return wn.current.useSyncExternalStore(t,e,n)};ot.useTransition=function(){return wn.current.useTransition()};ot.version="18.3.1";Cg.exports=ot;var Y=Cg.exports;const ly=Xv(Y);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cy=Y,uy=Symbol.for("react.element"),dy=Symbol.for("react.fragment"),fy=Object.prototype.hasOwnProperty,hy=cy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,py={key:!0,ref:!0,__self:!0,__source:!0};function Fg(t,e,n){var i,s={},r=null,o=null;n!==void 0&&(r=""+n),e.key!==void 0&&(r=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)fy.call(e,i)&&!py.hasOwnProperty(i)&&(s[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)s[i]===void 0&&(s[i]=e[i]);return{$$typeof:uy,type:t,key:r,ref:o,props:s,_owner:hy.current}}Mc.Fragment=dy;Mc.jsx=Fg;Mc.jsxs=Fg;Ag.exports=Mc;var a=Ag.exports,qu={},Og={exports:{}},Gn={},zg={exports:{}},Bg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(X,V){var $=X.length;X.push(V);e:for(;0<$;){var te=$-1>>>1,pe=X[te];if(0<s(pe,V))X[te]=V,X[$]=pe,$=te;else break e}}function n(X){return X.length===0?null:X[0]}function i(X){if(X.length===0)return null;var V=X[0],$=X.pop();if($!==V){X[0]=$;e:for(var te=0,pe=X.length,Fe=pe>>>1;te<Fe;){var J=2*(te+1)-1,ve=X[J],le=J+1,ke=X[le];if(0>s(ve,$))le<pe&&0>s(ke,ve)?(X[te]=ke,X[le]=$,te=le):(X[te]=ve,X[J]=$,te=J);else if(le<pe&&0>s(ke,$))X[te]=ke,X[le]=$,te=le;else break e}}return V}function s(X,V){var $=X.sortIndex-V.sortIndex;return $!==0?$:X.id-V.id}if(typeof performance=="object"&&typeof performance.now=="function"){var r=performance;t.unstable_now=function(){return r.now()}}else{var o=Date,l=o.now();t.unstable_now=function(){return o.now()-l}}var c=[],u=[],h=1,m=null,d=3,p=!1,y=!1,_=!1,x=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(X){for(var V=n(u);V!==null;){if(V.callback===null)i(u);else if(V.startTime<=X)i(u),V.sortIndex=V.expirationTime,e(c,V);else break;V=n(u)}}function S(X){if(_=!1,M(X),!y)if(n(c)!==null)y=!0,G(b);else{var V=n(u);V!==null&&U(S,V.startTime-X)}}function b(X,V){y=!1,_&&(_=!1,f(E),E=-1),p=!0;var $=d;try{for(M(V),m=n(c);m!==null&&(!(m.expirationTime>V)||X&&!L());){var te=m.callback;if(typeof te=="function"){m.callback=null,d=m.priorityLevel;var pe=te(m.expirationTime<=V);V=t.unstable_now(),typeof pe=="function"?m.callback=pe:m===n(c)&&i(c),M(V)}else i(c);m=n(c)}if(m!==null)var Fe=!0;else{var J=n(u);J!==null&&U(S,J.startTime-V),Fe=!1}return Fe}finally{m=null,d=$,p=!1}}var C=!1,v=null,E=-1,N=5,R=-1;function L(){return!(t.unstable_now()-R<N)}function k(){if(v!==null){var X=t.unstable_now();R=X;var V=!0;try{V=v(!0,X)}finally{V?z():(C=!1,v=null)}}else C=!1}var z;if(typeof g=="function")z=function(){g(k)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,I=P.port2;P.port1.onmessage=k,z=function(){I.postMessage(null)}}else z=function(){x(k,0)};function G(X){v=X,C||(C=!0,z())}function U(X,V){E=x(function(){X(t.unstable_now())},V)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(X){X.callback=null},t.unstable_continueExecution=function(){y||p||(y=!0,G(b))},t.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<X?Math.floor(1e3/X):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(X){switch(d){case 1:case 2:case 3:var V=3;break;default:V=d}var $=d;d=V;try{return X()}finally{d=$}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(X,V){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var $=d;d=X;try{return V()}finally{d=$}},t.unstable_scheduleCallback=function(X,V,$){var te=t.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?te+$:te):$=te,X){case 1:var pe=-1;break;case 2:pe=250;break;case 5:pe=1073741823;break;case 4:pe=1e4;break;default:pe=5e3}return pe=$+pe,X={id:h++,callback:V,priorityLevel:X,startTime:$,expirationTime:pe,sortIndex:-1},$>te?(X.sortIndex=$,e(u,X),n(c)===null&&X===n(u)&&(_?(f(E),E=-1):_=!0,U(S,$-te))):(X.sortIndex=pe,e(c,X),y||p||(y=!0,G(b))),X},t.unstable_shouldYield=L,t.unstable_wrapCallback=function(X){var V=d;return function(){var $=d;d=V;try{return X.apply(this,arguments)}finally{d=$}}}})(Bg);zg.exports=Bg;var my=zg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gy=Y,Hn=my;function xe(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var jg=new Set,Wa={};function ir(t,e){Wr(t,e),Wr(t+"Capture",e)}function Wr(t,e){for(Wa[t]=e,t=0;t<e.length;t++)jg.add(e[t])}var Ki=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$u=Object.prototype.hasOwnProperty,xy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,mp={},gp={};function vy(t){return $u.call(gp,t)?!0:$u.call(mp,t)?!1:xy.test(t)?gp[t]=!0:(mp[t]=!0,!1)}function yy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function _y(t,e,n,i){if(e===null||typeof e>"u"||yy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Tn(t,e,n,i,s,r,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=r,this.removeEmptyString=o}var cn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){cn[t]=new Tn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];cn[e]=new Tn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){cn[t]=new Tn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){cn[t]=new Tn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){cn[t]=new Tn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){cn[t]=new Tn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){cn[t]=new Tn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){cn[t]=new Tn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){cn[t]=new Tn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Of=/[\-:]([a-z])/g;function zf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Of,zf);cn[e]=new Tn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Of,zf);cn[e]=new Tn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Of,zf);cn[e]=new Tn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){cn[t]=new Tn(t,1,!1,t.toLowerCase(),null,!1,!1)});cn.xlinkHref=new Tn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){cn[t]=new Tn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Bf(t,e,n,i){var s=cn.hasOwnProperty(e)?cn[e]:null;(s!==null?s.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(_y(e,n,s,i)&&(n=null),i||s===null?vy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,i=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var es=gy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ro=Symbol.for("react.element"),Tr=Symbol.for("react.portal"),br=Symbol.for("react.fragment"),jf=Symbol.for("react.strict_mode"),Yu=Symbol.for("react.profiler"),Hg=Symbol.for("react.provider"),Gg=Symbol.for("react.context"),Hf=Symbol.for("react.forward_ref"),Ku=Symbol.for("react.suspense"),Qu=Symbol.for("react.suspense_list"),Gf=Symbol.for("react.memo"),cs=Symbol.for("react.lazy"),Vg=Symbol.for("react.offscreen"),xp=Symbol.iterator;function pa(t){return t===null||typeof t!="object"?null:(t=xp&&t[xp]||t["@@iterator"],typeof t=="function"?t:null)}var Ft=Object.assign,Wc;function Ra(t){if(Wc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Wc=e&&e[1]||""}return`
`+Wc+t}var Xc=!1;function qc(t,e){if(!t||Xc)return"";Xc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var s=u.stack.split(`
`),r=i.stack.split(`
`),o=s.length-1,l=r.length-1;1<=o&&0<=l&&s[o]!==r[l];)l--;for(;1<=o&&0<=l;o--,l--)if(s[o]!==r[l]){if(o!==1||l!==1)do if(o--,l--,0>l||s[o]!==r[l]){var c=`
`+s[o].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=o&&0<=l);break}}}finally{Xc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Ra(t):""}function Sy(t){switch(t.tag){case 5:return Ra(t.type);case 16:return Ra("Lazy");case 13:return Ra("Suspense");case 19:return Ra("SuspenseList");case 0:case 2:case 15:return t=qc(t.type,!1),t;case 11:return t=qc(t.type.render,!1),t;case 1:return t=qc(t.type,!0),t;default:return""}}function Zu(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case br:return"Fragment";case Tr:return"Portal";case Yu:return"Profiler";case jf:return"StrictMode";case Ku:return"Suspense";case Qu:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Gg:return(t.displayName||"Context")+".Consumer";case Hg:return(t._context.displayName||"Context")+".Provider";case Hf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Gf:return e=t.displayName||null,e!==null?e:Zu(t.type)||"Memo";case cs:e=t._payload,t=t._init;try{return Zu(t(e))}catch{}}return null}function My(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Zu(e);case 8:return e===jf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function As(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Wg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Ey(t){var e=Wg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,r=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){i=""+o,r.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function No(t){t._valueTracker||(t._valueTracker=Ey(t))}function Xg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Wg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Fl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ju(t,e){var n=e.checked;return Ft({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function vp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=As(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function qg(t,e){e=e.checked,e!=null&&Bf(t,"checked",e,!1)}function ed(t,e){qg(t,e);var n=As(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?td(t,e.type,n):e.hasOwnProperty("defaultValue")&&td(t,e.type,As(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function yp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function td(t,e,n){(e!=="number"||Fl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Na=Array.isArray;function Fr(t,e,n,i){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&i&&(t[n].defaultSelected=!0)}else{for(n=""+As(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,i&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function nd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(xe(91));return Ft({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function _p(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(xe(92));if(Na(n)){if(1<n.length)throw Error(xe(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:As(n)}}function $g(t,e){var n=As(e.value),i=As(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Sp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Yg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function id(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Yg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Po,Kg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Po=Po||document.createElement("div"),Po.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Po.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Xa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ka={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},wy=["Webkit","ms","Moz","O"];Object.keys(ka).forEach(function(t){wy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ka[e]=ka[t]})});function Qg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ka.hasOwnProperty(t)&&ka[t]?(""+e).trim():e+"px"}function Zg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,s=Qg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,s):t[n]=s}}var Ty=Ft({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function sd(t,e){if(e){if(Ty[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(xe(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(xe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(xe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(xe(62))}}function rd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ad=null;function Vf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var od=null,Or=null,zr=null;function Mp(t){if(t=vo(t)){if(typeof od!="function")throw Error(xe(280));var e=t.stateNode;e&&(e=Ac(e),od(t.stateNode,t.type,e))}}function Jg(t){Or?zr?zr.push(t):zr=[t]:Or=t}function e0(){if(Or){var t=Or,e=zr;if(zr=Or=null,Mp(t),e)for(t=0;t<e.length;t++)Mp(e[t])}}function t0(t,e){return t(e)}function n0(){}var $c=!1;function i0(t,e,n){if($c)return t(e,n);$c=!0;try{return t0(t,e,n)}finally{$c=!1,(Or!==null||zr!==null)&&(n0(),e0())}}function qa(t,e){var n=t.stateNode;if(n===null)return null;var i=Ac(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(xe(231,e,typeof n));return n}var ld=!1;if(Ki)try{var ma={};Object.defineProperty(ma,"passive",{get:function(){ld=!0}}),window.addEventListener("test",ma,ma),window.removeEventListener("test",ma,ma)}catch{ld=!1}function by(t,e,n,i,s,r,o,l,c){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(h){this.onError(h)}}var Ua=!1,Ol=null,zl=!1,cd=null,Ay={onError:function(t){Ua=!0,Ol=t}};function Cy(t,e,n,i,s,r,o,l,c){Ua=!1,Ol=null,by.apply(Ay,arguments)}function Ry(t,e,n,i,s,r,o,l,c){if(Cy.apply(this,arguments),Ua){if(Ua){var u=Ol;Ua=!1,Ol=null}else throw Error(xe(198));zl||(zl=!0,cd=u)}}function sr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function s0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Ep(t){if(sr(t)!==t)throw Error(xe(188))}function Ny(t){var e=t.alternate;if(!e){if(e=sr(t),e===null)throw Error(xe(188));return e!==t?null:t}for(var n=t,i=e;;){var s=n.return;if(s===null)break;var r=s.alternate;if(r===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===r.child){for(r=s.child;r;){if(r===n)return Ep(s),t;if(r===i)return Ep(s),e;r=r.sibling}throw Error(xe(188))}if(n.return!==i.return)n=s,i=r;else{for(var o=!1,l=s.child;l;){if(l===n){o=!0,n=s,i=r;break}if(l===i){o=!0,i=s,n=r;break}l=l.sibling}if(!o){for(l=r.child;l;){if(l===n){o=!0,n=r,i=s;break}if(l===i){o=!0,i=r,n=s;break}l=l.sibling}if(!o)throw Error(xe(189))}}if(n.alternate!==i)throw Error(xe(190))}if(n.tag!==3)throw Error(xe(188));return n.stateNode.current===n?t:e}function r0(t){return t=Ny(t),t!==null?a0(t):null}function a0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=a0(t);if(e!==null)return e;t=t.sibling}return null}var o0=Hn.unstable_scheduleCallback,wp=Hn.unstable_cancelCallback,Py=Hn.unstable_shouldYield,Ly=Hn.unstable_requestPaint,Wt=Hn.unstable_now,Iy=Hn.unstable_getCurrentPriorityLevel,Wf=Hn.unstable_ImmediatePriority,l0=Hn.unstable_UserBlockingPriority,Bl=Hn.unstable_NormalPriority,Dy=Hn.unstable_LowPriority,c0=Hn.unstable_IdlePriority,Ec=null,Ci=null;function ky(t){if(Ci&&typeof Ci.onCommitFiberRoot=="function")try{Ci.onCommitFiberRoot(Ec,t,void 0,(t.current.flags&128)===128)}catch{}}var pi=Math.clz32?Math.clz32:Oy,Uy=Math.log,Fy=Math.LN2;function Oy(t){return t>>>=0,t===0?32:31-(Uy(t)/Fy|0)|0}var Lo=64,Io=4194304;function Pa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function jl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes,o=n&268435455;if(o!==0){var l=o&~s;l!==0?i=Pa(l):(r&=o,r!==0&&(i=Pa(r)))}else o=n&~s,o!==0?i=Pa(o):r!==0&&(i=Pa(r));if(i===0)return 0;if(e!==0&&e!==i&&!(e&s)&&(s=i&-i,r=e&-e,s>=r||s===16&&(r&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-pi(e),s=1<<n,i|=t[n],e&=~s;return i}function zy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function By(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,s=t.expirationTimes,r=t.pendingLanes;0<r;){var o=31-pi(r),l=1<<o,c=s[o];c===-1?(!(l&n)||l&i)&&(s[o]=zy(l,e)):c<=e&&(t.expiredLanes|=l),r&=~l}}function ud(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function u0(){var t=Lo;return Lo<<=1,!(Lo&4194240)&&(Lo=64),t}function Yc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function go(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-pi(e),t[e]=n}function jy(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-pi(n),r=1<<s;e[s]=0,i[s]=-1,t[s]=-1,n&=~r}}function Xf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-pi(n),s=1<<i;s&e|t[i]&e&&(t[i]|=e),n&=~s}}var _t=0;function d0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var f0,qf,h0,p0,m0,dd=!1,Do=[],ys=null,_s=null,Ss=null,$a=new Map,Ya=new Map,fs=[],Hy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Tp(t,e){switch(t){case"focusin":case"focusout":ys=null;break;case"dragenter":case"dragleave":_s=null;break;case"mouseover":case"mouseout":Ss=null;break;case"pointerover":case"pointerout":$a.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ya.delete(e.pointerId)}}function ga(t,e,n,i,s,r){return t===null||t.nativeEvent!==r?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:r,targetContainers:[s]},e!==null&&(e=vo(e),e!==null&&qf(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function Gy(t,e,n,i,s){switch(e){case"focusin":return ys=ga(ys,t,e,n,i,s),!0;case"dragenter":return _s=ga(_s,t,e,n,i,s),!0;case"mouseover":return Ss=ga(Ss,t,e,n,i,s),!0;case"pointerover":var r=s.pointerId;return $a.set(r,ga($a.get(r)||null,t,e,n,i,s)),!0;case"gotpointercapture":return r=s.pointerId,Ya.set(r,ga(Ya.get(r)||null,t,e,n,i,s)),!0}return!1}function g0(t){var e=Gs(t.target);if(e!==null){var n=sr(e);if(n!==null){if(e=n.tag,e===13){if(e=s0(n),e!==null){t.blockedOn=e,m0(t.priority,function(){h0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function yl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=fd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);ad=i,n.target.dispatchEvent(i),ad=null}else return e=vo(n),e!==null&&qf(e),t.blockedOn=n,!1;e.shift()}return!0}function bp(t,e,n){yl(t)&&n.delete(e)}function Vy(){dd=!1,ys!==null&&yl(ys)&&(ys=null),_s!==null&&yl(_s)&&(_s=null),Ss!==null&&yl(Ss)&&(Ss=null),$a.forEach(bp),Ya.forEach(bp)}function xa(t,e){t.blockedOn===e&&(t.blockedOn=null,dd||(dd=!0,Hn.unstable_scheduleCallback(Hn.unstable_NormalPriority,Vy)))}function Ka(t){function e(s){return xa(s,t)}if(0<Do.length){xa(Do[0],t);for(var n=1;n<Do.length;n++){var i=Do[n];i.blockedOn===t&&(i.blockedOn=null)}}for(ys!==null&&xa(ys,t),_s!==null&&xa(_s,t),Ss!==null&&xa(Ss,t),$a.forEach(e),Ya.forEach(e),n=0;n<fs.length;n++)i=fs[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<fs.length&&(n=fs[0],n.blockedOn===null);)g0(n),n.blockedOn===null&&fs.shift()}var Br=es.ReactCurrentBatchConfig,Hl=!0;function Wy(t,e,n,i){var s=_t,r=Br.transition;Br.transition=null;try{_t=1,$f(t,e,n,i)}finally{_t=s,Br.transition=r}}function Xy(t,e,n,i){var s=_t,r=Br.transition;Br.transition=null;try{_t=4,$f(t,e,n,i)}finally{_t=s,Br.transition=r}}function $f(t,e,n,i){if(Hl){var s=fd(t,e,n,i);if(s===null)ru(t,e,i,Gl,n),Tp(t,i);else if(Gy(s,t,e,n,i))i.stopPropagation();else if(Tp(t,i),e&4&&-1<Hy.indexOf(t)){for(;s!==null;){var r=vo(s);if(r!==null&&f0(r),r=fd(t,e,n,i),r===null&&ru(t,e,i,Gl,n),r===s)break;s=r}s!==null&&i.stopPropagation()}else ru(t,e,i,null,n)}}var Gl=null;function fd(t,e,n,i){if(Gl=null,t=Vf(i),t=Gs(t),t!==null)if(e=sr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=s0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Gl=t,null}function x0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Iy()){case Wf:return 1;case l0:return 4;case Bl:case Dy:return 16;case c0:return 536870912;default:return 16}default:return 16}}var ms=null,Yf=null,_l=null;function v0(){if(_l)return _l;var t,e=Yf,n=e.length,i,s="value"in ms?ms.value:ms.textContent,r=s.length;for(t=0;t<n&&e[t]===s[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===s[r-i];i++);return _l=s.slice(t,1<i?1-i:void 0)}function Sl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ko(){return!0}function Ap(){return!1}function Vn(t){function e(n,i,s,r,o){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=r,this.target=o,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(r):r[l]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?ko:Ap,this.isPropagationStopped=Ap,this}return Ft(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ko)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ko)},persist:function(){},isPersistent:ko}),e}var ra={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kf=Vn(ra),xo=Ft({},ra,{view:0,detail:0}),qy=Vn(xo),Kc,Qc,va,wc=Ft({},xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==va&&(va&&t.type==="mousemove"?(Kc=t.screenX-va.screenX,Qc=t.screenY-va.screenY):Qc=Kc=0,va=t),Kc)},movementY:function(t){return"movementY"in t?t.movementY:Qc}}),Cp=Vn(wc),$y=Ft({},wc,{dataTransfer:0}),Yy=Vn($y),Ky=Ft({},xo,{relatedTarget:0}),Zc=Vn(Ky),Qy=Ft({},ra,{animationName:0,elapsedTime:0,pseudoElement:0}),Zy=Vn(Qy),Jy=Ft({},ra,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),e_=Vn(Jy),t_=Ft({},ra,{data:0}),Rp=Vn(t_),n_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},i_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},s_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function r_(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=s_[t])?!!e[t]:!1}function Qf(){return r_}var a_=Ft({},xo,{key:function(t){if(t.key){var e=n_[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Sl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?i_[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qf,charCode:function(t){return t.type==="keypress"?Sl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Sl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),o_=Vn(a_),l_=Ft({},wc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Np=Vn(l_),c_=Ft({},xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qf}),u_=Vn(c_),d_=Ft({},ra,{propertyName:0,elapsedTime:0,pseudoElement:0}),f_=Vn(d_),h_=Ft({},wc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),p_=Vn(h_),m_=[9,13,27,32],Zf=Ki&&"CompositionEvent"in window,Fa=null;Ki&&"documentMode"in document&&(Fa=document.documentMode);var g_=Ki&&"TextEvent"in window&&!Fa,y0=Ki&&(!Zf||Fa&&8<Fa&&11>=Fa),Pp=" ",Lp=!1;function _0(t,e){switch(t){case"keyup":return m_.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function S0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ar=!1;function x_(t,e){switch(t){case"compositionend":return S0(e);case"keypress":return e.which!==32?null:(Lp=!0,Pp);case"textInput":return t=e.data,t===Pp&&Lp?null:t;default:return null}}function v_(t,e){if(Ar)return t==="compositionend"||!Zf&&_0(t,e)?(t=v0(),_l=Yf=ms=null,Ar=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return y0&&e.locale!=="ko"?null:e.data;default:return null}}var y_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ip(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!y_[t.type]:e==="textarea"}function M0(t,e,n,i){Jg(i),e=Vl(e,"onChange"),0<e.length&&(n=new Kf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Oa=null,Qa=null;function __(t){I0(t,0)}function Tc(t){var e=Nr(t);if(Xg(e))return t}function S_(t,e){if(t==="change")return e}var E0=!1;if(Ki){var Jc;if(Ki){var eu="oninput"in document;if(!eu){var Dp=document.createElement("div");Dp.setAttribute("oninput","return;"),eu=typeof Dp.oninput=="function"}Jc=eu}else Jc=!1;E0=Jc&&(!document.documentMode||9<document.documentMode)}function kp(){Oa&&(Oa.detachEvent("onpropertychange",w0),Qa=Oa=null)}function w0(t){if(t.propertyName==="value"&&Tc(Qa)){var e=[];M0(e,Qa,t,Vf(t)),i0(__,e)}}function M_(t,e,n){t==="focusin"?(kp(),Oa=e,Qa=n,Oa.attachEvent("onpropertychange",w0)):t==="focusout"&&kp()}function E_(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Tc(Qa)}function w_(t,e){if(t==="click")return Tc(e)}function T_(t,e){if(t==="input"||t==="change")return Tc(e)}function b_(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var gi=typeof Object.is=="function"?Object.is:b_;function Za(t,e){if(gi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!$u.call(e,s)||!gi(t[s],e[s]))return!1}return!0}function Up(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Fp(t,e){var n=Up(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Up(n)}}function T0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?T0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function b0(){for(var t=window,e=Fl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Fl(t.document)}return e}function Jf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function A_(t){var e=b0(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&T0(n.ownerDocument.documentElement,n)){if(i!==null&&Jf(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,r=Math.min(i.start,s);i=i.end===void 0?r:Math.min(i.end,s),!t.extend&&r>i&&(s=i,i=r,r=s),s=Fp(n,r);var o=Fp(n,i);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),r>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var C_=Ki&&"documentMode"in document&&11>=document.documentMode,Cr=null,hd=null,za=null,pd=!1;function Op(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;pd||Cr==null||Cr!==Fl(i)||(i=Cr,"selectionStart"in i&&Jf(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),za&&Za(za,i)||(za=i,i=Vl(hd,"onSelect"),0<i.length&&(e=new Kf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Cr)))}function Uo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Rr={animationend:Uo("Animation","AnimationEnd"),animationiteration:Uo("Animation","AnimationIteration"),animationstart:Uo("Animation","AnimationStart"),transitionend:Uo("Transition","TransitionEnd")},tu={},A0={};Ki&&(A0=document.createElement("div").style,"AnimationEvent"in window||(delete Rr.animationend.animation,delete Rr.animationiteration.animation,delete Rr.animationstart.animation),"TransitionEvent"in window||delete Rr.transitionend.transition);function bc(t){if(tu[t])return tu[t];if(!Rr[t])return t;var e=Rr[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in A0)return tu[t]=e[n];return t}var C0=bc("animationend"),R0=bc("animationiteration"),N0=bc("animationstart"),P0=bc("transitionend"),L0=new Map,zp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ls(t,e){L0.set(t,e),ir(e,[t])}for(var nu=0;nu<zp.length;nu++){var iu=zp[nu],R_=iu.toLowerCase(),N_=iu[0].toUpperCase()+iu.slice(1);Ls(R_,"on"+N_)}Ls(C0,"onAnimationEnd");Ls(R0,"onAnimationIteration");Ls(N0,"onAnimationStart");Ls("dblclick","onDoubleClick");Ls("focusin","onFocus");Ls("focusout","onBlur");Ls(P0,"onTransitionEnd");Wr("onMouseEnter",["mouseout","mouseover"]);Wr("onMouseLeave",["mouseout","mouseover"]);Wr("onPointerEnter",["pointerout","pointerover"]);Wr("onPointerLeave",["pointerout","pointerover"]);ir("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ir("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ir("onBeforeInput",["compositionend","keypress","textInput","paste"]);ir("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ir("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ir("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var La="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),P_=new Set("cancel close invalid load scroll toggle".split(" ").concat(La));function Bp(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Ry(i,e,void 0,t),t.currentTarget=null}function I0(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],s=i.event;i=i.listeners;e:{var r=void 0;if(e)for(var o=i.length-1;0<=o;o--){var l=i[o],c=l.instance,u=l.currentTarget;if(l=l.listener,c!==r&&s.isPropagationStopped())break e;Bp(s,l,u),r=c}else for(o=0;o<i.length;o++){if(l=i[o],c=l.instance,u=l.currentTarget,l=l.listener,c!==r&&s.isPropagationStopped())break e;Bp(s,l,u),r=c}}}if(zl)throw t=cd,zl=!1,cd=null,t}function At(t,e){var n=e[yd];n===void 0&&(n=e[yd]=new Set);var i=t+"__bubble";n.has(i)||(D0(e,t,2,!1),n.add(i))}function su(t,e,n){var i=0;e&&(i|=4),D0(n,t,i,e)}var Fo="_reactListening"+Math.random().toString(36).slice(2);function Ja(t){if(!t[Fo]){t[Fo]=!0,jg.forEach(function(n){n!=="selectionchange"&&(P_.has(n)||su(n,!1,t),su(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Fo]||(e[Fo]=!0,su("selectionchange",!1,e))}}function D0(t,e,n,i){switch(x0(e)){case 1:var s=Wy;break;case 4:s=Xy;break;default:s=$f}n=s.bind(null,e,n,t),s=void 0,!ld||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),i?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function ru(t,e,n,i,s){var r=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var l=i.stateNode.containerInfo;if(l===s||l.nodeType===8&&l.parentNode===s)break;if(o===4)for(o=i.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===s||c.nodeType===8&&c.parentNode===s))return;o=o.return}for(;l!==null;){if(o=Gs(l),o===null)return;if(c=o.tag,c===5||c===6){i=r=o;continue e}l=l.parentNode}}i=i.return}i0(function(){var u=r,h=Vf(n),m=[];e:{var d=L0.get(t);if(d!==void 0){var p=Kf,y=t;switch(t){case"keypress":if(Sl(n)===0)break e;case"keydown":case"keyup":p=o_;break;case"focusin":y="focus",p=Zc;break;case"focusout":y="blur",p=Zc;break;case"beforeblur":case"afterblur":p=Zc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Cp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=Yy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=u_;break;case C0:case R0:case N0:p=Zy;break;case P0:p=f_;break;case"scroll":p=qy;break;case"wheel":p=p_;break;case"copy":case"cut":case"paste":p=e_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Np}var _=(e&4)!==0,x=!_&&t==="scroll",f=_?d!==null?d+"Capture":null:d;_=[];for(var g=u,M;g!==null;){M=g;var S=M.stateNode;if(M.tag===5&&S!==null&&(M=S,f!==null&&(S=qa(g,f),S!=null&&_.push(eo(g,S,M)))),x)break;g=g.return}0<_.length&&(d=new p(d,y,null,n,h),m.push({event:d,listeners:_}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==ad&&(y=n.relatedTarget||n.fromElement)&&(Gs(y)||y[Qi]))break e;if((p||d)&&(d=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,p?(y=n.relatedTarget||n.toElement,p=u,y=y?Gs(y):null,y!==null&&(x=sr(y),y!==x||y.tag!==5&&y.tag!==6)&&(y=null)):(p=null,y=u),p!==y)){if(_=Cp,S="onMouseLeave",f="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(_=Np,S="onPointerLeave",f="onPointerEnter",g="pointer"),x=p==null?d:Nr(p),M=y==null?d:Nr(y),d=new _(S,g+"leave",p,n,h),d.target=x,d.relatedTarget=M,S=null,Gs(h)===u&&(_=new _(f,g+"enter",y,n,h),_.target=M,_.relatedTarget=x,S=_),x=S,p&&y)t:{for(_=p,f=y,g=0,M=_;M;M=dr(M))g++;for(M=0,S=f;S;S=dr(S))M++;for(;0<g-M;)_=dr(_),g--;for(;0<M-g;)f=dr(f),M--;for(;g--;){if(_===f||f!==null&&_===f.alternate)break t;_=dr(_),f=dr(f)}_=null}else _=null;p!==null&&jp(m,d,p,_,!1),y!==null&&x!==null&&jp(m,x,y,_,!0)}}e:{if(d=u?Nr(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var b=S_;else if(Ip(d))if(E0)b=T_;else{b=E_;var C=M_}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(b=w_);if(b&&(b=b(t,u))){M0(m,b,n,h);break e}C&&C(t,d,u),t==="focusout"&&(C=d._wrapperState)&&C.controlled&&d.type==="number"&&td(d,"number",d.value)}switch(C=u?Nr(u):window,t){case"focusin":(Ip(C)||C.contentEditable==="true")&&(Cr=C,hd=u,za=null);break;case"focusout":za=hd=Cr=null;break;case"mousedown":pd=!0;break;case"contextmenu":case"mouseup":case"dragend":pd=!1,Op(m,n,h);break;case"selectionchange":if(C_)break;case"keydown":case"keyup":Op(m,n,h)}var v;if(Zf)e:{switch(t){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Ar?_0(t,n)&&(E="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(y0&&n.locale!=="ko"&&(Ar||E!=="onCompositionStart"?E==="onCompositionEnd"&&Ar&&(v=v0()):(ms=h,Yf="value"in ms?ms.value:ms.textContent,Ar=!0)),C=Vl(u,E),0<C.length&&(E=new Rp(E,t,null,n,h),m.push({event:E,listeners:C}),v?E.data=v:(v=S0(n),v!==null&&(E.data=v)))),(v=g_?x_(t,n):v_(t,n))&&(u=Vl(u,"onBeforeInput"),0<u.length&&(h=new Rp("onBeforeInput","beforeinput",null,n,h),m.push({event:h,listeners:u}),h.data=v))}I0(m,e)})}function eo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Vl(t,e){for(var n=e+"Capture",i=[];t!==null;){var s=t,r=s.stateNode;s.tag===5&&r!==null&&(s=r,r=qa(t,n),r!=null&&i.unshift(eo(t,r,s)),r=qa(t,e),r!=null&&i.push(eo(t,r,s))),t=t.return}return i}function dr(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function jp(t,e,n,i,s){for(var r=e._reactName,o=[];n!==null&&n!==i;){var l=n,c=l.alternate,u=l.stateNode;if(c!==null&&c===i)break;l.tag===5&&u!==null&&(l=u,s?(c=qa(n,r),c!=null&&o.unshift(eo(n,c,l))):s||(c=qa(n,r),c!=null&&o.push(eo(n,c,l)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var L_=/\r\n?/g,I_=/\u0000|\uFFFD/g;function Hp(t){return(typeof t=="string"?t:""+t).replace(L_,`
`).replace(I_,"")}function Oo(t,e,n){if(e=Hp(e),Hp(t)!==e&&n)throw Error(xe(425))}function Wl(){}var md=null,gd=null;function xd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var vd=typeof setTimeout=="function"?setTimeout:void 0,D_=typeof clearTimeout=="function"?clearTimeout:void 0,Gp=typeof Promise=="function"?Promise:void 0,k_=typeof queueMicrotask=="function"?queueMicrotask:typeof Gp<"u"?function(t){return Gp.resolve(null).then(t).catch(U_)}:vd;function U_(t){setTimeout(function(){throw t})}function au(t,e){var n=e,i=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(i===0){t.removeChild(s),Ka(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=s}while(n);Ka(e)}function Ms(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Vp(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var aa=Math.random().toString(36).slice(2),Ti="__reactFiber$"+aa,to="__reactProps$"+aa,Qi="__reactContainer$"+aa,yd="__reactEvents$"+aa,F_="__reactListeners$"+aa,O_="__reactHandles$"+aa;function Gs(t){var e=t[Ti];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Qi]||n[Ti]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Vp(t);t!==null;){if(n=t[Ti])return n;t=Vp(t)}return e}t=n,n=t.parentNode}return null}function vo(t){return t=t[Ti]||t[Qi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Nr(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(xe(33))}function Ac(t){return t[to]||null}var _d=[],Pr=-1;function Is(t){return{current:t}}function Ct(t){0>Pr||(t.current=_d[Pr],_d[Pr]=null,Pr--)}function wt(t,e){Pr++,_d[Pr]=t.current,t.current=e}var Cs={},vn=Is(Cs),Nn=Is(!1),Ys=Cs;function Xr(t,e){var n=t.type.contextTypes;if(!n)return Cs;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var s={},r;for(r in n)s[r]=e[r];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function Pn(t){return t=t.childContextTypes,t!=null}function Xl(){Ct(Nn),Ct(vn)}function Wp(t,e,n){if(vn.current!==Cs)throw Error(xe(168));wt(vn,e),wt(Nn,n)}function k0(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var s in i)if(!(s in e))throw Error(xe(108,My(t)||"Unknown",s));return Ft({},n,i)}function ql(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Cs,Ys=vn.current,wt(vn,t),wt(Nn,Nn.current),!0}function Xp(t,e,n){var i=t.stateNode;if(!i)throw Error(xe(169));n?(t=k0(t,e,Ys),i.__reactInternalMemoizedMergedChildContext=t,Ct(Nn),Ct(vn),wt(vn,t)):Ct(Nn),wt(Nn,n)}var Gi=null,Cc=!1,ou=!1;function U0(t){Gi===null?Gi=[t]:Gi.push(t)}function z_(t){Cc=!0,U0(t)}function Ds(){if(!ou&&Gi!==null){ou=!0;var t=0,e=_t;try{var n=Gi;for(_t=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Gi=null,Cc=!1}catch(s){throw Gi!==null&&(Gi=Gi.slice(t+1)),o0(Wf,Ds),s}finally{_t=e,ou=!1}}return null}var Lr=[],Ir=0,$l=null,Yl=0,Yn=[],Kn=0,Ks=null,Vi=1,Wi="";function js(t,e){Lr[Ir++]=Yl,Lr[Ir++]=$l,$l=t,Yl=e}function F0(t,e,n){Yn[Kn++]=Vi,Yn[Kn++]=Wi,Yn[Kn++]=Ks,Ks=t;var i=Vi;t=Wi;var s=32-pi(i)-1;i&=~(1<<s),n+=1;var r=32-pi(e)+s;if(30<r){var o=s-s%5;r=(i&(1<<o)-1).toString(32),i>>=o,s-=o,Vi=1<<32-pi(e)+s|n<<s|i,Wi=r+t}else Vi=1<<r|n<<s|i,Wi=t}function eh(t){t.return!==null&&(js(t,1),F0(t,1,0))}function th(t){for(;t===$l;)$l=Lr[--Ir],Lr[Ir]=null,Yl=Lr[--Ir],Lr[Ir]=null;for(;t===Ks;)Ks=Yn[--Kn],Yn[Kn]=null,Wi=Yn[--Kn],Yn[Kn]=null,Vi=Yn[--Kn],Yn[Kn]=null}var jn=null,Bn=null,Nt=!1,ui=null;function O0(t,e){var n=Qn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function qp(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,jn=t,Bn=Ms(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,jn=t,Bn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Ks!==null?{id:Vi,overflow:Wi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Qn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,jn=t,Bn=null,!0):!1;default:return!1}}function Sd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Md(t){if(Nt){var e=Bn;if(e){var n=e;if(!qp(t,e)){if(Sd(t))throw Error(xe(418));e=Ms(n.nextSibling);var i=jn;e&&qp(t,e)?O0(i,n):(t.flags=t.flags&-4097|2,Nt=!1,jn=t)}}else{if(Sd(t))throw Error(xe(418));t.flags=t.flags&-4097|2,Nt=!1,jn=t}}}function $p(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;jn=t}function zo(t){if(t!==jn)return!1;if(!Nt)return $p(t),Nt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!xd(t.type,t.memoizedProps)),e&&(e=Bn)){if(Sd(t))throw z0(),Error(xe(418));for(;e;)O0(t,e),e=Ms(e.nextSibling)}if($p(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(xe(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Bn=Ms(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Bn=null}}else Bn=jn?Ms(t.stateNode.nextSibling):null;return!0}function z0(){for(var t=Bn;t;)t=Ms(t.nextSibling)}function qr(){Bn=jn=null,Nt=!1}function nh(t){ui===null?ui=[t]:ui.push(t)}var B_=es.ReactCurrentBatchConfig;function ya(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(xe(309));var i=n.stateNode}if(!i)throw Error(xe(147,t));var s=i,r=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===r?e.ref:(e=function(o){var l=s.refs;o===null?delete l[r]:l[r]=o},e._stringRef=r,e)}if(typeof t!="string")throw Error(xe(284));if(!n._owner)throw Error(xe(290,t))}return t}function Bo(t,e){throw t=Object.prototype.toString.call(e),Error(xe(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Yp(t){var e=t._init;return e(t._payload)}function B0(t){function e(f,g){if(t){var M=f.deletions;M===null?(f.deletions=[g],f.flags|=16):M.push(g)}}function n(f,g){if(!t)return null;for(;g!==null;)e(f,g),g=g.sibling;return null}function i(f,g){for(f=new Map;g!==null;)g.key!==null?f.set(g.key,g):f.set(g.index,g),g=g.sibling;return f}function s(f,g){return f=bs(f,g),f.index=0,f.sibling=null,f}function r(f,g,M){return f.index=M,t?(M=f.alternate,M!==null?(M=M.index,M<g?(f.flags|=2,g):M):(f.flags|=2,g)):(f.flags|=1048576,g)}function o(f){return t&&f.alternate===null&&(f.flags|=2),f}function l(f,g,M,S){return g===null||g.tag!==6?(g=pu(M,f.mode,S),g.return=f,g):(g=s(g,M),g.return=f,g)}function c(f,g,M,S){var b=M.type;return b===br?h(f,g,M.props.children,S,M.key):g!==null&&(g.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===cs&&Yp(b)===g.type)?(S=s(g,M.props),S.ref=ya(f,g,M),S.return=f,S):(S=Cl(M.type,M.key,M.props,null,f.mode,S),S.ref=ya(f,g,M),S.return=f,S)}function u(f,g,M,S){return g===null||g.tag!==4||g.stateNode.containerInfo!==M.containerInfo||g.stateNode.implementation!==M.implementation?(g=mu(M,f.mode,S),g.return=f,g):(g=s(g,M.children||[]),g.return=f,g)}function h(f,g,M,S,b){return g===null||g.tag!==7?(g=qs(M,f.mode,S,b),g.return=f,g):(g=s(g,M),g.return=f,g)}function m(f,g,M){if(typeof g=="string"&&g!==""||typeof g=="number")return g=pu(""+g,f.mode,M),g.return=f,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ro:return M=Cl(g.type,g.key,g.props,null,f.mode,M),M.ref=ya(f,null,g),M.return=f,M;case Tr:return g=mu(g,f.mode,M),g.return=f,g;case cs:var S=g._init;return m(f,S(g._payload),M)}if(Na(g)||pa(g))return g=qs(g,f.mode,M,null),g.return=f,g;Bo(f,g)}return null}function d(f,g,M,S){var b=g!==null?g.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return b!==null?null:l(f,g,""+M,S);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Ro:return M.key===b?c(f,g,M,S):null;case Tr:return M.key===b?u(f,g,M,S):null;case cs:return b=M._init,d(f,g,b(M._payload),S)}if(Na(M)||pa(M))return b!==null?null:h(f,g,M,S,null);Bo(f,M)}return null}function p(f,g,M,S,b){if(typeof S=="string"&&S!==""||typeof S=="number")return f=f.get(M)||null,l(g,f,""+S,b);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Ro:return f=f.get(S.key===null?M:S.key)||null,c(g,f,S,b);case Tr:return f=f.get(S.key===null?M:S.key)||null,u(g,f,S,b);case cs:var C=S._init;return p(f,g,M,C(S._payload),b)}if(Na(S)||pa(S))return f=f.get(M)||null,h(g,f,S,b,null);Bo(g,S)}return null}function y(f,g,M,S){for(var b=null,C=null,v=g,E=g=0,N=null;v!==null&&E<M.length;E++){v.index>E?(N=v,v=null):N=v.sibling;var R=d(f,v,M[E],S);if(R===null){v===null&&(v=N);break}t&&v&&R.alternate===null&&e(f,v),g=r(R,g,E),C===null?b=R:C.sibling=R,C=R,v=N}if(E===M.length)return n(f,v),Nt&&js(f,E),b;if(v===null){for(;E<M.length;E++)v=m(f,M[E],S),v!==null&&(g=r(v,g,E),C===null?b=v:C.sibling=v,C=v);return Nt&&js(f,E),b}for(v=i(f,v);E<M.length;E++)N=p(v,f,E,M[E],S),N!==null&&(t&&N.alternate!==null&&v.delete(N.key===null?E:N.key),g=r(N,g,E),C===null?b=N:C.sibling=N,C=N);return t&&v.forEach(function(L){return e(f,L)}),Nt&&js(f,E),b}function _(f,g,M,S){var b=pa(M);if(typeof b!="function")throw Error(xe(150));if(M=b.call(M),M==null)throw Error(xe(151));for(var C=b=null,v=g,E=g=0,N=null,R=M.next();v!==null&&!R.done;E++,R=M.next()){v.index>E?(N=v,v=null):N=v.sibling;var L=d(f,v,R.value,S);if(L===null){v===null&&(v=N);break}t&&v&&L.alternate===null&&e(f,v),g=r(L,g,E),C===null?b=L:C.sibling=L,C=L,v=N}if(R.done)return n(f,v),Nt&&js(f,E),b;if(v===null){for(;!R.done;E++,R=M.next())R=m(f,R.value,S),R!==null&&(g=r(R,g,E),C===null?b=R:C.sibling=R,C=R);return Nt&&js(f,E),b}for(v=i(f,v);!R.done;E++,R=M.next())R=p(v,f,E,R.value,S),R!==null&&(t&&R.alternate!==null&&v.delete(R.key===null?E:R.key),g=r(R,g,E),C===null?b=R:C.sibling=R,C=R);return t&&v.forEach(function(k){return e(f,k)}),Nt&&js(f,E),b}function x(f,g,M,S){if(typeof M=="object"&&M!==null&&M.type===br&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case Ro:e:{for(var b=M.key,C=g;C!==null;){if(C.key===b){if(b=M.type,b===br){if(C.tag===7){n(f,C.sibling),g=s(C,M.props.children),g.return=f,f=g;break e}}else if(C.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===cs&&Yp(b)===C.type){n(f,C.sibling),g=s(C,M.props),g.ref=ya(f,C,M),g.return=f,f=g;break e}n(f,C);break}else e(f,C);C=C.sibling}M.type===br?(g=qs(M.props.children,f.mode,S,M.key),g.return=f,f=g):(S=Cl(M.type,M.key,M.props,null,f.mode,S),S.ref=ya(f,g,M),S.return=f,f=S)}return o(f);case Tr:e:{for(C=M.key;g!==null;){if(g.key===C)if(g.tag===4&&g.stateNode.containerInfo===M.containerInfo&&g.stateNode.implementation===M.implementation){n(f,g.sibling),g=s(g,M.children||[]),g.return=f,f=g;break e}else{n(f,g);break}else e(f,g);g=g.sibling}g=mu(M,f.mode,S),g.return=f,f=g}return o(f);case cs:return C=M._init,x(f,g,C(M._payload),S)}if(Na(M))return y(f,g,M,S);if(pa(M))return _(f,g,M,S);Bo(f,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,g!==null&&g.tag===6?(n(f,g.sibling),g=s(g,M),g.return=f,f=g):(n(f,g),g=pu(M,f.mode,S),g.return=f,f=g),o(f)):n(f,g)}return x}var $r=B0(!0),j0=B0(!1),Kl=Is(null),Ql=null,Dr=null,ih=null;function sh(){ih=Dr=Ql=null}function rh(t){var e=Kl.current;Ct(Kl),t._currentValue=e}function Ed(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function jr(t,e){Ql=t,ih=Dr=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Cn=!0),t.firstContext=null)}function Jn(t){var e=t._currentValue;if(ih!==t)if(t={context:t,memoizedValue:e,next:null},Dr===null){if(Ql===null)throw Error(xe(308));Dr=t,Ql.dependencies={lanes:0,firstContext:t}}else Dr=Dr.next=t;return e}var Vs=null;function ah(t){Vs===null?Vs=[t]:Vs.push(t)}function H0(t,e,n,i){var s=e.interleaved;return s===null?(n.next=n,ah(e)):(n.next=s.next,s.next=n),e.interleaved=n,Zi(t,i)}function Zi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var us=!1;function oh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function G0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function qi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Es(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ft&2){var s=i.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),i.pending=e,Zi(t,n)}return s=i.interleaved,s===null?(e.next=e,ah(i)):(e.next=s.next,s.next=e),i.interleaved=e,Zi(t,n)}function Ml(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Xf(t,n)}}function Kp(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};r===null?s=r=o:r=r.next=o,n=n.next}while(n!==null);r===null?s=r=e:r=r.next=e}else s=r=e;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:r,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Zl(t,e,n,i){var s=t.updateQueue;us=!1;var r=s.firstBaseUpdate,o=s.lastBaseUpdate,l=s.shared.pending;if(l!==null){s.shared.pending=null;var c=l,u=c.next;c.next=null,o===null?r=u:o.next=u,o=c;var h=t.alternate;h!==null&&(h=h.updateQueue,l=h.lastBaseUpdate,l!==o&&(l===null?h.firstBaseUpdate=u:l.next=u,h.lastBaseUpdate=c))}if(r!==null){var m=s.baseState;o=0,h=u=c=null,l=r;do{var d=l.lane,p=l.eventTime;if((i&d)===d){h!==null&&(h=h.next={eventTime:p,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var y=t,_=l;switch(d=e,p=n,_.tag){case 1:if(y=_.payload,typeof y=="function"){m=y.call(p,m,d);break e}m=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=_.payload,d=typeof y=="function"?y.call(p,m,d):y,d==null)break e;m=Ft({},m,d);break e;case 2:us=!0}}l.callback!==null&&l.lane!==0&&(t.flags|=64,d=s.effects,d===null?s.effects=[l]:d.push(l))}else p={eventTime:p,lane:d,tag:l.tag,payload:l.payload,callback:l.callback,next:null},h===null?(u=h=p,c=m):h=h.next=p,o|=d;if(l=l.next,l===null){if(l=s.shared.pending,l===null)break;d=l,l=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);if(h===null&&(c=m),s.baseState=c,s.firstBaseUpdate=u,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else r===null&&(s.shared.lanes=0);Zs|=o,t.lanes=o,t.memoizedState=m}}function Qp(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],s=i.callback;if(s!==null){if(i.callback=null,i=n,typeof s!="function")throw Error(xe(191,s));s.call(i)}}}var yo={},Ri=Is(yo),no=Is(yo),io=Is(yo);function Ws(t){if(t===yo)throw Error(xe(174));return t}function lh(t,e){switch(wt(io,e),wt(no,t),wt(Ri,yo),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:id(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=id(e,t)}Ct(Ri),wt(Ri,e)}function Yr(){Ct(Ri),Ct(no),Ct(io)}function V0(t){Ws(io.current);var e=Ws(Ri.current),n=id(e,t.type);e!==n&&(wt(no,t),wt(Ri,n))}function ch(t){no.current===t&&(Ct(Ri),Ct(no))}var Dt=Is(0);function Jl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var lu=[];function uh(){for(var t=0;t<lu.length;t++)lu[t]._workInProgressVersionPrimary=null;lu.length=0}var El=es.ReactCurrentDispatcher,cu=es.ReactCurrentBatchConfig,Qs=0,Ut=null,Yt=null,nn=null,ec=!1,Ba=!1,so=0,j_=0;function fn(){throw Error(xe(321))}function dh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!gi(t[n],e[n]))return!1;return!0}function fh(t,e,n,i,s,r){if(Qs=r,Ut=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,El.current=t===null||t.memoizedState===null?W_:X_,t=n(i,s),Ba){r=0;do{if(Ba=!1,so=0,25<=r)throw Error(xe(301));r+=1,nn=Yt=null,e.updateQueue=null,El.current=q_,t=n(i,s)}while(Ba)}if(El.current=tc,e=Yt!==null&&Yt.next!==null,Qs=0,nn=Yt=Ut=null,ec=!1,e)throw Error(xe(300));return t}function hh(){var t=so!==0;return so=0,t}function Ei(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?Ut.memoizedState=nn=t:nn=nn.next=t,nn}function ei(){if(Yt===null){var t=Ut.alternate;t=t!==null?t.memoizedState:null}else t=Yt.next;var e=nn===null?Ut.memoizedState:nn.next;if(e!==null)nn=e,Yt=t;else{if(t===null)throw Error(xe(310));Yt=t,t={memoizedState:Yt.memoizedState,baseState:Yt.baseState,baseQueue:Yt.baseQueue,queue:Yt.queue,next:null},nn===null?Ut.memoizedState=nn=t:nn=nn.next=t}return nn}function ro(t,e){return typeof e=="function"?e(t):e}function uu(t){var e=ei(),n=e.queue;if(n===null)throw Error(xe(311));n.lastRenderedReducer=t;var i=Yt,s=i.baseQueue,r=n.pending;if(r!==null){if(s!==null){var o=s.next;s.next=r.next,r.next=o}i.baseQueue=s=r,n.pending=null}if(s!==null){r=s.next,i=i.baseState;var l=o=null,c=null,u=r;do{var h=u.lane;if((Qs&h)===h)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var m={lane:h,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(l=c=m,o=i):c=c.next=m,Ut.lanes|=h,Zs|=h}u=u.next}while(u!==null&&u!==r);c===null?o=i:c.next=l,gi(i,e.memoizedState)||(Cn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=c,n.lastRenderedState=i}if(t=n.interleaved,t!==null){s=t;do r=s.lane,Ut.lanes|=r,Zs|=r,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function du(t){var e=ei(),n=e.queue;if(n===null)throw Error(xe(311));n.lastRenderedReducer=t;var i=n.dispatch,s=n.pending,r=e.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do r=t(r,o.action),o=o.next;while(o!==s);gi(r,e.memoizedState)||(Cn=!0),e.memoizedState=r,e.baseQueue===null&&(e.baseState=r),n.lastRenderedState=r}return[r,i]}function W0(){}function X0(t,e){var n=Ut,i=ei(),s=e(),r=!gi(i.memoizedState,s);if(r&&(i.memoizedState=s,Cn=!0),i=i.queue,ph(Y0.bind(null,n,i,t),[t]),i.getSnapshot!==e||r||nn!==null&&nn.memoizedState.tag&1){if(n.flags|=2048,ao(9,$0.bind(null,n,i,s,e),void 0,null),sn===null)throw Error(xe(349));Qs&30||q0(n,e,s)}return s}function q0(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function $0(t,e,n,i){e.value=n,e.getSnapshot=i,K0(e)&&Q0(t)}function Y0(t,e,n){return n(function(){K0(e)&&Q0(t)})}function K0(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!gi(t,n)}catch{return!0}}function Q0(t){var e=Zi(t,1);e!==null&&mi(e,t,1,-1)}function Zp(t){var e=Ei();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ro,lastRenderedState:t},e.queue=t,t=t.dispatch=V_.bind(null,Ut,t),[e.memoizedState,t]}function ao(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Z0(){return ei().memoizedState}function wl(t,e,n,i){var s=Ei();Ut.flags|=t,s.memoizedState=ao(1|e,n,void 0,i===void 0?null:i)}function Rc(t,e,n,i){var s=ei();i=i===void 0?null:i;var r=void 0;if(Yt!==null){var o=Yt.memoizedState;if(r=o.destroy,i!==null&&dh(i,o.deps)){s.memoizedState=ao(e,n,r,i);return}}Ut.flags|=t,s.memoizedState=ao(1|e,n,r,i)}function Jp(t,e){return wl(8390656,8,t,e)}function ph(t,e){return Rc(2048,8,t,e)}function J0(t,e){return Rc(4,2,t,e)}function ex(t,e){return Rc(4,4,t,e)}function tx(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function nx(t,e,n){return n=n!=null?n.concat([t]):null,Rc(4,4,tx.bind(null,e,t),n)}function mh(){}function ix(t,e){var n=ei();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&dh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function sx(t,e){var n=ei();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&dh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function rx(t,e,n){return Qs&21?(gi(n,e)||(n=u0(),Ut.lanes|=n,Zs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Cn=!0),t.memoizedState=n)}function H_(t,e){var n=_t;_t=n!==0&&4>n?n:4,t(!0);var i=cu.transition;cu.transition={};try{t(!1),e()}finally{_t=n,cu.transition=i}}function ax(){return ei().memoizedState}function G_(t,e,n){var i=Ts(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},ox(t))lx(e,n);else if(n=H0(t,e,n,i),n!==null){var s=Mn();mi(n,t,i,s),cx(n,e,i)}}function V_(t,e,n){var i=Ts(t),s={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(ox(t))lx(e,s);else{var r=t.alternate;if(t.lanes===0&&(r===null||r.lanes===0)&&(r=e.lastRenderedReducer,r!==null))try{var o=e.lastRenderedState,l=r(o,n);if(s.hasEagerState=!0,s.eagerState=l,gi(l,o)){var c=e.interleaved;c===null?(s.next=s,ah(e)):(s.next=c.next,c.next=s),e.interleaved=s;return}}catch{}finally{}n=H0(t,e,s,i),n!==null&&(s=Mn(),mi(n,t,i,s),cx(n,e,i))}}function ox(t){var e=t.alternate;return t===Ut||e!==null&&e===Ut}function lx(t,e){Ba=ec=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function cx(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Xf(t,n)}}var tc={readContext:Jn,useCallback:fn,useContext:fn,useEffect:fn,useImperativeHandle:fn,useInsertionEffect:fn,useLayoutEffect:fn,useMemo:fn,useReducer:fn,useRef:fn,useState:fn,useDebugValue:fn,useDeferredValue:fn,useTransition:fn,useMutableSource:fn,useSyncExternalStore:fn,useId:fn,unstable_isNewReconciler:!1},W_={readContext:Jn,useCallback:function(t,e){return Ei().memoizedState=[t,e===void 0?null:e],t},useContext:Jn,useEffect:Jp,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,wl(4194308,4,tx.bind(null,e,t),n)},useLayoutEffect:function(t,e){return wl(4194308,4,t,e)},useInsertionEffect:function(t,e){return wl(4,2,t,e)},useMemo:function(t,e){var n=Ei();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Ei();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=G_.bind(null,Ut,t),[i.memoizedState,t]},useRef:function(t){var e=Ei();return t={current:t},e.memoizedState=t},useState:Zp,useDebugValue:mh,useDeferredValue:function(t){return Ei().memoizedState=t},useTransition:function(){var t=Zp(!1),e=t[0];return t=H_.bind(null,t[1]),Ei().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ut,s=Ei();if(Nt){if(n===void 0)throw Error(xe(407));n=n()}else{if(n=e(),sn===null)throw Error(xe(349));Qs&30||q0(i,e,n)}s.memoizedState=n;var r={value:n,getSnapshot:e};return s.queue=r,Jp(Y0.bind(null,i,r,t),[t]),i.flags|=2048,ao(9,$0.bind(null,i,r,n,e),void 0,null),n},useId:function(){var t=Ei(),e=sn.identifierPrefix;if(Nt){var n=Wi,i=Vi;n=(i&~(1<<32-pi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=so++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=j_++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},X_={readContext:Jn,useCallback:ix,useContext:Jn,useEffect:ph,useImperativeHandle:nx,useInsertionEffect:J0,useLayoutEffect:ex,useMemo:sx,useReducer:uu,useRef:Z0,useState:function(){return uu(ro)},useDebugValue:mh,useDeferredValue:function(t){var e=ei();return rx(e,Yt.memoizedState,t)},useTransition:function(){var t=uu(ro)[0],e=ei().memoizedState;return[t,e]},useMutableSource:W0,useSyncExternalStore:X0,useId:ax,unstable_isNewReconciler:!1},q_={readContext:Jn,useCallback:ix,useContext:Jn,useEffect:ph,useImperativeHandle:nx,useInsertionEffect:J0,useLayoutEffect:ex,useMemo:sx,useReducer:du,useRef:Z0,useState:function(){return du(ro)},useDebugValue:mh,useDeferredValue:function(t){var e=ei();return Yt===null?e.memoizedState=t:rx(e,Yt.memoizedState,t)},useTransition:function(){var t=du(ro)[0],e=ei().memoizedState;return[t,e]},useMutableSource:W0,useSyncExternalStore:X0,useId:ax,unstable_isNewReconciler:!1};function oi(t,e){if(t&&t.defaultProps){e=Ft({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function wd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ft({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Nc={isMounted:function(t){return(t=t._reactInternals)?sr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Mn(),s=Ts(t),r=qi(i,s);r.payload=e,n!=null&&(r.callback=n),e=Es(t,r,s),e!==null&&(mi(e,t,s,i),Ml(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Mn(),s=Ts(t),r=qi(i,s);r.tag=1,r.payload=e,n!=null&&(r.callback=n),e=Es(t,r,s),e!==null&&(mi(e,t,s,i),Ml(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Mn(),i=Ts(t),s=qi(n,i);s.tag=2,e!=null&&(s.callback=e),e=Es(t,s,i),e!==null&&(mi(e,t,i,n),Ml(e,t,i))}};function em(t,e,n,i,s,r,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,r,o):e.prototype&&e.prototype.isPureReactComponent?!Za(n,i)||!Za(s,r):!0}function ux(t,e,n){var i=!1,s=Cs,r=e.contextType;return typeof r=="object"&&r!==null?r=Jn(r):(s=Pn(e)?Ys:vn.current,i=e.contextTypes,r=(i=i!=null)?Xr(t,s):Cs),e=new e(n,r),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Nc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=r),e}function tm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Nc.enqueueReplaceState(e,e.state,null)}function Td(t,e,n,i){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},oh(t);var r=e.contextType;typeof r=="object"&&r!==null?s.context=Jn(r):(r=Pn(e)?Ys:vn.current,s.context=Xr(t,r)),s.state=t.memoizedState,r=e.getDerivedStateFromProps,typeof r=="function"&&(wd(t,e,r,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Nc.enqueueReplaceState(s,s.state,null),Zl(t,n,s,i),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function Kr(t,e){try{var n="",i=e;do n+=Sy(i),i=i.return;while(i);var s=n}catch(r){s=`
Error generating stack: `+r.message+`
`+r.stack}return{value:t,source:e,stack:s,digest:null}}function fu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function bd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var $_=typeof WeakMap=="function"?WeakMap:Map;function dx(t,e,n){n=qi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){ic||(ic=!0,Ud=i),bd(t,e)},n}function fx(t,e,n){n=qi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var s=e.value;n.payload=function(){return i(s)},n.callback=function(){bd(t,e)}}var r=t.stateNode;return r!==null&&typeof r.componentDidCatch=="function"&&(n.callback=function(){bd(t,e),typeof i!="function"&&(ws===null?ws=new Set([this]):ws.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function nm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new $_;var s=new Set;i.set(e,s)}else s=i.get(e),s===void 0&&(s=new Set,i.set(e,s));s.has(n)||(s.add(n),t=l1.bind(null,t,e,n),e.then(t,t))}function im(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function sm(t,e,n,i,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=qi(-1,1),e.tag=2,Es(n,e,1))),n.lanes|=1),t)}var Y_=es.ReactCurrentOwner,Cn=!1;function Sn(t,e,n,i){e.child=t===null?j0(e,null,n,i):$r(e,t.child,n,i)}function rm(t,e,n,i,s){n=n.render;var r=e.ref;return jr(e,s),i=fh(t,e,n,i,r,s),n=hh(),t!==null&&!Cn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Ji(t,e,s)):(Nt&&n&&eh(e),e.flags|=1,Sn(t,e,i,s),e.child)}function am(t,e,n,i,s){if(t===null){var r=n.type;return typeof r=="function"&&!Eh(r)&&r.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=r,hx(t,e,r,i,s)):(t=Cl(n.type,null,i,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(r=t.child,!(t.lanes&s)){var o=r.memoizedProps;if(n=n.compare,n=n!==null?n:Za,n(o,i)&&t.ref===e.ref)return Ji(t,e,s)}return e.flags|=1,t=bs(r,i),t.ref=e.ref,t.return=e,e.child=t}function hx(t,e,n,i,s){if(t!==null){var r=t.memoizedProps;if(Za(r,i)&&t.ref===e.ref)if(Cn=!1,e.pendingProps=i=r,(t.lanes&s)!==0)t.flags&131072&&(Cn=!0);else return e.lanes=t.lanes,Ji(t,e,s)}return Ad(t,e,n,i,s)}function px(t,e,n){var i=e.pendingProps,s=i.children,r=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},wt(Ur,Un),Un|=n;else{if(!(n&1073741824))return t=r!==null?r.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,wt(Ur,Un),Un|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=r!==null?r.baseLanes:n,wt(Ur,Un),Un|=i}else r!==null?(i=r.baseLanes|n,e.memoizedState=null):i=n,wt(Ur,Un),Un|=i;return Sn(t,e,s,n),e.child}function mx(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Ad(t,e,n,i,s){var r=Pn(n)?Ys:vn.current;return r=Xr(e,r),jr(e,s),n=fh(t,e,n,i,r,s),i=hh(),t!==null&&!Cn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Ji(t,e,s)):(Nt&&i&&eh(e),e.flags|=1,Sn(t,e,n,s),e.child)}function om(t,e,n,i,s){if(Pn(n)){var r=!0;ql(e)}else r=!1;if(jr(e,s),e.stateNode===null)Tl(t,e),ux(e,n,i),Td(e,n,i,s),i=!0;else if(t===null){var o=e.stateNode,l=e.memoizedProps;o.props=l;var c=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=Jn(u):(u=Pn(n)?Ys:vn.current,u=Xr(e,u));var h=n.getDerivedStateFromProps,m=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";m||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==i||c!==u)&&tm(e,o,i,u),us=!1;var d=e.memoizedState;o.state=d,Zl(e,i,o,s),c=e.memoizedState,l!==i||d!==c||Nn.current||us?(typeof h=="function"&&(wd(e,n,h,i),c=e.memoizedState),(l=us||em(e,n,l,i,d,c,u))?(m||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),o.props=i,o.state=c,o.context=u,i=l):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,G0(t,e),l=e.memoizedProps,u=e.type===e.elementType?l:oi(e.type,l),o.props=u,m=e.pendingProps,d=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=Jn(c):(c=Pn(n)?Ys:vn.current,c=Xr(e,c));var p=n.getDerivedStateFromProps;(h=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==m||d!==c)&&tm(e,o,i,c),us=!1,d=e.memoizedState,o.state=d,Zl(e,i,o,s);var y=e.memoizedState;l!==m||d!==y||Nn.current||us?(typeof p=="function"&&(wd(e,n,p,i),y=e.memoizedState),(u=us||em(e,n,u,i,d,y,c)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,y,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,y,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=y),o.props=i,o.state=y,o.context=c,i=u):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return Cd(t,e,n,i,r,s)}function Cd(t,e,n,i,s,r){mx(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return s&&Xp(e,n,!1),Ji(t,e,r);i=e.stateNode,Y_.current=e;var l=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=$r(e,t.child,null,r),e.child=$r(e,null,l,r)):Sn(t,e,l,r),e.memoizedState=i.state,s&&Xp(e,n,!0),e.child}function gx(t){var e=t.stateNode;e.pendingContext?Wp(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Wp(t,e.context,!1),lh(t,e.containerInfo)}function lm(t,e,n,i,s){return qr(),nh(s),e.flags|=256,Sn(t,e,n,i),e.child}var Rd={dehydrated:null,treeContext:null,retryLane:0};function Nd(t){return{baseLanes:t,cachePool:null,transitions:null}}function xx(t,e,n){var i=e.pendingProps,s=Dt.current,r=!1,o=(e.flags&128)!==0,l;if((l=o)||(l=t!==null&&t.memoizedState===null?!1:(s&2)!==0),l?(r=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),wt(Dt,s&1),t===null)return Md(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,r?(i=e.mode,r=e.child,o={mode:"hidden",children:o},!(i&1)&&r!==null?(r.childLanes=0,r.pendingProps=o):r=Ic(o,i,0,null),t=qs(t,i,n,null),r.return=e,t.return=e,r.sibling=t,e.child=r,e.child.memoizedState=Nd(n),e.memoizedState=Rd,t):gh(e,o));if(s=t.memoizedState,s!==null&&(l=s.dehydrated,l!==null))return K_(t,e,o,i,l,s,n);if(r){r=i.fallback,o=e.mode,s=t.child,l=s.sibling;var c={mode:"hidden",children:i.children};return!(o&1)&&e.child!==s?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=bs(s,c),i.subtreeFlags=s.subtreeFlags&14680064),l!==null?r=bs(l,r):(r=qs(r,o,n,null),r.flags|=2),r.return=e,i.return=e,i.sibling=r,e.child=i,i=r,r=e.child,o=t.child.memoizedState,o=o===null?Nd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},r.memoizedState=o,r.childLanes=t.childLanes&~n,e.memoizedState=Rd,i}return r=t.child,t=r.sibling,i=bs(r,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function gh(t,e){return e=Ic({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function jo(t,e,n,i){return i!==null&&nh(i),$r(e,t.child,null,n),t=gh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function K_(t,e,n,i,s,r,o){if(n)return e.flags&256?(e.flags&=-257,i=fu(Error(xe(422))),jo(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(r=i.fallback,s=e.mode,i=Ic({mode:"visible",children:i.children},s,0,null),r=qs(r,s,o,null),r.flags|=2,i.return=e,r.return=e,i.sibling=r,e.child=i,e.mode&1&&$r(e,t.child,null,o),e.child.memoizedState=Nd(o),e.memoizedState=Rd,r);if(!(e.mode&1))return jo(t,e,o,null);if(s.data==="$!"){if(i=s.nextSibling&&s.nextSibling.dataset,i)var l=i.dgst;return i=l,r=Error(xe(419)),i=fu(r,i,void 0),jo(t,e,o,i)}if(l=(o&t.childLanes)!==0,Cn||l){if(i=sn,i!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(i.suspendedLanes|o)?0:s,s!==0&&s!==r.retryLane&&(r.retryLane=s,Zi(t,s),mi(i,t,s,-1))}return Mh(),i=fu(Error(xe(421))),jo(t,e,o,i)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=c1.bind(null,t),s._reactRetry=e,null):(t=r.treeContext,Bn=Ms(s.nextSibling),jn=e,Nt=!0,ui=null,t!==null&&(Yn[Kn++]=Vi,Yn[Kn++]=Wi,Yn[Kn++]=Ks,Vi=t.id,Wi=t.overflow,Ks=e),e=gh(e,i.children),e.flags|=4096,e)}function cm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Ed(t.return,e,n)}function hu(t,e,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s)}function vx(t,e,n){var i=e.pendingProps,s=i.revealOrder,r=i.tail;if(Sn(t,e,i.children,n),i=Dt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&cm(t,n,e);else if(t.tag===19)cm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(wt(Dt,i),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&Jl(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),hu(e,!1,s,n,r);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&Jl(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}hu(e,!0,n,null,r);break;case"together":hu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Tl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ji(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Zs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(xe(153));if(e.child!==null){for(t=e.child,n=bs(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=bs(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Q_(t,e,n){switch(e.tag){case 3:gx(e),qr();break;case 5:V0(e);break;case 1:Pn(e.type)&&ql(e);break;case 4:lh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,s=e.memoizedProps.value;wt(Kl,i._currentValue),i._currentValue=s;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(wt(Dt,Dt.current&1),e.flags|=128,null):n&e.child.childLanes?xx(t,e,n):(wt(Dt,Dt.current&1),t=Ji(t,e,n),t!==null?t.sibling:null);wt(Dt,Dt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return vx(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),wt(Dt,Dt.current),i)break;return null;case 22:case 23:return e.lanes=0,px(t,e,n)}return Ji(t,e,n)}var yx,Pd,_x,Sx;yx=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Pd=function(){};_x=function(t,e,n,i){var s=t.memoizedProps;if(s!==i){t=e.stateNode,Ws(Ri.current);var r=null;switch(n){case"input":s=Ju(t,s),i=Ju(t,i),r=[];break;case"select":s=Ft({},s,{value:void 0}),i=Ft({},i,{value:void 0}),r=[];break;case"textarea":s=nd(t,s),i=nd(t,i),r=[];break;default:typeof s.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Wl)}sd(n,i);var o;n=null;for(u in s)if(!i.hasOwnProperty(u)&&s.hasOwnProperty(u)&&s[u]!=null)if(u==="style"){var l=s[u];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Wa.hasOwnProperty(u)?r||(r=[]):(r=r||[]).push(u,null));for(u in i){var c=i[u];if(l=s!=null?s[u]:void 0,i.hasOwnProperty(u)&&c!==l&&(c!=null||l!=null))if(u==="style")if(l){for(o in l)!l.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&l[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(r||(r=[]),r.push(u,n)),n=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,l=l?l.__html:void 0,c!=null&&l!==c&&(r=r||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(r=r||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Wa.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&At("scroll",t),r||l===c||(r=[])):(r=r||[]).push(u,c))}n&&(r=r||[]).push("style",n);var u=r;(e.updateQueue=u)&&(e.flags|=4)}};Sx=function(t,e,n,i){n!==i&&(e.flags|=4)};function _a(t,e){if(!Nt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function hn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&14680064,i|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Z_(t,e,n){var i=e.pendingProps;switch(th(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return hn(e),null;case 1:return Pn(e.type)&&Xl(),hn(e),null;case 3:return i=e.stateNode,Yr(),Ct(Nn),Ct(vn),uh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(zo(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ui!==null&&(zd(ui),ui=null))),Pd(t,e),hn(e),null;case 5:ch(e);var s=Ws(io.current);if(n=e.type,t!==null&&e.stateNode!=null)_x(t,e,n,i,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(xe(166));return hn(e),null}if(t=Ws(Ri.current),zo(e)){i=e.stateNode,n=e.type;var r=e.memoizedProps;switch(i[Ti]=e,i[to]=r,t=(e.mode&1)!==0,n){case"dialog":At("cancel",i),At("close",i);break;case"iframe":case"object":case"embed":At("load",i);break;case"video":case"audio":for(s=0;s<La.length;s++)At(La[s],i);break;case"source":At("error",i);break;case"img":case"image":case"link":At("error",i),At("load",i);break;case"details":At("toggle",i);break;case"input":vp(i,r),At("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!r.multiple},At("invalid",i);break;case"textarea":_p(i,r),At("invalid",i)}sd(n,r),s=null;for(var o in r)if(r.hasOwnProperty(o)){var l=r[o];o==="children"?typeof l=="string"?i.textContent!==l&&(r.suppressHydrationWarning!==!0&&Oo(i.textContent,l,t),s=["children",l]):typeof l=="number"&&i.textContent!==""+l&&(r.suppressHydrationWarning!==!0&&Oo(i.textContent,l,t),s=["children",""+l]):Wa.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&At("scroll",i)}switch(n){case"input":No(i),yp(i,r,!0);break;case"textarea":No(i),Sp(i);break;case"select":case"option":break;default:typeof r.onClick=="function"&&(i.onclick=Wl)}i=s,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Yg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Ti]=e,t[to]=i,yx(t,e,!1,!1),e.stateNode=t;e:{switch(o=rd(n,i),n){case"dialog":At("cancel",t),At("close",t),s=i;break;case"iframe":case"object":case"embed":At("load",t),s=i;break;case"video":case"audio":for(s=0;s<La.length;s++)At(La[s],t);s=i;break;case"source":At("error",t),s=i;break;case"img":case"image":case"link":At("error",t),At("load",t),s=i;break;case"details":At("toggle",t),s=i;break;case"input":vp(t,i),s=Ju(t,i),At("invalid",t);break;case"option":s=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},s=Ft({},i,{value:void 0}),At("invalid",t);break;case"textarea":_p(t,i),s=nd(t,i),At("invalid",t);break;default:s=i}sd(n,s),l=s;for(r in l)if(l.hasOwnProperty(r)){var c=l[r];r==="style"?Zg(t,c):r==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&Kg(t,c)):r==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Xa(t,c):typeof c=="number"&&Xa(t,""+c):r!=="suppressContentEditableWarning"&&r!=="suppressHydrationWarning"&&r!=="autoFocus"&&(Wa.hasOwnProperty(r)?c!=null&&r==="onScroll"&&At("scroll",t):c!=null&&Bf(t,r,c,o))}switch(n){case"input":No(t),yp(t,i,!1);break;case"textarea":No(t),Sp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+As(i.value));break;case"select":t.multiple=!!i.multiple,r=i.value,r!=null?Fr(t,!!i.multiple,r,!1):i.defaultValue!=null&&Fr(t,!!i.multiple,i.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=Wl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return hn(e),null;case 6:if(t&&e.stateNode!=null)Sx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(xe(166));if(n=Ws(io.current),Ws(Ri.current),zo(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ti]=e,(r=i.nodeValue!==n)&&(t=jn,t!==null))switch(t.tag){case 3:Oo(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Oo(i.nodeValue,n,(t.mode&1)!==0)}r&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ti]=e,e.stateNode=i}return hn(e),null;case 13:if(Ct(Dt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Nt&&Bn!==null&&e.mode&1&&!(e.flags&128))z0(),qr(),e.flags|=98560,r=!1;else if(r=zo(e),i!==null&&i.dehydrated!==null){if(t===null){if(!r)throw Error(xe(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(xe(317));r[Ti]=e}else qr(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;hn(e),r=!1}else ui!==null&&(zd(ui),ui=null),r=!0;if(!r)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Dt.current&1?Kt===0&&(Kt=3):Mh())),e.updateQueue!==null&&(e.flags|=4),hn(e),null);case 4:return Yr(),Pd(t,e),t===null&&Ja(e.stateNode.containerInfo),hn(e),null;case 10:return rh(e.type._context),hn(e),null;case 17:return Pn(e.type)&&Xl(),hn(e),null;case 19:if(Ct(Dt),r=e.memoizedState,r===null)return hn(e),null;if(i=(e.flags&128)!==0,o=r.rendering,o===null)if(i)_a(r,!1);else{if(Kt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Jl(t),o!==null){for(e.flags|=128,_a(r,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)r=n,t=i,r.flags&=14680066,o=r.alternate,o===null?(r.childLanes=0,r.lanes=t,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=o.childLanes,r.lanes=o.lanes,r.child=o.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=o.memoizedProps,r.memoizedState=o.memoizedState,r.updateQueue=o.updateQueue,r.type=o.type,t=o.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return wt(Dt,Dt.current&1|2),e.child}t=t.sibling}r.tail!==null&&Wt()>Qr&&(e.flags|=128,i=!0,_a(r,!1),e.lanes=4194304)}else{if(!i)if(t=Jl(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),_a(r,!0),r.tail===null&&r.tailMode==="hidden"&&!o.alternate&&!Nt)return hn(e),null}else 2*Wt()-r.renderingStartTime>Qr&&n!==1073741824&&(e.flags|=128,i=!0,_a(r,!1),e.lanes=4194304);r.isBackwards?(o.sibling=e.child,e.child=o):(n=r.last,n!==null?n.sibling=o:e.child=o,r.last=o)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Wt(),e.sibling=null,n=Dt.current,wt(Dt,i?n&1|2:n&1),e):(hn(e),null);case 22:case 23:return Sh(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Un&1073741824&&(hn(e),e.subtreeFlags&6&&(e.flags|=8192)):hn(e),null;case 24:return null;case 25:return null}throw Error(xe(156,e.tag))}function J_(t,e){switch(th(e),e.tag){case 1:return Pn(e.type)&&Xl(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Yr(),Ct(Nn),Ct(vn),uh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return ch(e),null;case 13:if(Ct(Dt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(xe(340));qr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ct(Dt),null;case 4:return Yr(),null;case 10:return rh(e.type._context),null;case 22:case 23:return Sh(),null;case 24:return null;default:return null}}var Ho=!1,gn=!1,e1=typeof WeakSet=="function"?WeakSet:Set,Ue=null;function kr(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){jt(t,e,i)}else n.current=null}function Ld(t,e,n){try{n()}catch(i){jt(t,e,i)}}var um=!1;function t1(t,e){if(md=Hl,t=b0(),Jf(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var o=0,l=-1,c=-1,u=0,h=0,m=t,d=null;t:for(;;){for(var p;m!==n||s!==0&&m.nodeType!==3||(l=o+s),m!==r||i!==0&&m.nodeType!==3||(c=o+i),m.nodeType===3&&(o+=m.nodeValue.length),(p=m.firstChild)!==null;)d=m,m=p;for(;;){if(m===t)break t;if(d===n&&++u===s&&(l=o),d===r&&++h===i&&(c=o),(p=m.nextSibling)!==null)break;m=d,d=m.parentNode}m=p}n=l===-1||c===-1?null:{start:l,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(gd={focusedElem:t,selectionRange:n},Hl=!1,Ue=e;Ue!==null;)if(e=Ue,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ue=t;else for(;Ue!==null;){e=Ue;try{var y=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var _=y.memoizedProps,x=y.memoizedState,f=e.stateNode,g=f.getSnapshotBeforeUpdate(e.elementType===e.type?_:oi(e.type,_),x);f.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(xe(163))}}catch(S){jt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,Ue=t;break}Ue=e.return}return y=um,um=!1,y}function ja(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var s=i=i.next;do{if((s.tag&t)===t){var r=s.destroy;s.destroy=void 0,r!==void 0&&Ld(e,n,r)}s=s.next}while(s!==i)}}function Pc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Id(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Mx(t){var e=t.alternate;e!==null&&(t.alternate=null,Mx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ti],delete e[to],delete e[yd],delete e[F_],delete e[O_])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Ex(t){return t.tag===5||t.tag===3||t.tag===4}function dm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Ex(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Dd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Wl));else if(i!==4&&(t=t.child,t!==null))for(Dd(t,e,n),t=t.sibling;t!==null;)Dd(t,e,n),t=t.sibling}function kd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(kd(t,e,n),t=t.sibling;t!==null;)kd(t,e,n),t=t.sibling}var an=null,ci=!1;function is(t,e,n){for(n=n.child;n!==null;)wx(t,e,n),n=n.sibling}function wx(t,e,n){if(Ci&&typeof Ci.onCommitFiberUnmount=="function")try{Ci.onCommitFiberUnmount(Ec,n)}catch{}switch(n.tag){case 5:gn||kr(n,e);case 6:var i=an,s=ci;an=null,is(t,e,n),an=i,ci=s,an!==null&&(ci?(t=an,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):an.removeChild(n.stateNode));break;case 18:an!==null&&(ci?(t=an,n=n.stateNode,t.nodeType===8?au(t.parentNode,n):t.nodeType===1&&au(t,n),Ka(t)):au(an,n.stateNode));break;case 4:i=an,s=ci,an=n.stateNode.containerInfo,ci=!0,is(t,e,n),an=i,ci=s;break;case 0:case 11:case 14:case 15:if(!gn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){s=i=i.next;do{var r=s,o=r.destroy;r=r.tag,o!==void 0&&(r&2||r&4)&&Ld(n,e,o),s=s.next}while(s!==i)}is(t,e,n);break;case 1:if(!gn&&(kr(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(l){jt(n,e,l)}is(t,e,n);break;case 21:is(t,e,n);break;case 22:n.mode&1?(gn=(i=gn)||n.memoizedState!==null,is(t,e,n),gn=i):is(t,e,n);break;default:is(t,e,n)}}function fm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new e1),e.forEach(function(i){var s=u1.bind(null,t,i);n.has(i)||(n.add(i),i.then(s,s))})}}function ii(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];try{var r=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 5:an=l.stateNode,ci=!1;break e;case 3:an=l.stateNode.containerInfo,ci=!0;break e;case 4:an=l.stateNode.containerInfo,ci=!0;break e}l=l.return}if(an===null)throw Error(xe(160));wx(r,o,s),an=null,ci=!1;var c=s.alternate;c!==null&&(c.return=null),s.return=null}catch(u){jt(s,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Tx(e,t),e=e.sibling}function Tx(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ii(e,t),_i(t),i&4){try{ja(3,t,t.return),Pc(3,t)}catch(_){jt(t,t.return,_)}try{ja(5,t,t.return)}catch(_){jt(t,t.return,_)}}break;case 1:ii(e,t),_i(t),i&512&&n!==null&&kr(n,n.return);break;case 5:if(ii(e,t),_i(t),i&512&&n!==null&&kr(n,n.return),t.flags&32){var s=t.stateNode;try{Xa(s,"")}catch(_){jt(t,t.return,_)}}if(i&4&&(s=t.stateNode,s!=null)){var r=t.memoizedProps,o=n!==null?n.memoizedProps:r,l=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{l==="input"&&r.type==="radio"&&r.name!=null&&qg(s,r),rd(l,o);var u=rd(l,r);for(o=0;o<c.length;o+=2){var h=c[o],m=c[o+1];h==="style"?Zg(s,m):h==="dangerouslySetInnerHTML"?Kg(s,m):h==="children"?Xa(s,m):Bf(s,h,m,u)}switch(l){case"input":ed(s,r);break;case"textarea":$g(s,r);break;case"select":var d=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!r.multiple;var p=r.value;p!=null?Fr(s,!!r.multiple,p,!1):d!==!!r.multiple&&(r.defaultValue!=null?Fr(s,!!r.multiple,r.defaultValue,!0):Fr(s,!!r.multiple,r.multiple?[]:"",!1))}s[to]=r}catch(_){jt(t,t.return,_)}}break;case 6:if(ii(e,t),_i(t),i&4){if(t.stateNode===null)throw Error(xe(162));s=t.stateNode,r=t.memoizedProps;try{s.nodeValue=r}catch(_){jt(t,t.return,_)}}break;case 3:if(ii(e,t),_i(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ka(e.containerInfo)}catch(_){jt(t,t.return,_)}break;case 4:ii(e,t),_i(t);break;case 13:ii(e,t),_i(t),s=t.child,s.flags&8192&&(r=s.memoizedState!==null,s.stateNode.isHidden=r,!r||s.alternate!==null&&s.alternate.memoizedState!==null||(yh=Wt())),i&4&&fm(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(gn=(u=gn)||h,ii(e,t),gn=u):ii(e,t),_i(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!h&&t.mode&1)for(Ue=t,h=t.child;h!==null;){for(m=Ue=h;Ue!==null;){switch(d=Ue,p=d.child,d.tag){case 0:case 11:case 14:case 15:ja(4,d,d.return);break;case 1:kr(d,d.return);var y=d.stateNode;if(typeof y.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,y.props=e.memoizedProps,y.state=e.memoizedState,y.componentWillUnmount()}catch(_){jt(i,n,_)}}break;case 5:kr(d,d.return);break;case 22:if(d.memoizedState!==null){pm(m);continue}}p!==null?(p.return=d,Ue=p):pm(m)}h=h.sibling}e:for(h=null,m=t;;){if(m.tag===5){if(h===null){h=m;try{s=m.stateNode,u?(r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"):(l=m.stateNode,c=m.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,l.style.display=Qg("display",o))}catch(_){jt(t,t.return,_)}}}else if(m.tag===6){if(h===null)try{m.stateNode.nodeValue=u?"":m.memoizedProps}catch(_){jt(t,t.return,_)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===t)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;h===m&&(h=null),m=m.return}h===m&&(h=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:ii(e,t),_i(t),i&4&&fm(t);break;case 21:break;default:ii(e,t),_i(t)}}function _i(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Ex(n)){var i=n;break e}n=n.return}throw Error(xe(160))}switch(i.tag){case 5:var s=i.stateNode;i.flags&32&&(Xa(s,""),i.flags&=-33);var r=dm(t);kd(t,r,s);break;case 3:case 4:var o=i.stateNode.containerInfo,l=dm(t);Dd(t,l,o);break;default:throw Error(xe(161))}}catch(c){jt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function n1(t,e,n){Ue=t,bx(t)}function bx(t,e,n){for(var i=(t.mode&1)!==0;Ue!==null;){var s=Ue,r=s.child;if(s.tag===22&&i){var o=s.memoizedState!==null||Ho;if(!o){var l=s.alternate,c=l!==null&&l.memoizedState!==null||gn;l=Ho;var u=gn;if(Ho=o,(gn=c)&&!u)for(Ue=s;Ue!==null;)o=Ue,c=o.child,o.tag===22&&o.memoizedState!==null?mm(s):c!==null?(c.return=o,Ue=c):mm(s);for(;r!==null;)Ue=r,bx(r),r=r.sibling;Ue=s,Ho=l,gn=u}hm(t)}else s.subtreeFlags&8772&&r!==null?(r.return=s,Ue=r):hm(t)}}function hm(t){for(;Ue!==null;){var e=Ue;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:gn||Pc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!gn)if(n===null)i.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:oi(e.type,n.memoizedProps);i.componentDidUpdate(s,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var r=e.updateQueue;r!==null&&Qp(e,r,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Qp(e,o,n)}break;case 5:var l=e.stateNode;if(n===null&&e.flags&4){n=l;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var h=u.memoizedState;if(h!==null){var m=h.dehydrated;m!==null&&Ka(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(xe(163))}gn||e.flags&512&&Id(e)}catch(d){jt(e,e.return,d)}}if(e===t){Ue=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ue=n;break}Ue=e.return}}function pm(t){for(;Ue!==null;){var e=Ue;if(e===t){Ue=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ue=n;break}Ue=e.return}}function mm(t){for(;Ue!==null;){var e=Ue;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Pc(4,e)}catch(c){jt(e,n,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var s=e.return;try{i.componentDidMount()}catch(c){jt(e,s,c)}}var r=e.return;try{Id(e)}catch(c){jt(e,r,c)}break;case 5:var o=e.return;try{Id(e)}catch(c){jt(e,o,c)}}}catch(c){jt(e,e.return,c)}if(e===t){Ue=null;break}var l=e.sibling;if(l!==null){l.return=e.return,Ue=l;break}Ue=e.return}}var i1=Math.ceil,nc=es.ReactCurrentDispatcher,xh=es.ReactCurrentOwner,Zn=es.ReactCurrentBatchConfig,ft=0,sn=null,qt=null,ln=0,Un=0,Ur=Is(0),Kt=0,oo=null,Zs=0,Lc=0,vh=0,Ha=null,An=null,yh=0,Qr=1/0,Hi=null,ic=!1,Ud=null,ws=null,Go=!1,gs=null,sc=0,Ga=0,Fd=null,bl=-1,Al=0;function Mn(){return ft&6?Wt():bl!==-1?bl:bl=Wt()}function Ts(t){return t.mode&1?ft&2&&ln!==0?ln&-ln:B_.transition!==null?(Al===0&&(Al=u0()),Al):(t=_t,t!==0||(t=window.event,t=t===void 0?16:x0(t.type)),t):1}function mi(t,e,n,i){if(50<Ga)throw Ga=0,Fd=null,Error(xe(185));go(t,n,i),(!(ft&2)||t!==sn)&&(t===sn&&(!(ft&2)&&(Lc|=n),Kt===4&&hs(t,ln)),Ln(t,i),n===1&&ft===0&&!(e.mode&1)&&(Qr=Wt()+500,Cc&&Ds()))}function Ln(t,e){var n=t.callbackNode;By(t,e);var i=jl(t,t===sn?ln:0);if(i===0)n!==null&&wp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&wp(n),e===1)t.tag===0?z_(gm.bind(null,t)):U0(gm.bind(null,t)),k_(function(){!(ft&6)&&Ds()}),n=null;else{switch(d0(i)){case 1:n=Wf;break;case 4:n=l0;break;case 16:n=Bl;break;case 536870912:n=c0;break;default:n=Bl}n=Dx(n,Ax.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Ax(t,e){if(bl=-1,Al=0,ft&6)throw Error(xe(327));var n=t.callbackNode;if(Hr()&&t.callbackNode!==n)return null;var i=jl(t,t===sn?ln:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=rc(t,i);else{e=i;var s=ft;ft|=2;var r=Rx();(sn!==t||ln!==e)&&(Hi=null,Qr=Wt()+500,Xs(t,e));do try{a1();break}catch(l){Cx(t,l)}while(!0);sh(),nc.current=r,ft=s,qt!==null?e=0:(sn=null,ln=0,e=Kt)}if(e!==0){if(e===2&&(s=ud(t),s!==0&&(i=s,e=Od(t,s))),e===1)throw n=oo,Xs(t,0),hs(t,i),Ln(t,Wt()),n;if(e===6)hs(t,i);else{if(s=t.current.alternate,!(i&30)&&!s1(s)&&(e=rc(t,i),e===2&&(r=ud(t),r!==0&&(i=r,e=Od(t,r))),e===1))throw n=oo,Xs(t,0),hs(t,i),Ln(t,Wt()),n;switch(t.finishedWork=s,t.finishedLanes=i,e){case 0:case 1:throw Error(xe(345));case 2:Hs(t,An,Hi);break;case 3:if(hs(t,i),(i&130023424)===i&&(e=yh+500-Wt(),10<e)){if(jl(t,0)!==0)break;if(s=t.suspendedLanes,(s&i)!==i){Mn(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=vd(Hs.bind(null,t,An,Hi),e);break}Hs(t,An,Hi);break;case 4:if(hs(t,i),(i&4194240)===i)break;for(e=t.eventTimes,s=-1;0<i;){var o=31-pi(i);r=1<<o,o=e[o],o>s&&(s=o),i&=~r}if(i=s,i=Wt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*i1(i/1960))-i,10<i){t.timeoutHandle=vd(Hs.bind(null,t,An,Hi),i);break}Hs(t,An,Hi);break;case 5:Hs(t,An,Hi);break;default:throw Error(xe(329))}}}return Ln(t,Wt()),t.callbackNode===n?Ax.bind(null,t):null}function Od(t,e){var n=Ha;return t.current.memoizedState.isDehydrated&&(Xs(t,e).flags|=256),t=rc(t,e),t!==2&&(e=An,An=n,e!==null&&zd(e)),t}function zd(t){An===null?An=t:An.push.apply(An,t)}function s1(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var s=n[i],r=s.getSnapshot;s=s.value;try{if(!gi(r(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function hs(t,e){for(e&=~vh,e&=~Lc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-pi(e),i=1<<n;t[n]=-1,e&=~i}}function gm(t){if(ft&6)throw Error(xe(327));Hr();var e=jl(t,0);if(!(e&1))return Ln(t,Wt()),null;var n=rc(t,e);if(t.tag!==0&&n===2){var i=ud(t);i!==0&&(e=i,n=Od(t,i))}if(n===1)throw n=oo,Xs(t,0),hs(t,e),Ln(t,Wt()),n;if(n===6)throw Error(xe(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Hs(t,An,Hi),Ln(t,Wt()),null}function _h(t,e){var n=ft;ft|=1;try{return t(e)}finally{ft=n,ft===0&&(Qr=Wt()+500,Cc&&Ds())}}function Js(t){gs!==null&&gs.tag===0&&!(ft&6)&&Hr();var e=ft;ft|=1;var n=Zn.transition,i=_t;try{if(Zn.transition=null,_t=1,t)return t()}finally{_t=i,Zn.transition=n,ft=e,!(ft&6)&&Ds()}}function Sh(){Un=Ur.current,Ct(Ur)}function Xs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,D_(n)),qt!==null)for(n=qt.return;n!==null;){var i=n;switch(th(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Xl();break;case 3:Yr(),Ct(Nn),Ct(vn),uh();break;case 5:ch(i);break;case 4:Yr();break;case 13:Ct(Dt);break;case 19:Ct(Dt);break;case 10:rh(i.type._context);break;case 22:case 23:Sh()}n=n.return}if(sn=t,qt=t=bs(t.current,null),ln=Un=e,Kt=0,oo=null,vh=Lc=Zs=0,An=Ha=null,Vs!==null){for(e=0;e<Vs.length;e++)if(n=Vs[e],i=n.interleaved,i!==null){n.interleaved=null;var s=i.next,r=n.pending;if(r!==null){var o=r.next;r.next=s,i.next=o}n.pending=i}Vs=null}return t}function Cx(t,e){do{var n=qt;try{if(sh(),El.current=tc,ec){for(var i=Ut.memoizedState;i!==null;){var s=i.queue;s!==null&&(s.pending=null),i=i.next}ec=!1}if(Qs=0,nn=Yt=Ut=null,Ba=!1,so=0,xh.current=null,n===null||n.return===null){Kt=1,oo=e,qt=null;break}e:{var r=t,o=n.return,l=n,c=e;if(e=ln,l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,h=l,m=h.tag;if(!(h.mode&1)&&(m===0||m===11||m===15)){var d=h.alternate;d?(h.updateQueue=d.updateQueue,h.memoizedState=d.memoizedState,h.lanes=d.lanes):(h.updateQueue=null,h.memoizedState=null)}var p=im(o);if(p!==null){p.flags&=-257,sm(p,o,l,r,e),p.mode&1&&nm(r,u,e),e=p,c=u;var y=e.updateQueue;if(y===null){var _=new Set;_.add(c),e.updateQueue=_}else y.add(c);break e}else{if(!(e&1)){nm(r,u,e),Mh();break e}c=Error(xe(426))}}else if(Nt&&l.mode&1){var x=im(o);if(x!==null){!(x.flags&65536)&&(x.flags|=256),sm(x,o,l,r,e),nh(Kr(c,l));break e}}r=c=Kr(c,l),Kt!==4&&(Kt=2),Ha===null?Ha=[r]:Ha.push(r),r=o;do{switch(r.tag){case 3:r.flags|=65536,e&=-e,r.lanes|=e;var f=dx(r,c,e);Kp(r,f);break e;case 1:l=c;var g=r.type,M=r.stateNode;if(!(r.flags&128)&&(typeof g.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(ws===null||!ws.has(M)))){r.flags|=65536,e&=-e,r.lanes|=e;var S=fx(r,l,e);Kp(r,S);break e}}r=r.return}while(r!==null)}Px(n)}catch(b){e=b,qt===n&&n!==null&&(qt=n=n.return);continue}break}while(!0)}function Rx(){var t=nc.current;return nc.current=tc,t===null?tc:t}function Mh(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),sn===null||!(Zs&268435455)&&!(Lc&268435455)||hs(sn,ln)}function rc(t,e){var n=ft;ft|=2;var i=Rx();(sn!==t||ln!==e)&&(Hi=null,Xs(t,e));do try{r1();break}catch(s){Cx(t,s)}while(!0);if(sh(),ft=n,nc.current=i,qt!==null)throw Error(xe(261));return sn=null,ln=0,Kt}function r1(){for(;qt!==null;)Nx(qt)}function a1(){for(;qt!==null&&!Py();)Nx(qt)}function Nx(t){var e=Ix(t.alternate,t,Un);t.memoizedProps=t.pendingProps,e===null?Px(t):qt=e,xh.current=null}function Px(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=J_(n,e),n!==null){n.flags&=32767,qt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Kt=6,qt=null;return}}else if(n=Z_(n,e,Un),n!==null){qt=n;return}if(e=e.sibling,e!==null){qt=e;return}qt=e=t}while(e!==null);Kt===0&&(Kt=5)}function Hs(t,e,n){var i=_t,s=Zn.transition;try{Zn.transition=null,_t=1,o1(t,e,n,i)}finally{Zn.transition=s,_t=i}return null}function o1(t,e,n,i){do Hr();while(gs!==null);if(ft&6)throw Error(xe(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(xe(177));t.callbackNode=null,t.callbackPriority=0;var r=n.lanes|n.childLanes;if(jy(t,r),t===sn&&(qt=sn=null,ln=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Go||(Go=!0,Dx(Bl,function(){return Hr(),null})),r=(n.flags&15990)!==0,n.subtreeFlags&15990||r){r=Zn.transition,Zn.transition=null;var o=_t;_t=1;var l=ft;ft|=4,xh.current=null,t1(t,n),Tx(n,t),A_(gd),Hl=!!md,gd=md=null,t.current=n,n1(n),Ly(),ft=l,_t=o,Zn.transition=r}else t.current=n;if(Go&&(Go=!1,gs=t,sc=s),r=t.pendingLanes,r===0&&(ws=null),ky(n.stateNode),Ln(t,Wt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],i(s.value,{componentStack:s.stack,digest:s.digest});if(ic)throw ic=!1,t=Ud,Ud=null,t;return sc&1&&t.tag!==0&&Hr(),r=t.pendingLanes,r&1?t===Fd?Ga++:(Ga=0,Fd=t):Ga=0,Ds(),null}function Hr(){if(gs!==null){var t=d0(sc),e=Zn.transition,n=_t;try{if(Zn.transition=null,_t=16>t?16:t,gs===null)var i=!1;else{if(t=gs,gs=null,sc=0,ft&6)throw Error(xe(331));var s=ft;for(ft|=4,Ue=t.current;Ue!==null;){var r=Ue,o=r.child;if(Ue.flags&16){var l=r.deletions;if(l!==null){for(var c=0;c<l.length;c++){var u=l[c];for(Ue=u;Ue!==null;){var h=Ue;switch(h.tag){case 0:case 11:case 15:ja(8,h,r)}var m=h.child;if(m!==null)m.return=h,Ue=m;else for(;Ue!==null;){h=Ue;var d=h.sibling,p=h.return;if(Mx(h),h===u){Ue=null;break}if(d!==null){d.return=p,Ue=d;break}Ue=p}}}var y=r.alternate;if(y!==null){var _=y.child;if(_!==null){y.child=null;do{var x=_.sibling;_.sibling=null,_=x}while(_!==null)}}Ue=r}}if(r.subtreeFlags&2064&&o!==null)o.return=r,Ue=o;else e:for(;Ue!==null;){if(r=Ue,r.flags&2048)switch(r.tag){case 0:case 11:case 15:ja(9,r,r.return)}var f=r.sibling;if(f!==null){f.return=r.return,Ue=f;break e}Ue=r.return}}var g=t.current;for(Ue=g;Ue!==null;){o=Ue;var M=o.child;if(o.subtreeFlags&2064&&M!==null)M.return=o,Ue=M;else e:for(o=g;Ue!==null;){if(l=Ue,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:Pc(9,l)}}catch(b){jt(l,l.return,b)}if(l===o){Ue=null;break e}var S=l.sibling;if(S!==null){S.return=l.return,Ue=S;break e}Ue=l.return}}if(ft=s,Ds(),Ci&&typeof Ci.onPostCommitFiberRoot=="function")try{Ci.onPostCommitFiberRoot(Ec,t)}catch{}i=!0}return i}finally{_t=n,Zn.transition=e}}return!1}function xm(t,e,n){e=Kr(n,e),e=dx(t,e,1),t=Es(t,e,1),e=Mn(),t!==null&&(go(t,1,e),Ln(t,e))}function jt(t,e,n){if(t.tag===3)xm(t,t,n);else for(;e!==null;){if(e.tag===3){xm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ws===null||!ws.has(i))){t=Kr(n,t),t=fx(e,t,1),e=Es(e,t,1),t=Mn(),e!==null&&(go(e,1,t),Ln(e,t));break}}e=e.return}}function l1(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Mn(),t.pingedLanes|=t.suspendedLanes&n,sn===t&&(ln&n)===n&&(Kt===4||Kt===3&&(ln&130023424)===ln&&500>Wt()-yh?Xs(t,0):vh|=n),Ln(t,e)}function Lx(t,e){e===0&&(t.mode&1?(e=Io,Io<<=1,!(Io&130023424)&&(Io=4194304)):e=1);var n=Mn();t=Zi(t,e),t!==null&&(go(t,e,n),Ln(t,n))}function c1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Lx(t,n)}function u1(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(xe(314))}i!==null&&i.delete(e),Lx(t,n)}var Ix;Ix=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Nn.current)Cn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Cn=!1,Q_(t,e,n);Cn=!!(t.flags&131072)}else Cn=!1,Nt&&e.flags&1048576&&F0(e,Yl,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Tl(t,e),t=e.pendingProps;var s=Xr(e,vn.current);jr(e,n),s=fh(null,e,i,t,s,n);var r=hh();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Pn(i)?(r=!0,ql(e)):r=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,oh(e),s.updater=Nc,e.stateNode=s,s._reactInternals=e,Td(e,i,t,n),e=Cd(null,e,i,!0,r,n)):(e.tag=0,Nt&&r&&eh(e),Sn(null,e,s,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Tl(t,e),t=e.pendingProps,s=i._init,i=s(i._payload),e.type=i,s=e.tag=f1(i),t=oi(i,t),s){case 0:e=Ad(null,e,i,t,n);break e;case 1:e=om(null,e,i,t,n);break e;case 11:e=rm(null,e,i,t,n);break e;case 14:e=am(null,e,i,oi(i.type,t),n);break e}throw Error(xe(306,i,""))}return e;case 0:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:oi(i,s),Ad(t,e,i,s,n);case 1:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:oi(i,s),om(t,e,i,s,n);case 3:e:{if(gx(e),t===null)throw Error(xe(387));i=e.pendingProps,r=e.memoizedState,s=r.element,G0(t,e),Zl(e,i,null,n);var o=e.memoizedState;if(i=o.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=r,e.memoizedState=r,e.flags&256){s=Kr(Error(xe(423)),e),e=lm(t,e,i,n,s);break e}else if(i!==s){s=Kr(Error(xe(424)),e),e=lm(t,e,i,n,s);break e}else for(Bn=Ms(e.stateNode.containerInfo.firstChild),jn=e,Nt=!0,ui=null,n=j0(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(qr(),i===s){e=Ji(t,e,n);break e}Sn(t,e,i,n)}e=e.child}return e;case 5:return V0(e),t===null&&Md(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,o=s.children,xd(i,s)?o=null:r!==null&&xd(i,r)&&(e.flags|=32),mx(t,e),Sn(t,e,o,n),e.child;case 6:return t===null&&Md(e),null;case 13:return xx(t,e,n);case 4:return lh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=$r(e,null,i,n):Sn(t,e,i,n),e.child;case 11:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:oi(i,s),rm(t,e,i,s,n);case 7:return Sn(t,e,e.pendingProps,n),e.child;case 8:return Sn(t,e,e.pendingProps.children,n),e.child;case 12:return Sn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,s=e.pendingProps,r=e.memoizedProps,o=s.value,wt(Kl,i._currentValue),i._currentValue=o,r!==null)if(gi(r.value,o)){if(r.children===s.children&&!Nn.current){e=Ji(t,e,n);break e}}else for(r=e.child,r!==null&&(r.return=e);r!==null;){var l=r.dependencies;if(l!==null){o=r.child;for(var c=l.firstContext;c!==null;){if(c.context===i){if(r.tag===1){c=qi(-1,n&-n),c.tag=2;var u=r.updateQueue;if(u!==null){u=u.shared;var h=u.pending;h===null?c.next=c:(c.next=h.next,h.next=c),u.pending=c}}r.lanes|=n,c=r.alternate,c!==null&&(c.lanes|=n),Ed(r.return,n,e),l.lanes|=n;break}c=c.next}}else if(r.tag===10)o=r.type===e.type?null:r.child;else if(r.tag===18){if(o=r.return,o===null)throw Error(xe(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Ed(o,n,e),o=r.sibling}else o=r.child;if(o!==null)o.return=r;else for(o=r;o!==null;){if(o===e){o=null;break}if(r=o.sibling,r!==null){r.return=o.return,o=r;break}o=o.return}r=o}Sn(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,i=e.pendingProps.children,jr(e,n),s=Jn(s),i=i(s),e.flags|=1,Sn(t,e,i,n),e.child;case 14:return i=e.type,s=oi(i,e.pendingProps),s=oi(i.type,s),am(t,e,i,s,n);case 15:return hx(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:oi(i,s),Tl(t,e),e.tag=1,Pn(i)?(t=!0,ql(e)):t=!1,jr(e,n),ux(e,i,s),Td(e,i,s,n),Cd(null,e,i,!0,t,n);case 19:return vx(t,e,n);case 22:return px(t,e,n)}throw Error(xe(156,e.tag))};function Dx(t,e){return o0(t,e)}function d1(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(t,e,n,i){return new d1(t,e,n,i)}function Eh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function f1(t){if(typeof t=="function")return Eh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Hf)return 11;if(t===Gf)return 14}return 2}function bs(t,e){var n=t.alternate;return n===null?(n=Qn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Cl(t,e,n,i,s,r){var o=2;if(i=t,typeof t=="function")Eh(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case br:return qs(n.children,s,r,e);case jf:o=8,s|=8;break;case Yu:return t=Qn(12,n,e,s|2),t.elementType=Yu,t.lanes=r,t;case Ku:return t=Qn(13,n,e,s),t.elementType=Ku,t.lanes=r,t;case Qu:return t=Qn(19,n,e,s),t.elementType=Qu,t.lanes=r,t;case Vg:return Ic(n,s,r,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Hg:o=10;break e;case Gg:o=9;break e;case Hf:o=11;break e;case Gf:o=14;break e;case cs:o=16,i=null;break e}throw Error(xe(130,t==null?t:typeof t,""))}return e=Qn(o,n,e,s),e.elementType=t,e.type=i,e.lanes=r,e}function qs(t,e,n,i){return t=Qn(7,t,i,e),t.lanes=n,t}function Ic(t,e,n,i){return t=Qn(22,t,i,e),t.elementType=Vg,t.lanes=n,t.stateNode={isHidden:!1},t}function pu(t,e,n){return t=Qn(6,t,null,e),t.lanes=n,t}function mu(t,e,n){return e=Qn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function h1(t,e,n,i,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Yc(0),this.expirationTimes=Yc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Yc(0),this.identifierPrefix=i,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function wh(t,e,n,i,s,r,o,l,c){return t=new h1(t,e,n,l,c),e===1?(e=1,r===!0&&(e|=8)):e=0,r=Qn(3,null,null,e),t.current=r,r.stateNode=t,r.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},oh(r),t}function p1(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Tr,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function kx(t){if(!t)return Cs;t=t._reactInternals;e:{if(sr(t)!==t||t.tag!==1)throw Error(xe(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Pn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(xe(171))}if(t.tag===1){var n=t.type;if(Pn(n))return k0(t,n,e)}return e}function Ux(t,e,n,i,s,r,o,l,c){return t=wh(n,i,!0,t,s,r,o,l,c),t.context=kx(null),n=t.current,i=Mn(),s=Ts(n),r=qi(i,s),r.callback=e??null,Es(n,r,s),t.current.lanes=s,go(t,s,i),Ln(t,i),t}function Dc(t,e,n,i){var s=e.current,r=Mn(),o=Ts(s);return n=kx(n),e.context===null?e.context=n:e.pendingContext=n,e=qi(r,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Es(s,e,o),t!==null&&(mi(t,s,o,r),Ml(t,s,o)),o}function ac(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function vm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Th(t,e){vm(t,e),(t=t.alternate)&&vm(t,e)}function m1(){return null}var Fx=typeof reportError=="function"?reportError:function(t){console.error(t)};function bh(t){this._internalRoot=t}kc.prototype.render=bh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(xe(409));Dc(t,e,null,null)};kc.prototype.unmount=bh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Js(function(){Dc(null,t,null,null)}),e[Qi]=null}};function kc(t){this._internalRoot=t}kc.prototype.unstable_scheduleHydration=function(t){if(t){var e=p0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<fs.length&&e!==0&&e<fs[n].priority;n++);fs.splice(n,0,t),n===0&&g0(t)}};function Ah(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Uc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function ym(){}function g1(t,e,n,i,s){if(s){if(typeof i=="function"){var r=i;i=function(){var u=ac(o);r.call(u)}}var o=Ux(e,i,t,0,null,!1,!1,"",ym);return t._reactRootContainer=o,t[Qi]=o.current,Ja(t.nodeType===8?t.parentNode:t),Js(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof i=="function"){var l=i;i=function(){var u=ac(c);l.call(u)}}var c=wh(t,0,!1,null,null,!1,!1,"",ym);return t._reactRootContainer=c,t[Qi]=c.current,Ja(t.nodeType===8?t.parentNode:t),Js(function(){Dc(e,c,n,i)}),c}function Fc(t,e,n,i,s){var r=n._reactRootContainer;if(r){var o=r;if(typeof s=="function"){var l=s;s=function(){var c=ac(o);l.call(c)}}Dc(e,o,t,s)}else o=g1(n,e,t,s,i);return ac(o)}f0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Pa(e.pendingLanes);n!==0&&(Xf(e,n|1),Ln(e,Wt()),!(ft&6)&&(Qr=Wt()+500,Ds()))}break;case 13:Js(function(){var i=Zi(t,1);if(i!==null){var s=Mn();mi(i,t,1,s)}}),Th(t,1)}};qf=function(t){if(t.tag===13){var e=Zi(t,134217728);if(e!==null){var n=Mn();mi(e,t,134217728,n)}Th(t,134217728)}};h0=function(t){if(t.tag===13){var e=Ts(t),n=Zi(t,e);if(n!==null){var i=Mn();mi(n,t,e,i)}Th(t,e)}};p0=function(){return _t};m0=function(t,e){var n=_t;try{return _t=t,e()}finally{_t=n}};od=function(t,e,n){switch(e){case"input":if(ed(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var s=Ac(i);if(!s)throw Error(xe(90));Xg(i),ed(i,s)}}}break;case"textarea":$g(t,n);break;case"select":e=n.value,e!=null&&Fr(t,!!n.multiple,e,!1)}};t0=_h;n0=Js;var x1={usingClientEntryPoint:!1,Events:[vo,Nr,Ac,Jg,e0,_h]},Sa={findFiberByHostInstance:Gs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},v1={bundleType:Sa.bundleType,version:Sa.version,rendererPackageName:Sa.rendererPackageName,rendererConfig:Sa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:es.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=r0(t),t===null?null:t.stateNode},findFiberByHostInstance:Sa.findFiberByHostInstance||m1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vo.isDisabled&&Vo.supportsFiber)try{Ec=Vo.inject(v1),Ci=Vo}catch{}}Gn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=x1;Gn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ah(e))throw Error(xe(200));return p1(t,e,null,n)};Gn.createRoot=function(t,e){if(!Ah(t))throw Error(xe(299));var n=!1,i="",s=Fx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=wh(t,1,!1,null,null,n,!1,i,s),t[Qi]=e.current,Ja(t.nodeType===8?t.parentNode:t),new bh(e)};Gn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(xe(188)):(t=Object.keys(t).join(","),Error(xe(268,t)));return t=r0(e),t=t===null?null:t.stateNode,t};Gn.flushSync=function(t){return Js(t)};Gn.hydrate=function(t,e,n){if(!Uc(e))throw Error(xe(200));return Fc(null,t,e,!0,n)};Gn.hydrateRoot=function(t,e,n){if(!Ah(t))throw Error(xe(405));var i=n!=null&&n.hydratedSources||null,s=!1,r="",o=Fx;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=Ux(e,null,t,1,n??null,s,!1,r,o),t[Qi]=e.current,Ja(t),i)for(t=0;t<i.length;t++)n=i[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new kc(e)};Gn.render=function(t,e,n){if(!Uc(e))throw Error(xe(200));return Fc(null,t,e,!1,n)};Gn.unmountComponentAtNode=function(t){if(!Uc(t))throw Error(xe(40));return t._reactRootContainer?(Js(function(){Fc(null,null,t,!1,function(){t._reactRootContainer=null,t[Qi]=null})}),!0):!1};Gn.unstable_batchedUpdates=_h;Gn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Uc(n))throw Error(xe(200));if(t==null||t._reactInternals===void 0)throw Error(xe(38));return Fc(t,e,n,!1,i)};Gn.version="18.3.1-next-f1338f8080-20240426";function Ox(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ox)}catch(t){console.error(t)}}Ox(),Og.exports=Gn;var y1=Og.exports,_m=y1;qu.createRoot=_m.createRoot,qu.hydrateRoot=_m.hydrateRoot;/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),zx=(...t)=>t.filter((e,n,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var S1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M1=Y.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:s="",children:r,iconNode:o,...l},c)=>Y.createElement("svg",{ref:c,...S1,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:zx("lucide",s),...l},[...o.map(([u,h])=>Y.createElement(u,h)),...Array.isArray(r)?r:[r]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ne=(t,e)=>{const n=Y.forwardRef(({className:i,...s},r)=>Y.createElement(M1,{ref:r,iconNode:e,className:zx(`lucide-${_1(t)}`,i),...s}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bx=Ne("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=Ne("Anchor",[["path",{d:"M12 22V8",key:"qkxhtm"}],["path",{d:"M5 12H2a10 10 0 0 0 20 0h-3",key:"1hv3nh"}],["circle",{cx:"12",cy:"5",r:"3",key:"rqqgnr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=Ne("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bd=Ne("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jx=Ne("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=Ne("BookCheck",[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",key:"k3hazp"}],["path",{d:"m9 9.5 2 2 4-4",key:"1dth82"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b1=Ne("BookOpenCheck",[["path",{d:"M12 21V7",key:"gj6g52"}],["path",{d:"m16 12 2 2 4-4",key:"mdajum"}],["path",{d:"M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3",key:"8arnkb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=Ne("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hx=Ne("Bookmark",[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jd=Ne("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=Ne("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ch=Ne("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=Ne("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hd=Ne("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gx=Ne("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oc=Ne("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lc=Ne("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=Ne("CircleArrowDown",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 8v8",key:"napkw2"}],["path",{d:"m8 12 4 4 4-4",key:"k98ssh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rs=Ne("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gd=Ne("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sm=Ne("Circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rh=Ne("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vx=Ne("Coins",[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=Ne("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nh=Ne("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vd=Ne("Crown",[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=Ne("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I1=Ne("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=Ne("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D1=Ne("FileCode2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k1=Ne("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ph=Ne("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U1=Ne("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F1=Ne("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xx=Ne("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O1=Ne("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mm=Ne("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=Ne("KeyRound",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=Ne("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wm=Ne("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z1=Ne("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B1=Ne("MemoryStick",[["path",{d:"M6 19v-3",key:"1nvgqn"}],["path",{d:"M10 19v-3",key:"iu8nkm"}],["path",{d:"M14 19v-3",key:"kcehxu"}],["path",{d:"M18 19v-3",key:"1vh91z"}],["path",{d:"M8 11V9",key:"63erz4"}],["path",{d:"M16 11V9",key:"fru6f3"}],["path",{d:"M12 11V9",key:"ha00sb"}],["path",{d:"M2 15h20",key:"16ne18"}],["path",{d:"M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.1a2 2 0 0 0 0 3.837V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5.1a2 2 0 0 0 0-3.837Z",key:"lhddv3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j1=Ne("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lo=Ne("MonitorPlay",[["path",{d:"M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z",key:"1pctta"}],["path",{d:"M12 17v4",key:"1riwvh"}],["path",{d:"M8 21h8",key:"1ev6f3"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2",key:"x3v2xh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H1=Ne("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G1=Ne("PackageCheck",[["path",{d:"m16 16 2 2 4-4",key:"gfu2re"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V1=Ne("PenTool",[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=Ne("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W1=Ne("Printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yx=Ne("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kx=Ne("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X1=Ne("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qx=Ne("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zx=Ne("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lh=Ne("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pi=Ne("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q1=Ne("Ship",[["path",{d:"M12 10.189V14",key:"1p8cqu"}],["path",{d:"M12 2v3",key:"qbqxhf"}],["path",{d:"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6",key:"qpkstq"}],["path",{d:"M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76",key:"7tigtc"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"1924j5"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $1=Ne("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y1=Ne("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zr=Ne("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K1=Ne("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q1=Ne("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z1=Ne("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J1=Ne("TrainFront",[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1",key:"1v71zp"}],["path",{d:"m9 15-1-1",key:"1yrq24"}],["path",{d:"m15 15 1-1",key:"1t0d6s"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z",key:"1p0hjs"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m16 19 2 3",key:"xo31yx"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=Ne("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=Ne("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=Ne("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=Ne("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jx=Ne("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ih=Ne("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),sS="/api";async function bt(t,e={}){const n=await fetch(`${sS}${t}`,{headers:{"Content-Type":"application/json",...e.headers||{}},...e}),i=await n.json();if(!n.ok)throw new Error(i.error||`Request failed (${n.status})`);return i}const lt={getFields:()=>bt("/fields"),getHealth:(t="CS")=>bt(`/health?field=${encodeURIComponent(t)}`),getSyllabus:(t="CS")=>bt(`/syllabus?field=${encodeURIComponent(t)}`),getPapers:(t="CS")=>bt(`/papers?field=${encodeURIComponent(t)}`),getPaperDetail:(t,e="CS",n=!1)=>bt(`/papers/${encodeURIComponent(t)}?field=${encodeURIComponent(e)}&includeOut=${n?"1":"0"}`),solveAssist:t=>bt("/questions/solve-assist",{method:"POST",body:JSON.stringify(t)}),getMlMetrics:(t="CS")=>bt(`/ml/metrics?field=${encodeURIComponent(t)}`),classifyQuestion:t=>bt("/ml/classify",{method:"POST",body:JSON.stringify({text:t})}),retrainMl:()=>bt("/ml/retrain",{method:"POST"}),startExam:t=>bt("/exams/start",{method:"POST",body:JSON.stringify(t)}),saveExam:(t,e)=>bt(`/exams/${encodeURIComponent(t)}/save`,{method:"POST",body:JSON.stringify(e)}),submitExam:(t,e)=>bt(`/exams/${encodeURIComponent(t)}/submit`,{method:"POST",body:JSON.stringify(e)}),getExamHistory:(t=null)=>bt(`/exams/history${t?`?field=${encodeURIComponent(t)}`:""}`),getExamAttempt:t=>bt(`/exams/${encodeURIComponent(t)}`),getProgress:()=>bt("/progress"),saveProgress:t=>bt("/progress",{method:"POST",body:JSON.stringify(t)}),startStudySession:(t="CS")=>bt("/sessions/start",{method:"POST",body:JSON.stringify({field:t})}),heartbeatStudySession:(t,e)=>bt("/sessions/heartbeat",{method:"POST",body:JSON.stringify({sessionId:t,field:e})}),endStudySession:t=>bt("/sessions/end",{method:"POST",body:JSON.stringify({sessionId:t})}),getStudyCalendar:()=>bt("/sessions/calendar"),getLicenseStatus:()=>bt("/license/status"),verifyLicense:t=>bt("/license/verify",{method:"POST",body:JSON.stringify(t||{})}),getVerificationReport:()=>bt("/verification-report"),getSystemMetrics:()=>bt("/system/metrics"),optimizeSystemMemory:()=>bt("/system/optimize",{method:"POST"})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dh="187",rS=0,Tm=1,aS=2,Rl=1,ev=2,Ia=3,er=0,In=1,di=2,Gr=0,Va=1,bm=2,Am=3,Cm=4,oS=5,wr=100,lS=101,cS=102,uS=103,dS=104,fS=200,hS=201,pS=202,mS=203,tv=204,nv=205,gS=206,xS=207,vS=208,yS=209,_S=210,SS=211,MS=212,ES=213,wS=214,Wd=0,Xd=1,qd=2,co=3,$d=4,Yd=5,Kd=6,Qd=7,iv=0,TS=1,bS=2,$i=0,sv=1,rv=2,av=3,kh=4,ov=5,lv=6,cv=7,uv=300,Jr=301,uo=302,gu=303,xu=304,Zd=1e3,Xi=1001,Jd=1002,on=1003,AS=1004,Wo=1005,Rn=1006,vu=1007,xs=1008,zn=1009,dv=1010,fv=1011,fo=1012,Uh=1013,Li=1014,bi=1015,Ii=1016,Fh=1017,Oh=1018,ea=1020,hv=35902,pv=35899,mv=1021,gv=1022,Ai=1023,Ns=1026,vs=1027,xv=1028,zh=1029,tr=1030,Bh=1031,jh=1033,Nl=33776,Pl=33777,Ll=33778,Il=33779,ef=35840,tf=35841,nf=35842,sf=35843,rf=36196,af=37492,of=37496,lf=37488,cf=37489,cc=37490,uf=37491,df=37808,ff=37809,hf=37810,pf=37811,mf=37812,gf=37813,xf=37814,vf=37815,yf=37816,_f=37817,Sf=37818,Mf=37819,Ef=37820,wf=37821,Tf=36492,bf=36494,Af=36495,Cf=36283,Rf=36284,uc=36285,Nf=36286,CS=3200,Pf=0,RS=1,ps="",Fn="srgb",dc="srgb-linear",fc="linear",yt="srgb",yu=7680,NS=519,PS=512,LS=513,IS=514,vv=515,DS=516,kS=517,yv=518,_v=519,US=35044,Rm="300 es",hi=2e3,ho=2001;function FS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function hc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function OS(){const t=hc("canvas");return t.style.display="block",t}const Nm={};function Pm(...t){const e="THREE."+t.shift();console.log(e,...t)}function Sv(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ye(...t){t=Sv(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function gt(...t){t=Sv(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Dl(...t){const e=t.join(" ");e in Nm||(Nm[e]=!0,Ye(...t))}function zS(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const BS={[Wd]:Wd,[qd]:Kd,[$d]:$d,[co]:Yd,[Xd]:Xd,[Kd]:qd,[Qd]:Qd,[Yd]:co};class rr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_u=Math.PI/180,pc=180/Math.PI;function _o(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[t&255]+pn[t>>8&255]+pn[t>>16&255]+pn[t>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[n&63|128]+pn[n>>8&255]+"-"+pn[n>>16&255]+pn[n>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function ut(t,e,n){return Math.max(e,Math.min(n,t))}function jS(t,e){return(t%e+e)%e}function Su(t,e,n){return(1-n)*t+n*e}function HS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Hh(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function GS(t,e){if(e.constructor===Float32Array)return t;const n=Hh(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function VS(t,e){if(e.constructor===Float32Array)return t;const n=Hh(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Qh=class Qh{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qh.prototype.isVector2=!0;let at=Qh;class oa{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,o,l){let c=i[s+0],u=i[s+1],h=i[s+2],m=i[s+3],d=r[o+0],p=r[o+1],y=r[o+2],_=r[o+3];if(m!==_||c!==d||u!==p||h!==y){let x=c*d+u*p+h*y+m*_;x<0&&(d=-d,p=-p,y=-y,_=-_,x=-x);let f=1-l;if(x<.9995){const g=Math.acos(x),M=Math.sin(g);f=Math.sin(f*g)/M,l=Math.sin(l*g)/M,c=c*f+d*l,u=u*f+p*l,h=h*f+y*l,m=m*f+_*l}else{c=c*f+d*l,u=u*f+p*l,h=h*f+y*l,m=m*f+_*l;const g=1/Math.sqrt(c*c+u*u+h*h+m*m);c*=g,u*=g,h*=g,m*=g}}e[n]=c,e[n+1]=u,e[n+2]=h,e[n+3]=m}static multiplyQuaternionsFlat(e,n,i,s,r,o){const l=i[s],c=i[s+1],u=i[s+2],h=i[s+3],m=r[o],d=r[o+1],p=r[o+2],y=r[o+3];return e[n]=l*y+h*m+c*p-u*d,e[n+1]=c*y+h*d+u*m-l*p,e[n+2]=u*y+h*p+l*d-c*m,e[n+3]=h*y-l*m-c*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,c=Math.sin,u=l(i/2),h=l(s/2),m=l(r/2),d=c(i/2),p=c(s/2),y=c(r/2);switch(o){case"XYZ":this._x=d*h*m+u*p*y,this._y=u*p*m-d*h*y,this._z=u*h*y+d*p*m,this._w=u*h*m-d*p*y;break;case"YXZ":this._x=d*h*m+u*p*y,this._y=u*p*m-d*h*y,this._z=u*h*y-d*p*m,this._w=u*h*m+d*p*y;break;case"ZXY":this._x=d*h*m-u*p*y,this._y=u*p*m+d*h*y,this._z=u*h*y+d*p*m,this._w=u*h*m-d*p*y;break;case"ZYX":this._x=d*h*m-u*p*y,this._y=u*p*m+d*h*y,this._z=u*h*y-d*p*m,this._w=u*h*m+d*p*y;break;case"YZX":this._x=d*h*m+u*p*y,this._y=u*p*m+d*h*y,this._z=u*h*y-d*p*m,this._w=u*h*m-d*p*y;break;case"XZY":this._x=d*h*m-u*p*y,this._y=u*p*m-d*h*y,this._z=u*h*y+d*p*m,this._w=u*h*m+d*p*y;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],s=n[4],r=n[8],o=n[1],l=n[5],c=n[9],u=n[2],h=n[6],m=n[10],d=i+l+m;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-u)*p,this._z=(o-s)*p}else if(i>l&&i>m){const p=2*Math.sqrt(1+i-l-m);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+u)/p}else if(l>m){const p=2*Math.sqrt(1+l-i-m);this._w=(r-u)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+m-i-l);this._w=(o-s)/p,this._x=(r+u)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,s=e._y,r=e._z,o=e._w,l=n._x,c=n._y,u=n._z,h=n._w;return this._x=i*h+o*l+s*u-r*c,this._y=s*h+o*c+r*l-i*u,this._z=r*h+o*u+i*c-s*l,this._w=o*h-i*l-s*c-r*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let c=1-n;if(l<.9995){const u=Math.acos(l),h=Math.sin(u);c=Math.sin(c*u)/h,n=Math.sin(n*u)/h,this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+o*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Zh=class Zh{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Lm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Lm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,c=e.w,u=2*(o*s-l*i),h=2*(l*n-r*s),m=2*(r*i-o*n);return this.x=n+c*u+o*m-l*h,this.y=i+c*h+l*u-r*m,this.z=s+c*m+r*h-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this.z=ut(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this.z=ut(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,s=e.y,r=e.z,o=n.x,l=n.y,c=n.z;return this.x=s*c-r*l,this.y=r*o-i*c,this.z=i*l-s*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mu.copy(this).projectOnVector(e),this.sub(Mu)}reflect(e){return this.sub(Mu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zh.prototype.isVector3=!0;let q=Zh;const Mu=new q,Lm=new oa,Jh=class Jh{constructor(e,n,i,s,r,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,l,c,u)}set(e,n,i,s,r,o,l,c,u){const h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=n,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],l=i[3],c=i[6],u=i[1],h=i[4],m=i[7],d=i[2],p=i[5],y=i[8],_=s[0],x=s[3],f=s[6],g=s[1],M=s[4],S=s[7],b=s[2],C=s[5],v=s[8];return r[0]=o*_+l*g+c*b,r[3]=o*x+l*M+c*C,r[6]=o*f+l*S+c*v,r[1]=u*_+h*g+m*b,r[4]=u*x+h*M+m*C,r[7]=u*f+h*S+m*v,r[2]=d*_+p*g+y*b,r[5]=d*x+p*M+y*C,r[8]=d*f+p*S+y*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],u=e[7],h=e[8];return n*o*h-n*l*u-i*r*h+i*l*c+s*r*u-s*o*c}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],u=e[7],h=e[8],m=h*o-l*u,d=l*c-h*r,p=u*r-o*c,y=n*m+i*d+s*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/y;return e[0]=m*_,e[1]=(s*u-h*i)*_,e[2]=(l*i-s*o)*_,e[3]=d*_,e[4]=(h*n-s*c)*_,e[5]=(s*r-l*n)*_,e[6]=p*_,e[7]=(i*c-u*n)*_,e[8]=(o*n-i*r)*_,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,o,l){const c=Math.cos(r),u=Math.sin(r);return this.set(i*c,i*u,-i*(c*o+u*l)+o+e,-s*u,s*c,-s*(-u*o+c*l)+l+n,0,0,1),this}scale(e,n){return Dl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eu.makeScale(e,n)),this}rotate(e){return Dl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eu.makeRotation(-e)),this}translate(e,n){return Dl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jh.prototype.isMatrix3=!0;let Qe=Jh;const Eu=new Qe,Im=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dm=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function WS(){const t={enabled:!0,workingColorSpace:dc,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?fc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[dc]:{primaries:e,whitePoint:i,transfer:fc,toXYZ:Im,fromXYZ:Dm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:Im,fromXYZ:Dm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),t}const ct=WS();function Yi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Vr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let fr;class XS{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fr===void 0&&(fr=hc("canvas")),fr.width=e.width,fr.height=e.height;const s=fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=fr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=hc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Yi(n[i]/255)*255):n[i]=Yi(n[i]);return{data:n,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qS=0;class Gh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qS++}),this.uuid=_o(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(wu(s[o].image)):r.push(wu(s[o]))}else r=wu(s);i.url=r}return n||(e.images[this.uuid]=i),i}}function wu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?XS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let $S=0;const Tu=new q;class xn extends rr{constructor(e=xn.DEFAULT_IMAGE,n=xn.DEFAULT_MAPPING,i=Xi,s=Xi,r=Rn,o=xs,l=Ai,c=zn,u=xn.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$S++}),this.uuid=_o(),this.name="",this.source=new Gh(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tu).x}get height(){return this.source.getSize(Tu).y}get depth(){return this.source.getSize(Tu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ye(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Ye(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zd:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case Jd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zd:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case Jd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=uv;xn.DEFAULT_ANISOTROPY=1;const ep=class ep{constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r;const c=e.elements,u=c[0],h=c[4],m=c[8],d=c[1],p=c[5],y=c[9],_=c[2],x=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(m-_)<.01&&Math.abs(y-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+_)<.1&&Math.abs(y+x)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(u+1)/2,S=(p+1)/2,b=(f+1)/2,C=(h+d)/4,v=(m+_)/4,E=(y+x)/4;return M>S&&M>b?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=C/i,r=v/i):S>b?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=C/s,r=E/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=v/r,s=E/r),this.set(i,s,r,n),this}let g=Math.sqrt((x-y)*(x-y)+(m-_)*(m-_)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(x-y)/g,this.y=(m-_)/g,this.z=(d-h)/g,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this.z=ut(this.z,e.z,n.z),this.w=ut(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this.z=ut(this.z,e,n),this.w=ut(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ep.prototype.isVector4=!0;let kt=ep;class YS extends rr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new kt(0,0,e,n),this.scissorTest=!1,this.viewport=new kt(0,0,e,n),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:e,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new Gh(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ni extends YS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Mv extends xn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class KS extends xn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Sc=class Sc{constructor(e,n,i,s,r,o,l,c,u,h,m,d,p,y,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,l,c,u,h,m,d,p,y,_,x)}set(e,n,i,s,r,o,l,c,u,h,m,d,p,y,_,x){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=l,f[13]=c,f[2]=u,f[6]=h,f[10]=m,f[14]=d,f[3]=p,f[7]=y,f[11]=_,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,s=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),o=1/hr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){const d=o*h,p=o*m,y=l*h,_=l*m;n[0]=c*h,n[4]=-c*m,n[8]=u,n[1]=p+y*u,n[5]=d-_*u,n[9]=-l*c,n[2]=_-d*u,n[6]=y+p*u,n[10]=o*c}else if(e.order==="YXZ"){const d=c*h,p=c*m,y=u*h,_=u*m;n[0]=d+_*l,n[4]=y*l-p,n[8]=o*u,n[1]=o*m,n[5]=o*h,n[9]=-l,n[2]=p*l-y,n[6]=_+d*l,n[10]=o*c}else if(e.order==="ZXY"){const d=c*h,p=c*m,y=u*h,_=u*m;n[0]=d-_*l,n[4]=-o*m,n[8]=y+p*l,n[1]=p+y*l,n[5]=o*h,n[9]=_-d*l,n[2]=-o*u,n[6]=l,n[10]=o*c}else if(e.order==="ZYX"){const d=o*h,p=o*m,y=l*h,_=l*m;n[0]=c*h,n[4]=y*u-p,n[8]=d*u+_,n[1]=c*m,n[5]=_*u+d,n[9]=p*u-y,n[2]=-u,n[6]=l*c,n[10]=o*c}else if(e.order==="YZX"){const d=o*c,p=o*u,y=l*c,_=l*u;n[0]=c*h,n[4]=_-d*m,n[8]=y*m+p,n[1]=m,n[5]=o*h,n[9]=-l*h,n[2]=-u*h,n[6]=p*m+y,n[10]=d-_*m}else if(e.order==="XZY"){const d=o*c,p=o*u,y=l*c,_=l*u;n[0]=c*h,n[4]=-m,n[8]=u*h,n[1]=d*m+_,n[5]=o*h,n[9]=p*m-y,n[2]=y*m-p,n[6]=l*h,n[10]=_*m+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(QS,e,ZS)}lookAt(e,n,i){const s=this.elements;return Dn.subVectors(e,n),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ss.crossVectors(i,Dn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ss.crossVectors(i,Dn)),ss.normalize(),Xo.crossVectors(Dn,ss),s[0]=ss.x,s[4]=Xo.x,s[8]=Dn.x,s[1]=ss.y,s[5]=Xo.y,s[9]=Dn.y,s[2]=ss.z,s[6]=Xo.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],l=i[4],c=i[8],u=i[12],h=i[1],m=i[5],d=i[9],p=i[13],y=i[2],_=i[6],x=i[10],f=i[14],g=i[3],M=i[7],S=i[11],b=i[15],C=s[0],v=s[4],E=s[8],N=s[12],R=s[1],L=s[5],k=s[9],z=s[13],P=s[2],I=s[6],G=s[10],U=s[14],X=s[3],V=s[7],$=s[11],te=s[15];return r[0]=o*C+l*R+c*P+u*X,r[4]=o*v+l*L+c*I+u*V,r[8]=o*E+l*k+c*G+u*$,r[12]=o*N+l*z+c*U+u*te,r[1]=h*C+m*R+d*P+p*X,r[5]=h*v+m*L+d*I+p*V,r[9]=h*E+m*k+d*G+p*$,r[13]=h*N+m*z+d*U+p*te,r[2]=y*C+_*R+x*P+f*X,r[6]=y*v+_*L+x*I+f*V,r[10]=y*E+_*k+x*G+f*$,r[14]=y*N+_*z+x*U+f*te,r[3]=g*C+M*R+S*P+b*X,r[7]=g*v+M*L+S*I+b*V,r[11]=g*E+M*k+S*G+b*$,r[15]=g*N+M*z+S*U+b*te,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],c=e[9],u=e[13],h=e[2],m=e[6],d=e[10],p=e[14],y=e[3],_=e[7],x=e[11],f=e[15],g=c*p-u*d,M=l*p-u*m,S=l*d-c*m,b=o*p-u*h,C=o*d-c*h,v=o*m-l*h;return n*(_*g-x*M+f*S)-i*(y*g-x*b+f*C)+s*(y*M-_*b+f*v)-r*(y*S-_*C+x*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10];return n*(o*h-l*u)-i*(r*h-l*c)+s*(r*u-o*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],u=e[7],h=e[8],m=e[9],d=e[10],p=e[11],y=e[12],_=e[13],x=e[14],f=e[15],g=n*l-i*o,M=n*c-s*o,S=n*u-r*o,b=i*c-s*l,C=i*u-r*l,v=s*u-r*c,E=h*_-m*y,N=h*x-d*y,R=h*f-p*y,L=m*x-d*_,k=m*f-p*_,z=d*f-p*x,P=g*z-M*k+S*L+b*R-C*N+v*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return e[0]=(l*z-c*k+u*L)*I,e[1]=(s*k-i*z-r*L)*I,e[2]=(_*v-x*C+f*b)*I,e[3]=(d*C-m*v-p*b)*I,e[4]=(c*R-o*z-u*N)*I,e[5]=(n*z-s*R+r*N)*I,e[6]=(x*S-y*v-f*M)*I,e[7]=(h*v-d*S+p*M)*I,e[8]=(o*k-l*R+u*E)*I,e[9]=(i*R-n*k-r*E)*I,e[10]=(y*C-_*S+f*g)*I,e[11]=(m*S-h*C-p*g)*I,e[12]=(l*N-o*L-c*E)*I,e[13]=(n*L-i*N+s*E)*I,e[14]=(_*M-y*b-x*g)*I,e[15]=(h*b-m*M+d*g)*I,this}scale(e){const n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=e.x,l=e.y,c=e.z,u=r*o,h=r*l;return this.set(u*o+i,u*l-s*c,u*c+s*l,0,u*l+s*c,h*l+i,h*c-s*o,0,u*c-s*l,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){const s=this.elements,r=n._x,o=n._y,l=n._z,c=n._w,u=r+r,h=o+o,m=l+l,d=r*u,p=r*h,y=r*m,_=o*h,x=o*m,f=l*m,g=c*u,M=c*h,S=c*m,b=i.x,C=i.y,v=i.z;return s[0]=(1-(_+f))*b,s[1]=(p+S)*b,s[2]=(y-M)*b,s[3]=0,s[4]=(p-S)*C,s[5]=(1-(d+f))*C,s[6]=(x+g)*C,s[7]=0,s[8]=(y+M)*v,s[9]=(x-g)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let o=hr.set(s[0],s[1],s[2]).length();const l=hr.set(s[4],s[5],s[6]).length(),c=hr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),si.copy(this);const u=1/o,h=1/l,m=1/c;return si.elements[0]*=u,si.elements[1]*=u,si.elements[2]*=u,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=m,si.elements[9]*=m,si.elements[10]*=m,n.setFromRotationMatrix(si),i.x=o,i.y=l,i.z=c,this}makePerspective(e,n,i,s,r,o,l=hi,c=!1){const u=this.elements,h=2*r/(n-e),m=2*r/(i-s),d=(n+e)/(n-e),p=(i+s)/(i-s);let y,_;if(c)y=r/(o-r),_=o*r/(o-r);else if(l===hi)y=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===ho)y=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=m,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,s,r,o,l=hi,c=!1){const u=this.elements,h=2/(n-e),m=2/(i-s),d=-(n+e)/(n-e),p=-(i+s)/(i-s);let y,_;if(c)y=1/(o-r),_=o/(o-r);else if(l===hi)y=-2/(o-r),_=-(o+r)/(o-r);else if(l===ho)y=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=m,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=y,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Sc.prototype.isMatrix4=!0;let Pt=Sc;const hr=new q,si=new Pt,QS=new q(0,0,0),ZS=new q(1,1,1),ss=new q,Xo=new q,Dn=new q,km=new Pt,Um=new oa;class Ps{constructor(e=0,n=0,i=0,s=Ps.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],l=s[8],c=s[1],u=s[5],h=s[9],m=s[2],d=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return km.makeRotationFromQuaternion(e),this.setFromRotationMatrix(km,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Um.setFromEuler(this),this.setFromQuaternion(Um,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ps.DEFAULT_ORDER="XYZ";class Ev{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let JS=0;const Fm=new q,pr=new oa,Ui=new Pt,qo=new q,Ma=new q,eM=new q,tM=new oa,Om=new q(1,0,0),zm=new q(0,1,0),Bm=new q(0,0,1),jm={type:"added"},nM={type:"removed"},mr={type:"childadded",child:null},bu={type:"childremoved",child:null};class $t extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:JS++}),this.uuid=_o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const e=new q,n=new Ps,i=new oa,s=new q(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Qe}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=$t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ev,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return pr.setFromAxisAngle(e,n),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,n){return pr.setFromAxisAngle(e,n),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Om,e)}rotateY(e){return this.rotateOnAxis(zm,e)}rotateZ(e){return this.rotateOnAxis(Bm,e)}translateOnAxis(e,n){return Fm.copy(e).applyQuaternion(this.quaternion),this.position.add(Fm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Om,e)}translateY(e){return this.translateOnAxis(zm,e)}translateZ(e){return this.translateOnAxis(Bm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?qo.copy(e):qo.set(e,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Ma,qo,this.up):Ui.lookAt(qo,Ma,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Ui),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jm),mr.child=e,this.dispatchEvent(mr),mr.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(nM),bu.child=e,this.dispatchEvent(bu),bu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jm),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,e,eM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,tM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){const m=c[u];r(e.shapes,m)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(r(e.animations,c))}}if(n){const l=o(e.geometries),c=o(e.materials),u=o(e.textures),h=o(e.images),m=o(e.shapes),d=o(e.skeletons),p=o(e.animations),y=o(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),y.length>0&&(i.nodes=y)}return i.object=s,i;function o(l){const c=[];for(const u in l){const h=l[u];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}$t.DEFAULT_UP=new q(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class bn extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iM={type:"move"};class Au{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,o=null;const l=this._targetRay,c=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const _ of e.hand.values()){const x=n.getJointPose(_,i),f=this._getHandJoint(u,_);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}const h=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],d=h.position.distanceTo(m.position),p=.02,y=.005;u.inputState.pinching&&d>p+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(iM)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new bn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const wv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},$o={h:0,s:0,l:0};function Cu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class rt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=ct.workingColorSpace){return this.r=e,this.g=n,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=ct.workingColorSpace){if(e=jS(e,1),n=ut(n,0,1),i=ut(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Cu(o,r,e+1/3),this.g=Cu(o,r,e),this.b=Cu(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,n=Fn){function i(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Fn){const i=wv[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return ct.workingToColorSpace(mn.copy(this),e),Math.round(ut(mn.r*255,0,255))*65536+Math.round(ut(mn.g*255,0,255))*256+Math.round(ut(mn.b*255,0,255))}getHexString(e=Fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ct.workingColorSpace){ct.workingToColorSpace(mn.copy(this),n);const i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),l=Math.min(i,s,r);let c,u;const h=(l+o)/2;if(l===o)c=0,u=0;else{const m=o-l;switch(u=h<=.5?m/(o+l):m/(2-o-l),o){case i:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-i)/m+2;break;case r:c=(i-s)/m+4;break}c/=6}return e.h=c,e.s=u,e.l=h,e}getRGB(e,n=ct.workingColorSpace){return ct.workingToColorSpace(mn.copy(this),n),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Fn){ct.workingToColorSpace(mn.copy(this),e);const n=mn.r,i=mn.g,s=mn.b;return e!==Fn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+n,rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(rs),e.getHSL($o);const i=Su(rs.h,$o.h,n),s=Su(rs.s,$o.s,n),r=Su(rs.l,$o.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new rt;rt.NAMES=wv;class Vh{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new rt(e),this.density=n}clone(){return new Vh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sM extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ps,this.environmentIntensity=1,this.environmentRotation=new Ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const ri=new q,Fi=new q,Ru=new q,Oi=new q,gr=new q,xr=new q,Hm=new q,Nu=new q,Pu=new q,Lu=new q,Iu=new kt,Du=new kt,ku=new kt;class fi{constructor(e=new q,n=new q,i=new q){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),ri.subVectors(e,n),s.cross(ri);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){ri.subVectors(s,n),Fi.subVectors(i,n),Ru.subVectors(e,n);const o=ri.dot(ri),l=ri.dot(Fi),c=ri.dot(Ru),u=Fi.dot(Fi),h=Fi.dot(Ru),m=o*u-l*l;if(m===0)return r.set(0,0,0),null;const d=1/m,p=(u*c-l*h)*d,y=(o*h-l*c)*d;return r.set(1-p-y,y,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,n,i,s,r,o,l,c){return this.getBarycoord(e,n,i,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(o,Oi.y),c.addScaledVector(l,Oi.z),c)}static getInterpolatedAttribute(e,n,i,s,r,o){return Iu.setScalar(0),Du.setScalar(0),ku.setScalar(0),Iu.fromBufferAttribute(e,n),Du.fromBufferAttribute(e,i),ku.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Iu,r.x),o.addScaledVector(Du,r.y),o.addScaledVector(ku,r.z),o}static isFrontFacing(e,n,i,s){return ri.subVectors(i,n),Fi.subVectors(e,n),ri.cross(Fi).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ri.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return fi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return fi.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,s=this.b,r=this.c;let o,l;gr.subVectors(s,i),xr.subVectors(r,i),Nu.subVectors(e,i);const c=gr.dot(Nu),u=xr.dot(Nu);if(c<=0&&u<=0)return n.copy(i);Pu.subVectors(e,s);const h=gr.dot(Pu),m=xr.dot(Pu);if(h>=0&&m<=h)return n.copy(s);const d=c*m-h*u;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),n.copy(i).addScaledVector(gr,o);Lu.subVectors(e,r);const p=gr.dot(Lu),y=xr.dot(Lu);if(y>=0&&p<=y)return n.copy(r);const _=p*u-c*y;if(_<=0&&u>=0&&y<=0)return l=u/(u-y),n.copy(i).addScaledVector(xr,l);const x=h*y-p*m;if(x<=0&&m-h>=0&&p-y>=0)return Hm.subVectors(r,s),l=(m-h)/(m-h+(p-y)),n.copy(s).addScaledVector(Hm,l);const f=1/(x+_+d);return o=_*f,l=d*f,n.copy(i).addScaledVector(gr,o).addScaledVector(xr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class So{constructor(e=new q(1/0,1/0,1/0),n=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ai.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ai.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ai.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yo.copy(i.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ea),Ko.subVectors(this.max,Ea),vr.subVectors(e.a,Ea),yr.subVectors(e.b,Ea),_r.subVectors(e.c,Ea),as.subVectors(yr,vr),os.subVectors(_r,yr),Fs.subVectors(vr,_r);let n=[0,-as.z,as.y,0,-os.z,os.y,0,-Fs.z,Fs.y,as.z,0,-as.x,os.z,0,-os.x,Fs.z,0,-Fs.x,-as.y,as.x,0,-os.y,os.x,0,-Fs.y,Fs.x,0];return!Uu(n,vr,yr,_r,Ko)||(n=[1,0,0,0,1,0,0,0,1],!Uu(n,vr,yr,_r,Ko))?!1:(Qo.crossVectors(as,os),n=[Qo.x,Qo.y,Qo.z],Uu(n,vr,yr,_r,Ko))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zi=[new q,new q,new q,new q,new q,new q,new q,new q],ai=new q,Yo=new So,vr=new q,yr=new q,_r=new q,as=new q,os=new q,Fs=new q,Ea=new q,Ko=new q,Qo=new q,Os=new q;function Uu(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Os.fromArray(t,r);const l=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),c=e.dot(Os),u=n.dot(Os),h=i.dot(Os);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>l)return!1}return!0}const Xt=new q,Zo=new at;let rM=0;class $s extends rr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rM++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=US,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=e!==void 0?Hh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Zo.fromBufferAttribute(this,n),Zo.applyMatrix3(e),this.setXY(n,Zo.x,Zo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix3(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix4(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyNormalMatrix(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.transformDirection(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):GS(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):VS(e,this.array)}}class Tv extends $s{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class bv extends $s{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Rt extends $s{constructor(e,n,i){super(new Float32Array(e),n,i)}}const aM=new So,wa=new q,Fu=new q;class Oc{constructor(e=new q,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):aM.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);const n=wa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(wa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Fu)),this.expandByPoint(wa.copy(e.center).sub(Fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let oM=0;const qn=new Pt,Ou=new $t,Sr=new q,kn=new So,Ta=new So,tn=new q;class En extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=_o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(FS(e)?bv:Tv)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,n,i){return qn.makeTranslation(e,n,i),this.applyMatrix4(qn),this}scale(e,n,i){return qn.makeScale(e,n,i),this.applyMatrix4(qn),this}lookAt(e){return Ou.lookAt(e),Ou.updateMatrix(),this.applyMatrix4(Ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(i,3))}else{const i=Math.min(e.length,n.count);for(let s=0;s<i;s++){const r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new So);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const l=n[r];Ta.setFromBufferAttribute(l),this.morphTargetsRelative?(tn.addVectors(kn.min,Ta.min),kn.expandByPoint(tn),tn.addVectors(kn.max,Ta.max),kn.expandByPoint(tn)):(kn.expandByPoint(Ta.min),kn.expandByPoint(Ta.max))}kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(tn));if(n)for(let r=0,o=n.length;r<o;r++){const l=n[r],c=this.morphTargetsRelative;for(let u=0,h=l.count;u<h;u++)tn.fromBufferAttribute(l,u),c&&(Sr.fromBufferAttribute(e,u),tn.add(Sr)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new $s(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const l=[],c=[],u=new Uint8Array(i.count);for(let N=0;N<i.count;N++)l[N]=new q,c[N]=new q;const h=new q,m=new q,d=new q,p=new at,y=new at,_=new at,x=new q,f=new q;function g(N,R,L){u[N]=u[R]=u[L]=1,h.fromBufferAttribute(i,N),m.fromBufferAttribute(i,R),d.fromBufferAttribute(i,L),p.fromBufferAttribute(r,N),y.fromBufferAttribute(r,R),_.fromBufferAttribute(r,L),m.sub(h),d.sub(h),y.sub(p),_.sub(p);const k=1/(y.x*_.y-_.x*y.y);isFinite(k)&&(x.copy(m).multiplyScalar(_.y).addScaledVector(d,-y.y).multiplyScalar(k),f.copy(d).multiplyScalar(y.x).addScaledVector(m,-_.x).multiplyScalar(k),l[N].add(x),l[R].add(x),l[L].add(x),c[N].add(f),c[R].add(f),c[L].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let N=0,R=M.length;N<R;++N){const L=M[N],k=L.start,z=L.count;for(let P=k,I=k+z;P<I;P+=3)g(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const S=new q,b=new q,C=new q,v=new q;function E(N){C.fromBufferAttribute(s,N),v.copy(C);const R=l[N];S.copy(R),S.sub(C.multiplyScalar(C.dot(R))).normalize(),b.crossVectors(v,R);const k=b.dot(c[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,k)}for(let N=0,R=i.count;N<R;++N)u[N]&&E(N);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new $s(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new q,r=new q,o=new q,l=new q,c=new q,u=new q,h=new q,m=new q;if(e)for(let d=0,p=e.count;d<p;d+=3){const y=e.getX(d+0),_=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(n,y),r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,x),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,_),u.fromBufferAttribute(i,x),l.add(h),c.add(h),u.add(h),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(x,u.x,u.y,u.z)}else for(let d=0,p=n.count;d<p;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,r),m.subVectors(s,r),h.cross(m),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)tn.fromBufferAttribute(e,n),tn.normalize(),e.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function e(l,c){const u=l.array,h=l.itemSize,m=l.normalized,d=new u.constructor(c.length*h);let p=0,y=0;for(let _=0,x=c.length;_<x;_++){l.isInterleavedBufferAttribute?p=c[_]*l.data.stride+l.offset:p=c[_]*h;for(let f=0;f<h;f++)d[y++]=u[p++]}return new $s(d,h,m)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new En,i=this.index.array,s=this.attributes;for(const l in s){const c=s[l],u=e(c,i);n.setAttribute(l,u)}const r=this.morphAttributes;for(const l in r){const c=[],u=r[l];for(let h=0,m=u.length;h<m;h++){const d=u[h],p=e(d,i);c.push(p)}n.morphAttributes[l]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const u=o[l];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],h=[];for(let m=0,d=u.length;m<d;m++){const p=u[m];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const u in s){const h=s[u];this.setAttribute(u,h.clone(n))}const r=e.morphAttributes;for(const u in r){const h=[],m=r[u];for(let d=0,p=m.length;d<p;d++)h.push(m[d].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,h=o.length;u<h;u++){const m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zu=new q,lM=new q,cM=new Qe;class ds{constructor(e=new q(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const s=zu.subVectors(i,n).cross(lM.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const s=e.delta(zu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||cM.getNormalMatrix(e),s=this.coplanarPoint(zu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let uM=0;class la extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uM++}),this.uuid=_o(),this.name="",this.type="Material",this.blending=Va,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tv,this.blendDst=nv,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=NS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yu,this.stencilZFail=yu,this.stencilZPass=yu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ye(`Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Ye(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const l in r){const c=r[l];delete c.metadata,o.push(c)}return o}if(n){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ds().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Bi=new q,Bu=new q,Jo=new q,el=new q;class Av{constructor(e=new q,n=new q(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Bi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,n),Bi.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Bu.copy(e).add(n).multiplyScalar(.5),Jo.copy(n).sub(e).normalize(),el.copy(this.origin).sub(Bu);const r=e.distanceTo(n)*.5,o=-this.direction.dot(Jo),l=el.dot(this.direction),c=-el.dot(Jo),u=el.lengthSq(),h=Math.abs(1-o*o);let m,d,p,y;if(h>0)if(m=o*c-l,d=o*l-c,y=r*h,m>=0)if(d>=-y)if(d<=y){const _=1/h;m*=_,d*=_,p=m*(m+o*d+2*l)+d*(o*m+d+2*c)+u}else d=r,m=Math.max(0,-(o*d+l)),p=-m*m+d*(d+2*c)+u;else d=-r,m=Math.max(0,-(o*d+l)),p=-m*m+d*(d+2*c)+u;else d<=-y?(m=Math.max(0,-(-o*r+l)),d=m>0?-r:Math.min(Math.max(-r,-c),r),p=-m*m+d*(d+2*c)+u):d<=y?(m=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+u):(m=Math.max(0,-(o*r+l)),d=m>0?r:Math.min(Math.max(-r,-c),r),p=-m*m+d*(d+2*c)+u);else d=o>0?-r:r,m=Math.max(0,-(o*d+l)),p=-m*m+d*(d+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Bu).addScaledVector(Jo,d),p}intersectSphere(e,n){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);const i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,o,l,c;const u=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(e.min.z-d.z)*m,c=(e.max.z-d.z)*m):(l=(e.max.z-d.z)*m,c=(e.min.z-d.z)*m),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,n,i,s,r){const o=this.origin,l=this.direction,c=l.x,u=l.y,h=l.z,m=e.x-o.x,d=e.y-o.y,p=e.z-o.z,y=n.x-o.x,_=n.y-o.y,x=n.z-o.z,f=i.x-o.x,g=i.y-o.y,M=i.z-o.z,S=Math.abs(c),b=Math.abs(u),C=Math.abs(h);let v,E,N,R,L,k,z,P,I,G,U,X;if(S>=b&&S>=C?(N=c,k=m,I=y,X=f,c>=0?(v=u,E=h,R=d,L=p,z=_,P=x,G=g,U=M):(v=h,E=u,R=p,L=d,z=x,P=_,G=M,U=g)):b>=C?(N=u,k=d,I=_,X=g,u>=0?(v=h,E=c,R=p,L=m,z=x,P=y,G=M,U=f):(v=c,E=h,R=m,L=p,z=y,P=x,G=f,U=M)):(N=h,k=p,I=x,X=M,h>=0?(v=c,E=u,R=m,L=d,z=y,P=_,G=f,U=g):(v=u,E=c,R=d,L=m,z=_,P=y,G=g,U=f)),N===0)return null;const V=v/N,$=E/N,te=1/N,pe=R-V*k,Fe=L-$*k,J=z-V*I,ve=P-$*I,le=G-V*X,ke=U-$*X,Me=le*ve-ke*J,de=pe*ke-Fe*le,ze=J*Fe-ve*pe;if(s){if(Me<0||de<0||ze<0)return null}else if((Me<0||de<0||ze<0)&&(Me>0||de>0||ze>0))return null;const Ie=Me+de+ze;if(Ie===0)return null;const We=te*(Me*k+de*I+ze*X);return(Ie>0?We<0:We>0)?null:this.at(We/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kl extends la{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.combine=iv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gm=new Pt,zs=new Av,tl=new Oc,Vm=new q,nl=new q,il=new q,sl=new q,ju=new q,rl=new q,Wm=new q,al=new q;class $e extends $t{constructor(e=new En,n=new kl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){rl.set(0,0,0);for(let c=0,u=r.length;c<u;c++){const h=l[c],m=r[c];h!==0&&(ju.fromBufferAttribute(m,e),o?rl.addScaledVector(ju,h):rl.addScaledVector(ju.sub(n),h))}n.add(rl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(tl.containsPoint(zs.origin)===!1&&(zs.intersectSphere(tl,Vm)===null||zs.origin.distanceToSquared(Vm)>(e.far-e.near)**2))&&(Gm.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Gm),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,zs)))}_computeIntersections(e,n,i){let s;const r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let y=0,_=d.length;y<_;y++){const x=d[y],f=o[x.materialIndex],g=Math.max(x.start,p.start),M=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let S=g,b=M;S<b;S+=3){const C=l.getX(S),v=l.getX(S+1),E=l.getX(S+2);s=ol(this,f,e,i,u,h,m,C,v,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{const y=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let x=y,f=_;x<f;x+=3){const g=l.getX(x),M=l.getX(x+1),S=l.getX(x+2);s=ol(this,o,e,i,u,h,m,g,M,S),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,_=d.length;y<_;y++){const x=d[y],f=o[x.materialIndex],g=Math.max(x.start,p.start),M=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let S=g,b=M;S<b;S+=3){const C=S,v=S+1,E=S+2;s=ol(this,f,e,i,u,h,m,C,v,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{const y=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let x=y,f=_;x<f;x+=3){const g=x,M=x+1,S=x+2;s=ol(this,o,e,i,u,h,m,g,M,S),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}}}function dM(t,e,n,i,s,r,o,l){let c;if(e.side===In?c=i.intersectTriangle(o,r,s,!0,l):c=i.intersectTriangle(s,r,o,e.side===er,l),c===null)return null;al.copy(l),al.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(al);return u<n.near||u>n.far?null:{distance:u,point:al.clone(),object:t}}function ol(t,e,n,i,s,r,o,l,c,u){t.getVertexPosition(l,nl),t.getVertexPosition(c,il),t.getVertexPosition(u,sl);const h=dM(t,e,n,i,nl,il,sl,Wm);if(h){const m=new q;fi.getBarycoord(Wm,nl,il,sl,m),s&&(h.uv=fi.getInterpolatedAttribute(s,l,c,u,m,new at)),r&&(h.uv1=fi.getInterpolatedAttribute(r,l,c,u,m,new at)),o&&(h.normal=fi.getInterpolatedAttribute(o,l,c,u,m,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:l,b:c,c:u,normal:new q,materialIndex:0};fi.getNormal(nl,il,sl,d.normal),h.face=d,h.barycoord=m}return h}class fM extends xn{constructor(e=null,n=1,i=1,s,r,o,l,c,u=on,h=on,m,d){super(null,o,l,c,u,h,s,r,m,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Bs=new Oc,hM=new at(.5,.5),ll=new q;class po{constructor(e=new ds,n=new ds,i=new ds,s=new ds,r=new ds,o=new ds){this.planes=[e,n,i,s,r,o]}set(e,n,i,s,r,o){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=hi,i=!1){const s=this.planes,r=e.elements,o=r[0],l=r[1],c=r[2],u=r[3],h=r[4],m=r[5],d=r[6],p=r[7],y=r[8],_=r[9],x=r[10],f=r[11],g=r[12],M=r[13],S=r[14],b=r[15];if(s[0].setComponents(u-o,p-h,f-y,b-g).normalize(),s[1].setComponents(u+o,p+h,f+y,b+g).normalize(),s[2].setComponents(u+l,p+m,f+_,b+M).normalize(),s[3].setComponents(u-l,p-m,f-_,b-M).normalize(),i)s[4].setComponents(c,d,x,S).normalize(),s[5].setComponents(u-c,p-d,f-x,b-S).normalize();else if(s[4].setComponents(u-c,p-d,f-x,b-S).normalize(),n===hi)s[5].setComponents(u+c,p+d,f+x,b+S).normalize();else if(n===ho)s[5].setComponents(c,d,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);const n=hM.distanceTo(e.center);return Bs.radius=.7071067811865476+n,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){const n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(ll.x=s.normal.x>0?e.max.x:e.min.x,ll.y=s.normal.y>0?e.max.y:e.min.y,ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Xm=new Pt;class Wh{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){const r=n[s];Xm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new po),i[s].setFromProjectionMatrix(Xm,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new po),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new Wh().copy(this)}}class Cv extends la{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const mc=new q,gc=new q,qm=new Pt,ba=new Av,cl=new Oc,Hu=new q,$m=new q;class Ym extends $t{constructor(e=new En,n=new Cv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)mc.fromBufferAttribute(n,s-1),gc.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=mc.distanceTo(gc);e.setAttribute("lineDistance",new Rt(i,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,e.ray.intersectsSphere(cl)===!1)return;qm.copy(s).invert(),ba.copy(e.ray).applyMatrix4(qm);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,u=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const p=Math.max(0,o.start),y=Math.min(h.count,o.start+o.count);for(let _=p,x=y-1;_<x;_+=u){const f=h.getX(_),g=h.getX(_+1),M=ul(this,e,ba,c,f,g,_);M&&n.push(M)}if(this.isLineLoop){const _=h.getX(y-1),x=h.getX(p),f=ul(this,e,ba,c,_,x,y-1);f&&n.push(f)}}else{const p=Math.max(0,o.start),y=Math.min(d.count,o.start+o.count);for(let _=p,x=y-1;_<x;_+=u){const f=ul(this,e,ba,c,_,_+1,_);f&&n.push(f)}if(this.isLineLoop){const _=ul(this,e,ba,c,y-1,p,y-1);_&&n.push(_)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function ul(t,e,n,i,s,r,o){const l=t.geometry.attributes.position;if(mc.fromBufferAttribute(l,s),gc.fromBufferAttribute(l,r),n.distanceSqToSegment(mc,gc,Hu,$m)>i)return;Hu.applyMatrix4(t.matrixWorld);const u=e.ray.origin.distanceTo(Hu);if(!(u<e.near||u>e.far))return{distance:u,point:$m.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}class Rv extends xn{constructor(e=[],n=Jr,i,s,r,o,l,c,u,h){super(e,n,i,s,r,o,l,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pM extends xn{constructor(e,n,i,s,r,o,l,c,u){super(e,n,i,s,r,o,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ta extends xn{constructor(e,n,i=Li,s,r,o,l=on,c=on,u,h=Ns,m=1){if(h!==Ns&&h!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:m};super(d,s,r,o,l,c,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Nv extends ta{constructor(e,n=Li,i=Jr,s,r,o=on,l=on,c,u=Ns){const h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,n,i,s,r,o,l,c,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Pv extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class St extends En{constructor(e=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],u=[],h=[],m=[];let d=0,p=0;y("z","y","x",-1,-1,i,n,e,o,r,0),y("z","y","x",1,-1,i,n,-e,o,r,1),y("x","z","y",1,1,e,i,n,s,o,2),y("x","z","y",1,-1,e,i,-n,s,o,3),y("x","y","z",1,-1,e,n,i,s,r,4),y("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(m,2));function y(_,x,f,g,M,S,b,C,v,E,N){const R=S/v,L=b/E,k=S/2,z=b/2,P=C/2,I=v+1,G=E+1;let U=0,X=0;const V=new q;for(let $=0;$<G;$++){const te=$*L-z;for(let pe=0;pe<I;pe++){const Fe=pe*R-k;V[_]=Fe*g,V[x]=te*M,V[f]=P,u.push(V.x,V.y,V.z),V[_]=0,V[x]=0,V[f]=C>0?1:-1,h.push(V.x,V.y,V.z),m.push(pe/v),m.push(1-$/E),U+=1}}for(let $=0;$<E;$++)for(let te=0;te<v;te++){const pe=d+te+I*$,Fe=d+te+I*($+1),J=d+(te+1)+I*($+1),ve=d+(te+1)+I*$;c.push(pe,Fe,ve),c.push(Fe,J,ve),X+=6}l.addGroup(p,X,N),p+=X,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Xh extends En{constructor(e=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);const r=[],o=[],l=[],c=[],u=new q,h=new at;o.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let m=0,d=3;m<=n;m++,d+=3){const p=i+m/n*s;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),l.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let m=1;m<=n;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class li extends En{constructor(e=1,n=1,i=1,s=32,r=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c};const u=this;s=Math.floor(s),r=Math.floor(r);const h=[],m=[],d=[],p=[];let y=0;const _=[],x=i/2;let f=0;g(),o===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(p,2));function g(){const S=new q,b=new q;let C=0;const v=(n-e)/i;for(let E=0;E<=r;E++){const N=[],R=E/r,L=R*(n-e)+e;for(let k=0;k<=s;k++){const z=k/s,P=z*c+l,I=Math.sin(P),G=Math.cos(P);b.x=L*I,b.y=-R*i+x,b.z=L*G,m.push(b.x,b.y,b.z),S.set(I,v,G).normalize(),d.push(S.x,S.y,S.z),p.push(z,1-R),N.push(y++)}_.push(N)}for(let E=0;E<s;E++)for(let N=0;N<r;N++){const R=_[N][E],L=_[N+1][E],k=_[N+1][E+1],z=_[N][E+1];(e>0||N!==0)&&(h.push(R,L,z),C+=3),(n>0||N!==r-1)&&(h.push(L,k,z),C+=3)}u.addGroup(f,C,0),f+=C}function M(S){const b=y,C=new at,v=new q;let E=0;const N=S===!0?e:n,R=S===!0?1:-1;for(let k=1;k<=s;k++)m.push(0,x*R,0),d.push(0,R,0),p.push(.5,.5),y++;const L=y;for(let k=0;k<=s;k++){const P=k/s*c+l,I=Math.cos(P),G=Math.sin(P);v.x=N*G,v.y=x*R,v.z=N*I,m.push(v.x,v.y,v.z),d.push(0,R,0),C.x=I*.5+.5,C.y=G*.5*R+.5,p.push(C.x,C.y),y++}for(let k=0;k<s;k++){const z=b+k,P=L+k;S===!0?h.push(P,P+1,z):h.push(P+1,P,z),E+=3}u.addGroup(f,E,S===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xc extends li{constructor(e=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,n,i,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new xc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class na extends En{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};const r=e/2,o=n/2,l=Math.floor(i),c=Math.floor(s),u=l+1,h=c+1,m=e/l,d=n/c,p=[],y=[],_=[],x=[];for(let f=0;f<h;f++){const g=f*d-o;for(let M=0;M<u;M++){const S=M*m-r;y.push(S,-g,0),_.push(0,0,1),x.push(M/l),x.push(1-f/c)}}for(let f=0;f<c;f++)for(let g=0;g<l;g++){const M=g+u*f,S=g+u*(f+1),b=g+1+u*(f+1),C=g+1+u*f;p.push(M,S,C),p.push(S,b,C)}this.setIndex(p),this.setAttribute("position",new Rt(y,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new na(e.width,e.height,e.widthSegments,e.heightSegments)}}class qh extends En{constructor(e=.5,n=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const l=[],c=[],u=[],h=[];let m=e;const d=(n-e)/s,p=new q,y=new at;for(let _=0;_<=s;_++){for(let x=0;x<=i;x++){const f=r+x/i*o;p.x=m*Math.cos(f),p.y=m*Math.sin(f),c.push(p.x,p.y,p.z),u.push(0,0,1),y.x=(p.x/n+1)/2,y.y=(p.y/n+1)/2,h.push(y.x,y.y)}m+=d}for(let _=0;_<s;_++){const x=_*(i+1);for(let f=0;f<i;f++){const g=f+x,M=g,S=g+i+1,b=g+i+2,C=g+1;l.push(M,S,C),l.push(S,b,C)}}this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class vc extends En{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(o+l,Math.PI);let u=0;const h=[],m=new q,d=new q,p=[],y=[],_=[],x=[];for(let f=0;f<=i;f++){const g=[],M=f/i,S=o+M*l,b=e*Math.cos(S),C=Math.sqrt(e*e-b*b);let v=0;f===0&&o===0?v=.5/n:f===i&&c===Math.PI&&(v=-.5/n);for(let E=0;E<=n;E++){const N=E/n,R=s+N*r;m.x=-C*Math.cos(R),m.y=b,m.z=C*Math.sin(R),y.push(m.x,m.y,m.z),d.copy(m).normalize(),_.push(d.x,d.y,d.z),x.push(N+v,1-M),g.push(u++)}h.push(g)}for(let f=0;f<i;f++)for(let g=0;g<n;g++){const M=h[f][g+1],S=h[f][g],b=h[f+1][g],C=h[f+1][g+1];(f!==0||o>0)&&p.push(M,S,C),(f!==i-1||c<Math.PI)&&p.push(S,b,C)}this.setIndex(p),this.setAttribute("position",new Rt(y,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class yc extends En{constructor(e=1,n=.4,i=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},i=Math.floor(i),s=Math.floor(s);const c=[],u=[],h=[],m=[],d=new q,p=new q,y=new q;for(let _=0;_<=i;_++){const x=o+_/i*l;for(let f=0;f<=s;f++){const g=f/s*r;p.x=(e+n*Math.cos(x))*Math.cos(g),p.y=(e+n*Math.cos(x))*Math.sin(g),p.z=n*Math.sin(x),u.push(p.x,p.y,p.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),y.subVectors(p,d).normalize(),h.push(y.x,y.y,y.z),m.push(f/s),m.push(_/i)}}for(let _=1;_<=i;_++)for(let x=1;x<=s;x++){const f=(s+1)*_+x-1,g=(s+1)*(_-1)+x-1,M=(s+1)*(_-1)+x,S=(s+1)*_+x;c.push(f,g,S),c.push(g,M,S)}this.setIndex(c),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ia(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const s=t[n][i];if(Km(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(Km(s[0])){const r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function _n(t){const e={};for(let n=0;n<t.length;n++){const i=ia(t[n]);for(const s in i)e[s]=i[s]}return e}function Km(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function mM(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Lv(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const gM={clone:ia,merge:_n};var xM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nr extends la{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xM,this.fragmentShader=vM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=mM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new rt().setHex(s.value);break;case"v2":this.uniforms[i].value=new at().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class yM extends nr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class mt extends la{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pf,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _M extends la{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=CS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class SM extends la{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class zc extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class MM extends zc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Gu=new Pt,Qm=new q,Zm=new q;class $h{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new po,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Qm.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qm),Zm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Zm),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,s){Gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Gu,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===ho||e.reversedDepth?n.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),n.multiply(Gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const dl=new q,fl=new oa,Si=new q;class Iv extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dl,fl,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,Si.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(dl,fl,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ls=new q,Jm=new at,eg=new at;class On extends Iv{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=pc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_u*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pc*2*Math.atan(Math.tan(_u*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,n){return this.getViewBounds(e,Jm,eg),n.subVectors(eg,Jm)}setViewOffset(e,n,i,s,r,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(_u*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/u,s*=o.width/c,i*=o.height/u}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class EM extends $h{constructor(){super(new On(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=pc*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||n.far;(i!==n.fov||s!==n.aspect||r!==n.far)&&(n.fov=i,n.aspect=s,n.far=r,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class wM extends zc{constructor(e,n,i=0,s=Math.PI/3,r=0,o=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new EM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class TM extends $h{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}}class bM extends zc{constructor(e,n,i=0,s=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new TM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Dv extends Iv{constructor(e=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,l=s+n,c=s-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class AM extends $h{constructor(){super(new Dv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class CM extends zc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new AM}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Mr=-90,Er=1;class Lf extends $t{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new On(Mr,Er,e,n);s.layers=this.layers,this.add(s);const r=new On(Mr,Er,e,n);r.layers=this.layers,this.add(r);const o=new On(Mr,Er,e,n);o.layers=this.layers,this.add(o);const l=new On(Mr,Er,e,n);l.layers=this.layers,this.add(l);const c=new On(Mr,Er,e,n);c.layers=this.layers,this.add(c);const u=new On(Mr,Er,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,l,c]=n;for(const u of n)this.remove(u);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,l,c,u,h]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(m,d,p),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}}class RM extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function tg(t,e,n,i){const s=NM(i);switch(n){case mv:return t*e;case xv:return t*e/s.components*s.byteLength;case zh:return t*e/s.components*s.byteLength;case tr:return t*e*2/s.components*s.byteLength;case Bh:return t*e*2/s.components*s.byteLength;case gv:return t*e*3/s.components*s.byteLength;case Ai:return t*e*4/s.components*s.byteLength;case jh:return t*e*4/s.components*s.byteLength;case Nl:case Pl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Il:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case tf:case sf:return Math.max(t,16)*Math.max(e,8)/4;case ef:case nf:return Math.max(t,8)*Math.max(e,8)/2;case rf:case af:case lf:case cf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case of:case cc:case uf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case df:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ff:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case hf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case pf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case mf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case gf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case xf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case vf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case yf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case _f:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Sf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Mf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Ef:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case wf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Tf:case bf:case Af:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Cf:case Rf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case uc:case Nf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function NM(t){switch(t){case zn:case dv:return{byteLength:1,components:1};case fo:case fv:case Ii:return{byteLength:2,components:1};case Fh:case Oh:return{byteLength:2,components:4};case Li:case Uh:case bi:return{byteLength:4,components:1};case hv:case pv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dh}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kv(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function PM(t){const e=new WeakMap;function n(l,c){const u=l.array,h=l.usage,m=u.byteLength,d=t.createBuffer();t.bindBuffer(c,d),t.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function i(l,c,u){const h=c.array,m=c.updateRanges;if(t.bindBuffer(u,l),m.length===0)t.bufferSubData(u,0,h);else{m.sort((p,y)=>p.start-y.start);let d=0;for(let p=1;p<m.length;p++){const y=m[d],_=m[p];_.start<=y.start+y.count+1?y.count=Math.max(y.count,_.start+_.count-y.start):(++d,m[d]=_)}m.length=d+1;for(let p=0,y=m.length;p<y;p++){const _=m[p];t.bufferSubData(u,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:r,update:o}}var LM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IM=`#ifdef USE_ALPHAHASH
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
#endif`,DM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,UM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,FM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,OM=`#ifdef USE_AOMAP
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
#endif`,zM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,BM=`#ifdef USE_BATCHING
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
#endif`,jM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,HM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,GM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,VM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,WM=`#ifdef USE_IRIDESCENCE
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
#endif`,XM=`#ifdef USE_BUMPMAP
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
#endif`,qM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$M=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,YM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,KM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,QM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ZM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,JM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tE=`#define PI 3.141592653589793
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
} // validated`,nE=`vec3 transformedNormal = objectNormal;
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
#endif`,iE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,aE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oE="gl_FragColor = linearToOutputTexel( gl_FragColor );",lE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cE=`#ifdef USE_ENVMAP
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
#endif`,uE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dE=`#ifdef USE_ENVMAP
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
#endif`,fE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hE=`#ifdef USE_ENVMAP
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
#endif`,pE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vE=`#ifdef USE_GRADIENTMAP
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
}`,yE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_E=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ME=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,EE=`#ifdef USE_ENVMAP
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
#endif`,wE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CE=`PhysicalMaterial material;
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
#endif`,RE=`uniform sampler2D dfgLUT;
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
}`,NE=`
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
#endif`,PE=`#if defined( RE_IndirectDiffuse )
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
#endif`,LE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,DE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,BE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jE=`#if defined( USE_POINTS_UV )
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
#endif`,HE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,GE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WE=`#if defined( USE_MORPHCOLORS )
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
#endif`,XE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qE=`#ifdef USE_MORPHTARGETS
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
#endif`,$E=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,KE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,QE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ew=`#ifdef USE_NORMALMAP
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
#endif`,tw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,aw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ow=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gw=`float getShadowMask() {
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
}`,xw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vw=`#ifdef USE_SKINNING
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
#endif`,yw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_w=`#ifdef USE_SKINNING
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
#endif`,Sw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ew=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ww=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tw=`#ifdef USE_TRANSMISSION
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
#endif`,bw=`#ifdef USE_TRANSMISSION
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
#endif`,Aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lw=`uniform sampler2D t2D;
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
}`,Iw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dw=`uniform float backgroundBlurriness;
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
}`,kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fw=`#include <common>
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
}`,Ow=`#if DEPTH_PACKING == 3200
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
}`,zw=`#define DISTANCE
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
}`,Bw=`#define DISTANCE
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
}`,jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gw=`uniform float scale;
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
}`,Vw=`uniform vec3 diffuse;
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
}`,Ww=`#include <common>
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
}`,Xw=`uniform vec3 diffuse;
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
}`,qw=`#define LAMBERT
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
}`,$w=`#define LAMBERT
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
}`,Yw=`#define MATCAP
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
}`,Kw=`#define MATCAP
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
}`,Qw=`#define NORMAL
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
}`,Zw=`#define NORMAL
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
}`,Jw=`#define PHONG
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
}`,e2=`#define PHONG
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
}`,t2=`#define STANDARD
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
}`,n2=`#define STANDARD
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
}`,i2=`#define TOON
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
}`,s2=`#define TOON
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
}`,r2=`uniform float size;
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
}`,a2=`uniform vec3 diffuse;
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
}`,o2=`#include <common>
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
}`,l2=`uniform vec3 color;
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
}`,c2=`uniform float rotation;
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
}`,u2=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:LM,alphahash_pars_fragment:IM,alphamap_fragment:DM,alphamap_pars_fragment:kM,alphatest_fragment:UM,alphatest_pars_fragment:FM,aomap_fragment:OM,aomap_pars_fragment:zM,batching_pars_vertex:BM,batching_vertex:jM,begin_vertex:HM,beginnormal_vertex:GM,bsdfs:VM,iridescence_fragment:WM,bumpmap_pars_fragment:XM,clipping_planes_fragment:qM,clipping_planes_pars_fragment:$M,clipping_planes_pars_vertex:YM,clipping_planes_vertex:KM,color_fragment:QM,color_pars_fragment:ZM,color_pars_vertex:JM,color_vertex:eE,common:tE,defaultnormal_vertex:nE,displacementmap_pars_vertex:iE,displacementmap_vertex:sE,emissivemap_fragment:rE,emissivemap_pars_fragment:aE,colorspace_fragment:oE,colorspace_pars_fragment:lE,envmap_fragment:cE,envmap_common_pars_fragment:uE,envmap_pars_fragment:dE,envmap_pars_vertex:fE,envmap_physical_pars_fragment:EE,envmap_vertex:hE,fog_vertex:pE,fog_pars_vertex:mE,fog_fragment:gE,fog_pars_fragment:xE,gradientmap_pars_fragment:vE,lightmap_pars_fragment:yE,lights_lambert_fragment:_E,lights_lambert_pars_fragment:SE,lights_pars_begin:ME,lights_toon_fragment:wE,lights_toon_pars_fragment:TE,lights_phong_fragment:bE,lights_phong_pars_fragment:AE,lights_physical_fragment:CE,lights_physical_pars_fragment:RE,lights_fragment_begin:NE,lights_fragment_maps:PE,lights_fragment_end:LE,lightprobes_pars_fragment:IE,logdepthbuf_fragment:DE,logdepthbuf_pars_fragment:kE,logdepthbuf_pars_vertex:UE,logdepthbuf_vertex:FE,map_fragment:OE,map_pars_fragment:zE,map_particle_fragment:BE,map_particle_pars_fragment:jE,metalnessmap_fragment:HE,metalnessmap_pars_fragment:GE,morphinstance_vertex:VE,morphcolor_vertex:WE,morphnormal_vertex:XE,morphtarget_pars_vertex:qE,morphtarget_vertex:$E,normal_fragment_begin:YE,normal_fragment_maps:KE,normal_pars_fragment:QE,normal_pars_vertex:ZE,normal_vertex:JE,normalmap_pars_fragment:ew,clearcoat_normal_fragment_begin:tw,clearcoat_normal_fragment_maps:nw,clearcoat_pars_fragment:iw,iridescence_pars_fragment:sw,opaque_fragment:rw,packing:aw,premultiplied_alpha_fragment:ow,project_vertex:lw,dithering_fragment:cw,dithering_pars_fragment:uw,roughnessmap_fragment:dw,roughnessmap_pars_fragment:fw,shadowmap_pars_fragment:hw,shadowmap_pars_vertex:pw,shadowmap_vertex:mw,shadowmask_pars_fragment:gw,skinbase_vertex:xw,skinning_pars_vertex:vw,skinning_vertex:yw,skinnormal_vertex:_w,specularmap_fragment:Sw,specularmap_pars_fragment:Mw,tonemapping_fragment:Ew,tonemapping_pars_fragment:ww,transmission_fragment:Tw,transmission_pars_fragment:bw,uv_pars_fragment:Aw,uv_pars_vertex:Cw,uv_vertex:Rw,worldpos_vertex:Nw,background_vert:Pw,background_frag:Lw,backgroundCube_vert:Iw,backgroundCube_frag:Dw,cube_vert:kw,cube_frag:Uw,depth_vert:Fw,depth_frag:Ow,distance_vert:zw,distance_frag:Bw,equirect_vert:jw,equirect_frag:Hw,linedashed_vert:Gw,linedashed_frag:Vw,meshbasic_vert:Ww,meshbasic_frag:Xw,meshlambert_vert:qw,meshlambert_frag:$w,meshmatcap_vert:Yw,meshmatcap_frag:Kw,meshnormal_vert:Qw,meshnormal_frag:Zw,meshphong_vert:Jw,meshphong_frag:e2,meshphysical_vert:t2,meshphysical_frag:n2,meshtoon_vert:i2,meshtoon_frag:s2,points_vert:r2,points_frag:a2,shadow_vert:o2,shadow_frag:l2,sprite_vert:c2,sprite_frag:u2},Ae={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},wi={basic:{uniforms:_n([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:_n([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:_n([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:_n([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:_n([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new rt(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:_n([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:_n([Ae.points,Ae.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:_n([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:_n([Ae.common,Ae.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:_n([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:_n([Ae.sprite,Ae.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:_n([Ae.common,Ae.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:_n([Ae.lights,Ae.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};wi.physical={uniforms:_n([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const hl={r:0,b:0,g:0},d2=new Pt,Uv=new Qe;Uv.set(-1,0,0,0,1,0,0,0,1);function f2(t,e,n,i,s,r){const o=new rt(0);let l=s===!0?0:1,c,u,h=null,m=0,d=null;function p(g){let M=g.isScene===!0?g.background:null;if(M&&M.isTexture){const S=g.backgroundBlurriness>0;M=e.get(M,S)}return M}function y(g){let M=!1;const S=p(g);S===null?x(o,l):S&&S.isColor&&(x(S,1),M=!0);const b=t.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function _(g,M){const S=p(M);S&&S.isCubeTexture?(u===void 0&&(u=new $e(new St(1,1,1),new nr({name:"BackgroundCubeMaterial",uniforms:ia(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(d2.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Uv),u.material.toneMapped=ct.getTransfer(S.colorSpace)!==yt,(h!==S||m!==S.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,h=S,m=S.version,d=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new $e(new na(2,2),new nr({name:"BackgroundMaterial",uniforms:ia(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ct.getTransfer(S.colorSpace)!==yt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||m!==S.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,h=S,m=S.version,d=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function x(g,M){g.getRGB(hl,Lv(t)),n.buffers.color.setClear(hl.r,hl.g,hl.b,M,r)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,M=1){o.set(g),l=M,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(o,l)},render:y,addToRenderList:_,dispose:f}}function h2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function l(L,k,z,P,I){let G=!1;const U=m(L,P,z,k);r!==U&&(r=U,u(r.object)),G=p(L,P,z,I),G&&y(L,P,z,I),I!==null&&e.update(I,t.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,S(L,k,z,P),I!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return t.createVertexArray()}function u(L){return t.bindVertexArray(L)}function h(L){return t.deleteVertexArray(L)}function m(L,k,z,P){const I=P.wireframe===!0;let G=i[k.id];G===void 0&&(G={},i[k.id]=G);const U=L.isInstancedMesh===!0?L.id:0;let X=G[U];X===void 0&&(X={},G[U]=X);let V=X[z.id];V===void 0&&(V={},X[z.id]=V);let $=V[I];return $===void 0&&($=d(c()),V[I]=$),$}function d(L){const k=[],z=[],P=[];for(let I=0;I<n;I++)k[I]=0,z[I]=0,P[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:z,attributeDivisors:P,object:L,attributes:{},index:null}}function p(L,k,z,P){const I=r.attributes,G=k.attributes;let U=0;const X=z.getAttributes();for(const V in X)if(X[V].location>=0){const te=I[V];let pe=G[V];if(pe===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(pe=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(pe=L.instanceColor)),te===void 0||te.attribute!==pe||pe&&te.data!==pe.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function y(L,k,z,P){const I={},G=k.attributes;let U=0;const X=z.getAttributes();for(const V in X)if(X[V].location>=0){let te=G[V];te===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(te=L.instanceColor));const pe={};pe.attribute=te,te&&te.data&&(pe.data=te.data),I[V]=pe,U++}r.attributes=I,r.attributesNum=U,r.index=P}function _(){const L=r.newAttributes;for(let k=0,z=L.length;k<z;k++)L[k]=0}function x(L){f(L,0)}function f(L,k){const z=r.newAttributes,P=r.enabledAttributes,I=r.attributeDivisors;z[L]=1,P[L]===0&&(t.enableVertexAttribArray(L),P[L]=1),I[L]!==k&&(t.vertexAttribDivisor(L,k),I[L]=k)}function g(){const L=r.newAttributes,k=r.enabledAttributes;for(let z=0,P=k.length;z<P;z++)k[z]!==L[z]&&(t.disableVertexAttribArray(z),k[z]=0)}function M(L,k,z,P,I,G,U){U===!0?t.vertexAttribIPointer(L,k,z,I,G):t.vertexAttribPointer(L,k,z,P,I,G)}function S(L,k,z,P){_();const I=P.attributes,G=z.getAttributes(),U=k.defaultAttributeValues;for(const X in G){const V=G[X];if(V.location>=0){let $=I[X];if($===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){const te=$.normalized,pe=$.itemSize,Fe=e.get($);if(Fe===void 0)continue;const J=Fe.buffer,ve=Fe.type,le=Fe.bytesPerElement,ke=ve===t.INT||ve===t.UNSIGNED_INT||$.gpuType===Uh;if($.isInterleavedBufferAttribute){const Me=$.data,de=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,ze=$.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ie=0;Ie<V.locationSize;Ie++)f(V.location+Ie,Me.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ie=0;Ie<V.locationSize;Ie++)x(V.location+Ie);t.bindBuffer(t.ARRAY_BUFFER,J);for(let Ie=0;Ie<V.locationSize;Ie++)M(V.location+Ie,pe/V.locationSize,ve,te,de*le,(ze+pe/V.locationSize*Ie)*le,ke)}else{if($.isInstancedBufferAttribute){for(let Me=0;Me<V.locationSize;Me++)f(V.location+Me,$.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Me=0;Me<V.locationSize;Me++)x(V.location+Me);t.bindBuffer(t.ARRAY_BUFFER,J);for(let Me=0;Me<V.locationSize;Me++)M(V.location+Me,pe/V.locationSize,ve,te,pe*le,pe/V.locationSize*Me*le,ke)}}else if(U!==void 0){const te=U[X];if(te!==void 0)switch(te.length){case 2:t.vertexAttrib2fv(V.location,te);break;case 3:t.vertexAttrib3fv(V.location,te);break;case 4:t.vertexAttrib4fv(V.location,te);break;default:t.vertexAttrib1fv(V.location,te)}}}}g()}function b(){N();for(const L in i){const k=i[L];for(const z in k){const P=k[z];for(const I in P){const G=P[I];for(const U in G)h(G[U].object),delete G[U];delete P[I]}}delete i[L]}}function C(L){if(i[L.id]===void 0)return;const k=i[L.id];for(const z in k){const P=k[z];for(const I in P){const G=P[I];for(const U in G)h(G[U].object),delete G[U];delete P[I]}}delete i[L.id]}function v(L){for(const k in i){const z=i[k];for(const P in z){const I=z[P];if(I[L.id]===void 0)continue;const G=I[L.id];for(const U in G)h(G[U].object),delete G[U];delete I[L.id]}}}function E(L){for(const k in i){const z=i[k],P=L.isInstancedMesh===!0?L.id:0,I=z[P];if(I!==void 0){for(const G in I){const U=I[G];for(const X in U)h(U[X].object),delete U[X];delete I[G]}delete z[P],Object.keys(z).length===0&&delete i[k]}}}function N(){R(),o=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:N,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:C,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:x,disableUnusedAttributes:g}}function p2(t,e,n){let i;function s(c){i=c}function r(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function o(c,u,h){h!==0&&(t.drawArraysInstanced(i,c,u,h),n.update(u,i,h))}function l(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function m2(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ai&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){const E=v===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==zn&&v!==bi&&!E&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const h=c(u);h!==u&&(Ye("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const m=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&m===!1;n.reversedDepthBuffer===!0&&m===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&m===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),C=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:S,maxSamples:b,samples:C}}function g2(t){const e=this;let n=null,i=0,s=!1,r=!1;const o=new ds,l=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){const p=m.length!==0||d||i!==0||s;return s=d,i=m.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){n=h(m,d,0)},this.setState=function(m,d,p){const y=m.clippingPlanes,_=m.clipIntersection,x=m.clipShadows,f=t.get(m);if(!s||y===null||y.length===0||r&&!x)r?h(null):u();else{const g=r?0:i,M=g*4;let S=f.clippingState||null;c.value=S,S=h(y,d,M,p);for(let b=0;b!==M;++b)S[b]=n[b];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function u(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(m,d,p,y){const _=m!==null?m.length:0;let x=null;if(_!==0){if(x=c.value,y!==!0||x===null){const f=p+_*4,g=d.matrixWorldInverse;l.getNormalMatrix(g),(x===null||x.length<f)&&(x=new Float32Array(f));for(let M=0,S=p;M!==_;++M,S+=4)o.copy(m[M]).applyMatrix4(g,l),o.normal.toArray(x,S),x[S+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}class Yh extends Ni{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Rv(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new St(5,5,5),r=new nr({name:"CubemapFromEquirect",uniforms:ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:Gr});r.uniforms.tEquirect.value=n;const o=new $e(s,r),l=n.minFilter;return n.minFilter===xs&&(n.minFilter=Rn),new Lf(1,10,this).update(e,o),n.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,s);e.setRenderTarget(r)}}const ng=256,x2=3,v2=20,Fv=256,Ov=16,y2=3,_2=new q,S2=new rt;class _c{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lf(1,10,null),this._boxMesh=new $e(new St(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){const{size:o=256,position:l=_2}=r,c=this._renderer;this._setSize(o);const u=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const m=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,y=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(S2));const x=new Lf(i,s,h);return x.position.copy(l),x.update(c,e),c.autoClear=m,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=y,e.background=_,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(ng,HS(e))}_fromTexture(e,n){e.mapping===Jr||e.mapping===uo?this._setSize(e.image.length===0?ng:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=ig(e,!1,!1),i=Math.log2(e)-x2;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ig(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Jr||e.mapping===uo?(this._cubemapMaterial===null&&(this._cubemapMaterial=rg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=M2(),this._integrationMaterial=E2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/Ov);for(let o=0;o<=i;o++){const l=_c.lodToRoughness(o,i);if(o>i-y2)r.roughness.value=l,this._renderCube(e,o,this._integrationMaterial);else{const c=l>0?Math.log2(n)+.5*Math.log2(6/(Fv*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=w2());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function ig(t,e,n){return new Yh(t,{minFilter:xs,generateMipmaps:e,type:Ii,colorSpace:dc,depthBuffer:n})}function Mo(t,e,n){return new nr({name:t,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:n,side:In,blending:Gr,depthTest:!1,depthWrite:!1})}function M2(){return Mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fv}u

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
	`)}function E2(){return Mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ov}},`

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
	`)}function w2(){return Mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v2}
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
	`)}function sg(){return Mo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rg(){return Mo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function T2(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===gu||p===xu)if(e.has(d)){const y=e.get(d).texture;return l(y,d.mapping)}else{const y=d.image;if(y&&y.height>0){const _=new Yh(y.height);return _.fromEquirectangularTexture(t,d),e.set(d,_),d.addEventListener("dispose",u),l(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,y=p===gu||p===xu,_=p===Jr||p===uo;if(y||_){let x=n.get(d);const f=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new _c(t)),x=y?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),x.texture;if(x!==void 0)return x.texture;{const g=d.image;return y&&g&&g.height>0||_&&g&&c(g)?(i===null&&(i=new _c(t)),x=y?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function l(d,p){return p===gu?d.mapping=Jr:p===xu&&(d.mapping=uo),d}function c(d){let p=0;const y=6;for(let _=0;_<y;_++)d[_]!==void 0&&p++;return p===y}function u(d){const p=d.target;p.removeEventListener("dispose",u);const y=e.get(p);y!==void 0&&(e.delete(p),y.dispose())}function h(d){const p=d.target;p.removeEventListener("dispose",h);const y=n.get(p);y!==void 0&&(n.delete(p),y.dispose())}function m(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function b2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&Dl("WebGLRenderer: "+i+" extension not supported."),s}}}function A2(t,e,n,i){const s={},r=new WeakMap,o=new FinalizationRegistry(y=>delete s[y]);function l(y){c(y.target)}function c(y){y.index!==null&&e.remove(y.index);for(const x in y.attributes)e.remove(y.attributes[x]);y.removeEventListener("dispose",l),delete s[y.id],o.unregister(y);const _=r.get(y);_&&(e.remove(_),r.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function u(y,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),n.memory.geometries++),_}function h(y){const _=y.attributes;for(const x in _)e.update(_[x],t.ARRAY_BUFFER)}function m(y){const _=y.index,x=y.attributes.position;let f=0;if(x===void 0)return;const g=_!==null?_.array.length:x.array.length/3-1,M=x.count>=65535?bv:Tv,S=new M(Math.ceil(g/3)*6,1),b=S.array;if(_!==null){const v=_.array;f=_.version;for(let E=0,N=0;E<g;E+=3){const R=v[E+0],L=v[E+1],k=v[E+2];b[N++]=R,b[N++]=L,b[N++]=L,b[N++]=k,b[N++]=k,b[N++]=R}}else{f=x.version;for(let v=0,E=0;v<g;v+=3){const N=v+0,R=v+1,L=v+2;b[E++]=N,b[E++]=R,b[E++]=R,b[E++]=L,b[E++]=L,b[E++]=N}}S.version=f;const C=r.get(y);C&&e.remove(C),r.set(y,S)}function d(y){const _=r.get(y);if(_){const x=y.index;x!==null&&_.version<x.version&&m(y)}else m(y);return r.get(y)}function p(){for(const y in s){const _=s[y].deref();_!==void 0&&c(_)}}return{get:u,update:h,getWireframeAttribute:d,dispose:p}}function C2(t,e,n){let i;function s(m){i=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function c(m,d){t.drawElements(i,d,r,m*o),n.update(d,i,1)}function u(m,d,p){p!==0&&(t.drawElementsInstanced(i,d,r,m*o,p),n.update(d,i,p))}function h(m,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,m,0,p);let _=0;for(let x=0;x<p;x++)_+=d[x];n.update(_,i,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=h}function R2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=l*(r/3);break;case t.LINES:n.lines+=l*(r/2);break;case t.LINE_STRIP:n.lines+=l*(r-1);break;case t.LINE_LOOP:n.lines+=l*r;break;case t.POINTS:n.points+=l*r;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function N2(t,e,n){const i=new WeakMap,s=new kt;function r(o,l,c){const u=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=h!==void 0?h.length:0;let d=i.get(l);if(d===void 0||d.count!==m){let R=function(){E.dispose(),i.delete(l),l.removeEventListener("dispose",R)};var p=R;d!==void 0&&d.texture.dispose();const y=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let S=0;y===!0&&(S=1),_===!0&&(S=2),x===!0&&(S=3);let b=l.attributes.position.count*S,C=1;b>e.maxTextureSize&&(C=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const v=new Float32Array(b*C*4*m),E=new Mv(v,b,C,m);E.type=bi,E.needsUpdate=!0;const N=S*4;for(let L=0;L<m;L++){const k=f[L],z=g[L],P=M[L],I=b*C*4*L;for(let G=0;G<k.count;G++){const U=G*N;y===!0&&(s.fromBufferAttribute(k,G),v[I+U+0]=s.x,v[I+U+1]=s.y,v[I+U+2]=s.z,v[I+U+3]=0),_===!0&&(s.fromBufferAttribute(z,G),v[I+U+4]=s.x,v[I+U+5]=s.y,v[I+U+6]=s.z,v[I+U+7]=0),x===!0&&(s.fromBufferAttribute(P,G),v[I+U+8]=s.x,v[I+U+9]=s.y,v[I+U+10]=s.z,v[I+U+11]=P.itemSize===4?s.w:1)}}d={count:m,texture:E,size:new at(b,C)},i.set(l,d),l.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let y=0;for(let x=0;x<u.length;x++)y+=u[x];const _=l.morphTargetsRelative?1:1-y;c.getUniforms().setValue(t,"morphTargetBaseInfluence",_),c.getUniforms().setValue(t,"morphTargetInfluences",u)}c.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function P2(t,e,n,i,s){let r=new WeakMap;function o(u){const h=s.render.frame,m=u.geometry,d=e.get(u,m);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==h&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){const p=u.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function l(){r=new WeakMap}function c(u){const h=u.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:l}}const L2={[sv]:"LINEAR_TONE_MAPPING",[rv]:"REINHARD_TONE_MAPPING",[av]:"CINEON_TONE_MAPPING",[kh]:"ACES_FILMIC_TONE_MAPPING",[lv]:"AGX_TONE_MAPPING",[cv]:"NEUTRAL_TONE_MAPPING",[ov]:"CUSTOM_TONE_MAPPING"};function I2(t,e,n,i,s,r){const o=new Ni(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,u=null;const h=new En;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));const m=new yM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $e(h,m),p=new Dv(-1,1,1,-1,0,1);let y=null,_=null,x=!1,f,g=null,M=[],S=!1;this.setSize=function(b,C){o.setSize(b,C),l!==null&&l.setSize(b,C),c!==null&&c.setSize(b,C);for(let v=0;v<M.length;v++){const E=M[v];E.setSize&&E.setSize(b,C)}},this.setEffects=function(b){M=b,S=M.length>0&&M[0].isRenderPass===!0;const C=o.width,v=o.height;M.length>0&&l===null&&(l=new Ni(C,v,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),c=new Ni(C,v,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&M.some(N=>N.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&u===null&&(u=new ta(C,v),r===!0&&(u.format=vs,u.type=ea)),o.dispose(),o.depthTexture=E?u:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let N=0;N<M.length;N++){const R=M[N];R.setSize&&R.setSize(C,v),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(b,C){if(x||b.toneMapping===$i&&M.length===0)return!1;if(g=C,C!==null){const v=C.width,E=C.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return S===!1&&b.setRenderTarget(o),f=b.toneMapping,b.toneMapping=$i,!0},this.hasRenderPass=function(){return S},this.end=function(b,C){b.toneMapping=f,x=!0;let v=o,E=l;for(let N=0;N<M.length;N++){const R=M[N];R.enabled!==!1&&(R.render(b,E,v,C),R.needsSwap!==!1&&(v=E,E=E===l?c:l))}if(y!==b.outputColorSpace||_!==b.toneMapping){y=b.outputColorSpace,_=b.toneMapping,m.defines={},ct.getTransfer(y)===yt&&(m.defines.SRGB_TRANSFER="");const N=L2[_];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(g),b.render(d,p),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}const zv=new xn,Bv=new ta(1,1),jv=new Nv(1),Hv=new Mv,Gv=new KS,Vv=new Rv,ag=[],og=[],lg=new Float32Array(16),cg=new Float32Array(9),ug=new Float32Array(4);function ca(t,e,n){const i=t[0];if(i<=0||i>0)return t;const s=e*n;let r=ag[s];if(r===void 0&&(r=new Float32Array(s),ag[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=n,t[o].toArray(r,l)}return r}function Qt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Zt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Bc(t,e){let n=og[e];n===void 0&&(n=new Int32Array(e),og[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function D2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function k2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2fv(this.addr,e),Zt(n,e)}}function U2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Qt(n,e))return;t.uniform3fv(this.addr,e),Zt(n,e)}}function F2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4fv(this.addr,e),Zt(n,e)}}function O2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Zt(n,e)}else{if(Qt(n,i))return;ug.set(i),t.uniformMatrix2fv(this.addr,!1,ug),Zt(n,i)}}function z2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Zt(n,e)}else{if(Qt(n,i))return;cg.set(i),t.uniformMatrix3fv(this.addr,!1,cg),Zt(n,i)}}function B2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Zt(n,e)}else{if(Qt(n,i))return;lg.set(i),t.uniformMatrix4fv(this.addr,!1,lg),Zt(n,i)}}function j2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function H2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2iv(this.addr,e),Zt(n,e)}}function G2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3iv(this.addr,e),Zt(n,e)}}function V2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4iv(this.addr,e),Zt(n,e)}}function W2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function X2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2uiv(this.addr,e),Zt(n,e)}}function q2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3uiv(this.addr,e),Zt(n,e)}}function $2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4uiv(this.addr,e),Zt(n,e)}}function jc(t){return t.version===0&&(t.compareFunction=_v,t.needsUpdate=!0),t}function Y2(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?r=jc(Bv):r=zv,n.setTexture2D(e||r,s)}function K2(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Gv,s)}function Q2(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_CUBE_SHADOW?r=jc(jv):r=Vv,n.setTextureCube(e||r,s)}function Z2(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Hv,s)}function J2(t){switch(t){case 5126:return D2;case 35664:return k2;case 35665:return U2;case 35666:return F2;case 35674:return O2;case 35675:return z2;case 35676:return B2;case 5124:case 35670:return j2;case 35667:case 35671:return H2;case 35668:case 35672:return G2;case 35669:case 35673:return V2;case 5125:return W2;case 36294:return X2;case 36295:return q2;case 36296:return $2;case 35678:case 36198:case 36298:case 36306:case 35682:return Y2;case 35679:case 36299:case 36307:return K2;case 35680:case 36300:case 36308:case 36293:return Q2;case 36289:case 36303:case 36311:case 36292:return Z2}}function eT(t,e){t.uniform1fv(this.addr,e)}function tT(t,e){const n=ca(e,this.size,2);t.uniform2fv(this.addr,n)}function nT(t,e){const n=ca(e,this.size,3);t.uniform3fv(this.addr,n)}function iT(t,e){const n=ca(e,this.size,4);t.uniform4fv(this.addr,n)}function sT(t,e){const n=ca(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function rT(t,e){const n=ca(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function aT(t,e){const n=ca(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function oT(t,e){t.uniform1iv(this.addr,e)}function lT(t,e){t.uniform2iv(this.addr,e)}function cT(t,e){t.uniform3iv(this.addr,e)}function uT(t,e){t.uniform4iv(this.addr,e)}function dT(t,e){t.uniform1uiv(this.addr,e)}function fT(t,e){t.uniform2uiv(this.addr,e)}function hT(t,e){t.uniform3uiv(this.addr,e)}function pT(t,e){t.uniform4uiv(this.addr,e)}function mT(t,e,n){const i=this.cache,s=e.length,r=Bc(n,s);Qt(i,r)||(t.uniform1iv(this.addr,r),Zt(i,r));let o;this.type===t.SAMPLER_2D_SHADOW?o=jc(Bv):o=zv;for(let l=0;l!==s;++l)n.setTexture2D(e[l]||o,r[l])}function gT(t,e,n){const i=this.cache,s=e.length,r=Bc(n,s);Qt(i,r)||(t.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)n.setTexture3D(e[o]||Gv,r[o])}function xT(t,e,n){const i=this.cache,s=e.length,r=Bc(n,s);Qt(i,r)||(t.uniform1iv(this.addr,r),Zt(i,r));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=jc(jv):o=Vv;for(let l=0;l!==s;++l)n.setTextureCube(e[l]||o,r[l])}function vT(t,e,n){const i=this.cache,s=e.length,r=Bc(n,s);Qt(i,r)||(t.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Hv,r[o])}function yT(t){switch(t){case 5126:return eT;case 35664:return tT;case 35665:return nT;case 35666:return iT;case 35674:return sT;case 35675:return rT;case 35676:return aT;case 5124:case 35670:return oT;case 35667:case 35671:return lT;case 35668:case 35672:return cT;case 35669:case 35673:return uT;case 5125:return dT;case 36294:return fT;case 36295:return hT;case 36296:return pT;case 35678:case 36198:case 36298:case 36306:case 35682:return mT;case 35679:case 36299:case 36307:return gT;case 35680:case 36300:case 36308:case 36293:return xT;case 36289:case 36303:case 36311:case 36292:return vT}}class _T{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=J2(n.type)}}class ST{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=yT(n.type)}}class MT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const l=s[r];l.setValue(e,n[l.id],i)}}}const Vu=/(\w+)(\])?(\[|\.)?/g;function dg(t,e){t.seq.push(e),t.map[e.id]=e}function ET(t,e,n){const i=t.name,s=i.length;for(Vu.lastIndex=0;;){const r=Vu.exec(i),o=Vu.lastIndex;let l=r[1];const c=r[2]==="]",u=r[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===s){dg(n,u===void 0?new _T(l,t,e):new ST(l,t,e));break}else{let m=n.map[l];m===void 0&&(m=new MT(l),dg(n,m)),n=m}}}class Ul{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const l=e.getActiveUniform(n,o),c=e.getUniformLocation(n,l.name);ET(l,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){const s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,o=n.length;r!==o;++r){const l=n[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,n){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in n&&i.push(o)}return i}}function fg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const wT=37297;let TT=0;function bT(t,e){const n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){const l=o+1;i.push(`${l===e?">":" "} ${l}: ${n[o]}`)}return i.join(`
`)}const hg=new Qe;function AT(t){ct._getMatrix(hg,ct.workingColorSpace,t);const e=`mat3( ${hg.elements.map(n=>n.toFixed(4))} )`;switch(ct.getTransfer(t)){case fc:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function pg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const l=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+bT(t.getShaderSource(e),l)}else return r}function CT(t,e){const n=AT(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const RT={[sv]:"Linear",[rv]:"Reinhard",[av]:"Cineon",[kh]:"ACESFilmic",[lv]:"AgX",[cv]:"Neutral",[ov]:"Custom"};function NT(t,e){const n=RT[e];return n===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const pl=new q;function PT(){ct.getLuminanceCoefficients(pl);const t=pl.x.toFixed(4),e=pl.y.toFixed(4),n=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function LT(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function IT(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function DT(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=t.getActiveAttrib(e,s),o=r.name;let l=1;r.type===t.FLOAT_MAT2&&(l=2),r.type===t.FLOAT_MAT3&&(l=3),r.type===t.FLOAT_MAT4&&(l=4),n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:l}}return n}function Da(t){return t!==""}function mg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kT=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(t){return t.replace(kT,UT)}function UT(t,e){const n=tt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return If(n)}const FT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xg(t){return t.replace(FT,OT)}function OT(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const zT={[Rl]:"SHADOWMAP_TYPE_PCF",[Ia]:"SHADOWMAP_TYPE_VSM"};function BT(t){return zT[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const jT={[uo]:"ENVMAP_MODE_REFRACTION"};function HT(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":jT[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const GT={[iv]:"ENVMAP_BLENDING_MULTIPLY",[TS]:"ENVMAP_BLENDING_MIX",[bS]:"ENVMAP_BLENDING_ADD"};function VT(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":GT[t.combine]||"ENVMAP_BLENDING_NONE"}function WT(t,e,n,i){const s=t.getContext(),r=n.defines;let o=n.vertexShader,l=n.fragmentShader;const c=BT(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=HT(n),m=VT(n),d=LT(n),p=IT(r),y=s.createProgram();let _,x,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Da).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Da).join(`
`),x.length>0&&(x+=`
`)):(_=[vg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),x=[vg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+m:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==$i?"#define TONE_MAPPING":"",n.toneMapping!==$i?tt.tonemapping_pars_fragment:"",n.toneMapping!==$i?NT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,CT("linearToOutputTexel",n.outputColorSpace),PT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Da).join(`
`)),o=If(o),o=mg(o,n),o=gg(o,n),l=If(l),l=mg(l,n),l=gg(l,n),o=xg(o),l=xg(l),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",n.glslVersion===Rm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Rm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const g=f+_+o,M=f+x+l,S=fg(s,s.VERTEX_SHADER,g),b=fg(s,s.FRAGMENT_SHADER,M);s.attachShader(y,S),s.attachShader(y,b),n.index0AttributeName!==void 0?s.bindAttribLocation(y,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(R){if(t.debug.checkShaderErrors){const L=s.getProgramInfoLog(y)||"",k=s.getShaderInfoLog(S)||"",z=s.getShaderInfoLog(b)||"",P=L.trim(),I=k.trim(),G=z.trim();let U=!0,X=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,y,S,b);else{const V=pg(s,S,"vertex"),$=pg(s,b,"fragment");gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+V+`
`+$)}else P!==""?Ye("WebGLProgram: Program Info Log:",P):(I===""||G==="")&&(X=!1);X&&(R.diagnostics={runnable:U,programLog:P,vertexShader:{log:I,prefix:_},fragmentShader:{log:G,prefix:x}})}s.deleteShader(S),s.deleteShader(b),v=new Ul(s,y),E=DT(s,y)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(y,wT)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=TT++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=b,this}let XT=0;class qT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new $T(e),n.set(e,i)),i}}class $T{constructor(e){this.id=XT++,this.code=e,this.usedTimes=0}}function YT(t){return t===tr||t===cc||t===uc}function KT(t,e,n,i,s,r){const o=new Ev,l=new qT,c=new Set,u=[],h=new Map,m=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function y(v,E,N,R,L,k){const z=R.fog,P=L.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=e.get(v.envMap||I,G),X=d[v.type];let V=i.precision;v.precision!==null&&(V=i.getMaxPrecision(v.precision),V!==v.precision&&Ye("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));const $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,te=$!==void 0?$.length:0;let pe=0;P.morphAttributes.position!==void 0&&(pe=1),P.morphAttributes.normal!==void 0&&(pe=2),P.morphAttributes.color!==void 0&&(pe=3);let Fe,J,ve,le;if(X){const Te=wi[X];Fe=Te.vertexShader,J=Te.fragmentShader}else{Fe=v.vertexShader,J=v.fragmentShader;const Te=l.getVertexShaderStage(v),ht=l.getFragmentShaderStage(v);l.update(v,Te,ht),ve=Te.id,le=ht.id}const ke=t.getRenderTarget(),Me=t.state.buffers.depth.getReversed(),de=L.isInstancedMesh===!0,ze=L.isBatchedMesh===!0,Ie=!!v.map,We=!!v.matcap,nt=!!U,K=nt&&U.isPMREMTexture===!0,re=!!v.aoMap,ye=!!v.lightMap,je=!!v.bumpMap&&v.wireframe===!1,Ve=!!v.normalMap,Ot=!!v.displacementMap,xt=!!v.emissiveMap,dt=!!v.metalnessMap,Lt=!!v.roughnessMap,Jt=v.anisotropy>0,B=v.clearcoat>0,zt=v.diffuseRoughness>0,_e=v.dispersion>0,Pe=v.retroreflectivity>0,ce=v.iridescence>0,Xe=v.sheen>0,Re=v.transmission>0,H=Jt&&!!v.anisotropyMap,A=B&&!!v.clearcoatMap,w=B&&!!v.clearcoatNormalMap,j=B&&!!v.clearcoatRoughnessMap,ae=zt&&!!v.diffuseRoughnessMap,ie=ce&&!!v.iridescenceMap,fe=ce&&!!v.iridescenceThicknessMap,Se=Xe&&!!v.sheenColorMap,ee=Xe&&!!v.sheenRoughnessMap,Z=!!v.specularMap,ue=!!v.specularColorMap,D=!!v.specularIntensityMap,se=Re&&!!v.transmissionMap,ne=Re&&!!v.thicknessMap,we=!!v.gradientMap,he=!!v.alphaMap,Ee=v.alphaTest>0,Be=!!v.alphaHash,Ze=!!v.extensions;let me=$i;v.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(me=t.toneMapping);const He=K?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Je={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:Fe,fragmentShader:J,defines:v.defines,customVertexShaderID:ve,customFragmentShaderID:le,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:ze,batchingColor:ze&&L._colorsTexture!==null,instancing:de,instancingColor:de&&L.instanceColor!==null,instancingMorph:de&&L.morphTexture!==null,outputColorSpace:ke===null?t.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ie,matcap:We,envMap:nt,envMapMode:nt&&U.mapping,envMapPMREM:K,envMapMaxLod:K?He.length-1:null,envMapSize:K?He[0].width:null,aoMap:re,lightMap:ye,bumpMap:je,normalMap:Ve,displacementMap:Ot,emissiveMap:xt,normalMapObjectSpace:Ve&&v.normalMapType===RS,normalMapTangentSpace:Ve&&v.normalMapType===Pf,packedNormalMap:Ve&&v.normalMapType===Pf&&YT(v.normalMap.format),metalnessMap:dt,roughnessMap:Lt,anisotropy:Jt,anisotropyMap:H,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:w,clearcoatRoughnessMap:j,diffuseRoughness:zt,diffuseRoughnessMap:ae,dispersion:_e,retroreflection:Pe,iridescence:ce,iridescenceMap:ie,iridescenceThicknessMap:fe,sheen:Xe,sheenColorMap:Se,sheenRoughnessMap:ee,specularMap:Z,specularColorMap:ue,specularIntensityMap:D,transmission:Re,transmissionMap:se,thicknessMap:ne,gradientMap:we,opaque:v.transparent===!1&&v.blending===Va&&v.alphaToCoverage===!1,alphaMap:he,alphaTest:Ee,alphaHash:Be,combine:v.combine,mapUv:Ie&&p(v.map.channel),aoMapUv:re&&p(v.aoMap.channel),lightMapUv:ye&&p(v.lightMap.channel),bumpMapUv:je&&p(v.bumpMap.channel),normalMapUv:Ve&&p(v.normalMap.channel),displacementMapUv:Ot&&p(v.displacementMap.channel),emissiveMapUv:xt&&p(v.emissiveMap.channel),metalnessMapUv:dt&&p(v.metalnessMap.channel),roughnessMapUv:Lt&&p(v.roughnessMap.channel),anisotropyMapUv:H&&p(v.anisotropyMap.channel),clearcoatMapUv:A&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(v.sheenRoughnessMap.channel),specularMapUv:Z&&p(v.specularMap.channel),specularColorMapUv:ue&&p(v.specularColorMap.channel),specularIntensityMapUv:D&&p(v.specularIntensityMap.channel),transmissionMapUv:se&&p(v.transmissionMap.channel),thicknessMapUv:ne&&p(v.thicknessMap.channel),alphaMapUv:he&&p(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ve||Jt),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Ie||he),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&Ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:pe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:me,decodeVideoTexture:Ie&&v.map.isVideoTexture===!0&&ct.getTransfer(v.map.colorSpace)===yt,decodeVideoTextureEmissive:xt&&v.emissiveMap.isVideoTexture===!0&&ct.getTransfer(v.emissiveMap.colorSpace)===yt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===di,flipSided:v.side===In,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ze&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&v.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function _(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const N in v.defines)E.push(N),E.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(x(E,v),f(E,v),E.push(t.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function x(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function f(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function g(v){const E=d[v.type];let N;if(E){const R=wi[E];N=gM.clone(R.uniforms)}else N=v.uniforms;return N}function M(v,E){let N=h.get(E);return N!==void 0?++N.usedTimes:(N=new WT(t,E,v,s),u.push(N),h.set(E,N)),N}function S(v){if(--v.usedTimes===0){const E=u.indexOf(v);u[E]=u[u.length-1],u.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){l.remove(v)}function C(){l.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:g,acquireProgram:M,releaseProgram:S,releaseShaderCache:b,programs:u,dispose:C}}function QT(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let l=t.get(o);return l===void 0&&(l={},t.set(o,l)),l}function i(o){t.delete(o)}function s(o,l,c){t.get(o)[l]=c}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function ZT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function yg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function _g(){const t=[];let e=0;const n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,y,_,x,f){let g=t[e];return g===void 0?(g={id:d.id,object:d,geometry:p,material:y,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:f},t[e]=g):(g.id=d.id,g.object=d,g.geometry=p,g.material=y,g.materialVariant=o(d),g.groupOrder=_,g.renderOrder=d.renderOrder,g.z=x,g.group=f),e++,g}function c(d,p,y,_,x,f,g){g.reversedDepth===!0&&(x=-x);const M=l(d,p,y,_,x,f);y.transmission>0?i.push(M):y.transparent===!0?s.push(M):n.push(M)}function u(d,p,y,_,x,f){const g=l(d,p,y,_,x,f);y.transmission>0?i.unshift(g):y.transparent===!0?s.unshift(g):n.unshift(g)}function h(d,p){n.length>1&&n.sort(d||ZT),i.length>1&&i.sort(p||yg),s.length>1&&s.sort(p||yg)}function m(){for(let d=e,p=t.length;d<p;d++){const y=t[d];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:c,unshift:u,finish:m,sort:h}}function JT(){let t=new WeakMap;function e(i,s){const r=t.get(i);let o;return r===void 0?(o=new _g,t.set(i,[o])):s>=r.length?(o=new _g,r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function eb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new q,color:new rt};break;case"SpotLight":n={position:new q,direction:new q,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new q,color:new rt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new q,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":n={color:new rt,position:new q,halfWidth:new q,halfHeight:new q};break}return t[e.id]=n,n}}}function tb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let nb=0;function ib(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function sb(t){const e=new eb,n=tb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new q);const s=new q,r=new Pt,o=new Pt;function l(u){let h=0,m=0,d=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,y=0,_=0,x=0,f=0,g=0,M=0,S=0,b=0,C=0,v=0,E=0,N=0,R=0;u.sort(ib);for(let k=0,z=u.length;k<z;k++){const P=u[k],I=P.color,G=P.intensity,U=P.distance;let X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===tr?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=I.r*G,m+=I.g*G,d+=I.b*G;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],G);R++}else if(P.isSunLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,te=n.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[y]=te,i.sunShadowMap[y]=X;const pe=$.getViewportCount();for(let Fe=0;Fe<pe;Fe++)i.sunShadowMatrix[_+Fe]=$.getMatrix(Fe),i.sunShadowCascade[_+Fe]=$._cascadeData[Fe];_+=pe,y++}i.sun[p]=V,p++}else if(P.isDirectionalLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,te=n.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,i.directionalShadow[x]=te,i.directionalShadowMap[x]=X,i.directionalShadowMatrix[x]=P.shadow.matrix,b++}i.directional[x]=V,x++}else if(P.isSpotLight){const V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(I).multiplyScalar(G),V.distance=U,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[g]=V;const $=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,$.updateMatrices(P),P.castShadow&&N++),i.spotLightMatrix[g]=$.matrix,P.castShadow){const te=n.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,i.spotShadow[g]=te,i.spotShadowMap[g]=X,v++}g++}else if(P.isRectAreaLight){const V=e.get(P);V.color.copy(I).multiplyScalar(G),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=V,M++}else if(P.isPointLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const $=P.shadow,te=n.get(P);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,te.shadowCameraNear=$.camera.near,te.shadowCameraFar=$.camera.far,i.pointShadow[f]=te,i.pointShadowMap[f]=X,i.pointShadowMatrix[f]=P.shadow.matrix,C++}i.point[f]=V,f++}else if(P.isHemisphereLight){const V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(G),V.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[S]=V,S++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=d;const L=i.hash;(L.sunLength!==p||L.directionalLength!==x||L.pointLength!==f||L.spotLength!==g||L.rectAreaLength!==M||L.hemiLength!==S||L.numSunShadows!==y||L.numDirectionalShadows!==b||L.numPointShadows!==C||L.numSpotShadows!==v||L.numSpotMaps!==E||L.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=x,i.spot.length=g,i.rectArea.length=M,i.point.length=f,i.hemi.length=S,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-N,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=R,L.sunLength=p,L.directionalLength=x,L.pointLength=f,L.spotLength=g,L.rectAreaLength=M,L.hemiLength=S,L.numSunShadows=y,L.numDirectionalShadows=b,L.numPointShadows=C,L.numSpotShadows=v,L.numSpotMaps=E,L.numLightProbes=R,i.version=nb++)}function c(u,h){let m=0,d=0,p=0,y=0,_=0,x=0;const f=h.matrixWorldInverse;for(let g=0,M=u.length;g<M;g++){const S=u[g];if(S.isSunLight){const b=i.sun[m];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(f),m++}else if(S.isDirectionalLight){const b=i.directional[d];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),d++}else if(S.isSpotLight){const b=i.spot[y];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),y++}else if(S.isRectAreaLight){const b=i.rectArea[_];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(f),o.identity(),r.copy(S.matrixWorld),r.premultiply(f),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const b=i.point[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){const b=i.hemi[x];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(f),x++}}}return{setup:l,setupView:c,state:i}}function Sg(t){const e=new sb(t),n=[],i=[],s=[];function r(m){h.camera=m,n.length=0,i.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):n.push(m)}function l(m){i.push(m)}function c(){e.setup(n),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function u(m){e.setupView(n,m)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function rb(t){let e=new WeakMap;function n(s,r=0){const o=e.get(s);let l;return o===void 0?(l=new Sg(t),e.set(s,[l])):r>=o.length?(l=new Sg(t),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:n,dispose:i}}const ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ob=`uniform sampler2D shadow_pass;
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
}`,lb=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],cb=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Mg=new Pt,Aa=new q,Wu=new q;function ub(t,e,n){let i=new po;const s=new at,r=new at,o=new kt,l=new _M,c=new SM,u={},h=n.maxTextureSize,m={[er]:In,[In]:er,[di]:di},d=new nr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:ab,fragmentShader:ob}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const y=new En;y.setAttribute("position",new $s(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new $e(y,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rl;let f=this.type;this.render=function(C,v,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;this.type===ev&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rl);const N=t.getRenderTarget(),R=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),k=t.state;k.setBlending(Gr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const z=f!==this.type;z&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(I=>I.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,I=C.length;P<I;P++){const G=C[P],U=G.shadow;if(U===void 0){Ye("WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const X=U.getFrameExtents();s.multiply(X),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,U.mapSize.y=r.y));const V=t.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||z===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ia){if(G.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ni(s.x,s.y,{format:tr,type:Ii,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),U.map.texture.name=G.name+".shadowMap",U.map.depthTexture=new ta(s.x,s.y,bi),U.map.depthTexture.name=G.name+".shadowMapDepth",U.map.depthTexture.format=Ns,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=on,U.map.depthTexture.magFilter=on}else G.isPointLight?(U.map=new Yh(s.x),U.map.depthTexture=new Nv(s.x,Li)):(U.map=new Ni(s.x,s.y),U.map.depthTexture=new ta(s.x,s.y,Li)),U.map.depthTexture.name=G.name+".shadowMap",U.map.depthTexture.format=Ns,this.type===Rl?(U.map.depthTexture.compareFunction=V?yv:vv,U.map.depthTexture.minFilter=Rn,U.map.depthTexture.magFilter=Rn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=on,U.map.depthTexture.magFilter=on);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);const $=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();G.isPointLight!==!0&&U.updateMatrices(G,E);const te=U.camera.layers.mask&4294967294?U.camera.layers:E.layers;for(let pe=0;pe<$;pe++){const Fe=U.getCamera(pe);if(G.isPointLight){const J=U.camera,ve=U.matrix,le=G.distance||J.far;le!==J.far&&(J.far=le,J.updateProjectionMatrix()),Aa.setFromMatrixPosition(G.matrixWorld),J.position.copy(Aa),Wu.copy(J.position),Wu.add(lb[pe]),J.up.copy(cb[pe]),J.lookAt(Wu),J.updateMatrixWorld(),ve.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Mg.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Mg,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)t.setRenderTarget(U.map,pe),t.clear();else{pe===0&&(t.setRenderTarget(U.map),t.clear());const J=U.getViewport(pe);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(o)}i=U.getFrustum(pe),S(v,E,Fe,G,te,this.type)}U.isPointLightShadow!==!0&&this.type===Ia&&g(U,E),U.needsUpdate=!1}f=this.type,x.needsUpdate=!1,t.setRenderTarget(N,R,L)};function g(C,v){const E=e.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null?C.mapPass=new Ni(s.x,s.y,{format:tr,type:Ii}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(v,null,E,d,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(v,null,E,p,_,null)}function M(C,v,E,N){let R=null;const L=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)R=L;else if(R=E.isPointLight===!0?c:l,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const k=R.uuid,z=v.uuid;let P=u[k];P===void 0&&(P={},u[k]=P);let I=P[z];I===void 0&&(I=R.clone(),P[z]=I,v.addEventListener("dispose",b)),R=I}if(R.visible=v.visible,R.wireframe=v.wireframe,N===Ia?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:m[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const k=t.properties.get(R);k.light=E}return R}function S(C,v,E,N,R,L){if(C.visible===!1)return;if(C.layers.test(R)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&L===Ia)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);const P=e.update(C),I=C.material;if(Array.isArray(I)){const G=P.groups;for(let U=0,X=G.length;U<X;U++){const V=G[U],$=I[V.materialIndex];if($&&$.visible){const te=M(C,$,N,L);C.onBeforeShadow(t,C,v,E,P,te,V),t.renderBufferDirect(E,null,P,te,C,V),C.onAfterShadow(t,C,v,E,P,te,V)}}}else if(I.visible){const G=M(C,I,N,L);C.onBeforeShadow(t,C,v,E,P,G,null),t.renderBufferDirect(E,null,P,G,C,null),C.onAfterShadow(t,C,v,E,P,G,null)}}const z=C.children;for(let P=0,I=z.length;P<I;P++)S(z[P],v,E,N,R,L)}function b(C){C.target.removeEventListener("dispose",b);for(const E in u){const N=u[E],R=C.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function db(t,e){function n(){let D=!1;const se=new kt;let ne=null;const we=new kt(0,0,0,0);return{setMask:function(he){ne!==he&&!D&&(t.colorMask(he,he,he,he),ne=he)},setLocked:function(he){D=he},setClear:function(he,Ee,Be,Ze,me){me===!0&&(he*=Ze,Ee*=Ze,Be*=Ze),se.set(he,Ee,Be,Ze),we.equals(se)===!1&&(t.clearColor(he,Ee,Be,Ze),we.copy(se))},reset:function(){D=!1,ne=null,we.set(-1,0,0,0)}}}function i(){let D=!1,se=!1,ne=null,we=null,he=null;return{setReversed:function(Ee){if(se!==Ee){const Be=e.get("EXT_clip_control");Ee?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),se=Ee;const Ze=he;he=null,this.setClear(Ze)}},getReversed:function(){return se},setTest:function(Ee){Ee?Me(t.DEPTH_TEST):de(t.DEPTH_TEST)},setMask:function(Ee){ne!==Ee&&!D&&(t.depthMask(Ee),ne=Ee)},setFunc:function(Ee){if(se&&(Ee=BS[Ee]),we!==Ee){switch(Ee){case Wd:t.depthFunc(t.NEVER);break;case Xd:t.depthFunc(t.ALWAYS);break;case qd:t.depthFunc(t.LESS);break;case co:t.depthFunc(t.LEQUAL);break;case $d:t.depthFunc(t.EQUAL);break;case Yd:t.depthFunc(t.GEQUAL);break;case Kd:t.depthFunc(t.GREATER);break;case Qd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}we=Ee}},setLocked:function(Ee){D=Ee},setClear:function(Ee){he!==Ee&&(he=Ee,se&&(Ee=1-Ee),t.clearDepth(Ee))},reset:function(){D=!1,ne=null,we=null,he=null,se=!1}}}function s(){let D=!1,se=null,ne=null,we=null,he=null,Ee=null,Be=null,Ze=null,me=null;return{setTest:function(He){D||(He?Me(t.STENCIL_TEST):de(t.STENCIL_TEST))},setMask:function(He){se!==He&&!D&&(t.stencilMask(He),se=He)},setFunc:function(He,Je,Te){(ne!==He||we!==Je||he!==Te)&&(t.stencilFunc(He,Je,Te),ne=He,we=Je,he=Te)},setOp:function(He,Je,Te){(Ee!==He||Be!==Je||Ze!==Te)&&(t.stencilOp(He,Je,Te),Ee=He,Be=Je,Ze=Te)},setLocked:function(He){D=He},setClear:function(He){me!==He&&(t.clearStencil(He),me=He)},reset:function(){D=!1,se=null,ne=null,we=null,he=null,Ee=null,Be=null,Ze=null,me=null}}}const r=new n,o=new i,l=new s;let c={};const u=new WeakMap;let h={},m={},d={},p=new WeakMap,y=[],_=null,x=!1,f=null,g=null,M=null,S=null,b=null,C=null,v=null,E=new rt(0,0,0),N=0,R=!1,L=null,k=null,z=null,P=null,I=null;const G=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,X=0;const V=t.getParameter(t.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=X>=2);let $=null,te={};const pe=t.getParameter(t.SCISSOR_BOX),Fe=t.getParameter(t.VIEWPORT),J=new kt().fromArray(pe),ve=new kt().fromArray(Fe);function le(D,se,ne,we){const he=new Uint8Array(4),Ee=t.createTexture();t.bindTexture(D,Ee),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Be=0;Be<ne;Be++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,we,0,t.RGBA,t.UNSIGNED_BYTE,he):t.texImage2D(se+Be,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,he);return Ee}const ke={};ke[t.TEXTURE_2D]=le(t.TEXTURE_2D,t.TEXTURE_2D,1),ke[t.TEXTURE_CUBE_MAP]=le(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[t.TEXTURE_2D_ARRAY]=le(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ke[t.TEXTURE_3D]=le(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Me(t.DEPTH_TEST),o.setFunc(co),je(!1),Ve(Tm),Me(t.CULL_FACE),re(Gr);function Me(D){h[D]!==!0&&(t.enable(D),h[D]=!0)}function de(D){h[D]!==!1&&(t.disable(D),h[D]=!1)}function ze(D,se){return d[D]!==se?(t.bindFramebuffer(D,se),d[D]=se,D===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=se),D===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=se),!0):!1}function Ie(D,se){let ne=y,we=!1;if(D){ne=p.get(se),ne===void 0&&(ne=[],p.set(se,ne));const he=D.textures;if(ne.length!==he.length||ne[0]!==t.COLOR_ATTACHMENT0){for(let Ee=0,Be=he.length;Ee<Be;Ee++)ne[Ee]=t.COLOR_ATTACHMENT0+Ee;ne.length=he.length,we=!0}}else ne[0]!==t.BACK&&(ne[0]=t.BACK,we=!0);we&&t.drawBuffers(ne)}function We(D){return _!==D?(t.useProgram(D),_=D,!0):!1}const nt={[wr]:t.FUNC_ADD,[lS]:t.FUNC_SUBTRACT,[cS]:t.FUNC_REVERSE_SUBTRACT};nt[uS]=t.MIN,nt[dS]=t.MAX;const K={[fS]:t.ZERO,[hS]:t.ONE,[pS]:t.SRC_COLOR,[tv]:t.SRC_ALPHA,[_S]:t.SRC_ALPHA_SATURATE,[vS]:t.DST_COLOR,[gS]:t.DST_ALPHA,[mS]:t.ONE_MINUS_SRC_COLOR,[nv]:t.ONE_MINUS_SRC_ALPHA,[yS]:t.ONE_MINUS_DST_COLOR,[xS]:t.ONE_MINUS_DST_ALPHA,[SS]:t.CONSTANT_COLOR,[MS]:t.ONE_MINUS_CONSTANT_COLOR,[ES]:t.CONSTANT_ALPHA,[wS]:t.ONE_MINUS_CONSTANT_ALPHA};function re(D,se,ne,we,he,Ee,Be,Ze,me,He){if(D===Gr){x===!0&&(de(t.BLEND),x=!1);return}if(x===!1&&(Me(t.BLEND),x=!0),D!==oS){if(D!==f||He!==R){if((g!==wr||b!==wr)&&(t.blendEquation(t.FUNC_ADD),g=wr,b=wr),He)switch(D){case Va:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case bm:t.blendFunc(t.ONE,t.ONE);break;case Am:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Cm:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:gt("WebGLState: Invalid blending: ",D);break}else switch(D){case Va:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case bm:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Am:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cm:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",D);break}M=null,S=null,C=null,v=null,E.set(0,0,0),N=0,f=D,R=He}return}he=he||se,Ee=Ee||ne,Be=Be||we,(se!==g||he!==b)&&(t.blendEquationSeparate(nt[se],nt[he]),g=se,b=he),(ne!==M||we!==S||Ee!==C||Be!==v)&&(t.blendFuncSeparate(K[ne],K[we],K[Ee],K[Be]),M=ne,S=we,C=Ee,v=Be),(Ze.equals(E)===!1||me!==N)&&(t.blendColor(Ze.r,Ze.g,Ze.b,me),E.copy(Ze),N=me),f=D,R=!1}function ye(D,se){D.side===di?de(t.CULL_FACE):Me(t.CULL_FACE);let ne=D.side===In;se&&(ne=!ne),je(ne),D.blending===Va&&D.transparent===!1?re(Gr):re(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const we=D.stencilWrite;l.setTest(we),we&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),xt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Me(t.SAMPLE_ALPHA_TO_COVERAGE):de(t.SAMPLE_ALPHA_TO_COVERAGE)}function je(D){L!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),L=D)}function Ve(D){D!==rS?(Me(t.CULL_FACE),D!==k&&(D===Tm?t.cullFace(t.BACK):D===aS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):de(t.CULL_FACE),k=D}function Ot(D){D!==z&&(U&&t.lineWidth(D),z=D)}function xt(D,se,ne){D?(Me(t.POLYGON_OFFSET_FILL),(P!==se||I!==ne)&&(P=se,I=ne,o.getReversed()&&(se=-se,ne=-ne),t.polygonOffset(se,ne))):de(t.POLYGON_OFFSET_FILL)}function dt(D){D?Me(t.SCISSOR_TEST):de(t.SCISSOR_TEST)}function Lt(D){D===void 0&&(D=t.TEXTURE0+G-1),$!==D&&(t.activeTexture(D),$=D)}function Jt(D,se,ne){ne===void 0&&($===null?ne=t.TEXTURE0+G-1:ne=$);let we=te[ne];we===void 0&&(we={type:void 0,texture:void 0},te[ne]=we),(we.type!==D||we.texture!==se)&&($!==ne&&(t.activeTexture(ne),$=ne),t.bindTexture(D,se||ke[D]),we.type=D,we.texture=se)}function B(){const D=te[$];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function zt(){try{t.compressedTexImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function _e(){try{t.compressedTexImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function Pe(){try{t.texSubImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function ce(){try{t.texSubImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function Xe(){try{t.compressedTexSubImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function Re(){try{t.compressedTexSubImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function H(){try{t.texStorage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function A(){try{t.texStorage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function w(){try{t.texImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function j(){try{t.texImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function ae(D){return m[D]!==void 0?m[D]:t.getParameter(D)}function ie(D,se){m[D]!==se&&(t.pixelStorei(D,se),m[D]=se)}function fe(D){J.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function Se(D){ve.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),ve.copy(D))}function ee(D,se){let ne=u.get(se);ne===void 0&&(ne=new WeakMap,u.set(se,ne));let we=ne.get(D);we===void 0&&(we=t.getUniformBlockIndex(se,D.name),t.uniformBlockBinding(se,we,we),ne.set(D,we))}function Z(D,se,ne){const he=u.get(se).get(D);c[he]!==ne&&(t.bindBufferBase(t.UNIFORM_BUFFER,he,ne),c[he]=ne)}function ue(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},m={},$=null,te={},d={},c={},p=new WeakMap,y=[],_=null,x=!1,f=null,g=null,M=null,S=null,b=null,C=null,v=null,E=new rt(0,0,0),N=0,R=!1,L=null,k=null,z=null,P=null,I=null,J.set(0,0,t.canvas.width,t.canvas.height),ve.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Me,disable:de,bindFramebuffer:ze,drawBuffers:Ie,useProgram:We,setBlending:re,setMaterial:ye,setFlipSided:je,setCullFace:Ve,setLineWidth:Ot,setPolygonOffset:xt,setScissorTest:dt,activeTexture:Lt,bindTexture:Jt,unbindTexture:B,compressedTexImage2D:zt,compressedTexImage3D:_e,texImage2D:w,texImage3D:j,pixelStorei:ie,getParameter:ae,updateUBOMapping:ee,uniformBlockBinding:Z,texStorage2D:H,texStorage3D:A,texSubImage2D:Pe,texSubImage3D:ce,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Re,scissor:fe,viewport:Se,reset:ue}}function fb(t,e,n,i,s,r,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new at,h=new WeakMap,m=new Set;let d;const p=new WeakMap,y=new Set,_=new FinalizationRegistry(A=>y.delete(A));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,w){return x?new OffscreenCanvas(A,w):hc("canvas")}function g(A,w,j){let ae=1;const ie=H(A);if((ie.width>j||ie.height>j)&&(ae=j/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const fe=Math.floor(ae*ie.width),Se=Math.floor(ae*ie.height);d===void 0&&(d=f(fe,Se));const ee=w?f(fe,Se):d;return ee.width=fe,ee.height=Se,ee.getContext("2d").drawImage(A,0,0,fe,Se),Ye("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+fe+"x"+Se+")."),ee}else return"data"in A&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function M(A){return A.generateMipmaps}function S(A){t.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?t.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function C(A,w,j,ae,ie,fe=!1){if(A!==null){if(t[A]!==void 0)return t[A];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Se;ae&&(Se=e.get("EXT_texture_norm16"),Se||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=w;if(w===t.RED&&(j===t.FLOAT&&(ee=t.R32F),j===t.HALF_FLOAT&&(ee=t.R16F),j===t.UNSIGNED_BYTE&&(ee=t.R8),j===t.UNSIGNED_SHORT&&Se&&(ee=Se.R16_EXT),j===t.SHORT&&Se&&(ee=Se.R16_SNORM_EXT)),w===t.RED_INTEGER&&(j===t.UNSIGNED_BYTE&&(ee=t.R8UI),j===t.UNSIGNED_SHORT&&(ee=t.R16UI),j===t.UNSIGNED_INT&&(ee=t.R32UI),j===t.BYTE&&(ee=t.R8I),j===t.SHORT&&(ee=t.R16I),j===t.INT&&(ee=t.R32I)),w===t.RG&&(j===t.FLOAT&&(ee=t.RG32F),j===t.HALF_FLOAT&&(ee=t.RG16F),j===t.UNSIGNED_BYTE&&(ee=t.RG8),j===t.UNSIGNED_SHORT&&Se&&(ee=Se.RG16_EXT),j===t.SHORT&&Se&&(ee=Se.RG16_SNORM_EXT)),w===t.RG_INTEGER&&(j===t.UNSIGNED_BYTE&&(ee=t.RG8UI),j===t.UNSIGNED_SHORT&&(ee=t.RG16UI),j===t.UNSIGNED_INT&&(ee=t.RG32UI),j===t.BYTE&&(ee=t.RG8I),j===t.SHORT&&(ee=t.RG16I),j===t.INT&&(ee=t.RG32I)),w===t.RGB_INTEGER&&(j===t.UNSIGNED_BYTE&&(ee=t.RGB8UI),j===t.UNSIGNED_SHORT&&(ee=t.RGB16UI),j===t.UNSIGNED_INT&&(ee=t.RGB32UI),j===t.BYTE&&(ee=t.RGB8I),j===t.SHORT&&(ee=t.RGB16I),j===t.INT&&(ee=t.RGB32I)),w===t.RGBA_INTEGER&&(j===t.UNSIGNED_BYTE&&(ee=t.RGBA8UI),j===t.UNSIGNED_SHORT&&(ee=t.RGBA16UI),j===t.UNSIGNED_INT&&(ee=t.RGBA32UI),j===t.BYTE&&(ee=t.RGBA8I),j===t.SHORT&&(ee=t.RGBA16I),j===t.INT&&(ee=t.RGBA32I)),w===t.RGB&&(j===t.UNSIGNED_SHORT&&Se&&(ee=Se.RGB16_EXT),j===t.SHORT&&Se&&(ee=Se.RGB16_SNORM_EXT),j===t.UNSIGNED_INT_5_9_9_9_REV&&(ee=t.RGB9_E5),j===t.UNSIGNED_INT_10F_11F_11F_REV&&(ee=t.R11F_G11F_B10F)),w===t.RGBA){const Z=fe?fc:ct.getTransfer(ie);j===t.FLOAT&&(ee=t.RGBA32F),j===t.HALF_FLOAT&&(ee=t.RGBA16F),j===t.UNSIGNED_BYTE&&(ee=Z===yt?t.SRGB8_ALPHA8:t.RGBA8),j===t.UNSIGNED_SHORT&&Se&&(ee=Se.RGBA16_EXT),j===t.SHORT&&Se&&(ee=Se.RGBA16_SNORM_EXT),j===t.UNSIGNED_SHORT_4_4_4_4&&(ee=t.RGBA4),j===t.UNSIGNED_SHORT_5_5_5_1&&(ee=t.RGB5_A1)}return(ee===t.R16F||ee===t.R32F||ee===t.RG16F||ee===t.RG32F||ee===t.RGBA16F||ee===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(A,w){let j;return A?w===null||w===Li||w===ea?j=t.DEPTH24_STENCIL8:w===bi?j=t.DEPTH32F_STENCIL8:w===fo&&(j=t.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Li||w===ea?j=t.DEPTH_COMPONENT24:w===bi?j=t.DEPTH_COMPONENT32F:w===fo&&(j=t.DEPTH_COMPONENT16),j}function E(A,w){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==on&&A.minFilter!==Rn?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function N(A){const w=new WeakRef(A);i.get(A).__ref=w,y.add(w),_.register(A,w,w)}function R(A){const w=i.get(A).__ref;w!==void 0&&(y.delete(w),_.unregister(w))}function L(A){z(A.target)}function k(A){P(A.target)}function z(A){A.removeEventListener("dispose",L),R(A),G(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&m.delete(A)}function P(A){A.removeEventListener("dispose",k),R(A),X(A)}function I(){for(const A of y){const w=A.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):z(w))}y.clear(),m.clear()}function G(A){const w=i.get(A);if(w.__webglInit===void 0)return;const j=A.source,ae=p.get(j);if(ae){const ie=ae[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&U(A),Object.keys(ae).length===0&&p.delete(j)}i.remove(A)}function U(A){const w=i.get(A);t.deleteTexture(w.__webglTexture);const j=A.source,ae=p.get(j);delete ae[w.__cacheKey],o.memory.textures--}function X(A){const w=i.get(A);w.__depthDisposeCallback&&w.__depthDisposeCallback();const j=A.depthTexture;if(j&&j.renderTarget===A&&z(j),A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let fe=0;fe<w.__webglFramebuffer[ie].length;fe++)t.deleteFramebuffer(w.__webglFramebuffer[ie][fe]);else t.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)t.deleteFramebuffer(w.__webglFramebuffer[ie]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ae=A.textures;for(let ie=0,fe=ae.length;ie<fe;ie++){const Se=i.get(ae[ie]);Se.__webglTexture&&(t.deleteTexture(Se.__webglTexture),o.memory.textures--),i.remove(ae[ie])}i.remove(A)}let V=0;function $(){V=0}function te(){return V}function pe(A){V=A}function Fe(){const A=V;return A>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,A}function J(A){const w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.mipmapsAutoUpdate),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function ve(A,w){const j=i.get(A);if(A.isVideoTexture&&Xe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&j.__version!==A.version){const ae=A.image;if(ae===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(j,A,w);return}}else A.isExternalTexture&&(j.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,j.__webglTexture,t.TEXTURE0+w)}function le(A,w){const j=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&j.__version!==A.version){ye(j,A,w);return}else A.isExternalTexture&&(j.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,j.__webglTexture,t.TEXTURE0+w)}function ke(A,w){const j=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&j.__version!==A.version){ye(j,A,w);return}n.bindTexture(t.TEXTURE_3D,j.__webglTexture,t.TEXTURE0+w)}function Me(A,w){const j=i.get(A);if(A.version>0&&j.__version!==A.version){je(j,A,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,j.__webglTexture,t.TEXTURE0+w)}const de={[Zd]:t.REPEAT,[Xi]:t.CLAMP_TO_EDGE,[Jd]:t.MIRRORED_REPEAT},ze={[on]:t.NEAREST,[AS]:t.NEAREST_MIPMAP_NEAREST,[Wo]:t.NEAREST_MIPMAP_LINEAR,[Rn]:t.LINEAR,[vu]:t.LINEAR_MIPMAP_NEAREST,[xs]:t.LINEAR_MIPMAP_LINEAR},Ie={[PS]:t.NEVER,[_v]:t.ALWAYS,[LS]:t.LESS,[vv]:t.LEQUAL,[IS]:t.EQUAL,[yv]:t.GEQUAL,[DS]:t.GREATER,[kS]:t.NOTEQUAL};function We(A,w){if(w.type===bi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Rn||w.magFilter===vu||w.magFilter===Wo||w.magFilter===xs||w.minFilter===Rn||w.minFilter===vu||w.minFilter===Wo||w.minFilter===xs)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(A,t.TEXTURE_WRAP_S,de[w.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,de[w.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,de[w.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,ze[w.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,ze[w.minFilter]),w.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,Ie[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==Wo&&w.minFilter!==xs||w.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function nt(A,w){let j=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",L),N(w));const ae=w.source;let ie=p.get(ae);ie===void 0&&(ie={},p.set(ae,ie));const fe=J(w);if(fe!==A.__cacheKey){ie[fe]===void 0&&(ie[fe]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ie[fe].usedTimes++;const Se=ie[A.__cacheKey];Se!==void 0&&(ie[A.__cacheKey].usedTimes--,Se.usedTimes===0&&U(w)),A.__cacheKey=fe,A.__webglTexture=ie[fe].texture}return j}function K(A,w,j){return Math.floor(Math.floor(A/j)/w)}function re(A,w,j,ae){const fe=A.updateRanges;if(fe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,w.width,w.height,j,ae,w.data);else{fe.sort((D,se)=>D.start-se.start);let Se=0;for(let D=1;D<fe.length;D++){const se=fe[Se],ne=fe[D],we=se.start+se.count,he=K(ne.start,w.width,4),Ee=K(se.start,w.width,4);ne.start<=we+1&&he===Ee&&K(ne.start+ne.count-1,w.width,4)===he?se.count=Math.max(se.count,ne.start+ne.count-se.start):(++Se,fe[Se]=ne)}fe.length=Se+1;const ee=n.getParameter(t.UNPACK_ROW_LENGTH),Z=n.getParameter(t.UNPACK_SKIP_PIXELS),ue=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,w.width);for(let D=0,se=fe.length;D<se;D++){const ne=fe[D],we=Math.floor(ne.start/4),he=Math.ceil(ne.count/4),Ee=we%w.width,Be=Math.floor(we/w.width),Ze=he,me=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(t.UNPACK_SKIP_ROWS,Be),n.texSubImage2D(t.TEXTURE_2D,0,Ee,Be,Ze,me,j,ae,w.data)}A.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ee),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(t.UNPACK_SKIP_ROWS,ue)}}function ye(A,w,j){let ae=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=t.TEXTURE_3D);const ie=nt(A,w),fe=w.source;n.bindTexture(ae,A.__webglTexture,t.TEXTURE0+j);const Se=i.get(fe);if(fe.version!==Se.__version||ie===!0){if(n.activeTexture(t.TEXTURE0+j),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const me=ct.getPrimaries(ct.workingColorSpace),He=w.colorSpace===ps?null:ct.getPrimaries(w.colorSpace),Je=w.colorSpace===ps||me===He?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment);let Z=g(w.image,!1,s.maxTextureSize);Z=Re(w,Z);const ue=r.convert(w.format,w.colorSpace),D=r.convert(w.type);let se=C(w.internalFormat,ue,D,w.normalized,w.colorSpace,w.isVideoTexture);We(ae,w);let ne;const we=w.mipmaps,he=w.isVideoTexture!==!0,Ee=Se.__version===void 0||ie===!0,Be=fe.dataReady,Ze=E(w,Z);if(w.isDepthTexture)se=v(w.format===vs,w.type),Ee&&(he?n.texStorage2D(t.TEXTURE_2D,1,se,Z.width,Z.height):n.texImage2D(t.TEXTURE_2D,0,se,Z.width,Z.height,0,ue,D,null));else if(w.isDataTexture)if(we.length>0){he&&Ee&&n.texStorage2D(t.TEXTURE_2D,Ze,se,we[0].width,we[0].height);for(let me=0,He=we.length;me<He;me++)ne=we[me],he?Be&&n.texSubImage2D(t.TEXTURE_2D,me,0,0,ne.width,ne.height,ue,D,ne.data):n.texImage2D(t.TEXTURE_2D,me,se,ne.width,ne.height,0,ue,D,ne.data);w.generateMipmaps=!1}else he?(Ee&&n.texStorage2D(t.TEXTURE_2D,Ze,se,Z.width,Z.height),Be&&re(w,Z,ue,D)):n.texImage2D(t.TEXTURE_2D,0,se,Z.width,Z.height,0,ue,D,Z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){he&&Ee&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ze,se,we[0].width,we[0].height,Z.depth);for(let me=0,He=we.length;me<He;me++)if(ne=we[me],w.format!==Ai)if(ue!==null)if(he){if(Be)if(w.layerUpdates.size>0){const Je=tg(ne.width,ne.height,w.format,w.type);for(const Te of w.layerUpdates){const ht=ne.data.subarray(Te*Je/ne.data.BYTES_PER_ELEMENT,(Te+1)*Je/ne.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,me,0,0,Te,ne.width,ne.height,1,ue,ht)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,me,0,0,0,ne.width,ne.height,Z.depth,ue,ne.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,me,se,ne.width,ne.height,Z.depth,0,ne.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Be&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,me,0,0,0,ne.width,ne.height,Z.depth,ue,D,ne.data):n.texImage3D(t.TEXTURE_2D_ARRAY,me,se,ne.width,ne.height,Z.depth,0,ue,D,ne.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{he&&Ee&&n.texStorage2D(t.TEXTURE_2D,Ze,se,we[0].width,we[0].height);for(let me=0,He=we.length;me<He;me++)ne=we[me],w.format!==Ai?ue!==null?he?Be&&n.compressedTexSubImage2D(t.TEXTURE_2D,me,0,0,ne.width,ne.height,ue,ne.data):n.compressedTexImage2D(t.TEXTURE_2D,me,se,ne.width,ne.height,0,ne.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Be&&n.texSubImage2D(t.TEXTURE_2D,me,0,0,ne.width,ne.height,ue,D,ne.data):n.texImage2D(t.TEXTURE_2D,me,se,ne.width,ne.height,0,ue,D,ne.data)}else if(w.isDataArrayTexture)if(he){if(Ee&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ze,se,Z.width,Z.height,Z.depth),Be)if(w.layerUpdates.size>0){const me=tg(Z.width,Z.height,w.format,w.type);for(const He of w.layerUpdates){const Je=Z.data.subarray(He*me/Z.data.BYTES_PER_ELEMENT,(He+1)*me/Z.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,He,Z.width,Z.height,1,ue,D,Je)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ue,D,Z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,se,Z.width,Z.height,Z.depth,0,ue,D,Z.data);else if(w.isData3DTexture)he?(Ee&&n.texStorage3D(t.TEXTURE_3D,Ze,se,Z.width,Z.height,Z.depth),Be&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ue,D,Z.data)):n.texImage3D(t.TEXTURE_3D,0,se,Z.width,Z.height,Z.depth,0,ue,D,Z.data);else if(w.isFramebufferTexture){if(Ee)if(he)n.texStorage2D(t.TEXTURE_2D,Ze,se,Z.width,Z.height);else{let me=Z.width,He=Z.height;for(let Je=0;Je<Ze;Je++)n.texImage2D(t.TEXTURE_2D,Je,se,me,He,0,ue,D,null),me>>=1,He>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in t){const me=t.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),Z.parentNode!==me){me.appendChild(Z),m.add(w),me.onpaint=He=>{const Je=He.changedElements;for(const Te of m)Je.includes(Te.image)&&(Te.needsUpdate=!0)},me.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,Z);else{const Je=t.RGBA,Te=t.RGBA,ht=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Je,Te,ht,Z)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(we.length>0){if(he&&Ee){const me=H(we[0]);n.texStorage2D(t.TEXTURE_2D,Ze,se,me.width,me.height)}for(let me=0,He=we.length;me<He;me++)ne=we[me],he?Be&&n.texSubImage2D(t.TEXTURE_2D,me,0,0,ue,D,ne):n.texImage2D(t.TEXTURE_2D,me,se,ue,D,ne);w.generateMipmaps=!1}else if(he){if(Ee){const me=H(Z);n.texStorage2D(t.TEXTURE_2D,Ze,se,me.width,me.height)}Be&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ue,D,Z)}else n.texImage2D(t.TEXTURE_2D,0,se,ue,D,Z);M(w)&&w.mipmapsAutoUpdate===!0&&S(ae),Se.__version=fe.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function je(A,w,j){if(w.image.length!==6)return;const ae=nt(A,w),ie=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+j);const fe=i.get(ie);if(ie.version!==fe.__version||ae===!0){n.activeTexture(t.TEXTURE0+j);const Se=ct.getPrimaries(ct.workingColorSpace),ee=w.colorSpace===ps?null:ct.getPrimaries(w.colorSpace),Z=w.colorSpace===ps||Se===ee?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const ue=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,se=[];for(let Te=0;Te<6;Te++)!ue&&!D?se[Te]=g(w.image[Te],!0,s.maxCubemapSize):se[Te]=D?w.image[Te].image:w.image[Te],se[Te]=Re(w,se[Te]);const ne=se[0],we=r.convert(w.format,w.colorSpace),he=r.convert(w.type);let Ee=C(w.internalFormat,we,he,w.normalized,w.colorSpace);const Be=w.isVideoTexture!==!0,Ze=fe.__version===void 0||ae===!0,me=ie.dataReady;let He=E(w,ne);We(t.TEXTURE_CUBE_MAP,w);let Je;if(w.isDepthTexture){if(Ee=v(w.format===vs,w.type),Ze)if(Be)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Ee,ne.width,ne.height);else for(let Te=0;Te<6;Te++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,ne.width,ne.height,0,we,he,null)}else if(ue){Be&&Ze&&n.texStorage2D(t.TEXTURE_CUBE_MAP,He,Ee,ne.width,ne.height);for(let Te=0;Te<6;Te++){Je=se[Te].mipmaps;for(let ht=0;ht<Je.length;ht++){const Ht=Je[ht];w.format!==Ai?we!==null?Be?me&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht,0,0,Ht.width,Ht.height,we,Ht.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht,Ee,Ht.width,Ht.height,0,Ht.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht,0,0,Ht.width,Ht.height,we,he,Ht.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht,Ee,Ht.width,Ht.height,0,we,he,Ht.data)}}}else{if(Je=w.mipmaps,Be&&Ze){Je.length>0&&He++;const Te=H(se[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,He,Ee,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(D){Be?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,se[Te].width,se[Te].height,we,he,se[Te].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,se[Te].width,se[Te].height,0,we,he,se[Te].data);for(let ht=0;ht<Je.length;ht++){const ti=Je[ht].image[Te].image;Be?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht+1,0,0,ti.width,ti.height,we,he,ti.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht+1,Ee,ti.width,ti.height,0,we,he,ti.data)}}else{Be?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,we,he,se[Te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Ee,we,he,se[Te]);for(let ht=0;ht<Je.length;ht++){const Ht=Je[ht];Be?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht+1,0,0,we,he,Ht.image[Te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ht+1,Ee,we,he,Ht.image[Te])}}}M(w)&&w.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),fe.__version=ie.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Ve(A,w,j,ae,ie,fe){const Se=r.convert(j.format,j.colorSpace),ee=r.convert(j.type),Z=C(j.internalFormat,Se,ee,j.normalized,j.colorSpace),ue=i.get(w),D=i.get(j);if(D.__renderTarget=w,!ue.__hasExternalTextures){const se=Math.max(1,w.width>>fe),ne=Math.max(1,w.height>>fe);ie===t.TEXTURE_3D||ie===t.TEXTURE_2D_ARRAY?n.texImage3D(ie,fe,Z,se,ne,w.depth,0,Se,ee,null):n.texImage2D(ie,fe,Z,se,ne,0,Se,ee,null)}n.bindFramebuffer(t.FRAMEBUFFER,A),ce(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ae,ie,D.__webglTexture,0,Pe(w)):(ie===t.TEXTURE_2D||ie>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ae,ie,D.__webglTexture,fe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ot(A,w,j){if(t.bindRenderbuffer(t.RENDERBUFFER,A),w.depthBuffer){const ae=w.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,fe=v(w.stencilBuffer,ie),Se=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ce(w)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Pe(w),fe,w.width,w.height):j?t.renderbufferStorageMultisample(t.RENDERBUFFER,Pe(w),fe,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,fe,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Se,t.RENDERBUFFER,A)}else{const ae=w.textures;for(let ie=0;ie<ae.length;ie++){const fe=ae[ie],Se=r.convert(fe.format,fe.colorSpace),ee=r.convert(fe.type),Z=C(fe.internalFormat,Se,ee,fe.normalized,fe.colorSpace);ce(w)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Pe(w),Z,w.width,w.height):j?t.renderbufferStorageMultisample(t.RENDERBUFFER,Pe(w),Z,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,Z,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function xt(A,w,j){const ae=w.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(w.depthTexture);ie.__renderTarget=w;const fe=ae?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||fe.width!==w.width||fe.height!==w.height)&&(fe.width=w.width,fe.height=w.height,w.depthTexture.needsUpdate=!0),ae?Me(w.depthTexture,0):ve(w.depthTexture,0);const Se=ie.__webglTexture,ee=Pe(w),Z=ae?t.TEXTURE_CUBE_MAP_POSITIVE_X+j:t.TEXTURE_2D,ue=w.depthTexture.format===vs?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ns)ce(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,Z,Se,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,ue,Z,Se,0);else if(w.depthTexture.format===vs)ce(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,Z,Se,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,ue,Z,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(A){const w=i.get(A),j=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){const ae=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=ae}if(A.depthTexture&&!w.__autoAllocateDepthBuffer)if(j)for(let ae=0;ae<6;ae++)xt(w.__webglFramebuffer[ae],A,ae);else A.texture.mipmaps.length>0?xt(w.__webglFramebuffer[0],A,0):xt(w.__webglFramebuffer,A,0);else if(j){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=t.createRenderbuffer(),Ot(w.__webglDepthbuffer[ae],A,!1);else{const ie=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer[ae];t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,fe)}}else if(A.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),Ot(w.__webglDepthbuffer,A,!1);else{const ie=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,fe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Lt(A,w,j){const ae=i.get(A);w!==void 0&&Ve(ae.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),j!==void 0&&dt(A)}function Jt(A){const w=A.texture,j=i.get(A),ae=i.get(w);A.addEventListener("dispose",k),N(A);const ie=A.textures,fe=A.isWebGLCubeRenderTarget===!0,Se=ie.length>1;if(Se||(ae.__webglTexture===void 0&&(ae.__webglTexture=t.createTexture()),ae.__version=w.version,o.memory.textures++),fe){j.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0){j.__webglFramebuffer[ee]=[];for(let Z=0;Z<w.mipmaps.length;Z++)j.__webglFramebuffer[ee][Z]=t.createFramebuffer()}else j.__webglFramebuffer[ee]=t.createFramebuffer()}else{if(w.mipmaps.length>0){j.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)j.__webglFramebuffer[ee]=t.createFramebuffer()}else j.__webglFramebuffer=t.createFramebuffer();if(Se)for(let ee=0,Z=ie.length;ee<Z;ee++){const ue=i.get(ie[ee]);ue.__webglTexture===void 0&&(ue.__webglTexture=t.createTexture(),o.memory.textures++)}if(A.samples>0&&ce(A)===!1){j.__webglMultisampledFramebuffer=t.createFramebuffer(),j.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){const Z=ie[ee];j.__webglColorRenderbuffer[ee]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,j.__webglColorRenderbuffer[ee]);const ue=r.convert(Z.format,Z.colorSpace),D=r.convert(Z.type),se=C(Z.internalFormat,ue,D,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),ne=Pe(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,se,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ee,t.RENDERBUFFER,j.__webglColorRenderbuffer[ee])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(j.__webglDepthRenderbuffer=t.createRenderbuffer(),Ot(j.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(fe){n.bindTexture(t.TEXTURE_CUBE_MAP,ae.__webglTexture),We(t.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)Ve(j.__webglFramebuffer[ee][Z],A,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Z);else Ve(j.__webglFramebuffer[ee],A,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);M(w)?S(t.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}else if(Se){for(let ee=0,Z=ie.length;ee<Z;ee++){const ue=ie[ee],D=i.get(ue);let se=t.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(se=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,D.__webglTexture),We(se,ue),Ve(j.__webglFramebuffer,A,ue,t.COLOR_ATTACHMENT0+ee,se,0),M(ue)&&S(se)}n.unbindTexture()}else{let ee=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ee=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ee,ae.__webglTexture),We(ee,w),w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)Ve(j.__webglFramebuffer[Z],A,w,t.COLOR_ATTACHMENT0,ee,Z);else Ve(j.__webglFramebuffer,A,w,t.COLOR_ATTACHMENT0,ee,0);M(w)?S(ee):w.mipmaps.length>0&&t.texParameteri(ee,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}A.depthBuffer&&dt(A)}function B(A){const w=A.textures;for(let j=0,ae=w.length;j<ae;j++){const ie=w[j];if(M(ie)&&ie.mipmapsAutoUpdate===!0){const fe=b(A),Se=i.get(ie).__webglTexture;n.bindTexture(fe,Se),S(fe),n.unbindTexture()}}}const zt=[];function _e(A){if(A.samples>0){if(ce(A)===!1){const w=A.textures,j=A.width,ae=A.height;let ie=t.COLOR_BUFFER_BIT;const fe=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=i.get(A),ee=w.length>1;if(ee)for(let ue=0;ue<w.length;ue++)n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ue=0;ue<w.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=t.STENCIL_BUFFER_BIT)),ee){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Se.__webglColorRenderbuffer[ue]);const D=i.get(w[ue]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}t.blitFramebuffer(0,0,j,ae,0,0,j,ae,ie,t.NEAREST),c===!0&&(zt.length=0,zt.push(t.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&zt.push(fe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,zt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ee)for(let ue=0;ue<w.length;ue++){n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,Se.__webglColorRenderbuffer[ue]);const D=i.get(w[ue]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){const w=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function Pe(A){return Math.min(s.maxSamples,A.samples)}function ce(A){const w=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xe(A){const w=o.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function Re(A,w){const j=A.colorSpace,ae=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||j!==dc&&j!==ps&&(ct.getTransfer(j)===yt?(ae!==Ai||ie!==zn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",j)),w}function H(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=Fe,this.resetTextureUnits=$,this.getTextureUnits=te,this.setTextureUnits=pe,this.setTexture2D=ve,this.setTexture2DArray=le,this.setTexture3D=ke,this.setTextureCube=Me,this.rebindTextures=Lt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=ce,this.dispose=I}function hb(t,e){function n(i,s=ps){let r;const o=ct.getTransfer(s);if(i===zn)return t.UNSIGNED_BYTE;if(i===Fh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Oh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===hv)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===pv)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===dv)return t.BYTE;if(i===fv)return t.SHORT;if(i===fo)return t.UNSIGNED_SHORT;if(i===Uh)return t.INT;if(i===Li)return t.UNSIGNED_INT;if(i===bi)return t.FLOAT;if(i===Ii)return t.HALF_FLOAT;if(i===mv)return t.ALPHA;if(i===gv)return t.RGB;if(i===Ai)return t.RGBA;if(i===Ns)return t.DEPTH_COMPONENT;if(i===vs)return t.DEPTH_STENCIL;if(i===xv)return t.RED;if(i===zh)return t.RED_INTEGER;if(i===tr)return t.RG;if(i===Bh)return t.RG_INTEGER;if(i===jh)return t.RGBA_INTEGER;if(i===Nl||i===Pl||i===Ll||i===Il)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Nl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Nl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ef||i===tf||i===nf||i===sf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ef)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rf||i===af||i===of||i===lf||i===cf||i===cc||i===uf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rf||i===af)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===of)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===lf)return r.COMPRESSED_R11_EAC;if(i===cf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===cc)return r.COMPRESSED_RG11_EAC;if(i===uf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===df||i===ff||i===hf||i===pf||i===mf||i===gf||i===xf||i===vf||i===yf||i===_f||i===Sf||i===Mf||i===Ef||i===wf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===df)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ff)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hf)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pf)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mf)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gf)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xf)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vf)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yf)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_f)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sf)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mf)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ef)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wf)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tf||i===bf||i===Af)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Tf)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Af)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cf||i===Rf||i===uc||i===Nf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ea?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const pb=`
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

}`;class gb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Pv(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new nr({vertexShader:pb,fragmentShader:mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new $e(new na(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xb extends rr{constructor(e,n){super();const i=this;let s=null,r=1,o=null,l="local-floor",c=1,u=null,h=null,m=null,d=null,p=null,y=null;const _=typeof XRWebGLBinding<"u",x=new gb,f={},g=n.getContextAttributes();let M=null,S=null;const b=[],C=[],v=new at;let E=null,N=null;const R=new On;R.viewport=new kt;const L=new On;L.viewport=new kt;const k=[R,L],z=new RM;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ve=b[J];return ve===void 0&&(ve=new Au,b[J]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(J){let ve=b[J];return ve===void 0&&(ve=new Au,b[J]=ve),ve.getGripSpace()},this.getHand=function(J){let ve=b[J];return ve===void 0&&(ve=new Au,b[J]=ve),ve.getHandSpace()};function G(J){const ve=C.indexOf(J.inputSource);if(ve===-1)return;const le=b[ve];le!==void 0&&(le.update(J.inputSource,J.frame,u||o),le.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let J=0;J<b.length;J++){const ve=C[J];ve!==null&&(C[J]=null,b[J].disconnect(ve))}P=null,I=null,x.reset();for(const J in f)delete f[J];if(e.setRenderTarget(M),p=null,d=null,m=null,s=null,S=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),N!==null){const J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,n)),m},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await n.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ke=null,Me=null;g.depth&&(Me=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,le=g.stencil?vs:Ns,ke=g.stencil?ea:Li);const de={colorFormat:n.RGBA8,depthFormat:Me,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(de),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Ni(d.textureWidth,d.textureHeight,{format:Ai,type:zn,depthTexture:new ta(d.textureWidth,d.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ni(p.framebufferWidth,p.framebufferHeight,{format:Ai,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(l),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(J){for(let ve=0;ve<J.removed.length;ve++){const le=J.removed[ve],ke=C.indexOf(le);ke>=0&&(C[ke]=null,b[ke].disconnect(le))}for(let ve=0;ve<J.added.length;ve++){const le=J.added[ve];let ke=C.indexOf(le);if(ke===-1){for(let de=0;de<b.length;de++)if(de>=C.length){C.push(le),ke=de;break}else if(C[de]===null){C[de]=le,ke=de;break}if(ke===-1)break}const Me=b[ke];Me&&Me.connect(le)}}function V(J,ve){ve===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ve.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ve=J.near,le=J.far;x.texture!==null&&(x.depthNear>0&&(ve=x.depthNear),x.depthFar>0&&(le=x.depthFar)),z.near=L.near=R.near=ve,z.far=L.far=R.far=le,(P!==z.near||I!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,I=z.far),z.layers.mask=J.layers.mask|6,R.layers.mask=z.layers.mask&-5,L.layers.mask=z.layers.mask&-3;const ke=J.parent,Me=z.cameras;V(z,ke);for(let de=0;de<Me.length;de++)V(Me[de],ke);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),$(J,z,ke)};function $(J,ve,le){le===null?J.matrix.copy(ve.matrixWorld):(J.matrix.copy(le.matrixWorld),J.matrix.invert(),J.matrix.multiply(ve.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ve.projectionMatrix),J.projectionMatrixInverse.copy(ve.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=pc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(J){return f[J]};let te=null;function pe(J,ve){if(h=ve.getViewerPose(u||o),y=ve,h!==null){const le=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ke=!1;le.length!==z.cameras.length&&(z.cameras.length=0,ke=!0);for(let Ie=0;Ie<le.length;Ie++){const We=le[Ie];let nt=null;if(p!==null)nt=p.getViewport(We);else{const re=m.getViewSubImage(d,We);nt=re.viewport,Ie===0&&(e.setRenderTargetTextures(S,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(S))}let K=k[Ie];K===void 0&&(K=new On,K.layers.enable(Ie),K.viewport=new kt,k[Ie]=K),K.matrix.fromArray(We.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(We.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(nt.x,nt.y,nt.width,nt.height),Ie===0&&(z.matrix.copy(K.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ke===!0&&z.cameras.push(K)}const Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=i.getBinding();const Ie=m.getDepthInformation(le[0]);Ie&&Ie.isValid&&Ie.texture&&x.init(Ie,s.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),m=i.getBinding();for(let Ie=0;Ie<le.length;Ie++){const We=le[Ie].camera;if(We){let nt=f[We];nt||(nt=new Pv,f[We]=nt);const K=m.getCameraImage(We);nt.sourceTexture=K}}}}for(let le=0;le<b.length;le++){const ke=C[le],Me=b[le];ke!==null&&Me!==void 0&&Me.update(ke,ve,u||o)}te&&te(J,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),y=null}const Fe=new kv;Fe.setAnimationLoop(pe),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}}const vb=new Pt,Wv=new Qe;Wv.set(-1,0,0,0,1,0,0,0,1);function yb(t,e){function n(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function i(x,f){f.color.getRGB(x.fogColor.value,Lv(t)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,g,M,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(x,f):f.isMeshLambertMaterial?(r(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(x,f),m(x,f)):f.isMeshPhongMaterial?(r(x,f),h(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(x,f),d(x,f),f.isMeshPhysicalMaterial&&p(x,f,S)):f.isMeshMatcapMaterial?(r(x,f),y(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),_(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(o(x,f),f.isLineDashedMaterial&&l(x,f)):f.isPointsMaterial?c(x,f,g,M):f.isSpriteMaterial?u(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,n(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,n(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===In&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,n(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===In&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,n(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,n(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);const g=e.get(f),M=g.envMap,S=g.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(vb.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Wv),x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,x.aoMapTransform))}function o(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,n(f.map,x.mapTransform))}function l(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function c(x,f,g,M){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*g,x.scale.value=M*.5,f.map&&(x.map.value=f.map,n(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function u(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,n(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,n(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function h(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function m(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function d(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function p(x,f,g){x.ior.value=f.ior,f.diffuseRoughness>0&&(x.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===In&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.retroreflectivity>0&&(x.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=g.texture,x.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,f){f.matcap&&(x.matcap.value=f.matcap)}function _(x,f){const g=e.get(f).light;x.referencePosition.value.setFromMatrixPosition(g.matrixWorld),x.nearDistance.value=g.shadow.camera.near,x.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _b(t,e,n,i){let s={},r={};function o(g,M){const S=M.program;i.uniformBlockBinding(g,S,s[g.id])}function l(g,M){let S=s[g.id];S===void 0&&(y(g),S=c(g),s[g.id]=S,g.addEventListener("dispose",x));const b=M.program;i.updateUBOMapping(g,b);const C=e.render.frame;r[g.id]!==C&&(u(g),r[g.id]=C)}function c(g){const M=t.createBuffer(),S=g.__size,b=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,S,b),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function u(g){const M=s[g.id],S=g.uniforms,b=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let C=0,v=S.length;C<v;C++){const E=S[C];if(Array.isArray(E))for(let N=0,R=E.length;N<R;N++)h(E[N],C,N,b);else h(E,C,0,b)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(g,M,S,b){if(d(g,M,S,b)===!0){const C=g.__offset,v=g.value;if(Array.isArray(v)){let E=0;for(let N=0;N<v.length;N++){const R=v[N],L=_(R,!0);m(R,g.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,C,g.__data)}}function m(g,M,S){typeof g=="number"||typeof g=="boolean"?M[S]=g:g.isMatrix3?(M[S]=g.elements[0],M[S+1]=g.elements[1],M[S+2]=g.elements[2],M[S+3]=0,M[S+4]=g.elements[3],M[S+5]=g.elements[4],M[S+6]=g.elements[5],M[S+7]=0,M[S+8]=g.elements[6],M[S+9]=g.elements[7],M[S+10]=g.elements[8],M[S+11]=0):ArrayBuffer.isView(g)?M.set(g.subarray(0,M.length-S),S):g.toArray(M,S)}function d(g,M,S,b){const C=g.value,v=M+"_"+S;if(Array.isArray(C)){b[v]===void 0&&(b[v]=[]);const E=b[v];let N=!1;for(let R=0;R<C.length;R++)p(C[R],E,R)===!0&&(N=!0);return N}return p(C,b,v)}function p(g,M,S){if(M[S]===void 0)return typeof g=="number"||typeof g=="boolean"?M[S]=g:ArrayBuffer.isView(g)?M[S]=g.slice():M[S]=g.clone(),!0;{const b=M[S];if(typeof g=="number"||typeof g=="boolean"){if(b!==g)return M[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(b.equals(g)===!1)return b.copy(g),!0}}return!1}function y(g){const M=g.uniforms;let S=0;const b=16;for(let v=0,E=M.length;v<E;v++){const N=Array.isArray(M[v])?M[v]:[M[v]];for(let R=0,L=N.length;R<L;R++){const k=N[R],z=Array.isArray(k.value)?k.value:[k.value],P=Array.isArray(M[v])||Array.isArray(k.value);let I=S;for(let U=0,X=z.length;U<X;U++){const V=z[U],$=_(V,P),te=S%b,pe=te%$.boundary,Fe=te+pe;S+=pe,Fe!==0&&b-Fe<$.storage&&(S+=b-Fe),U===0&&(I=S),S+=$.storage}const G=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new G((S-I)/Float32Array.BYTES_PER_ELEMENT),k.__offset=I}}const C=S%b;return C>0&&(S+=b-C),g.__size=S,g.__cache={},this}function _(g,M){const S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=16,S.storage=48):g.isMatrix4?(S.boundary=16,S.storage=64):g.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",g),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(g){const M=g.target;M.removeEventListener("dispose",x),t.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(const g in s)t.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:l,dispose:f}}const Sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mi=null;function Mb(){return Mi===null&&(Mi=new fM(Sb,16,16,tr,Ii),Mi.name="DFG_LUT",Mi.minFilter=Rn,Mi.magFilter=Rn,Mi.wrapS=Xi,Mi.wrapT=Xi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}class Eb{constructor(e={}){const{canvas:n=OS(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:p=zn}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=o;const _=p,x=new Set([jh,Bh,zh]),f=new Set([zn,Li,fo,ea,Fh,Oh]),g=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let b=null,C=null;const v=[],E=[];let N=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,k=null,z=null,P=null,I=null;this._outputColorSpace=Fn;let G=0,U=0,X=null,V=-1,$=null;const te=new kt,pe=new kt;let Fe=null;const J=new rt(0);let ve=0,le=n.width,ke=n.height,Me=1,de=null,ze=null;const Ie=new kt(0,0,le,ke),We=new kt(0,0,le,ke);let nt=!1;const K=new po,re=new Wh;let ye=!1,je=!1;const Ve=new Pt,Ot=new q,xt=new kt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Lt=!1;function Jt(){return X===null?Me:1}let B=i;function zt(T,F){return n.getContext(T,F)}let _e,Pe,ce,Xe,Re,H,A,w,j,ae,ie,fe,Se,ee,Z,ue,D,se,ne,we,he,Ee,Be;try{const T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Dh}`),n.addEventListener("webglcontextlost",He,!1),n.addEventListener("webglcontextrestored",Je,!1),n.addEventListener("webglcontextcreationerror",Te,!1),B===null){const F="webgl2";if(B=zt(F,T),B===null)throw zt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(T){throw n.removeEventListener("webglcontextlost",He,!1),n.removeEventListener("webglcontextrestored",Je,!1),n.removeEventListener("webglcontextcreationerror",Te,!1),gt("WebGLRenderer: "+T.message),T}function Ze(){_e=new b2(B),_e.init(),he=new hb(B,_e),Pe=new m2(B,_e,e,he),ce=new db(B,_e),Pe.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),z=B.createFramebuffer(),P=B.createFramebuffer(),I=B.createFramebuffer(),Xe=new R2(B),Re=new QT,H=new fb(B,_e,ce,Re,Pe,he,Xe),A=new T2(R),w=new PM(B),Ee=new h2(B,w),j=new A2(B,w,Xe,Ee),ae=new P2(B,j,w,Ee,Xe),se=new N2(B,Pe,H),Z=new g2(Re),ie=new KT(R,A,_e,Pe,Ee,Z),fe=new yb(R,Re),Se=new JT,ee=new rb(_e),D=new f2(R,A,ce,ae,y,c),ue=new ub(R,ae,Pe),Be=new _b(B,Xe,Pe,ce),ne=new p2(B,_e,Xe),we=new C2(B,_e,Xe),Xe.programs=ie.programs,R.capabilities=Pe,R.extensions=_e,R.properties=Re,R.renderLists=Se,R.shadowMap=ue,R.state=ce,R.info=Xe}_!==zn&&(N=new I2(_,n.width,n.height,l,s,r));const me=new xb(R,B);this.xr=me,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const T=_e.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=_e.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(T){T!==void 0&&(Me=T,this.setSize(le,ke,!1))},this.getSize=function(T){return T.set(le,ke)},this.setSize=function(T,F,Q=!0){if(me.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}le=T,ke=F,n.width=Math.floor(T*Me),n.height=Math.floor(F*Me),Q===!0&&(n.style.width=T+"px",n.style.height=F+"px"),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(le*Me,ke*Me).floor()},this.setDrawingBufferSize=function(T,F,Q){le=T,ke=F,Me=Q,n.width=Math.floor(T*Q),n.height=Math.floor(F*Q),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(_===zn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(Ie)},this.setViewport=function(T,F,Q,O){T.isVector4?Ie.set(T.x,T.y,T.z,T.w):Ie.set(T,F,Q,O),ce.viewport(te.copy(Ie).multiplyScalar(Jt()).round())},this.getScissor=function(T){return T.copy(We)},this.setScissor=function(T,F,Q,O){T.isVector4?We.set(T.x,T.y,T.z,T.w):We.set(T,F,Q,O),ce.scissor(pe.copy(We).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(T){ce.setScissorTest(nt=T)},this.setOpaqueSort=function(T){de=T},this.setTransparentSort=function(T){ze=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Q=!0){let O=0;if(T){let W=!1;if(X!==null){const ge=X.texture.format;W=x.has(ge)}if(W){const ge=X.texture.type,Ce=f.has(ge),oe=D.getClearColor(),be=D.getClearAlpha(),Oe=oe.r,Ge=oe.g,qe=oe.b;Ce?(g[0]=Oe,g[1]=Ge,g[2]=qe,g[3]=be,B.clearBufferuiv(B.COLOR,0,g)):(M[0]=Oe,M[1]=Ge,M[2]=qe,M[3]=be,B.clearBufferiv(B.COLOR,0,M))}else O|=B.COLOR_BUFFER_BIT}F&&(O|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(O|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&B.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){n.removeEventListener("webglcontextlost",He,!1),n.removeEventListener("webglcontextrestored",Je,!1),n.removeEventListener("webglcontextcreationerror",Te,!1),D.dispose(),Se.dispose(),ee.dispose(),H.dispose(),Re.dispose(),A.dispose(),ae.dispose(),j.dispose(),Ee.dispose(),Be.dispose(),ie.dispose(),me.dispose(),me.removeEventListener("sessionstart",ar),me.removeEventListener("sessionend",or),xi.stop()};function He(T){T.preventDefault(),Pm("WebGLRenderer: Context Lost."),L=!0}function Je(){Pm("WebGLRenderer: Context Restored."),L=!1;const T=Xe.autoReset,F=ue.enabled,Q=ue.autoUpdate,O=ue.needsUpdate,W=ue.type;Ze(),Xe.autoReset=T,ue.enabled=F,ue.autoUpdate=Q,ue.needsUpdate=O,ue.type=W}function Te(T){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ht(T){const F=T.target;F.removeEventListener("dispose",ht),Ht(F)}function Ht(T){ti(T),Re.remove(T)}function ti(T){const F=Re.get(T).programs;F!==void 0&&(F.forEach(function(Q){ie.releaseProgram(Q)}),T.isShaderMaterial&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Q,O,W,ge){F===null&&(F=dt);const Ce=W.isMesh&&W.matrixWorld.determinantAffine()<0,oe=ha(T,F,Q,O,W);ce.setMaterial(O,Ce);let be=Q.index,Oe=1;if(O.wireframe===!0){if(be=j.getWireframeAttribute(Q),be===void 0)return;Oe=2}const Ge=Q.drawRange,qe=Q.attributes.position;let De=Ge.start*Oe,it=(Ge.start+Ge.count)*Oe;ge!==null&&(De=Math.max(De,ge.start*Oe),it=Math.min(it,(ge.start+ge.count)*Oe)),be!==null?(De=Math.max(De,0),it=Math.min(it,be.count)):qe!=null&&(De=Math.max(De,0),it=Math.min(it,qe.count));const It=it-De;if(It<0||It===1/0)return;Ee.setup(W,O,oe,Q,be);let vt,pt=ne;if(be!==null&&(vt=w.get(be),pt=we,pt.setIndex(vt)),W.isMesh)O.wireframe===!0?(ce.setLineWidth(O.wireframeLinewidth*Jt()),pt.setMode(B.LINES)):pt.setMode(B.TRIANGLES);else if(W.isLine){let en=O.linewidth;en===void 0&&(en=1),ce.setLineWidth(en*Jt()),W.isLineSegments?pt.setMode(B.LINES):W.isLineLoop?pt.setMode(B.LINE_LOOP):pt.setMode(B.LINE_STRIP)}else W.isPoints?pt.setMode(B.POINTS):W.isSprite&&pt.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))pt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const en=W._multiDrawStarts,Le=W._multiDrawCounts,Tt=W._multiDrawCount,et=be?w.get(be).bytesPerElement:1,un=Re.get(O).currentProgram.getUniforms();for(let Gt=0;Gt<Tt;Gt++)un.setValue(B,"_gl_DrawID",Gt),pt.render(en[Gt]/et,Le[Gt])}else if(W.isInstancedMesh)pt.renderInstances(De,It,W.count);else if(Q.isInstancedBufferGeometry){const en=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Le=Math.min(Q.instanceCount,en);pt.renderInstances(De,It,Le)}else pt.render(De,It)};function ks(T,F,Q,O){k!==null&&T.isNodeMaterial&&k.setObject(O,T),ye===!0&&Z.setState(T,Q,!1),T.transparent===!0&&T.side===di&&T.forceSinglePass===!1?(T.side=In,T.needsUpdate=!0,rn(T,F,O),T.side=er,T.needsUpdate=!0,rn(T,F,O),T.side=di):rn(T,F,O)}this.compile=function(T,F,Q=null){Q===null&&(Q=T),k!==null&&k.renderStart(T,F,Q),C=ee.get(Q),C.init(F),E.push(C),Q.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(C.pushLight(W),W.castShadow&&C.pushShadow(W))}),T!==Q&&T.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(C.pushLight(W),W.castShadow&&C.pushShadow(W))}),C.setupLights(),k!==null&&k.updateLights(C.state.lightsArray),je=this.localClippingEnabled,ye=Z.init(this.clippingPlanes,je),ye===!0&&Z.setGlobalState(this.clippingPlanes,F),k!==null&&ue.render(C.state.shadowsArray,Q,F);const O=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ge=W.material;if(ge)if(Array.isArray(ge))for(let Ce=0;Ce<ge.length;Ce++){const oe=ge[Ce];ks(oe,Q,F,W),O.add(oe)}else ks(ge,Q,F,W),O.add(ge)}),C=E.pop(),k!==null&&k.renderEnd(),O},this.compileAsync=function(T,F,Q=null){const O=this.compile(T,F,Q);return new Promise(W=>{function ge(){if(O.forEach(function(Ce){const be=Re.get(Ce).currentProgram;(be===void 0||be.isReady())&&O.delete(Ce)}),O.size===0){W(T);return}setTimeout(ge,10)}_e.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ts=null;function ns(T){ts&&ts(T)}function ar(){xi.stop()}function or(){xi.start()}const xi=new kv;xi.setAnimationLoop(ns),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(T){ts=T,me.setAnimationLoop(T),T===null?xi.stop():xi.start()},me.addEventListener("sessionstart",ar),me.addEventListener("sessionend",or),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(T,F);const Q=me.enabled===!0&&me.isPresenting===!0,O=N!==null&&(X===null||Q)&&N.begin(R,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(F),F=me.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,F,X),C=ee.get(T,E.length),C.init(F),C.state.textureUnits=H.getTextureUnits(),E.push(C),Ve.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?re.setFromArrayCamera(F):K.setFromProjectionMatrix(Ve,hi,F.reversedDepth),je=this.localClippingEnabled,ye=Z.init(this.clippingPlanes,je),b=Se.get(T,v.length),b.init(),v.push(b),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){const Ce=R.xr.getDepthSensingMesh();Ce!==null&&Di(Ce,F,-1/0,R.sortObjects)}Di(T,F,0,R.sortObjects),b.finish(),k!==null&&k.updateLights(C.state.lightsArray),R.sortObjects===!0&&b.sort(de,ze),Lt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Lt&&D.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),ye===!0&&Z.beginShadows();const W=C.state.shadowsArray;if(ue.render(W,T,F),ye===!0&&Z.endShadows(),(O&&N.hasRenderPass())===!1){const Ce=b.opaque,oe=b.transmissive;if(C.setupLights(),F.isArrayCamera){const be=F.cameras;if(oe.length>0)for(let Oe=0,Ge=be.length;Oe<Ge;Oe++){const qe=be[Oe];Eo(Ce,oe,T,qe)}Lt&&D.render(T);for(let Oe=0,Ge=be.length;Oe<Ge;Oe++){const qe=be[Oe];ua(b,T,qe,qe.viewport)}}else oe.length>0&&Eo(Ce,oe,T,F),Lt&&D.render(T),ua(b,T,F)}X!==null&&U===0&&(H.updateMultisampleRenderTarget(X),H.updateRenderTargetMipmap(X)),O&&N.end(R),T.isScene===!0&&T.onAfterRender(R,T,F),Ee.resetDefaultState(),V=-1,$=null,E.pop(),E.length>0?(C=E[E.length-1],H.setTextureUnits(C.state.textureUnits),ye===!0&&Z.setGlobalState(R.clippingPlanes,C.state.camera)):C=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,k!==null&&k.renderEnd()};function Di(T,F,Q,O){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)C.pushLight(T),T.castShadow&&C.pushShadow(T);else if(T.isSprite){const Ce=F.isArrayCamera?re:K;if(!T.frustumCulled||T.intersectsFrustum(Ce)){O&&xt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ve);const oe=ae.update(T),be=T.material;be.visible&&b.push(T,oe,be,Q,xt.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){const Ce=F.isArrayCamera?re:K;if(!T.frustumCulled||T.intersectsFrustum(Ce)){const oe=ae.update(T),be=T.material;if(O&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),xt.copy(T.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),xt.copy(oe.boundingSphere.center)),xt.applyMatrix4(T.matrixWorld).applyMatrix4(Ve)),Array.isArray(be)){const Oe=oe.groups;for(let Ge=0,qe=Oe.length;Ge<qe;Ge++){const De=Oe[Ge],it=be[De.materialIndex];it&&it.visible&&b.push(T,oe,it,Q,xt.z,De,F)}}else be.visible&&b.push(T,oe,be,Q,xt.z,null,F)}}}const ge=T.children;for(let Ce=0,oe=ge.length;Ce<oe;Ce++)Di(ge[Ce],F,Q,O)}function ua(T,F,Q,O){const{opaque:W,transmissive:ge,transparent:Ce}=T;C.setupLightsView(Q),ye===!0&&Z.setGlobalState(R.clippingPlanes,Q),O&&ce.viewport(te.copy(O)),W.length>0&&lr(W,F,Q),ge.length>0&&lr(ge,F,Q),Ce.length>0&&lr(Ce,F,Q),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Eo(T,F,Q,O){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[O.id]===void 0){const De=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[O.id]=new Ni(1,1,{generateMipmaps:!0,type:De?Ii:zn,minFilter:xs,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const ge=C.state.transmissionRenderTarget[O.id],Ce=O.viewport||te;ge.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);const oe=R.getRenderTarget(),be=R.getActiveCubeFace(),Oe=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(J),ve=R.getClearAlpha(),ve<1&&R.setClearColor(16777215,.5),R.clear(),Lt&&D.render(Q);const Ge=R.toneMapping;R.toneMapping=$i;const qe=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),C.setupLightsView(O),ye===!0&&Z.setGlobalState(R.clippingPlanes,O),lr(T,Q,O),H.updateMultisampleRenderTarget(ge),H.updateRenderTargetMipmap(ge),_e.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let it=0,It=F.length;it<It;it++){const vt=F[it],{object:pt,geometry:en,material:Le,group:Tt}=vt;if(Le.side===di&&pt.layers.test(O.layers)){const et=Le.side;Le.side=In,Le.needsUpdate=!0,da(pt,Q,O,en,Le,Tt),Le.side=et,Le.needsUpdate=!0,De=!0}}De===!0&&(H.updateMultisampleRenderTarget(ge),H.updateRenderTargetMipmap(ge))}R.setRenderTarget(oe,be,Oe),R.setClearColor(J,ve),qe!==void 0&&(O.viewport=qe),R.toneMapping=Ge}function lr(T,F,Q){const O=F.isScene===!0?F.overrideMaterial:null;for(let W=0,ge=T.length;W<ge;W++){const Ce=T[W],{object:oe,geometry:be,group:Oe}=Ce;let Ge=Ce.material;Ge.allowOverride===!0&&O!==null&&(Ge=O),oe.layers.test(Q.layers)&&da(oe,F,Q,be,Ge,Oe)}}function da(T,F,Q,O,W,ge){k!==null&&W.isNodeMaterial&&k.setObject(T,W),T.onBeforeRender(R,F,Q,O,W,ge),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,F,Q,O,T,ge),W.transparent===!0&&W.side===di&&W.forceSinglePass===!1?(W.side=In,W.needsUpdate=!0,R.renderBufferDirect(Q,F,O,W,T,ge),W.side=er,W.needsUpdate=!0,R.renderBufferDirect(Q,F,O,W,T,ge),W.side=di):R.renderBufferDirect(Q,F,O,W,T,ge),T.onAfterRender(R,F,Q,O,W,ge)}function wo(T){let F=0;for(const Q of T)Q.texture!==null&&F++;return F}function rn(T,F,Q){F.isScene!==!0&&(F=dt);const O=Re.get(T),W=C.state.lights,ge=C.state.shadowsArray,Ce=W.state.version,oe=ie.getParameters(T,W.state,ge,F,Q,C.state.lightProbeGridArray),be=ie.getProgramCacheKey(oe);let Oe=O.programs;O.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,O.fog=F.fog;const Ge=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;O.envMap=A.get(T.envMap||O.environment,Ge),O.envMapRotation=O.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Oe===void 0&&(T.addEventListener("dispose",ht),Oe=new Map,O.programs=Oe,O.programVariants=new Map);let qe=Oe.get(be);if(qe!==void 0){if(O.currentProgram===qe&&O.lightsStateVersion===Ce)return Us(T,oe),qe}else oe.uniforms=ie.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,Q,oe),T.onBeforeCompile(oe,R),qe=ie.acquireProgram(oe,be),Oe.set(be,qe),O.uniforms=oe.uniforms;const De=O.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(De.clippingPlanes=Z.uniform),Us(T,oe),O.needsLights=yi(T),O.lightsStateVersion=Ce,O.needsLights&&(De.ambientLightColor.value=W.state.ambient,De.lightProbe.value=W.state.probe,De.sunLights.value=W.state.sun,De.sunLightShadows.value=W.state.sunShadow,De.directionalLights.value=W.state.directional,De.directionalLightShadows.value=W.state.directionalShadow,De.spotLights.value=W.state.spot,De.spotLightShadows.value=W.state.spotShadow,De.rectAreaLights.value=W.state.rectArea,De.ltc_1.value=W.state.rectAreaLTC1,De.ltc_2.value=W.state.rectAreaLTC2,De.pointLights.value=W.state.point,De.pointLightShadows.value=W.state.pointShadow,De.hemisphereLights.value=W.state.hemi,De.sunShadowMatrix.value=W.state.sunShadowMatrix,De.sunShadowCascade.value=W.state.sunShadowCascade,De.directionalShadowMatrix.value=W.state.directionalShadowMatrix,De.spotLightMatrix.value=W.state.spotLightMatrix,De.spotLightMap.value=W.state.spotLightMap,De.pointShadowMatrix.value=W.state.pointShadowMatrix),O.numLightProbeGrids=wo(C.state.lightProbeGridArray),O.currentProgram=qe,O.uniformsList=null,qe}function To(T,F,Q,O,W){const ge=Re.get(T),Ce=ge.currentProgram.id+","+O+","+W;let oe=ge.programVariants.get(Ce);return oe===void 0?(oe=rn(T,F,Q),ge.programVariants.set(Ce,oe)):(ge.currentProgram=oe,ge.uniformsList=null,ge.outputColorSpace=O,ge.toneMapping=W),oe}function fa(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Ul.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Us(T,F){const Q=Re.get(T);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function ha(T,F,Q,O,W){F.isScene!==!0&&(F=dt),H.resetTextureUnits();const ge=F.fog,Ce=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?F.environment:null,oe=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ct.workingColorSpace,be=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Oe=A.get(O.envMap||Ce,be),Ge=O.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,qe=!!Q.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),De=!!Q.morphAttributes.position,it=!!Q.morphAttributes.normal,It=!!Q.morphAttributes.color;let vt=$i;O.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(vt=R.toneMapping);const pt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,en=pt!==void 0?pt.length:0,Le=Re.get(O),Tt=C.state.lights;if(ye===!0&&(je===!0||T!==$)){const Mt=T===$&&O.id===V;Z.setState(O,T,Mt)}let et=!1,un=!1;O.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Tt.state.version||W.isBatchedMesh&&Le.batching===!1||!W.isBatchedMesh&&Le.batching===!0||W.isBatchedMesh&&Le.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Le.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Le.instancing===!1||!W.isInstancedMesh&&Le.instancing===!0||W.isSkinnedMesh&&Le.skinning===!1||!W.isSkinnedMesh&&Le.skinning===!0||W.isInstancedMesh&&Le.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Le.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Le.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Le.instancingMorph===!1&&W.morphTexture!==null||Le.envMap!==Oe||O.fog===!0&&Le.fog!==ge||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Z.numPlanes||Le.numIntersection!==Z.numIntersection)||Le.vertexAlphas!==Ge||Le.vertexTangents!==qe||Le.morphTargets!==De||Le.morphNormals!==it||Le.morphColors!==It||Le.morphTargetsCount!==en||Le.numLightProbeGrids!==wo(C.state.lightProbeGridArray)?et=!0:(Le.outputColorSpace!==oe||Le.toneMapping!==vt)&&(un=!0):(et=!0,Le.__version=O.version);let Gt=Le.currentProgram;(et===!0||un===!0)&&(Gt=un===!0?To(O,F,W,oe,vt):rn(O,F,W),k&&O.isNodeMaterial&&k.onUpdateProgram(O,Gt,Le));let cr=!1,ni=!1,Wn=!1;const st=Gt.getUniforms(),Bt=Le.uniforms;if(ce.useProgram(Gt.program)&&(cr=!0,ni=!0,Wn=!0),O.id!==V&&(V=O.id,ni=!0),cr||$!==T){ce.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),st.setValue(B,"projectionMatrix",T.projectionMatrix),st.setValue(B,"viewMatrix",T.matrixWorldInverse);const Vt=st.map.cameraPosition;Vt!==void 0&&Vt.setValue(B,Ot.setFromMatrixPosition(T.matrixWorld)),Pe.logarithmicDepthBuffer&&st.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&st.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,ni=!0,Wn=!0)}if(Le.needsLights&&(Tt.state.sunShadowMap.length>0&&st.setValue(B,"sunShadowMap",Tt.state.sunShadowMap,H),Tt.state.directionalShadowMap.length>0&&st.setValue(B,"directionalShadowMap",Tt.state.directionalShadowMap,H),Tt.state.spotShadowMap.length>0&&st.setValue(B,"spotShadowMap",Tt.state.spotShadowMap,H),Tt.state.pointShadowMap.length>0&&st.setValue(B,"pointShadowMap",Tt.state.pointShadowMap,H)),W.isSkinnedMesh){st.setOptional(B,W,"bindMatrix"),st.setOptional(B,W,"bindMatrixInverse");const Mt=W.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),st.setValue(B,"boneTexture",Mt.boneTexture,H))}W.isBatchedMesh&&(st.setOptional(B,W,"batchingTexture"),st.setValue(B,"batchingTexture",W._matricesTexture,H),st.setOptional(B,W,"batchingIdTexture"),st.setValue(B,"batchingIdTexture",W._indirectTexture,H),st.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&st.setValue(B,"batchingColorTexture",W._colorsTexture,H));const dn=Q.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&se.update(W,Q,Gt),(ni||Le.receiveShadow!==W.receiveShadow)&&(Le.receiveShadow=W.receiveShadow,st.setValue(B,"receiveShadow",W.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&F.environment!==null&&(Bt.envMapIntensity.value=F.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=Mb()),ni){if(st.setValue(B,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&vi(Bt,Wn),ge&&O.fog===!0&&fe.refreshFogUniforms(Bt,ge),fe.refreshMaterialUniforms(Bt,O,Me,ke,C.state.transmissionRenderTarget[T.id]),Le.needsLights&&Le.numLightProbeGrids>0){const Mt=S;let Vt=0;for(const Ke of C.state.lightProbeGridArray)Ke.texture!==null&&(Mt.textures[Vt]=Ke.texture,Mt.min[Vt]=Ke.boundingBox.min,Mt.max[Vt]=Ke.boundingBox.max,Mt.resolution[Vt]=Ke.resolution,Vt++);for(const Ke in Mt)Mt[Ke].length=Vt;Bt.probesSH.value=Mt.textures,Bt.probesMin.value=Mt.min,Bt.probesMax.value=Mt.max,Bt.probesResolution.value=Mt.resolution}Ul.upload(B,fa(Le),Bt,H)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ul.upload(B,fa(Le),Bt,H),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&st.setValue(B,"center",W.center),st.setValue(B,"modelViewMatrix",W.modelViewMatrix),st.setValue(B,"normalMatrix",W.normalMatrix),st.setValue(B,"modelMatrix",W.matrixWorld),O.uniformsGroups!==void 0){const Mt=O.uniformsGroups;for(let Vt=0,Ke=Mt.length;Vt<Ke;Vt++){const yn=Mt[Vt];Be.update(yn,Gt),Be.bind(yn,Gt)}}return Gt}function vi(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function yi(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,F,Q){const O=Re.get(T);O.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Re.get(T.texture).__webglTexture=F,Re.get(T.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:Q,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const Q=Re.get(T);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Q=0){X=T,G=F,U=Q;let O=null,W=!1,ge=!1;if(T){const oe=Re.get(T);if(oe.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(B.FRAMEBUFFER,oe.__webglFramebuffer),te.copy(T.viewport),pe.copy(T.scissor),Fe=T.scissorTest,ce.viewport(te),ce.scissor(pe),ce.setScissorTest(Fe),V=-1;return}else if(oe.__webglFramebuffer===void 0)H.setupRenderTarget(T);else if(oe.__hasExternalTextures)H.rebindTextures(T,Re.get(T.texture).__webglTexture,Re.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ge=T.depthTexture;if(oe.__boundDepthTexture!==Ge){if(Ge!==null&&Re.has(Ge)&&(T.width!==Ge.image.width||T.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(T)}}const be=T.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ge=!0);const Oe=Re.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?O=Oe[F][Q]:O=Oe[F],W=!0):T.samples>0&&H.useMultisampledRTT(T)===!1?O=Re.get(T).__webglMultisampledFramebuffer:Array.isArray(Oe)?O=Oe[Q]:O=Oe,te.copy(T.viewport),pe.copy(T.scissor),Fe=T.scissorTest}else te.copy(Ie).multiplyScalar(Me).floor(),pe.copy(We).multiplyScalar(Me).floor(),Fe=nt;if(Q!==0&&(O=z),ce.bindFramebuffer(B.FRAMEBUFFER,O)&&ce.drawBuffers(T,O),ce.viewport(te),ce.scissor(pe),ce.setScissorTest(Fe),W){const oe=Re.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,oe.__webglTexture,Q)}else if(ge){const oe=F;for(let be=0;be<T.textures.length;be++){const Oe=Re.get(T.textures[be]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+be,Oe.__webglTexture,Q,oe)}}else if(T!==null&&Q!==0){const oe=Re.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,oe.__webglTexture,Q)}V=-1};function ki(T){const F=Re.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Pe.textureFormatReadable(T.format),F.__typeReadable=Pe.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Q,O,W,ge,Ce,oe=0){if(!(T&&T.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Re.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce],Array.isArray(be)&&(be=be[0])),be){ce.bindFramebuffer(B.FRAMEBUFFER,be);try{const Oe=T.textures[oe],Ge=Oe.format,qe=Oe.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+oe);const De=ki(Oe);if(De.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-O&&Q>=0&&Q<=T.height-W&&B.readPixels(F,Q,O,W,he.convert(Ge),he.convert(qe),ge)}finally{const Oe=X!==null?Re.get(X).__webglFramebuffer:null;ce.bindFramebuffer(B.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(T,F,Q,O,W,ge,Ce,oe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Re.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce],Array.isArray(be)&&(be=be[0])),be)if(F>=0&&F<=T.width-O&&Q>=0&&Q<=T.height-W){ce.bindFramebuffer(B.FRAMEBUFFER,be);const Oe=T.textures[oe],Ge=Oe.format,qe=Oe.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+oe);const De=ki(Oe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,it),B.bufferData(B.PIXEL_PACK_BUFFER,ge.byteLength,B.STREAM_READ),B.readPixels(F,Q,O,W,he.convert(Ge),he.convert(qe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const It=X!==null?Re.get(X).__webglFramebuffer:null;ce.bindFramebuffer(B.FRAMEBUFFER,It);const vt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await zS(B,vt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,it),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ge),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(it),B.deleteSync(vt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Q=0){const O=Math.pow(2,-Q),W=Math.floor(T.image.width*O),ge=Math.floor(T.image.height*O),Ce=F!==null?F.x:0,oe=F!==null?F.y:0;H.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Ce,oe,W,ge),ce.unbindTexture()},this.copyTextureToTexture=function(T,F,Q=null,O=null,W=0,ge=0){let Ce,oe,be,Oe,Ge,qe,De,it,It;const vt=T.isCompressedTexture?T.mipmaps[ge]:T.image;if(Q!==null)Ce=Q.max.x-Q.min.x,oe=Q.max.y-Q.min.y,be=Q.isBox3?Q.max.z-Q.min.z:1,Oe=Q.min.x,Ge=Q.min.y,qe=Q.isBox3?Q.min.z:0;else{const st=Math.pow(2,-W);Ce=Math.floor(vt.width*st),oe=Math.floor(vt.height*st),T.isDataArrayTexture?be=vt.depth:T.isData3DTexture?be=Math.floor(vt.depth*st):be=1,Oe=0,Ge=0,qe=0}O!==null?(De=O.x,it=O.y,It=O.z):(De=0,it=0,It=0);const pt=he.convert(F.format),en=he.convert(F.type);let Le;F.isData3DTexture?(H.setTexture3D(F,0),Le=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(H.setTexture2DArray(F,0),Le=B.TEXTURE_2D_ARRAY):(H.setTexture2D(F,0),Le=B.TEXTURE_2D),ce.activeTexture(B.TEXTURE0),ce.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),ce.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ce.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);const Tt=ce.getParameter(B.UNPACK_ROW_LENGTH),et=ce.getParameter(B.UNPACK_IMAGE_HEIGHT),un=ce.getParameter(B.UNPACK_SKIP_PIXELS),Gt=ce.getParameter(B.UNPACK_SKIP_ROWS),cr=ce.getParameter(B.UNPACK_SKIP_IMAGES);ce.pixelStorei(B.UNPACK_ROW_LENGTH,vt.width),ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt.height),ce.pixelStorei(B.UNPACK_SKIP_PIXELS,Oe),ce.pixelStorei(B.UNPACK_SKIP_ROWS,Ge),ce.pixelStorei(B.UNPACK_SKIP_IMAGES,qe);const ni=T.isDataArrayTexture||T.isData3DTexture,Wn=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const st=Re.get(T),Bt=Re.get(F),dn=Re.get(st.__renderTarget),Mt=Re.get(Bt.__renderTarget);ce.bindFramebuffer(B.READ_FRAMEBUFFER,dn.__webglFramebuffer),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Vt=0;Vt<be;Vt++)ni&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Re.get(T).__webglTexture,W,qe+Vt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Re.get(F).__webglTexture,ge,It+Vt)),B.blitFramebuffer(Oe,Ge,Oe+Ce,Ge+oe,De,it,De+Ce,it+oe,B.DEPTH_BUFFER_BIT,B.NEAREST);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Re.has(T)){const st=Re.get(T),Bt=Re.get(F);ce.bindFramebuffer(B.READ_FRAMEBUFFER,P),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,I);for(let dn=0;dn<be;dn++)ni?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,st.__webglTexture,W,qe+dn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,st.__webglTexture,W),Wn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.__webglTexture,ge,It+dn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Bt.__webglTexture,ge),W!==0?B.blitFramebuffer(Oe,Ge,Oe+Ce,Ge+oe,De,it,De+Ce,it+oe,B.COLOR_BUFFER_BIT,B.NEAREST):Wn?B.copyTexSubImage3D(Le,ge,De,it,It+dn,Oe,Ge,Ce,oe):B.copyTexSubImage2D(Le,ge,De,it,Oe,Ge,Ce,oe);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Wn?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Le,ge,De,it,It,Ce,oe,be,pt,en,vt.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,ge,De,it,It,Ce,oe,be,pt,vt.data):B.texSubImage3D(Le,ge,De,it,It,Ce,oe,be,pt,en,vt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ge,De,it,Ce,oe,pt,en,vt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ge,De,it,vt.width,vt.height,pt,vt.data):B.texSubImage2D(B.TEXTURE_2D,ge,De,it,Ce,oe,pt,en,vt);ce.pixelStorei(B.UNPACK_ROW_LENGTH,Tt),ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,et),ce.pixelStorei(B.UNPACK_SKIP_PIXELS,un),ce.pixelStorei(B.UNPACK_SKIP_ROWS,Gt),ce.pixelStorei(B.UNPACK_SKIP_IMAGES,cr),ge===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Le),ce.unbindTexture()},this.initRenderTarget=function(T){Re.get(T).__webglFramebuffer===void 0&&H.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?H.setTextureCube(T,0):T.isData3DTexture?H.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?H.setTexture2DArray(T,0):H.setTexture2D(T,0),ce.unbindTexture()},this.resetState=function(){G=0,U=0,X=null,ce.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),n.unpackColorSpace=ct._getUnpackColorSpace()}}const Kh=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),Et=(t,e,n)=>t+(e-t)*Kh(n),$n=(t,e,n)=>{const i=Kh((n-t)/Math.max(1e-4,e-t));return i*i*(3-2*i)},wb=[{label:"01 • GA 15M",color:"#0284c7",accent:"#bae6fd"},{label:"02 • ALGO & DS",color:"#7c3aed",accent:"#ddd6fe"},{label:"03 • OS & DBMS",color:"#059669",accent:"#a7f3d0"},{label:"04 • CN & COA",color:"#d97706",accent:"#fde68a"},{label:"05 • ML & MATH",color:"#dc2626",accent:"#fecaca"}],ji=[{id:0,targetP:.22,durationSec:5,tag:"01 • Sea to Coast & Anchor",title:"Sailing From Open Sea to Near Land — Anchor Drop",desc:"Sailing in from open sea toward the coast, the captain slows the ship and drops the heavy steel anchor down to the seabed.",icon:E1},{id:1,targetP:.42,durationSec:4,tag:"02 • Boat Drop & Coast Run",title:"Small Boat Lowered — Driving Parallel Along the Coast",desc:"The small boat drops from the big ship into the water channel, loads the 5 GATE containers, and drives smoothly along the side of the land.",icon:q1},{id:2,targetP:.62,durationSec:4.2,tag:"03 • Cabin Turn & Ropes",title:"Cabin View: Large Docking Station Ahead — Turning Right & Throwing Ropes",desc:"From the cabin you see the massive docking station ahead, turn right toward the pier, throw mooring ropes to the bollards, and pull up alongside.",icon:P1},{id:3,targetP:.86,durationSec:4.8,tag:"04 • Crane & Train Arrival",title:"Crane Hoists 5 Containers — Freight Train Arrives & Loads",desc:"The gantry crane pulls the containers up as the freight train rolls into the dockside track, locking all 5 containers onto 5 train cars.",icon:G1},{id:4,targetP:1,durationSec:3.8,tag:"05 • Train Enters Tunnel",title:"All 5 Containers Loaded — Train Leaves Into the Tunnel",desc:"With all 5 cars filled, the locomotive powers up its beam and drives the express train forward straight into the illuminated mountain tunnel.",icon:J1}];function Tb(t,e,n){const i=document.createElement("canvas");i.width=256,i.height=128;const s=i.getContext("2d");s.fillStyle=e,s.fillRect(0,0,256,128);for(let o=0;o<256;o+=12)s.fillStyle="rgba(0,0,0,0.18)",s.fillRect(o,0,5,128),s.fillStyle="rgba(255,255,255,0.08)",s.fillRect(o+5,0,2,128);s.strokeStyle="rgba(255,255,255,0.35)",s.lineWidth=5,s.strokeRect(3,3,250,122),s.fillStyle="rgba(15, 23, 42, 0.8)",s.fillRect(22,36,212,56),s.strokeStyle=n,s.lineWidth=2,s.strokeRect(22,36,212,56),s.fillStyle="#f8fafc",s.font="bold 19px Inter, system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(t,128,58),s.fillStyle=n,s.font="600 10px ui-monospace, monospace",s.fillText("GATE 2027 • VERIFIED",128,79);const r=new pM(i);return r.colorSpace=Fn,r}function bb(){const t=new bn,e=new mt({color:1976635,roughness:.7}),n=new mt({color:16347926,roughness:.5}),i=new mt({color:15843965,roughness:.6}),s=new mt({color:16436245,roughness:.3,metalness:.2}),r=new $e(new St(.9,1.3,.45),e);r.position.y=.65,r.castShadow=!0,t.add(r);const o=new $e(new St(1.05,1.25,.55),n);o.position.y=1.9,o.castShadow=!0,t.add(o);const l=new $e(new vc(.36,12,12),i);l.position.y=2.85,l.castShadow=!0,t.add(l);const c=new $e(new vc(.4,12,10,0,Math.PI*2,0,Math.PI*.55),s);return c.position.y=2.92,t.add(c),t}function Ab({activeField:t="CS",fieldName:e="Computer Science & IT",health:n,onStartExam:i,onScrollToHub:s}){var L;const r=Y.useRef(null),o=Y.useRef(null),l=Y.useRef(0),c=Y.useRef(0),u=Y.useRef(.11),h=Y.useRef({x:0,y:0}),m=Y.useRef(!0),d=Y.useRef(!1),[p,y]=Y.useState(0),[_,x]=Y.useState(!1),[f,g]=Y.useState(-1),[M,S]=Y.useState({x:0,y:0});Y.useEffect(()=>{const k=r.current;if(!k||typeof IntersectionObserver>"u")return;const z=new IntersectionObserver(([P])=>{m.current=P.isIntersecting},{threshold:.05});return z.observe(k),()=>z.disconnect()},[]),Y.useEffect(()=>{const k=()=>{if(d.current)return;const z=r.current;if(!z)return;const P=z.getBoundingClientRect(),I=Math.max(300,z.offsetHeight-window.innerHeight*.92),G=Kh(-P.top/I);u.current=.12,l.current=G};return k(),window.addEventListener("scroll",k,{passive:!0}),window.addEventListener("resize",k),()=>{window.removeEventListener("scroll",k),window.removeEventListener("resize",k)}},[]),Y.useEffect(()=>{const k=o.current;if(!k)return;const z=new Eb({antialias:!0,powerPreference:"high-performance"});z.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),z.shadowMap.enabled=!0,z.shadowMap.type=ev,z.toneMapping=kh,z.toneMappingExposure=1.12,z.domElement.style.width="100%",z.domElement.style.height="100%",z.domElement.style.display="block",k.innerHTML="",k.appendChild(z.domElement);const P=new sM;P.background=new rt(398118),P.fog=new Vh(663096,.0048);const I=new On(54,16/9,.5,520),G=new MM(9684477,988970,.9);P.add(G);const U=new CM(16773590,2.2);U.position.set(55,78,42),U.castShadow=!0,U.shadow.mapSize.set(1024,1024),U.shadow.camera.near=10,U.shadow.camera.far=240;const X=105;U.shadow.camera.left=-X,U.shadow.camera.right=X,U.shadow.camera.top=X,U.shadow.camera.bottom=-X,P.add(U);const V=new bM(3718648,.5,140);V.position.set(45,32,8),P.add(V);const $=new na(480,320,64,48);$.rotateX(-Math.PI/2);const te=$.attributes.position,pe=new Float32Array(te.count);for(let O=0;O<te.count;O++)pe[O]=te.getY(O);const Fe=new mt({color:742794,roughness:.16,metalness:.52,transparent:!0,opacity:.84}),J=new $e($,Fe);J.position.set(-40,0,0),J.receiveShadow=!0,P.add(J);const ve=new na(480,320,1,1);ve.rotateX(-Math.PI/2);const le=new mt({color:795192,roughness:.95}),ke=new $e(ve,le);ke.position.set(-40,-9.5,0),P.add(ke);const Me=new $e(new qh(1.2,2.2,24),new kl({color:8246268,side:di,transparent:!0,opacity:0}));Me.rotation.x=-Math.PI/2,P.add(Me);const de=new bn;P.add(de);const ze=new mt({color:3359061,roughness:.85,metalness:.1}),Ie=new mt({color:1976635,roughness:.45,metalness:.75}),We=new $e(new St(270,6.5,76),ze);We.position.set(155,1.2,38),We.receiveShadow=!0,de.add(We);const nt=new $e(new St(270,1.4,1.2),new mt({color:3718648,emissive:165063,emissiveIntensity:.55}));nt.position.set(155,4.1,.2),de.add(nt);const K=new mt({color:16436245,roughness:.35,metalness:.3});for(let O=30;O<=250;O+=22){const W=new $e(new li(.55,.7,1.5,10),K);W.position.set(O,5.1,1.6),de.add(W)}const re=new mt({color:9741240,metalness:.9,roughness:.25});for(const O of[31.8,36.2]){const W=new $e(new St(265,.45,.35),re);W.position.set(155,4.6,O),de.add(W)}const ye=new mt({color:2696484,roughness:.9});for(let O=24;O<=282;O+=3.5){const W=new $e(new St(.9,.3,6.2),ye);W.position.set(O,4.4,34),de.add(W)}const je=new bn;je.position.set(250,4.4,34);const Ve=new $e(new li(11.5,12.5,66,20,1,!1,0,Math.PI),new mt({color:1976635,roughness:.85}));Ve.rotation.z=Math.PI/2,Ve.rotation.y=Math.PI/2,Ve.position.y=1;const Ot=new $e(new yc(9.2,1.1,10,24,Math.PI),new mt({color:5195493,emissive:3718648,emissiveIntensity:.7,roughness:.3}));Ot.rotation.y=Math.PI/2,Ot.position.set(-33,1.2,0);const xt=new $e(new Xh(8.6,20,0,Math.PI),new kl({color:132631,side:di}));xt.rotation.y=Math.PI/2,xt.position.set(-32.2,1.2,0),je.add(Ve,Ot,xt),P.add(je);const dt=new bn;P.add(dt);const Lt=new mt({color:993602,roughness:.45,metalness:.35}),Jt=new mt({color:10033947,roughness:.5}),B=new mt({color:1981023,roughness:.6}),zt=new mt({color:16317180,roughness:.35}),_e=new $e(new St(44,6.5,16),Lt);_e.position.set(-4,3.2,0),_e.castShadow=!0,_e.receiveShadow=!0,dt.add(_e);const Pe=new $e(new St(45,2.2,15.2),Jt);Pe.position.set(-4,.2,0),dt.add(Pe);const ce=new xc(8.2,14,4);ce.rotateY(Math.PI/4),ce.rotateZ(-Math.PI/2);const Xe=new $e(ce,Lt);Xe.scale.set(1,.72,1.38),Xe.position.set(24.5,3.6,0),Xe.castShadow=!0,dt.add(Xe);const Re=new $e(new St(42,.5,15.2),B);Re.position.set(-3.5,6.6,0),Re.receiveShadow=!0,dt.add(Re);const H=new $e(new St(9,7,13.5),zt);H.position.set(-20,10.2,0),H.castShadow=!0;const A=new $e(new St(6.5,3.6,15),zt);A.position.set(-19.5,15.5,0);const w=new $e(new li(1.4,1.8,5,12),new mt({color:15357964,roughness:.4}));w.position.set(-23.5,15.2,0),dt.add(H,A,w);const j=new bn;j.position.set(4,7,6.5);const ae=new $e(new li(.65,.85,9,10),new mt({color:16096779,roughness:.4}));ae.position.y=4.5;const ie=new $e(new St(.8,.8,12),new mt({color:16498468,roughness:.4}));ie.position.set(0,8.8,5),ie.rotation.x=-.22,j.add(ae,ie),dt.add(j);const fe=new bn;fe.position.set(22,4.5,7.2);const Se=new $e(new yc(1.3,.34,8,14,Math.PI),Ie);Se.rotation.z=Math.PI;const ee=new $e(new li(.24,.24,2.8,8),Ie);ee.position.y=.6,fe.add(Se,ee),dt.add(fe);const Z=new mt({color:6583435,metalness:.85,roughness:.3}),ue=new $e(new li(.15,.15,1,6),Z);ue.position.set(22,4.5,7.2),dt.add(ue);const D=new bn,se=new $e(new St(16,2.4,7),new mt({color:165063,roughness:.35}));se.position.y=1.1,se.castShadow=!0;const ne=new $e(new xc(3.5,5.5,4),new mt({color:223649,roughness:.35}));ne.rotation.y=Math.PI/4,ne.rotation.z=-Math.PI/2,ne.scale.set(1,.7,1.3),ne.position.set(10.5,1.2,0);const we=new $e(new St(4.2,2.6,4.6),zt);we.position.set(-5,3.2,0),D.add(se,ne,we),P.add(D);const he=new bn;he.position.set(82,4.4,16);const Ee=new mt({color:14753096,roughness:.4,metalness:.4}),Be=new St(1.8,32,1.8);for(const O of[-10,10])for(const W of[-8,8]){const ge=new $e(Be,Ee);ge.position.set(O,16,W),ge.castShadow=!0,he.add(ge)}const Ze=new $e(new St(24,2.2,64),Ee);Ze.position.set(0,32,-2),Ze.castShadow=!0,he.add(Ze);const me=new $e(new St(6,1.8,6),new mt({color:16436245,roughness:.3}));me.position.set(0,30.2,0),he.add(me);const He=new $e(new St(7.2,.7,3.6),Ie);He.position.set(0,24,0),he.add(He);const Je=new kl({color:14870768}),Te=new $e(new li(.12,.12,1,6),Je);he.add(Te),P.add(he);const ht=new Cv({color:16707722}),Ht=new En().setFromPoints([new q,new q]),ti=new En().setFromPoints([new q,new q]),ks=new Ym(Ht,ht),ts=new Ym(ti,ht);ks.visible=!1,ts.visible=!1,P.add(ks,ts);const ns=new bn;ns.position.set(-40,4.8,34),P.add(ns);const ar=new bn;ar.position.set(42,0,0);const or=new $e(new St(13,4.6,4.2),new mt({color:959977,metalness:.5,roughness:.3}));or.position.y=2.8,or.castShadow=!0;const xi=new $e(new St(4.5,5.4,4.3),new mt({color:988970,roughness:.3}));xi.position.set(3.2,3.2,0);const Di=new wM(16707722,.4,65,.45,.5);Di.position.set(6.8,3.4,0),Di.target.position.set(35,1,0),ar.add(or,xi,Di,Di.target),ns.add(ar);const ua=[27,15.5,4,-7.5,-19],Eo=new mt({color:4674921,metalness:.6,roughness:.45}),lr=new mt({color:988970,metalness:.8,roughness:.3});for(const O of ua){const W=new $e(new St(10.2,.8,4.2),Eo);W.position.set(O,1,0),W.castShadow=!0,W.receiveShadow=!0,ns.add(W);for(const ge of[O-3.6,O+3.6])for(const Ce of[-2,2]){const oe=new $e(new li(.65,.65,.35,10),lr);oe.rotation.x=Math.PI/2,oe.position.set(ge,.5,Ce),ns.add(oe)}}const da=[],wo=wb.map(O=>{const W=Tb(O.label,O.color,O.accent);da.push(W);const ge=new mt({map:W,roughness:.42,metalness:.25}),Ce=new $e(new St(8.8,3.6,3.6),ge);return Ce.castShadow=!0,Ce.receiveShadow=!0,P.add(Ce),Ce}),rn=bb();P.add(rn);const To=()=>{const O=k.clientWidth,W=k.clientHeight;O>0&&W>0&&(z.setSize(O,W,!1),I.aspect=O/W,I.updateProjectionMatrix())};To();const fa=new ResizeObserver(To);fa.observe(k);let Us=null,ha=performance.now(),vi=0;const yi=new q,ki=new q,T=new q(-42,26,36),F=new q(-12,3,-10),Q=O=>{if(Us=requestAnimationFrame(Q),document.hidden||!m.current){ha=O;return}const W=Math.min(.05,(O-ha)/1e3);ha=O,vi+=W;const ge=l.current-c.current,Ce=u.current*W;if(Math.abs(ge)>5e-4){const Ke=Math.sign(ge)*Math.min(Math.abs(ge),Ce);c.current+=Ke,y(c.current),x(Math.abs(l.current-c.current)>.005)}else c.current!==l.current&&(c.current=l.current,y(c.current)),x(!1),d.current=!1;const oe=c.current;let be=-1;for(let Ke=0;Ke<ji.length;Ke++)oe>=ji[Ke].targetP-.008&&(be=Ke);g(Ke=>Math.max(Ke,be));const Oe=$n(.45,.95,oe);U.intensity=Et(2.3,1.35,Oe),V.intensity=Et(.5,4.5,Oe),Di.intensity=oe>.86?5.5:.4;for(let Ke=0;Ke<te.count;Ke++){const yn=te.getX(Ke),ur=te.getZ(Ke),bo=Math.sin(yn*.09+vi*1.8)*.55+Math.cos(ur*.11+vi*1.4)*.45;te.setY(Ke,pe[Ke]+bo)}te.needsUpdate=!0,$.computeVertexNormals();const Ge=Et(-68,-18,$n(0,.12,oe)),qe=-26,De=Math.sin(vi*1.3)*.38;dt.position.set(Ge,De,qe),dt.rotation.z=Math.sin(vi*1.1)*.015;const it=$n(.11,.21,oe),It=Et(4.5,-8.2,it);fe.position.y=It;const vt=Math.max(.5,4.5-It);if(ue.scale.y=vt,ue.position.y=4.5-vt*.5,oe>.12&&oe<.26){const Ke=vi*.8%1;Me.position.set(Ge+22,.15,qe+7.2),Me.scale.setScalar(1+Ke*3.2),Me.material.opacity=(1-Ke)*.65}else Me.material.opacity=0;const pt=$n(.22,.3,oe),en=$n(.42,.54,oe),Le=$n(.53,.62,oe);let Tt,et,un,Gt;oe<.42?(Tt=Ge+4,et=Et(8.5,.15,pt)+(pt>.85?Math.sin(vi*2)*.22:0),un=qe+Et(8,14.5,pt),Gt=0):(Tt=Et(Ge+4,82,en),et=Math.sin(vi*1.8)*.2*(1-Le),un=Et(-14,-5.8,Le),Gt=-Math.sin(Le*Math.PI)*.55),D.position.set(Tt,et,un),D.rotation.y=Gt,oe>=.56&&oe<.88?(ks.visible=!0,ts.visible=!0,Ht.setFromPoints([new q(Tt+8,et+2.2,un+3.2),new q(96,5.4,1.6)]),ti.setFromPoints([new q(Tt-7,et+2.2,un+3.2),new q(74,5.4,1.6)])):(ks.visible=!1,ts.visible=!1);const cr=$n(.6,.68,oe),ni=$n(.86,1,oe),Wn=oe<.86?Et(-25,80,cr):Et(80,238,ni*ni);ns.position.set(Wn,4.8,34);let st=0,Bt=0,dn=25;for(let Ke=0;Ke<5;Ke++){const yn=wo[Ke],ur=.3+Ke*.022,bo=ur+.022,Ao=.64+Ke*.044,tp=Ao+.042,np=Ge+Ke%3*10-12,ip=8.6+Math.floor(Ke/3)*3.8+De,sp=qe+(Ke<3?-3.5:3.5),Hc=Tt+(Ke-2)*3.1,rp=et+3.2+Ke%2*1.4,Gc=un,ap=Wn+ua[Ke],op=7.6,lp=34;if(oe<ur)yn.position.set(np,ip,sp),yn.scale.setScalar(1);else if(oe>=ur&&oe<bo){const Xn=$n(ur,bo,oe);j.rotation.y=Et(0,-1.2,Xn),yn.position.set(Et(np,Hc,Xn),Et(ip,rp,Xn)+Math.sin(Xn*Math.PI)*6,Et(sp,Gc,Xn)),yn.scale.setScalar(Et(1,.72,Xn))}else if(oe<Ao)yn.position.set(Hc,rp,Gc),yn.scale.setScalar(.72);else if(oe>=Ao&&oe<tp){const Xn=$n(Ao,tp,oe),cp=Et(Hc,ap,Xn),up=Et(Gc,lp,Xn),dp=Et(et+4,op,Xn)+Math.sin(Xn*Math.PI)*15.5;yn.position.set(cp,dp,up),yn.scale.setScalar(Et(.72,1,Xn)),st=cp-he.position.x,Bt=up-he.position.z,dn=dp+2.2-he.position.y}else yn.position.set(ap,op,lp),yn.scale.setScalar(1)}me.position.set(st,30.2,Bt),He.position.set(st,dn,Bt);const Mt=Math.max(.5,30.2-dn);if(Te.scale.y=Mt,Te.position.set(st,dn+Mt*.5,Bt),oe<.22){const Ke=$n(.11,.21,oe);rn.position.set(Ge+14,7+De,qe+5.2),rn.rotation.y=-.3,yi.set(Ge+Et(28,34,Ke),Et(24,21,Ke),qe+Et(44,42,Ke)),ki.set(Ge+6,Et(4,-3.5,Ke),qe+2)}else oe<.42?(rn.position.set(Ge+2,7+De,qe+5.5),rn.rotation.y=0,yi.set(Ge+24,24,qe+46),ki.set(Ge+2,4.5,qe+6)):oe<.62?(rn.position.set(Tt-2,et+2.4,un),rn.rotation.y=Gt,yi.set(Tt-18,16.5,un-24),ki.set(Et(Tt+35,86,Le),7.5,Et(-4,6,Le))):oe<.86?(rn.position.set(52,4.6,8),rn.rotation.y=.3,yi.set(22,30,58),ki.set(82,10,18)):(rn.position.set(Et(52,68,$n(.86,.96,oe)),4.6,10),rn.rotation.y=.4,yi.set(Wn-18,25,68),ki.set(Math.min(242,Wn+34),8.5,34));yi.x+=h.current.x*3.5,yi.y-=h.current.y*2;const Vt=1-Math.exp(-5*W);T.lerp(yi,Vt),F.lerp(ki,Vt),I.position.copy(T),I.lookAt(F),z.render(P,I)};return Us=requestAnimationFrame(Q),()=>{Us&&cancelAnimationFrame(Us),fa.disconnect();for(const O of da)O.dispose();P.traverse(O=>{O.geometry&&O.geometry.dispose(),O.material&&(Array.isArray(O.material)?O.material.forEach(W=>W.dispose()):O.material.dispose())}),z.dispose()}},[]);const b=Y.useMemo(()=>p<.22?0:p<.42?1:p<.62?2:p<.86?3:4,[p]),C=Y.useMemo(()=>p<.64?0:p>=.86?5:Math.min(5,Math.floor((p-.64)/.22*5)+1),[p]),v=k=>{if(_)return;const z=ji[k];if(!z||k>f+1)return;const P=Math.abs(z.targetP-c.current);u.current=Math.max(.04,P/z.durationSec),d.current=!0,l.current=z.targetP,x(!0);const I=r.current;if(I){const G=Math.max(300,I.offsetHeight-window.innerHeight*.92),U=I.getBoundingClientRect().top+window.scrollY-60+z.targetP*G;window.scrollTo({top:Math.max(0,U),behavior:"smooth"})}},E=Math.min(ji.length-1,f+1),N=ji[b],R=N.icon;return a.jsx("section",{ref:r,className:"cinema-voyage-runway",children:a.jsxs("div",{className:"cinema-sticky-viewport",onMouseMove:k=>{const z=k.currentTarget.getBoundingClientRect(),P=((k.clientX-z.left)/z.width-.5)*2,I=((k.clientY-z.top)/z.height-.5)*2;h.current={x:P,y:I},S({x:P,y:I})},onMouseLeave:()=>{h.current={x:0,y:0},S({x:0,y:0})},children:[a.jsx("div",{ref:o,className:"cinema-canvas-3d"}),a.jsxs("div",{className:"cinema-hud-top",children:[a.jsxs("div",{className:"cinema-glass-overlay",style:{transform:`perspective(1100px) rotateX(${(-M.y*2).toFixed(2)}deg) rotateY(${(M.x*2.2).toFixed(2)}deg)`},children:[a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[a.jsxs("span",{className:"prism-tag blue",style:{color:"#bae6fd",borderColor:"rgba(56,189,248,0.45)"},children:[a.jsx(R,{size:12})," ",N.tag]}),a.jsxs("span",{className:"prism-tag purple",style:{color:"#ddd6fe",borderColor:"rgba(167,139,250,0.4)"},children:[a.jsx(Wx,{size:12})," 4D Man Perspective • ",t]})]}),a.jsx("h1",{style:{margin:"0 0 6px",fontSize:"clamp(19px, 2.3vw, 27px)",fontWeight:800,letterSpacing:"-0.02em",lineHeight:1.18},children:N.title}),a.jsx("p",{style:{margin:0,fontSize:13,lineHeight:1.55,color:"rgba(226, 232, 240, 0.90)"},children:N.desc})]}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",pointerEvents:"auto"},children:[a.jsx("button",{type:"button",disabled:_||f>=ji.length-1,className:"btn-prism-glass btn-prism-sm",style:{background:_?"rgba(245, 158, 11, 0.25)":"rgba(14, 165, 233, 0.35)",color:"#f8fafc",borderColor:"rgba(56,189,248,0.5)",opacity:_?.72:1,cursor:_?"not-allowed":"pointer"},onClick:()=>v(E),children:_?a.jsxs(a.Fragment,{children:[a.jsx(wm,{size:13})," Animating (",N.durationSec,"s)..."]}):f>=ji.length-1?a.jsxs(a.Fragment,{children:[a.jsx(Rs,{size:13})," Voyage Complete"]}):a.jsxs(a.Fragment,{children:["Next Step (",ji[E].durationSec,"s) ",a.jsx(Bd,{size:13})]})}),a.jsxs("button",{type:"button",disabled:_,className:"btn-prism-glass btn-prism-sm",style:{background:"rgba(15, 23, 42, 0.66)",color:"#e2e8f0",borderColor:"rgba(148,163,184,0.35)",opacity:_?.55:1},onClick:s,children:["Skip to Studio Hub ",a.jsx(w1,{size:13})]}),a.jsxs("button",{type:"button",disabled:_,className:"btn-prism-primary",style:{padding:"7px 15px",fontSize:12.5,opacity:_?.6:1},onClick:()=>i({field:t,mode:"ml-mock-2027"}),children:[a.jsx(lo,{size:14})," Launch ",t," CBT"]})]})]}),a.jsxs("div",{className:"cinema-callout-layer",children:[b===0&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"12%",bottom:"26%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#7dd3fc"},children:p>.14?"ANCHOR TOUCHING SEABED":"SAILING OPEN OCEAN"}),a.jsxs("div",{style:{fontSize:12.5,fontWeight:700},children:[e," • ",((L=n==null?void 0:n.counts)==null?void 0:L.totalPapersAllFields)??560," Papers Ready"]})]}),b===1&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"14%",top:"40%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#38bdf8"},children:"SMALL BOAT LOWERED"}),a.jsx("div",{style:{fontSize:13,fontWeight:700},children:"Fitting 5 Containers & Gear Into Small Boat"})]}),b===2&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"12%",top:"38%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#34d399"},children:"TURNING & SLIDING TO DOCK"}),a.jsx("div",{style:{fontSize:13,fontWeight:700},children:"Aligning Against Concrete Port Wall"})]}),b===3&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"12%",top:"38%",borderColor:"rgba(250,204,21,0.65)"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#fcd34d"},children:"CRANE TO 5-CAR TRAIN"}),a.jsxs("div",{style:{fontSize:13,fontWeight:700},children:["Container ",C," / 5 Placed Into Train Car ",C]})]}),b===4&&a.jsxs("div",{className:"cinema-3d-chip",style:{left:"50%",top:"40%",transform:"translate(-50%, -50%)",borderColor:"rgba(16,185,129,0.75)"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#34d399"},children:"5 / 5 FILLED • TRAIN MOVING FORWARD"}),a.jsxs("div",{style:{fontSize:13.5,fontWeight:800},children:["Delivering ",t," Exam Center!"]})]})]}),a.jsxs("div",{className:"cinema-hud-bottom",children:[a.jsx("div",{className:"prism-progress-track",style:{height:5,marginBottom:10,background:"rgba(255,255,255,0.14)"},children:a.jsx("div",{className:"prism-progress-fill",style:{width:`${Math.max(6,Math.round(p*100))}%`}})}),a.jsxs("div",{className:"cinema-sandwich-dots",children:[a.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:ji.map((k,z)=>{const P=_||z>f+1||z<=f;return a.jsxs("button",{type:"button",disabled:P,onClick:()=>v(z),className:`prism-pill ${b===z?"active":""}`,style:{fontSize:11.5,padding:"5px 11px",color:b===z?"#fff":"rgba(226,232,240,0.82)",opacity:_&&b!==z?.5:1,cursor:P?"not-allowed":"pointer"},children:[z<=f&&a.jsx(Rs,{size:11}),_&&z>f&&a.jsx(wm,{size:10}),k.tag]},k.id)})}),a.jsx("span",{style:{fontSize:11.5,color:"rgba(186,230,253,0.85)",fontWeight:600},children:_?"Completing animation...":`Scroll or click Next Step • ${Math.round(p*100)}%`})]})]})]})})}function Cb({license:t,onVerify:e}){const[n,i]=Y.useState(!1),[s,r]=Y.useState(""),[o,l]=Y.useState(""),[c,u]=Y.useState(""),[h,m]=Y.useState(""),[d,p]=Y.useState(!1),[y,_]=Y.useState(""),x=async(g=!1)=>{p(!0),_("");try{const M=g?{...s.trim()?{licenseKey:s.trim()}:{},...o.trim()?{authKey:o.trim()}:{},...c.trim()?{tokenKey:c.trim()}:{},...h.trim()?{vercelKey:h.trim()}:{},saveToEnv:!0}:{},S=await e(M);_((S==null?void 0:S.message)||(S!=null&&S.ok?"License Verified!":"Verification failed."))}catch(M){_(M.message)}finally{p(!1)}},f=(t==null?void 0:t.configuredKeys)||{};return a.jsxs("div",{className:"glass-card prism-edge",style:{padding:"14px 20px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"},children:[a.jsx("div",{style:{width:36,height:36,borderRadius:12,display:"grid",placeItems:"center",background:t!=null&&t.verified?"linear-gradient(135deg, #10b981, #059669)":"linear-gradient(135deg, #f59e0b, #d97706)",color:"#fff"},children:t!=null&&t.verified?a.jsx(Pi,{size:18}):a.jsx(Em,{size:18})}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[a.jsx("strong",{style:{fontSize:14.5},children:"License & Credits"}),a.jsx("span",{className:`prism-tag ${t!=null&&t.verified?"green":"amber"}`,children:(t==null?void 0:t.statusText)||"Not Verified"}),a.jsxs("span",{className:"prism-tag blue",children:[a.jsx(Vx,{size:13})," ",(t==null?void 0:t.credits)??0," Credits"]}),(t==null?void 0:t.plan)&&a.jsx("span",{className:"prism-tag purple",children:t.plan})]})]}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:d,onClick:()=>x(!1),children:[a.jsx(Yx,{size:13}),d?"Verifying...":"Verify"]}),a.jsxs("button",{className:"btn-prism-primary",style:{padding:"6px 14px",fontSize:12},onClick:()=>i(g=>!g),children:[a.jsx(Em,{size:13}),n?"Close Keys":"License Keys"]}),(t==null?void 0:t.loginUrl)&&a.jsxs("a",{href:t.loginUrl,target:"_blank",rel:"noreferrer",className:"btn-prism-glass btn-prism-sm",style:{textDecoration:"none"},children:[a.jsx(L1,{size:13})," Portal"]})]})]}),y&&a.jsxs("div",{className:"glass-subcard prism-page-enter",style:{marginTop:10,padding:"8px 12px",fontSize:12.5,color:t!=null&&t.verified?"#10b981":"#f59e0b",display:"flex",alignItems:"center",gap:8},children:[t!=null&&t.verified?a.jsx(Pi,{size:15}):a.jsx(Lh,{size:15}),a.jsx("span",{children:y})]}),n&&a.jsxs("div",{className:"glass-subcard prism-page-enter",style:{marginTop:12,padding:16},children:[a.jsxs("div",{style:{fontSize:12,marginBottom:10},className:"prism-muted",children:["Server: ",a.jsx("code",{children:(t==null?void 0:t.serverUrl)||"https://license-server-8k98-git-main-quantum-physics-065s-projects.vercel.app"})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"LIENCE_Key"}),a.jsx("input",{className:"prism-input",value:s,onChange:g=>r(g.target.value),placeholder:f.licenseKeyMasked||"Enter LIENCE_Key"})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"AUTH_Key"}),a.jsx("input",{className:"prism-input",value:o,onChange:g=>l(g.target.value),placeholder:f.authKeyMasked||"Enter AUTH_Key"})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"TOKEN_KEY"}),a.jsx("input",{className:"prism-input",value:c,onChange:g=>u(g.target.value),placeholder:f.tokenKeyMasked||"Enter TOKEN_KEY"})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"VERCEL_KEY (Bypass Secret)"}),a.jsx("input",{className:"prism-input",value:h,onChange:g=>m(g.target.value),placeholder:f.vercelKeyMasked||"Enter VERCEL_KEY"})]})]}),a.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:12},children:a.jsx("button",{className:"btn-prism-primary",disabled:d,onClick:()=>x(!0),children:d?"Syncing...":"Save to .env & Verify Credits"})})]})]})}const Xu=[{id:"step-1",phase:"Phase 1",title:"Strict Syllabus Boundary Lock",duration:"Week 1",summary:"Stay 100% inside the official GATE 2027 syllabus (15m GA + 85m Core) — zero out-of-syllabus waste.",actionLabel:"Syllabus",tab:"syllabus"},{id:"step-2",phase:"Phase 2",title:"Core Concepts & Formula Mastery",duration:"Weeks 2–14",summary:"Build high-yield fundamentals sequentially and lock key equations in your Formula Vault.",actionLabel:"Vault",tab:"vault"},{id:"step-3",phase:"Phase 3",title:"25-Year Paper Archive & Solver",duration:"Weeks 15–20",summary:"Practice authentic past papers side-by-side with step-by-step solutions and answer-key verification.",actionLabel:"Papers",tab:"papers"},{id:"step-4",phase:"Phase 4",title:"ML Blueprint & Rank Calibration",duration:"Weeks 21–24",summary:"Prioritize high-weightage ML-predicted sections and eliminate weak-topic negative marking.",actionLabel:"ML Lab",tab:"ml"},{id:"step-5",phase:"Phase 5",title:"180-Min Official CBT Simulation",duration:"Final 4 Weeks",summary:"Simulate the exact 65-question, 100-mark IIT Madras Exam Center environment under timed pacing.",actionLabel:"Start CBT",actionType:"start-ml-mock"}],Rb=["IIT Madras 65-Question Official CBT Simulator","Strict Official GATE 2027 Syllabus Boundary","25-Year Paper Archive & Split-Pane Reader","Live Study Clock & Persistent Backend Calendar"],Nb=["Full 35-Branch GATE Corpus (560+ Papers, 27,700+ Qs)","Unlimited 3x Answer-Key Verified Step-by-Step Solutions","5-Algorithm ML Blueprint Forecast & AIR Rank Simulator","Cloud Vercel License Verification, Credits & Priority Sync"];function Pb({activeField:t="CS",fieldName:e="Computer Science & IT",health:n,syllabus:i,mlMetrics:s,license:r,onVerifyLicense:o,verificationReport:l,progress:c,history:u,onToggleStep:h,onToggleTopic:m,onUpdateName:d,onStartExam:p,onNavigate:y,loadingExam:_}){var z,P;const[x,f]=Y.useState("procedure"),[g,M]=Y.useState("ALL"),S=(i==null?void 0:i.sections)||[],b=Y.useMemo(()=>new Map(((s==null?void 0:s.blueprint2027)||[]).map(I=>[I.code,I])),[s]),C=new Set((c==null?void 0:c.completedSteps)||[]),v=new Set((c==null?void 0:c.completedTopics)||[]),E=Math.round(C.size/Xu.length*100),N=S.length?Math.round(v.size/S.length*100):0,R=Y.useMemo(()=>g==="GA"?S.filter(I=>I.paper==="GA"):g==="CORE"?S.filter(I=>I.paper!=="GA"):S,[S,g]),L=!!(r!=null&&r.verified),k=()=>{var I;(I=document.getElementById("home-studio-hub"))==null||I.scrollIntoView({behavior:"smooth",block:"start"})};return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:26},children:[a.jsx(Ab,{activeField:t,fieldName:e,health:n,onStartExam:p,onScrollToHub:k}),a.jsxs("section",{id:"home-studio-hub",className:"glass-card prism-edge unified-home-shell prism-page-enter",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:22,flexWrap:"wrap"},children:[a.jsxs("div",{style:{flex:"1 1 500px",minWidth:0},children:[a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10},children:[a.jsxs("span",{className:"prism-tag blue",children:[a.jsx(Pi,{size:13})," GATE 2027 [",t,"] Studio Hub"]}),a.jsxs("span",{className:`prism-tag ${L?"green":"amber"}`,children:[L?a.jsx(Vd,{size:12}):a.jsx(Zr,{size:12}),"Current Plan: ",L?"Paid Pro Active":"Free Tier"]})]}),a.jsxs("h1",{style:{margin:"0 0 8px",fontSize:"clamp(24px, 2.7vw, 31px)",fontWeight:800,letterSpacing:"-0.03em",lineHeight:1.15},children:[e," Command Center"]}),a.jsx("p",{style:{margin:"0 0 16px",fontSize:13.5,lineHeight:1.55,maxWidth:640},className:"prism-muted",children:"Everything unified in one glass workspace: launch authentic CBT mocks, review preparation steps, track subject coverage, and manage your subscription plan."}),a.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"},children:[a.jsxs("button",{className:"btn-prism-primary",disabled:_,onClick:()=>p({field:t,mode:"ml-mock-2027"}),children:[a.jsx(lo,{size:15}),_?"Preparing Exam...":`Launch 65-Q ${t} CBT Mock`]}),a.jsxs("button",{className:"btn-prism-glass",disabled:_,onClick:()=>p({field:t,mode:"verified-mock"}),children:[a.jsx($x,{size:14})," Verified Keyed Mock"]}),a.jsxs("button",{className:"btn-prism-glass",onClick:()=>y("papers"),children:[a.jsx(A1,{size:14})," Past Papers"]}),a.jsxs("button",{className:"btn-prism-glass",onClick:()=>y("vault"),children:[a.jsx(Ih,{size:14})," 5-Min Blitz"]})]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:"16px 18px",flex:"0 1 285px",minWidth:245},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[a.jsx("span",{style:{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em"},className:"prism-muted",children:"Candidate Readiness"}),a.jsx("span",{className:"prism-tag blue",children:t})]}),a.jsx("input",{className:"prism-input",style:{padding:"8px 12px",marginBottom:12},value:(c==null?void 0:c.candidateName)||"John Smith",onChange:I=>d(I.target.value),placeholder:"Candidate Name"}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4},children:[a.jsx("span",{className:"prism-muted",children:"Roadmap Phases"}),a.jsxs("strong",{children:[C.size,"/",Xu.length," (",E,"%)"]})]}),a.jsx("div",{className:"prism-progress-track",style:{marginBottom:10},children:a.jsx("div",{className:"prism-progress-fill",style:{width:`${E}%`}})}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4},children:[a.jsx("span",{className:"prism-muted",children:"Subjects Covered"}),a.jsxs("strong",{children:[v.size,"/",S.length||14," (",N,"%)"]})]}),a.jsx("div",{className:"prism-progress-track",children:a.jsx("div",{className:"prism-progress-fill",style:{width:`${N}%`}})})]})]}),a.jsxs("div",{className:"prism-grid-4 prism-stagger",children:[a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"In-Syllabus Qs"}),a.jsx(Q1,{size:16,color:"#0071e3"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:((z=n==null?void 0:n.counts)==null?void 0:z.inSyllabusQuestions)??"—"}),a.jsxs("div",{style:{fontSize:11.5,color:"#10b981",fontWeight:600},children:[((P=n==null?void 0:n.counts)==null?void 0:P.outOfSyllabusFiltered)??0," outside syllabus blocked"]})]}),a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"Exam Blueprint"}),a.jsx(Rh,{size:16,color:"#6366f1"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:"65 Qs / 180m"}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["15m Aptitude + 85m ",t]})]}),a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"ML Classifier CV"}),a.jsx(Nh,{size:16,color:"#0ea5e9"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:n!=null&&n.mlAccuracy?`${(n.mlAccuracy*100).toFixed(1)}%`:"—"}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["Macro-F1: ",n!=null&&n.mlMacroF1?`${(n.mlMacroF1*100).toFixed(1)}%`:"—"]})]}),a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"Keyed & Audited"}),a.jsx(jx,{size:16,color:"#10b981"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:(l==null?void 0:l.totalKeyedQuestions)??(u==null?void 0:u.length)??0}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:[(u==null?void 0:u.length)??0," saved CBT attempt(s)"]})]})]}),a.jsxs("div",{id:"subscription-panel",className:"glass-subcard",style:{padding:"18px 20px",display:"flex",flexDirection:"column",gap:16},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10},children:[a.jsxs("div",{children:[a.jsx("h3",{style:{margin:0,fontSize:17,fontWeight:800},children:"Subscription & Plan Benefits"}),a.jsx("p",{style:{margin:"3px 0 0",fontSize:12.5},className:"prism-muted",children:"Compare what is included in your current Free tier versus upgrading to Paid Pro with a verified license key."})]}),a.jsx("span",{className:`prism-tag ${L?"green":"amber"}`,children:L?"Active: Paid Pro Subscription":"Current Plan: Free Tier"})]}),a.jsxs("div",{className:"sub-plan-grid",children:[a.jsxs("div",{className:"sub-tier-card",children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[a.jsx("strong",{style:{fontSize:15},children:"Free Edition"}),a.jsx("span",{className:`prism-tag ${L?"":"green"}`,children:L?"Included":"Current Plan"})]}),a.jsx("div",{style:{fontSize:12.5,marginBottom:10},className:"prism-muted",children:"Core exam simulation and study clock tracking ready out of the box."}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:Rb.map(I=>a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontSize:12.5},children:[a.jsx(Hd,{size:14,color:"#10b981",style:{flexShrink:0}}),a.jsx("span",{children:I})]},I))})]}),a.jsx("div",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"Price: ₹0 / Free Forever"})]}),a.jsxs("div",{className:"sub-tier-card pro",children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[a.jsxs("strong",{style:{fontSize:15,display:"inline-flex",alignItems:"center",gap:6},children:[a.jsx(Vd,{size:15,color:"#f59e0b"})," Paid Pro Subscription"]}),a.jsx("span",{className:`prism-tag ${L?"green":"purple"}`,children:L?"Active Now":"Unlock with Key"})]}),a.jsx("div",{style:{fontSize:12.5,marginBottom:10},className:"prism-muted",children:"Full 35-field AI prep suite, triple-verified keys, and cloud license credits."}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:Nb.map(I=>a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontSize:12.5},children:[a.jsx(Hd,{size:14,color:"#38bdf8",style:{flexShrink:0}}),a.jsx("span",{children:I})]},I))})]}),a.jsx("div",{style:{fontSize:12,fontWeight:700,color:L?"#10b981":"var(--prism-accent)"},children:L?`Verified • ${(r==null?void 0:r.credits)??0} Credits Available`:"Enter your LIENCE_Key / AUTH_Key below to unlock Paid Pro"})]})]}),a.jsx(Cb,{license:r,onVerify:o})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:"18px 20px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12,marginBottom:16},children:[a.jsxs("div",{className:"prism-segmented",children:[a.jsxs("button",{className:`prism-pill ${x==="procedure"?"active":""}`,onClick:()=>f("procedure"),children:[a.jsx(Zr,{size:13})," Preparation Procedure (",C.size,"/5)"]}),a.jsxs("button",{className:`prism-pill ${x==="contents"?"active":""}`,onClick:()=>f("contents"),children:[a.jsx(qx,{size:13})," Subject Contents (",S.length,")"]}),a.jsxs("button",{className:`prism-pill ${x==="attempts"?"active":""}`,onClick:()=>f("attempts"),children:[a.jsx(Xx,{size:13})," Recent Attempts (",(u==null?void 0:u.length)??0,")"]})]}),x==="contents"&&a.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center"},children:[["ALL","GA","CORE"].map(I=>a.jsx("button",{className:`prism-pill ${g===I?"active":""}`,style:{padding:"5px 11px",fontSize:11.5},onClick:()=>M(I),children:I==="ALL"?"All Sections":I==="GA"?"Aptitude (GA)":`${t} Core`},I)),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>y("syllabus"),children:["Full Syllabus ",a.jsx(Bd,{size:12})]})]})]}),x==="procedure"&&a.jsx("div",{className:"prism-page-enter prism-grid-2 prism-stagger",children:Xu.map(I=>{const G=C.has(I.id);return a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px",display:"flex",flexDirection:"column",justifyContent:"space-between",gap:10,borderColor:G?"rgba(16, 185, 129, 0.45)":void 0},children:[a.jsxs("div",{style:{display:"flex",gap:12,alignItems:"flex-start"},children:[a.jsx("button",{onClick:()=>h(I.id),style:{background:"transparent",border:"none",cursor:"pointer",padding:2,color:G?"#10b981":"var(--prism-muted)",flexShrink:0},title:"Mark phase complete",children:G?a.jsx(Rs,{size:20}):a.jsx(Sm,{size:20})}),a.jsxs("div",{style:{minWidth:0},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:4},children:[a.jsx("span",{className:"prism-tag blue",children:I.phase}),a.jsx("span",{className:"prism-tag",children:I.duration})]}),a.jsx("div",{style:{fontWeight:700,fontSize:14,textDecoration:G?"line-through":"none"},children:I.title}),a.jsx("p",{style:{margin:"4px 0 0",fontSize:12.5,lineHeight:1.5},className:"prism-muted",children:I.summary})]})]}),a.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>I.actionType==="start-ml-mock"?p({field:t,mode:"ml-mock-2027"}):y(I.tab),children:[I.actionLabel," ",a.jsx(Bd,{size:12})]})})]},I.id)})},"procedure"),x==="contents"&&a.jsx("div",{className:"prism-page-enter prism-grid-2 prism-stagger",children:R.map(I=>{const G=b.get(I.code),U=v.has(I.code);return a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"13px 15px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,borderColor:U?"rgba(16, 185, 129, 0.45)":void 0},children:[a.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,minWidth:0,flex:1},children:[a.jsx("button",{onClick:()=>m(I.code),style:{background:"transparent",border:"none",cursor:"pointer",padding:2,color:U?"#10b981":"var(--prism-muted)",flexShrink:0,marginTop:2},title:"Mark subject covered",children:U?a.jsx(Rs,{size:18}):a.jsx(Sm,{size:18})}),a.jsxs("div",{style:{minWidth:0},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:3},children:[a.jsx("span",{className:`prism-tag ${I.paper==="GA"?"amber":"blue"}`,children:I.code}),a.jsx("span",{className:"prism-tag purple",children:G?`${G.mlPredicted2027Marks}m`:`${I.avgMarks}m`})]}),a.jsx("div",{style:{fontWeight:700,fontSize:13.5},children:I.title}),a.jsx("div",{style:{fontSize:12,marginTop:2,overflow:"hidden",textOverflow:"ellipsis",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"},className:"prism-muted",children:I.officialDescription})]})]}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:_,onClick:()=>p({field:t,mode:"section-drill",syllabusCode:I.code}),children:"Drill"})]},I.code)})},"contents"),x==="attempts"&&a.jsx("div",{className:"prism-page-enter",children:(u==null?void 0:u.length)>0?a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Attempt"}),a.jsx("th",{children:"Exam Title"}),a.jsx("th",{children:"Mode"}),a.jsx("th",{children:"Status"}),a.jsx("th",{children:"Score"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:u.slice(0,10).map(I=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsx("code",{children:I.attemptId})}),a.jsx("td",{children:I.title}),a.jsx("td",{children:a.jsx("span",{className:"prism-tag",children:I.mode})}),a.jsx("td",{children:a.jsx("span",{className:`prism-tag ${I.status==="submitted"?"green":"amber"}`,children:I.status})}),a.jsx("td",{children:I.scoreSummary?`${I.scoreSummary.rawScore} / ${I.scoreSummary.maxKeyedMarks} (${I.scoreSummary.percentage}%)`:"In Progress"}),a.jsx("td",{children:a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>y("resume-attempt",I.attemptId),children:I.status==="submitted"?"Scorecard":"Resume"})})]},I.attemptId))})]})}):a.jsxs("div",{className:"glass-subcard",style:{padding:26,textAlign:"center"},children:[a.jsxs("p",{style:{margin:"0 0 12px",fontSize:13.5},className:"prism-muted",children:["No CBT exam attempts recorded yet for ",t,"."]}),a.jsxs("button",{className:"btn-prism-primary",disabled:_,onClick:()=>p({field:t,mode:"ml-mock-2027"}),children:[a.jsx(lo,{size:15})," Launch First ",t," Mock"]})]})},"attempts")]})]})]})}function Lb({activeField:t="CS",fieldName:e="Computer Science & IT",syllabus:n,onStartExam:i,loadingExam:s}){const[r,o]=Y.useState("ALL"),l=(n==null?void 0:n.sections)||[],c=(n==null?void 0:n.outOfSyllabusRules)||[],u=l.filter(h=>r==="ALL"||h.paper===r);return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsx("div",{className:"glass-card prism-edge",style:{padding:24},children:a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:14},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Pi,{size:14})," Strict Syllabus Boundary Policy"]}),a.jsxs("h1",{style:{margin:"10px 0 6px",fontSize:25},children:["Official GATE 2027 [",t,"] ",e," Syllabus"]}),a.jsx("p",{style:{margin:0,fontSize:13.5,maxWidth:780},className:"prism-muted",children:(n==null?void 0:n.strictBoundaryPolicy)||"Nothing outside CS_GATE2027_Syllabus.pdf and GA_GATE2027_Syllabus.pdf is asked in exams or generated by ML."})]}),a.jsx("div",{className:"prism-nav-pills",children:["ALL","GA","CS"].map(h=>a.jsx("button",{className:`prism-pill ${r===h?"active":""}`,onClick:()=>o(h),children:h==="ALL"?`All ${l.length} Sections`:h==="GA"?"General Aptitude (15m)":`${t} Core (85m)`},h))})]})}),a.jsx("div",{className:"prism-grid-2",children:u.map(h=>a.jsxs("div",{className:"glass-card glass-card-hover",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:10},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",marginBottom:6},children:[a.jsx("span",{className:`prism-tag ${h.paper==="GA"?"amber":"blue"}`,children:h.code}),a.jsxs("span",{className:"prism-tag",children:["~",h.avgMarks," Marks"]})]}),a.jsx("h3",{style:{margin:0,fontSize:18},children:h.title})]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:s,onClick:()=>i({field:t,mode:"section-drill",syllabusCode:h.code}),children:[a.jsx($x,{size:13})," Practice"]})]}),a.jsx("div",{style:{marginTop:14,display:"flex",flexDirection:"column",gap:8},children:(h.subtopics||[]).map((m,d)=>a.jsxs("div",{className:"glass-subcard",style:{padding:"9px 12px"},children:[a.jsxs("div",{style:{fontSize:12.5,fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[a.jsx(T1,{size:14,color:"#0071e3"}),m.name]}),a.jsx("div",{style:{fontSize:12.5,marginTop:4},className:"prism-muted",children:(m.topics||[]).join(" • ")})]},d))})]},h.code))}),a.jsxs("div",{className:"glass-card prism-edge",style:{padding:24,borderColor:"rgba(239, 68, 68, 0.35)"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:10},children:[a.jsx(Lh,{size:22,color:"#ef4444"}),a.jsx("h2",{style:{margin:0,fontSize:20,color:"#ef4444"},children:"Out-of-Syllabus Guardrail (Excluded Topics — Never Asked)"})]}),a.jsx("p",{style:{margin:"0 0 14px",fontSize:13.5},className:"prism-muted",children:"Our ML Boundary Classifier automatically flags and blocks historical or external questions from these excluded areas so your preparation stays strictly inside the GATE 2027 syllabus pages:"}),a.jsx("div",{className:"prism-grid-3",children:c.map((h,m)=>a.jsxs("div",{className:"glass-subcard",style:{borderColor:"rgba(239,68,68,0.28)",padding:14},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,fontWeight:700,fontSize:13,color:"#ef4444"},children:[a.jsx(nS,{size:14})," ",h.topic]}),a.jsxs("div",{style:{fontSize:12,marginTop:6},className:"prism-muted",children:["Filtered terms: ",h.patterns.slice(0,7).join(", "),"..."]})]},m))})]})]})}function Eg(t){const{qType:e="MCQ",marks:n=1,userAns:i,keyAns:s}=t,r=i!=null&&String(i).trim()!==""&&!(Array.isArray(i)&&i.length===0),o=s!=null&&String(s).trim()!=="";if(!r)return{status:"blank",delta:0};if(!o)return{status:"unkeyed",delta:0};const l=Array.isArray(i)?[...i].map(d=>d.trim().toUpperCase()).sort().join(","):String(i).trim().toUpperCase(),c=String(s).trim().toUpperCase();if(c==="MTA")return{status:"correct",delta:n};if(e==="MCQ")return l===c?{status:"correct",delta:n}:{status:"wrong",delta:-(n/3)};if(e==="MSQ"){const d=c.split(/[;,]/).map(p=>p.trim()).filter(Boolean).sort().join(",");return l===d?{status:"correct",delta:n}:{status:"wrong",delta:0}}const u=Number(l),h=c.match(/(-?\d+(?:\.\d+)?)\s+to\s+(-?\d+(?:\.\d+)?)/i);if(!Number.isNaN(u)&&h)return u>=Number(h[1])&&u<=Number(h[2])?{status:"correct",delta:n}:{status:"wrong",delta:0};const m=Number(c);return!Number.isNaN(u)&&!Number.isNaN(m)&&Math.abs(u-m)<=.05?{status:"correct",delta:n}:{status:"wrong",delta:0}}function Ib({field:t="CS",fieldName:e="Computer Science & IT",papers:n,contentSettings:i={},bookmarks:s=[],onToggleBookmark:r,onStartExam:o,loadingExam:l}){var zt,_e,Pe,ce,Xe,Re;const[c,u]=Y.useState(((zt=n==null?void 0:n[0])==null?void 0:zt.paperId)||""),[h,m]=Y.useState(null),[d,p]=Y.useState((i==null?void 0:i.defaultPaperView)||"pdf-omr"),[y,_]=Y.useState((i==null?void 0:i.strictSyllabusOnly)===!1),[x,f]=Y.useState(""),[g,M]=Y.useState("ALL"),[S,b]=Y.useState("ALL"),[C,v]=Y.useState(!1),[E,N]=Y.useState(1),[R,L]=Y.useState({}),[k,z]=Y.useState(!0),[P,I]=Y.useState(null),[G,U]=Y.useState(0),[X,V]=Y.useState({}),[$,te]=Y.useState({}),[pe,Fe]=Y.useState({}),[J,ve]=Y.useState({}),[le,ke]=Y.useState(!1),Me=new Set(s.map(H=>H.qid));Y.useEffect(()=>{i!=null&&i.defaultPaperView&&p(i.defaultPaperView)},[i==null?void 0:i.defaultPaperView]),Y.useEffect(()=>{n!=null&&n.length?n.some(H=>H.paperId===c)||u(n[0].paperId):(u(""),m(null))},[n,c,t]),Y.useEffect(()=>{if(!c)return;let H=!0;return v(!0),U(0),N(1),lt.getPaperDetail(c,t,y).then(A=>{var ie,fe,Se,ee;if(!H)return;m(A);const w=`gate_omr_${t}_${c}`;let j={};try{j=JSON.parse(localStorage.getItem(w)||"{}")}catch{j={}}const ae={};for(let Z=1;Z<=65;Z++){const ue=(A.questions||[]).find(se=>se.qNum===Z),D=Z<=5?1:Z<=10?2:Z<=35?1:2;ae[Z]={qNum:Z,qType:(ue==null?void 0:ue.qType)||((ie=j[Z])==null?void 0:ie.qType)||"MCQ",marks:(ue==null?void 0:ue.marks)||((fe=j[Z])==null?void 0:fe.marks)||D,userAns:((Se=j[Z])==null?void 0:Se.userAns)??"",keyAns:(ue==null?void 0:ue.answer)||((ee=j[Z])==null?void 0:ee.keyAns)||""}}L(ae)}).catch(()=>{}).finally(()=>{H&&v(!1)}),()=>{H=!1}},[c,t,y]),Y.useEffect(()=>{if(!(!c||Object.keys(R).length===0))try{localStorage.setItem(`gate_omr_${t}_${c}`,JSON.stringify(R))}catch{}},[R,t,c]);const de=Y.useMemo(()=>((h==null?void 0:h.questions)||[]).find(H=>H.qNum===E)||null,[h,E]),ze=R[E]||{qNum:E,qType:(de==null?void 0:de.qType)||"MCQ",marks:(de==null?void 0:de.marks)||(E<=5?1:E<=10?2:E<=35?1:2),userAns:"",keyAns:(de==null?void 0:de.answer)||""};Y.useEffect(()=>{if(!k||!c)return;let H=!0;return lt.solveAssist({qid:de==null?void 0:de.qid,userResponse:ze.userAns,stem:(de==null?void 0:de.stem)||`Question ${E} from ${c}`,options:(de==null?void 0:de.options)||{},syllabusCode:de==null?void 0:de.syllabusCode,syllabusTitle:de==null?void 0:de.syllabusTitle,qType:ze.qType,marks:ze.marks,answer:ze.keyAns||(de==null?void 0:de.answer)}).then(A=>{H&&I(A)}).catch(()=>{}),()=>{H=!1}},[E,c,k,de,ze.userAns,ze.keyAns,ze.qType,ze.marks]);const Ie=Y.useMemo(()=>{let H=0,A=0,w=0,j=0,ae=0,ie=0;const fe={};for(let ee=1;ee<=65;ee++){const Z=R[ee]||{qType:"MCQ",marks:ee<=5?1:ee<=10?2:ee<=35?1:2},ue=Eg(Z);fe[ee]=ue.status,ue.status!=="blank"&&(H+=1),Z.keyAns&&String(Z.keyAns).trim()!==""&&(j+=1,ie+=Z.marks||1),ue.status==="correct"?(A+=1,ae+=ue.delta):ue.status==="wrong"&&(w+=1,ae+=ue.delta)}const Se=A+w>0?Math.round(A/(A+w)*100):0;return{attempted:H,correct:A,wrong:w,keyedCount:j,score:Number(ae.toFixed(2)),maxKeyedMarks:ie,accuracy:Se,statusMap:fe}},[R]),We=H=>{L(A=>({...A,[E]:{...ze,...H}}))},nt=H=>{const A=Array.isArray(ze.userAns)?ze.userAns:ze.userAns?String(ze.userAns).split(/[;,]/).filter(Boolean):[],w=A.includes(H)?A.filter(j=>j!==H):[...A,H];We({userAns:w})},K=((h==null?void 0:h.questions)||[]).filter(H=>{if(g!=="ALL"&&H.qType!==g||S!=="ALL"&&H.difficulty!==S)return!1;if(!x.trim())return!0;const A=x.toLowerCase();return H.stem.toLowerCase().includes(A)||(H.syllabusTitle||"").toLowerCase().includes(A)||(H.syllabusCode||"").toLowerCase().includes(A)}),re=K[G]||K[0]||null,ye=re?!!pe[re.qid]:!1,je=re?J[re.qid]:null,Ve=re?X[re.qid]:void 0,Ot=async()=>{if(!re)return;const H=!pe[re.qid];if(Fe(A=>({...A,[re.qid]:H})),H){ke(!0);try{const A=await lt.solveAssist({qid:re.qid,userResponse:Ve,stem:re.stem,options:re.options,syllabusCode:re.syllabusCode,syllabusTitle:re.syllabusTitle,qType:re.qType,marks:re.marks,answer:re.answer});ve(w=>({...w,[re.qid]:A}))}catch{}finally{ke(!1)}}},xt=(H,A)=>{const w=Array.isArray(X[H])?X[H]:[],j=w.includes(A)?w.filter(ae=>ae!==A):[...w,A];V(ae=>({...ae,[H]:j}))},dt=K.filter(H=>H.section==="GA"||H.sectionGroup==="GA"),Lt=K.filter(H=>H.section!=="GA"&&H.sectionGroup!=="GA"),Jt=c?`/api/papers/${encodeURIComponent(c)}/pdf?field=${encodeURIComponent(t)}#view=FitH`:"",B=(de==null?void 0:de.options)instanceof Map?Object.fromEntries(de.options.entries()):(de==null?void 0:de.options)||{};return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[a.jsxs("div",{className:"glass-card prism-edge no-print",style:{padding:"12px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[a.jsxs("span",{className:"prism-tag blue",children:[t," — ",e]}),a.jsxs("h2",{style:{margin:0,fontSize:18},children:["Papers Archive (",(n==null?void 0:n.length)||0," PDFs)"]})]}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[a.jsxs("div",{className:"prism-nav-pills",children:[a.jsxs("button",{className:`prism-pill ${d==="pdf-omr"?"active":""}`,onClick:()=>p("pdf-omr"),children:[a.jsx(k1,{size:13})," Full PDF + Confirm & Solve"]}),a.jsxs("button",{className:`prism-pill ${d==="sheet"?"active":""}`,onClick:()=>p("sheet"),children:[a.jsx(Ph,{size:13})," Parsed Sheet"]}),a.jsxs("button",{className:`prism-pill ${d==="raw"?"active":""}`,onClick:()=>p("raw"),children:[a.jsx(D1,{size:13})," .TXT"]})]}),a.jsxs("button",{className:"btn-prism-primary",style:{padding:"7px 14px",fontSize:12.5},disabled:l||!c,onClick:()=>o({field:t,mode:"past-paper",paperId:c}),children:[a.jsx(lo,{size:14})," CBT Exam"]})]})]}),a.jsx("div",{style:{display:"flex",gap:5,flexWrap:"wrap",marginTop:10,maxHeight:74,overflowY:"auto"},children:(n||[]).map(H=>a.jsx("button",{className:`prism-pill ${c===H.paperId?"active":""}`,style:{padding:"4px 10px",fontSize:11.5,border:"1px solid var(--glass-border)",background:c===H.paperId?"linear-gradient(135deg, #0071e3, #4f46e5)":"var(--glass-surface-subtle)"},onClick:()=>u(H.paperId),children:H.paperId.replace(/_/g," ")},H.paperId))})]}),d==="pdf-omr"&&a.jsxs("div",{style:{display:"flex",gap:14,alignItems:"stretch",width:"100%",height:"calc(100vh - 205px)",minHeight:560},children:[a.jsx("div",{className:"glass-card",style:{flex:1.5,minWidth:0,height:"100%",overflow:"hidden",padding:6,display:"flex",flexDirection:"column"},children:c?a.jsx("iframe",{src:Jt,title:`${c} Original PDF`,style:{width:"100%",height:"100%",border:"none",borderRadius:16,background:"#ffffff"}},`${t}_${c}`):a.jsx("div",{style:{margin:"auto"},className:"prism-muted",children:"Select a paper above to view its original PDF."})}),a.jsxs("div",{className:"glass-card prism-edge",style:{width:450,maxWidth:"46%",minWidth:340,height:"100%",overflowY:"auto",padding:15,display:"flex",flexDirection:"column",gap:11},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:11},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[a.jsx("strong",{style:{fontSize:13},children:"Live GATE Scorer & Answer Confirm"}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",style:{padding:"3px 8px",fontSize:11},onClick:()=>{const H={};for(let A=1;A<=65;A++)H[A]={...R[A],userAns:""};L(H)},children:[a.jsx(Kx,{size:11})," Reset"]})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:6,textAlign:"center"},children:[a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Tried"}),a.jsxs("div",{style:{fontSize:15,fontWeight:800},children:[Ie.attempted,"/65"]})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Correct"}),a.jsx("div",{style:{fontSize:15,fontWeight:800,color:"#10b981"},children:Ie.correct})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Wrong"}),a.jsx("div",{style:{fontSize:15,fontWeight:800,color:"#ef4444"},children:Ie.wrong})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Score"}),a.jsx("div",{style:{fontSize:15,fontWeight:800,color:"#0071e3"},children:Ie.score})]})]}),a.jsxs("div",{style:{fontSize:11,marginTop:5,display:"flex",justifyContent:"space-between"},className:"prism-muted",children:[a.jsxs("span",{children:["Accuracy: ",a.jsxs("strong",{children:[Ie.accuracy,"%"]})]}),a.jsxs("span",{children:["Official Keys Loaded: ",a.jsxs("strong",{children:[Ie.keyedCount,"/65"]})," (Max ",Ie.maxKeyedMarks,"m)"]})]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:12},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,marginBottom:8},children:[a.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"},children:[a.jsxs("span",{className:"prism-tag blue",children:["Q.",E," (",E<=10?"GA":t,")"]}),a.jsxs("span",{className:"prism-tag purple",children:[ze.qType," • ",ze.marks,"m"]}),(de==null?void 0:de.syllabusCode)&&a.jsx("span",{className:"prism-tag",children:de.syllabusCode})]}),a.jsxs("div",{style:{display:"flex",gap:5},children:[a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:E<=1,onClick:()=>N(H=>Math.max(1,H-1)),children:a.jsx(oc,{size:13})}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:E>=65,onClick:()=>N(H=>Math.min(65,H+1)),children:a.jsx(lc,{size:13})})]})]}),a.jsxs("div",{style:{fontSize:11,fontWeight:700,marginBottom:4,display:"flex",alignItems:"center",gap:5},className:"prism-muted",children:[a.jsx(Pi,{size:12,color:"#10b981"}),"Confirm Question Taken from Left PDF:"]}),a.jsx("div",{style:{fontSize:13,lineHeight:1.5,whiteSpace:"pre-wrap",maxHeight:145,overflowY:"auto",padding:"8px 10px",borderRadius:10,background:"var(--glass-surface)",border:"1px solid var(--glass-border)"},children:de!=null&&de.stem?de.stem:`Question ${E} (Scanned/diagram PDF — verify stem on the left PDF and enter your answer & key below).`})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:12},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[a.jsxs("strong",{style:{fontSize:12.5,display:"flex",alignItems:"center",gap:6},children:[a.jsx(Zr,{size:14,color:"#0071e3"}),"How It Is Solved & Verified Answer"]}),a.jsxs("button",{type:"button",className:"prism-pill",style:{padding:"2px 8px",fontSize:11},onClick:()=>z(H=>!H),children:[k?a.jsx(I1,{size:11}):a.jsx(Wx,{size:11}),k?"Hide":"Show"]})]}),k&&a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:7,fontSize:12.5},children:[a.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[ze.keyAns?a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Pi,{size:12})," Verified Answer Key: ",ze.keyAns]}):a.jsx("span",{className:"prism-tag amber",children:"No Embedded Key — Enter Manually Below"}),(de==null?void 0:de.keySource)&&a.jsx("span",{className:"prism-tag",children:de.keySource})]}),((P==null?void 0:P.solutionSteps)||[]).map((H,A)=>a.jsxs("div",{style:{padding:"6px 9px",borderRadius:8,background:"var(--glass-surface)",border:"1px solid var(--glass-border)"},children:[a.jsx("div",{style:{fontWeight:700,fontSize:11.5,color:"var(--prism-accent)"},children:H.step}),a.jsx("div",{style:{fontSize:12,marginTop:2,lineHeight:1.45},children:H.detail})]},A))]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:12,display:"flex",flexDirection:"column",gap:8},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsxs("strong",{style:{fontSize:12.5},children:["Confirm Data (",ze.qType==="NAT"?"NAT Numeric Input":"4 MCQ Options A–D","):"]}),a.jsxs("div",{style:{display:"flex",gap:4},children:[a.jsxs("select",{className:"prism-select",style:{width:"auto",padding:"3px 6px",fontSize:11},value:ze.qType,onChange:H=>We({qType:H.target.value,userAns:""}),children:[a.jsx("option",{value:"MCQ",children:"MCQ"}),a.jsx("option",{value:"MSQ",children:"MSQ"}),a.jsx("option",{value:"NAT",children:"NAT"})]}),a.jsxs("select",{className:"prism-select",style:{width:"auto",padding:"3px 6px",fontSize:11},value:ze.marks,onChange:H=>We({marks:Number(H.target.value)}),children:[a.jsx("option",{value:1,children:"1m"}),a.jsx("option",{value:2,children:"2m"})]})]})]}),ze.qType==="NAT"?a.jsx("input",{className:"prism-input",style:{padding:"8px 10px",fontSize:13},value:ze.userAns||"",onChange:H=>We({userAns:H.target.value}),placeholder:"Enter numeric value to confirm..."}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:["A","B","C","D"].map(H=>{const A=Array.isArray(ze.userAns)?ze.userAns:String(ze.userAns||"").split(/[;,]/).filter(Boolean),w=ze.qType==="MSQ"?A.includes(H):String(ze.userAns||"").toUpperCase()===H,j=String(ze.keyAns||"").toUpperCase(),ae=j&&(ze.qType==="MSQ"?j.split(/[;,]/).includes(H):j===H);let ie=w?"#0071e3":"var(--glass-border)",fe=w?"rgba(0, 113, 227, 0.16)":"var(--glass-surface)";return k&&w&&j?(ie=ae?"#10b981":"#ef4444",fe=ae?"rgba(16, 185, 129, 0.18)":"rgba(239, 68, 68, 0.18)"):k&&ae&&ze.userAns&&(ie="#10b981",fe="rgba(16, 185, 129, 0.12)"),a.jsxs("button",{type:"button",onClick:()=>ze.qType==="MSQ"?nt(H):We({userAns:w?"":H}),style:{textAlign:"left",padding:"8px 10px",borderRadius:10,border:`1.5px solid ${ie}`,background:fe,color:"var(--prism-ink)",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,fontSize:12.5},children:[a.jsxs("span",{children:[a.jsxs("strong",{children:["(",H,")"]})," ",B[H]?B[H]:`Option ${H}`]}),k&&ae&&ze.userAns&&a.jsx(Rs,{size:15,color:"#10b981"}),k&&w&&j&&!ae&&a.jsx(Gd,{size:15,color:"#ef4444"})]},H)})}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginTop:2},children:[a.jsx("span",{style:{fontSize:11,fontWeight:700,whiteSpace:"nowrap"},className:"prism-muted",children:"Official / Manual Key:"}),a.jsx("input",{className:"prism-input",style:{padding:"5px 8px",fontSize:12},value:ze.keyAns||"",onChange:H=>We({keyAns:H.target.value}),placeholder:"A/B/C/D or number..."})]}),(()=>{const H=Eg(ze);return H.status==="correct"?a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Rs,{size:13})," Q.",E," Confirmed Correct (+",H.delta,")"]}):H.status==="wrong"?a.jsxs("span",{className:"prism-tag red",children:[a.jsx(Gd,{size:13})," Q.",E," Incorrect (",Number(H.delta.toFixed(2)),")"]}):null})(),a.jsxs("button",{className:"btn-prism-primary",style:{justifyContent:"center",padding:"8px 12px",fontSize:12.5},onClick:()=>N(H=>H<65?H+1:1),children:["Confirm & Next Question (",E<65?`Q.${E+1}`:"Q.1",")"]})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,marginBottom:5},className:"prism-muted",children:"Jump to Question (1–65):"}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(8, 1fr)",gap:4},children:Array.from({length:65},(H,A)=>A+1).map(H=>{const A=Ie.statusMap[H];let w="var(--glass-surface-subtle)",j="var(--prism-ink)";return A==="correct"?(w="rgba(16, 185, 129, 0.28)",j="#10b981"):A==="wrong"?(w="rgba(239, 68, 68, 0.25)",j="#ef4444"):A==="unkeyed"&&(w="rgba(0, 113, 227, 0.22)",j="#0071e3"),a.jsx("button",{type:"button",onClick:()=>N(H),style:{padding:"4px 0",fontSize:11,fontWeight:700,borderRadius:6,border:H===E?"2px solid var(--prism-accent)":"1px solid var(--glass-border)",background:w,color:j,cursor:"pointer"},children:H},H)})})]})]})]}),d==="sheet"&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"glass-card no-print",style:{padding:14,display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[a.jsxs("div",{style:{position:"relative",minWidth:200,flex:"1 1 210px",maxWidth:300},children:[a.jsx(Qx,{size:14,style:{position:"absolute",left:12,top:12,opacity:.6}}),a.jsx("input",{className:"prism-input",style:{paddingLeft:32},value:x,onChange:H=>{f(H.target.value),U(0)},placeholder:"Search stem or syllabus topic..."})]}),a.jsxs("select",{className:"prism-select",style:{width:"auto"},value:g,onChange:H=>M(H.target.value),children:[a.jsx("option",{value:"ALL",children:"All Types"}),a.jsx("option",{value:"MCQ",children:"MCQ"}),a.jsx("option",{value:"MSQ",children:"MSQ"}),a.jsx("option",{value:"NAT",children:"NAT"})]}),a.jsxs("select",{className:"prism-select",style:{width:"auto"},value:S,onChange:H=>b(H.target.value),children:[a.jsx("option",{value:"ALL",children:"All Difficulty"}),a.jsx("option",{value:"Easy",children:"Easy"}),a.jsx("option",{value:"Medium",children:"Medium"}),a.jsx("option",{value:"Hard",children:"Hard"})]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:6,fontSize:12.5,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:y,onChange:H=>_(H.target.checked)}),"Show Out-of-Syllabus"]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>window.print(),children:[a.jsx(W1,{size:14})," Print"]})]}),C?a.jsxs("div",{className:"glass-card",style:{padding:40,textAlign:"center"},children:["Loading ",c,"..."]}):a.jsxs("div",{className:`paper-split-layout ${ye?"answer-open":""}`,children:[a.jsx("div",{className:"paper-left-pane",children:a.jsxs("div",{className:"paper-sheet-container",style:{padding:"26px 30px",maxWidth:"100%",fontSize:(i==null?void 0:i.paperFontSize)||15},children:[a.jsxs("div",{className:"paper-sheet-header",children:[a.jsxs("h2",{children:["GATE ",(_e=h==null?void 0:h.paper)==null?void 0:_e.year," — ",e," (",t,")"]}),a.jsxs("div",{className:"paper-sheet-meta",children:[a.jsxs("span",{children:["Paper: ",c]}),a.jsxs("span",{children:["Extraction: ",(Pe=h==null?void 0:h.paper)==null?void 0:Pe.extractionMethod]}),a.jsxs("span",{children:["Questions: ",K.length]})]})]}),dt.length>0&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"paper-section-banner",children:"Section A: General Aptitude (GA)"}),dt.map(H=>{const A=K.findIndex(w=>w.qid===H.qid);return a.jsx(wg,{q:H,isActive:(re==null?void 0:re.qid)===H.qid,onSelect:()=>U(A),bookmarked:Me.has(H.qid),onToggleBookmark:r,showConfidence:(i==null?void 0:i.showConfidenceBadges)!==!1},H.qid)})]}),Lt.length>0&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"paper-section-banner",children:["Section B: ",e," (",t,")"]}),Lt.map(H=>{const A=K.findIndex(w=>w.qid===H.qid);return a.jsx(wg,{q:H,isActive:(re==null?void 0:re.qid)===H.qid,onSelect:()=>U(A),bookmarked:Me.has(H.qid),onToggleBookmark:r,showConfidence:(i==null?void 0:i.showConfidenceBadges)!==!1},H.qid)})]})]})}),a.jsx("div",{className:"solver-pane glass-card prism-edge",style:{padding:20},children:re?a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8},children:[a.jsxs("span",{className:"prism-tag blue",children:["Q.",re.qNum," (",G+1,"/",K.length,")"]}),a.jsxs("div",{style:{display:"flex",gap:5},children:[a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:G<=0,onClick:()=>U(H=>H-1),children:[a.jsx(oc,{size:14})," Prev"]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:G>=K.length-1,onClick:()=>U(H=>H+1),children:["Next ",a.jsx(lc,{size:14})]})]})]}),a.jsx("div",{style:{fontSize:13.5,whiteSpace:"pre-wrap",maxHeight:160,overflowY:"auto"},children:re.stem}),re.options&&Object.keys(re.options).length>0?a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:["A","B","C","D"].map(H=>re.options[H]?a.jsxs("label",{className:"glass-subcard",style:{padding:"8px 10px",display:"flex",gap:8,cursor:"pointer"},children:[a.jsx("input",{type:re.qType==="MSQ"?"checkbox":"radio",name:`s_${re.qid}`,checked:re.qType==="MSQ"?Array.isArray(Ve)&&Ve.includes(H):Ve===H,onChange:()=>re.qType==="MSQ"?xt(re.qid,H):V(A=>({...A,[re.qid]:H}))}),a.jsxs("span",{style:{fontSize:13},children:[a.jsxs("strong",{children:["(",H,")"]})," ",re.options[H]]})]},H):null)}):a.jsx("input",{className:"prism-input",value:Ve||"",onChange:H=>V(A=>({...A,[re.qid]:H.target.value})),placeholder:"Enter NAT value..."}),a.jsx("textarea",{className:"prism-textarea",rows:2,value:$[re.qid]||"",onChange:H=>te(A=>({...A,[re.qid]:H.target.value})),placeholder:"Rough work..."}),a.jsxs("button",{className:"btn-prism-primary",style:{justifyContent:"center"},disabled:le,onClick:Ot,children:[a.jsx(V1,{size:14})," ",ye?"Hide Answer":"Show Answer & Details"]}),a.jsx("div",{className:`answer-slide-drawer ${ye?"open":""}`,children:je&&a.jsxs("div",{className:"glass-subcard",style:{padding:12,fontSize:13},children:[je.officialAnswer&&a.jsxs("div",{style:{marginBottom:6},children:[a.jsx("strong",{children:"Key:"})," ",je.officialAnswer]}),a.jsx("div",{style:{whiteSpace:"pre-wrap"},children:je.explanation})]})})]}):a.jsx("div",{style:{padding:20,textAlign:"center"},className:"prism-muted",children:"No parsed text questions available. Use Original PDF + Confirm & Solve view."})})]})]}),d==="raw"&&a.jsxs("div",{className:"glass-card",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:12,flexWrap:"wrap",gap:8},children:[a.jsxs("strong",{children:["Extracted Plain Text: data/extracted_fields/",t,"/",c,".txt"]}),a.jsxs("span",{className:"prism-tag",children:["Method: ",(ce=h==null?void 0:h.paper)==null?void 0:ce.extractionMethod," • ",(Re=(Xe=h==null?void 0:h.paper)==null?void 0:Xe.textChars)==null?void 0:Re.toLocaleString()," chars"]})]}),a.jsx("pre",{className:"paper-raw-text",children:(h==null?void 0:h.rawText)||"No extracted text available."})]})]})}function wg({q:t,isActive:e,onSelect:n,bookmarked:i,onToggleBookmark:s,showConfidence:r=!0}){const o=t.options||{};return a.jsxs("div",{className:`paper-question-block ${e?"active-q":""}`,style:{cursor:"pointer"},onClick:n,children:[a.jsxs("div",{className:"paper-q-header",children:[a.jsxs("span",{className:"paper-q-num",children:["Q.",t.qNum," ",a.jsxs("span",{style:{fontWeight:500,fontSize:12,opacity:.75},children:["(",t.qType," • ",t.marks,"m)"]})]}),a.jsxs("div",{className:"paper-q-badges",children:[t.answer&&a.jsxs("span",{className:"paper-q-badge",style:{background:"#dcfce7",color:"#166534",borderColor:"#86efac"},children:["Key: ",t.answer]}),r&&a.jsxs("span",{className:"paper-q-badge syl",children:[a.jsx(Zr,{size:10,style:{marginRight:3,verticalAlign:"middle"}}),t.syllabusCode," (",Math.round((t.mlConfidence||0)*100),"%)"]}),a.jsxs("button",{className:"paper-q-badge no-print",style:{cursor:"pointer",background:i?"#fef3c7":void 0,color:i?"#b45309":void 0},onClick:l=>{l.stopPropagation(),s&&s(t)},children:[a.jsx(Hx,{size:10,style:{verticalAlign:"middle",marginRight:2}}),i?"Saved":"Save"]})]})]}),a.jsx("div",{className:"paper-q-stem",children:t.stem}),Object.keys(o).length>0&&a.jsx("div",{className:"paper-options-grid",children:["A","B","C","D"].map(l=>o[l]?a.jsxs("div",{className:"paper-option-item",children:[a.jsxs("span",{className:"paper-option-label",children:["(",l,")"]}),a.jsx("span",{children:o[l]})]},l):null)})]})}function Db({blueprint:t=[]}){const[e,n]=Y.useState(11),[i,s]=Y.useState(48),[r,o]=Y.useState(null),l=e+i,c=Math.min(1e3,Math.max(120,Math.round(350+(l-28.5)/(76-28.5)*550)));let u="Below Qualifying Cutoff (~28.5 Marks)",h="Focus on PYQ Drilling & Conceptual Clarity",m="#ef4444";l>=74?(u="AIR 1 – 80",h="IISc Bengaluru / IIT Bombay / IIT Madras (Top CS)",m="#10b981"):l>=62?(u="AIR 80 – 350",h="Old IITs (IIT Delhi, Kanpur, Kharagpur, Roorkee)",m="#0071e3"):l>=50?(u="AIR 350 – 1,200",h="IIT Hyderabad, Guwahati, BHU, Top NITs",m="#6366f1"):l>=38?(u="AIR 1,200 – 4,500",h="NIT Trichy, Surathkal, Warangal / New IITs / IIITs",m="#0ea5e9"):l>=28.5&&(u="AIR 4,500 – 16,000 (GATE Qualified)",h="State Govt / NITs / PSU Shortlists (with higher score)",m="#f59e0b");const d=Math.max(14,...t.map(p=>Math.max(p.officialTargetMarks||0,p.mlPredicted2027Marks||0)));return a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12,flexWrap:"wrap",gap:8},children:[a.jsxs("h3",{style:{margin:0,display:"flex",alignItems:"center",gap:8,fontSize:17},children:[a.jsx(R1,{size:18,color:"#0071e3"}),"GATE 2027 Weightage: Target vs ML Forecast"]}),a.jsxs("div",{style:{display:"flex",gap:10,fontSize:11.5},children:[a.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[a.jsx("span",{style:{width:10,height:10,borderRadius:3,background:"rgba(148,163,184,0.6)",display:"inline-block"}}),"Official"]}),a.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[a.jsx("span",{style:{width:10,height:10,borderRadius:3,background:"#0071e3",display:"inline-block"}}),"ML 2027"]})]})]}),a.jsx("div",{style:{width:"100%",overflowX:"auto"},children:a.jsxs("svg",{viewBox:"0 0 640 245",style:{width:"100%",height:"auto",minWidth:440},children:[[0,5,10,15].map(p=>{const y=200-p/d*170;return a.jsxs("g",{children:[a.jsx("line",{x1:"32",y1:y,x2:"625",y2:y,stroke:"rgba(148,163,184,0.25)",strokeDasharray:"3,3"}),a.jsxs("text",{x:"24",y:y+4,fontSize:"10",fill:"currentColor",opacity:"0.6",textAnchor:"end",children:[p,"m"]})]},p)}),t.map((p,y)=>{const _=42+y*41.5,x=(p.officialTargetMarks||0)/d*170,f=(p.mlPredicted2027Marks||0)/d*170,g=r===p.code;return a.jsxs("g",{onMouseEnter:()=>o(p.code),onMouseLeave:()=>o(null),style:{cursor:"pointer"},children:[a.jsx("rect",{x:_,y:200-x,width:"13",height:Math.max(2,x),rx:"3",fill:"rgba(148,163,184,0.55)"}),a.jsx("rect",{x:_+15,y:200-f,width:"13",height:Math.max(2,f),rx:"3",fill:g?"#6366f1":"#0071e3"}),a.jsx("text",{x:_+14,y:"218",fontSize:"9.5",fontWeight:g?"700":"500",fill:"currentColor",opacity:g?"1":"0.75",textAnchor:"middle",children:p.code})]},p.code)})]})}),a.jsx("div",{style:{fontSize:12.5,minHeight:20},className:"prism-muted",children:r?(()=>{const p=t.find(y=>y.code===r);return p?`${p.code} (${p.title}): Official ~${p.officialTargetMarks}m | ML 2027 Forecast: ${p.mlPredicted2027Marks}m (${p.historicalQuestions} PYQs)`:""})():"Hover any bar to compare official syllabus target vs ML 25-year Ridge forecast."})]}),a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 12px",display:"flex",alignItems:"center",gap:8,fontSize:17},children:[a.jsx(Y1,{size:18,color:"#6366f1"}),"GATE 2027 Score & AIR Rank Predictor"]}),a.jsx("p",{style:{margin:"0 0 16px",fontSize:13},className:"prism-muted",children:"Simulate your target GA + CS marks to estimate your normalized GATE Score (/1000) and All-India Rank admission tier."}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:14},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:4},children:[a.jsx("span",{children:"General Aptitude (GA) Target"}),a.jsxs("strong",{children:[e," / 15 Marks"]})]}),a.jsx("input",{type:"range",min:"0",max:"15",step:"0.5",value:e,onChange:p=>n(Number(p.target.value)),style:{width:"100%",accentColor:"#0071e3"}})]}),a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:4},children:[a.jsx("span",{children:"CS Core + Engg. Math Target"}),a.jsxs("strong",{children:[i," / 85 Marks"]})]}),a.jsx("input",{type:"range",min:"0",max:"85",step:"0.5",value:i,onChange:p=>s(Number(p.target.value)),style:{width:"100%",accentColor:"#6366f1"}})]})]}),a.jsxs("div",{className:"glass-subcard",style:{marginTop:18,padding:16,display:"flex",flexDirection:"column",gap:8},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8},children:[a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Projected Raw Marks"}),a.jsxs("div",{style:{fontSize:26,fontWeight:800,color:m},children:[l.toFixed(1)," ",a.jsx("span",{style:{fontSize:14,opacity:.7},children:"/ 100"})]})]}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Est. GATE Score"}),a.jsxs("div",{style:{fontSize:26,fontWeight:800},children:[c," ",a.jsx("span",{style:{fontSize:13,opacity:.7},children:"/ 1000"})]})]})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginTop:4},children:[a.jsx(jx,{size:16,color:m}),a.jsx("strong",{style:{fontSize:14,color:m},children:u})]}),a.jsxs("div",{style:{fontSize:12.5},className:"prism-muted",children:[a.jsx(tS,{size:13,style:{verticalAlign:"middle",marginRight:5}}),h]})]})]})]})}function kb({activeField:t="CS",fieldName:e="Computer Science & IT",mlMetrics:n,verificationReport:i,onRetrained:s}){var C,v,E,N,R,L,k,z,P,I,G;const[r,o]=Y.useState("Consider a 4-way set-associative cache of size 64 KB with 64-byte blocks and 32-bit physical addresses. Find the number of tag bits."),[l,c]=Y.useState(null),[u,h]=Y.useState(!1),[m,d]=Y.useState(!1),p=async()=>{if(r.trim()){h(!0);try{const U=await lt.classifyQuestion(r);c(U)}catch(U){c({error:U.message})}finally{h(!1)}}},y=async()=>{d(!0);try{await lt.retrainMl(),await s()}finally{d(!1)}},_=n==null?void 0:n.evaluation,x=n==null?void 0:n.split40_60,f=n==null?void 0:n.marksModel,g=n==null?void 0:n.trainingStats,M=(n==null?void 0:n.classes)||[],S=(_==null?void 0:_.confusionMatrix)||[],b=Math.max(1,...S.flat());return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsxs("div",{className:"glass-card prism-edge",style:{padding:26},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:14},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag purple",children:[a.jsx(jd,{size:14})," Trained on 25 Years of GATE CS PDFs (Converted to Text)"]}),a.jsxs("h1",{style:{margin:"10px 0 6px",fontSize:25},children:["[",t,"] ",e," — ML Prediction Suite & Pattern Analyzer"]}),(n==null?void 0:n.pattern)&&a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:8},children:[a.jsxs("span",{className:"prism-tag blue",children:["Exam Pattern: ",n.pattern.gaQuestionsPerPaper," GA + ",n.pattern.coreQuestionsPerPaper," Core = 100 Marks"]}),a.jsxs("span",{className:"prism-tag green",children:["MCQ: ",n.pattern.mcqPct,"%"]}),a.jsxs("span",{className:"prism-tag purple",children:["NAT: ",n.pattern.natPct,"%"]}),a.jsxs("span",{className:"prism-tag amber",children:["MSQ: ",n.pattern.msqPct,"%"]}),(n==null?void 0:n.branchClassifier)&&a.jsxs("span",{className:"prism-tag",children:["35-Field Branch Classifier CV: ",(n.branchClassifier.accuracy*100).toFixed(1),"%"]})]}),a.jsxs("p",{style:{margin:0,fontSize:13.5,maxWidth:820},className:"prism-muted",children:[a.jsx("strong",{children:"Architecture:"})," ",(n==null?void 0:n.architecture)||"TF-IDF + Balanced-NB + Class-Weighted LogReg + CosineCentroid + Ridge Trend"]})]}),a.jsxs("button",{className:"btn-prism-glass",disabled:m,onClick:y,children:[a.jsx(Yx,{size:15}),m?"Retraining on Corpus...":"Retrain All 3 ML Models"]})]}),a.jsxs("div",{className:"prism-grid-4",style:{marginTop:18},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Model 1: Topic CV Accuracy"}),a.jsx("div",{style:{fontSize:28,fontWeight:800,color:"#0071e3"},children:_?`${(_.accuracy*100).toFixed(2)}%`:"—"}),a.jsxs("div",{style:{fontSize:12,color:"#10b981",fontWeight:600},children:["Macro-F1: ",_?`${(_.macroF1*100).toFixed(2)}%`:"—"]}),x&&a.jsxs("div",{style:{fontSize:11.5,marginTop:4,color:"#38bdf8",fontWeight:600},children:["40/60 Split Acc: ",(x.accuracy*100).toFixed(2),"% (",x.trainSamples,"tr / ",x.testSamples,"te)"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Model 2: Marks (1m vs 2m) CV"}),a.jsx("div",{style:{fontSize:28,fontWeight:800,color:"#6366f1"},children:f!=null&&f.cvAccuracy?`${(f.cvAccuracy*100).toFixed(2)}%`:"—"}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:["Trained on ",(f==null?void 0:f.samples)??0," digital Qs"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Training Corpus"}),a.jsx("div",{style:{fontSize:28,fontWeight:800},children:(g==null?void 0:g.totalCorpusQuestions)??"—"}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(g==null?void 0:g.highConfidenceTrainingSamples)??0," labeled + ",(g==null?void 0:g.syllabusAnchorSamples)??0," anchors"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"TF-IDF Vocabulary"}),a.jsx("div",{style:{fontSize:28,fontWeight:800},children:((C=g==null?void 0:g.vocabSize)==null?void 0:C.toLocaleString())??"—"}),a.jsxs("div",{style:{fontSize:12,color:"#ef4444",fontWeight:600},children:[(g==null?void 0:g.outOfSyllabusFiltered)??0," out-of-syllabus rejected"]})]})]})]}),a.jsx(Db,{blueprint:(n==null?void 0:n.blueprint2027)||[]}),i&&a.jsxs("div",{className:"glass-card prism-edge",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 8px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(Pi,{size:18,color:"#10b981"}),"3-Pass Answer Key & ML Prediction Audit (",i.totalKeyedQuestions," Keyed Questions / ",i.keyedPapersCount," Papers)"]}),a.jsxs("div",{className:"prism-grid-3",style:{marginTop:12},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Pass 1: Key & Marking Integrity"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800,color:"#10b981",marginTop:4},children:[(v=i.pass1_keyAndMarkingIntegrity)==null?void 0:v.ratePct,"%"]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(E=i.pass1_keyAndMarkingIntegrity)==null?void 0:E.passed," / ",(N=i.pass1_keyAndMarkingIntegrity)==null?void 0:N.total," verified"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Pass 2: MCQ Option Alignment"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800,color:"#0071e3",marginTop:4},children:[(R=i.pass2_optionAndPaperAlignment)==null?void 0:R.ratePct,"%"]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(L=i.pass2_optionAndPaperAlignment)==null?void 0:L.passed," / ",(k=i.pass2_optionAndPaperAlignment)==null?void 0:k.total," options matched"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Pass 3: ML Syllabus Consistency"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800,color:"#6366f1",marginTop:4},children:[(z=i.pass3_mlSyllabusAlignment)==null?void 0:z.ratePct,"%"]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(P=i.pass3_mlSyllabusAlignment)==null?void 0:P.passed," / ",(I=i.pass3_mlSyllabusAlignment)==null?void 0:I.total," aligned"]})]})]})]}),((G=n==null?void 0:n.algorithmBenchmarks)==null?void 0:G.length)>0&&a.jsxs("div",{className:"glass-card prism-edge",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 6px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(jd,{size:18,color:"#6366f1"}),"Multi-Algorithm 5-Fold Cross-Validation Leaderboard (",t,")"]}),a.jsx("p",{style:{margin:"0 0 12px",fontSize:13},className:"prism-muted",children:"Long-run benchmark comparing 5 distinct ML architectures + Stacked Meta-Ensemble on the same stratified folds."}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Rank"}),a.jsx("th",{children:"ML Algorithm"}),a.jsx("th",{children:"5-Fold CV Accuracy"}),a.jsx("th",{children:"Macro-F1 Score"}),a.jsx("th",{children:"Training Time"})]})}),a.jsx("tbody",{children:n.algorithmBenchmarks.map((U,X)=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsxs("strong",{children:["#",X+1]})}),a.jsxs("td",{children:[a.jsx("strong",{children:U.algorithm}),X===0&&a.jsx("span",{className:"prism-tag green",style:{marginLeft:8},children:"Best"})]}),a.jsx("td",{children:a.jsxs("strong",{children:[(U.accuracy*100).toFixed(2),"%"]})}),a.jsxs("td",{children:[(U.macroF1*100).toFixed(2),"%"]}),a.jsxs("td",{children:[U.cvSeconds,"s"]})]},U.algorithm))})]})})]}),a.jsxs("div",{className:"glass-card prism-edge",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8},children:[a.jsx(Zr,{size:18,color:"#0071e3"}),a.jsx("h2",{style:{margin:0,fontSize:20},children:"Live GATE 2027 Syllabus Boundary, Topic & Marks Predictor"})]}),a.jsx("p",{style:{margin:"0 0 12px",fontSize:13.5},className:"prism-muted",children:"Paste any question below to predict its GATE 2027 syllabus section, expected marks tier (1m vs 2m), and verify whether it passes the strict Out-of-Syllabus Gate."}),a.jsx("textarea",{className:"prism-textarea",rows:3,value:r,onChange:U=>o(U.target.value)}),a.jsxs("div",{style:{display:"flex",gap:10,marginTop:10,flexWrap:"wrap"},children:[a.jsxs("button",{className:"btn-prism-primary",disabled:u,onClick:p,children:[a.jsx(Nh,{size:16}),u?"Predicting...":"Predict Topic, Marks & Syllabus Gate"]}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o("Compute the cyclomatic complexity of a control flow graph in software engineering testing using COCOMO."),children:"Test Out-of-Syllabus Example"}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o("Find the conflict serializability precedence graph and B+ tree order for a relational database transaction."),children:"Test DBMS Example"})]}),l&&!l.error&&a.jsxs("div",{className:"glass-subcard",style:{marginTop:16,padding:18,borderColor:l.inSyllabus?"rgba(16,185,129,0.45)":"rgba(239,68,68,0.45)"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[l.inSyllabus?a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Pi,{size:14})," IN GATE 2027 SYLLABUS"]}):a.jsxs("span",{className:"prism-tag red",children:[a.jsx(Lh,{size:14})," OUT OF GATE 2027 SYLLABUS — BLOCKED"]}),a.jsxs("strong",{style:{fontSize:16},children:[l.predictedCode,": ",l.predictedTitle]}),a.jsxs("span",{className:"prism-tag blue",children:["Confidence: ",(l.confidence*100).toFixed(1),"%"]}),l.predictedMarks&&a.jsxs("span",{className:"prism-tag amber",children:[a.jsx(F1,{size:13})," Est. ",l.predictedMarks,"-Mark Tier"]})]}),l.outOfSyllabusReason&&a.jsxs("div",{style:{marginTop:8,color:"#ef4444",fontSize:13.5,fontWeight:600},children:["Boundary Gate Reason: ",l.outOfSyllabusReason]}),a.jsx("div",{style:{display:"flex",gap:10,marginTop:10,flexWrap:"wrap"},children:(l.top3||[]).map(U=>a.jsxs("span",{className:"prism-tag",children:[U.code," (",U.title,"): ",(U.probability*100).toFixed(1),"%"]},U.code))})]})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 12px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(Bx,{size:18,color:"#0071e3"}),"GATE 2027 Predicted Blueprint (Ridge Trend)"]}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Section"}),a.jsx("th",{children:"Hist Qs"}),a.jsx("th",{children:"Recent (22–26)"}),a.jsx("th",{children:"ML 2027 Marks"})]})}),a.jsx("tbody",{children:((n==null?void 0:n.blueprint2027)||[]).map(U=>a.jsxs("tr",{children:[a.jsxs("td",{children:[a.jsx("strong",{children:U.code})," ",U.title]}),a.jsx("td",{children:U.historicalQuestions}),a.jsxs("td",{children:[U.recent2022_2026Marks,"m"]}),a.jsx("td",{children:a.jsxs("span",{className:"prism-tag purple",children:[U.mlPredicted2027Marks,"m"]})})]},U.code))})]})})]}),a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 12px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(Rs,{size:18,color:"#10b981"}),"Per-Section Precision / Recall / F1 (5-Fold CV)"]}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Class"}),a.jsx("th",{children:"Support"}),a.jsx("th",{children:"Precision"}),a.jsx("th",{children:"Recall"}),a.jsx("th",{children:"F1"})]})}),a.jsx("tbody",{children:((_==null?void 0:_.perClass)||[]).map(U=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsx("strong",{children:U.code})}),a.jsx("td",{children:U.support}),a.jsxs("td",{children:[(U.precision*100).toFixed(1),"%"]}),a.jsxs("td",{children:[(U.recall*100).toFixed(1),"%"]}),a.jsx("td",{children:a.jsxs("strong",{children:[(U.f1*100).toFixed(1),"%"]})})]},U.code))})]})})]})]}),S.length>0&&a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsx("h3",{style:{margin:"0 0 12px"},children:"14 × 14 Syllabus Confusion Matrix (Out-of-Fold CV)"}),a.jsx("div",{style:{overflowX:"auto"},children:a.jsxs("table",{style:{borderCollapse:"collapse",fontSize:11.5,width:"100%"},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{style:{padding:6,textAlign:"left"},children:"True \\ Pred"}),M.map(U=>a.jsx("th",{style:{padding:6,textAlign:"center"},children:U},U))]})}),a.jsx("tbody",{children:S.map((U,X)=>a.jsxs("tr",{children:[a.jsx("td",{style:{padding:6,fontWeight:700},children:M[X]}),U.map((V,$)=>{const te=V/b,pe=X===$,Fe=pe?`rgba(16, 185, 129, ${.14+te*.72})`:V>0?`rgba(239, 68, 68, ${.14+te*.52})`:"transparent";return a.jsx("td",{style:{padding:6,textAlign:"center",background:Fe,border:"1px solid rgba(148,163,184,0.22)",fontWeight:pe?700:400},children:V},$)})]},M[X]))})]})})]})]})}const Ub=[{code:"CS-1",title:"Discrete Math & Probability",formulas:["Euler Planar Formula: V - E + F = 2 (connected planar graph); E <= 3V - 6","Bayes Theorem: P(A|B) = P(B|A)P(A) / P(B); Variance Var(X) = E[X²] - (E[X])²","Poisson: P(X=k) = (e^-λ λ^k)/k!, Mean = Var = λ; Exponential Mean = 1/λ","Eigenvalues of f(A): f(λ); det(A) = Π λ_i; trace(A) = Σ λ_i"]},{code:"CS-2",title:"Digital Logic & IEEE 754",formulas:["n-bit 2's Complement Range: -2^(n-1) to +(2^(n-1) - 1)","Boolean: A + A'B = A + B; (A+B)(A+C) = A + BC; De Morgan: (AB)' = A' + B'","IEEE-754 Single (32-bit): 1 Sign + 8 Exp (bias 127) + 23 Mantissa: (-1)^S × 1.M × 2^(E-127)","Mod-N Ripple Counter needs ceil(log2(N)) flip-flops"]},{code:"CS-3",title:"COA: Cache & Pipelining",formulas:["Address = [Tag | Index | Block Offset]; Offset = log2(Block Size), Index = log2(#Sets)","k-stage Pipeline Speedup S = (k · n) / (k + n - 1) -> k as n -> ∞","Effective CPI = Base CPI + Stall Cycles/Inst; AMAT = Hit Time + Miss Rate × Miss Penalty","DMA Cycle Stealing vs Burst Mode: Data transfer rate = Bus Width / Bus Cycle"]},{code:"CS-4 / CS-5",title:"DS, Algorithms & Recurrences",formulas:["Master Theorem: T(n) = aT(n/b) + Θ(n^d): compare log_b(a) vs d","Binary Tree: Leaf nodes n0 = n2 + 1; Max nodes at height h = 2^(h+1) - 1","Sorting Worst Case: Merge/Heap = Θ(n log n); Quick/Insertion = Θ(n²)","Dijkstra (Min-Heap): O((V+E) log V); Bellman-Ford: O(VE); Floyd-Warshall: O(V³)"]},{code:"CS-6 / CS-7",title:"TOC & Compiler Design",formulas:["Closure: Regular closed under Union, Concat, Kleene*, Complement, Intersection, Reversal","CFL NOT closed under Intersection and Complement (DCFL closed under Complement)","Parser Power: LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)","LL(1) requires no Left Recursion, Left Factored, disjoint FIRST/FOLLOW sets"]},{code:"CS-8",title:"Operating Systems",formulas:["Turnaround = Completion - Arrival; Waiting = Turnaround - Burst","Effective Memory Access Time (TLB): EMAT = α(t_TLB + t_mem) + (1-α)(t_TLB + 2·t_mem)","Page Fault EMAT = (1-p)·t_mem + p·t_pagefault; Multi-level page table reduces memory","Deadlock Avoidance (Banker's): Safe sequence exists => No deadlock"]},{code:"CS-9",title:"Databases & Transactions",formulas:["BCNF: For every X -> Y (non-trivial), X must be a Superkey","3NF: X -> Y either X is Superkey OR Y is a Prime Attribute","Conflict Serializability: Precedence graph must be acyclic (DAG)","B+ Tree Order p: Max pointers = p, Max keys = p-1; Leaf has data pointers + next pointer"]},{code:"CS-10",title:"Computer Networks",formulas:["Transmission Delay Tt = L / BW; Propagation Delay Tp = d / v; Efficiency (Stop&Wait) = 1 / (1 + 2a), a = Tp/Tt","Go-Back-N max window = 2^k - 1; Selective Repeat max window = 2^(k-1)","IPv4 Fragmentation: Fragment Offset is in units of 8 bytes; Payload must be multiple of 8","TCP Throughput <= W_max / RTT; Slow Start doubles cwnd per RTT until ssthresh"]}],Ca=[{id:"BLZ-1",code:"CS-3",stem:"A direct-mapped cache has 256 KB capacity with 64-byte block size. For a 32-bit physical address, how many bits are used for the TAG?",options:{A:"14",B:"16",C:"18",D:"12"},ans:"A",exp:"256 KB / 64 B = 4096 blocks => Index = 12 bits. Offset = log2(64) = 6 bits. Tag = 32 - 12 - 6 = 14 bits."},{id:"BLZ-2",code:"CS-8",stem:"If TLB hit ratio is 90%, TLB access time is 10 ns, and main memory access time is 100 ns (single-level paging), what is the Effective Memory Access Time (ns)?",options:{A:"110 ns",B:"120 ns",C:"130 ns",D:"140 ns"},ans:"B",exp:"EMAT = 0.9*(10 + 100) + 0.1*(10 + 200) = 99 + 21 = 120 ns."},{id:"BLZ-3",code:"CS-9",stem:"Which normal form eliminates all partial functional dependencies of non-prime attributes on candidate keys, while still permitting transitive dependencies?",options:{A:"1NF",B:"2NF",C:"3NF",D:"BCNF"},ans:"B",exp:"2NF eliminates partial dependencies; 3NF eliminates transitive dependencies."},{id:"BLZ-4",code:"CS-10",stem:"In Selective Repeat ARQ with 4-bit sequence numbers, what is the maximum sender window size?",options:{A:"15",B:"16",C:"8",D:"7"},ans:"C",exp:"Selective Repeat max window = 2^(k-1) = 2^(4-1) = 8."},{id:"BLZ-5",code:"GA-3",stem:"In a knock-out tournament with 128 players and no ties, how many total matches are needed to determine the champion?",options:{A:"128",B:"127",C:"64",D:"63"},ans:"B",exp:"Each match eliminates 1 player; 127 eliminations require 127 matches."}];function Fb({bookmarks:t=[],onRemoveBookmark:e,onClearBookmarks:n}){const[i,s]=Y.useState("formulas"),[r,o]=Y.useState(0),[l,c]=Y.useState({}),u=Ca[r],h=l[u.id],m=Ca.filter(d=>l[d.id]===d.ans).length;return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsx("div",{className:"glass-card prism-edge",style:{padding:24},children:a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag purple",children:[a.jsx(Ih,{size:14})," High-Yield Revision Suite"]}),a.jsx("h1",{style:{margin:"8px 0 4px",fontSize:25},children:"Formula Vault, 5-Min Quick Blitz & Saved Bookmarks"}),a.jsx("p",{style:{margin:0,fontSize:13.5},className:"prism-muted",children:"Rapidly revise GATE 2027 formulas, drill 60-second conceptual questions, and review your bookmarked PYQs."})]}),a.jsxs("div",{className:"prism-nav-pills",children:[a.jsxs("button",{className:`prism-pill ${i==="formulas"?"active":""}`,onClick:()=>s("formulas"),children:[a.jsx(b1,{size:14})," Formula Vault (8)"]}),a.jsxs("button",{className:`prism-pill ${i==="blitz"?"active":""}`,onClick:()=>s("blitz"),children:[a.jsx(U1,{size:14})," Quick Blitz (5 Qs)"]}),a.jsxs("button",{className:`prism-pill ${i==="bookmarks"?"active":""}`,onClick:()=>s("bookmarks"),children:[a.jsx(Hx,{size:14})," Bookmarks (",t.length,")"]})]})]})}),i==="formulas"&&a.jsx("div",{className:"prism-grid-2",children:Ub.map(d=>a.jsxs("div",{className:"glass-card glass-card-hover",style:{padding:20},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:10},children:[a.jsx("span",{className:"prism-tag blue",children:d.code}),a.jsx("h3",{style:{margin:0,fontSize:17},children:d.title})]}),a.jsx("ul",{style:{margin:0,paddingLeft:18,display:"flex",flexDirection:"column",gap:8,fontSize:13.5,lineHeight:1.5},children:d.formulas.map((p,y)=>a.jsx("li",{children:p},y))})]},d.code))}),i==="blitz"&&a.jsxs("div",{className:"glass-card prism-edge",style:{padding:26,maxWidth:820,margin:"0 auto",width:"100%"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[a.jsxs("span",{className:"prism-tag blue",children:["Question ",r+1," / ",Ca.length]}),a.jsx("span",{className:"prism-tag purple",children:u.code})]}),a.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center"},children:[a.jsxs("span",{className:"prism-tag green",children:["Score: ",m," / ",Ca.length]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>{c({}),o(0)},children:[a.jsx(Kx,{size:13})," Reset"]})]})]}),a.jsx("p",{style:{fontSize:16,fontWeight:600,lineHeight:1.55,margin:"0 0 16px"},children:u.stem}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:["A","B","C","D"].map(d=>{const p=h===d,y=u.ans===d;let _="var(--glass-surface-subtle)",x="var(--glass-border)";return h&&(y?(_="rgba(16, 185, 129, 0.18)",x="#10b981"):p&&(_="rgba(239, 68, 68, 0.18)",x="#ef4444")),a.jsxs("button",{onClick:()=>c(f=>({...f,[u.id]:d})),style:{textAlign:"left",padding:"12px 16px",borderRadius:14,border:`1.5px solid ${x}`,background:_,color:"var(--prism-ink)",fontSize:14.5,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsxs("span",{children:[a.jsxs("strong",{children:["(",d,")"]})," ",u.options[d]]}),h&&y&&a.jsx(Rs,{size:18,color:"#10b981"}),h&&p&&!y&&a.jsx(Gd,{size:18,color:"#ef4444"})]},d)})}),h&&a.jsxs("div",{className:"glass-subcard",style:{marginTop:16,padding:14,fontSize:13.5},children:[a.jsx("strong",{children:"Explanation:"})," ",u.exp]}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginTop:18},children:[a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:r===0,onClick:()=>o(d=>d-1),children:"Previous"}),a.jsx("button",{className:"btn-prism-primary",style:{padding:"7px 16px",fontSize:13},disabled:r===Ca.length-1,onClick:()=>o(d=>d+1),children:"Next Question"})]})]}),i==="bookmarks"&&a.jsxs("div",{className:"glass-card",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("h3",{style:{margin:0},children:["Saved Revision Bookmarks (",t.length,")"]}),t.length>0&&a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:n,children:[a.jsx(eS,{size:13})," Clear All"]})]}),t.length===0?a.jsxs("p",{className:"prism-muted",children:["No questions bookmarked yet. Open the ",a.jsx("strong",{children:"25-Year Papers"})," tab and click the Bookmark icon on any tricky question to save it here for final revision."]}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:t.map(d=>a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:10,marginBottom:6},children:[a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[a.jsxs("span",{className:"prism-tag blue",children:[d.paperId," Q.",d.qNum]}),a.jsxs("span",{className:"prism-tag purple",children:[d.syllabusCode,": ",d.syllabusTitle]})]}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>e(d.qid),children:"Remove"})]}),a.jsx("div",{style:{fontSize:14,whiteSpace:"pre-wrap"},children:d.stem})]},d.qid))})]})]})}function ml(t){const e=Math.max(0,Math.floor(t||0)),n=Math.floor(e/3600),i=Math.floor(e%3600/60),s=e%60;return n>0?`${n}h ${i}m ${s}s`:i>0?`${i}m ${s}s`:`${s}s`}function Ob(t){const e=Math.max(0,Math.floor(t||0)),n=Math.floor(e/3600),i=Math.floor(e%3600/60);return n>0?`${n}h ${i}m`:i>0?`${i}m`:e>0?`${e}s`:""}function Tg(t){return t?new Date(t).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"—"}function zb({calendarData:t,sessionStartTime:e,elapsedSeconds:n,activeField:i,onRefresh:s}){var S;const[r,o]=Y.useState(()=>new Date),[l,c]=Y.useState(()=>{const b=new Date;return`${b.getFullYear()}-${String(b.getMonth()+1).padStart(2,"0")}-${String(b.getDate()).padStart(2,"0")}`}),[u,h]=Y.useState(()=>new Date);Y.useEffect(()=>{const b=setInterval(()=>h(new Date),1e3);return()=>clearInterval(b)},[]),Y.useEffect(()=>{s&&s()},[]);const m=Y.useMemo(()=>{const b=new Map;for(const C of(t==null?void 0:t.days)||[])b.set(C.dateKey,C);return b},[t]),d=r.getFullYear(),p=r.getMonth(),y=r.toLocaleDateString([],{month:"long",year:"numeric"}),_=new Date(d,p,1).getDay(),x=new Date(d,p+1,0).getDate(),f=Y.useMemo(()=>((t==null?void 0:t.days)||[]).reduce((b,C)=>b+(C.totalSeconds||0),0),[t]),g=m.get(l),M=[];for(let b=0;b<_;b++)M.push(null);for(let b=1;b<=x;b++)M.push(b);return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsxs("div",{className:"glass-card prism-edge",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:14},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag blue",children:[a.jsx(Rh,{size:14})," Live App Clock & Study Time Tracker"]}),a.jsx("h1",{style:{margin:"8px 0 4px",fontSize:25},children:"Study Calendar & Session Activity Log"}),a.jsx("p",{style:{margin:0,fontSize:13.5},className:"prism-muted",children:"Automatically logs when you start and close the app, writing daily study time into your persistent calendar."})]}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Current Wall Clock"}),a.jsx("div",{style:{fontSize:24,fontWeight:800,fontFamily:"monospace"},children:u.toLocaleTimeString()})]})]}),a.jsxs("div",{className:"prism-grid-4",style:{marginTop:18},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"App Started At"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,color:"#0071e3",marginTop:4},children:e?e.toLocaleTimeString():"—"}),a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:e?e.toLocaleDateString():""})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Current Session Time"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,color:"#10b981",fontFamily:"monospace",marginTop:4},children:ml(n)}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["Active Field: ",i]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Total Logged Study Time"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,color:"#6366f1",marginTop:4},children:ml(f)}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["Across ",((t==null?void 0:t.days)||[]).length," active day(s)"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Recorded Sessions"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,marginTop:4},children:((t==null?void 0:t.recentSessions)||[]).length}),a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Auto-saved on close"})]})]})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("h3",{style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[a.jsx(Ch,{size:18,color:"#0071e3"})," ",y]}),a.jsxs("div",{style:{display:"flex",gap:6},children:[a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o(new Date(d,p-1,1)),children:a.jsx(oc,{size:14})}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o(new Date),children:"Today"}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o(new Date(d,p+1,1)),children:a.jsx(lc,{size:14})})]})]}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(7, 1fr)",gap:6,textAlign:"center",fontSize:11.5,fontWeight:700,marginBottom:6},className:"prism-muted",children:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(b=>a.jsx("div",{children:b},b))}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(7, 1fr)",gap:6},children:M.map((b,C)=>{if(!b)return a.jsx("div",{},`empty-${C}`);const v=`${d}-${String(p+1).padStart(2,"0")}-${String(b).padStart(2,"0")}`,E=m.get(v),N=(E==null?void 0:E.totalSeconds)||0,R=l===v,L=Math.min(.45,N/7200);return a.jsxs("button",{onClick:()=>c(v),style:{minHeight:56,padding:6,borderRadius:12,border:R?"2px solid var(--prism-accent)":"1px solid var(--glass-border)",background:N>0?`rgba(16, 185, 129, ${.12+L})`:"var(--glass-surface-subtle)",color:"var(--prism-ink)",cursor:"pointer",display:"flex",flexDirection:"column",justifyContent:"space-between",alignItems:"flex-start"},children:[a.jsx("span",{style:{fontSize:12.5,fontWeight:700},children:b}),N>0&&a.jsx("span",{style:{fontSize:10.5,fontWeight:700,color:"#10b981"},children:Ob(N)})]},v)})})]}),a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("h3",{style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[a.jsx(Xx,{size:18,color:"#6366f1"})," Sessions on ",l]}),a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Z1,{size:13})," Total: ",ml((g==null?void 0:g.totalSeconds)||0)]})]}),(S=g==null?void 0:g.sessions)!=null&&S.length?a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10,maxHeight:360,overflowY:"auto"},children:g.sessions.map(b=>a.jsxs("div",{className:"glass-subcard",style:{padding:"10px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{fontSize:13.5,fontWeight:700},children:[Tg(b.startedAt)," → ",b.status==="active"?"Active Now":Tg(b.endedAt)]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:["Field: ",a.jsx("strong",{children:b.field})," • Status: ",b.status]})]}),a.jsx("span",{className:"prism-tag blue",children:ml(b.durationSeconds)})]},b.sessionId))}):a.jsxs("p",{className:"prism-muted",children:["No app sessions recorded for ",l,"."]})]})]})]})}function Bb({onClose:t}){const[e,n]=Y.useState("0"),[i,s]=Y.useState(""),[r,o]=Y.useState(0),[l,c]=Y.useState(!0),[u,h]=Y.useState(null),[m,d]=Y.useState(null),[p,y]=Y.useState(!1),_=R=>l?R*Math.PI/180:R,x=R=>l?R*180/Math.PI:R,f=R=>{const L=Math.floor(R);if(L<0||L>170)return NaN;let k=1;for(let z=2;z<=L;z++)k*=z;return k},g=R=>Number.isFinite(R)?String(Number(R.toPrecision(12))):"Error",M=R=>{if(p||e==="0"||e==="Error")n(R==="."?"0.":R),y(!1);else{if(R==="."&&e.includes("."))return;n(e+R)}},S=(R,L)=>{const k=parseFloat(e);if(Number.isNaN(k))return;const z=L(k);s(`${R}(${e})`),n(g(z)),y(!0)},b=R=>{const L=parseFloat(e);if(!Number.isNaN(L)){if(u&&m!==null&&!p){const k=C(m,L,u);d(k),n(g(k)),s(`${g(k)} ${R}`)}else d(L),s(`${e} ${R}`);h(R),y(!0)}},C=(R,L,k)=>{switch(k){case"+":return R+L;case"-":return R-L;case"*":return R*L;case"/":return L===0?NaN:R/L;case"^":return Math.pow(R,L);case"mod":return R%L;case"yroot":return Math.pow(R,1/L);default:return L}},v=()=>{if(!u||m===null)return;const R=parseFloat(e),L=C(m,R,u);s(`${m} ${u} ${R} =`),n(g(L)),d(null),h(null),y(!0)},E=()=>{n("0"),s(""),h(null),d(null),y(!1)},N=(R="#f8fafc",L="#111827")=>({padding:"6px 4px",fontSize:12,fontWeight:700,border:"1px solid #cbd5e1",borderRadius:3,background:R,color:L,cursor:"pointer"});return a.jsxs("div",{style:{position:"fixed",top:96,right:280,width:390,background:"#e5e7eb",border:"2px solid #2b77b5",borderRadius:6,boxShadow:"0 18px 42px rgba(0,0,0,0.32)",zIndex:280,fontFamily:"Arial, sans-serif"},children:[a.jsxs("div",{style:{background:"#2b77b5",color:"#fff",padding:"7px 12px",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:13,fontWeight:700},children:[a.jsx("span",{children:"Scientific Calculator (GATE Official)"}),a.jsx("button",{onClick:t,style:{background:"transparent",border:"none",color:"#fff",cursor:"pointer",display:"grid",placeItems:"center"},children:a.jsx(Jx,{size:16})})]}),a.jsxs("div",{style:{padding:10},children:[a.jsxs("div",{style:{background:"#fff",border:"1px solid #9ca3af",padding:"6px 10px",marginBottom:8,borderRadius:3,textAlign:"right"},children:[a.jsxs("div",{style:{fontSize:11,color:"#64748b",minHeight:15,fontFamily:"monospace"},children:[i," ",r!==0?`[M=${g(r)}]`:""]}),a.jsx("div",{style:{fontSize:20,fontWeight:700,fontFamily:"monospace",color:"#0f172a"},children:e})]}),a.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8,alignItems:"center",fontSize:12},children:[a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:4,cursor:"pointer"},children:[a.jsx("input",{type:"radio",checked:l,onChange:()=>c(!0)})," Deg"]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:4,cursor:"pointer"},children:[a.jsx("input",{type:"radio",checked:!l,onChange:()=>c(!1)})," Rad"]}),a.jsxs("div",{style:{marginLeft:"auto",display:"flex",gap:4},children:[a.jsx("button",{style:N("#fef2f2","#b91c1c"),onClick:()=>o(0),children:"MC"}),a.jsx("button",{style:N(),onClick:()=>{n(g(r)),y(!0)},children:"MR"}),a.jsx("button",{style:N(),onClick:()=>o(parseFloat(e)||0),children:"MS"}),a.jsx("button",{style:N(),onClick:()=>o(R=>R+(parseFloat(e)||0)),children:"M+"}),a.jsx("button",{style:N(),onClick:()=>o(R=>R-(parseFloat(e)||0)),children:"M-"})]})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(6, 1fr)",gap:5},children:[a.jsx("button",{style:N(),onClick:()=>S("sin",R=>Math.sin(_(R))),children:"sin"}),a.jsx("button",{style:N(),onClick:()=>S("cos",R=>Math.cos(_(R))),children:"cos"}),a.jsx("button",{style:N(),onClick:()=>S("tan",R=>Math.tan(_(R))),children:"tan"}),a.jsx("button",{style:N(),onClick:()=>S("ln",Math.log),children:"ln"}),a.jsx("button",{style:N(),onClick:()=>S("log",Math.log10),children:"log"}),a.jsx("button",{style:N("#fee2e2","#b91c1c"),onClick:E,children:"C"}),a.jsx("button",{style:N(),onClick:()=>S("asin",R=>x(Math.asin(R))),children:"sin⁻¹"}),a.jsx("button",{style:N(),onClick:()=>S("acos",R=>x(Math.acos(R))),children:"cos⁻¹"}),a.jsx("button",{style:N(),onClick:()=>S("atan",R=>x(Math.atan(R))),children:"tan⁻¹"}),a.jsx("button",{style:N(),onClick:()=>S("e^x",Math.exp),children:"eˣ"}),a.jsx("button",{style:N(),onClick:()=>S("10^x",R=>Math.pow(10,R)),children:"10ˣ"}),a.jsx("button",{style:N("#fee2e2","#b91c1c"),onClick:()=>n(R=>R.length>1?R.slice(0,-1):"0"),children:"⌫"}),a.jsx("button",{style:N(),onClick:()=>S("x^2",R=>R*R),children:"x²"}),a.jsx("button",{style:N(),onClick:()=>S("x^3",R=>R*R*R),children:"x³"}),a.jsx("button",{style:N(),onClick:()=>b("^"),children:"xʸ"}),a.jsx("button",{style:N(),onClick:()=>S("sqrt",Math.sqrt),children:"√x"}),a.jsx("button",{style:N(),onClick:()=>S("1/x",R=>1/R),children:"1/x"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>b("/"),children:"÷"}),a.jsx("button",{style:N(),onClick:()=>S("n!",f),children:"n!"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("7"),children:"7"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("8"),children:"8"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("9"),children:"9"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>b("mod"),children:"Mod"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>b("*"),children:"×"}),a.jsx("button",{style:N(),onClick:()=>{n(g(Math.PI)),y(!0)},children:"π"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("4"),children:"4"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("5"),children:"5"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("6"),children:"6"}),a.jsx("button",{style:N(),onClick:()=>{n(g(Math.E)),y(!0)},children:"e"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>b("-"),children:"−"}),a.jsx("button",{style:N(),onClick:()=>S("+/-",R=>-R),children:"±"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("1"),children:"1"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("2"),children:"2"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("3"),children:"3"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("0"),children:"0"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>b("+"),children:"+"}),a.jsx("button",{style:N(),onClick:()=>S("log2",Math.log2),children:"log₂"}),a.jsx("button",{style:N(),onClick:()=>b("yroot"),children:"ʸ√x"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("."),children:"."}),a.jsx("button",{style:N(),onClick:()=>S("|x|",Math.abs),children:"|x|"}),a.jsx("button",{style:{...N("#16a34a","#ffffff"),gridColumn:"span 2"},onClick:v,children:"="})]})]})]})}function bg(t){const e=Math.max(0,Math.floor(t)),n=Math.floor(e/60),i=e%60;return`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function jb({initialAttempt:t,onExitToStudio:e}){var nt;const[n,i]=Y.useState(t),s=n.questionsSnapshot||[],[r,o]=Y.useState(s.some(K=>K.section==="GA")?"GA":((nt=s[0])==null?void 0:nt.section)||"CORE"),[l,c]=Y.useState(0),[u,h]=Y.useState(n.responses||{}),[m,d]=Y.useState(n.paletteStates||{}),[p,y]=Y.useState(n.timeLeftSeconds??180*60),[_,x]=Y.useState(!0),[f,g]=Y.useState(!1),[M,S]=Y.useState(!1),[b,C]=Y.useState(!1),[v,E]=Y.useState(!1),[N,R]=Y.useState(!1),[L,k]=Y.useState(!1),[z,P]=Y.useState(!1),I=Y.useRef(null),G=s[l],U=(K,re=u)=>{const ye=re[K];return ye==null?!1:Array.isArray(ye)?ye.length>0:String(ye).trim()!==""};Y.useEffect(()=>{if(n.status==="submitted")return;const K=setInterval(()=>{y(re=>re<=1?(clearInterval(K),Ie(!0),0):re-1)},1e3);return()=>clearInterval(K)},[n.status]),Y.useEffect(()=>{if(n.status==="submitted")return;const K=setInterval(()=>{lt.saveExam(n.attemptId,{responses:u,paletteStates:m,timeLeftSeconds:p}).catch(()=>{})},2e4);return()=>clearInterval(K)},[n.attemptId,n.status,u,m,p]);const X=Y.useMemo(()=>s.map((K,re)=>({...K,globalIdx:re})).filter(K=>K.section===r),[s,r]),V=Y.useMemo(()=>s.filter(K=>K.section==="GA").length,[s]),$=Y.useMemo(()=>{var K;return((K=s.find(re=>re.section!=="GA"))==null?void 0:K.section)||"CORE"},[s]),te=Y.useMemo(()=>s.filter(K=>K.section!=="GA").length,[s]),pe=Y.useMemo(()=>{const K=X.length?X:s,re={answered:0,not_answered:0,not_visited:0,marked:0,answered_marked:0};for(const ye of K){const je=m[ye.qid]||"not_visited";re[je]!==void 0&&(re[je]+=1)}return re},[X,s,m]),Fe=Y.useMemo(()=>{const K={answered:0,not_answered:0,not_visited:0,marked:0,answered_marked:0};for(const re of s){const ye=m[re.qid]||"not_visited";K[ye]!==void 0&&(K[ye]+=1)}return K},[s,m]),J=K=>{if(K<0||K>=s.length)return;const re=s[K];d(ye=>{const je={...ye};return(!je[re.qid]||je[re.qid]==="not_visited")&&(je[re.qid]="not_answered"),je}),o(re.section),c(K),I.current&&(I.current.scrollTop=0)},ve=K=>{o(K);const re=s.findIndex(ye=>ye.section===K);re!==-1&&J(re)},le=(K,re)=>{h(ye=>({...ye,[K]:re}))},ke=(K,re)=>{const ye=Array.isArray(u[K])?u[K]:[],Ve=ye.includes(re)?ye.filter(Ot=>Ot!==re):[...ye,re];le(K,Ve)},Me=()=>{if(!G)return;const re=U(G.qid)?"answered":"not_answered",ye={...m,[G.qid]:re};if(d(ye),lt.saveExam(n.attemptId,{responses:u,paletteStates:ye,timeLeftSeconds:p}).catch(()=>{}),l+1<s.length){const je=s[l+1];d(Ve=>({...Ve,[G.qid]:re,[je.qid]:!Ve[je.qid]||Ve[je.qid]==="not_visited"?"not_answered":Ve[je.qid]})),o(je.section),c(l+1),I.current&&(I.current.scrollTop=0)}},de=()=>{if(!G)return;const re=U(G.qid)?"answered_marked":"marked",ye={...m,[G.qid]:re};if(d(ye),l+1<s.length){const je=s[l+1];d(Ve=>({...Ve,[G.qid]:re,[je.qid]:!Ve[je.qid]||Ve[je.qid]==="not_visited"?"not_answered":Ve[je.qid]})),o(je.section),c(l+1),I.current&&(I.current.scrollTop=0)}},ze=()=>{if(!G)return;const K={...u};delete K[G.qid],h(K),d(re=>({...re,[G.qid]:"not_answered"}))},Ie=async(K=!1)=>{if(!z){P(!0);try{const{attempt:re}=await lt.submitExam(n.attemptId,{responses:u,paletteStates:m,timeLeftSeconds:K?0:p});i(re),E(!1),N&&await We(!1)}finally{P(!1)}}},We=async(K=null)=>{var ye;const re=K!==null?K:!N;try{if((ye=window.electronAPI)!=null&&ye.setFullscreen){const je=await window.electronAPI.setFullscreen(re);R(je)}else re&&document.documentElement.requestFullscreen?(await document.documentElement.requestFullscreen(),R(!0)):!re&&document.fullscreenElement&&(await document.exitFullscreen(),R(!1));re&&(k(!0),setTimeout(()=>k(!1),3500))}catch{R(re)}};if(n.status==="submitted"&&n.scoreSummary){const K=n.scoreSummary,re=new Map((K.detailed||[]).map(ye=>[ye.qid,ye]));return a.jsx("div",{className:"prism-shell",style:{padding:"24px 20px 60px"},children:a.jsxs("div",{className:"prism-container",children:[a.jsxs("div",{className:"glass-card prism-edge",style:{padding:28,marginBottom:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[a.jsxs("div",{children:[a.jsx("span",{className:"prism-tag blue",children:"Official GATE 2027 CBT Result"}),a.jsx("h1",{style:{margin:"10px 0 4px",fontSize:26},children:n.title}),a.jsxs("div",{style:{color:"#475569",fontSize:13.5},children:["Attempt ID: ",a.jsx("code",{children:n.attemptId})," • Candidate: ",a.jsx("strong",{children:n.candidateName})]})]}),a.jsx("button",{className:"btn-prism-primary",onClick:e,children:"Return to Home Studio"})]}),a.jsxs("div",{className:"prism-grid-4",style:{marginTop:20},children:[a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Raw Score (Keyed Qs)"}),a.jsxs("div",{style:{fontSize:28,fontWeight:800,color:"#0071e3"},children:[K.rawScore," ",a.jsxs("span",{style:{fontSize:15,color:"#64748b"},children:["/ ",K.maxKeyedMarks]})]}),a.jsxs("div",{style:{fontSize:12,color:"#059669",fontWeight:600},children:[K.percentage,"% Accuracy"]})]}),a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Correct / Wrong / Skipped"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800},children:[a.jsx("span",{style:{color:"#16a34a"},children:K.correctCount})," / ",a.jsx("span",{style:{color:"#dc2626"},children:K.wrongCount})," / ",a.jsx("span",{style:{color:"#64748b"},children:K.unattemptedCount})]}),a.jsx("div",{style:{fontSize:12,color:"#475569"},children:K.unkeyedCount>0?`${K.unkeyedCount} archive Qs unkeyed`:"All questions keyed"})]}),a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Projected AIR Band"}),a.jsx("div",{style:{fontSize:16,fontWeight:800,color:"#4338ca",marginTop:4},children:K.estimatedRankBand})]}),a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Time Utilized"}),a.jsx("div",{style:{fontSize:22,fontWeight:800},children:bg((n.durationSeconds||10800)-(n.timeLeftSeconds||0))}),a.jsxs("div",{style:{fontSize:12,color:"#475569"},children:["of ",Math.round((n.durationSeconds||10800)/60)," mins"]})]})]}),a.jsx("h3",{style:{margin:"24px 0 10px"},children:"Syllabus Section-Wise Breakdown"}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Section"}),a.jsx("th",{children:"Questions"}),a.jsx("th",{children:"Attempted"}),a.jsx("th",{children:"Correct"}),a.jsx("th",{children:"Wrong"}),a.jsx("th",{children:"Marks Earned"})]})}),a.jsx("tbody",{children:(K.bySection||[]).map(ye=>a.jsxs("tr",{children:[a.jsxs("td",{children:[a.jsx("strong",{children:ye.code})," — ",ye.title]}),a.jsx("td",{children:ye.total}),a.jsx("td",{children:ye.attempted}),a.jsx("td",{style:{color:"#15803d",fontWeight:700},children:ye.correct}),a.jsx("td",{style:{color:"#dc2626",fontWeight:700},children:ye.wrong}),a.jsxs("td",{children:[a.jsx("strong",{children:Number(ye.marksEarned.toFixed(2))})," / ",ye.maxMarks]})]},ye.code))})]})})]}),a.jsxs("div",{className:"paper-sheet-container",children:[a.jsxs("div",{className:"paper-sheet-header",children:[a.jsx("h2",{children:"Detailed Solution & Response Sheet"}),a.jsxs("div",{className:"paper-sheet-meta",children:[a.jsx("span",{children:"GATE 2027 Syllabus-Strict Review"}),a.jsx("span",{children:"Negative Marking: -1/3 (1m MCQ), -2/3 (2m MCQ), 0 (MSQ/NAT)"})]})]}),s.map(ye=>{var xt;const je=re.get(ye.qid),Ve=(xt=n.responses)==null?void 0:xt[ye.qid],Ot=Array.isArray(Ve)?Ve.join(", "):Ve??"Not Attempted";return a.jsxs("div",{className:"paper-question-block",children:[a.jsxs("div",{className:"paper-q-header",children:[a.jsxs("span",{className:"paper-q-num",children:["Q.",ye.displayNum," (",ye.section," • ",ye.qType," • +",ye.marks,"/-",ye.negativeMarks,")"]}),a.jsxs("div",{className:"paper-q-badges",children:[a.jsxs("span",{className:"paper-q-badge syl",children:[ye.syllabusCode,": ",ye.syllabusTitle]}),je&&a.jsxs("span",{className:"paper-q-badge",style:{background:je.status==="correct"?"#dcfce7":je.status==="wrong"?"#fee2e2":"#f1f5f9",color:je.status==="correct"?"#166534":je.status==="wrong"?"#991b1b":"#475569"},children:[je.status.toUpperCase()," (",je.delta>=0?`+${je.delta}`:je.delta,")"]})]})]}),a.jsx("div",{className:"paper-q-stem",children:ye.stem}),ye.options&&Object.keys(ye.options).length>0&&a.jsx("div",{className:"paper-options-grid",children:["A","B","C","D"].map(dt=>ye.options[dt]&&a.jsxs("div",{className:"paper-option-item",children:[a.jsxs("span",{className:"paper-option-label",children:["(",dt,")"]}),a.jsx("span",{children:ye.options[dt]})]},dt))}),a.jsxs("div",{className:"paper-answer-box",children:[a.jsx("strong",{children:"Your Response:"})," ",String(Ot),ye.answer&&a.jsxs(a.Fragment,{children:[" ","| ",a.jsx("strong",{children:"Official Key:"})," ",ye.answer]}),ye.explanation&&a.jsx("div",{style:{marginTop:4},children:ye.explanation})]})]},ye.qid)})]})]})})}return a.jsxs("div",{className:"cbt-root",children:[L&&a.jsxs("div",{className:"cbt-fs-toast",children:["To exit full screen, press and hold ",a.jsx("span",{className:"cbt-fs-kbd",children:"Esc"})]}),a.jsxs("div",{className:"cbt-top-banner",children:[a.jsx("div",{className:"cbt-emblem",children:"IITM"}),a.jsxs("div",{className:"cbt-banner-text",children:[a.jsx("div",{className:"cbt-banner-title",children:"GRADUATE APTITUDE TEST IN ENGINEERING 2027"}),a.jsx("div",{className:"cbt-banner-sub",children:"Organizing Institute : INDIAN INSTITUTE OF TECHNOLOGY MADRAS"})]}),a.jsx("div",{className:"cbt-emblem",children:"GATE"})]}),a.jsxs("div",{className:"cbt-dark-bar",children:[a.jsx("span",{children:n.title}),a.jsxs("div",{className:"cbt-dark-actions",children:[a.jsxs("button",{className:"cbt-dark-btn",onClick:()=>S(!0),children:[a.jsx("span",{className:"cbt-icon-circle",style:{background:"#2b77b5"},children:"i"}),"Instructions"]}),a.jsxs("button",{className:"cbt-dark-btn",onClick:()=>C(!0),children:[a.jsx("span",{className:"cbt-icon-circle",style:{background:"#16a34a"},children:a.jsx(Ph,{size:11})}),"Question Paper"]}),a.jsxs("button",{className:"cbt-dark-btn",onClick:()=>We(),children:[N?a.jsx(j1,{size:14}):a.jsx(z1,{size:14}),N?"Exit Fullscreen":"Fullscreen"]}),a.jsx("button",{className:"cbt-dark-btn",onClick:e,style:{color:"#fca5a5"},children:"Exit Exam"})]})]}),a.jsxs("div",{className:"cbt-workspace",children:[a.jsxs("div",{className:"cbt-left-pane",children:[a.jsx("button",{className:"cbt-collapse-handle",onClick:()=>x(K=>!K),title:_?"Collapse Question Palette":"Expand Question Palette",children:_?a.jsx(lc,{size:12}):a.jsx(oc,{size:12})}),a.jsxs("div",{className:"cbt-sub-bar",children:[a.jsxs("div",{className:"cbt-paper-pill",children:[n.field||"CS"," — ",n.fieldName||"Computer Science and Information Technology",a.jsx("span",{className:"cbt-icon-circle",style:{background:"#1e5685",width:16,height:16},children:"i"})]}),a.jsx("button",{className:"cbt-calc-btn",onClick:()=>g(K=>!K),title:"Open Official GATE Scientific Calculator",children:a.jsx(C1,{size:18})})]}),a.jsxs("div",{className:"cbt-sections-meta",children:[a.jsx("span",{children:"Sections"}),a.jsxs("span",{className:`cbt-timer ${p<300?"danger":""}`,children:["Time Left : ",bg(p)]})]}),a.jsxs("div",{className:"cbt-sections-tabs",children:[V>0&&a.jsxs("button",{className:`cbt-sec-tab ${r==="GA"?"active":""}`,onClick:()=>ve("GA"),children:["General Aptitude",a.jsx(Mm,{size:13})]}),te>0&&a.jsxs("button",{className:`cbt-sec-tab ${r!=="GA"?"active":""}`,onClick:()=>ve($),children:[n.field||"CS"," ",(n.fieldName||"Technical Core").slice(0,22),"...",a.jsx(Mm,{size:13})]})]}),G&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"cbt-qtype-bar",children:[a.jsxs("span",{children:["Question Type: ",G.qType]}),a.jsxs("span",{className:"cbt-marks-info",children:["Marks for correct answer:"," ",a.jsx("span",{className:"cbt-marks-pos",children:G.marks})," | ","Negative Marks:"," ",a.jsx("span",{className:"cbt-marks-neg",children:G.qType==="MCQ"?G.marks===1?"1/3":"2/3":"0"})]})]}),a.jsxs("div",{className:"cbt-qno-bar",children:[a.jsxs("span",{children:["Question No. ",G.displayNum,a.jsxs("span",{style:{fontWeight:500,fontSize:11.5,color:"#64748b",marginLeft:10},children:["[",G.syllabusCode,": ",G.syllabusTitle,"]"]})]}),a.jsx(N1,{size:18,color:"#2b77b5",style:{cursor:"pointer"},onClick:()=>{I.current&&I.current.scrollTo({top:I.current.scrollHeight,behavior:"smooth"})}})]}),a.jsxs("div",{className:"cbt-question-canvas",ref:I,children:[a.jsx("div",{className:"cbt-q-stem",children:G.stem}),G.qType==="MCQ"&&a.jsx("div",{className:"cbt-options-list",children:["A","B","C","D"].map(K=>{var re;return(re=G.options)!=null&&re[K]?a.jsxs("label",{className:`cbt-option-row ${u[G.qid]===K?"selected":""}`,children:[a.jsx("input",{type:"radio",name:`q_${G.qid}`,checked:u[G.qid]===K,onChange:()=>le(G.qid,K)}),a.jsx("span",{children:G.options[K]})]},K):null})}),G.qType==="MSQ"&&a.jsxs("div",{className:"cbt-options-list",children:[a.jsx("div",{style:{fontSize:12,color:"#1d4ed8",fontWeight:700},children:"Multiple Select Question — Select all correct option(s):"}),["A","B","C","D"].map(K=>{var re;return(re=G.options)!=null&&re[K]?a.jsxs("label",{className:`cbt-option-row ${Array.isArray(u[G.qid])&&u[G.qid].includes(K)?"selected":""}`,children:[a.jsx("input",{type:"checkbox",checked:Array.isArray(u[G.qid])&&u[G.qid].includes(K),onChange:()=>ke(G.qid,K)}),a.jsx("span",{children:G.options[K]})]},K):null})]}),G.qType==="NAT"&&a.jsxs("div",{className:"cbt-nat-box",children:[a.jsx("div",{style:{fontSize:12,fontWeight:700,marginBottom:6},children:"Virtual Numeric Keypad (NAT):"}),a.jsx("input",{className:"cbt-nat-input",type:"text",value:u[G.qid]||"",onChange:K=>le(G.qid,K.target.value),placeholder:"Enter numeric value..."}),a.jsxs("div",{className:"cbt-nat-grid",children:[["7","8","9","4","5","6","1","2","3","0",".","-"].map(K=>a.jsx("button",{type:"button",className:"cbt-nat-key",onClick:()=>le(G.qid,`${u[G.qid]||""}${K}`),children:K},K)),a.jsx("button",{type:"button",className:"cbt-nat-key",onClick:()=>le(G.qid,String(u[G.qid]||"").slice(0,-1)),children:"Backspace"}),a.jsx("button",{type:"button",className:"cbt-nat-key wide",onClick:()=>le(G.qid,""),children:"Clear All"})]})]})]})]}),a.jsxs("div",{className:"cbt-bottom-actions",children:[a.jsxs("div",{style:{display:"flex",gap:10},children:[a.jsx("button",{className:"cbt-btn",onClick:de,children:"Mark for Review & Next"}),a.jsx("button",{className:"cbt-btn",onClick:ze,children:"Clear Response"})]}),a.jsxs("div",{style:{display:"flex",gap:10},children:[a.jsx("button",{className:"cbt-btn",disabled:l===0,onClick:()=>J(l-1),children:"Previous"}),a.jsx("button",{className:"cbt-btn cbt-btn-save",onClick:Me,children:"Save & Next"})]})]})]}),_&&a.jsxs("div",{className:"cbt-right-pane",children:[a.jsxs("div",{className:"cbt-candidate-box",children:[a.jsx("div",{className:"cbt-avatar",children:a.jsx(iS,{size:32})}),a.jsx("div",{className:"cbt-candidate-name",children:n.candidateName||"John Smith"})]}),a.jsxs("div",{className:"cbt-legend",children:[a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge answered",children:pe.answered}),a.jsx("span",{children:"Answered"})]}),a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge not_answered",children:pe.not_answered}),a.jsx("span",{children:"Not Answered"})]}),a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge not_visited",children:pe.not_visited}),a.jsx("span",{children:"Not Visited"})]}),a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge marked",children:pe.marked}),a.jsx("span",{children:"Marked for Review"})]}),a.jsxs("div",{className:"cbt-legend-item full",children:[a.jsx("span",{className:"cbt-badge answered_marked",children:pe.answered_marked}),a.jsx("span",{children:"Answered & Marked for Review (will also be evaluated)"})]})]}),a.jsx("div",{className:"cbt-palette-header",children:r==="GA"?"General Aptitude":`${n.field||"CS"} ${n.fieldName||"Technical Core"}`}),a.jsxs("div",{className:"cbt-palette-area",children:[a.jsx("div",{className:"cbt-palette-subtitle",children:"Choose a Question"}),a.jsx("div",{className:"cbt-palette-grid",children:X.map((K,re)=>{const ye=m[K.qid]||"not_visited";return a.jsx("button",{className:`cbt-pal-btn ${K.globalIdx===l?"current":""}`,onClick:()=>J(K.globalIdx),children:a.jsx("span",{className:`cbt-badge ${ye}`,children:re+1})},K.qid)})})]}),a.jsx("div",{className:"cbt-submit-wrap",children:a.jsx("button",{className:"cbt-btn-submit",onClick:()=>E(!0),children:"Submit"})})]})]}),a.jsx("div",{className:"cbt-version-footer",children:"Version : 17.07.00"}),f&&a.jsx(Bb,{onClose:()=>g(!1)}),M&&a.jsx("div",{className:"cbt-modal-backdrop",children:a.jsxs("div",{className:"cbt-modal",children:[a.jsxs("div",{className:"cbt-modal-head",children:[a.jsx("span",{children:"GATE 2027 General Instructions during Examination"}),a.jsx("button",{className:"cbt-dark-btn",onClick:()=>S(!1),children:"✕"})]}),a.jsx("div",{className:"cbt-modal-body",children:a.jsxs("ol",{style:{paddingLeft:18},children:[a.jsxs("li",{children:["Total duration of the GATE CS examination is ",a.jsx("strong",{children:"180 minutes"})," (65 Questions, 100 Marks)."]}),a.jsxs("li",{children:[a.jsx("strong",{children:"General Aptitude (GA)"})," carries 15 marks (5 × 1-mark + 5 × 2-mark). ",a.jsx("strong",{children:"Technical CS"})," carries 85 marks (25 × 1-mark + 30 × 2-mark)."]}),a.jsxs("li",{children:[a.jsx("strong",{children:"Negative Marking:"})," 1-mark MCQ deducts 1/3 mark; 2-mark MCQ deducts 2/3 mark. ",a.jsx("strong",{children:"MSQ and NAT carry ZERO negative marking."})]}),a.jsxs("li",{children:["Click ",a.jsx("strong",{children:"Save & Next"})," to save your answer for the current question and proceed."]}),a.jsxs("li",{children:["Questions marked as ",a.jsx("strong",{children:"Answered & Marked for Review"})," WILL be evaluated in the final score."]}),a.jsxs("li",{children:["Use the built-in ",a.jsx("strong",{children:"Scientific Calculator"})," (orange icon) and ",a.jsx("strong",{children:"NAT Virtual Keypad"})," just like at the official GATE center."]})]})}),a.jsx("div",{className:"cbt-modal-foot",children:a.jsx("button",{className:"cbt-btn cbt-btn-save",onClick:()=>S(!1),children:"Close"})})]})}),b&&a.jsx("div",{className:"cbt-modal-backdrop",children:a.jsxs("div",{className:"cbt-modal",style:{maxWidth:980},children:[a.jsxs("div",{className:"cbt-modal-head",children:[a.jsx("span",{children:"Complete Question Paper View"}),a.jsx("button",{className:"cbt-dark-btn",onClick:()=>C(!1),children:"✕"})]}),a.jsx("div",{className:"cbt-modal-body",style:{background:"#f3f4f6"},children:a.jsxs("div",{className:"paper-sheet-container",style:{padding:"24px 28px"},children:[a.jsxs("div",{className:"paper-sheet-header",children:[a.jsx("h2",{children:n.title}),a.jsxs("div",{className:"paper-sheet-meta",children:[a.jsxs("span",{children:["Total Questions: ",s.length]}),a.jsx("span",{children:"Strict GATE 2027 Syllabus"})]})]}),s.map(K=>a.jsxs("div",{className:"paper-question-block",children:[a.jsxs("div",{className:"paper-q-header",children:[a.jsxs("span",{className:"paper-q-num",children:["Q.",K.displayNum," [",K.section," • ",K.qType," • ",K.marks," Mark(s)]"]}),a.jsx("span",{className:"paper-q-badge syl",children:K.syllabusCode})]}),a.jsx("div",{className:"paper-q-stem",children:K.stem}),K.options&&Object.keys(K.options).length>0&&a.jsx("div",{className:"paper-options-grid",children:["A","B","C","D"].map(re=>K.options[re]&&a.jsxs("div",{className:"paper-option-item",children:[a.jsxs("span",{className:"paper-option-label",children:["(",re,")"]}),a.jsx("span",{children:K.options[re]})]},re))})]},K.qid))]})}),a.jsx("div",{className:"cbt-modal-foot",children:a.jsx("button",{className:"cbt-btn cbt-btn-save",onClick:()=>C(!1),children:"Back to Exam"})})]})}),v&&a.jsx("div",{className:"cbt-modal-backdrop",children:a.jsxs("div",{className:"cbt-modal",style:{maxWidth:560},children:[a.jsxs("div",{className:"cbt-modal-head",children:[a.jsx("span",{children:"Exam Summary — Confirm Submission"}),a.jsx("button",{className:"cbt-dark-btn",onClick:()=>E(!1),children:"✕"})]}),a.jsxs("div",{className:"cbt-modal-body",children:[a.jsx("p",{style:{marginTop:0},children:"Are you sure you want to submit your examination? Once submitted, responses cannot be modified."}),a.jsx("table",{className:"prism-table",style:{border:"1px solid #cbd5e1"},children:a.jsxs("tbody",{children:[a.jsxs("tr",{children:[a.jsx("td",{children:"Answered"}),a.jsx("td",{children:a.jsx("strong",{children:Fe.answered})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Answered & Marked for Review (Evaluated)"}),a.jsx("td",{children:a.jsx("strong",{children:Fe.answered_marked})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Marked for Review (Not Answered)"}),a.jsx("td",{children:a.jsx("strong",{children:Fe.marked})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Not Answered"}),a.jsx("td",{children:a.jsx("strong",{children:Fe.not_answered})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Not Visited"}),a.jsx("td",{children:a.jsx("strong",{children:Fe.not_visited})})]})]})})]}),a.jsxs("div",{className:"cbt-modal-foot",children:[a.jsx("button",{className:"cbt-btn",onClick:()=>E(!1),children:"Cancel"}),a.jsx("button",{className:"cbt-btn cbt-btn-save",disabled:z,onClick:()=>Ie(!1),children:z?"Grading...":"Confirm & Submit"})]})]})})]})}const gl={Popular:new Set(["CS","EE","EC","ME","CE","DA","IN","AE"]),Sciences:new Set(["MA","PH","CY","BT","XL","ST","GG","ES","EY"]),Humanities:new Set(["XH-C1","XH-C2","XH-C3","XH-C4","XH-C5","XH-C6"])};function Hb({activeField:t,fieldsList:e=[],onSelect:n}){const[i,s]=Y.useState(!1),[r,o]=Y.useState(""),[l,c]=Y.useState("All"),u=Y.useRef(null);Y.useEffect(()=>{const d=y=>{u.current&&!u.current.contains(y.target)&&s(!1)},p=y=>{y.key==="Escape"&&s(!1)};return document.addEventListener("mousedown",d),document.addEventListener("keydown",p),()=>{document.removeEventListener("mousedown",d),document.removeEventListener("keydown",p)}},[]);const h=e.find(d=>d.field===t),m=Y.useMemo(()=>{const d=r.trim().toLowerCase();return e.filter(p=>{var y;if(l!=="All"){if(l==="Other"){if(gl.Popular.has(p.field)||gl.Sciences.has(p.field)||gl.Humanities.has(p.field))return!1}else if(!((y=gl[l])!=null&&y.has(p.field)))return!1}return d?p.field.toLowerCase().includes(d)||(p.fieldName||"").toLowerCase().includes(d):!0})},[e,r,l]);return a.jsxs("div",{ref:u,style:{position:"relative"},children:[a.jsxs("button",{type:"button",onClick:()=>s(d=>!d),className:"btn-prism-glass btn-prism-sm",style:{padding:"6px 12px",borderRadius:12,display:"flex",alignItems:"center",gap:8,maxWidth:260},title:"Change GATE Subject / Field",children:[a.jsx(qx,{size:14,color:"#0071e3"}),a.jsx("span",{style:{fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:h?`${h.field} — ${h.fieldName}`:`${t} — GATE 2027`}),a.jsx(Gx,{size:14,style:{opacity:.7,flexShrink:0}})]}),i&&a.jsxs("div",{className:"glass-card prism-edge",style:{position:"absolute",top:"calc(100% + 8px)",left:0,width:380,maxWidth:"90vw",zIndex:120,padding:14,background:"var(--glass-surface-strong)"},children:[a.jsxs("div",{style:{position:"relative",marginBottom:10},children:[a.jsx(Qx,{size:14,style:{position:"absolute",left:11,top:11,opacity:.6}}),a.jsx("input",{className:"prism-input",style:{paddingLeft:32,paddingTop:8,paddingBottom:8,fontSize:13},placeholder:"Search 35 GATE subjects (e.g. EE, EC, CS, ME)...",value:r,onChange:d=>o(d.target.value),autoFocus:!0})]}),a.jsx("div",{style:{display:"flex",gap:4,flexWrap:"wrap",marginBottom:10},children:["All","Popular","Sciences","Humanities","Other"].map(d=>a.jsx("button",{type:"button",className:`prism-pill ${l===d?"active":""}`,style:{padding:"4px 10px",fontSize:11.5},onClick:()=>c(d),children:d},d))}),a.jsx("div",{style:{maxHeight:310,overflowY:"auto",display:"flex",flexDirection:"column",gap:5},children:m.length===0?a.jsx("div",{style:{padding:14,textAlign:"center",fontSize:12.5},className:"prism-muted",children:"No matching subject found."}):m.map(d=>{const p=d.field===t;return a.jsxs("button",{type:"button",onClick:()=>{n(d.field),s(!1)},style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,width:"100%",textAlign:"left",padding:"8px 10px",borderRadius:11,border:p?"1.5px solid var(--prism-accent)":"1px solid transparent",background:p?"rgba(0, 113, 227, 0.14)":"var(--glass-surface-subtle)",color:"var(--prism-ink)",cursor:"pointer"},children:[a.jsxs("div",{style:{minWidth:0},children:[a.jsxs("div",{style:{fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[a.jsx("span",{children:d.field}),a.jsx("span",{style:{fontWeight:500,opacity:.9,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:d.fieldName})]}),a.jsxs("div",{style:{fontSize:11},className:"prism-muted",children:[d.papers," PDFs • ",d.questions," Qs",d.topicCvAccuracy?` • ML ${(d.topicCvAccuracy*100).toFixed(0)}%`:""]})]}),p&&a.jsx(Hd,{size:16,color:"#0071e3"})]},d.field)})})]})]})}function Gb({progress:t,onSave:e,onClose:n}){const i=(t==null?void 0:t.contentSettings)||{},[s,r]=Y.useState((t==null?void 0:t.candidateName)||"John Smith"),[o,l]=Y.useState((t==null?void 0:t.dailyGoalHours)??4),[c,u]=Y.useState(i.defaultPaperView||"pdf-omr"),[h,m]=Y.useState(i.strictSyllabusOnly!==void 0?i.strictSyllabusOnly:!0),[d,p]=Y.useState(i.targetScore??68),[y,_]=Y.useState(i.paperFontSize??15),[x,f]=Y.useState(i.showConfidenceBadges!==void 0?i.showConfidenceBadges:!0),[g,M]=Y.useState(Array.isArray(i.preferredTypes)?i.preferredTypes:["MCQ","MSQ","NAT"]),[S,b]=Y.useState(!1),C=E=>{M(N=>N.includes(E)?N.length>1?N.filter(R=>R!==E):N:[...N,E])},v=async()=>{b(!0);try{await e({candidateName:s,dailyGoalHours:Number(o),contentSettings:{defaultPaperView:c,strictSyllabusOnly:h,targetScore:Number(d),paperFontSize:Number(y),showConfidenceBadges:x,preferredTypes:g}}),n()}finally{b(!1)}};return a.jsx("div",{style:{position:"fixed",inset:0,zIndex:200,background:"rgba(15, 23, 42, 0.55)",backdropFilter:"blur(8px)",display:"grid",placeItems:"center",padding:20},children:a.jsxs("div",{className:"glass-card prism-edge",style:{width:"100%",maxWidth:620,maxHeight:"88vh",overflowY:"auto",padding:24,background:"var(--glass-surface-strong)"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsx(Zx,{size:20,color:"#0071e3"}),a.jsx("h2",{style:{margin:0,fontSize:20},children:"Content & Study Preferences"})]}),a.jsx("button",{className:"prism-theme-btn",onClick:n,children:a.jsx(Jx,{size:16})})]}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:"Candidate Display Name"}),a.jsx("input",{className:"prism-input",value:s,onChange:E=>r(E.target.value)})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:"Daily Study Goal (Hours/Day)"}),a.jsx("input",{className:"prism-input",type:"number",min:1,max:16,value:o,onChange:E=>l(E.target.value)})]})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:"Default Past Paper Layout"}),a.jsxs("select",{className:"prism-select",value:c,onChange:E=>u(E.target.value),children:[a.jsx("option",{value:"pdf-omr",children:"Original PDF (Full Screen) + Manual OMR Scorer"}),a.jsx("option",{value:"sheet",children:"Parsed Paper Sheet + AI Solver"}),a.jsx("option",{value:"raw",children:"Raw Extracted .TXT"})]})]}),a.jsxs("div",{children:[a.jsxs("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:["Target GATE Score (",d," / 100)"]}),a.jsx("input",{type:"range",min:30,max:95,value:d,onChange:E=>p(E.target.value),style:{width:"100%",marginTop:8,accentColor:"#0071e3"}})]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14,display:"flex",flexDirection:"column",gap:10},children:[a.jsxs("div",{style:{fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[a.jsx($1,{size:15,color:"#6366f1"})," Exam & Question Filtering"]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:h,onChange:E=>m(E.target.checked)}),"Strict GATE 2027 Syllabus Only (exclude out-of-syllabus questions)"]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:x,onChange:E=>f(E.target.checked)}),"Show ML Topic Confidence Badges on Questions"]}),a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginTop:4},children:[a.jsx("span",{style:{fontSize:12.5,fontWeight:600},children:"Included Question Types:"}),["MCQ","MSQ","NAT"].map(E=>a.jsx("button",{type:"button",className:`prism-pill ${g.includes(E)?"active":""}`,style:{border:"1px solid var(--glass-border)",padding:"4px 12px"},onClick:()=>C(E),children:E},E))]}),a.jsxs("div",{children:[a.jsxs("label",{style:{fontSize:12.5,fontWeight:600},children:["Paper Sheet Font Size: ",y,"px"]}),a.jsx("input",{type:"range",min:13,max:18,value:y,onChange:E=>_(E.target.value),style:{width:"100%",accentColor:"#6366f1"}})]})]}),a.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[a.jsx("button",{className:"btn-prism-glass",onClick:n,children:"Cancel"}),a.jsxs("button",{className:"btn-prism-primary",disabled:S,onClick:v,children:[a.jsx(X1,{size:15}),S?"Saving...":"Save Content Settings"]})]})]})]})})}function Vb({candidateName:t="John Smith",activeField:e="CS",theme:n="light",onToggleTheme:i,license:s,onOpenSettings:r,onOpenCalendar:o,onOpenSubscription:l}){const[c,u]=Y.useState(!1),h=Y.useRef(null);Y.useEffect(()=>{const p=_=>{h.current&&!h.current.contains(_.target)&&u(!1)},y=_=>{_.key==="Escape"&&u(!1)};return document.addEventListener("mousedown",p),document.addEventListener("keydown",y),()=>{document.removeEventListener("mousedown",p),document.removeEventListener("keydown",y)}},[]);const m=String(t||"JS").trim().split(/\s+/).slice(0,2).map(p=>{var y;return((y=p[0])==null?void 0:y.toUpperCase())||""}).join("")||"U",d=!!(s!=null&&s.verified);return a.jsxs("div",{ref:h,className:"profile-menu-wrap",children:[a.jsxs("button",{type:"button",className:`profile-trigger-btn ${c?"open":""}`,onClick:()=>u(p=>!p),title:"Account, Credits, Theme & Settings",children:[a.jsx("span",{className:"profile-avatar",children:m}),a.jsx("span",{className:`profile-plan-dot ${d?"pro":"free"}`}),a.jsx(Gx,{size:13,style:{transition:"transform 0.2s ease",transform:c?"rotate(180deg)":"rotate(0deg)"}})]}),c&&a.jsxs("div",{className:"profile-dropdown glass-card prism-edge prism-page-enter",children:[a.jsxs("div",{className:"profile-dropdown-header",children:[a.jsx("div",{className:"profile-avatar profile-avatar-lg",children:m}),a.jsxs("div",{style:{minWidth:0,flex:1},children:[a.jsx("div",{style:{fontWeight:700,fontSize:14,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:t||"Candidate"}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginTop:3,flexWrap:"wrap"},children:[a.jsxs("span",{className:`prism-tag ${d?"green":"amber"}`,style:{padding:"2px 8px",fontSize:11},children:[d?a.jsx(Vd,{size:11}):a.jsx(Zr,{size:11}),d?"Pro Verified":"Free Plan"]}),a.jsx("span",{className:"prism-tag blue",style:{padding:"2px 8px",fontSize:11},children:e})]})]})]}),a.jsx("div",{className:"profile-dropdown-divider"}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>{u(!1),l==null||l()},children:[a.jsx("span",{className:"profile-menu-icon blue",children:a.jsx(Vx,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsx("span",{style:{display:"block",fontWeight:600,fontSize:13},children:"Credits & Subscription"}),a.jsxs("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:[(s==null?void 0:s.credits)??0," Credits • ",d?"All Pro features active":"Upgrade with License Key"]})]}),a.jsxs("span",{className:`prism-tag ${d?"green":"blue"}`,style:{fontSize:11,padding:"2px 8px"},children:[(s==null?void 0:s.credits)??0," Cr"]})]}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>i==null?void 0:i(),children:[a.jsx("span",{className:"profile-menu-icon purple",children:n==="dark"?a.jsx(K1,{size:15}):a.jsx(H1,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsxs("span",{style:{display:"block",fontWeight:600,fontSize:13},children:["Appearance: ",n==="dark"?"Dark Prism":"Light Prism"]}),a.jsxs("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:["Switch to ",n==="dark"?"Light":"Dark"," glass theme"]})]}),a.jsx("span",{className:`profile-switch ${n==="dark"?"on":""}`,children:a.jsx("span",{className:"profile-switch-thumb"})})]}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>{u(!1),r==null||r()},children:[a.jsx("span",{className:"profile-menu-icon teal",children:a.jsx(Zx,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsx("span",{style:{display:"block",fontWeight:600,fontSize:13},children:"Content & Study Settings"}),a.jsx("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:"Syllabus gate, mock size, target score"})]})]}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>{u(!1),o==null||o()},children:[a.jsx("span",{className:"profile-menu-icon green",children:a.jsx(Ch,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsx("span",{style:{display:"block",fontWeight:600,fontSize:13},children:"Study Clock & Calendar"}),a.jsx("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:"View daily logged study sessions"})]})]}),a.jsx("div",{className:"profile-dropdown-divider"}),a.jsxs("div",{style:{padding:"6px 10px 2px",fontSize:11,display:"flex",alignItems:"center",gap:6},className:"prism-muted",children:[a.jsx(Pi,{size:13,color:"#10b981"}),a.jsx("span",{children:"Backend session sync & Vercel licensing active"})]})]})]})}function Wb(t){const e=Math.max(0,Math.floor(t)),n=Math.floor(e/3600),i=Math.floor(e%3600/60),s=e%60;return`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Xb(){var zt;const[t,e]=Y.useState("home"),[n,i]=Y.useState(()=>localStorage.getItem("gate_theme")||"light"),[s,r]=Y.useState(()=>localStorage.getItem("gate_field")||"CS"),[o,l]=Y.useState([]),[c,u]=Y.useState(()=>{try{return JSON.parse(localStorage.getItem("gate_bookmarks")||"[]")}catch{return[]}}),[h,m]=Y.useState(null),[d,p]=Y.useState(null),[y,_]=Y.useState([]),[x,f]=Y.useState(null),[g,M]=Y.useState({candidateName:"John Smith",selectedField:"CS",completedSteps:[],completedTopics:[]}),[S,b]=Y.useState([]),[C,v]=Y.useState(null),[E,N]=Y.useState(null),[R,L]=Y.useState(null),[k,z]=Y.useState(!1),[P,I]=Y.useState(!1),[G,U]=Y.useState(""),[X,V]=Y.useState(null),[$,te]=Y.useState(()=>new Date),[pe,Fe]=Y.useState(0),[J,ve]=Y.useState({days:[],recentSessions:[]}),[le,ke]=Y.useState(null),[Me,de]=Y.useState(!1),[ze,Ie]=Y.useState(!1),We=Y.useRef(null);Y.useEffect(()=>{document.documentElement.setAttribute("data-theme",n),localStorage.setItem("gate_theme",n)},[n]),Y.useEffect(()=>{localStorage.setItem("gate_bookmarks",JSON.stringify(c))},[c]),Y.useEffect(()=>{localStorage.setItem("gate_field",s)},[s]);const nt=async _e=>{try{const[Pe,ce,Xe,Re,H,A,w,j]=await Promise.all([lt.getHealth(_e),lt.getSyllabus(_e),lt.getPapers(_e),lt.getExamHistory(_e),lt.getProgress(),lt.getFields(),lt.getLicenseStatus().catch(()=>({})),lt.getVerificationReport().catch(()=>({}))]);m(Pe),p(ce),_(Xe.papers||[]),b(Re.attempts||[]),H.progress&&M(H.progress),A.fields&&l(A.fields),w.license&&v(w.license),j.report&&N(j.report),lt.getMlMetrics(_e).then(f).catch(()=>{})}catch(Pe){U(Pe.message)}};Y.useEffect(()=>{nt(s)},[s]),Y.useEffect(()=>{let _e=!0;lt.startStudySession(s).then(Xe=>{var A,w;if(!_e)return;const Re=(A=Xe.session)==null?void 0:A.sessionId,H=new Date(((w=Xe.session)==null?void 0:w.startedAt)||Date.now());We.current=Re,V(Re),te(H),Fe(Math.max(0,Math.round((Date.now()-H.getTime())/1e3))),lt.getStudyCalendar().then(ve).catch(()=>{})}).catch(()=>{});const Pe=setInterval(()=>{Fe(Xe=>Xe+1)},1e3),ce=()=>{if(We.current&&navigator.sendBeacon){const Xe=new Blob([JSON.stringify({sessionId:We.current})],{type:"application/json"});navigator.sendBeacon("/api/sessions/end",Xe)}};return window.addEventListener("beforeunload",ce),()=>{_e=!1,clearInterval(Pe),window.removeEventListener("beforeunload",ce)}},[]),Y.useEffect(()=>{if(!X)return;const _e=setInterval(()=>{lt.heartbeatStudySession(X,s).catch(()=>{})},15e3);return()=>clearInterval(_e)},[X,s]),Y.useEffect(()=>{let _e=!0;const Pe=async()=>{var Xe;try{const[Re,H]=await Promise.all([lt.getSystemMetrics().catch(()=>null),(Xe=window.electronAPI)!=null&&Xe.getSystemMetrics?window.electronAPI.getSystemMetrics().catch(()=>null):Promise.resolve(null)]);if(!_e||!Re)return;const A=typeof performance<"u"&&performance.memory?Math.round(performance.memory.usedJSHeapSize/(1024*1024)*10)/10:0,w=Math.round(((Re.appRamMb||0)+((H==null?void 0:H.electronRamMb)||0)+(H?0:A))*10)/10,j=Math.min(100,Math.round(((Re.appCpuPct||0)+((H==null?void 0:H.electronCpuPct)||0))*10)/10),ae=Re.systemRamTotalMb>0?Math.min(100,Math.round(w/Re.systemRamTotalMb*1e3)/10):0;ke({ramMb:w,ramPct:ae,cpuPct:j,heapMb:Re.heapUsedMb||0,cores:Re.cpuCores||1,isElectron:!!H})}catch{}};Pe();const ce=setInterval(Pe,2500);return()=>{_e=!1,clearInterval(ce)}},[]);const K=()=>{X?lt.heartbeatStudySession(X,s).then(()=>lt.getStudyCalendar().then(ve)).catch(()=>lt.getStudyCalendar().then(ve).catch(()=>{})):lt.getStudyCalendar().then(ve).catch(()=>{})},re=async _e=>{r(_e),U(""),await lt.saveProgress({selectedField:_e}).catch(()=>{})},ye=async _e=>{const Pe=g.completedSteps||[],ce=Pe.includes(_e)?Pe.filter(Xe=>Xe!==_e):[...Pe,_e];M(Xe=>({...Xe,completedSteps:ce})),await lt.saveProgress({completedSteps:ce}).catch(()=>{})},je=async _e=>{const Pe=g.completedTopics||[],ce=Pe.includes(_e)?Pe.filter(Xe=>Xe!==_e):[...Pe,_e];M(Xe=>({...Xe,completedTopics:ce})),await lt.saveProgress({completedTopics:ce}).catch(()=>{})},Ve=async _e=>{M(Pe=>({...Pe,candidateName:_e})),await lt.saveProgress({candidateName:_e}).catch(()=>{})},Ot=async _e=>{const Pe=await lt.saveProgress(_e);Pe.progress&&M(Pe.progress)},xt=async _e=>{const Pe=await lt.verifyLicense(_e),ce=await lt.getLicenseStatus();return ce.license&&v(ce.license),Pe},dt=_e=>{u(Pe=>Pe.some(ce=>ce.qid===_e.qid)?Pe.filter(ce=>ce.qid!==_e.qid):[_e,...Pe])},Lt=async _e=>{z(!0),U("");try{const{attempt:Pe}=await lt.startExam({field:s,..._e,candidateName:(g==null?void 0:g.candidateName)||"John Smith"});L(Pe)}catch(Pe){U(Pe.message)}finally{z(!1)}},Jt=async(_e,Pe)=>{if(_e==="resume-attempt"&&Pe){z(!0);try{const{attempt:ce}=await lt.getExamAttempt(Pe);L(ce)}catch(ce){U(ce.message)}finally{z(!1)}return}e(_e),window.scrollTo({top:0,behavior:"smooth"})},B=((zt=o.find(_e=>_e.field===s))==null?void 0:zt.fieldName)||(d==null?void 0:d.fieldName)||s;return R?a.jsx(jb,{initialAttempt:R,onExitToStudio:()=>{L(null),nt(s)}}):a.jsxs("div",{className:"prism-shell",children:[a.jsx("div",{className:"prism-orb prism-orb-1"}),a.jsx("div",{className:"prism-orb prism-orb-2"}),a.jsxs("header",{className:"prism-static-bar no-print",children:[a.jsxs("div",{className:"prism-brand",children:[a.jsx("div",{className:"prism-brand-badge",children:s}),a.jsx(Hb,{activeField:s,fieldsList:o,onSelect:re})]}),a.jsxs("nav",{className:"prism-nav-pills",children:[a.jsxs("button",{className:`prism-pill ${t==="home"?"active":""}`,onClick:()=>e("home"),children:[a.jsx(O1,{size:13})," Home"]}),a.jsxs("button",{className:`prism-pill ${t==="syllabus"?"active":""}`,onClick:()=>e("syllabus"),children:[a.jsx(Pi,{size:13})," Syllabus"]}),a.jsxs("button",{className:`prism-pill ${t==="papers"?"active":""}`,onClick:()=>e("papers"),children:[a.jsx(Ph,{size:13})," Papers & Solve"]}),a.jsxs("button",{className:`prism-pill ${t==="ml"?"active":""}`,onClick:()=>e("ml"),children:[a.jsx(jd,{size:13})," ML & Rank"]}),a.jsxs("button",{className:`prism-pill ${t==="vault"?"active":""}`,onClick:()=>e("vault"),children:[a.jsx(Ih,{size:13})," Vault"]}),a.jsxs("button",{className:`prism-pill ${t==="calendar"?"active":""}`,onClick:()=>e("calendar"),children:[a.jsx(Ch,{size:13})," Calendar"]})]}),a.jsxs("div",{className:"prism-bar-actions",children:[a.jsxs("button",{className:"prism-tag blue",style:{cursor:"pointer",fontFamily:"monospace",padding:"6px 10px"},onClick:()=>e("calendar"),title:`Session started at ${$.toLocaleTimeString()} — Click to open Study Calendar`,children:[a.jsx("span",{className:"prism-live-dot"}),a.jsx(Rh,{size:13}),Wb(pe)]}),a.jsxs("button",{className:"btn-prism-primary",style:{padding:"8px 14px",fontSize:12.5},disabled:k,onClick:()=>Lt({field:s,mode:"ml-mock-2027"}),children:[a.jsx(lo,{size:14}),k?"Launching...":"Exam Center"]}),a.jsx(Vb,{candidateName:(g==null?void 0:g.candidateName)||"John Smith",activeField:s,theme:n,onToggleTheme:()=>i(_e=>_e==="dark"?"light":"dark"),license:C,onOpenSettings:()=>I(!0),onOpenCalendar:()=>e("calendar"),onOpenSubscription:()=>{e("home"),setTimeout(()=>{var _e;(_e=document.getElementById("subscription-panel"))==null||_e.scrollIntoView({behavior:"smooth",block:"center"})},120)}})]})]}),a.jsxs("main",{className:"prism-container",children:[G&&a.jsx("div",{className:"glass-card",style:{padding:"12px 18px",marginBottom:18,borderColor:"rgba(239,68,68,0.45)",color:"#ef4444",fontWeight:600},children:G}),a.jsxs("div",{className:"prism-page-enter",children:[t==="home"&&a.jsx(Pb,{activeField:s,fieldName:B,health:h,syllabus:d,mlMetrics:x,license:C,onVerifyLicense:xt,verificationReport:E,progress:g,history:S,onToggleStep:ye,onToggleTopic:je,onUpdateName:Ve,onStartExam:Lt,onNavigate:Jt,loadingExam:k}),t==="syllabus"&&a.jsx(Lb,{activeField:s,fieldName:B,syllabus:d,onStartExam:Lt,loadingExam:k}),t==="papers"&&a.jsx(Ib,{field:s,fieldName:B,papers:y,contentSettings:g==null?void 0:g.contentSettings,bookmarks:c,onToggleBookmark:dt,onStartExam:Lt,loadingExam:k}),t==="ml"&&a.jsx(kb,{activeField:s,fieldName:B,mlMetrics:x,verificationReport:E,onRetrained:()=>nt(s)}),t==="vault"&&a.jsx(Fb,{bookmarks:c,onRemoveBookmark:_e=>u(Pe=>Pe.filter(ce=>ce.qid!==_e)),onClearBookmarks:()=>u([])}),t==="calendar"&&a.jsx(zb,{calendarData:J,sessionStartTime:$,elapsedSeconds:pe,activeField:s,onRefresh:K})]},t)]}),P&&a.jsx(Gb,{progress:g,onSave:Ot,onClose:()=>I(!1)}),Me&&a.jsxs("div",{className:"system-status-popover glass-card",role:"dialog","aria-label":"System Status Details",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,fontWeight:700,fontSize:13},children:[a.jsx("span",{className:"telemetry-dot"}),"System Status & Memory"]}),a.jsx("button",{type:"button",className:"btn-prism-glass btn-prism-sm",style:{padding:"3px 10px",fontSize:11},disabled:ze,onClick:async()=>{Ie(!0);try{await lt.optimizeSystemMemory();const _e=await lt.getSystemMetrics();_e&&ke(Pe=>({...Pe||{},ramMb:_e.appRamMb,heapMb:_e.heapUsedMb,cpuPct:_e.appCpuPct}))}finally{Ie(!1)}},children:ze?"Optimizing...":"Optimize Memory"})]}),a.jsxs("div",{className:"system-status-grid",children:[a.jsxs("div",{className:"system-status-item",children:[a.jsx("span",{className:"prism-muted",children:"App RAM"}),a.jsx("strong",{children:le?`${le.ramMb.toFixed(1)} MB (${le.ramPct.toFixed(1)}%)`:"—"})]}),a.jsxs("div",{className:"system-status-item",children:[a.jsx("span",{className:"prism-muted",children:"App CPU"}),a.jsx("strong",{children:le?`${le.cpuPct.toFixed(1)}% (${le.cores} cores)`:"—"})]}),a.jsxs("div",{className:"system-status-item",children:[a.jsx("span",{className:"prism-muted",children:"JS Heap"}),a.jsx("strong",{children:le?`${le.heapMb.toFixed(1)} MB`:"—"})]}),a.jsxs("div",{className:"system-status-item",children:[a.jsx("span",{className:"prism-muted",children:"Runtime"}),a.jsx("strong",{children:le!=null&&le.isElectron?"Electron Desktop":"Web Studio"})]})]})]}),a.jsxs("footer",{className:"app-telemetry-bar","aria-label":"Application Resource Monitor",children:[a.jsx("div",{className:"app-telemetry-left",children:a.jsxs("button",{type:"button",className:"system-status-btn",onClick:()=>de(_e=>!_e),title:"Click to inspect System Status & Optimize Memory",children:[a.jsx("span",{className:"telemetry-dot"}),a.jsx("span",{children:"System Status"}),a.jsxs("span",{className:"telemetry-sub",children:["• ",le?`${le.ramMb.toFixed(0)} MB | ${le.cpuPct.toFixed(1)}% CPU`:"Loading..."]})]})}),a.jsxs("div",{className:"app-telemetry-metrics",children:[a.jsxs("div",{className:"telemetry-pill",title:"Total RAM used by application",children:[a.jsx(B1,{size:13,className:"telemetry-icon-ram"}),a.jsx("span",{children:"App RAM:"}),a.jsx("strong",{children:le?`${le.ramMb.toFixed(1)} MB`:"—"}),a.jsxs("span",{className:"telemetry-sub",children:["(",le?`${le.ramPct.toFixed(1)}%`:"—",")"]}),a.jsx("span",{className:"telemetry-mini-track",children:a.jsx("span",{className:"telemetry-mini-fill ram",style:{width:`${Math.min(100,Math.max(4,((le==null?void 0:le.ramPct)||0)*4))}%`}})})]}),a.jsxs("div",{className:"telemetry-pill",title:`CPU usage across ${(le==null?void 0:le.cores)??1} cores`,children:[a.jsx(Nh,{size:13,className:"telemetry-icon-cpu"}),a.jsx("span",{children:"App CPU:"}),a.jsx("strong",{children:le?`${le.cpuPct.toFixed(1)}%`:"—"}),a.jsx("span",{className:"telemetry-mini-track",children:a.jsx("span",{className:"telemetry-mini-fill cpu",style:{width:`${Math.min(100,Math.max(4,(le==null?void 0:le.cpuPct)||0))}%`}})})]}),a.jsxs("div",{className:"telemetry-pill telemetry-hide-sm",title:"Node.js V8 Heap Used",children:[a.jsx(Bx,{size:13,style:{color:"#a78bfa"}}),a.jsx("span",{children:"Heap:"}),a.jsx("strong",{children:le?`${le.heapMb.toFixed(1)} MB`:"—"})]})]})]})]})}qu.createRoot(document.getElementById("root")).render(a.jsx(ly.StrictMode,{children:a.jsx(Xb,{})}));
