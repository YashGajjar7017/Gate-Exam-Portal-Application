(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function mv(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Qm={exports:{}},cc={},Zm={exports:{}},at={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ao=Symbol.for("react.element"),gv=Symbol.for("react.portal"),xv=Symbol.for("react.fragment"),vv=Symbol.for("react.strict_mode"),yv=Symbol.for("react.profiler"),_v=Symbol.for("react.provider"),Sv=Symbol.for("react.context"),Mv=Symbol.for("react.forward_ref"),Ev=Symbol.for("react.suspense"),wv=Symbol.for("react.memo"),Tv=Symbol.for("react.lazy"),Oh=Symbol.iterator;function bv(t){return t===null||typeof t!="object"?null:(t=Oh&&t[Oh]||t["@@iterator"],typeof t=="function"?t:null)}var Jm={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},eg=Object.assign,tg={};function Ks(t,e,n){this.props=t,this.context=e,this.refs=tg,this.updater=n||Jm}Ks.prototype.isReactComponent={};Ks.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ks.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function ng(){}ng.prototype=Ks.prototype;function gf(t,e,n){this.props=t,this.context=e,this.refs=tg,this.updater=n||Jm}var xf=gf.prototype=new ng;xf.constructor=gf;eg(xf,Ks.prototype);xf.isPureReactComponent=!0;var zh=Array.isArray,ig=Object.prototype.hasOwnProperty,vf={current:null},rg={key:!0,ref:!0,__self:!0,__source:!0};function sg(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)ig.call(e,i)&&!rg.hasOwnProperty(i)&&(r[i]=e[i]);var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){for(var c=Array(l),u=0;u<l;u++)c[u]=arguments[u+2];r.children=c}if(t&&t.defaultProps)for(i in l=t.defaultProps,l)r[i]===void 0&&(r[i]=l[i]);return{$$typeof:ao,type:t,key:s,ref:o,props:r,_owner:vf.current}}function Av(t,e){return{$$typeof:ao,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function yf(t){return typeof t=="object"&&t!==null&&t.$$typeof===ao}function Cv(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Bh=/\/+/g;function Cc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Cv(""+t.key):e.toString(36)}function ll(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case ao:case gv:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Cc(o,0):i,zh(r)?(n="",t!=null&&(n=t.replace(Bh,"$&/")+"/"),ll(r,e,n,"",function(u){return u})):r!=null&&(yf(r)&&(r=Av(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Bh,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",zh(t))for(var l=0;l<t.length;l++){s=t[l];var c=i+Cc(s,l);o+=ll(s,e,n,c,r)}else if(c=bv(t),typeof c=="function")for(t=c.call(t),l=0;!(s=t.next()).done;)s=s.value,c=i+Cc(s,l++),o+=ll(s,e,n,c,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function So(t,e,n){if(t==null)return t;var i=[],r=0;return ll(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Rv(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var wn={current:null},cl={transition:null},Nv={ReactCurrentDispatcher:wn,ReactCurrentBatchConfig:cl,ReactCurrentOwner:vf};function ag(){throw Error("act(...) is not supported in production builds of React.")}at.Children={map:So,forEach:function(t,e,n){So(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return So(t,function(){e++}),e},toArray:function(t){return So(t,function(e){return e})||[]},only:function(t){if(!yf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};at.Component=Ks;at.Fragment=xv;at.Profiler=yv;at.PureComponent=gf;at.StrictMode=vv;at.Suspense=Ev;at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Nv;at.act=ag;at.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=eg({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=vf.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var l=t.type.defaultProps;for(c in e)ig.call(e,c)&&!rg.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&l!==void 0?l[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){l=Array(c);for(var u=0;u<c;u++)l[u]=arguments[u+2];i.children=l}return{$$typeof:ao,type:t.type,key:r,ref:s,props:i,_owner:o}};at.createContext=function(t){return t={$$typeof:Sv,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:_v,_context:t},t.Consumer=t};at.createElement=sg;at.createFactory=function(t){var e=sg.bind(null,t);return e.type=t,e};at.createRef=function(){return{current:null}};at.forwardRef=function(t){return{$$typeof:Mv,render:t}};at.isValidElement=yf;at.lazy=function(t){return{$$typeof:Tv,_payload:{_status:-1,_result:t},_init:Rv}};at.memo=function(t,e){return{$$typeof:wv,type:t,compare:e===void 0?null:e}};at.startTransition=function(t){var e=cl.transition;cl.transition={};try{t()}finally{cl.transition=e}};at.unstable_act=ag;at.useCallback=function(t,e){return wn.current.useCallback(t,e)};at.useContext=function(t){return wn.current.useContext(t)};at.useDebugValue=function(){};at.useDeferredValue=function(t){return wn.current.useDeferredValue(t)};at.useEffect=function(t,e){return wn.current.useEffect(t,e)};at.useId=function(){return wn.current.useId()};at.useImperativeHandle=function(t,e,n){return wn.current.useImperativeHandle(t,e,n)};at.useInsertionEffect=function(t,e){return wn.current.useInsertionEffect(t,e)};at.useLayoutEffect=function(t,e){return wn.current.useLayoutEffect(t,e)};at.useMemo=function(t,e){return wn.current.useMemo(t,e)};at.useReducer=function(t,e,n){return wn.current.useReducer(t,e,n)};at.useRef=function(t){return wn.current.useRef(t)};at.useState=function(t){return wn.current.useState(t)};at.useSyncExternalStore=function(t,e,n){return wn.current.useSyncExternalStore(t,e,n)};at.useTransition=function(){return wn.current.useTransition()};at.version="18.3.1";Zm.exports=at;var K=Zm.exports;const Pv=mv(K);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lv=K,Iv=Symbol.for("react.element"),Dv=Symbol.for("react.fragment"),kv=Object.prototype.hasOwnProperty,Uv=Lv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Fv={key:!0,ref:!0,__self:!0,__source:!0};function og(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)kv.call(e,i)&&!Fv.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Iv,type:t,key:s,ref:o,props:r,_owner:Uv.current}}cc.Fragment=Dv;cc.jsx=og;cc.jsxs=og;Qm.exports=cc;var a=Qm.exports,Nu={},lg={exports:{}},Vn={},cg={exports:{}},ug={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,j){var q=H.length;H.push(j);e:for(;0<q;){var ne=q-1>>>1,fe=H[ne];if(0<r(fe,j))H[ne]=j,H[q]=fe,q=ne;else break e}}function n(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var j=H[0],q=H.pop();if(q!==j){H[0]=q;e:for(var ne=0,fe=H.length,Ie=fe>>>1;ne<Ie;){var ee=2*(ne+1)-1,ve=H[ee],oe=ee+1,De=H[oe];if(0>r(ve,q))oe<fe&&0>r(De,ve)?(H[ne]=De,H[oe]=q,ne=oe):(H[ne]=ve,H[ee]=q,ne=ee);else if(oe<fe&&0>r(De,q))H[ne]=De,H[oe]=q,ne=oe;else break e}}return j}function r(H,j){var q=H.sortIndex-j.sortIndex;return q!==0?q:H.id-j.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,l=o.now();t.unstable_now=function(){return o.now()-l}}var c=[],u=[],h=1,m=null,d=3,p=!1,y=!1,w=!1,v=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(H){for(var j=n(u);j!==null;){if(j.callback===null)i(u);else if(j.startTime<=H)i(u),j.sortIndex=j.expirationTime,e(c,j);else break;j=n(u)}}function _(H){if(w=!1,M(H),!y)if(n(c)!==null)y=!0,B(T);else{var j=n(u);j!==null&&U(_,j.startTime-H)}}function T(H,j){y=!1,w&&(w=!1,f(S),S=-1),p=!0;var q=d;try{for(M(j),m=n(c);m!==null&&(!(m.expirationTime>j)||H&&!P());){var ne=m.callback;if(typeof ne=="function"){m.callback=null,d=m.priorityLevel;var fe=ne(m.expirationTime<=j);j=t.unstable_now(),typeof fe=="function"?m.callback=fe:m===n(c)&&i(c),M(j)}else i(c);m=n(c)}if(m!==null)var Ie=!0;else{var ee=n(u);ee!==null&&U(_,ee.startTime-j),Ie=!1}return Ie}finally{m=null,d=q,p=!1}}var A=!1,x=null,S=-1,N=5,R=-1;function P(){return!(t.unstable_now()-R<N)}function O(){if(x!==null){var H=t.unstable_now();R=H;var j=!0;try{j=x(!0,H)}finally{j?V():(A=!1,x=null)}}else A=!1}var V;if(typeof g=="function")V=function(){g(O)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,I=D.port2;D.port1.onmessage=O,V=function(){I.postMessage(null)}}else V=function(){v(O,0)};function B(H){x=H,A||(A=!0,V())}function U(H,j){S=v(function(){H(t.unstable_now())},j)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){y||p||(y=!0,B(T))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(H){switch(d){case 1:case 2:case 3:var j=3;break;default:j=d}var q=d;d=j;try{return H()}finally{d=q}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,j){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var q=d;d=H;try{return j()}finally{d=q}},t.unstable_scheduleCallback=function(H,j,q){var ne=t.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?ne+q:ne):q=ne,H){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=q+fe,H={id:h++,callback:j,priorityLevel:H,startTime:q,expirationTime:fe,sortIndex:-1},q>ne?(H.sortIndex=q,e(u,H),n(c)===null&&H===n(u)&&(w?(f(S),S=-1):w=!0,U(_,q-ne))):(H.sortIndex=fe,e(c,H),y||p||(y=!0,B(T))),H},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(H){var j=d;return function(){var q=d;d=j;try{return H.apply(this,arguments)}finally{d=q}}}})(ug);cg.exports=ug;var Ov=cg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zv=K,Gn=Ov;function xe(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var dg=new Set,Fa={};function es(t,e){Os(t,e),Os(t+"Capture",e)}function Os(t,e){for(Fa[t]=e,t=0;t<e.length;t++)dg.add(e[t])}var $i=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Pu=Object.prototype.hasOwnProperty,Bv=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,jh={},Hh={};function jv(t){return Pu.call(Hh,t)?!0:Pu.call(jh,t)?!1:Bv.test(t)?Hh[t]=!0:(jh[t]=!0,!1)}function Hv(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Gv(t,e,n,i){if(e===null||typeof e>"u"||Hv(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Tn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var fn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){fn[t]=new Tn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];fn[e]=new Tn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){fn[t]=new Tn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){fn[t]=new Tn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){fn[t]=new Tn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){fn[t]=new Tn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){fn[t]=new Tn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){fn[t]=new Tn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){fn[t]=new Tn(t,5,!1,t.toLowerCase(),null,!1,!1)});var _f=/[\-:]([a-z])/g;function Sf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(_f,Sf);fn[e]=new Tn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(_f,Sf);fn[e]=new Tn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(_f,Sf);fn[e]=new Tn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){fn[t]=new Tn(t,1,!1,t.toLowerCase(),null,!1,!1)});fn.xlinkHref=new Tn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){fn[t]=new Tn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Mf(t,e,n,i){var r=fn.hasOwnProperty(e)?fn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Gv(e,n,r,i)&&(n=null),i||r===null?jv(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Zi=zv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Mo=Symbol.for("react.element"),vs=Symbol.for("react.portal"),ys=Symbol.for("react.fragment"),Ef=Symbol.for("react.strict_mode"),Lu=Symbol.for("react.profiler"),fg=Symbol.for("react.provider"),hg=Symbol.for("react.context"),wf=Symbol.for("react.forward_ref"),Iu=Symbol.for("react.suspense"),Du=Symbol.for("react.suspense_list"),Tf=Symbol.for("react.memo"),ar=Symbol.for("react.lazy"),pg=Symbol.for("react.offscreen"),Gh=Symbol.iterator;function oa(t){return t===null||typeof t!="object"?null:(t=Gh&&t[Gh]||t["@@iterator"],typeof t=="function"?t:null)}var zt=Object.assign,Rc;function Sa(t){if(Rc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Rc=e&&e[1]||""}return`
`+Rc+t}var Nc=!1;function Pc(t,e){if(!t||Nc)return"";Nc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,l=s.length-1;1<=o&&0<=l&&r[o]!==s[l];)l--;for(;1<=o&&0<=l;o--,l--)if(r[o]!==s[l]){if(o!==1||l!==1)do if(o--,l--,0>l||r[o]!==s[l]){var c=`
`+r[o].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=o&&0<=l);break}}}finally{Nc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Sa(t):""}function Vv(t){switch(t.tag){case 5:return Sa(t.type);case 16:return Sa("Lazy");case 13:return Sa("Suspense");case 19:return Sa("SuspenseList");case 0:case 2:case 15:return t=Pc(t.type,!1),t;case 11:return t=Pc(t.type.render,!1),t;case 1:return t=Pc(t.type,!0),t;default:return""}}function ku(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ys:return"Fragment";case vs:return"Portal";case Lu:return"Profiler";case Ef:return"StrictMode";case Iu:return"Suspense";case Du:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case hg:return(t.displayName||"Context")+".Consumer";case fg:return(t._context.displayName||"Context")+".Provider";case wf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Tf:return e=t.displayName||null,e!==null?e:ku(t.type)||"Memo";case ar:e=t._payload,t=t._init;try{return ku(t(e))}catch{}}return null}function Wv(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ku(e);case 8:return e===Ef?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function wr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function mg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Xv(t){var e=mg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Eo(t){t._valueTracker||(t._valueTracker=Xv(t))}function gg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=mg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Al(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Uu(t,e){var n=e.checked;return zt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Vh(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=wr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function xg(t,e){e=e.checked,e!=null&&Mf(t,"checked",e,!1)}function Fu(t,e){xg(t,e);var n=wr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Ou(t,e.type,n):e.hasOwnProperty("defaultValue")&&Ou(t,e.type,wr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Wh(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Ou(t,e,n){(e!=="number"||Al(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Ma=Array.isArray;function Ns(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+wr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function zu(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(xe(91));return zt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Xh(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(xe(92));if(Ma(n)){if(1<n.length)throw Error(xe(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:wr(n)}}function vg(t,e){var n=wr(e.value),i=wr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function qh(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function yg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Bu(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?yg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var wo,_g=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(wo=wo||document.createElement("div"),wo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=wo.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Oa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Aa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qv=["Webkit","ms","Moz","O"];Object.keys(Aa).forEach(function(t){qv.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Aa[e]=Aa[t]})});function Sg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Aa.hasOwnProperty(t)&&Aa[t]?(""+e).trim():e+"px"}function Mg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Sg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var $v=zt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ju(t,e){if(e){if($v[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(xe(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(xe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(xe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(xe(62))}}function Hu(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gu=null;function bf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Vu=null,Ps=null,Ls=null;function $h(t){if(t=co(t)){if(typeof Vu!="function")throw Error(xe(280));var e=t.stateNode;e&&(e=pc(e),Vu(t.stateNode,t.type,e))}}function Eg(t){Ps?Ls?Ls.push(t):Ls=[t]:Ps=t}function wg(){if(Ps){var t=Ps,e=Ls;if(Ls=Ps=null,$h(t),e)for(t=0;t<e.length;t++)$h(e[t])}}function Tg(t,e){return t(e)}function bg(){}var Lc=!1;function Ag(t,e,n){if(Lc)return t(e,n);Lc=!0;try{return Tg(t,e,n)}finally{Lc=!1,(Ps!==null||Ls!==null)&&(bg(),wg())}}function za(t,e){var n=t.stateNode;if(n===null)return null;var i=pc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(xe(231,e,typeof n));return n}var Wu=!1;if($i)try{var la={};Object.defineProperty(la,"passive",{get:function(){Wu=!0}}),window.addEventListener("test",la,la),window.removeEventListener("test",la,la)}catch{Wu=!1}function Yv(t,e,n,i,r,s,o,l,c){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(h){this.onError(h)}}var Ca=!1,Cl=null,Rl=!1,Xu=null,Kv={onError:function(t){Ca=!0,Cl=t}};function Qv(t,e,n,i,r,s,o,l,c){Ca=!1,Cl=null,Yv.apply(Kv,arguments)}function Zv(t,e,n,i,r,s,o,l,c){if(Qv.apply(this,arguments),Ca){if(Ca){var u=Cl;Ca=!1,Cl=null}else throw Error(xe(198));Rl||(Rl=!0,Xu=u)}}function ts(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Cg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Yh(t){if(ts(t)!==t)throw Error(xe(188))}function Jv(t){var e=t.alternate;if(!e){if(e=ts(t),e===null)throw Error(xe(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Yh(r),t;if(s===i)return Yh(r),e;s=s.sibling}throw Error(xe(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,l=r.child;l;){if(l===n){o=!0,n=r,i=s;break}if(l===i){o=!0,i=r,n=s;break}l=l.sibling}if(!o){for(l=s.child;l;){if(l===n){o=!0,n=s,i=r;break}if(l===i){o=!0,i=s,n=r;break}l=l.sibling}if(!o)throw Error(xe(189))}}if(n.alternate!==i)throw Error(xe(190))}if(n.tag!==3)throw Error(xe(188));return n.stateNode.current===n?t:e}function Rg(t){return t=Jv(t),t!==null?Ng(t):null}function Ng(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Ng(t);if(e!==null)return e;t=t.sibling}return null}var Pg=Gn.unstable_scheduleCallback,Kh=Gn.unstable_cancelCallback,ey=Gn.unstable_shouldYield,ty=Gn.unstable_requestPaint,Gt=Gn.unstable_now,ny=Gn.unstable_getCurrentPriorityLevel,Af=Gn.unstable_ImmediatePriority,Lg=Gn.unstable_UserBlockingPriority,Nl=Gn.unstable_NormalPriority,iy=Gn.unstable_LowPriority,Ig=Gn.unstable_IdlePriority,uc=null,wi=null;function ry(t){if(wi&&typeof wi.onCommitFiberRoot=="function")try{wi.onCommitFiberRoot(uc,t,void 0,(t.current.flags&128)===128)}catch{}}var hi=Math.clz32?Math.clz32:oy,sy=Math.log,ay=Math.LN2;function oy(t){return t>>>=0,t===0?32:31-(sy(t)/ay|0)|0}var To=64,bo=4194304;function Ea(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Pl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var l=o&~r;l!==0?i=Ea(l):(s&=o,s!==0&&(i=Ea(s)))}else o=n&~r,o!==0?i=Ea(o):s!==0&&(i=Ea(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-hi(e),r=1<<n,i|=t[n],e&=~r;return i}function ly(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cy(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-hi(s),l=1<<o,c=r[o];c===-1?(!(l&n)||l&i)&&(r[o]=ly(l,e)):c<=e&&(t.expiredLanes|=l),s&=~l}}function qu(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Dg(){var t=To;return To<<=1,!(To&4194240)&&(To=64),t}function Ic(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function oo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-hi(e),t[e]=n}function uy(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-hi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Cf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-hi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Et=0;function kg(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Ug,Rf,Fg,Og,zg,$u=!1,Ao=[],gr=null,xr=null,vr=null,Ba=new Map,ja=new Map,cr=[],dy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Qh(t,e){switch(t){case"focusin":case"focusout":gr=null;break;case"dragenter":case"dragleave":xr=null;break;case"mouseover":case"mouseout":vr=null;break;case"pointerover":case"pointerout":Ba.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ja.delete(e.pointerId)}}function ca(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=co(e),e!==null&&Rf(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function fy(t,e,n,i,r){switch(e){case"focusin":return gr=ca(gr,t,e,n,i,r),!0;case"dragenter":return xr=ca(xr,t,e,n,i,r),!0;case"mouseover":return vr=ca(vr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Ba.set(s,ca(Ba.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ja.set(s,ca(ja.get(s)||null,t,e,n,i,r)),!0}return!1}function Bg(t){var e=zr(t.target);if(e!==null){var n=ts(e);if(n!==null){if(e=n.tag,e===13){if(e=Cg(n),e!==null){t.blockedOn=e,zg(t.priority,function(){Fg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ul(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Yu(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Gu=i,n.target.dispatchEvent(i),Gu=null}else return e=co(n),e!==null&&Rf(e),t.blockedOn=n,!1;e.shift()}return!0}function Zh(t,e,n){ul(t)&&n.delete(e)}function hy(){$u=!1,gr!==null&&ul(gr)&&(gr=null),xr!==null&&ul(xr)&&(xr=null),vr!==null&&ul(vr)&&(vr=null),Ba.forEach(Zh),ja.forEach(Zh)}function ua(t,e){t.blockedOn===e&&(t.blockedOn=null,$u||($u=!0,Gn.unstable_scheduleCallback(Gn.unstable_NormalPriority,hy)))}function Ha(t){function e(r){return ua(r,t)}if(0<Ao.length){ua(Ao[0],t);for(var n=1;n<Ao.length;n++){var i=Ao[n];i.blockedOn===t&&(i.blockedOn=null)}}for(gr!==null&&ua(gr,t),xr!==null&&ua(xr,t),vr!==null&&ua(vr,t),Ba.forEach(e),ja.forEach(e),n=0;n<cr.length;n++)i=cr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<cr.length&&(n=cr[0],n.blockedOn===null);)Bg(n),n.blockedOn===null&&cr.shift()}var Is=Zi.ReactCurrentBatchConfig,Ll=!0;function py(t,e,n,i){var r=Et,s=Is.transition;Is.transition=null;try{Et=1,Nf(t,e,n,i)}finally{Et=r,Is.transition=s}}function my(t,e,n,i){var r=Et,s=Is.transition;Is.transition=null;try{Et=4,Nf(t,e,n,i)}finally{Et=r,Is.transition=s}}function Nf(t,e,n,i){if(Ll){var r=Yu(t,e,n,i);if(r===null)Gc(t,e,i,Il,n),Qh(t,i);else if(fy(r,t,e,n,i))i.stopPropagation();else if(Qh(t,i),e&4&&-1<dy.indexOf(t)){for(;r!==null;){var s=co(r);if(s!==null&&Ug(s),s=Yu(t,e,n,i),s===null&&Gc(t,e,i,Il,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Gc(t,e,i,null,n)}}var Il=null;function Yu(t,e,n,i){if(Il=null,t=bf(i),t=zr(t),t!==null)if(e=ts(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Cg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Il=t,null}function jg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ny()){case Af:return 1;case Lg:return 4;case Nl:case iy:return 16;case Ig:return 536870912;default:return 16}default:return 16}}var fr=null,Pf=null,dl=null;function Hg(){if(dl)return dl;var t,e=Pf,n=e.length,i,r="value"in fr?fr.value:fr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return dl=r.slice(t,1<i?1-i:void 0)}function fl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Co(){return!0}function Jh(){return!1}function Wn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Co:Jh,this.isPropagationStopped=Jh,this}return zt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Co)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Co)},persist:function(){},isPersistent:Co}),e}var Qs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lf=Wn(Qs),lo=zt({},Qs,{view:0,detail:0}),gy=Wn(lo),Dc,kc,da,dc=zt({},lo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:If,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==da&&(da&&t.type==="mousemove"?(Dc=t.screenX-da.screenX,kc=t.screenY-da.screenY):kc=Dc=0,da=t),Dc)},movementY:function(t){return"movementY"in t?t.movementY:kc}}),ep=Wn(dc),xy=zt({},dc,{dataTransfer:0}),vy=Wn(xy),yy=zt({},lo,{relatedTarget:0}),Uc=Wn(yy),_y=zt({},Qs,{animationName:0,elapsedTime:0,pseudoElement:0}),Sy=Wn(_y),My=zt({},Qs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Ey=Wn(My),wy=zt({},Qs,{data:0}),tp=Wn(wy),Ty={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},by={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ay={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Cy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Ay[t])?!!e[t]:!1}function If(){return Cy}var Ry=zt({},lo,{key:function(t){if(t.key){var e=Ty[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?by[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:If,charCode:function(t){return t.type==="keypress"?fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ny=Wn(Ry),Py=zt({},dc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),np=Wn(Py),Ly=zt({},lo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:If}),Iy=Wn(Ly),Dy=zt({},Qs,{propertyName:0,elapsedTime:0,pseudoElement:0}),ky=Wn(Dy),Uy=zt({},dc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Fy=Wn(Uy),Oy=[9,13,27,32],Df=$i&&"CompositionEvent"in window,Ra=null;$i&&"documentMode"in document&&(Ra=document.documentMode);var zy=$i&&"TextEvent"in window&&!Ra,Gg=$i&&(!Df||Ra&&8<Ra&&11>=Ra),ip=" ",rp=!1;function Vg(t,e){switch(t){case"keyup":return Oy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var _s=!1;function By(t,e){switch(t){case"compositionend":return Wg(e);case"keypress":return e.which!==32?null:(rp=!0,ip);case"textInput":return t=e.data,t===ip&&rp?null:t;default:return null}}function jy(t,e){if(_s)return t==="compositionend"||!Df&&Vg(t,e)?(t=Hg(),dl=Pf=fr=null,_s=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Gg&&e.locale!=="ko"?null:e.data;default:return null}}var Hy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Hy[t.type]:e==="textarea"}function Xg(t,e,n,i){Eg(i),e=Dl(e,"onChange"),0<e.length&&(n=new Lf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Na=null,Ga=null;function Gy(t){i0(t,0)}function fc(t){var e=Es(t);if(gg(e))return t}function Vy(t,e){if(t==="change")return e}var qg=!1;if($i){var Fc;if($i){var Oc="oninput"in document;if(!Oc){var ap=document.createElement("div");ap.setAttribute("oninput","return;"),Oc=typeof ap.oninput=="function"}Fc=Oc}else Fc=!1;qg=Fc&&(!document.documentMode||9<document.documentMode)}function op(){Na&&(Na.detachEvent("onpropertychange",$g),Ga=Na=null)}function $g(t){if(t.propertyName==="value"&&fc(Ga)){var e=[];Xg(e,Ga,t,bf(t)),Ag(Gy,e)}}function Wy(t,e,n){t==="focusin"?(op(),Na=e,Ga=n,Na.attachEvent("onpropertychange",$g)):t==="focusout"&&op()}function Xy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return fc(Ga)}function qy(t,e){if(t==="click")return fc(e)}function $y(t,e){if(t==="input"||t==="change")return fc(e)}function Yy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var mi=typeof Object.is=="function"?Object.is:Yy;function Va(t,e){if(mi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Pu.call(e,r)||!mi(t[r],e[r]))return!1}return!0}function lp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function cp(t,e){var n=lp(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=lp(n)}}function Yg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Yg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Kg(){for(var t=window,e=Al();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Al(t.document)}return e}function kf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Ky(t){var e=Kg(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Yg(n.ownerDocument.documentElement,n)){if(i!==null&&kf(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=cp(n,s);var o=cp(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Qy=$i&&"documentMode"in document&&11>=document.documentMode,Ss=null,Ku=null,Pa=null,Qu=!1;function up(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Qu||Ss==null||Ss!==Al(i)||(i=Ss,"selectionStart"in i&&kf(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Pa&&Va(Pa,i)||(Pa=i,i=Dl(Ku,"onSelect"),0<i.length&&(e=new Lf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ss)))}function Ro(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ms={animationend:Ro("Animation","AnimationEnd"),animationiteration:Ro("Animation","AnimationIteration"),animationstart:Ro("Animation","AnimationStart"),transitionend:Ro("Transition","TransitionEnd")},zc={},Qg={};$i&&(Qg=document.createElement("div").style,"AnimationEvent"in window||(delete Ms.animationend.animation,delete Ms.animationiteration.animation,delete Ms.animationstart.animation),"TransitionEvent"in window||delete Ms.transitionend.transition);function hc(t){if(zc[t])return zc[t];if(!Ms[t])return t;var e=Ms[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Qg)return zc[t]=e[n];return t}var Zg=hc("animationend"),Jg=hc("animationiteration"),e0=hc("animationstart"),t0=hc("transitionend"),n0=new Map,dp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Cr(t,e){n0.set(t,e),es(e,[t])}for(var Bc=0;Bc<dp.length;Bc++){var jc=dp[Bc],Zy=jc.toLowerCase(),Jy=jc[0].toUpperCase()+jc.slice(1);Cr(Zy,"on"+Jy)}Cr(Zg,"onAnimationEnd");Cr(Jg,"onAnimationIteration");Cr(e0,"onAnimationStart");Cr("dblclick","onDoubleClick");Cr("focusin","onFocus");Cr("focusout","onBlur");Cr(t0,"onTransitionEnd");Os("onMouseEnter",["mouseout","mouseover"]);Os("onMouseLeave",["mouseout","mouseover"]);Os("onPointerEnter",["pointerout","pointerover"]);Os("onPointerLeave",["pointerout","pointerover"]);es("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));es("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));es("onBeforeInput",["compositionend","keypress","textInput","paste"]);es("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));es("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));es("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),e_=new Set("cancel close invalid load scroll toggle".split(" ").concat(wa));function fp(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Zv(i,e,void 0,t),t.currentTarget=null}function i0(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var l=i[o],c=l.instance,u=l.currentTarget;if(l=l.listener,c!==s&&r.isPropagationStopped())break e;fp(r,l,u),s=c}else for(o=0;o<i.length;o++){if(l=i[o],c=l.instance,u=l.currentTarget,l=l.listener,c!==s&&r.isPropagationStopped())break e;fp(r,l,u),s=c}}}if(Rl)throw t=Xu,Rl=!1,Xu=null,t}function Ct(t,e){var n=e[nd];n===void 0&&(n=e[nd]=new Set);var i=t+"__bubble";n.has(i)||(r0(e,t,2,!1),n.add(i))}function Hc(t,e,n){var i=0;e&&(i|=4),r0(n,t,i,e)}var No="_reactListening"+Math.random().toString(36).slice(2);function Wa(t){if(!t[No]){t[No]=!0,dg.forEach(function(n){n!=="selectionchange"&&(e_.has(n)||Hc(n,!1,t),Hc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[No]||(e[No]=!0,Hc("selectionchange",!1,e))}}function r0(t,e,n,i){switch(jg(e)){case 1:var r=py;break;case 4:r=my;break;default:r=Nf}n=r.bind(null,e,n,t),r=void 0,!Wu||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Gc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var l=i.stateNode.containerInfo;if(l===r||l.nodeType===8&&l.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;o=o.return}for(;l!==null;){if(o=zr(l),o===null)return;if(c=o.tag,c===5||c===6){i=s=o;continue e}l=l.parentNode}}i=i.return}Ag(function(){var u=s,h=bf(n),m=[];e:{var d=n0.get(t);if(d!==void 0){var p=Lf,y=t;switch(t){case"keypress":if(fl(n)===0)break e;case"keydown":case"keyup":p=Ny;break;case"focusin":y="focus",p=Uc;break;case"focusout":y="blur",p=Uc;break;case"beforeblur":case"afterblur":p=Uc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=ep;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=vy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=Iy;break;case Zg:case Jg:case e0:p=Sy;break;case t0:p=ky;break;case"scroll":p=gy;break;case"wheel":p=Fy;break;case"copy":case"cut":case"paste":p=Ey;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=np}var w=(e&4)!==0,v=!w&&t==="scroll",f=w?d!==null?d+"Capture":null:d;w=[];for(var g=u,M;g!==null;){M=g;var _=M.stateNode;if(M.tag===5&&_!==null&&(M=_,f!==null&&(_=za(g,f),_!=null&&w.push(Xa(g,_,M)))),v)break;g=g.return}0<w.length&&(d=new p(d,y,null,n,h),m.push({event:d,listeners:w}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==Gu&&(y=n.relatedTarget||n.fromElement)&&(zr(y)||y[Yi]))break e;if((p||d)&&(d=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,p?(y=n.relatedTarget||n.toElement,p=u,y=y?zr(y):null,y!==null&&(v=ts(y),y!==v||y.tag!==5&&y.tag!==6)&&(y=null)):(p=null,y=u),p!==y)){if(w=ep,_="onMouseLeave",f="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(w=np,_="onPointerLeave",f="onPointerEnter",g="pointer"),v=p==null?d:Es(p),M=y==null?d:Es(y),d=new w(_,g+"leave",p,n,h),d.target=v,d.relatedTarget=M,_=null,zr(h)===u&&(w=new w(f,g+"enter",y,n,h),w.target=M,w.relatedTarget=v,_=w),v=_,p&&y)t:{for(w=p,f=y,g=0,M=w;M;M=rs(M))g++;for(M=0,_=f;_;_=rs(_))M++;for(;0<g-M;)w=rs(w),g--;for(;0<M-g;)f=rs(f),M--;for(;g--;){if(w===f||f!==null&&w===f.alternate)break t;w=rs(w),f=rs(f)}w=null}else w=null;p!==null&&hp(m,d,p,w,!1),y!==null&&v!==null&&hp(m,v,y,w,!0)}}e:{if(d=u?Es(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var T=Vy;else if(sp(d))if(qg)T=$y;else{T=Xy;var A=Wy}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(T=qy);if(T&&(T=T(t,u))){Xg(m,T,n,h);break e}A&&A(t,d,u),t==="focusout"&&(A=d._wrapperState)&&A.controlled&&d.type==="number"&&Ou(d,"number",d.value)}switch(A=u?Es(u):window,t){case"focusin":(sp(A)||A.contentEditable==="true")&&(Ss=A,Ku=u,Pa=null);break;case"focusout":Pa=Ku=Ss=null;break;case"mousedown":Qu=!0;break;case"contextmenu":case"mouseup":case"dragend":Qu=!1,up(m,n,h);break;case"selectionchange":if(Qy)break;case"keydown":case"keyup":up(m,n,h)}var x;if(Df)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else _s?Vg(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(Gg&&n.locale!=="ko"&&(_s||S!=="onCompositionStart"?S==="onCompositionEnd"&&_s&&(x=Hg()):(fr=h,Pf="value"in fr?fr.value:fr.textContent,_s=!0)),A=Dl(u,S),0<A.length&&(S=new tp(S,t,null,n,h),m.push({event:S,listeners:A}),x?S.data=x:(x=Wg(n),x!==null&&(S.data=x)))),(x=zy?By(t,n):jy(t,n))&&(u=Dl(u,"onBeforeInput"),0<u.length&&(h=new tp("onBeforeInput","beforeinput",null,n,h),m.push({event:h,listeners:u}),h.data=x))}i0(m,e)})}function Xa(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Dl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=za(t,n),s!=null&&i.unshift(Xa(t,s,r)),s=za(t,e),s!=null&&i.push(Xa(t,s,r))),t=t.return}return i}function rs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function hp(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var l=n,c=l.alternate,u=l.stateNode;if(c!==null&&c===i)break;l.tag===5&&u!==null&&(l=u,r?(c=za(n,s),c!=null&&o.unshift(Xa(n,c,l))):r||(c=za(n,s),c!=null&&o.push(Xa(n,c,l)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var t_=/\r\n?/g,n_=/\u0000|\uFFFD/g;function pp(t){return(typeof t=="string"?t:""+t).replace(t_,`
`).replace(n_,"")}function Po(t,e,n){if(e=pp(e),pp(t)!==e&&n)throw Error(xe(425))}function kl(){}var Zu=null,Ju=null;function ed(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var td=typeof setTimeout=="function"?setTimeout:void 0,i_=typeof clearTimeout=="function"?clearTimeout:void 0,mp=typeof Promise=="function"?Promise:void 0,r_=typeof queueMicrotask=="function"?queueMicrotask:typeof mp<"u"?function(t){return mp.resolve(null).then(t).catch(s_)}:td;function s_(t){setTimeout(function(){throw t})}function Vc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Ha(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Ha(e)}function yr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function gp(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Zs=Math.random().toString(36).slice(2),Si="__reactFiber$"+Zs,qa="__reactProps$"+Zs,Yi="__reactContainer$"+Zs,nd="__reactEvents$"+Zs,a_="__reactListeners$"+Zs,o_="__reactHandles$"+Zs;function zr(t){var e=t[Si];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Yi]||n[Si]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=gp(t);t!==null;){if(n=t[Si])return n;t=gp(t)}return e}t=n,n=t.parentNode}return null}function co(t){return t=t[Si]||t[Yi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Es(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(xe(33))}function pc(t){return t[qa]||null}var id=[],ws=-1;function Rr(t){return{current:t}}function Rt(t){0>ws||(t.current=id[ws],id[ws]=null,ws--)}function At(t,e){ws++,id[ws]=t.current,t.current=e}var Tr={},yn=Rr(Tr),Nn=Rr(!1),Wr=Tr;function zs(t,e){var n=t.type.contextTypes;if(!n)return Tr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Pn(t){return t=t.childContextTypes,t!=null}function Ul(){Rt(Nn),Rt(yn)}function xp(t,e,n){if(yn.current!==Tr)throw Error(xe(168));At(yn,e),At(Nn,n)}function s0(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(xe(108,Wv(t)||"Unknown",r));return zt({},n,i)}function Fl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Tr,Wr=yn.current,At(yn,t),At(Nn,Nn.current),!0}function vp(t,e,n){var i=t.stateNode;if(!i)throw Error(xe(169));n?(t=s0(t,e,Wr),i.__reactInternalMemoizedMergedChildContext=t,Rt(Nn),Rt(yn),At(yn,t)):Rt(Nn),At(Nn,n)}var Bi=null,mc=!1,Wc=!1;function a0(t){Bi===null?Bi=[t]:Bi.push(t)}function l_(t){mc=!0,a0(t)}function Nr(){if(!Wc&&Bi!==null){Wc=!0;var t=0,e=Et;try{var n=Bi;for(Et=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Bi=null,mc=!1}catch(r){throw Bi!==null&&(Bi=Bi.slice(t+1)),Pg(Af,Nr),r}finally{Et=e,Wc=!1}}return null}var Ts=[],bs=0,Ol=null,zl=0,Yn=[],Kn=0,Xr=null,Hi=1,Gi="";function Fr(t,e){Ts[bs++]=zl,Ts[bs++]=Ol,Ol=t,zl=e}function o0(t,e,n){Yn[Kn++]=Hi,Yn[Kn++]=Gi,Yn[Kn++]=Xr,Xr=t;var i=Hi;t=Gi;var r=32-hi(i)-1;i&=~(1<<r),n+=1;var s=32-hi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Hi=1<<32-hi(e)+r|n<<r|i,Gi=s+t}else Hi=1<<s|n<<r|i,Gi=t}function Uf(t){t.return!==null&&(Fr(t,1),o0(t,1,0))}function Ff(t){for(;t===Ol;)Ol=Ts[--bs],Ts[bs]=null,zl=Ts[--bs],Ts[bs]=null;for(;t===Xr;)Xr=Yn[--Kn],Yn[Kn]=null,Gi=Yn[--Kn],Yn[Kn]=null,Hi=Yn[--Kn],Yn[Kn]=null}var Hn=null,jn=null,Lt=!1,ui=null;function l0(t,e){var n=Qn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function yp(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Hn=t,jn=yr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Hn=t,jn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Xr!==null?{id:Hi,overflow:Gi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Qn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Hn=t,jn=null,!0):!1;default:return!1}}function rd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function sd(t){if(Lt){var e=jn;if(e){var n=e;if(!yp(t,e)){if(rd(t))throw Error(xe(418));e=yr(n.nextSibling);var i=Hn;e&&yp(t,e)?l0(i,n):(t.flags=t.flags&-4097|2,Lt=!1,Hn=t)}}else{if(rd(t))throw Error(xe(418));t.flags=t.flags&-4097|2,Lt=!1,Hn=t}}}function _p(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Hn=t}function Lo(t){if(t!==Hn)return!1;if(!Lt)return _p(t),Lt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!ed(t.type,t.memoizedProps)),e&&(e=jn)){if(rd(t))throw c0(),Error(xe(418));for(;e;)l0(t,e),e=yr(e.nextSibling)}if(_p(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(xe(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){jn=yr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}jn=null}}else jn=Hn?yr(t.stateNode.nextSibling):null;return!0}function c0(){for(var t=jn;t;)t=yr(t.nextSibling)}function Bs(){jn=Hn=null,Lt=!1}function Of(t){ui===null?ui=[t]:ui.push(t)}var c_=Zi.ReactCurrentBatchConfig;function fa(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(xe(309));var i=n.stateNode}if(!i)throw Error(xe(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var l=r.refs;o===null?delete l[s]:l[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(xe(284));if(!n._owner)throw Error(xe(290,t))}return t}function Io(t,e){throw t=Object.prototype.toString.call(e),Error(xe(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Sp(t){var e=t._init;return e(t._payload)}function u0(t){function e(f,g){if(t){var M=f.deletions;M===null?(f.deletions=[g],f.flags|=16):M.push(g)}}function n(f,g){if(!t)return null;for(;g!==null;)e(f,g),g=g.sibling;return null}function i(f,g){for(f=new Map;g!==null;)g.key!==null?f.set(g.key,g):f.set(g.index,g),g=g.sibling;return f}function r(f,g){return f=Er(f,g),f.index=0,f.sibling=null,f}function s(f,g,M){return f.index=M,t?(M=f.alternate,M!==null?(M=M.index,M<g?(f.flags|=2,g):M):(f.flags|=2,g)):(f.flags|=1048576,g)}function o(f){return t&&f.alternate===null&&(f.flags|=2),f}function l(f,g,M,_){return g===null||g.tag!==6?(g=Zc(M,f.mode,_),g.return=f,g):(g=r(g,M),g.return=f,g)}function c(f,g,M,_){var T=M.type;return T===ys?h(f,g,M.props.children,_,M.key):g!==null&&(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===ar&&Sp(T)===g.type)?(_=r(g,M.props),_.ref=fa(f,g,M),_.return=f,_):(_=yl(M.type,M.key,M.props,null,f.mode,_),_.ref=fa(f,g,M),_.return=f,_)}function u(f,g,M,_){return g===null||g.tag!==4||g.stateNode.containerInfo!==M.containerInfo||g.stateNode.implementation!==M.implementation?(g=Jc(M,f.mode,_),g.return=f,g):(g=r(g,M.children||[]),g.return=f,g)}function h(f,g,M,_,T){return g===null||g.tag!==7?(g=Gr(M,f.mode,_,T),g.return=f,g):(g=r(g,M),g.return=f,g)}function m(f,g,M){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Zc(""+g,f.mode,M),g.return=f,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Mo:return M=yl(g.type,g.key,g.props,null,f.mode,M),M.ref=fa(f,null,g),M.return=f,M;case vs:return g=Jc(g,f.mode,M),g.return=f,g;case ar:var _=g._init;return m(f,_(g._payload),M)}if(Ma(g)||oa(g))return g=Gr(g,f.mode,M,null),g.return=f,g;Io(f,g)}return null}function d(f,g,M,_){var T=g!==null?g.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return T!==null?null:l(f,g,""+M,_);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Mo:return M.key===T?c(f,g,M,_):null;case vs:return M.key===T?u(f,g,M,_):null;case ar:return T=M._init,d(f,g,T(M._payload),_)}if(Ma(M)||oa(M))return T!==null?null:h(f,g,M,_,null);Io(f,M)}return null}function p(f,g,M,_,T){if(typeof _=="string"&&_!==""||typeof _=="number")return f=f.get(M)||null,l(g,f,""+_,T);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Mo:return f=f.get(_.key===null?M:_.key)||null,c(g,f,_,T);case vs:return f=f.get(_.key===null?M:_.key)||null,u(g,f,_,T);case ar:var A=_._init;return p(f,g,M,A(_._payload),T)}if(Ma(_)||oa(_))return f=f.get(M)||null,h(g,f,_,T,null);Io(g,_)}return null}function y(f,g,M,_){for(var T=null,A=null,x=g,S=g=0,N=null;x!==null&&S<M.length;S++){x.index>S?(N=x,x=null):N=x.sibling;var R=d(f,x,M[S],_);if(R===null){x===null&&(x=N);break}t&&x&&R.alternate===null&&e(f,x),g=s(R,g,S),A===null?T=R:A.sibling=R,A=R,x=N}if(S===M.length)return n(f,x),Lt&&Fr(f,S),T;if(x===null){for(;S<M.length;S++)x=m(f,M[S],_),x!==null&&(g=s(x,g,S),A===null?T=x:A.sibling=x,A=x);return Lt&&Fr(f,S),T}for(x=i(f,x);S<M.length;S++)N=p(x,f,S,M[S],_),N!==null&&(t&&N.alternate!==null&&x.delete(N.key===null?S:N.key),g=s(N,g,S),A===null?T=N:A.sibling=N,A=N);return t&&x.forEach(function(P){return e(f,P)}),Lt&&Fr(f,S),T}function w(f,g,M,_){var T=oa(M);if(typeof T!="function")throw Error(xe(150));if(M=T.call(M),M==null)throw Error(xe(151));for(var A=T=null,x=g,S=g=0,N=null,R=M.next();x!==null&&!R.done;S++,R=M.next()){x.index>S?(N=x,x=null):N=x.sibling;var P=d(f,x,R.value,_);if(P===null){x===null&&(x=N);break}t&&x&&P.alternate===null&&e(f,x),g=s(P,g,S),A===null?T=P:A.sibling=P,A=P,x=N}if(R.done)return n(f,x),Lt&&Fr(f,S),T;if(x===null){for(;!R.done;S++,R=M.next())R=m(f,R.value,_),R!==null&&(g=s(R,g,S),A===null?T=R:A.sibling=R,A=R);return Lt&&Fr(f,S),T}for(x=i(f,x);!R.done;S++,R=M.next())R=p(x,f,S,R.value,_),R!==null&&(t&&R.alternate!==null&&x.delete(R.key===null?S:R.key),g=s(R,g,S),A===null?T=R:A.sibling=R,A=R);return t&&x.forEach(function(O){return e(f,O)}),Lt&&Fr(f,S),T}function v(f,g,M,_){if(typeof M=="object"&&M!==null&&M.type===ys&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case Mo:e:{for(var T=M.key,A=g;A!==null;){if(A.key===T){if(T=M.type,T===ys){if(A.tag===7){n(f,A.sibling),g=r(A,M.props.children),g.return=f,f=g;break e}}else if(A.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===ar&&Sp(T)===A.type){n(f,A.sibling),g=r(A,M.props),g.ref=fa(f,A,M),g.return=f,f=g;break e}n(f,A);break}else e(f,A);A=A.sibling}M.type===ys?(g=Gr(M.props.children,f.mode,_,M.key),g.return=f,f=g):(_=yl(M.type,M.key,M.props,null,f.mode,_),_.ref=fa(f,g,M),_.return=f,f=_)}return o(f);case vs:e:{for(A=M.key;g!==null;){if(g.key===A)if(g.tag===4&&g.stateNode.containerInfo===M.containerInfo&&g.stateNode.implementation===M.implementation){n(f,g.sibling),g=r(g,M.children||[]),g.return=f,f=g;break e}else{n(f,g);break}else e(f,g);g=g.sibling}g=Jc(M,f.mode,_),g.return=f,f=g}return o(f);case ar:return A=M._init,v(f,g,A(M._payload),_)}if(Ma(M))return y(f,g,M,_);if(oa(M))return w(f,g,M,_);Io(f,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,g!==null&&g.tag===6?(n(f,g.sibling),g=r(g,M),g.return=f,f=g):(n(f,g),g=Zc(M,f.mode,_),g.return=f,f=g),o(f)):n(f,g)}return v}var js=u0(!0),d0=u0(!1),Bl=Rr(null),jl=null,As=null,zf=null;function Bf(){zf=As=jl=null}function jf(t){var e=Bl.current;Rt(Bl),t._currentValue=e}function ad(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Ds(t,e){jl=t,zf=As=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Cn=!0),t.firstContext=null)}function Jn(t){var e=t._currentValue;if(zf!==t)if(t={context:t,memoizedValue:e,next:null},As===null){if(jl===null)throw Error(xe(308));As=t,jl.dependencies={lanes:0,firstContext:t}}else As=As.next=t;return e}var Br=null;function Hf(t){Br===null?Br=[t]:Br.push(t)}function f0(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Hf(e)):(n.next=r.next,r.next=n),e.interleaved=n,Ki(t,i)}function Ki(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var or=!1;function Gf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function h0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Wi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function _r(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,gt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Ki(t,n)}return r=i.interleaved,r===null?(e.next=e,Hf(i)):(e.next=r.next,r.next=e),i.interleaved=e,Ki(t,n)}function hl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Cf(t,n)}}function Mp(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Hl(t,e,n,i){var r=t.updateQueue;or=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var c=l,u=c.next;c.next=null,o===null?s=u:o.next=u,o=c;var h=t.alternate;h!==null&&(h=h.updateQueue,l=h.lastBaseUpdate,l!==o&&(l===null?h.firstBaseUpdate=u:l.next=u,h.lastBaseUpdate=c))}if(s!==null){var m=r.baseState;o=0,h=u=c=null,l=s;do{var d=l.lane,p=l.eventTime;if((i&d)===d){h!==null&&(h=h.next={eventTime:p,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var y=t,w=l;switch(d=e,p=n,w.tag){case 1:if(y=w.payload,typeof y=="function"){m=y.call(p,m,d);break e}m=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=w.payload,d=typeof y=="function"?y.call(p,m,d):y,d==null)break e;m=zt({},m,d);break e;case 2:or=!0}}l.callback!==null&&l.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[l]:d.push(l))}else p={eventTime:p,lane:d,tag:l.tag,payload:l.payload,callback:l.callback,next:null},h===null?(u=h=p,c=m):h=h.next=p,o|=d;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;d=l,l=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(h===null&&(c=m),r.baseState=c,r.firstBaseUpdate=u,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);$r|=o,t.lanes=o,t.memoizedState=m}}function Ep(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(xe(191,r));r.call(i)}}}var uo={},Ti=Rr(uo),$a=Rr(uo),Ya=Rr(uo);function jr(t){if(t===uo)throw Error(xe(174));return t}function Vf(t,e){switch(At(Ya,e),At($a,t),At(Ti,uo),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Bu(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Bu(e,t)}Rt(Ti),At(Ti,e)}function Hs(){Rt(Ti),Rt($a),Rt(Ya)}function p0(t){jr(Ya.current);var e=jr(Ti.current),n=Bu(e,t.type);e!==n&&(At($a,t),At(Ti,n))}function Wf(t){$a.current===t&&(Rt(Ti),Rt($a))}var kt=Rr(0);function Gl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Xc=[];function Xf(){for(var t=0;t<Xc.length;t++)Xc[t]._workInProgressVersionPrimary=null;Xc.length=0}var pl=Zi.ReactCurrentDispatcher,qc=Zi.ReactCurrentBatchConfig,qr=0,Ft=null,$t=null,nn=null,Vl=!1,La=!1,Ka=0,u_=0;function hn(){throw Error(xe(321))}function qf(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!mi(t[n],e[n]))return!1;return!0}function $f(t,e,n,i,r,s){if(qr=s,Ft=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,pl.current=t===null||t.memoizedState===null?p_:m_,t=n(i,r),La){s=0;do{if(La=!1,Ka=0,25<=s)throw Error(xe(301));s+=1,nn=$t=null,e.updateQueue=null,pl.current=g_,t=n(i,r)}while(La)}if(pl.current=Wl,e=$t!==null&&$t.next!==null,qr=0,nn=$t=Ft=null,Vl=!1,e)throw Error(xe(300));return t}function Yf(){var t=Ka!==0;return Ka=0,t}function yi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?Ft.memoizedState=nn=t:nn=nn.next=t,nn}function ei(){if($t===null){var t=Ft.alternate;t=t!==null?t.memoizedState:null}else t=$t.next;var e=nn===null?Ft.memoizedState:nn.next;if(e!==null)nn=e,$t=t;else{if(t===null)throw Error(xe(310));$t=t,t={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},nn===null?Ft.memoizedState=nn=t:nn=nn.next=t}return nn}function Qa(t,e){return typeof e=="function"?e(t):e}function $c(t){var e=ei(),n=e.queue;if(n===null)throw Error(xe(311));n.lastRenderedReducer=t;var i=$t,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var l=o=null,c=null,u=s;do{var h=u.lane;if((qr&h)===h)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var m={lane:h,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(l=c=m,o=i):c=c.next=m,Ft.lanes|=h,$r|=h}u=u.next}while(u!==null&&u!==s);c===null?o=i:c.next=l,mi(i,e.memoizedState)||(Cn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=c,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ft.lanes|=s,$r|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Yc(t){var e=ei(),n=e.queue;if(n===null)throw Error(xe(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);mi(s,e.memoizedState)||(Cn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function m0(){}function g0(t,e){var n=Ft,i=ei(),r=e(),s=!mi(i.memoizedState,r);if(s&&(i.memoizedState=r,Cn=!0),i=i.queue,Kf(y0.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||nn!==null&&nn.memoizedState.tag&1){if(n.flags|=2048,Za(9,v0.bind(null,n,i,r,e),void 0,null),rn===null)throw Error(xe(349));qr&30||x0(n,e,r)}return r}function x0(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function v0(t,e,n,i){e.value=n,e.getSnapshot=i,_0(e)&&S0(t)}function y0(t,e,n){return n(function(){_0(e)&&S0(t)})}function _0(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!mi(t,n)}catch{return!0}}function S0(t){var e=Ki(t,1);e!==null&&pi(e,t,1,-1)}function wp(t){var e=yi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Qa,lastRenderedState:t},e.queue=t,t=t.dispatch=h_.bind(null,Ft,t),[e.memoizedState,t]}function Za(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function M0(){return ei().memoizedState}function ml(t,e,n,i){var r=yi();Ft.flags|=t,r.memoizedState=Za(1|e,n,void 0,i===void 0?null:i)}function gc(t,e,n,i){var r=ei();i=i===void 0?null:i;var s=void 0;if($t!==null){var o=$t.memoizedState;if(s=o.destroy,i!==null&&qf(i,o.deps)){r.memoizedState=Za(e,n,s,i);return}}Ft.flags|=t,r.memoizedState=Za(1|e,n,s,i)}function Tp(t,e){return ml(8390656,8,t,e)}function Kf(t,e){return gc(2048,8,t,e)}function E0(t,e){return gc(4,2,t,e)}function w0(t,e){return gc(4,4,t,e)}function T0(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function b0(t,e,n){return n=n!=null?n.concat([t]):null,gc(4,4,T0.bind(null,e,t),n)}function Qf(){}function A0(t,e){var n=ei();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&qf(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function C0(t,e){var n=ei();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&qf(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function R0(t,e,n){return qr&21?(mi(n,e)||(n=Dg(),Ft.lanes|=n,$r|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Cn=!0),t.memoizedState=n)}function d_(t,e){var n=Et;Et=n!==0&&4>n?n:4,t(!0);var i=qc.transition;qc.transition={};try{t(!1),e()}finally{Et=n,qc.transition=i}}function N0(){return ei().memoizedState}function f_(t,e,n){var i=Mr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},P0(t))L0(e,n);else if(n=f0(t,e,n,i),n!==null){var r=En();pi(n,t,i,r),I0(n,e,i)}}function h_(t,e,n){var i=Mr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(P0(t))L0(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,l=s(o,n);if(r.hasEagerState=!0,r.eagerState=l,mi(l,o)){var c=e.interleaved;c===null?(r.next=r,Hf(e)):(r.next=c.next,c.next=r),e.interleaved=r;return}}catch{}finally{}n=f0(t,e,r,i),n!==null&&(r=En(),pi(n,t,i,r),I0(n,e,i))}}function P0(t){var e=t.alternate;return t===Ft||e!==null&&e===Ft}function L0(t,e){La=Vl=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function I0(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Cf(t,n)}}var Wl={readContext:Jn,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useInsertionEffect:hn,useLayoutEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useMutableSource:hn,useSyncExternalStore:hn,useId:hn,unstable_isNewReconciler:!1},p_={readContext:Jn,useCallback:function(t,e){return yi().memoizedState=[t,e===void 0?null:e],t},useContext:Jn,useEffect:Tp,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,ml(4194308,4,T0.bind(null,e,t),n)},useLayoutEffect:function(t,e){return ml(4194308,4,t,e)},useInsertionEffect:function(t,e){return ml(4,2,t,e)},useMemo:function(t,e){var n=yi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=yi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=f_.bind(null,Ft,t),[i.memoizedState,t]},useRef:function(t){var e=yi();return t={current:t},e.memoizedState=t},useState:wp,useDebugValue:Qf,useDeferredValue:function(t){return yi().memoizedState=t},useTransition:function(){var t=wp(!1),e=t[0];return t=d_.bind(null,t[1]),yi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ft,r=yi();if(Lt){if(n===void 0)throw Error(xe(407));n=n()}else{if(n=e(),rn===null)throw Error(xe(349));qr&30||x0(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Tp(y0.bind(null,i,s,t),[t]),i.flags|=2048,Za(9,v0.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=yi(),e=rn.identifierPrefix;if(Lt){var n=Gi,i=Hi;n=(i&~(1<<32-hi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ka++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=u_++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},m_={readContext:Jn,useCallback:A0,useContext:Jn,useEffect:Kf,useImperativeHandle:b0,useInsertionEffect:E0,useLayoutEffect:w0,useMemo:C0,useReducer:$c,useRef:M0,useState:function(){return $c(Qa)},useDebugValue:Qf,useDeferredValue:function(t){var e=ei();return R0(e,$t.memoizedState,t)},useTransition:function(){var t=$c(Qa)[0],e=ei().memoizedState;return[t,e]},useMutableSource:m0,useSyncExternalStore:g0,useId:N0,unstable_isNewReconciler:!1},g_={readContext:Jn,useCallback:A0,useContext:Jn,useEffect:Kf,useImperativeHandle:b0,useInsertionEffect:E0,useLayoutEffect:w0,useMemo:C0,useReducer:Yc,useRef:M0,useState:function(){return Yc(Qa)},useDebugValue:Qf,useDeferredValue:function(t){var e=ei();return $t===null?e.memoizedState=t:R0(e,$t.memoizedState,t)},useTransition:function(){var t=Yc(Qa)[0],e=ei().memoizedState;return[t,e]},useMutableSource:m0,useSyncExternalStore:g0,useId:N0,unstable_isNewReconciler:!1};function li(t,e){if(t&&t.defaultProps){e=zt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function od(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:zt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var xc={isMounted:function(t){return(t=t._reactInternals)?ts(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=En(),r=Mr(t),s=Wi(i,r);s.payload=e,n!=null&&(s.callback=n),e=_r(t,s,r),e!==null&&(pi(e,t,r,i),hl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=En(),r=Mr(t),s=Wi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=_r(t,s,r),e!==null&&(pi(e,t,r,i),hl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=En(),i=Mr(t),r=Wi(n,i);r.tag=2,e!=null&&(r.callback=e),e=_r(t,r,i),e!==null&&(pi(e,t,i,n),hl(e,t,i))}};function bp(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Va(n,i)||!Va(r,s):!0}function D0(t,e,n){var i=!1,r=Tr,s=e.contextType;return typeof s=="object"&&s!==null?s=Jn(s):(r=Pn(e)?Wr:yn.current,i=e.contextTypes,s=(i=i!=null)?zs(t,r):Tr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=xc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Ap(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&xc.enqueueReplaceState(e,e.state,null)}function ld(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Gf(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Jn(s):(s=Pn(e)?Wr:yn.current,r.context=zs(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(od(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&xc.enqueueReplaceState(r,r.state,null),Hl(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Gs(t,e){try{var n="",i=e;do n+=Vv(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Kc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function cd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var x_=typeof WeakMap=="function"?WeakMap:Map;function k0(t,e,n){n=Wi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){ql||(ql=!0,yd=i),cd(t,e)},n}function U0(t,e,n){n=Wi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){cd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){cd(t,e),typeof i!="function"&&(Sr===null?Sr=new Set([this]):Sr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Cp(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new x_;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=P_.bind(null,t,e,n),e.then(t,t))}function Rp(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Np(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Wi(-1,1),e.tag=2,_r(n,e,1))),n.lanes|=1),t)}var v_=Zi.ReactCurrentOwner,Cn=!1;function Mn(t,e,n,i){e.child=t===null?d0(e,null,n,i):js(e,t.child,n,i)}function Pp(t,e,n,i,r){n=n.render;var s=e.ref;return Ds(e,r),i=$f(t,e,n,i,s,r),n=Yf(),t!==null&&!Cn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Qi(t,e,r)):(Lt&&n&&Uf(e),e.flags|=1,Mn(t,e,i,r),e.child)}function Lp(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!sh(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,F0(t,e,s,i,r)):(t=yl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Va,n(o,i)&&t.ref===e.ref)return Qi(t,e,r)}return e.flags|=1,t=Er(s,i),t.ref=e.ref,t.return=e,e.child=t}function F0(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Va(s,i)&&t.ref===e.ref)if(Cn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Cn=!0);else return e.lanes=t.lanes,Qi(t,e,r)}return ud(t,e,n,i,r)}function O0(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},At(Rs,Fn),Fn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,At(Rs,Fn),Fn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,At(Rs,Fn),Fn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,At(Rs,Fn),Fn|=i;return Mn(t,e,r,n),e.child}function z0(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function ud(t,e,n,i,r){var s=Pn(n)?Wr:yn.current;return s=zs(e,s),Ds(e,r),n=$f(t,e,n,i,s,r),i=Yf(),t!==null&&!Cn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Qi(t,e,r)):(Lt&&i&&Uf(e),e.flags|=1,Mn(t,e,n,r),e.child)}function Ip(t,e,n,i,r){if(Pn(n)){var s=!0;Fl(e)}else s=!1;if(Ds(e,r),e.stateNode===null)gl(t,e),D0(e,n,i),ld(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,l=e.memoizedProps;o.props=l;var c=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=Jn(u):(u=Pn(n)?Wr:yn.current,u=zs(e,u));var h=n.getDerivedStateFromProps,m=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";m||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==i||c!==u)&&Ap(e,o,i,u),or=!1;var d=e.memoizedState;o.state=d,Hl(e,i,o,r),c=e.memoizedState,l!==i||d!==c||Nn.current||or?(typeof h=="function"&&(od(e,n,h,i),c=e.memoizedState),(l=or||bp(e,n,l,i,d,c,u))?(m||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),o.props=i,o.state=c,o.context=u,i=l):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,h0(t,e),l=e.memoizedProps,u=e.type===e.elementType?l:li(e.type,l),o.props=u,m=e.pendingProps,d=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=Jn(c):(c=Pn(n)?Wr:yn.current,c=zs(e,c));var p=n.getDerivedStateFromProps;(h=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==m||d!==c)&&Ap(e,o,i,c),or=!1,d=e.memoizedState,o.state=d,Hl(e,i,o,r);var y=e.memoizedState;l!==m||d!==y||Nn.current||or?(typeof p=="function"&&(od(e,n,p,i),y=e.memoizedState),(u=or||bp(e,n,u,i,d,y,c)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,y,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,y,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=y),o.props=i,o.state=y,o.context=c,i=u):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return dd(t,e,n,i,s,r)}function dd(t,e,n,i,r,s){z0(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&vp(e,n,!1),Qi(t,e,s);i=e.stateNode,v_.current=e;var l=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=js(e,t.child,null,s),e.child=js(e,null,l,s)):Mn(t,e,l,s),e.memoizedState=i.state,r&&vp(e,n,!0),e.child}function B0(t){var e=t.stateNode;e.pendingContext?xp(t,e.pendingContext,e.pendingContext!==e.context):e.context&&xp(t,e.context,!1),Vf(t,e.containerInfo)}function Dp(t,e,n,i,r){return Bs(),Of(r),e.flags|=256,Mn(t,e,n,i),e.child}var fd={dehydrated:null,treeContext:null,retryLane:0};function hd(t){return{baseLanes:t,cachePool:null,transitions:null}}function j0(t,e,n){var i=e.pendingProps,r=kt.current,s=!1,o=(e.flags&128)!==0,l;if((l=o)||(l=t!==null&&t.memoizedState===null?!1:(r&2)!==0),l?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),At(kt,r&1),t===null)return sd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=_c(o,i,0,null),t=Gr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=hd(n),e.memoizedState=fd,t):Zf(e,o));if(r=t.memoizedState,r!==null&&(l=r.dehydrated,l!==null))return y_(t,e,o,i,l,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,l=r.sibling;var c={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=Er(r,c),i.subtreeFlags=r.subtreeFlags&14680064),l!==null?s=Er(l,s):(s=Gr(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?hd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=fd,i}return s=t.child,t=s.sibling,i=Er(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Zf(t,e){return e=_c({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Do(t,e,n,i){return i!==null&&Of(i),js(e,t.child,null,n),t=Zf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function y_(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Kc(Error(xe(422))),Do(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=_c({mode:"visible",children:i.children},r,0,null),s=Gr(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&js(e,t.child,null,o),e.child.memoizedState=hd(o),e.memoizedState=fd,s);if(!(e.mode&1))return Do(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var l=i.dgst;return i=l,s=Error(xe(419)),i=Kc(s,i,void 0),Do(t,e,o,i)}if(l=(o&t.childLanes)!==0,Cn||l){if(i=rn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Ki(t,r),pi(i,t,r,-1))}return rh(),i=Kc(Error(xe(421))),Do(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=L_.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,jn=yr(r.nextSibling),Hn=e,Lt=!0,ui=null,t!==null&&(Yn[Kn++]=Hi,Yn[Kn++]=Gi,Yn[Kn++]=Xr,Hi=t.id,Gi=t.overflow,Xr=e),e=Zf(e,i.children),e.flags|=4096,e)}function kp(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),ad(t.return,e,n)}function Qc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function H0(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Mn(t,e,i.children,n),i=kt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&kp(t,n,e);else if(t.tag===19)kp(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(At(kt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Gl(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Qc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Gl(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Qc(e,!0,n,null,s);break;case"together":Qc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function gl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Qi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),$r|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(xe(153));if(e.child!==null){for(t=e.child,n=Er(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Er(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function __(t,e,n){switch(e.tag){case 3:B0(e),Bs();break;case 5:p0(e);break;case 1:Pn(e.type)&&Fl(e);break;case 4:Vf(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;At(Bl,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(At(kt,kt.current&1),e.flags|=128,null):n&e.child.childLanes?j0(t,e,n):(At(kt,kt.current&1),t=Qi(t,e,n),t!==null?t.sibling:null);At(kt,kt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return H0(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),At(kt,kt.current),i)break;return null;case 22:case 23:return e.lanes=0,O0(t,e,n)}return Qi(t,e,n)}var G0,pd,V0,W0;G0=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};pd=function(){};V0=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,jr(Ti.current);var s=null;switch(n){case"input":r=Uu(t,r),i=Uu(t,i),s=[];break;case"select":r=zt({},r,{value:void 0}),i=zt({},i,{value:void 0}),s=[];break;case"textarea":r=zu(t,r),i=zu(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=kl)}ju(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var l=r[u];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Fa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var c=i[u];if(l=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&c!==l&&(c!=null||l!=null))if(u==="style")if(l){for(o in l)!l.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&l[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(s||(s=[]),s.push(u,n)),n=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,l=l?l.__html:void 0,c!=null&&l!==c&&(s=s||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Fa.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&Ct("scroll",t),s||l===c||(s=[])):(s=s||[]).push(u,c))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};W0=function(t,e,n,i){n!==i&&(e.flags|=4)};function ha(t,e){if(!Lt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function pn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function S_(t,e,n){var i=e.pendingProps;switch(Ff(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return pn(e),null;case 1:return Pn(e.type)&&Ul(),pn(e),null;case 3:return i=e.stateNode,Hs(),Rt(Nn),Rt(yn),Xf(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Lo(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ui!==null&&(Md(ui),ui=null))),pd(t,e),pn(e),null;case 5:Wf(e);var r=jr(Ya.current);if(n=e.type,t!==null&&e.stateNode!=null)V0(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(xe(166));return pn(e),null}if(t=jr(Ti.current),Lo(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Si]=e,i[qa]=s,t=(e.mode&1)!==0,n){case"dialog":Ct("cancel",i),Ct("close",i);break;case"iframe":case"object":case"embed":Ct("load",i);break;case"video":case"audio":for(r=0;r<wa.length;r++)Ct(wa[r],i);break;case"source":Ct("error",i);break;case"img":case"image":case"link":Ct("error",i),Ct("load",i);break;case"details":Ct("toggle",i);break;case"input":Vh(i,s),Ct("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ct("invalid",i);break;case"textarea":Xh(i,s),Ct("invalid",i)}ju(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var l=s[o];o==="children"?typeof l=="string"?i.textContent!==l&&(s.suppressHydrationWarning!==!0&&Po(i.textContent,l,t),r=["children",l]):typeof l=="number"&&i.textContent!==""+l&&(s.suppressHydrationWarning!==!0&&Po(i.textContent,l,t),r=["children",""+l]):Fa.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&Ct("scroll",i)}switch(n){case"input":Eo(i),Wh(i,s,!0);break;case"textarea":Eo(i),qh(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=kl)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=yg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Si]=e,t[qa]=i,G0(t,e,!1,!1),e.stateNode=t;e:{switch(o=Hu(n,i),n){case"dialog":Ct("cancel",t),Ct("close",t),r=i;break;case"iframe":case"object":case"embed":Ct("load",t),r=i;break;case"video":case"audio":for(r=0;r<wa.length;r++)Ct(wa[r],t);r=i;break;case"source":Ct("error",t),r=i;break;case"img":case"image":case"link":Ct("error",t),Ct("load",t),r=i;break;case"details":Ct("toggle",t),r=i;break;case"input":Vh(t,i),r=Uu(t,i),Ct("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=zt({},i,{value:void 0}),Ct("invalid",t);break;case"textarea":Xh(t,i),r=zu(t,i),Ct("invalid",t);break;default:r=i}ju(n,r),l=r;for(s in l)if(l.hasOwnProperty(s)){var c=l[s];s==="style"?Mg(t,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&_g(t,c)):s==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Oa(t,c):typeof c=="number"&&Oa(t,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Fa.hasOwnProperty(s)?c!=null&&s==="onScroll"&&Ct("scroll",t):c!=null&&Mf(t,s,c,o))}switch(n){case"input":Eo(t),Wh(t,i,!1);break;case"textarea":Eo(t),qh(t);break;case"option":i.value!=null&&t.setAttribute("value",""+wr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Ns(t,!!i.multiple,s,!1):i.defaultValue!=null&&Ns(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=kl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return pn(e),null;case 6:if(t&&e.stateNode!=null)W0(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(xe(166));if(n=jr(Ya.current),jr(Ti.current),Lo(e)){if(i=e.stateNode,n=e.memoizedProps,i[Si]=e,(s=i.nodeValue!==n)&&(t=Hn,t!==null))switch(t.tag){case 3:Po(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Po(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Si]=e,e.stateNode=i}return pn(e),null;case 13:if(Rt(kt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Lt&&jn!==null&&e.mode&1&&!(e.flags&128))c0(),Bs(),e.flags|=98560,s=!1;else if(s=Lo(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(xe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(xe(317));s[Si]=e}else Bs(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;pn(e),s=!1}else ui!==null&&(Md(ui),ui=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||kt.current&1?Yt===0&&(Yt=3):rh())),e.updateQueue!==null&&(e.flags|=4),pn(e),null);case 4:return Hs(),pd(t,e),t===null&&Wa(e.stateNode.containerInfo),pn(e),null;case 10:return jf(e.type._context),pn(e),null;case 17:return Pn(e.type)&&Ul(),pn(e),null;case 19:if(Rt(kt),s=e.memoizedState,s===null)return pn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)ha(s,!1);else{if(Yt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Gl(t),o!==null){for(e.flags|=128,ha(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return At(kt,kt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Gt()>Vs&&(e.flags|=128,i=!0,ha(s,!1),e.lanes=4194304)}else{if(!i)if(t=Gl(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),ha(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Lt)return pn(e),null}else 2*Gt()-s.renderingStartTime>Vs&&n!==1073741824&&(e.flags|=128,i=!0,ha(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Gt(),e.sibling=null,n=kt.current,At(kt,i?n&1|2:n&1),e):(pn(e),null);case 22:case 23:return ih(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Fn&1073741824&&(pn(e),e.subtreeFlags&6&&(e.flags|=8192)):pn(e),null;case 24:return null;case 25:return null}throw Error(xe(156,e.tag))}function M_(t,e){switch(Ff(e),e.tag){case 1:return Pn(e.type)&&Ul(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Hs(),Rt(Nn),Rt(yn),Xf(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Wf(e),null;case 13:if(Rt(kt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(xe(340));Bs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Rt(kt),null;case 4:return Hs(),null;case 10:return jf(e.type._context),null;case 22:case 23:return ih(),null;case 24:return null;default:return null}}var ko=!1,xn=!1,E_=typeof WeakSet=="function"?WeakSet:Set,Ue=null;function Cs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Bt(t,e,i)}else n.current=null}function md(t,e,n){try{n()}catch(i){Bt(t,e,i)}}var Up=!1;function w_(t,e){if(Zu=Ll,t=Kg(),kf(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,l=-1,c=-1,u=0,h=0,m=t,d=null;t:for(;;){for(var p;m!==n||r!==0&&m.nodeType!==3||(l=o+r),m!==s||i!==0&&m.nodeType!==3||(c=o+i),m.nodeType===3&&(o+=m.nodeValue.length),(p=m.firstChild)!==null;)d=m,m=p;for(;;){if(m===t)break t;if(d===n&&++u===r&&(l=o),d===s&&++h===i&&(c=o),(p=m.nextSibling)!==null)break;m=d,d=m.parentNode}m=p}n=l===-1||c===-1?null:{start:l,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ju={focusedElem:t,selectionRange:n},Ll=!1,Ue=e;Ue!==null;)if(e=Ue,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ue=t;else for(;Ue!==null;){e=Ue;try{var y=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var w=y.memoizedProps,v=y.memoizedState,f=e.stateNode,g=f.getSnapshotBeforeUpdate(e.elementType===e.type?w:li(e.type,w),v);f.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(xe(163))}}catch(_){Bt(e,e.return,_)}if(t=e.sibling,t!==null){t.return=e.return,Ue=t;break}Ue=e.return}return y=Up,Up=!1,y}function Ia(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&md(e,n,s)}r=r.next}while(r!==i)}}function vc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function gd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function X0(t){var e=t.alternate;e!==null&&(t.alternate=null,X0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Si],delete e[qa],delete e[nd],delete e[a_],delete e[o_])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function q0(t){return t.tag===5||t.tag===3||t.tag===4}function Fp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||q0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function xd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=kl));else if(i!==4&&(t=t.child,t!==null))for(xd(t,e,n),t=t.sibling;t!==null;)xd(t,e,n),t=t.sibling}function vd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(vd(t,e,n),t=t.sibling;t!==null;)vd(t,e,n),t=t.sibling}var cn=null,ci=!1;function er(t,e,n){for(n=n.child;n!==null;)$0(t,e,n),n=n.sibling}function $0(t,e,n){if(wi&&typeof wi.onCommitFiberUnmount=="function")try{wi.onCommitFiberUnmount(uc,n)}catch{}switch(n.tag){case 5:xn||Cs(n,e);case 6:var i=cn,r=ci;cn=null,er(t,e,n),cn=i,ci=r,cn!==null&&(ci?(t=cn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):cn.removeChild(n.stateNode));break;case 18:cn!==null&&(ci?(t=cn,n=n.stateNode,t.nodeType===8?Vc(t.parentNode,n):t.nodeType===1&&Vc(t,n),Ha(t)):Vc(cn,n.stateNode));break;case 4:i=cn,r=ci,cn=n.stateNode.containerInfo,ci=!0,er(t,e,n),cn=i,ci=r;break;case 0:case 11:case 14:case 15:if(!xn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&md(n,e,o),r=r.next}while(r!==i)}er(t,e,n);break;case 1:if(!xn&&(Cs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(l){Bt(n,e,l)}er(t,e,n);break;case 21:er(t,e,n);break;case 22:n.mode&1?(xn=(i=xn)||n.memoizedState!==null,er(t,e,n),xn=i):er(t,e,n);break;default:er(t,e,n)}}function Op(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new E_),e.forEach(function(i){var r=I_.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ri(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 5:cn=l.stateNode,ci=!1;break e;case 3:cn=l.stateNode.containerInfo,ci=!0;break e;case 4:cn=l.stateNode.containerInfo,ci=!0;break e}l=l.return}if(cn===null)throw Error(xe(160));$0(s,o,r),cn=null,ci=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(u){Bt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Y0(e,t),e=e.sibling}function Y0(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ri(e,t),gi(t),i&4){try{Ia(3,t,t.return),vc(3,t)}catch(w){Bt(t,t.return,w)}try{Ia(5,t,t.return)}catch(w){Bt(t,t.return,w)}}break;case 1:ri(e,t),gi(t),i&512&&n!==null&&Cs(n,n.return);break;case 5:if(ri(e,t),gi(t),i&512&&n!==null&&Cs(n,n.return),t.flags&32){var r=t.stateNode;try{Oa(r,"")}catch(w){Bt(t,t.return,w)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,l=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{l==="input"&&s.type==="radio"&&s.name!=null&&xg(r,s),Hu(l,o);var u=Hu(l,s);for(o=0;o<c.length;o+=2){var h=c[o],m=c[o+1];h==="style"?Mg(r,m):h==="dangerouslySetInnerHTML"?_g(r,m):h==="children"?Oa(r,m):Mf(r,h,m,u)}switch(l){case"input":Fu(r,s);break;case"textarea":vg(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Ns(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?Ns(r,!!s.multiple,s.defaultValue,!0):Ns(r,!!s.multiple,s.multiple?[]:"",!1))}r[qa]=s}catch(w){Bt(t,t.return,w)}}break;case 6:if(ri(e,t),gi(t),i&4){if(t.stateNode===null)throw Error(xe(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(w){Bt(t,t.return,w)}}break;case 3:if(ri(e,t),gi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ha(e.containerInfo)}catch(w){Bt(t,t.return,w)}break;case 4:ri(e,t),gi(t);break;case 13:ri(e,t),gi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(th=Gt())),i&4&&Op(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(xn=(u=xn)||h,ri(e,t),xn=u):ri(e,t),gi(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!h&&t.mode&1)for(Ue=t,h=t.child;h!==null;){for(m=Ue=h;Ue!==null;){switch(d=Ue,p=d.child,d.tag){case 0:case 11:case 14:case 15:Ia(4,d,d.return);break;case 1:Cs(d,d.return);var y=d.stateNode;if(typeof y.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,y.props=e.memoizedProps,y.state=e.memoizedState,y.componentWillUnmount()}catch(w){Bt(i,n,w)}}break;case 5:Cs(d,d.return);break;case 22:if(d.memoizedState!==null){Bp(m);continue}}p!==null?(p.return=d,Ue=p):Bp(m)}h=h.sibling}e:for(h=null,m=t;;){if(m.tag===5){if(h===null){h=m;try{r=m.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(l=m.stateNode,c=m.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,l.style.display=Sg("display",o))}catch(w){Bt(t,t.return,w)}}}else if(m.tag===6){if(h===null)try{m.stateNode.nodeValue=u?"":m.memoizedProps}catch(w){Bt(t,t.return,w)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===t)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;h===m&&(h=null),m=m.return}h===m&&(h=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:ri(e,t),gi(t),i&4&&Op(t);break;case 21:break;default:ri(e,t),gi(t)}}function gi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(q0(n)){var i=n;break e}n=n.return}throw Error(xe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Oa(r,""),i.flags&=-33);var s=Fp(t);vd(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,l=Fp(t);xd(t,l,o);break;default:throw Error(xe(161))}}catch(c){Bt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function T_(t,e,n){Ue=t,K0(t)}function K0(t,e,n){for(var i=(t.mode&1)!==0;Ue!==null;){var r=Ue,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||ko;if(!o){var l=r.alternate,c=l!==null&&l.memoizedState!==null||xn;l=ko;var u=xn;if(ko=o,(xn=c)&&!u)for(Ue=r;Ue!==null;)o=Ue,c=o.child,o.tag===22&&o.memoizedState!==null?jp(r):c!==null?(c.return=o,Ue=c):jp(r);for(;s!==null;)Ue=s,K0(s),s=s.sibling;Ue=r,ko=l,xn=u}zp(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ue=s):zp(t)}}function zp(t){for(;Ue!==null;){var e=Ue;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:xn||vc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!xn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:li(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Ep(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Ep(e,o,n)}break;case 5:var l=e.stateNode;if(n===null&&e.flags&4){n=l;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var h=u.memoizedState;if(h!==null){var m=h.dehydrated;m!==null&&Ha(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(xe(163))}xn||e.flags&512&&gd(e)}catch(d){Bt(e,e.return,d)}}if(e===t){Ue=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ue=n;break}Ue=e.return}}function Bp(t){for(;Ue!==null;){var e=Ue;if(e===t){Ue=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ue=n;break}Ue=e.return}}function jp(t){for(;Ue!==null;){var e=Ue;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{vc(4,e)}catch(c){Bt(e,n,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(c){Bt(e,r,c)}}var s=e.return;try{gd(e)}catch(c){Bt(e,s,c)}break;case 5:var o=e.return;try{gd(e)}catch(c){Bt(e,o,c)}}}catch(c){Bt(e,e.return,c)}if(e===t){Ue=null;break}var l=e.sibling;if(l!==null){l.return=e.return,Ue=l;break}Ue=e.return}}var b_=Math.ceil,Xl=Zi.ReactCurrentDispatcher,Jf=Zi.ReactCurrentOwner,Zn=Zi.ReactCurrentBatchConfig,gt=0,rn=null,Xt=null,dn=0,Fn=0,Rs=Rr(0),Yt=0,Ja=null,$r=0,yc=0,eh=0,Da=null,An=null,th=0,Vs=1/0,zi=null,ql=!1,yd=null,Sr=null,Uo=!1,hr=null,$l=0,ka=0,_d=null,xl=-1,vl=0;function En(){return gt&6?Gt():xl!==-1?xl:xl=Gt()}function Mr(t){return t.mode&1?gt&2&&dn!==0?dn&-dn:c_.transition!==null?(vl===0&&(vl=Dg()),vl):(t=Et,t!==0||(t=window.event,t=t===void 0?16:jg(t.type)),t):1}function pi(t,e,n,i){if(50<ka)throw ka=0,_d=null,Error(xe(185));oo(t,n,i),(!(gt&2)||t!==rn)&&(t===rn&&(!(gt&2)&&(yc|=n),Yt===4&&ur(t,dn)),Ln(t,i),n===1&&gt===0&&!(e.mode&1)&&(Vs=Gt()+500,mc&&Nr()))}function Ln(t,e){var n=t.callbackNode;cy(t,e);var i=Pl(t,t===rn?dn:0);if(i===0)n!==null&&Kh(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Kh(n),e===1)t.tag===0?l_(Hp.bind(null,t)):a0(Hp.bind(null,t)),r_(function(){!(gt&6)&&Nr()}),n=null;else{switch(kg(i)){case 1:n=Af;break;case 4:n=Lg;break;case 16:n=Nl;break;case 536870912:n=Ig;break;default:n=Nl}n=rx(n,Q0.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Q0(t,e){if(xl=-1,vl=0,gt&6)throw Error(xe(327));var n=t.callbackNode;if(ks()&&t.callbackNode!==n)return null;var i=Pl(t,t===rn?dn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Yl(t,i);else{e=i;var r=gt;gt|=2;var s=J0();(rn!==t||dn!==e)&&(zi=null,Vs=Gt()+500,Hr(t,e));do try{R_();break}catch(l){Z0(t,l)}while(!0);Bf(),Xl.current=s,gt=r,Xt!==null?e=0:(rn=null,dn=0,e=Yt)}if(e!==0){if(e===2&&(r=qu(t),r!==0&&(i=r,e=Sd(t,r))),e===1)throw n=Ja,Hr(t,0),ur(t,i),Ln(t,Gt()),n;if(e===6)ur(t,i);else{if(r=t.current.alternate,!(i&30)&&!A_(r)&&(e=Yl(t,i),e===2&&(s=qu(t),s!==0&&(i=s,e=Sd(t,s))),e===1))throw n=Ja,Hr(t,0),ur(t,i),Ln(t,Gt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(xe(345));case 2:Or(t,An,zi);break;case 3:if(ur(t,i),(i&130023424)===i&&(e=th+500-Gt(),10<e)){if(Pl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){En(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=td(Or.bind(null,t,An,zi),e);break}Or(t,An,zi);break;case 4:if(ur(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-hi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Gt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*b_(i/1960))-i,10<i){t.timeoutHandle=td(Or.bind(null,t,An,zi),i);break}Or(t,An,zi);break;case 5:Or(t,An,zi);break;default:throw Error(xe(329))}}}return Ln(t,Gt()),t.callbackNode===n?Q0.bind(null,t):null}function Sd(t,e){var n=Da;return t.current.memoizedState.isDehydrated&&(Hr(t,e).flags|=256),t=Yl(t,e),t!==2&&(e=An,An=n,e!==null&&Md(e)),t}function Md(t){An===null?An=t:An.push.apply(An,t)}function A_(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!mi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ur(t,e){for(e&=~eh,e&=~yc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-hi(e),i=1<<n;t[n]=-1,e&=~i}}function Hp(t){if(gt&6)throw Error(xe(327));ks();var e=Pl(t,0);if(!(e&1))return Ln(t,Gt()),null;var n=Yl(t,e);if(t.tag!==0&&n===2){var i=qu(t);i!==0&&(e=i,n=Sd(t,i))}if(n===1)throw n=Ja,Hr(t,0),ur(t,e),Ln(t,Gt()),n;if(n===6)throw Error(xe(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Or(t,An,zi),Ln(t,Gt()),null}function nh(t,e){var n=gt;gt|=1;try{return t(e)}finally{gt=n,gt===0&&(Vs=Gt()+500,mc&&Nr())}}function Yr(t){hr!==null&&hr.tag===0&&!(gt&6)&&ks();var e=gt;gt|=1;var n=Zn.transition,i=Et;try{if(Zn.transition=null,Et=1,t)return t()}finally{Et=i,Zn.transition=n,gt=e,!(gt&6)&&Nr()}}function ih(){Fn=Rs.current,Rt(Rs)}function Hr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,i_(n)),Xt!==null)for(n=Xt.return;n!==null;){var i=n;switch(Ff(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ul();break;case 3:Hs(),Rt(Nn),Rt(yn),Xf();break;case 5:Wf(i);break;case 4:Hs();break;case 13:Rt(kt);break;case 19:Rt(kt);break;case 10:jf(i.type._context);break;case 22:case 23:ih()}n=n.return}if(rn=t,Xt=t=Er(t.current,null),dn=Fn=e,Yt=0,Ja=null,eh=yc=$r=0,An=Da=null,Br!==null){for(e=0;e<Br.length;e++)if(n=Br[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Br=null}return t}function Z0(t,e){do{var n=Xt;try{if(Bf(),pl.current=Wl,Vl){for(var i=Ft.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Vl=!1}if(qr=0,nn=$t=Ft=null,La=!1,Ka=0,Jf.current=null,n===null||n.return===null){Yt=1,Ja=e,Xt=null;break}e:{var s=t,o=n.return,l=n,c=e;if(e=dn,l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,h=l,m=h.tag;if(!(h.mode&1)&&(m===0||m===11||m===15)){var d=h.alternate;d?(h.updateQueue=d.updateQueue,h.memoizedState=d.memoizedState,h.lanes=d.lanes):(h.updateQueue=null,h.memoizedState=null)}var p=Rp(o);if(p!==null){p.flags&=-257,Np(p,o,l,s,e),p.mode&1&&Cp(s,u,e),e=p,c=u;var y=e.updateQueue;if(y===null){var w=new Set;w.add(c),e.updateQueue=w}else y.add(c);break e}else{if(!(e&1)){Cp(s,u,e),rh();break e}c=Error(xe(426))}}else if(Lt&&l.mode&1){var v=Rp(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Np(v,o,l,s,e),Of(Gs(c,l));break e}}s=c=Gs(c,l),Yt!==4&&(Yt=2),Da===null?Da=[s]:Da.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=k0(s,c,e);Mp(s,f);break e;case 1:l=c;var g=s.type,M=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(Sr===null||!Sr.has(M)))){s.flags|=65536,e&=-e,s.lanes|=e;var _=U0(s,l,e);Mp(s,_);break e}}s=s.return}while(s!==null)}tx(n)}catch(T){e=T,Xt===n&&n!==null&&(Xt=n=n.return);continue}break}while(!0)}function J0(){var t=Xl.current;return Xl.current=Wl,t===null?Wl:t}function rh(){(Yt===0||Yt===3||Yt===2)&&(Yt=4),rn===null||!($r&268435455)&&!(yc&268435455)||ur(rn,dn)}function Yl(t,e){var n=gt;gt|=2;var i=J0();(rn!==t||dn!==e)&&(zi=null,Hr(t,e));do try{C_();break}catch(r){Z0(t,r)}while(!0);if(Bf(),gt=n,Xl.current=i,Xt!==null)throw Error(xe(261));return rn=null,dn=0,Yt}function C_(){for(;Xt!==null;)ex(Xt)}function R_(){for(;Xt!==null&&!ey();)ex(Xt)}function ex(t){var e=ix(t.alternate,t,Fn);t.memoizedProps=t.pendingProps,e===null?tx(t):Xt=e,Jf.current=null}function tx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=M_(n,e),n!==null){n.flags&=32767,Xt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Yt=6,Xt=null;return}}else if(n=S_(n,e,Fn),n!==null){Xt=n;return}if(e=e.sibling,e!==null){Xt=e;return}Xt=e=t}while(e!==null);Yt===0&&(Yt=5)}function Or(t,e,n){var i=Et,r=Zn.transition;try{Zn.transition=null,Et=1,N_(t,e,n,i)}finally{Zn.transition=r,Et=i}return null}function N_(t,e,n,i){do ks();while(hr!==null);if(gt&6)throw Error(xe(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(xe(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(uy(t,s),t===rn&&(Xt=rn=null,dn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Uo||(Uo=!0,rx(Nl,function(){return ks(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Zn.transition,Zn.transition=null;var o=Et;Et=1;var l=gt;gt|=4,Jf.current=null,w_(t,n),Y0(n,t),Ky(Ju),Ll=!!Zu,Ju=Zu=null,t.current=n,T_(n),ty(),gt=l,Et=o,Zn.transition=s}else t.current=n;if(Uo&&(Uo=!1,hr=t,$l=r),s=t.pendingLanes,s===0&&(Sr=null),ry(n.stateNode),Ln(t,Gt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(ql)throw ql=!1,t=yd,yd=null,t;return $l&1&&t.tag!==0&&ks(),s=t.pendingLanes,s&1?t===_d?ka++:(ka=0,_d=t):ka=0,Nr(),null}function ks(){if(hr!==null){var t=kg($l),e=Zn.transition,n=Et;try{if(Zn.transition=null,Et=16>t?16:t,hr===null)var i=!1;else{if(t=hr,hr=null,$l=0,gt&6)throw Error(xe(331));var r=gt;for(gt|=4,Ue=t.current;Ue!==null;){var s=Ue,o=s.child;if(Ue.flags&16){var l=s.deletions;if(l!==null){for(var c=0;c<l.length;c++){var u=l[c];for(Ue=u;Ue!==null;){var h=Ue;switch(h.tag){case 0:case 11:case 15:Ia(8,h,s)}var m=h.child;if(m!==null)m.return=h,Ue=m;else for(;Ue!==null;){h=Ue;var d=h.sibling,p=h.return;if(X0(h),h===u){Ue=null;break}if(d!==null){d.return=p,Ue=d;break}Ue=p}}}var y=s.alternate;if(y!==null){var w=y.child;if(w!==null){y.child=null;do{var v=w.sibling;w.sibling=null,w=v}while(w!==null)}}Ue=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ue=o;else e:for(;Ue!==null;){if(s=Ue,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ia(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Ue=f;break e}Ue=s.return}}var g=t.current;for(Ue=g;Ue!==null;){o=Ue;var M=o.child;if(o.subtreeFlags&2064&&M!==null)M.return=o,Ue=M;else e:for(o=g;Ue!==null;){if(l=Ue,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:vc(9,l)}}catch(T){Bt(l,l.return,T)}if(l===o){Ue=null;break e}var _=l.sibling;if(_!==null){_.return=l.return,Ue=_;break e}Ue=l.return}}if(gt=r,Nr(),wi&&typeof wi.onPostCommitFiberRoot=="function")try{wi.onPostCommitFiberRoot(uc,t)}catch{}i=!0}return i}finally{Et=n,Zn.transition=e}}return!1}function Gp(t,e,n){e=Gs(n,e),e=k0(t,e,1),t=_r(t,e,1),e=En(),t!==null&&(oo(t,1,e),Ln(t,e))}function Bt(t,e,n){if(t.tag===3)Gp(t,t,n);else for(;e!==null;){if(e.tag===3){Gp(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Sr===null||!Sr.has(i))){t=Gs(n,t),t=U0(e,t,1),e=_r(e,t,1),t=En(),e!==null&&(oo(e,1,t),Ln(e,t));break}}e=e.return}}function P_(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=En(),t.pingedLanes|=t.suspendedLanes&n,rn===t&&(dn&n)===n&&(Yt===4||Yt===3&&(dn&130023424)===dn&&500>Gt()-th?Hr(t,0):eh|=n),Ln(t,e)}function nx(t,e){e===0&&(t.mode&1?(e=bo,bo<<=1,!(bo&130023424)&&(bo=4194304)):e=1);var n=En();t=Ki(t,e),t!==null&&(oo(t,e,n),Ln(t,n))}function L_(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),nx(t,n)}function I_(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(xe(314))}i!==null&&i.delete(e),nx(t,n)}var ix;ix=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Nn.current)Cn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Cn=!1,__(t,e,n);Cn=!!(t.flags&131072)}else Cn=!1,Lt&&e.flags&1048576&&o0(e,zl,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;gl(t,e),t=e.pendingProps;var r=zs(e,yn.current);Ds(e,n),r=$f(null,e,i,t,r,n);var s=Yf();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Pn(i)?(s=!0,Fl(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Gf(e),r.updater=xc,e.stateNode=r,r._reactInternals=e,ld(e,i,t,n),e=dd(null,e,i,!0,s,n)):(e.tag=0,Lt&&s&&Uf(e),Mn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(gl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=k_(i),t=li(i,t),r){case 0:e=ud(null,e,i,t,n);break e;case 1:e=Ip(null,e,i,t,n);break e;case 11:e=Pp(null,e,i,t,n);break e;case 14:e=Lp(null,e,i,li(i.type,t),n);break e}throw Error(xe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:li(i,r),ud(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:li(i,r),Ip(t,e,i,r,n);case 3:e:{if(B0(e),t===null)throw Error(xe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,h0(t,e),Hl(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Gs(Error(xe(423)),e),e=Dp(t,e,i,n,r);break e}else if(i!==r){r=Gs(Error(xe(424)),e),e=Dp(t,e,i,n,r);break e}else for(jn=yr(e.stateNode.containerInfo.firstChild),Hn=e,Lt=!0,ui=null,n=d0(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Bs(),i===r){e=Qi(t,e,n);break e}Mn(t,e,i,n)}e=e.child}return e;case 5:return p0(e),t===null&&sd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,ed(i,r)?o=null:s!==null&&ed(i,s)&&(e.flags|=32),z0(t,e),Mn(t,e,o,n),e.child;case 6:return t===null&&sd(e),null;case 13:return j0(t,e,n);case 4:return Vf(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=js(e,null,i,n):Mn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:li(i,r),Pp(t,e,i,r,n);case 7:return Mn(t,e,e.pendingProps,n),e.child;case 8:return Mn(t,e,e.pendingProps.children,n),e.child;case 12:return Mn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,At(Bl,i._currentValue),i._currentValue=o,s!==null)if(mi(s.value,o)){if(s.children===r.children&&!Nn.current){e=Qi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var l=s.dependencies;if(l!==null){o=s.child;for(var c=l.firstContext;c!==null;){if(c.context===i){if(s.tag===1){c=Wi(-1,n&-n),c.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var h=u.pending;h===null?c.next=c:(c.next=h.next,h.next=c),u.pending=c}}s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),ad(s.return,n,e),l.lanes|=n;break}c=c.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(xe(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),ad(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Mn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ds(e,n),r=Jn(r),i=i(r),e.flags|=1,Mn(t,e,i,n),e.child;case 14:return i=e.type,r=li(i,e.pendingProps),r=li(i.type,r),Lp(t,e,i,r,n);case 15:return F0(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:li(i,r),gl(t,e),e.tag=1,Pn(i)?(t=!0,Fl(e)):t=!1,Ds(e,n),D0(e,i,r),ld(e,i,r,n),dd(null,e,i,!0,t,n);case 19:return H0(t,e,n);case 22:return O0(t,e,n)}throw Error(xe(156,e.tag))};function rx(t,e){return Pg(t,e)}function D_(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(t,e,n,i){return new D_(t,e,n,i)}function sh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function k_(t){if(typeof t=="function")return sh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===wf)return 11;if(t===Tf)return 14}return 2}function Er(t,e){var n=t.alternate;return n===null?(n=Qn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function yl(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")sh(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case ys:return Gr(n.children,r,s,e);case Ef:o=8,r|=8;break;case Lu:return t=Qn(12,n,e,r|2),t.elementType=Lu,t.lanes=s,t;case Iu:return t=Qn(13,n,e,r),t.elementType=Iu,t.lanes=s,t;case Du:return t=Qn(19,n,e,r),t.elementType=Du,t.lanes=s,t;case pg:return _c(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case fg:o=10;break e;case hg:o=9;break e;case wf:o=11;break e;case Tf:o=14;break e;case ar:o=16,i=null;break e}throw Error(xe(130,t==null?t:typeof t,""))}return e=Qn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Gr(t,e,n,i){return t=Qn(7,t,i,e),t.lanes=n,t}function _c(t,e,n,i){return t=Qn(22,t,i,e),t.elementType=pg,t.lanes=n,t.stateNode={isHidden:!1},t}function Zc(t,e,n){return t=Qn(6,t,null,e),t.lanes=n,t}function Jc(t,e,n){return e=Qn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function U_(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ic(0),this.expirationTimes=Ic(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ic(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function ah(t,e,n,i,r,s,o,l,c){return t=new U_(t,e,n,l,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Qn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Gf(s),t}function F_(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:vs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function sx(t){if(!t)return Tr;t=t._reactInternals;e:{if(ts(t)!==t||t.tag!==1)throw Error(xe(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Pn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(xe(171))}if(t.tag===1){var n=t.type;if(Pn(n))return s0(t,n,e)}return e}function ax(t,e,n,i,r,s,o,l,c){return t=ah(n,i,!0,t,r,s,o,l,c),t.context=sx(null),n=t.current,i=En(),r=Mr(n),s=Wi(i,r),s.callback=e??null,_r(n,s,r),t.current.lanes=r,oo(t,r,i),Ln(t,i),t}function Sc(t,e,n,i){var r=e.current,s=En(),o=Mr(r);return n=sx(n),e.context===null?e.context=n:e.pendingContext=n,e=Wi(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=_r(r,e,o),t!==null&&(pi(t,r,o,s),hl(t,r,o)),o}function Kl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Vp(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function oh(t,e){Vp(t,e),(t=t.alternate)&&Vp(t,e)}function O_(){return null}var ox=typeof reportError=="function"?reportError:function(t){console.error(t)};function lh(t){this._internalRoot=t}Mc.prototype.render=lh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(xe(409));Sc(t,e,null,null)};Mc.prototype.unmount=lh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Yr(function(){Sc(null,t,null,null)}),e[Yi]=null}};function Mc(t){this._internalRoot=t}Mc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Og();t={blockedOn:null,target:t,priority:e};for(var n=0;n<cr.length&&e!==0&&e<cr[n].priority;n++);cr.splice(n,0,t),n===0&&Bg(t)}};function ch(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ec(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Wp(){}function z_(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Kl(o);s.call(u)}}var o=ax(e,i,t,0,null,!1,!1,"",Wp);return t._reactRootContainer=o,t[Yi]=o.current,Wa(t.nodeType===8?t.parentNode:t),Yr(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var l=i;i=function(){var u=Kl(c);l.call(u)}}var c=ah(t,0,!1,null,null,!1,!1,"",Wp);return t._reactRootContainer=c,t[Yi]=c.current,Wa(t.nodeType===8?t.parentNode:t),Yr(function(){Sc(e,c,n,i)}),c}function wc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var l=r;r=function(){var c=Kl(o);l.call(c)}}Sc(e,o,t,r)}else o=z_(n,e,t,r,i);return Kl(o)}Ug=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ea(e.pendingLanes);n!==0&&(Cf(e,n|1),Ln(e,Gt()),!(gt&6)&&(Vs=Gt()+500,Nr()))}break;case 13:Yr(function(){var i=Ki(t,1);if(i!==null){var r=En();pi(i,t,1,r)}}),oh(t,1)}};Rf=function(t){if(t.tag===13){var e=Ki(t,134217728);if(e!==null){var n=En();pi(e,t,134217728,n)}oh(t,134217728)}};Fg=function(t){if(t.tag===13){var e=Mr(t),n=Ki(t,e);if(n!==null){var i=En();pi(n,t,e,i)}oh(t,e)}};Og=function(){return Et};zg=function(t,e){var n=Et;try{return Et=t,e()}finally{Et=n}};Vu=function(t,e,n){switch(e){case"input":if(Fu(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=pc(i);if(!r)throw Error(xe(90));gg(i),Fu(i,r)}}}break;case"textarea":vg(t,n);break;case"select":e=n.value,e!=null&&Ns(t,!!n.multiple,e,!1)}};Tg=nh;bg=Yr;var B_={usingClientEntryPoint:!1,Events:[co,Es,pc,Eg,wg,nh]},pa={findFiberByHostInstance:zr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},j_={bundleType:pa.bundleType,version:pa.version,rendererPackageName:pa.rendererPackageName,rendererConfig:pa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Zi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Rg(t),t===null?null:t.stateNode},findFiberByHostInstance:pa.findFiberByHostInstance||O_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Fo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Fo.isDisabled&&Fo.supportsFiber)try{uc=Fo.inject(j_),wi=Fo}catch{}}Vn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=B_;Vn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ch(e))throw Error(xe(200));return F_(t,e,null,n)};Vn.createRoot=function(t,e){if(!ch(t))throw Error(xe(299));var n=!1,i="",r=ox;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=ah(t,1,!1,null,null,n,!1,i,r),t[Yi]=e.current,Wa(t.nodeType===8?t.parentNode:t),new lh(e)};Vn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(xe(188)):(t=Object.keys(t).join(","),Error(xe(268,t)));return t=Rg(e),t=t===null?null:t.stateNode,t};Vn.flushSync=function(t){return Yr(t)};Vn.hydrate=function(t,e,n){if(!Ec(e))throw Error(xe(200));return wc(null,t,e,!0,n)};Vn.hydrateRoot=function(t,e,n){if(!ch(t))throw Error(xe(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=ox;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=ax(e,null,t,1,n??null,r,!1,s,o),t[Yi]=e.current,Wa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Mc(e)};Vn.render=function(t,e,n){if(!Ec(e))throw Error(xe(200));return wc(null,t,e,!1,n)};Vn.unmountComponentAtNode=function(t){if(!Ec(t))throw Error(xe(40));return t._reactRootContainer?(Yr(function(){wc(null,null,t,!1,function(){t._reactRootContainer=null,t[Yi]=null})}),!0):!1};Vn.unstable_batchedUpdates=nh;Vn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Ec(n))throw Error(xe(200));if(t==null||t._reactInternals===void 0)throw Error(xe(38));return wc(t,e,n,!1,i)};Vn.version="18.3.1-next-f1338f8080-20240426";function lx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(lx)}catch(t){console.error(t)}}lx(),lg.exports=Vn;var H_=lg.exports,Xp=H_;Nu.createRoot=Xp.createRoot,Nu.hydrateRoot=Xp.hydrateRoot;/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),cx=(...t)=>t.filter((e,n,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var V_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=K.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:o,...l},c)=>K.createElement("svg",{ref:c,...V_,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:cx("lucide",r),...l},[...o.map(([u,h])=>K.createElement(u,h)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ne=(t,e)=>{const n=K.forwardRef(({className:i,...r},s)=>K.createElement(W_,{ref:s,iconNode:e,className:cx(`lucide-${G_(t)}`,i),...r}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ux=Ne("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=Ne("Anchor",[["path",{d:"M12 22V8",key:"qkxhtm"}],["path",{d:"M5 12H2a10 10 0 0 0 20 0h-3",key:"1hv3nh"}],["circle",{cx:"12",cy:"5",r:"3",key:"rqqgnr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=Ne("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qp=Ne("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dx=Ne("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=Ne("BookCheck",[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",key:"k3hazp"}],["path",{d:"m9 9.5 2 2 4-4",key:"1dth82"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=Ne("BookOpenCheck",[["path",{d:"M12 21V7",key:"gj6g52"}],["path",{d:"m16 12 2 2 4-4",key:"mdajum"}],["path",{d:"M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3",key:"8arnkb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=Ne("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fx=Ne("Bookmark",[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ed=Ne("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=Ne("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uh=Ne("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=Ne("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wd=Ne("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hx=Ne("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ql=Ne("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zl=Ne("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=Ne("CircleArrowDown",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 8v8",key:"napkw2"}],["path",{d:"m8 12 4 4 4-4",key:"k98ssh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kr=Ne("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Td=Ne("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $p=Ne("Circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dh=Ne("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const px=Ne("Coins",[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e1=Ne("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fh=Ne("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bd=Ne("Crown",[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=Ne("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n1=Ne("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mx=Ne("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=Ne("FileCode2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r1=Ne("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hh=Ne("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s1=Ne("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a1=Ne("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gx=Ne("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=Ne("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=Ne("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kp=Ne("KeyRound",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xx=Ne("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l1=Ne("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c1=Ne("MemoryStick",[["path",{d:"M6 19v-3",key:"1nvgqn"}],["path",{d:"M10 19v-3",key:"iu8nkm"}],["path",{d:"M14 19v-3",key:"kcehxu"}],["path",{d:"M18 19v-3",key:"1vh91z"}],["path",{d:"M8 11V9",key:"63erz4"}],["path",{d:"M16 11V9",key:"fru6f3"}],["path",{d:"M12 11V9",key:"ha00sb"}],["path",{d:"M2 15h20",key:"16ne18"}],["path",{d:"M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.1a2 2 0 0 0 0 3.837V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5.1a2 2 0 0 0 0-3.837Z",key:"lhddv3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u1=Ne("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eo=Ne("MonitorPlay",[["path",{d:"M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z",key:"1pctta"}],["path",{d:"M12 17v4",key:"1riwvh"}],["path",{d:"M8 21h8",key:"1ev6f3"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2",key:"x3v2xh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d1=Ne("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=Ne("PackageCheck",[["path",{d:"m16 16 2 2 4-4",key:"gfu2re"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h1=Ne("PenTool",[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vx=Ne("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p1=Ne("Printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yx=Ne("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _x=Ne("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=Ne("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sx=Ne("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mx=Ne("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ph=Ne("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ai=Ne("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=Ne("Ship",[["path",{d:"M12 10.189V14",key:"1p8cqu"}],["path",{d:"M12 2v3",key:"qbqxhf"}],["path",{d:"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6",key:"qpkstq"}],["path",{d:"M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76",key:"7tigtc"}],["path",{d:"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"1924j5"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=Ne("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v1=Ne("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ws=Ne("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=Ne("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=Ne("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=Ne("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M1=Ne("TrainFront",[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1",key:"1v71zp"}],["path",{d:"m9 15-1-1",key:"1yrq24"}],["path",{d:"m15 15 1-1",key:"1t0d6s"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z",key:"1p0hjs"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m16 19 2 3",key:"xo31yx"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=Ne("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=Ne("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=Ne("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b1=Ne("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=Ne("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mh=Ne("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),A1="/api";async function Nt(t,e={}){const n=await fetch(`${A1}${t}`,{headers:{"Content-Type":"application/json",...e.headers||{}},...e}),i=await n.json();if(!n.ok)throw new Error(i.error||`Request failed (${n.status})`);return i}const ht={getFields:()=>Nt("/fields"),getHealth:(t="CS")=>Nt(`/health?field=${encodeURIComponent(t)}`),getSyllabus:(t="CS")=>Nt(`/syllabus?field=${encodeURIComponent(t)}`),getPapers:(t="CS")=>Nt(`/papers?field=${encodeURIComponent(t)}`),getPaperDetail:(t,e="CS",n=!1)=>Nt(`/papers/${encodeURIComponent(t)}?field=${encodeURIComponent(e)}&includeOut=${n?"1":"0"}`),solveAssist:t=>Nt("/questions/solve-assist",{method:"POST",body:JSON.stringify(t)}),getMlMetrics:(t="CS")=>Nt(`/ml/metrics?field=${encodeURIComponent(t)}`),classifyQuestion:t=>Nt("/ml/classify",{method:"POST",body:JSON.stringify({text:t})}),retrainMl:()=>Nt("/ml/retrain",{method:"POST"}),startExam:t=>Nt("/exams/start",{method:"POST",body:JSON.stringify(t)}),saveExam:(t,e)=>Nt(`/exams/${encodeURIComponent(t)}/save`,{method:"POST",body:JSON.stringify(e)}),submitExam:(t,e)=>Nt(`/exams/${encodeURIComponent(t)}/submit`,{method:"POST",body:JSON.stringify(e)}),getExamHistory:(t=null)=>Nt(`/exams/history${t?`?field=${encodeURIComponent(t)}`:""}`),getExamAttempt:t=>Nt(`/exams/${encodeURIComponent(t)}`),getProgress:()=>Nt("/progress"),saveProgress:t=>Nt("/progress",{method:"POST",body:JSON.stringify(t)}),startStudySession:(t="CS")=>Nt("/sessions/start",{method:"POST",body:JSON.stringify({field:t})}),heartbeatStudySession:(t,e)=>Nt("/sessions/heartbeat",{method:"POST",body:JSON.stringify({sessionId:t,field:e})}),endStudySession:t=>Nt("/sessions/end",{method:"POST",body:JSON.stringify({sessionId:t})}),getStudyCalendar:()=>Nt("/sessions/calendar"),getLicenseStatus:()=>Nt("/license/status"),verifyLicense:t=>Nt("/license/verify",{method:"POST",body:JSON.stringify(t||{})}),getVerificationReport:()=>Nt("/verification-report"),getSystemMetrics:()=>Nt("/system/metrics")};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gh="187",C1=0,Qp=1,R1=2,_l=1,wx=2,Ta=3,Qr=0,In=1,ji=2,Us=0,Ua=1,Zp=2,Jp=3,em=4,N1=5,xs=100,P1=101,L1=102,I1=103,D1=104,k1=200,U1=201,F1=202,O1=203,Tx=204,bx=205,z1=206,B1=207,j1=208,H1=209,G1=210,V1=211,W1=212,X1=213,q1=214,Ad=0,Cd=1,Rd=2,to=3,Nd=4,Pd=5,Ld=6,Id=7,Ax=0,$1=1,Y1=2,Xi=0,Cx=1,Rx=2,Nx=3,xh=4,Px=5,Lx=6,Ix=7,Dx=300,Xs=301,no=302,eu=303,tu=304,Dd=1e3,Vi=1001,kd=1002,un=1003,K1=1004,Oo=1005,Rn=1006,nu=1007,pr=1008,Bn=1009,kx=1010,Ux=1011,io=1012,vh=1013,Ci=1014,Mi=1015,Ri=1016,yh=1017,_h=1018,qs=1020,Fx=35902,Ox=35899,zx=1021,Bx=1022,Ei=1023,br=1026,mr=1027,jx=1028,Sh=1029,Zr=1030,Mh=1031,Eh=1033,Sl=33776,Ml=33777,El=33778,wl=33779,Ud=35840,Fd=35841,Od=35842,zd=35843,Bd=36196,jd=37492,Hd=37496,Gd=37488,Vd=37489,Jl=37490,Wd=37491,Xd=37808,qd=37809,$d=37810,Yd=37811,Kd=37812,Qd=37813,Zd=37814,Jd=37815,ef=37816,tf=37817,nf=37818,rf=37819,sf=37820,af=37821,of=36492,lf=36494,cf=36495,uf=36283,df=36284,ec=36285,ff=36286,Q1=3200,hf=0,Z1=1,dr="",On="srgb",tc="srgb-linear",nc="linear",Mt="srgb",iu=7680,J1=519,eS=512,tS=513,nS=514,Hx=515,iS=516,rS=517,Gx=518,Vx=519,sS=35044,tm="300 es",fi=2e3,ro=2001;function aS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ic(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function oS(){const t=ic("canvas");return t.style.display="block",t}const nm={};function im(...t){const e="THREE."+t.shift();console.log(e,...t)}function Wx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function We(...t){t=Wx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function yt(...t){t=Wx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Tl(...t){const e=t.join(" ");e in nm||(nm[e]=!0,We(...t))}function lS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const cS={[Ad]:Ad,[Rd]:Ld,[Nd]:Nd,[to]:Pd,[Cd]:Cd,[Ld]:Rd,[Id]:Id,[Pd]:to};class ns{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ru=Math.PI/180,rc=180/Math.PI;function fo(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[t&255]+mn[t>>8&255]+mn[t>>16&255]+mn[t>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function ut(t,e,n){return Math.max(e,Math.min(n,t))}function uS(t,e){return(t%e+e)%e}function su(t,e,n){return(1-n)*t+n*e}function dS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function wh(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fS(t,e){if(e.constructor===Float32Array)return t;const n=wh(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function hS(t,e){if(e.constructor===Float32Array)return t;const n=wh(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Ih=class Ih{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ih.prototype.isVector2=!0;let dt=Ih;class Js{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,l){let c=i[r+0],u=i[r+1],h=i[r+2],m=i[r+3],d=s[o+0],p=s[o+1],y=s[o+2],w=s[o+3];if(m!==w||c!==d||u!==p||h!==y){let v=c*d+u*p+h*y+m*w;v<0&&(d=-d,p=-p,y=-y,w=-w,v=-v);let f=1-l;if(v<.9995){const g=Math.acos(v),M=Math.sin(g);f=Math.sin(f*g)/M,l=Math.sin(l*g)/M,c=c*f+d*l,u=u*f+p*l,h=h*f+y*l,m=m*f+w*l}else{c=c*f+d*l,u=u*f+p*l,h=h*f+y*l,m=m*f+w*l;const g=1/Math.sqrt(c*c+u*u+h*h+m*m);c*=g,u*=g,h*=g,m*=g}}e[n]=c,e[n+1]=u,e[n+2]=h,e[n+3]=m}static multiplyQuaternionsFlat(e,n,i,r,s,o){const l=i[r],c=i[r+1],u=i[r+2],h=i[r+3],m=s[o],d=s[o+1],p=s[o+2],y=s[o+3];return e[n]=l*y+h*m+c*p-u*d,e[n+1]=c*y+h*d+u*m-l*p,e[n+2]=u*y+h*p+l*d-c*m,e[n+3]=h*y-l*m-c*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,l=Math.cos,c=Math.sin,u=l(i/2),h=l(r/2),m=l(s/2),d=c(i/2),p=c(r/2),y=c(s/2);switch(o){case"XYZ":this._x=d*h*m+u*p*y,this._y=u*p*m-d*h*y,this._z=u*h*y+d*p*m,this._w=u*h*m-d*p*y;break;case"YXZ":this._x=d*h*m+u*p*y,this._y=u*p*m-d*h*y,this._z=u*h*y-d*p*m,this._w=u*h*m+d*p*y;break;case"ZXY":this._x=d*h*m-u*p*y,this._y=u*p*m+d*h*y,this._z=u*h*y+d*p*m,this._w=u*h*m-d*p*y;break;case"ZYX":this._x=d*h*m-u*p*y,this._y=u*p*m+d*h*y,this._z=u*h*y-d*p*m,this._w=u*h*m+d*p*y;break;case"YZX":this._x=d*h*m+u*p*y,this._y=u*p*m+d*h*y,this._z=u*h*y-d*p*m,this._w=u*h*m-d*p*y;break;case"XZY":this._x=d*h*m-u*p*y,this._y=u*p*m-d*h*y,this._z=u*h*y+d*p*m,this._w=u*h*m+d*p*y;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],l=n[5],c=n[9],u=n[2],h=n[6],m=n[10],d=i+l+m;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>l&&i>m){const p=2*Math.sqrt(1+i-l-m);this._w=(h-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(l>m){const p=2*Math.sqrt(1+l-i-m);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+m-i-l);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,l=n._x,c=n._y,u=n._z,h=n._w;return this._x=i*h+o*l+r*u-s*c,this._y=r*h+o*c+s*l-i*u,this._z=s*h+o*u+i*c-r*l,this._w=o*h-i*l-r*c-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,r=-r,s=-s,o=-o,l=-l);let c=1-n;if(l<.9995){const u=Math.acos(l),h=Math.sin(u);c=Math.sin(c*u)/h,n=Math.sin(n*u)/h,this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+o*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Dh=class Dh{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(rm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(rm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,l=e.z,c=e.w,u=2*(o*r-l*i),h=2*(l*n-s*r),m=2*(s*i-o*n);return this.x=n+c*u+o*m-l*h,this.y=i+c*h+l*u-s*m,this.z=r+c*m+s*h-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this.z=ut(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this.z=ut(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,l=n.y,c=n.z;return this.x=r*c-s*l,this.y=s*o-i*c,this.z=i*l-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return au.copy(this).projectOnVector(e),this.sub(au)}reflect(e){return this.sub(au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dh.prototype.isVector3=!0;let Y=Dh;const au=new Y,rm=new Js,kh=class kh{constructor(e,n,i,r,s,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,l,c,u)}set(e,n,i,r,s,o,l,c,u){const h=this.elements;return h[0]=e,h[1]=r,h[2]=l,h[3]=n,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],l=i[3],c=i[6],u=i[1],h=i[4],m=i[7],d=i[2],p=i[5],y=i[8],w=r[0],v=r[3],f=r[6],g=r[1],M=r[4],_=r[7],T=r[2],A=r[5],x=r[8];return s[0]=o*w+l*g+c*T,s[3]=o*v+l*M+c*A,s[6]=o*f+l*_+c*x,s[1]=u*w+h*g+m*T,s[4]=u*v+h*M+m*A,s[7]=u*f+h*_+m*x,s[2]=d*w+p*g+y*T,s[5]=d*v+p*M+y*A,s[8]=d*f+p*_+y*x,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],h=e[8];return n*o*h-n*l*u-i*s*h+i*l*c+r*s*u-r*o*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],h=e[8],m=h*o-l*u,d=l*c-h*s,p=u*s-o*c,y=n*m+i*d+r*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/y;return e[0]=m*w,e[1]=(r*u-h*i)*w,e[2]=(l*i-r*o)*w,e[3]=d*w,e[4]=(h*n-r*c)*w,e[5]=(r*s-l*n)*w,e[6]=p*w,e[7]=(i*c-u*n)*w,e[8]=(o*n-i*s)*w,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,l){const c=Math.cos(s),u=Math.sin(s);return this.set(i*c,i*u,-i*(c*o+u*l)+o+e,-r*u,r*c,-r*(-u*o+c*l)+l+n,0,0,1),this}scale(e,n){return Tl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ou.makeScale(e,n)),this}rotate(e){return Tl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ou.makeRotation(-e)),this}translate(e,n){return Tl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ou.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kh.prototype.isMatrix3=!0;let Ye=kh;const ou=new Ye,sm=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),am=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pS(){const t={enabled:!0,workingColorSpace:tc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=Fs(r.r),r.g=Fs(r.g),r.b=Fs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===dr?nc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[tc]:{primaries:e,whitePoint:i,transfer:nc,toXYZ:sm,fromXYZ:am,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:sm,fromXYZ:am,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),t}const ct=pS();function qi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Fs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let ss;class mS{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ss===void 0&&(ss=ic("canvas")),ss.width=e.width,ss.height=e.height;const r=ss.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ss}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=ic("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=qi(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(qi(n[i]/255)*255):n[i]=qi(n[i]);return{data:n,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gS=0;class Th{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gS++}),this.uuid=fo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(lu(r[o].image)):s.push(lu(r[o]))}else s=lu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function lu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?mS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let xS=0;const cu=new Y;class vn extends ns{constructor(e=vn.DEFAULT_IMAGE,n=vn.DEFAULT_MAPPING,i=Vi,r=Vi,s=Rn,o=pr,l=Ei,c=Bn,u=vn.DEFAULT_ANISOTROPY,h=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xS++}),this.uuid=fo(),this.name="",this.source=new Th(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cu).x}get height(){return this.source.getSize(cu).y}get depth(){return this.source.getSize(cu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){We(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){We(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dd:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case kd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dd:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case kd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Dx;vn.DEFAULT_ANISOTROPY=1;const Uh=class Uh{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const c=e.elements,u=c[0],h=c[4],m=c[8],d=c[1],p=c[5],y=c[9],w=c[2],v=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(m-w)<.01&&Math.abs(y-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+w)<.1&&Math.abs(y+v)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(u+1)/2,_=(p+1)/2,T=(f+1)/2,A=(h+d)/4,x=(m+w)/4,S=(y+v)/4;return M>_&&M>T?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=A/i,s=x/i):_>T?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=A/r,s=S/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=x/s,r=S/s),this.set(i,r,s,n),this}let g=Math.sqrt((v-y)*(v-y)+(m-w)*(m-w)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(v-y)/g,this.y=(m-w)/g,this.z=(d-h)/g,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this.z=ut(this.z,e.z,n.z),this.w=ut(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this.z=ut(this.z,e,n),this.w=ut(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uh.prototype.isVector4=!0;let Ut=Uh;class vS extends ns{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ut(0,0,e,n),this.scissorTest=!1,this.viewport=new Ut(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new vn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Th(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends vS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Xx extends vn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yS extends vn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const lc=class lc{constructor(e,n,i,r,s,o,l,c,u,h,m,d,p,y,w,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,l,c,u,h,m,d,p,y,w,v)}set(e,n,i,r,s,o,l,c,u,h,m,d,p,y,w,v){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=l,f[13]=c,f[2]=u,f[6]=h,f[10]=m,f[14]=d,f[3]=p,f[7]=y,f[11]=w,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/as.setFromMatrixColumn(e,0).length(),s=1/as.setFromMatrixColumn(e,1).length(),o=1/as.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),u=Math.sin(r),h=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){const d=o*h,p=o*m,y=l*h,w=l*m;n[0]=c*h,n[4]=-c*m,n[8]=u,n[1]=p+y*u,n[5]=d-w*u,n[9]=-l*c,n[2]=w-d*u,n[6]=y+p*u,n[10]=o*c}else if(e.order==="YXZ"){const d=c*h,p=c*m,y=u*h,w=u*m;n[0]=d+w*l,n[4]=y*l-p,n[8]=o*u,n[1]=o*m,n[5]=o*h,n[9]=-l,n[2]=p*l-y,n[6]=w+d*l,n[10]=o*c}else if(e.order==="ZXY"){const d=c*h,p=c*m,y=u*h,w=u*m;n[0]=d-w*l,n[4]=-o*m,n[8]=y+p*l,n[1]=p+y*l,n[5]=o*h,n[9]=w-d*l,n[2]=-o*u,n[6]=l,n[10]=o*c}else if(e.order==="ZYX"){const d=o*h,p=o*m,y=l*h,w=l*m;n[0]=c*h,n[4]=y*u-p,n[8]=d*u+w,n[1]=c*m,n[5]=w*u+d,n[9]=p*u-y,n[2]=-u,n[6]=l*c,n[10]=o*c}else if(e.order==="YZX"){const d=o*c,p=o*u,y=l*c,w=l*u;n[0]=c*h,n[4]=w-d*m,n[8]=y*m+p,n[1]=m,n[5]=o*h,n[9]=-l*h,n[2]=-u*h,n[6]=p*m+y,n[10]=d-w*m}else if(e.order==="XZY"){const d=o*c,p=o*u,y=l*c,w=l*u;n[0]=c*h,n[4]=-m,n[8]=u*h,n[1]=d*m+w,n[5]=o*h,n[9]=p*m-y,n[2]=y*m-p,n[6]=l*h,n[10]=w*m+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_S,e,SS)}lookAt(e,n,i){const r=this.elements;return kn.subVectors(e,n),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),tr.crossVectors(i,kn),tr.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),tr.crossVectors(i,kn)),tr.normalize(),zo.crossVectors(kn,tr),r[0]=tr.x,r[4]=zo.x,r[8]=kn.x,r[1]=tr.y,r[5]=zo.y,r[9]=kn.y,r[2]=tr.z,r[6]=zo.z,r[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],l=i[4],c=i[8],u=i[12],h=i[1],m=i[5],d=i[9],p=i[13],y=i[2],w=i[6],v=i[10],f=i[14],g=i[3],M=i[7],_=i[11],T=i[15],A=r[0],x=r[4],S=r[8],N=r[12],R=r[1],P=r[5],O=r[9],V=r[13],D=r[2],I=r[6],B=r[10],U=r[14],H=r[3],j=r[7],q=r[11],ne=r[15];return s[0]=o*A+l*R+c*D+u*H,s[4]=o*x+l*P+c*I+u*j,s[8]=o*S+l*O+c*B+u*q,s[12]=o*N+l*V+c*U+u*ne,s[1]=h*A+m*R+d*D+p*H,s[5]=h*x+m*P+d*I+p*j,s[9]=h*S+m*O+d*B+p*q,s[13]=h*N+m*V+d*U+p*ne,s[2]=y*A+w*R+v*D+f*H,s[6]=y*x+w*P+v*I+f*j,s[10]=y*S+w*O+v*B+f*q,s[14]=y*N+w*V+v*U+f*ne,s[3]=g*A+M*R+_*D+T*H,s[7]=g*x+M*P+_*I+T*j,s[11]=g*S+M*O+_*B+T*q,s[15]=g*N+M*V+_*U+T*ne,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],l=e[5],c=e[9],u=e[13],h=e[2],m=e[6],d=e[10],p=e[14],y=e[3],w=e[7],v=e[11],f=e[15],g=c*p-u*d,M=l*p-u*m,_=l*d-c*m,T=o*p-u*h,A=o*d-c*h,x=o*m-l*h;return n*(w*g-v*M+f*_)-i*(y*g-v*T+f*A)+r*(y*M-w*T+f*x)-s*(y*_-w*A+v*x)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10];return n*(o*h-l*u)-i*(s*h-l*c)+r*(s*u-o*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],h=e[8],m=e[9],d=e[10],p=e[11],y=e[12],w=e[13],v=e[14],f=e[15],g=n*l-i*o,M=n*c-r*o,_=n*u-s*o,T=i*c-r*l,A=i*u-s*l,x=r*u-s*c,S=h*w-m*y,N=h*v-d*y,R=h*f-p*y,P=m*v-d*w,O=m*f-p*w,V=d*f-p*v,D=g*V-M*O+_*P+T*R-A*N+x*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/D;return e[0]=(l*V-c*O+u*P)*I,e[1]=(r*O-i*V-s*P)*I,e[2]=(w*x-v*A+f*T)*I,e[3]=(d*A-m*x-p*T)*I,e[4]=(c*R-o*V-u*N)*I,e[5]=(n*V-r*R+s*N)*I,e[6]=(v*_-y*x-f*M)*I,e[7]=(h*x-d*_+p*M)*I,e[8]=(o*O-l*R+u*S)*I,e[9]=(i*R-n*O-s*S)*I,e[10]=(y*A-w*_+f*g)*I,e[11]=(m*_-h*A-p*g)*I,e[12]=(l*N-o*P-c*S)*I,e[13]=(n*P-i*N+r*S)*I,e[14]=(w*M-y*T-v*g)*I,e[15]=(h*T-m*M+d*g)*I,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,l=e.y,c=e.z,u=s*o,h=s*l;return this.set(u*o+i,u*l-r*c,u*c+r*l,0,u*l+r*c,h*l+i,h*c-r*o,0,u*c-r*l,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,l=n._z,c=n._w,u=s+s,h=o+o,m=l+l,d=s*u,p=s*h,y=s*m,w=o*h,v=o*m,f=l*m,g=c*u,M=c*h,_=c*m,T=i.x,A=i.y,x=i.z;return r[0]=(1-(w+f))*T,r[1]=(p+_)*T,r[2]=(y-M)*T,r[3]=0,r[4]=(p-_)*A,r[5]=(1-(d+f))*A,r[6]=(v+g)*A,r[7]=0,r[8]=(y+M)*x,r[9]=(v-g)*x,r[10]=(1-(d+w))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=as.set(r[0],r[1],r[2]).length();const l=as.set(r[4],r[5],r[6]).length(),c=as.set(r[8],r[9],r[10]).length();s<0&&(o=-o),si.copy(this);const u=1/o,h=1/l,m=1/c;return si.elements[0]*=u,si.elements[1]*=u,si.elements[2]*=u,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=m,si.elements[9]*=m,si.elements[10]*=m,n.setFromRotationMatrix(si),i.x=o,i.y=l,i.z=c,this}makePerspective(e,n,i,r,s,o,l=fi,c=!1){const u=this.elements,h=2*s/(n-e),m=2*s/(i-r),d=(n+e)/(n-e),p=(i+r)/(i-r);let y,w;if(c)y=s/(o-s),w=o*s/(o-s);else if(l===fi)y=-(o+s)/(o-s),w=-2*o*s/(o-s);else if(l===ro)y=-o/(o-s),w=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=m,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=w,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,l=fi,c=!1){const u=this.elements,h=2/(n-e),m=2/(i-r),d=-(n+e)/(n-e),p=-(i+r)/(i-r);let y,w;if(c)y=1/(o-s),w=o/(o-s);else if(l===fi)y=-2/(o-s),w=-(o+s)/(o-s);else if(l===ro)y=-1/(o-s),w=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=m,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=y,u[14]=w,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};lc.prototype.isMatrix4=!0;let Ot=lc;const as=new Y,si=new Ot,_S=new Y(0,0,0),SS=new Y(1,1,1),tr=new Y,zo=new Y,kn=new Y,om=new Ot,lm=new Js;class Ar{constructor(e=0,n=0,i=0,r=Ar.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],l=r[8],c=r[1],u=r[5],h=r[9],m=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ut(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return om.makeRotationFromQuaternion(e),this.setFromRotationMatrix(om,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return lm.setFromEuler(this),this.setFromQuaternion(lm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ar.DEFAULT_ORDER="XYZ";class qx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let MS=0;const cm=new Y,os=new Js,Di=new Ot,Bo=new Y,ma=new Y,ES=new Y,wS=new Js,um=new Y(1,0,0),dm=new Y(0,1,0),fm=new Y(0,0,1),hm={type:"added"},TS={type:"removed"},ls={type:"childadded",child:null},uu={type:"childremoved",child:null};class Kt extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:MS++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new Y,n=new Ar,i=new Js,r=new Y(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Ye}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return os.setFromAxisAngle(e,n),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,n){return os.setFromAxisAngle(e,n),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(um,e)}rotateY(e){return this.rotateOnAxis(dm,e)}rotateZ(e){return this.rotateOnAxis(fm,e)}translateOnAxis(e,n){return cm.copy(e).applyQuaternion(this.quaternion),this.position.add(cm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(um,e)}translateY(e){return this.translateOnAxis(dm,e)}translateZ(e){return this.translateOnAxis(fm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Bo.copy(e):Bo.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(ma,Bo,this.up):Di.lookAt(Bo,ma,this.up),this.quaternion.setFromRotationMatrix(Di),r&&(Di.extractRotation(r.matrixWorld),os.setFromRotationMatrix(Di),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hm),ls.child=e,this.dispatchEvent(ls),ls.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(TS),uu.child=e,this.dispatchEvent(uu),uu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hm),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,ES),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,wS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){const m=c[u];s(e.shapes,m)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(n){const l=o(e.geometries),c=o(e.materials),u=o(e.textures),h=o(e.images),m=o(e.shapes),d=o(e.skeletons),p=o(e.animations),y=o(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),y.length>0&&(i.nodes=y)}return i.object=r,i;function o(l){const c=[];for(const u in l){const h=l[u];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Kt.DEFAULT_UP=new Y(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class bn extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bS={type:"move"};class du{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const l=this._targetRay,c=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const w of e.hand.values()){const v=n.getJointPose(w,i),f=this._getHandJoint(u,w);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const h=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],d=h.position.distanceTo(m.position),p=.02,y=.005;u.inputState.pinching&&d>p+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(bS)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new bn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const $x={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},jo={h:0,s:0,l:0};function fu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class lt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ct.workingColorSpace){return this.r=e,this.g=n,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ct.workingColorSpace){if(e=uS(e,1),n=ut(n,0,1),i=ut(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=fu(o,s,e+1/3),this.g=fu(o,s,e),this.b=fu(o,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,n=On){function i(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:We("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=On){const i=$x[e.toLowerCase()];return i!==void 0?this.setHex(i,n):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return ct.workingToColorSpace(gn.copy(this),e),Math.round(ut(gn.r*255,0,255))*65536+Math.round(ut(gn.g*255,0,255))*256+Math.round(ut(gn.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ct.workingColorSpace){ct.workingToColorSpace(gn.copy(this),n);const i=gn.r,r=gn.g,s=gn.b,o=Math.max(i,r,s),l=Math.min(i,r,s);let c,u;const h=(l+o)/2;if(l===o)c=0,u=0;else{const m=o-l;switch(u=h<=.5?m/(o+l):m/(2-o-l),o){case i:c=(r-s)/m+(r<s?6:0);break;case r:c=(s-i)/m+2;break;case s:c=(i-r)/m+4;break}c/=6}return e.h=c,e.s=u,e.l=h,e}getRGB(e,n=ct.workingColorSpace){return ct.workingToColorSpace(gn.copy(this),n),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=On){ct.workingToColorSpace(gn.copy(this),e);const n=gn.r,i=gn.g,r=gn.b;return e!==On?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+n,nr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(nr),e.getHSL(jo);const i=su(nr.h,jo.h,n),r=su(nr.s,jo.s,n),s=su(nr.l,jo.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new lt;lt.NAMES=$x;class bh{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new lt(e),this.density=n}clone(){return new bh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class AS extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ar,this.environmentIntensity=1,this.environmentRotation=new Ar,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const ai=new Y,ki=new Y,hu=new Y,Ui=new Y,cs=new Y,us=new Y,pm=new Y,pu=new Y,mu=new Y,gu=new Y,xu=new Ut,vu=new Ut,yu=new Ut;class di{constructor(e=new Y,n=new Y,i=new Y){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ai.subVectors(e,n),r.cross(ai);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){ai.subVectors(r,n),ki.subVectors(i,n),hu.subVectors(e,n);const o=ai.dot(ai),l=ai.dot(ki),c=ai.dot(hu),u=ki.dot(ki),h=ki.dot(hu),m=o*u-l*l;if(m===0)return s.set(0,0,0),null;const d=1/m,p=(u*c-l*h)*d,y=(o*h-l*c)*d;return s.set(1-p-y,y,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,n,i,r,s,o,l,c){return this.getBarycoord(e,n,i,r,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ui.x),c.addScaledVector(o,Ui.y),c.addScaledVector(l,Ui.z),c)}static getInterpolatedAttribute(e,n,i,r,s,o){return xu.setScalar(0),vu.setScalar(0),yu.setScalar(0),xu.fromBufferAttribute(e,n),vu.fromBufferAttribute(e,i),yu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(xu,s.x),o.addScaledVector(vu,s.y),o.addScaledVector(yu,s.z),o}static isFrontFacing(e,n,i,r){return ai.subVectors(i,n),ki.subVectors(e,n),ai.cross(ki).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ai.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return di.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return di.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,l;cs.subVectors(r,i),us.subVectors(s,i),pu.subVectors(e,i);const c=cs.dot(pu),u=us.dot(pu);if(c<=0&&u<=0)return n.copy(i);mu.subVectors(e,r);const h=cs.dot(mu),m=us.dot(mu);if(h>=0&&m<=h)return n.copy(r);const d=c*m-h*u;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),n.copy(i).addScaledVector(cs,o);gu.subVectors(e,s);const p=cs.dot(gu),y=us.dot(gu);if(y>=0&&p<=y)return n.copy(s);const w=p*u-c*y;if(w<=0&&u>=0&&y<=0)return l=u/(u-y),n.copy(i).addScaledVector(us,l);const v=h*y-p*m;if(v<=0&&m-h>=0&&p-y>=0)return pm.subVectors(s,r),l=(m-h)/(m-h+(p-y)),n.copy(r).addScaledVector(pm,l);const f=1/(v+w+d);return o=w*f,l=d*f,n.copy(i).addScaledVector(cs,o).addScaledVector(us,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ho{constructor(e=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(oi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(oi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=oi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(s,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ho.copy(i.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),Go.subVectors(this.max,ga),ds.subVectors(e.a,ga),fs.subVectors(e.b,ga),hs.subVectors(e.c,ga),ir.subVectors(fs,ds),rr.subVectors(hs,fs),Ir.subVectors(ds,hs);let n=[0,-ir.z,ir.y,0,-rr.z,rr.y,0,-Ir.z,Ir.y,ir.z,0,-ir.x,rr.z,0,-rr.x,Ir.z,0,-Ir.x,-ir.y,ir.x,0,-rr.y,rr.x,0,-Ir.y,Ir.x,0];return!_u(n,ds,fs,hs,Go)||(n=[1,0,0,0,1,0,0,0,1],!_u(n,ds,fs,hs,Go))?!1:(Vo.crossVectors(ir,rr),n=[Vo.x,Vo.y,Vo.z],_u(n,ds,fs,hs,Go))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Fi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],oi=new Y,Ho=new ho,ds=new Y,fs=new Y,hs=new Y,ir=new Y,rr=new Y,Ir=new Y,ga=new Y,Go=new Y,Vo=new Y,Dr=new Y;function _u(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Dr.fromArray(t,s);const l=r.x*Math.abs(Dr.x)+r.y*Math.abs(Dr.y)+r.z*Math.abs(Dr.z),c=e.dot(Dr),u=n.dot(Dr),h=i.dot(Dr);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>l)return!1}return!0}const Wt=new Y,Wo=new dt;let CS=0;class Vr extends ns{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:CS++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=sS,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=e!==void 0?wh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Wo.fromBufferAttribute(this,n),Wo.applyMatrix3(e),this.setXY(n,Wo.x,Wo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix3(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix4(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyNormalMatrix(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.transformDirection(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):fS(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):hS(e,this.array)}}class Yx extends Vr{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Kx extends Vr{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class sn extends Vr{constructor(e,n,i){super(new Float32Array(e),n,i)}}const RS=new ho,xa=new Y,Su=new Y;class Ah{constructor(e=new Y,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):RS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);const n=xa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(xa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(Su)),this.expandByPoint(xa.copy(e.center).sub(Su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let NS=0;const qn=new Ot,Mu=new Kt,ps=new Y,Un=new ho,va=new ho,en=new Y;class Ni extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:NS++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(aS(e)?Kx:Yx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,n,i){return qn.makeTranslation(e,n,i),this.applyMatrix4(qn),this}scale(e,n,i){return qn.makeScale(e,n,i),this.applyMatrix4(qn),this}lookAt(e){return Mu.lookAt(e),Mu.updateMatrix(),this.applyMatrix4(Mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new sn(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ho);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ah);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const l=n[s];va.setFromBufferAttribute(l),this.morphTargetsRelative?(en.addVectors(Un.min,va.min),Un.expandByPoint(en),en.addVectors(Un.max,va.max),Un.expandByPoint(en)):(Un.expandByPoint(va.min),Un.expandByPoint(va.max))}Un.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)en.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(en));if(n)for(let s=0,o=n.length;s<o;s++){const l=n[s],c=this.morphTargetsRelative;for(let u=0,h=l.count;u<h;u++)en.fromBufferAttribute(l,u),c&&(ps.fromBufferAttribute(e,u),en.add(ps)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Vr(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const l=[],c=[],u=new Uint8Array(i.count);for(let N=0;N<i.count;N++)l[N]=new Y,c[N]=new Y;const h=new Y,m=new Y,d=new Y,p=new dt,y=new dt,w=new dt,v=new Y,f=new Y;function g(N,R,P){u[N]=u[R]=u[P]=1,h.fromBufferAttribute(i,N),m.fromBufferAttribute(i,R),d.fromBufferAttribute(i,P),p.fromBufferAttribute(s,N),y.fromBufferAttribute(s,R),w.fromBufferAttribute(s,P),m.sub(h),d.sub(h),y.sub(p),w.sub(p);const O=1/(y.x*w.y-w.x*y.y);isFinite(O)&&(v.copy(m).multiplyScalar(w.y).addScaledVector(d,-y.y).multiplyScalar(O),f.copy(d).multiplyScalar(y.x).addScaledVector(m,-w.x).multiplyScalar(O),l[N].add(v),l[R].add(v),l[P].add(v),c[N].add(f),c[R].add(f),c[P].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let N=0,R=M.length;N<R;++N){const P=M[N],O=P.start,V=P.count;for(let D=O,I=O+V;D<I;D+=3)g(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const _=new Y,T=new Y,A=new Y,x=new Y;function S(N){A.fromBufferAttribute(r,N),x.copy(A);const R=l[N];_.copy(R),_.sub(A.multiplyScalar(A.dot(R))).normalize(),T.crossVectors(x,R);const O=T.dot(c[N])<0?-1:1;o.setXYZW(N,_.x,_.y,_.z,O)}for(let N=0,R=i.count;N<R;++N)u[N]&&S(N);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Vr(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new Y,s=new Y,o=new Y,l=new Y,c=new Y,u=new Y,h=new Y,m=new Y;if(e)for(let d=0,p=e.count;d<p;d+=3){const y=e.getX(d+0),w=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(n,y),s.fromBufferAttribute(n,w),o.fromBufferAttribute(n,v),h.subVectors(o,s),m.subVectors(r,s),h.cross(m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,w),u.fromBufferAttribute(i,v),l.add(h),c.add(h),u.add(h),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(w,c.x,c.y,c.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,s),m.subVectors(r,s),h.cross(m),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)en.fromBufferAttribute(e,n),en.normalize(),e.setXYZ(n,en.x,en.y,en.z)}toNonIndexed(){function e(l,c){const u=l.array,h=l.itemSize,m=l.normalized,d=new u.constructor(c.length*h);let p=0,y=0;for(let w=0,v=c.length;w<v;w++){l.isInterleavedBufferAttribute?p=c[w]*l.data.stride+l.offset:p=c[w]*h;for(let f=0;f<h;f++)d[y++]=u[p++]}return new Vr(d,h,m)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ni,i=this.index.array,r=this.attributes;for(const l in r){const c=r[l],u=e(c,i);n.setAttribute(l,u)}const s=this.morphAttributes;for(const l in s){const c=[],u=s[l];for(let h=0,m=u.length;h<m;h++){const d=u[h],p=e(d,i);c.push(p)}n.morphAttributes[l]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const u=o[l];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],h=[];for(let m=0,d=u.length;m<d;m++){const p=u[m];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const h=r[u];this.setAttribute(u,h.clone(n))}const s=e.morphAttributes;for(const u in s){const h=[],m=s[u];for(let d=0,p=m.length;d<p;d++)h.push(m[d].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,h=o.length;u<h;u++){const m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Eu=new Y,PS=new Y,LS=new Ye;class lr{constructor(e=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Eu.subVectors(i,n).cross(PS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Eu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||LS.getNormalMatrix(e),r=this.coplanarPoint(Eu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let IS=0;class po extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:IS++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=Ua,this.side=Qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tx,this.blendDst=bx,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=J1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=iu,this.stencilZFail=iu,this.stencilZPass=iu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){We(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){We(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const l in s){const c=s[l];delete c.metadata,o.push(c)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new lr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new dt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Oi=new Y,wu=new Y,Xo=new Y,qo=new Y;class DS{constructor(e=new Y,n=new Y(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Oi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,n),Oi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){wu.copy(e).add(n).multiplyScalar(.5),Xo.copy(n).sub(e).normalize(),qo.copy(this.origin).sub(wu);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Xo),l=qo.dot(this.direction),c=-qo.dot(Xo),u=qo.lengthSq(),h=Math.abs(1-o*o);let m,d,p,y;if(h>0)if(m=o*c-l,d=o*l-c,y=s*h,m>=0)if(d>=-y)if(d<=y){const w=1/h;m*=w,d*=w,p=m*(m+o*d+2*l)+d*(o*m+d+2*c)+u}else d=s,m=Math.max(0,-(o*d+l)),p=-m*m+d*(d+2*c)+u;else d=-s,m=Math.max(0,-(o*d+l)),p=-m*m+d*(d+2*c)+u;else d<=-y?(m=Math.max(0,-(-o*s+l)),d=m>0?-s:Math.min(Math.max(-s,-c),s),p=-m*m+d*(d+2*c)+u):d<=y?(m=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+u):(m=Math.max(0,-(o*s+l)),d=m>0?s:Math.min(Math.max(-s,-c),s),p=-m*m+d*(d+2*c)+u);else d=o>0?-s:s,m=Math.max(0,-(o*d+l)),p=-m*m+d*(d+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(wu).addScaledVector(Xo,d),p}intersectSphere(e,n){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);const i=Oi.dot(this.direction),r=Oi.dot(Oi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,l,c;const u=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),m>=0?(l=(e.min.z-d.z)*m,c=(e.max.z-d.z)*m):(l=(e.max.z-d.z)*m,c=(e.min.z-d.z)*m),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,l=this.direction,c=l.x,u=l.y,h=l.z,m=e.x-o.x,d=e.y-o.y,p=e.z-o.z,y=n.x-o.x,w=n.y-o.y,v=n.z-o.z,f=i.x-o.x,g=i.y-o.y,M=i.z-o.z,_=Math.abs(c),T=Math.abs(u),A=Math.abs(h);let x,S,N,R,P,O,V,D,I,B,U,H;if(_>=T&&_>=A?(N=c,O=m,I=y,H=f,c>=0?(x=u,S=h,R=d,P=p,V=w,D=v,B=g,U=M):(x=h,S=u,R=p,P=d,V=v,D=w,B=M,U=g)):T>=A?(N=u,O=d,I=w,H=g,u>=0?(x=h,S=c,R=p,P=m,V=v,D=y,B=M,U=f):(x=c,S=h,R=m,P=p,V=y,D=v,B=f,U=M)):(N=h,O=p,I=v,H=M,h>=0?(x=c,S=u,R=m,P=d,V=y,D=w,B=f,U=g):(x=u,S=c,R=d,P=m,V=w,D=y,B=g,U=f)),N===0)return null;const j=x/N,q=S/N,ne=1/N,fe=R-j*O,Ie=P-q*O,ee=V-j*I,ve=D-q*I,oe=B-j*H,De=U-q*H,he=oe*ve-De*ee,ce=fe*De-Ie*oe,ze=ee*Ie-ve*fe;if(r){if(he<0||ce<0||ze<0)return null}else if((he<0||ce<0||ze<0)&&(he>0||ce>0||ze>0))return null;const Fe=he+ce+ze;if(Fe===0)return null;const Xe=ne*(he*O+ce*I+ze*H);return(Fe>0?Xe<0:Xe>0)?null:this.at(Xe/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qx extends po{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ar,this.combine=Ax,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mm=new Ot,kr=new DS,$o=new Ah,gm=new Y,Yo=new Y,Ko=new Y,Qo=new Y,Tu=new Y,Zo=new Y,xm=new Y,Jo=new Y;class $e extends Kt{constructor(e=new Ni,n=new Qx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){Zo.set(0,0,0);for(let c=0,u=s.length;c<u;c++){const h=l[c],m=s[c];h!==0&&(Tu.fromBufferAttribute(m,e),o?Zo.addScaledVector(Tu,h):Zo.addScaledVector(Tu.sub(n),h))}n.add(Zo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(s),kr.copy(e.ray).recast(e.near),!($o.containsPoint(kr.origin)===!1&&(kr.intersectSphere($o,gm)===null||kr.origin.distanceToSquared(gm)>(e.far-e.near)**2))&&(mm.copy(s).invert(),kr.copy(e.ray).applyMatrix4(mm),!(i.boundingBox!==null&&kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,kr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,h=s.attributes.uv1,m=s.attributes.normal,d=s.groups,p=s.drawRange;if(l!==null)if(Array.isArray(o))for(let y=0,w=d.length;y<w;y++){const v=d[y],f=o[v.materialIndex],g=Math.max(v.start,p.start),M=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let _=g,T=M;_<T;_+=3){const A=l.getX(_),x=l.getX(_+1),S=l.getX(_+2);r=el(this,f,e,i,u,h,m,A,x,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const y=Math.max(0,p.start),w=Math.min(l.count,p.start+p.count);for(let v=y,f=w;v<f;v+=3){const g=l.getX(v),M=l.getX(v+1),_=l.getX(v+2);r=el(this,o,e,i,u,h,m,g,M,_),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,w=d.length;y<w;y++){const v=d[y],f=o[v.materialIndex],g=Math.max(v.start,p.start),M=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let _=g,T=M;_<T;_+=3){const A=_,x=_+1,S=_+2;r=el(this,f,e,i,u,h,m,A,x,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const y=Math.max(0,p.start),w=Math.min(c.count,p.start+p.count);for(let v=y,f=w;v<f;v+=3){const g=v,M=v+1,_=v+2;r=el(this,o,e,i,u,h,m,g,M,_),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function kS(t,e,n,i,r,s,o,l){let c;if(e.side===In?c=i.intersectTriangle(o,s,r,!0,l):c=i.intersectTriangle(r,s,o,e.side===Qr,l),c===null)return null;Jo.copy(l),Jo.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Jo);return u<n.near||u>n.far?null:{distance:u,point:Jo.clone(),object:t}}function el(t,e,n,i,r,s,o,l,c,u){t.getVertexPosition(l,Yo),t.getVertexPosition(c,Ko),t.getVertexPosition(u,Qo);const h=kS(t,e,n,i,Yo,Ko,Qo,xm);if(h){const m=new Y;di.getBarycoord(xm,Yo,Ko,Qo,m),r&&(h.uv=di.getInterpolatedAttribute(r,l,c,u,m,new dt)),s&&(h.uv1=di.getInterpolatedAttribute(s,l,c,u,m,new dt)),o&&(h.normal=di.getInterpolatedAttribute(o,l,c,u,m,new Y),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:l,b:c,c:u,normal:new Y,materialIndex:0};di.getNormal(Yo,Ko,Qo,d.normal),h.face=d,h.barycoord=m}return h}class US extends vn{constructor(e=null,n=1,i=1,r,s,o,l,c,u=un,h=un,m,d){super(null,o,l,c,u,h,r,s,m,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ur=new Ah,FS=new dt(.5,.5),tl=new Y;class so{constructor(e=new lr,n=new lr,i=new lr,r=new lr,s=new lr,o=new lr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=fi,i=!1){const r=this.planes,s=e.elements,o=s[0],l=s[1],c=s[2],u=s[3],h=s[4],m=s[5],d=s[6],p=s[7],y=s[8],w=s[9],v=s[10],f=s[11],g=s[12],M=s[13],_=s[14],T=s[15];if(r[0].setComponents(u-o,p-h,f-y,T-g).normalize(),r[1].setComponents(u+o,p+h,f+y,T+g).normalize(),r[2].setComponents(u+l,p+m,f+w,T+M).normalize(),r[3].setComponents(u-l,p-m,f-w,T-M).normalize(),i)r[4].setComponents(c,d,v,_).normalize(),r[5].setComponents(u-c,p-d,f-v,T-_).normalize();else if(r[4].setComponents(u-c,p-d,f-v,T-_).normalize(),n===fi)r[5].setComponents(u+c,p+d,f+v,T+_).normalize();else if(n===ro)r[5].setComponents(c,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(e){Ur.center.set(0,0,0);const n=FS.distanceTo(e.center);return Ur.radius=.7071067811865476+n,Ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(tl.x=r.normal.x>0?e.max.x:e.min.x,tl.y=r.normal.y>0?e.max.y:e.min.y,tl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const vm=new Ot;class Ch{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];vm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new so),i[r].setFromProjectionMatrix(vm,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new so),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Ch().copy(this)}}class Zx extends vn{constructor(e=[],n=Xs,i,r,s,o,l,c,u,h){super(e,n,i,r,s,o,l,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class OS extends vn{constructor(e,n,i,r,s,o,l,c,u){super(e,n,i,r,s,o,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $s extends vn{constructor(e,n,i=Ci,r,s,o,l=un,c=un,u,h=br,m=1){if(h!==br&&h!==mr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:m};super(d,r,s,o,l,c,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Th(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Jx extends $s{constructor(e,n=Ci,i=Xs,r,s,o=un,l=un,c,u=br){const h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,n,i,r,s,o,l,c,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ev extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Tt extends Ni{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],u=[],h=[],m=[];let d=0,p=0;y("z","y","x",-1,-1,i,n,e,o,s,0),y("z","y","x",1,-1,i,n,-e,o,s,1),y("x","z","y",1,1,e,i,n,r,o,2),y("x","z","y",1,-1,e,i,-n,r,o,3),y("x","y","z",1,-1,e,n,i,r,s,4),y("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new sn(u,3)),this.setAttribute("normal",new sn(h,3)),this.setAttribute("uv",new sn(m,2));function y(w,v,f,g,M,_,T,A,x,S,N){const R=_/x,P=T/S,O=_/2,V=T/2,D=A/2,I=x+1,B=S+1;let U=0,H=0;const j=new Y;for(let q=0;q<B;q++){const ne=q*P-V;for(let fe=0;fe<I;fe++){const Ie=fe*R-O;j[w]=Ie*g,j[v]=ne*M,j[f]=D,u.push(j.x,j.y,j.z),j[w]=0,j[v]=0,j[f]=A>0?1:-1,h.push(j.x,j.y,j.z),m.push(fe/x),m.push(1-q/S),U+=1}}for(let q=0;q<S;q++)for(let ne=0;ne<x;ne++){const fe=d+ne+I*q,Ie=d+ne+I*(q+1),ee=d+(ne+1)+I*(q+1),ve=d+(ne+1)+I*q;c.push(fe,Ie,ve),c.push(Ie,ee,ve),H+=6}l.addGroup(p,H,N),p+=H,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class $n extends Ni{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:c};const u=this;r=Math.floor(r),s=Math.floor(s);const h=[],m=[],d=[],p=[];let y=0;const w=[],v=i/2;let f=0;g(),o===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new sn(m,3)),this.setAttribute("normal",new sn(d,3)),this.setAttribute("uv",new sn(p,2));function g(){const _=new Y,T=new Y;let A=0;const x=(n-e)/i;for(let S=0;S<=s;S++){const N=[],R=S/s,P=R*(n-e)+e;for(let O=0;O<=r;O++){const V=O/r,D=V*c+l,I=Math.sin(D),B=Math.cos(D);T.x=P*I,T.y=-R*i+v,T.z=P*B,m.push(T.x,T.y,T.z),_.set(I,x,B).normalize(),d.push(_.x,_.y,_.z),p.push(V,1-R),N.push(y++)}w.push(N)}for(let S=0;S<r;S++)for(let N=0;N<s;N++){const R=w[N][S],P=w[N+1][S],O=w[N+1][S+1],V=w[N][S+1];(e>0||N!==0)&&(h.push(R,P,V),A+=3),(n>0||N!==s-1)&&(h.push(P,O,V),A+=3)}u.addGroup(f,A,0),f+=A}function M(_){const T=y,A=new dt,x=new Y;let S=0;const N=_===!0?e:n,R=_===!0?1:-1;for(let O=1;O<=r;O++)m.push(0,v*R,0),d.push(0,R,0),p.push(.5,.5),y++;const P=y;for(let O=0;O<=r;O++){const D=O/r*c+l,I=Math.cos(D),B=Math.sin(D);x.x=N*B,x.y=v*R,x.z=N*I,m.push(x.x,x.y,x.z),d.push(0,R,0),A.x=I*.5+.5,A.y=B*.5*R+.5,p.push(A.x,A.y),y++}for(let O=0;O<r;O++){const V=T+O,D=P+O;_===!0?h.push(D,D+1,V):h.push(D+1,D,V),S+=3}u.addGroup(f,S,_===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class sc extends $n{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,l=Math.PI*2){super(0,e,n,i,r,s,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l}}static fromJSON(e){return new sc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mo extends Ni{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,l=Math.floor(i),c=Math.floor(r),u=l+1,h=c+1,m=e/l,d=n/c,p=[],y=[],w=[],v=[];for(let f=0;f<h;f++){const g=f*d-o;for(let M=0;M<u;M++){const _=M*m-s;y.push(_,-g,0),w.push(0,0,1),v.push(M/l),v.push(1-f/c)}}for(let f=0;f<c;f++)for(let g=0;g<l;g++){const M=g+u*f,_=g+u*(f+1),T=g+1+u*(f+1),A=g+1+u*f;p.push(M,_,A),p.push(_,T,A)}this.setIndex(p),this.setAttribute("position",new sn(y,3)),this.setAttribute("normal",new sn(w,3)),this.setAttribute("uv",new sn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mo(e.width,e.height,e.widthSegments,e.heightSegments)}}class ac extends Ni{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:l},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(o+l,Math.PI);let u=0;const h=[],m=new Y,d=new Y,p=[],y=[],w=[],v=[];for(let f=0;f<=i;f++){const g=[],M=f/i,_=o+M*l,T=e*Math.cos(_),A=Math.sqrt(e*e-T*T);let x=0;f===0&&o===0?x=.5/n:f===i&&c===Math.PI&&(x=-.5/n);for(let S=0;S<=n;S++){const N=S/n,R=r+N*s;m.x=-A*Math.cos(R),m.y=T,m.z=A*Math.sin(R),y.push(m.x,m.y,m.z),d.copy(m).normalize(),w.push(d.x,d.y,d.z),v.push(N+x,1-M),g.push(u++)}h.push(g)}for(let f=0;f<i;f++)for(let g=0;g<n;g++){const M=h[f][g+1],_=h[f][g],T=h[f+1][g],A=h[f+1][g+1];(f!==0||o>0)&&p.push(M,_,A),(f!==i-1||c<Math.PI)&&p.push(_,T,A)}this.setIndex(p),this.setAttribute("position",new sn(y,3)),this.setAttribute("normal",new sn(w,3)),this.setAttribute("uv",new sn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ac(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Rh extends Ni{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:l},i=Math.floor(i),r=Math.floor(r);const c=[],u=[],h=[],m=[],d=new Y,p=new Y,y=new Y;for(let w=0;w<=i;w++){const v=o+w/i*l;for(let f=0;f<=r;f++){const g=f/r*s;p.x=(e+n*Math.cos(v))*Math.cos(g),p.y=(e+n*Math.cos(v))*Math.sin(g),p.z=n*Math.sin(v),u.push(p.x,p.y,p.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),y.subVectors(p,d).normalize(),h.push(y.x,y.y,y.z),m.push(f/r),m.push(w/i)}}for(let w=1;w<=i;w++)for(let v=1;v<=r;v++){const f=(r+1)*w+v-1,g=(r+1)*(w-1)+v-1,M=(r+1)*(w-1)+v,_=(r+1)*w+v;c.push(f,g,_),c.push(g,M,_)}this.setIndex(c),this.setAttribute("position",new sn(u,3)),this.setAttribute("normal",new sn(h,3)),this.setAttribute("uv",new sn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ys(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(ym(r))r.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(ym(r[0])){const s=[];for(let o=0,l=r.length;o<l;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Sn(t){const e={};for(let n=0;n<t.length;n++){const i=Ys(t[n]);for(const r in i)e[r]=i[r]}return e}function ym(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function zS(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function tv(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const BS={clone:Ys,merge:Sn};var jS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,HS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jr extends po{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jS,this.fragmentShader=HS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=zS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new lt().setHex(r.value);break;case"v2":this.uniforms[i].value=new dt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class GS extends Jr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wt extends po{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hf,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ar,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class VS extends po{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Q1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class WS extends po{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Tc extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class XS extends Tc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const bu=new Ot,_m=new Y,Sm=new Y;class Nh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;_m.setFromMatrixPosition(e.matrixWorld),n.position.copy(_m),Sm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Sm),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===ro||e.reversedDepth?n.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),n.multiply(bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const nl=new Y,il=new Js,xi=new Y;class nv extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nl,il,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,xi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(nl,il,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const sr=new Y,Mm=new dt,Em=new dt;class zn extends nv{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=rc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rc*2*Math.atan(Math.tan(ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,n){return this.getViewBounds(e,Mm,Em),n.subVectors(Em,Mm)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(ru*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/c,n-=o.offsetY*i/u,r*=o.width/c,i*=o.height/u}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class qS extends Nh{constructor(){super(new zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=rc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||n.far;(i!==n.fov||r!==n.aspect||s!==n.far)&&(n.fov=i,n.aspect=r,n.far=s,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class $S extends Tc{constructor(e,n,i=0,r=Math.PI/3,s=0,o=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new qS}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class YS extends Nh{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0}}class KS extends Tc{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new YS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class iv extends nv{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,l=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class QS extends Nh{constructor(){super(new iv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ZS extends Tc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new QS}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const ms=-90,gs=1;class pf extends Kt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new zn(ms,gs,e,n);r.layers=this.layers,this.add(r);const s=new zn(ms,gs,e,n);s.layers=this.layers,this.add(s);const o=new zn(ms,gs,e,n);o.layers=this.layers,this.add(o);const l=new zn(ms,gs,e,n);l.layers=this.layers,this.add(l);const c=new zn(ms,gs,e,n);c.layers=this.layers,this.add(c);const u=new zn(ms,gs,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,l,c]=n;for(const u of n)this.remove(u);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,l,c,u,h]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(m,d,p),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}}class JS extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function wm(t,e,n,i){const r=eM(i);switch(n){case zx:return t*e;case jx:return t*e/r.components*r.byteLength;case Sh:return t*e/r.components*r.byteLength;case Zr:return t*e*2/r.components*r.byteLength;case Mh:return t*e*2/r.components*r.byteLength;case Bx:return t*e*3/r.components*r.byteLength;case Ei:return t*e*4/r.components*r.byteLength;case Eh:return t*e*4/r.components*r.byteLength;case Sl:case Ml:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case El:case wl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fd:case zd:return Math.max(t,16)*Math.max(e,8)/4;case Ud:case Od:return Math.max(t,8)*Math.max(e,8)/2;case Bd:case jd:case Gd:case Vd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Hd:case Jl:case Wd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case qd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case $d:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Jd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case ef:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case tf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case nf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case rf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case sf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case af:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case of:case lf:case cf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case uf:case df:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ec:case ff:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function eM(t){switch(t){case Bn:case kx:return{byteLength:1,components:1};case io:case Ux:case Ri:return{byteLength:2,components:1};case yh:case _h:return{byteLength:2,components:4};case Ci:case vh:case Mi:return{byteLength:4,components:1};case Fx:case Ox:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gh}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rv(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function tM(t){const e=new WeakMap;function n(l,c){const u=l.array,h=l.usage,m=u.byteLength,d=t.createBuffer();t.bindBuffer(c,d),t.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function i(l,c,u){const h=c.array,m=c.updateRanges;if(t.bindBuffer(u,l),m.length===0)t.bufferSubData(u,0,h);else{m.sort((p,y)=>p.start-y.start);let d=0;for(let p=1;p<m.length;p++){const y=m[d],w=m[p];w.start<=y.start+y.count+1?y.count=Math.max(y.count,w.start+w.count-y.start):(++d,m[d]=w)}m.length=d+1;for(let p=0,y=m.length;p<y;p++){const w=m[p];t.bufferSubData(u,w.start*h.BYTES_PER_ELEMENT,h,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:s,update:o}}var nM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iM=`#ifdef USE_ALPHAHASH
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
#endif`,rM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lM=`#ifdef USE_AOMAP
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
#endif`,cM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uM=`#ifdef USE_BATCHING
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
#endif`,dM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mM=`#ifdef USE_IRIDESCENCE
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
#endif`,gM=`#ifdef USE_BUMPMAP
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
#endif`,xM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_M=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,SM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,MM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,EM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,TM=`#define PI 3.141592653589793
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
} // validated`,bM=`vec3 transformedNormal = objectNormal;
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
#endif`,AM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,CM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,RM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,NM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,PM="gl_FragColor = linearToOutputTexel( gl_FragColor );",LM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,IM=`#ifdef USE_ENVMAP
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
#endif`,DM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kM=`#ifdef USE_ENVMAP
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
#endif`,UM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,FM=`#ifdef USE_ENVMAP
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
#endif`,OM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,BM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,HM=`#ifdef USE_GRADIENTMAP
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
}`,GM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,VM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,WM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,XM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qM=`#ifdef USE_ENVMAP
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
#endif`,$M=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,YM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,KM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,QM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ZM=`PhysicalMaterial material;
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
#endif`,JM=`uniform sampler2D dfgLUT;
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
}`,eE=`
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
#endif`,tE=`#if defined( RE_IndirectDiffuse )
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
#endif`,nE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dE=`#if defined( USE_POINTS_UV )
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
#endif`,fE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mE=`#if defined( USE_MORPHCOLORS )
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
#endif`,gE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xE=`#ifdef USE_MORPHTARGETS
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
#endif`,vE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_E=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,SE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ME=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,EE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wE=`#ifdef USE_NORMALMAP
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
#endif`,TE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,NE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,PE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,LE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,UE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,BE=`float getShadowMask() {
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
}`,jE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,HE=`#ifdef USE_SKINNING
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
#endif`,GE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VE=`#ifdef USE_SKINNING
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
#endif`,WE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,XE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$E=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,YE=`#ifdef USE_TRANSMISSION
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
#endif`,KE=`#ifdef USE_TRANSMISSION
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
#endif`,QE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ew=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nw=`uniform sampler2D t2D;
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
}`,iw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rw=`uniform float backgroundBlurriness;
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
}`,sw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ow=`#include <common>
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
}`,lw=`#if DEPTH_PACKING == 3200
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
}`,cw=`#define DISTANCE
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
}`,uw=`#define DISTANCE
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
}`,dw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hw=`uniform float scale;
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
}`,pw=`uniform vec3 diffuse;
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
}`,mw=`#include <common>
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
}`,gw=`uniform vec3 diffuse;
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
}`,xw=`#define LAMBERT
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
}`,vw=`#define LAMBERT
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
}`,yw=`#define MATCAP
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
}`,_w=`#define MATCAP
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
}`,Sw=`#define NORMAL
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
}`,Mw=`#define NORMAL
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
}`,Ew=`#define PHONG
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
}`,ww=`#define PHONG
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
}`,Tw=`#define STANDARD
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
}`,bw=`#define STANDARD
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
}`,Aw=`#define TOON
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
}`,Cw=`#define TOON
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
}`,Rw=`uniform float size;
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
}`,Nw=`uniform vec3 diffuse;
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
}`,Pw=`#include <common>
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
}`,Lw=`uniform vec3 color;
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
}`,Iw=`uniform float rotation;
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
}`,Dw=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:nM,alphahash_pars_fragment:iM,alphamap_fragment:rM,alphamap_pars_fragment:sM,alphatest_fragment:aM,alphatest_pars_fragment:oM,aomap_fragment:lM,aomap_pars_fragment:cM,batching_pars_vertex:uM,batching_vertex:dM,begin_vertex:fM,beginnormal_vertex:hM,bsdfs:pM,iridescence_fragment:mM,bumpmap_pars_fragment:gM,clipping_planes_fragment:xM,clipping_planes_pars_fragment:vM,clipping_planes_pars_vertex:yM,clipping_planes_vertex:_M,color_fragment:SM,color_pars_fragment:MM,color_pars_vertex:EM,color_vertex:wM,common:TM,defaultnormal_vertex:bM,displacementmap_pars_vertex:AM,displacementmap_vertex:CM,emissivemap_fragment:RM,emissivemap_pars_fragment:NM,colorspace_fragment:PM,colorspace_pars_fragment:LM,envmap_fragment:IM,envmap_common_pars_fragment:DM,envmap_pars_fragment:kM,envmap_pars_vertex:UM,envmap_physical_pars_fragment:qM,envmap_vertex:FM,fog_vertex:OM,fog_pars_vertex:zM,fog_fragment:BM,fog_pars_fragment:jM,gradientmap_pars_fragment:HM,lightmap_pars_fragment:GM,lights_lambert_fragment:VM,lights_lambert_pars_fragment:WM,lights_pars_begin:XM,lights_toon_fragment:$M,lights_toon_pars_fragment:YM,lights_phong_fragment:KM,lights_phong_pars_fragment:QM,lights_physical_fragment:ZM,lights_physical_pars_fragment:JM,lights_fragment_begin:eE,lights_fragment_maps:tE,lights_fragment_end:nE,lightprobes_pars_fragment:iE,logdepthbuf_fragment:rE,logdepthbuf_pars_fragment:sE,logdepthbuf_pars_vertex:aE,logdepthbuf_vertex:oE,map_fragment:lE,map_pars_fragment:cE,map_particle_fragment:uE,map_particle_pars_fragment:dE,metalnessmap_fragment:fE,metalnessmap_pars_fragment:hE,morphinstance_vertex:pE,morphcolor_vertex:mE,morphnormal_vertex:gE,morphtarget_pars_vertex:xE,morphtarget_vertex:vE,normal_fragment_begin:yE,normal_fragment_maps:_E,normal_pars_fragment:SE,normal_pars_vertex:ME,normal_vertex:EE,normalmap_pars_fragment:wE,clearcoat_normal_fragment_begin:TE,clearcoat_normal_fragment_maps:bE,clearcoat_pars_fragment:AE,iridescence_pars_fragment:CE,opaque_fragment:RE,packing:NE,premultiplied_alpha_fragment:PE,project_vertex:LE,dithering_fragment:IE,dithering_pars_fragment:DE,roughnessmap_fragment:kE,roughnessmap_pars_fragment:UE,shadowmap_pars_fragment:FE,shadowmap_pars_vertex:OE,shadowmap_vertex:zE,shadowmask_pars_fragment:BE,skinbase_vertex:jE,skinning_pars_vertex:HE,skinning_vertex:GE,skinnormal_vertex:VE,specularmap_fragment:WE,specularmap_pars_fragment:XE,tonemapping_fragment:qE,tonemapping_pars_fragment:$E,transmission_fragment:YE,transmission_pars_fragment:KE,uv_pars_fragment:QE,uv_pars_vertex:ZE,uv_vertex:JE,worldpos_vertex:ew,background_vert:tw,background_frag:nw,backgroundCube_vert:iw,backgroundCube_frag:rw,cube_vert:sw,cube_frag:aw,depth_vert:ow,depth_frag:lw,distance_vert:cw,distance_frag:uw,equirect_vert:dw,equirect_frag:fw,linedashed_vert:hw,linedashed_frag:pw,meshbasic_vert:mw,meshbasic_frag:gw,meshlambert_vert:xw,meshlambert_frag:vw,meshmatcap_vert:yw,meshmatcap_frag:_w,meshnormal_vert:Sw,meshnormal_frag:Mw,meshphong_vert:Ew,meshphong_frag:ww,meshphysical_vert:Tw,meshphysical_frag:bw,meshtoon_vert:Aw,meshtoon_frag:Cw,points_vert:Rw,points_frag:Nw,shadow_vert:Pw,shadow_frag:Lw,sprite_vert:Iw,sprite_frag:Dw},be={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},_i={basic:{uniforms:Sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Sn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Sn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Sn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new lt(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Sn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Sn([be.points,be.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Sn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Sn([be.common,be.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Sn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Sn([be.sprite,be.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Sn([be.common,be.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Sn([be.lights,be.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};_i.physical={uniforms:Sn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const rl={r:0,b:0,g:0},kw=new Ot,sv=new Ye;sv.set(-1,0,0,0,1,0,0,0,1);function Uw(t,e,n,i,r,s){const o=new lt(0);let l=r===!0?0:1,c,u,h=null,m=0,d=null;function p(g){let M=g.isScene===!0?g.background:null;if(M&&M.isTexture){const _=g.backgroundBlurriness>0;M=e.get(M,_)}return M}function y(g){let M=!1;const _=p(g);_===null?v(o,l):_&&_.isColor&&(v(_,1),M=!0);const T=t.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function w(g,M){const _=p(M);_&&_.isCubeTexture?(u===void 0&&(u=new $e(new Tt(1,1,1),new Jr({name:"BackgroundCubeMaterial",uniforms:Ys(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(kw.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(sv),u.material.toneMapped=ct.getTransfer(_.colorSpace)!==Mt,(h!==_||m!==_.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,h=_,m=_.version,d=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new $e(new mo(2,2),new Jr({name:"BackgroundMaterial",uniforms:Ys(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ct.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||m!==_.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,h=_,m=_.version,d=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function v(g,M){g.getRGB(rl,tv(t)),n.buffers.color.setClear(rl.r,rl.g,rl.b,M,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,M=1){o.set(g),l=M,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,v(o,l)},render:y,addToRenderList:w,dispose:f}}function Fw(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function l(P,O,V,D,I){let B=!1;const U=m(P,D,V,O);s!==U&&(s=U,u(s.object)),B=p(P,D,V,I),B&&y(P,D,V,I),I!==null&&e.update(I,t.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(P,O,V,D),I!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return t.createVertexArray()}function u(P){return t.bindVertexArray(P)}function h(P){return t.deleteVertexArray(P)}function m(P,O,V,D){const I=D.wireframe===!0;let B=i[O.id];B===void 0&&(B={},i[O.id]=B);const U=P.isInstancedMesh===!0?P.id:0;let H=B[U];H===void 0&&(H={},B[U]=H);let j=H[V.id];j===void 0&&(j={},H[V.id]=j);let q=j[I];return q===void 0&&(q=d(c()),j[I]=q),q}function d(P){const O=[],V=[],D=[];for(let I=0;I<n;I++)O[I]=0,V[I]=0,D[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:D,object:P,attributes:{},index:null}}function p(P,O,V,D){const I=s.attributes,B=O.attributes;let U=0;const H=V.getAttributes();for(const j in H)if(H[j].location>=0){const ne=I[j];let fe=B[j];if(fe===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(fe=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(fe=P.instanceColor)),ne===void 0||ne.attribute!==fe||fe&&ne.data!==fe.data)return!0;U++}return s.attributesNum!==U||s.index!==D}function y(P,O,V,D){const I={},B=O.attributes;let U=0;const H=V.getAttributes();for(const j in H)if(H[j].location>=0){let ne=B[j];ne===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor));const fe={};fe.attribute=ne,ne&&ne.data&&(fe.data=ne.data),I[j]=fe,U++}s.attributes=I,s.attributesNum=U,s.index=D}function w(){const P=s.newAttributes;for(let O=0,V=P.length;O<V;O++)P[O]=0}function v(P){f(P,0)}function f(P,O){const V=s.newAttributes,D=s.enabledAttributes,I=s.attributeDivisors;V[P]=1,D[P]===0&&(t.enableVertexAttribArray(P),D[P]=1),I[P]!==O&&(t.vertexAttribDivisor(P,O),I[P]=O)}function g(){const P=s.newAttributes,O=s.enabledAttributes;for(let V=0,D=O.length;V<D;V++)O[V]!==P[V]&&(t.disableVertexAttribArray(V),O[V]=0)}function M(P,O,V,D,I,B,U){U===!0?t.vertexAttribIPointer(P,O,V,I,B):t.vertexAttribPointer(P,O,V,D,I,B)}function _(P,O,V,D){w();const I=D.attributes,B=V.getAttributes(),U=O.defaultAttributeValues;for(const H in B){const j=B[H];if(j.location>=0){let q=I[H];if(q===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){const ne=q.normalized,fe=q.itemSize,Ie=e.get(q);if(Ie===void 0)continue;const ee=Ie.buffer,ve=Ie.type,oe=Ie.bytesPerElement,De=ve===t.INT||ve===t.UNSIGNED_INT||q.gpuType===vh;if(q.isInterleavedBufferAttribute){const he=q.data,ce=he.isInterleavedBuffer===!0?he.stride:he.itemSize,ze=q.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Fe=0;Fe<j.locationSize;Fe++)f(j.location+Fe,he.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Fe=0;Fe<j.locationSize;Fe++)v(j.location+Fe);t.bindBuffer(t.ARRAY_BUFFER,ee);for(let Fe=0;Fe<j.locationSize;Fe++)M(j.location+Fe,fe/j.locationSize,ve,ne,ce*oe,(ze+fe/j.locationSize*Fe)*oe,De)}else{if(q.isInstancedBufferAttribute){for(let he=0;he<j.locationSize;he++)f(j.location+he,q.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let he=0;he<j.locationSize;he++)v(j.location+he);t.bindBuffer(t.ARRAY_BUFFER,ee);for(let he=0;he<j.locationSize;he++)M(j.location+he,fe/j.locationSize,ve,ne,fe*oe,fe/j.locationSize*he*oe,De)}}else if(U!==void 0){const ne=U[H];if(ne!==void 0)switch(ne.length){case 2:t.vertexAttrib2fv(j.location,ne);break;case 3:t.vertexAttrib3fv(j.location,ne);break;case 4:t.vertexAttrib4fv(j.location,ne);break;default:t.vertexAttrib1fv(j.location,ne)}}}}g()}function T(){N();for(const P in i){const O=i[P];for(const V in O){const D=O[V];for(const I in D){const B=D[I];for(const U in B)h(B[U].object),delete B[U];delete D[I]}}delete i[P]}}function A(P){if(i[P.id]===void 0)return;const O=i[P.id];for(const V in O){const D=O[V];for(const I in D){const B=D[I];for(const U in B)h(B[U].object),delete B[U];delete D[I]}}delete i[P.id]}function x(P){for(const O in i){const V=i[O];for(const D in V){const I=V[D];if(I[P.id]===void 0)continue;const B=I[P.id];for(const U in B)h(B[U].object),delete B[U];delete I[P.id]}}}function S(P){for(const O in i){const V=i[O],D=P.isInstancedMesh===!0?P.id:0,I=V[D];if(I!==void 0){for(const B in I){const U=I[B];for(const H in U)h(U[H].object),delete U[H];delete I[B]}delete V[D],Object.keys(V).length===0&&delete i[O]}}}function N(){R(),o=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:N,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:w,enableAttribute:v,disableUnusedAttributes:g}}function Ow(t,e,n){let i;function r(c){i=c}function s(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function o(c,u,h){h!==0&&(t.drawArraysInstanced(i,c,u,h),n.update(u,i,h))}function l(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function zw(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Ei&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){const S=x===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Bn&&x!==Mi&&!S&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const h=c(u);h!==u&&(We("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const m=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&m===!1;n.reversedDepthBuffer===!0&&m===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&m===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:y,maxTextureSize:w,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:_,maxSamples:T,samples:A}}function Bw(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new lr,l=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){const p=m.length!==0||d||i!==0||r;return r=d,i=m.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,d){n=h(m,d,0)},this.setState=function(m,d,p){const y=m.clippingPlanes,w=m.clipIntersection,v=m.clipShadows,f=t.get(m);if(!r||y===null||y.length===0||s&&!v)s?h(null):u();else{const g=s?0:i,M=g*4;let _=f.clippingState||null;c.value=_,_=h(y,d,M,p);for(let T=0;T!==M;++T)_[T]=n[T];f.clippingState=_,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=g}};function u(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(m,d,p,y){const w=m!==null?m.length:0;let v=null;if(w!==0){if(v=c.value,y!==!0||v===null){const f=p+w*4,g=d.matrixWorldInverse;l.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let M=0,_=p;M!==w;++M,_+=4)o.copy(m[M]).applyMatrix4(g,l),o.normal.toArray(v,_),v[_+3]=o.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,v}}class Ph extends bi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Zx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tt(5,5,5),s=new Jr({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:Us});s.uniforms.tEquirect.value=n;const o=new $e(r,s),l=n.minFilter;return n.minFilter===pr&&(n.minFilter=Rn),new pf(1,10,this).update(e,o),n.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const Tm=256,jw=3,Hw=20,av=256,ov=16,Gw=3,Vw=new Y,Ww=new lt;class oc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pf(1,10,null),this._boxMesh=new $e(new Tt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:l=Vw}=s,c=this._renderer;this._setSize(o);const u=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const m=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,y=c.autoClearStencil,w=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,w===null&&(e.background=c.getClearColor(Ww));const v=new pf(i,r,h);return v.position.copy(l),v.update(c,e),c.autoClear=m,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=y,e.background=w,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Tm,dS(e))}_fromTexture(e,n){e.mapping===Xs||e.mapping===no?this._setSize(e.image.length===0?Tm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=bm(e,!1,!1),i=Math.log2(e)-jw;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=bm(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Xs||e.mapping===no?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cm()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Am()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Xw(),this._integrationMaterial=qw());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/ov);for(let o=0;o<=i;o++){const l=oc.lodToRoughness(o,i);if(o>i-Gw)s.roughness.value=l,this._renderCube(e,o,this._integrationMaterial);else{const c=l>0?Math.log2(n)+.5*Math.log2(6/(av*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=$w());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function bm(t,e,n){return new Ph(t,{minFilter:pr,generateMipmaps:e,type:Ri,colorSpace:tc,depthBuffer:n})}function go(t,e,n){return new Jr({name:t,uniforms:e,vertexShader:it.cube_vert,fragmentShader:n,side:In,blending:Us,depthTest:!1,depthWrite:!1})}function Xw(){return go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${av}u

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
	`)}function qw(){return go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ov}},`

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
	`)}function $w(){return go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hw}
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
	`)}function Am(){return go("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cm(){return go("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Yw(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===eu||p===tu)if(e.has(d)){const y=e.get(d).texture;return l(y,d.mapping)}else{const y=d.image;if(y&&y.height>0){const w=new Ph(y.height);return w.fromEquirectangularTexture(t,d),e.set(d,w),d.addEventListener("dispose",u),l(w.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,y=p===eu||p===tu,w=p===Xs||p===no;if(y||w){let v=n.get(d);const f=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new oc(t)),v=y?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),v.texture;if(v!==void 0)return v.texture;{const g=d.image;return y&&g&&g.height>0||w&&g&&c(g)?(i===null&&(i=new oc(t)),v=y?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),d.addEventListener("dispose",h),v.texture):null}}}return d}function l(d,p){return p===eu?d.mapping=Xs:p===tu&&(d.mapping=no),d}function c(d){let p=0;const y=6;for(let w=0;w<y;w++)d[w]!==void 0&&p++;return p===y}function u(d){const p=d.target;p.removeEventListener("dispose",u);const y=e.get(p);y!==void 0&&(e.delete(p),y.dispose())}function h(d){const p=d.target;p.removeEventListener("dispose",h);const y=n.get(p);y!==void 0&&(n.delete(p),y.dispose())}function m(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:m}}function Kw(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Tl("WebGLRenderer: "+i+" extension not supported."),r}}}function Qw(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(y=>delete r[y]);function l(y){c(y.target)}function c(y){y.index!==null&&e.remove(y.index);for(const v in y.attributes)e.remove(y.attributes[v]);y.removeEventListener("dispose",l),delete r[y.id],o.unregister(y);const w=s.get(y);w&&(e.remove(w),s.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function u(y,w){return r[w.id]!==void 0||(w.addEventListener("dispose",l),r[w.id]=new WeakRef(w),o.register(w,w.id,w),n.memory.geometries++),w}function h(y){const w=y.attributes;for(const v in w)e.update(w[v],t.ARRAY_BUFFER)}function m(y){const w=y.index,v=y.attributes.position;let f=0;if(v===void 0)return;const g=w!==null?w.array.length:v.array.length/3-1,M=v.count>=65535?Kx:Yx,_=new M(Math.ceil(g/3)*6,1),T=_.array;if(w!==null){const x=w.array;f=w.version;for(let S=0,N=0;S<g;S+=3){const R=x[S+0],P=x[S+1],O=x[S+2];T[N++]=R,T[N++]=P,T[N++]=P,T[N++]=O,T[N++]=O,T[N++]=R}}else{f=v.version;for(let x=0,S=0;x<g;x+=3){const N=x+0,R=x+1,P=x+2;T[S++]=N,T[S++]=R,T[S++]=R,T[S++]=P,T[S++]=P,T[S++]=N}}_.version=f;const A=s.get(y);A&&e.remove(A),s.set(y,_)}function d(y){const w=s.get(y);if(w){const v=y.index;v!==null&&w.version<v.version&&m(y)}else m(y);return s.get(y)}function p(){for(const y in r){const w=r[y].deref();w!==void 0&&c(w)}}return{get:u,update:h,getWireframeAttribute:d,dispose:p}}function Zw(t,e,n){let i;function r(m){i=m}let s,o;function l(m){s=m.type,o=m.bytesPerElement}function c(m,d){t.drawElements(i,d,s,m*o),n.update(d,i,1)}function u(m,d,p){p!==0&&(t.drawElementsInstanced(i,d,s,m*o,p),n.update(d,i,p))}function h(m,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,m,0,p);let w=0;for(let v=0;v<p;v++)w+=d[v];n.update(w,i,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=h}function Jw(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=l*(s/3);break;case t.LINES:n.lines+=l*(s/2);break;case t.LINE_STRIP:n.lines+=l*(s-1);break;case t.LINE_LOOP:n.lines+=l*s;break;case t.POINTS:n.points+=l*s;break;default:yt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function e2(t,e,n){const i=new WeakMap,r=new Ut;function s(o,l,c){const u=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=h!==void 0?h.length:0;let d=i.get(l);if(d===void 0||d.count!==m){let R=function(){S.dispose(),i.delete(l),l.removeEventListener("dispose",R)};var p=R;d!==void 0&&d.texture.dispose();const y=l.morphAttributes.position!==void 0,w=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let _=0;y===!0&&(_=1),w===!0&&(_=2),v===!0&&(_=3);let T=l.attributes.position.count*_,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const x=new Float32Array(T*A*4*m),S=new Xx(x,T,A,m);S.type=Mi,S.needsUpdate=!0;const N=_*4;for(let P=0;P<m;P++){const O=f[P],V=g[P],D=M[P],I=T*A*4*P;for(let B=0;B<O.count;B++){const U=B*N;y===!0&&(r.fromBufferAttribute(O,B),x[I+U+0]=r.x,x[I+U+1]=r.y,x[I+U+2]=r.z,x[I+U+3]=0),w===!0&&(r.fromBufferAttribute(V,B),x[I+U+4]=r.x,x[I+U+5]=r.y,x[I+U+6]=r.z,x[I+U+7]=0),v===!0&&(r.fromBufferAttribute(D,B),x[I+U+8]=r.x,x[I+U+9]=r.y,x[I+U+10]=r.z,x[I+U+11]=D.itemSize===4?r.w:1)}}d={count:m,texture:S,size:new dt(T,A)},i.set(l,d),l.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let y=0;for(let v=0;v<u.length;v++)y+=u[v];const w=l.morphTargetsRelative?1:1-y;c.getUniforms().setValue(t,"morphTargetBaseInfluence",w),c.getUniforms().setValue(t,"morphTargetInfluences",u)}c.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function t2(t,e,n,i,r){let s=new WeakMap;function o(u){const h=r.render.frame,m=u.geometry,d=e.get(u,m);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==h&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,h))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function l(){s=new WeakMap}function c(u){const h=u.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:l}}const n2={[Cx]:"LINEAR_TONE_MAPPING",[Rx]:"REINHARD_TONE_MAPPING",[Nx]:"CINEON_TONE_MAPPING",[xh]:"ACES_FILMIC_TONE_MAPPING",[Lx]:"AGX_TONE_MAPPING",[Ix]:"NEUTRAL_TONE_MAPPING",[Px]:"CUSTOM_TONE_MAPPING"};function i2(t,e,n,i,r,s){const o=new bi(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,u=null;const h=new Ni;h.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new sn([0,2,0,0,2,0],2));const m=new GS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $e(h,m),p=new iv(-1,1,1,-1,0,1);let y=null,w=null,v=!1,f,g=null,M=[],_=!1;this.setSize=function(T,A){o.setSize(T,A),l!==null&&l.setSize(T,A),c!==null&&c.setSize(T,A);for(let x=0;x<M.length;x++){const S=M[x];S.setSize&&S.setSize(T,A)}},this.setEffects=function(T){M=T,_=M.length>0&&M[0].isRenderPass===!0;const A=o.width,x=o.height;M.length>0&&l===null&&(l=new bi(A,x,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),c=new bi(A,x,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&M.some(N=>N.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new $s(A,x),s===!0&&(u.format=mr,u.type=qs)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let N=0;N<M.length;N++){const R=M[N];R.setSize&&R.setSize(A,x),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(T,A){if(v||T.toneMapping===Xi&&M.length===0)return!1;if(g=A,A!==null){const x=A.width,S=A.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return _===!1&&T.setRenderTarget(o),f=T.toneMapping,T.toneMapping=Xi,!0},this.hasRenderPass=function(){return _},this.end=function(T,A){T.toneMapping=f,v=!0;let x=o,S=l;for(let N=0;N<M.length;N++){const R=M[N];R.enabled!==!1&&(R.render(T,S,x,A),R.needsSwap!==!1&&(x=S,S=S===l?c:l))}if(y!==T.outputColorSpace||w!==T.toneMapping){y=T.outputColorSpace,w=T.toneMapping,m.defines={},ct.getTransfer(y)===Mt&&(m.defines.SRGB_TRANSFER="");const N=n2[w];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(g),T.render(d,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}const lv=new vn,cv=new $s(1,1),uv=new Jx(1),dv=new Xx,fv=new yS,hv=new Zx,Rm=[],Nm=[],Pm=new Float32Array(16),Lm=new Float32Array(9),Im=new Float32Array(4);function ea(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Rm[r];if(s===void 0&&(s=new Float32Array(r),Rm[r]=s),e!==0){i.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=n,t[o].toArray(s,l)}return s}function Qt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Zt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function bc(t,e){let n=Nm[e];n===void 0&&(n=new Int32Array(e),Nm[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function r2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function s2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2fv(this.addr,e),Zt(n,e)}}function a2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Qt(n,e))return;t.uniform3fv(this.addr,e),Zt(n,e)}}function o2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4fv(this.addr,e),Zt(n,e)}}function l2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Zt(n,e)}else{if(Qt(n,i))return;Im.set(i),t.uniformMatrix2fv(this.addr,!1,Im),Zt(n,i)}}function c2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Zt(n,e)}else{if(Qt(n,i))return;Lm.set(i),t.uniformMatrix3fv(this.addr,!1,Lm),Zt(n,i)}}function u2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Zt(n,e)}else{if(Qt(n,i))return;Pm.set(i),t.uniformMatrix4fv(this.addr,!1,Pm),Zt(n,i)}}function d2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function f2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2iv(this.addr,e),Zt(n,e)}}function h2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3iv(this.addr,e),Zt(n,e)}}function p2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4iv(this.addr,e),Zt(n,e)}}function m2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function g2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2uiv(this.addr,e),Zt(n,e)}}function x2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3uiv(this.addr,e),Zt(n,e)}}function v2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4uiv(this.addr,e),Zt(n,e)}}function Ac(t){return t.version===0&&(t.compareFunction=Vx,t.needsUpdate=!0),t}function y2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Ac(cv):s=lv,n.setTexture2D(e||s,r)}function _2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||fv,r)}function S2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Ac(uv):s=hv,n.setTextureCube(e||s,r)}function M2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||dv,r)}function E2(t){switch(t){case 5126:return r2;case 35664:return s2;case 35665:return a2;case 35666:return o2;case 35674:return l2;case 35675:return c2;case 35676:return u2;case 5124:case 35670:return d2;case 35667:case 35671:return f2;case 35668:case 35672:return h2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return x2;case 36296:return v2;case 35678:case 36198:case 36298:case 36306:case 35682:return y2;case 35679:case 36299:case 36307:return _2;case 35680:case 36300:case 36308:case 36293:return S2;case 36289:case 36303:case 36311:case 36292:return M2}}function w2(t,e){t.uniform1fv(this.addr,e)}function T2(t,e){const n=ea(e,this.size,2);t.uniform2fv(this.addr,n)}function b2(t,e){const n=ea(e,this.size,3);t.uniform3fv(this.addr,n)}function A2(t,e){const n=ea(e,this.size,4);t.uniform4fv(this.addr,n)}function C2(t,e){const n=ea(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function R2(t,e){const n=ea(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function N2(t,e){const n=ea(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function P2(t,e){t.uniform1iv(this.addr,e)}function L2(t,e){t.uniform2iv(this.addr,e)}function I2(t,e){t.uniform3iv(this.addr,e)}function D2(t,e){t.uniform4iv(this.addr,e)}function k2(t,e){t.uniform1uiv(this.addr,e)}function U2(t,e){t.uniform2uiv(this.addr,e)}function F2(t,e){t.uniform3uiv(this.addr,e)}function O2(t,e){t.uniform4uiv(this.addr,e)}function z2(t,e,n){const i=this.cache,r=e.length,s=bc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Ac(cv):o=lv;for(let l=0;l!==r;++l)n.setTexture2D(e[l]||o,s[l])}function B2(t,e,n){const i=this.cache,r=e.length,s=bc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||fv,s[o])}function j2(t,e,n){const i=this.cache,r=e.length,s=bc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Ac(uv):o=hv;for(let l=0;l!==r;++l)n.setTextureCube(e[l]||o,s[l])}function H2(t,e,n){const i=this.cache,r=e.length,s=bc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||dv,s[o])}function G2(t){switch(t){case 5126:return w2;case 35664:return T2;case 35665:return b2;case 35666:return A2;case 35674:return C2;case 35675:return R2;case 35676:return N2;case 5124:case 35670:return P2;case 35667:case 35671:return L2;case 35668:case 35672:return I2;case 35669:case 35673:return D2;case 5125:return k2;case 36294:return U2;case 36295:return F2;case 36296:return O2;case 35678:case 36198:case 36298:case 36306:case 35682:return z2;case 35679:case 36299:case 36307:return B2;case 35680:case 36300:case 36308:case 36293:return j2;case 36289:case 36303:case 36311:case 36292:return H2}}class V2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=E2(n.type)}}class W2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=G2(n.type)}}class X2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const l=r[s];l.setValue(e,n[l.id],i)}}}const Au=/(\w+)(\])?(\[|\.)?/g;function Dm(t,e){t.seq.push(e),t.map[e.id]=e}function q2(t,e,n){const i=t.name,r=i.length;for(Au.lastIndex=0;;){const s=Au.exec(i),o=Au.lastIndex;let l=s[1];const c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===r){Dm(n,u===void 0?new V2(l,t,e):new W2(l,t,e));break}else{let m=n.map[l];m===void 0&&(m=new X2(l),Dm(n,m)),n=m}}}class bl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const l=e.getActiveUniform(n,o),c=e.getUniformLocation(n,l.name);q2(l,c,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const l=n[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function km(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const $2=37297;let Y2=0;function K2(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const l=o+1;i.push(`${l===e?">":" "} ${l}: ${n[o]}`)}return i.join(`
`)}const Um=new Ye;function Q2(t){ct._getMatrix(Um,ct.workingColorSpace,t);const e=`mat3( ${Um.elements.map(n=>n.toFixed(4))} )`;switch(ct.getTransfer(t)){case nc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Fm(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const l=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+K2(t.getShaderSource(e),l)}else return s}function Z2(t,e){const n=Q2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const J2={[Cx]:"Linear",[Rx]:"Reinhard",[Nx]:"Cineon",[xh]:"ACESFilmic",[Lx]:"AgX",[Ix]:"Neutral",[Px]:"Custom"};function eT(t,e){const n=J2[e];return n===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const sl=new Y;function tT(){ct.getLuminanceCoefficients(sl);const t=sl.x.toFixed(4),e=sl.y.toFixed(4),n=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nT(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function iT(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function rT(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let l=1;s.type===t.FLOAT_MAT2&&(l=2),s.type===t.FLOAT_MAT3&&(l=3),s.type===t.FLOAT_MAT4&&(l=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:l}}return n}function ba(t){return t!==""}function Om(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sT=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(t){return t.replace(sT,aT)}function aT(t,e){const n=it[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mf(n)}const oT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bm(t){return t.replace(oT,lT)}function lT(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function jm(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const cT={[_l]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};function uT(t){return cT[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const dT={[no]:"ENVMAP_MODE_REFRACTION"};function fT(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":dT[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const hT={[Ax]:"ENVMAP_BLENDING_MULTIPLY",[$1]:"ENVMAP_BLENDING_MIX",[Y1]:"ENVMAP_BLENDING_ADD"};function pT(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":hT[t.combine]||"ENVMAP_BLENDING_NONE"}function mT(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,l=n.fragmentShader;const c=uT(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fT(n),m=pT(n),d=nT(n),p=iT(s),y=r.createProgram();let w,v,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(w=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(ba).join(`
`),w.length>0&&(w+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(ba).join(`
`),v.length>0&&(v+=`
`)):(w=[jm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),v=[jm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+m:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Xi?"#define TONE_MAPPING":"",n.toneMapping!==Xi?it.tonemapping_pars_fragment:"",n.toneMapping!==Xi?eT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Z2("linearToOutputTexel",n.outputColorSpace),tT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ba).join(`
`)),o=mf(o),o=Om(o,n),o=zm(o,n),l=mf(l),l=Om(l,n),l=zm(l,n),o=Bm(o),l=Bm(l),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,w=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,v=["#define varying in",n.glslVersion===tm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===tm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=f+w+o,M=f+v+l,_=km(r,r.VERTEX_SHADER,g),T=km(r,r.FRAGMENT_SHADER,M);r.attachShader(y,_),r.attachShader(y,T),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(R){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(y)||"",O=r.getShaderInfoLog(_)||"",V=r.getShaderInfoLog(T)||"",D=P.trim(),I=O.trim(),B=V.trim();let U=!0,H=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,_,T);else{const j=Fm(r,_,"vertex"),q=Fm(r,T,"fragment");yt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+j+`
`+q)}else D!==""?We("WebGLProgram: Program Info Log:",D):(I===""||B==="")&&(H=!1);H&&(R.diagnostics={runnable:U,programLog:D,vertexShader:{log:I,prefix:w},fragmentShader:{log:B,prefix:v}})}r.deleteShader(_),r.deleteShader(T),x=new bl(r,y),S=rT(r,y)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(y,$2)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Y2++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=_,this.fragmentShader=T,this}let gT=0;class xT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new vT(e),n.set(e,i)),i}}class vT{constructor(e){this.id=gT++,this.code=e,this.usedTimes=0}}function yT(t){return t===Zr||t===Jl||t===ec}function _T(t,e,n,i,r,s){const o=new qx,l=new xT,c=new Set,u=[],h=new Map,m=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function y(x,S,N,R,P,O){const V=R.fog,D=P.geometry,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||I,B),H=d[x.type];let j=i.precision;x.precision!==null&&(j=i.getMaxPrecision(x.precision),j!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));const q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ne=q!==void 0?q.length:0;let fe=0;D.morphAttributes.position!==void 0&&(fe=1),D.morphAttributes.normal!==void 0&&(fe=2),D.morphAttributes.color!==void 0&&(fe=3);let Ie,ee,ve,oe;if(H){const Te=_i[H];Ie=Te.vertexShader,ee=Te.fragmentShader}else{Ie=x.vertexShader,ee=x.fragmentShader;const Te=l.getVertexShaderStage(x),ft=l.getFragmentShaderStage(x);l.update(x,Te,ft),ve=Te.id,oe=ft.id}const De=t.getRenderTarget(),he=t.state.buffers.depth.getReversed(),ce=P.isInstancedMesh===!0,ze=P.isBatchedMesh===!0,Fe=!!x.map,Xe=!!x.matcap,rt=!!U,$=rt&&U.isPMREMTexture===!0,se=!!x.aoMap,pe=!!x.lightMap,je=!!x.bumpMap&&x.wireframe===!1,He=!!x.normalMap,jt=!!x.displacementMap,xt=!!x.emissiveMap,bt=!!x.metalnessMap,Ce=!!x.roughnessMap,Ge=x.anisotropy>0,k=x.clearcoat>0,et=x.diffuseRoughness>0,Qe=x.dispersion>0,qe=x.retroreflectivity>0,ye=x.iridescence>0,ot=x.sheen>0,Oe=x.transmission>0,G=Ge&&!!x.anisotropyMap,C=k&&!!x.clearcoatMap,E=k&&!!x.clearcoatNormalMap,z=k&&!!x.clearcoatRoughnessMap,ae=et&&!!x.diffuseRoughnessMap,ie=ye&&!!x.iridescenceMap,ue=ye&&!!x.iridescenceThicknessMap,_e=ot&&!!x.sheenColorMap,J=ot&&!!x.sheenRoughnessMap,Z=!!x.specularMap,le=!!x.specularColorMap,L=!!x.specularIntensityMap,re=Oe&&!!x.transmissionMap,te=Oe&&!!x.thicknessMap,Me=!!x.gradientMap,me=!!x.alphaMap,Se=x.alphaTest>0,Be=!!x.alphaHash,Ze=!!x.extensions;let ge=Xi;x.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(ge=t.toneMapping);const Re=$?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ke={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:Ie,fragmentShader:ee,defines:x.defines,customVertexShaderID:ve,customFragmentShaderID:oe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:ze,batchingColor:ze&&P._colorsTexture!==null,instancing:ce,instancingColor:ce&&P.instanceColor!==null,instancingMorph:ce&&P.morphTexture!==null,outputColorSpace:De===null?t.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:Xe,envMap:rt,envMapMode:rt&&U.mapping,envMapPMREM:$,envMapMaxLod:$?Re.length-1:null,envMapSize:$?Re[0].width:null,aoMap:se,lightMap:pe,bumpMap:je,normalMap:He,displacementMap:jt,emissiveMap:xt,normalMapObjectSpace:He&&x.normalMapType===Z1,normalMapTangentSpace:He&&x.normalMapType===hf,packedNormalMap:He&&x.normalMapType===hf&&yT(x.normalMap.format),metalnessMap:bt,roughnessMap:Ce,anisotropy:Ge,anisotropyMap:G,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:et,diffuseRoughnessMap:ae,dispersion:Qe,retroreflection:qe,iridescence:ye,iridescenceMap:ie,iridescenceThicknessMap:ue,sheen:ot,sheenColorMap:_e,sheenRoughnessMap:J,specularMap:Z,specularColorMap:le,specularIntensityMap:L,transmission:Oe,transmissionMap:re,thicknessMap:te,gradientMap:Me,opaque:x.transparent===!1&&x.blending===Ua&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:Se,alphaHash:Be,combine:x.combine,mapUv:Fe&&p(x.map.channel),aoMapUv:se&&p(x.aoMap.channel),lightMapUv:pe&&p(x.lightMap.channel),bumpMapUv:je&&p(x.bumpMap.channel),normalMapUv:He&&p(x.normalMap.channel),displacementMapUv:jt&&p(x.displacementMap.channel),emissiveMapUv:xt&&p(x.emissiveMap.channel),metalnessMapUv:bt&&p(x.metalnessMap.channel),roughnessMapUv:Ce&&p(x.roughnessMap.channel),anisotropyMapUv:G&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:Z&&p(x.specularMap.channel),specularColorMapUv:le&&p(x.specularColorMap.channel),specularIntensityMapUv:L&&p(x.specularIntensityMap.channel),transmissionMapUv:re&&p(x.transmissionMap.channel),thicknessMapUv:te&&p(x.thicknessMap.channel),alphaMapUv:me&&p(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(He||Ge),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Fe||me),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&He===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:he,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:fe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:ge,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&ct.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:xt&&x.emissiveMap.isVideoTexture===!0&&ct.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ji,flipSided:x.side===In,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ze&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&x.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function w(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const N in x.defines)S.push(N),S.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(v(S,x),f(S,x),S.push(t.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function v(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function f(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function g(x){const S=d[x.type];let N;if(S){const R=_i[S];N=BS.clone(R.uniforms)}else N=x.uniforms;return N}function M(x,S){let N=h.get(S);return N!==void 0?++N.usedTimes:(N=new mT(t,S,x,r),u.push(N),h.set(S,N)),N}function _(x){if(--x.usedTimes===0){const S=u.indexOf(x);u[S]=u[u.length-1],u.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){l.remove(x)}function A(){l.dispose()}return{getParameters:y,getProgramCacheKey:w,getUniforms:g,acquireProgram:M,releaseProgram:_,releaseShaderCache:T,programs:u,dispose:A}}function ST(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let l=t.get(o);return l===void 0&&(l={},t.set(o,l)),l}function i(o){t.delete(o)}function r(o,l,c){t.get(o)[l]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function MT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Hm(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Gm(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,y,w,v,f){let g=t[e];return g===void 0?(g={id:d.id,object:d,geometry:p,material:y,materialVariant:o(d),groupOrder:w,renderOrder:d.renderOrder,z:v,group:f},t[e]=g):(g.id=d.id,g.object=d,g.geometry=p,g.material=y,g.materialVariant=o(d),g.groupOrder=w,g.renderOrder=d.renderOrder,g.z=v,g.group=f),e++,g}function c(d,p,y,w,v,f,g){g.reversedDepth===!0&&(v=-v);const M=l(d,p,y,w,v,f);y.transmission>0?i.push(M):y.transparent===!0?r.push(M):n.push(M)}function u(d,p,y,w,v,f){const g=l(d,p,y,w,v,f);y.transmission>0?i.unshift(g):y.transparent===!0?r.unshift(g):n.unshift(g)}function h(d,p){n.length>1&&n.sort(d||MT),i.length>1&&i.sort(p||Hm),r.length>1&&r.sort(p||Hm)}function m(){for(let d=e,p=t.length;d<p;d++){const y=t[d];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:c,unshift:u,finish:m,sort:h}}function ET(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Gm,t.set(i,[o])):r>=s.length?(o=new Gm,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function wT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new Y,color:new lt};break;case"SpotLight":n={position:new Y,direction:new Y,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new lt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":n={color:new lt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return t[e.id]=n,n}}}function TT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let bT=0;function AT(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function CT(t){const e=new wT,n=TT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Y);const r=new Y,s=new Ot,o=new Ot;function l(u){let h=0,m=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,y=0,w=0,v=0,f=0,g=0,M=0,_=0,T=0,A=0,x=0,S=0,N=0,R=0;u.sort(AT);for(let O=0,V=u.length;O<V;O++){const D=u[O],I=D.color,B=D.intensity,U=D.distance;let H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Zr?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=I.r*B,m+=I.g*B,d+=I.b*B;else if(D.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(D.sh.coefficients[j],B);R++}else if(D.isSunLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,ne=n.get(D);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[y]=ne,i.sunShadowMap[y]=H;const fe=q.getViewportCount();for(let Ie=0;Ie<fe;Ie++)i.sunShadowMatrix[w+Ie]=q.getMatrix(Ie),i.sunShadowCascade[w+Ie]=q._cascadeData[Ie];w+=fe,y++}i.sun[p]=j,p++}else if(D.isDirectionalLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,ne=n.get(D);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,i.directionalShadow[v]=ne,i.directionalShadowMap[v]=H,i.directionalShadowMatrix[v]=D.shadow.matrix,T++}i.directional[v]=j,v++}else if(D.isSpotLight){const j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(I).multiplyScalar(B),j.distance=U,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[g]=j;const q=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,q.updateMatrices(D),D.castShadow&&N++),i.spotLightMatrix[g]=q.matrix,D.castShadow){const ne=n.get(D);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,i.spotShadow[g]=ne,i.spotShadowMap[g]=H,x++}g++}else if(D.isRectAreaLight){const j=e.get(D);j.color.copy(I).multiplyScalar(B),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=j,M++}else if(D.isPointLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){const q=D.shadow,ne=n.get(D);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,ne.shadowCameraNear=q.camera.near,ne.shadowCameraFar=q.camera.far,i.pointShadow[f]=ne,i.pointShadowMap[f]=H,i.pointShadowMatrix[f]=D.shadow.matrix,A++}i.point[f]=j,f++}else if(D.isHemisphereLight){const j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(B),j.groundColor.copy(D.groundColor).multiplyScalar(B),i.hemi[_]=j,_++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=d;const P=i.hash;(P.sunLength!==p||P.directionalLength!==v||P.pointLength!==f||P.spotLength!==g||P.rectAreaLength!==M||P.hemiLength!==_||P.numSunShadows!==y||P.numDirectionalShadows!==T||P.numPointShadows!==A||P.numSpotShadows!==x||P.numSpotMaps!==S||P.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=v,i.spot.length=g,i.rectArea.length=M,i.point.length=f,i.hemi.length=_,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-N,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=R,P.sunLength=p,P.directionalLength=v,P.pointLength=f,P.spotLength=g,P.rectAreaLength=M,P.hemiLength=_,P.numSunShadows=y,P.numDirectionalShadows=T,P.numPointShadows=A,P.numSpotShadows=x,P.numSpotMaps=S,P.numLightProbes=R,i.version=bT++)}function c(u,h){let m=0,d=0,p=0,y=0,w=0,v=0;const f=h.matrixWorldInverse;for(let g=0,M=u.length;g<M;g++){const _=u[g];if(_.isSunLight){const T=i.sun[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(f),m++}else if(_.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(f),d++}else if(_.isSpotLight){const T=i.spot[y];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(f),y++}else if(_.isRectAreaLight){const T=i.rectArea[w];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(f),o.identity(),s.copy(_.matrixWorld),s.premultiply(f),o.extractRotation(s),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),w++}else if(_.isPointLight){const T=i.point[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){const T=i.hemi[v];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(f),v++}}}return{setup:l,setupView:c,state:i}}function Vm(t){const e=new CT(t),n=[],i=[],r=[];function s(m){h.camera=m,n.length=0,i.length=0,r.length=0}function o(m){m.isLightProbeGrid?r.push(m):n.push(m)}function l(m){i.push(m)}function c(){e.setup(n),r.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function u(m){e.setupView(n,m)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function RT(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let l;return o===void 0?(l=new Vm(t),e.set(r,[l])):s>=o.length?(l=new Vm(t),o.push(l)):l=o[s],l}function i(){e=new WeakMap}return{get:n,dispose:i}}const NT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PT=`uniform sampler2D shadow_pass;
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
}`,LT=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],IT=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Wm=new Ot,ya=new Y,Cu=new Y;function DT(t,e,n){let i=new so;const r=new dt,s=new dt,o=new Ut,l=new VS,c=new WS,u={},h=n.maxTextureSize,m={[Qr]:In,[In]:Qr,[ji]:ji},d=new Jr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:NT,fragmentShader:PT}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const y=new Ni;y.setAttribute("position",new Vr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new $e(y,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_l;let f=this.type;this.render=function(A,x,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;this.type===wx&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_l);const N=t.getRenderTarget(),R=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),O=t.state;O.setBlending(Us),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const V=f!==this.type;V&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(I=>I.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,I=A.length;D<I;D++){const B=A[D],U=B.shadow;if(U===void 0){We("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const H=U.getFrameExtents();r.multiply(H),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/H.x),r.x=s.x*H.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/H.y),r.y=s.y*H.y,U.mapSize.y=s.y));const j=t.state.buffers.depth.getReversed();if(U.camera._reversedDepth=j,U.map===null||V===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ta){if(B.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new bi(r.x,r.y,{format:Zr,type:Ri,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new $s(r.x,r.y,Mi),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=br,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=un,U.map.depthTexture.magFilter=un}else B.isPointLight?(U.map=new Ph(r.x),U.map.depthTexture=new Jx(r.x,Ci)):(U.map=new bi(r.x,r.y),U.map.depthTexture=new $s(r.x,r.y,Ci)),U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=br,this.type===_l?(U.map.depthTexture.compareFunction=j?Gx:Hx,U.map.depthTexture.minFilter=Rn,U.map.depthTexture.magFilter=Rn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=un,U.map.depthTexture.magFilter=un);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);const q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();B.isPointLight!==!0&&U.updateMatrices(B,S);const ne=U.camera.layers.mask&4294967294?U.camera.layers:S.layers;for(let fe=0;fe<q;fe++){const Ie=U.getCamera(fe);if(B.isPointLight){const ee=U.camera,ve=U.matrix,oe=B.distance||ee.far;oe!==ee.far&&(ee.far=oe,ee.updateProjectionMatrix()),ya.setFromMatrixPosition(B.matrixWorld),ee.position.copy(ya),Cu.copy(ee.position),Cu.add(LT[fe]),ee.up.copy(IT[fe]),ee.lookAt(Cu),ee.updateMatrixWorld(),ve.makeTranslation(-ya.x,-ya.y,-ya.z),Wm.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Wm,ee.coordinateSystem,ee.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)t.setRenderTarget(U.map,fe),t.clear();else{fe===0&&(t.setRenderTarget(U.map),t.clear());const ee=U.getViewport(fe);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),O.viewport(o)}i=U.getFrustum(fe),_(x,S,Ie,B,ne,this.type)}U.isPointLightShadow!==!0&&this.type===Ta&&g(U,S),U.needsUpdate=!1}f=this.type,v.needsUpdate=!1,t.setRenderTarget(N,R,P)};function g(A,x){const S=e.update(w);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new bi(r.x,r.y,{format:Zr,type:Ri}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(x,null,S,d,w,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(x,null,S,p,w,null)}function M(A,x,S,N){let R=null;const P=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)R=P;else if(R=S.isPointLight===!0?c:l,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const O=R.uuid,V=x.uuid;let D=u[O];D===void 0&&(D={},u[O]=D);let I=D[V];I===void 0&&(I=R.clone(),D[V]=I,x.addEventListener("dispose",T)),R=I}if(R.visible=x.visible,R.wireframe=x.wireframe,N===Ta?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:m[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const O=t.properties.get(R);O.light=S}return R}function _(A,x,S,N,R,P){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===Ta)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);const D=e.update(A),I=A.material;if(Array.isArray(I)){const B=D.groups;for(let U=0,H=B.length;U<H;U++){const j=B[U],q=I[j.materialIndex];if(q&&q.visible){const ne=M(A,q,N,P);A.onBeforeShadow(t,A,x,S,D,ne,j),t.renderBufferDirect(S,null,D,ne,A,j),A.onAfterShadow(t,A,x,S,D,ne,j)}}}else if(I.visible){const B=M(A,I,N,P);A.onBeforeShadow(t,A,x,S,D,B,null),t.renderBufferDirect(S,null,D,B,A,null),A.onAfterShadow(t,A,x,S,D,B,null)}}const V=A.children;for(let D=0,I=V.length;D<I;D++)_(V[D],x,S,N,R,P)}function T(A){A.target.removeEventListener("dispose",T);for(const S in u){const N=u[S],R=A.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function kT(t,e){function n(){let L=!1;const re=new Ut;let te=null;const Me=new Ut(0,0,0,0);return{setMask:function(me){te!==me&&!L&&(t.colorMask(me,me,me,me),te=me)},setLocked:function(me){L=me},setClear:function(me,Se,Be,Ze,ge){ge===!0&&(me*=Ze,Se*=Ze,Be*=Ze),re.set(me,Se,Be,Ze),Me.equals(re)===!1&&(t.clearColor(me,Se,Be,Ze),Me.copy(re))},reset:function(){L=!1,te=null,Me.set(-1,0,0,0)}}}function i(){let L=!1,re=!1,te=null,Me=null,me=null;return{setReversed:function(Se){if(re!==Se){const Be=e.get("EXT_clip_control");Se?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),re=Se;const Ze=me;me=null,this.setClear(Ze)}},getReversed:function(){return re},setTest:function(Se){Se?he(t.DEPTH_TEST):ce(t.DEPTH_TEST)},setMask:function(Se){te!==Se&&!L&&(t.depthMask(Se),te=Se)},setFunc:function(Se){if(re&&(Se=cS[Se]),Me!==Se){switch(Se){case Ad:t.depthFunc(t.NEVER);break;case Cd:t.depthFunc(t.ALWAYS);break;case Rd:t.depthFunc(t.LESS);break;case to:t.depthFunc(t.LEQUAL);break;case Nd:t.depthFunc(t.EQUAL);break;case Pd:t.depthFunc(t.GEQUAL);break;case Ld:t.depthFunc(t.GREATER);break;case Id:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Me=Se}},setLocked:function(Se){L=Se},setClear:function(Se){me!==Se&&(me=Se,re&&(Se=1-Se),t.clearDepth(Se))},reset:function(){L=!1,te=null,Me=null,me=null,re=!1}}}function r(){let L=!1,re=null,te=null,Me=null,me=null,Se=null,Be=null,Ze=null,ge=null;return{setTest:function(Re){L||(Re?he(t.STENCIL_TEST):ce(t.STENCIL_TEST))},setMask:function(Re){re!==Re&&!L&&(t.stencilMask(Re),re=Re)},setFunc:function(Re,Ke,Te){(te!==Re||Me!==Ke||me!==Te)&&(t.stencilFunc(Re,Ke,Te),te=Re,Me=Ke,me=Te)},setOp:function(Re,Ke,Te){(Se!==Re||Be!==Ke||Ze!==Te)&&(t.stencilOp(Re,Ke,Te),Se=Re,Be=Ke,Ze=Te)},setLocked:function(Re){L=Re},setClear:function(Re){ge!==Re&&(t.clearStencil(Re),ge=Re)},reset:function(){L=!1,re=null,te=null,Me=null,me=null,Se=null,Be=null,Ze=null,ge=null}}}const s=new n,o=new i,l=new r;let c={};const u=new WeakMap;let h={},m={},d={},p=new WeakMap,y=[],w=null,v=!1,f=null,g=null,M=null,_=null,T=null,A=null,x=null,S=new lt(0,0,0),N=0,R=!1,P=null,O=null,V=null,D=null,I=null;const B=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,H=0;const j=t.getParameter(t.VERSION);j.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(j)[1]),U=H>=1):j.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),U=H>=2);let q=null,ne={};const fe=t.getParameter(t.SCISSOR_BOX),Ie=t.getParameter(t.VIEWPORT),ee=new Ut().fromArray(fe),ve=new Ut().fromArray(Ie);function oe(L,re,te,Me){const me=new Uint8Array(4),Se=t.createTexture();t.bindTexture(L,Se),t.texParameteri(L,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(L,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Be=0;Be<te;Be++)L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY?t.texImage3D(re,0,t.RGBA,1,1,Me,0,t.RGBA,t.UNSIGNED_BYTE,me):t.texImage2D(re+Be,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,me);return Se}const De={};De[t.TEXTURE_2D]=oe(t.TEXTURE_2D,t.TEXTURE_2D,1),De[t.TEXTURE_CUBE_MAP]=oe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[t.TEXTURE_2D_ARRAY]=oe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),De[t.TEXTURE_3D]=oe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),he(t.DEPTH_TEST),o.setFunc(to),je(!1),He(Qp),he(t.CULL_FACE),se(Us);function he(L){h[L]!==!0&&(t.enable(L),h[L]=!0)}function ce(L){h[L]!==!1&&(t.disable(L),h[L]=!1)}function ze(L,re){return d[L]!==re?(t.bindFramebuffer(L,re),d[L]=re,L===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=re),L===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=re),!0):!1}function Fe(L,re){let te=y,Me=!1;if(L){te=p.get(re),te===void 0&&(te=[],p.set(re,te));const me=L.textures;if(te.length!==me.length||te[0]!==t.COLOR_ATTACHMENT0){for(let Se=0,Be=me.length;Se<Be;Se++)te[Se]=t.COLOR_ATTACHMENT0+Se;te.length=me.length,Me=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,Me=!0);Me&&t.drawBuffers(te)}function Xe(L){return w!==L?(t.useProgram(L),w=L,!0):!1}const rt={[xs]:t.FUNC_ADD,[P1]:t.FUNC_SUBTRACT,[L1]:t.FUNC_REVERSE_SUBTRACT};rt[I1]=t.MIN,rt[D1]=t.MAX;const $={[k1]:t.ZERO,[U1]:t.ONE,[F1]:t.SRC_COLOR,[Tx]:t.SRC_ALPHA,[G1]:t.SRC_ALPHA_SATURATE,[j1]:t.DST_COLOR,[z1]:t.DST_ALPHA,[O1]:t.ONE_MINUS_SRC_COLOR,[bx]:t.ONE_MINUS_SRC_ALPHA,[H1]:t.ONE_MINUS_DST_COLOR,[B1]:t.ONE_MINUS_DST_ALPHA,[V1]:t.CONSTANT_COLOR,[W1]:t.ONE_MINUS_CONSTANT_COLOR,[X1]:t.CONSTANT_ALPHA,[q1]:t.ONE_MINUS_CONSTANT_ALPHA};function se(L,re,te,Me,me,Se,Be,Ze,ge,Re){if(L===Us){v===!0&&(ce(t.BLEND),v=!1);return}if(v===!1&&(he(t.BLEND),v=!0),L!==N1){if(L!==f||Re!==R){if((g!==xs||T!==xs)&&(t.blendEquation(t.FUNC_ADD),g=xs,T=xs),Re)switch(L){case Ua:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Zp:t.blendFunc(t.ONE,t.ONE);break;case Jp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case em:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:yt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ua:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Zp:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Jp:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case em:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",L);break}M=null,_=null,A=null,x=null,S.set(0,0,0),N=0,f=L,R=Re}return}me=me||re,Se=Se||te,Be=Be||Me,(re!==g||me!==T)&&(t.blendEquationSeparate(rt[re],rt[me]),g=re,T=me),(te!==M||Me!==_||Se!==A||Be!==x)&&(t.blendFuncSeparate($[te],$[Me],$[Se],$[Be]),M=te,_=Me,A=Se,x=Be),(Ze.equals(S)===!1||ge!==N)&&(t.blendColor(Ze.r,Ze.g,Ze.b,ge),S.copy(Ze),N=ge),f=L,R=!1}function pe(L,re){L.side===ji?ce(t.CULL_FACE):he(t.CULL_FACE);let te=L.side===In;re&&(te=!te),je(te),L.blending===Ua&&L.transparent===!1?se(Us):se(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);const Me=L.stencilWrite;l.setTest(Me),Me&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),xt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?he(t.SAMPLE_ALPHA_TO_COVERAGE):ce(t.SAMPLE_ALPHA_TO_COVERAGE)}function je(L){P!==L&&(L?t.frontFace(t.CW):t.frontFace(t.CCW),P=L)}function He(L){L!==C1?(he(t.CULL_FACE),L!==O&&(L===Qp?t.cullFace(t.BACK):L===R1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ce(t.CULL_FACE),O=L}function jt(L){L!==V&&(U&&t.lineWidth(L),V=L)}function xt(L,re,te){L?(he(t.POLYGON_OFFSET_FILL),(D!==re||I!==te)&&(D=re,I=te,o.getReversed()&&(re=-re,te=-te),t.polygonOffset(re,te))):ce(t.POLYGON_OFFSET_FILL)}function bt(L){L?he(t.SCISSOR_TEST):ce(t.SCISSOR_TEST)}function Ce(L){L===void 0&&(L=t.TEXTURE0+B-1),q!==L&&(t.activeTexture(L),q=L)}function Ge(L,re,te){te===void 0&&(q===null?te=t.TEXTURE0+B-1:te=q);let Me=ne[te];Me===void 0&&(Me={type:void 0,texture:void 0},ne[te]=Me),(Me.type!==L||Me.texture!==re)&&(q!==te&&(t.activeTexture(te),q=te),t.bindTexture(L,re||De[L]),Me.type=L,Me.texture=re)}function k(){const L=ne[q];L!==void 0&&L.type!==void 0&&(t.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function et(){try{t.compressedTexImage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function Qe(){try{t.compressedTexImage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function qe(){try{t.texSubImage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function ye(){try{t.texSubImage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function ot(){try{t.compressedTexSubImage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function Oe(){try{t.compressedTexSubImage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function G(){try{t.texStorage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function C(){try{t.texStorage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function E(){try{t.texImage2D(...arguments)}catch(L){yt("WebGLState:",L)}}function z(){try{t.texImage3D(...arguments)}catch(L){yt("WebGLState:",L)}}function ae(L){return m[L]!==void 0?m[L]:t.getParameter(L)}function ie(L,re){m[L]!==re&&(t.pixelStorei(L,re),m[L]=re)}function ue(L){ee.equals(L)===!1&&(t.scissor(L.x,L.y,L.z,L.w),ee.copy(L))}function _e(L){ve.equals(L)===!1&&(t.viewport(L.x,L.y,L.z,L.w),ve.copy(L))}function J(L,re){let te=u.get(re);te===void 0&&(te=new WeakMap,u.set(re,te));let Me=te.get(L);Me===void 0&&(Me=t.getUniformBlockIndex(re,L.name),t.uniformBlockBinding(re,Me,Me),te.set(L,Me))}function Z(L,re,te){const me=u.get(re).get(L);c[me]!==te&&(t.bindBufferBase(t.UNIFORM_BUFFER,me,te),c[me]=te)}function le(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},m={},q=null,ne={},d={},c={},p=new WeakMap,y=[],w=null,v=!1,f=null,g=null,M=null,_=null,T=null,A=null,x=null,S=new lt(0,0,0),N=0,R=!1,P=null,O=null,V=null,D=null,I=null,ee.set(0,0,t.canvas.width,t.canvas.height),ve.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:he,disable:ce,bindFramebuffer:ze,drawBuffers:Fe,useProgram:Xe,setBlending:se,setMaterial:pe,setFlipSided:je,setCullFace:He,setLineWidth:jt,setPolygonOffset:xt,setScissorTest:bt,activeTexture:Ce,bindTexture:Ge,unbindTexture:k,compressedTexImage2D:et,compressedTexImage3D:Qe,texImage2D:E,texImage3D:z,pixelStorei:ie,getParameter:ae,updateUBOMapping:J,uniformBlockBinding:Z,texStorage2D:G,texStorage3D:C,texSubImage2D:qe,texSubImage3D:ye,compressedTexSubImage2D:ot,compressedTexSubImage3D:Oe,scissor:ue,viewport:_e,reset:le}}function UT(t,e,n,i,r,s,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new dt,h=new WeakMap,m=new Set;let d;const p=new WeakMap,y=new Set,w=new FinalizationRegistry(C=>y.delete(C));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,E){return v?new OffscreenCanvas(C,E):ic("canvas")}function g(C,E,z){let ae=1;const ie=G(C);if((ie.width>z||ie.height>z)&&(ae=z/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ue=Math.floor(ae*ie.width),_e=Math.floor(ae*ie.height);d===void 0&&(d=f(ue,_e));const J=E?f(ue,_e):d;return J.width=ue,J.height=_e,J.getContext("2d").drawImage(C,0,0,ue,_e),We("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ue+"x"+_e+")."),J}else return"data"in C&&We("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function M(C){return C.generateMipmaps}function _(C){t.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function A(C,E,z,ae,ie,ue=!1){if(C!==null){if(t[C]!==void 0)return t[C];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _e;ae&&(_e=e.get("EXT_texture_norm16"),_e||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===t.RED&&(z===t.FLOAT&&(J=t.R32F),z===t.HALF_FLOAT&&(J=t.R16F),z===t.UNSIGNED_BYTE&&(J=t.R8),z===t.UNSIGNED_SHORT&&_e&&(J=_e.R16_EXT),z===t.SHORT&&_e&&(J=_e.R16_SNORM_EXT)),E===t.RED_INTEGER&&(z===t.UNSIGNED_BYTE&&(J=t.R8UI),z===t.UNSIGNED_SHORT&&(J=t.R16UI),z===t.UNSIGNED_INT&&(J=t.R32UI),z===t.BYTE&&(J=t.R8I),z===t.SHORT&&(J=t.R16I),z===t.INT&&(J=t.R32I)),E===t.RG&&(z===t.FLOAT&&(J=t.RG32F),z===t.HALF_FLOAT&&(J=t.RG16F),z===t.UNSIGNED_BYTE&&(J=t.RG8),z===t.UNSIGNED_SHORT&&_e&&(J=_e.RG16_EXT),z===t.SHORT&&_e&&(J=_e.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(z===t.UNSIGNED_BYTE&&(J=t.RG8UI),z===t.UNSIGNED_SHORT&&(J=t.RG16UI),z===t.UNSIGNED_INT&&(J=t.RG32UI),z===t.BYTE&&(J=t.RG8I),z===t.SHORT&&(J=t.RG16I),z===t.INT&&(J=t.RG32I)),E===t.RGB_INTEGER&&(z===t.UNSIGNED_BYTE&&(J=t.RGB8UI),z===t.UNSIGNED_SHORT&&(J=t.RGB16UI),z===t.UNSIGNED_INT&&(J=t.RGB32UI),z===t.BYTE&&(J=t.RGB8I),z===t.SHORT&&(J=t.RGB16I),z===t.INT&&(J=t.RGB32I)),E===t.RGBA_INTEGER&&(z===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),z===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),z===t.UNSIGNED_INT&&(J=t.RGBA32UI),z===t.BYTE&&(J=t.RGBA8I),z===t.SHORT&&(J=t.RGBA16I),z===t.INT&&(J=t.RGBA32I)),E===t.RGB&&(z===t.UNSIGNED_SHORT&&_e&&(J=_e.RGB16_EXT),z===t.SHORT&&_e&&(J=_e.RGB16_SNORM_EXT),z===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),z===t.UNSIGNED_INT_10F_11F_11F_REV&&(J=t.R11F_G11F_B10F)),E===t.RGBA){const Z=ue?nc:ct.getTransfer(ie);z===t.FLOAT&&(J=t.RGBA32F),z===t.HALF_FLOAT&&(J=t.RGBA16F),z===t.UNSIGNED_BYTE&&(J=Z===Mt?t.SRGB8_ALPHA8:t.RGBA8),z===t.UNSIGNED_SHORT&&_e&&(J=_e.RGBA16_EXT),z===t.SHORT&&_e&&(J=_e.RGBA16_SNORM_EXT),z===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),z===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(C,E){let z;return C?E===null||E===Ci||E===qs?z=t.DEPTH24_STENCIL8:E===Mi?z=t.DEPTH32F_STENCIL8:E===io&&(z=t.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ci||E===qs?z=t.DEPTH_COMPONENT24:E===Mi?z=t.DEPTH_COMPONENT32F:E===io&&(z=t.DEPTH_COMPONENT16),z}function S(C,E){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==Rn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function N(C){const E=new WeakRef(C);i.get(C).__ref=E,y.add(E),w.register(C,E,E)}function R(C){const E=i.get(C).__ref;E!==void 0&&(y.delete(E),w.unregister(E))}function P(C){V(C.target)}function O(C){D(C.target)}function V(C){C.removeEventListener("dispose",P),R(C),B(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&m.delete(C)}function D(C){C.removeEventListener("dispose",O),R(C),H(C)}function I(){for(const C of y){const E=C.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):V(E))}y.clear(),m.clear()}function B(C){const E=i.get(C);if(E.__webglInit===void 0)return;const z=C.source,ae=p.get(z);if(ae){const ie=ae[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&U(C),Object.keys(ae).length===0&&p.delete(z)}i.remove(C)}function U(C){const E=i.get(C);t.deleteTexture(E.__webglTexture);const z=C.source,ae=p.get(z);delete ae[E.__cacheKey],o.memory.textures--}function H(C){const E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();const z=C.depthTexture;if(z&&z.renderTarget===C&&V(z),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let ue=0;ue<E.__webglFramebuffer[ie].length;ue++)t.deleteFramebuffer(E.__webglFramebuffer[ie][ue]);else t.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)t.deleteFramebuffer(E.__webglFramebuffer[ie]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ae=C.textures;for(let ie=0,ue=ae.length;ie<ue;ie++){const _e=i.get(ae[ie]);_e.__webglTexture&&(t.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(ae[ie])}i.remove(C)}let j=0;function q(){j=0}function ne(){return j}function fe(C){j=C}function Ie(){const C=j;return C>=r.maxTextures&&We("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),j+=1,C}function ee(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function ve(C,E){const z=i.get(C);if(C.isVideoTexture&&ot(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){const ae=C.image;if(ae===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(z,C,E);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+E)}function oe(C,E){const z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){pe(z,C,E);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+E)}function De(C,E){const z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){pe(z,C,E);return}n.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+E)}function he(C,E){const z=i.get(C);if(C.version>0&&z.__version!==C.version){je(z,C,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+E)}const ce={[Dd]:t.REPEAT,[Vi]:t.CLAMP_TO_EDGE,[kd]:t.MIRRORED_REPEAT},ze={[un]:t.NEAREST,[K1]:t.NEAREST_MIPMAP_NEAREST,[Oo]:t.NEAREST_MIPMAP_LINEAR,[Rn]:t.LINEAR,[nu]:t.LINEAR_MIPMAP_NEAREST,[pr]:t.LINEAR_MIPMAP_LINEAR},Fe={[eS]:t.NEVER,[Vx]:t.ALWAYS,[tS]:t.LESS,[Hx]:t.LEQUAL,[nS]:t.EQUAL,[Gx]:t.GEQUAL,[iS]:t.GREATER,[rS]:t.NOTEQUAL};function Xe(C,E){if(E.type===Mi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Rn||E.magFilter===nu||E.magFilter===Oo||E.magFilter===pr||E.minFilter===Rn||E.minFilter===nu||E.minFilter===Oo||E.minFilter===pr)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,ce[E.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,ce[E.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,ce[E.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,ze[E.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,ze[E.minFilter]),E.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,Fe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===un||E.minFilter!==Oo&&E.minFilter!==pr||E.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function rt(C,E){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),N(E));const ae=E.source;let ie=p.get(ae);ie===void 0&&(ie={},p.set(ae,ie));const ue=ee(E);if(ue!==C.__cacheKey){ie[ue]===void 0&&(ie[ue]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ie[ue].usedTimes++;const _e=ie[C.__cacheKey];_e!==void 0&&(ie[C.__cacheKey].usedTimes--,_e.usedTimes===0&&U(E)),C.__cacheKey=ue,C.__webglTexture=ie[ue].texture}return z}function $(C,E,z){return Math.floor(Math.floor(C/z)/E)}function se(C,E,z,ae){const ue=C.updateRanges;if(ue.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,z,ae,E.data);else{ue.sort((L,re)=>L.start-re.start);let _e=0;for(let L=1;L<ue.length;L++){const re=ue[_e],te=ue[L],Me=re.start+re.count,me=$(te.start,E.width,4),Se=$(re.start,E.width,4);te.start<=Me+1&&me===Se&&$(te.start+te.count-1,E.width,4)===me?re.count=Math.max(re.count,te.start+te.count-re.start):(++_e,ue[_e]=te)}ue.length=_e+1;const J=n.getParameter(t.UNPACK_ROW_LENGTH),Z=n.getParameter(t.UNPACK_SKIP_PIXELS),le=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let L=0,re=ue.length;L<re;L++){const te=ue[L],Me=Math.floor(te.start/4),me=Math.ceil(te.count/4),Se=Me%E.width,Be=Math.floor(Me/E.width),Ze=me,ge=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(t.UNPACK_SKIP_ROWS,Be),n.texSubImage2D(t.TEXTURE_2D,0,Se,Be,Ze,ge,z,ae,E.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,J),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(t.UNPACK_SKIP_ROWS,le)}}function pe(C,E,z){let ae=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ae=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ae=t.TEXTURE_3D);const ie=rt(C,E),ue=E.source;n.bindTexture(ae,C.__webglTexture,t.TEXTURE0+z);const _e=i.get(ue);if(ue.version!==_e.__version||ie===!0){if(n.activeTexture(t.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ge=ct.getPrimaries(ct.workingColorSpace),Re=E.colorSpace===dr?null:ct.getPrimaries(E.colorSpace),Ke=E.colorSpace===dr||ge===Re?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=g(E.image,!1,r.maxTextureSize);Z=Oe(E,Z);const le=s.convert(E.format,E.colorSpace),L=s.convert(E.type);let re=A(E.internalFormat,le,L,E.normalized,E.colorSpace,E.isVideoTexture);Xe(ae,E);let te;const Me=E.mipmaps,me=E.isVideoTexture!==!0,Se=_e.__version===void 0||ie===!0,Be=ue.dataReady,Ze=S(E,Z);if(E.isDepthTexture)re=x(E.format===mr,E.type),Se&&(me?n.texStorage2D(t.TEXTURE_2D,1,re,Z.width,Z.height):n.texImage2D(t.TEXTURE_2D,0,re,Z.width,Z.height,0,le,L,null));else if(E.isDataTexture)if(Me.length>0){me&&Se&&n.texStorage2D(t.TEXTURE_2D,Ze,re,Me[0].width,Me[0].height);for(let ge=0,Re=Me.length;ge<Re;ge++)te=Me[ge],me?Be&&n.texSubImage2D(t.TEXTURE_2D,ge,0,0,te.width,te.height,le,L,te.data):n.texImage2D(t.TEXTURE_2D,ge,re,te.width,te.height,0,le,L,te.data);E.generateMipmaps=!1}else me?(Se&&n.texStorage2D(t.TEXTURE_2D,Ze,re,Z.width,Z.height),Be&&se(E,Z,le,L)):n.texImage2D(t.TEXTURE_2D,0,re,Z.width,Z.height,0,le,L,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){me&&Se&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ze,re,Me[0].width,Me[0].height,Z.depth);for(let ge=0,Re=Me.length;ge<Re;ge++)if(te=Me[ge],E.format!==Ei)if(le!==null)if(me){if(Be)if(E.layerUpdates.size>0){const Ke=wm(te.width,te.height,E.format,E.type);for(const Te of E.layerUpdates){const ft=te.data.subarray(Te*Ke/te.data.BYTES_PER_ELEMENT,(Te+1)*Ke/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,Te,te.width,te.height,1,le,ft)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,te.width,te.height,Z.depth,le,te.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ge,re,te.width,te.height,Z.depth,0,te.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Be&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,te.width,te.height,Z.depth,le,L,te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ge,re,te.width,te.height,Z.depth,0,le,L,te.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{me&&Se&&n.texStorage2D(t.TEXTURE_2D,Ze,re,Me[0].width,Me[0].height);for(let ge=0,Re=Me.length;ge<Re;ge++)te=Me[ge],E.format!==Ei?le!==null?me?Be&&n.compressedTexSubImage2D(t.TEXTURE_2D,ge,0,0,te.width,te.height,le,te.data):n.compressedTexImage2D(t.TEXTURE_2D,ge,re,te.width,te.height,0,te.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Be&&n.texSubImage2D(t.TEXTURE_2D,ge,0,0,te.width,te.height,le,L,te.data):n.texImage2D(t.TEXTURE_2D,ge,re,te.width,te.height,0,le,L,te.data)}else if(E.isDataArrayTexture)if(me){if(Se&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ze,re,Z.width,Z.height,Z.depth),Be)if(E.layerUpdates.size>0){const ge=wm(Z.width,Z.height,E.format,E.type);for(const Re of E.layerUpdates){const Ke=Z.data.subarray(Re*ge/Z.data.BYTES_PER_ELEMENT,(Re+1)*ge/Z.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Re,Z.width,Z.height,1,le,L,Ke)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,le,L,Z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,re,Z.width,Z.height,Z.depth,0,le,L,Z.data);else if(E.isData3DTexture)me?(Se&&n.texStorage3D(t.TEXTURE_3D,Ze,re,Z.width,Z.height,Z.depth),Be&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,le,L,Z.data)):n.texImage3D(t.TEXTURE_3D,0,re,Z.width,Z.height,Z.depth,0,le,L,Z.data);else if(E.isFramebufferTexture){if(Se)if(me)n.texStorage2D(t.TEXTURE_2D,Ze,re,Z.width,Z.height);else{let ge=Z.width,Re=Z.height;for(let Ke=0;Ke<Ze;Ke++)n.texImage2D(t.TEXTURE_2D,Ke,re,ge,Re,0,le,L,null),ge>>=1,Re>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in t){const ge=t.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),Z.parentNode!==ge){ge.appendChild(Z),m.add(E),ge.onpaint=Re=>{const Ke=Re.changedElements;for(const Te of m)Ke.includes(Te.image)&&(Te.needsUpdate=!0)},ge.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,Z);else{const Ke=t.RGBA,Te=t.RGBA,ft=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ke,Te,ft,Z)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Me.length>0){if(me&&Se){const ge=G(Me[0]);n.texStorage2D(t.TEXTURE_2D,Ze,re,ge.width,ge.height)}for(let ge=0,Re=Me.length;ge<Re;ge++)te=Me[ge],me?Be&&n.texSubImage2D(t.TEXTURE_2D,ge,0,0,le,L,te):n.texImage2D(t.TEXTURE_2D,ge,re,le,L,te);E.generateMipmaps=!1}else if(me){if(Se){const ge=G(Z);n.texStorage2D(t.TEXTURE_2D,Ze,re,ge.width,ge.height)}Be&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,le,L,Z)}else n.texImage2D(t.TEXTURE_2D,0,re,le,L,Z);M(E)&&E.mipmapsAutoUpdate===!0&&_(ae),_e.__version=ue.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function je(C,E,z){if(E.image.length!==6)return;const ae=rt(C,E),ie=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+z);const ue=i.get(ie);if(ie.version!==ue.__version||ae===!0){n.activeTexture(t.TEXTURE0+z);const _e=ct.getPrimaries(ct.workingColorSpace),J=E.colorSpace===dr?null:ct.getPrimaries(E.colorSpace),Z=E.colorSpace===dr||_e===J?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const le=E.isCompressedTexture||E.image[0].isCompressedTexture,L=E.image[0]&&E.image[0].isDataTexture,re=[];for(let Te=0;Te<6;Te++)!le&&!L?re[Te]=g(E.image[Te],!0,r.maxCubemapSize):re[Te]=L?E.image[Te].image:E.image[Te],re[Te]=Oe(E,re[Te]);const te=re[0],Me=s.convert(E.format,E.colorSpace),me=s.convert(E.type);let Se=A(E.internalFormat,Me,me,E.normalized,E.colorSpace);const Be=E.isVideoTexture!==!0,Ze=ue.__version===void 0||ae===!0,ge=ie.dataReady;let Re=S(E,te);Xe(t.TEXTURE_CUBE_MAP,E);let Ke;if(E.isDepthTexture){if(Se=x(E.format===mr,E.type),Ze)if(Be)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Se,te.width,te.height);else for(let Te=0;Te<6;Te++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,te.width,te.height,0,Me,me,null)}else if(le){Be&&Ze&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Re,Se,te.width,te.height);for(let Te=0;Te<6;Te++){Ke=re[Te].mipmaps;for(let ft=0;ft<Ke.length;ft++){const Ht=Ke[ft];E.format!==Ei?Me!==null?Be?ge&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,0,0,Ht.width,Ht.height,Me,Ht.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,Se,Ht.width,Ht.height,0,Ht.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,0,0,Ht.width,Ht.height,Me,me,Ht.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,Se,Ht.width,Ht.height,0,Me,me,Ht.data)}}}else{if(Ke=E.mipmaps,Be&&Ze){Ke.length>0&&Re++;const Te=G(re[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Re,Se,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(L){Be?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,re[Te].width,re[Te].height,Me,me,re[Te].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,re[Te].width,re[Te].height,0,Me,me,re[Te].data);for(let ft=0;ft<Ke.length;ft++){const an=Ke[ft].image[Te].image;Be?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,0,0,an.width,an.height,Me,me,an.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,Se,an.width,an.height,0,Me,me,an.data)}}else{Be?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,Me,me,re[Te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Se,Me,me,re[Te]);for(let ft=0;ft<Ke.length;ft++){const Ht=Ke[ft];Be?ge&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,0,0,Me,me,Ht.image[Te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,Se,Me,me,Ht.image[Te])}}}M(E)&&E.mipmapsAutoUpdate===!0&&_(t.TEXTURE_CUBE_MAP),ue.__version=ie.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function He(C,E,z,ae,ie,ue){const _e=s.convert(z.format,z.colorSpace),J=s.convert(z.type),Z=A(z.internalFormat,_e,J,z.normalized,z.colorSpace),le=i.get(E),L=i.get(z);if(L.__renderTarget=E,!le.__hasExternalTextures){const re=Math.max(1,E.width>>ue),te=Math.max(1,E.height>>ue);ie===t.TEXTURE_3D||ie===t.TEXTURE_2D_ARRAY?n.texImage3D(ie,ue,Z,re,te,E.depth,0,_e,J,null):n.texImage2D(ie,ue,Z,re,te,0,_e,J,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),ye(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ae,ie,L.__webglTexture,0,qe(E)):(ie===t.TEXTURE_2D||ie>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ae,ie,L.__webglTexture,ue),n.bindFramebuffer(t.FRAMEBUFFER,null)}function jt(C,E,z){if(t.bindRenderbuffer(t.RENDERBUFFER,C),E.depthBuffer){const ae=E.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,ue=x(E.stencilBuffer,ie),_e=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ye(E)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,qe(E),ue,E.width,E.height):z?t.renderbufferStorageMultisample(t.RENDERBUFFER,qe(E),ue,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,ue,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,_e,t.RENDERBUFFER,C)}else{const ae=E.textures;for(let ie=0;ie<ae.length;ie++){const ue=ae[ie],_e=s.convert(ue.format,ue.colorSpace),J=s.convert(ue.type),Z=A(ue.internalFormat,_e,J,ue.normalized,ue.colorSpace);ye(E)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,qe(E),Z,E.width,E.height):z?t.renderbufferStorageMultisample(t.RENDERBUFFER,qe(E),Z,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,Z,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function xt(C,E,z){const ae=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(E.depthTexture);ie.__renderTarget=E;const ue=ae?E.depthTexture.image[0]:E.depthTexture.image;(!ie.__webglTexture||ue.width!==E.width||ue.height!==E.height)&&(ue.width=E.width,ue.height=E.height,E.depthTexture.needsUpdate=!0),ae?he(E.depthTexture,0):ve(E.depthTexture,0);const _e=ie.__webglTexture,J=qe(E),Z=ae?t.TEXTURE_CUBE_MAP_POSITIVE_X+z:t.TEXTURE_2D,le=E.depthTexture.format===mr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===br)ye(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,Z,_e,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,le,Z,_e,0);else if(E.depthTexture.format===mr)ye(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,Z,_e,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,le,Z,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(C){const E=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const ae=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ae){const ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=ae}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let ae=0;ae<6;ae++)xt(E.__webglFramebuffer[ae],C,ae);else C.texture.mipmaps.length>0?xt(E.__webglFramebuffer[0],C,0):xt(E.__webglFramebuffer,C,0);else if(z){E.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[ae]),E.__webglDepthbuffer[ae]===void 0)E.__webglDepthbuffer[ae]=t.createRenderbuffer(),jt(E.__webglDepthbuffer[ae],C,!1);else{const ie=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer[ae];t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,ue)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),jt(E.__webglDepthbuffer,C,!1);else{const ie=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,ue)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ce(C,E,z){const ae=i.get(C);E!==void 0&&He(ae.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),z!==void 0&&bt(C)}function Ge(C){const E=C.texture,z=i.get(C),ae=i.get(E);C.addEventListener("dispose",O),N(C);const ie=C.textures,ue=C.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(ae.__webglTexture===void 0&&(ae.__webglTexture=t.createTexture()),ae.__version=E.version,o.memory.textures++),ue){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let Z=0;Z<E.mipmaps.length;Z++)z.__webglFramebuffer[J][Z]=t.createFramebuffer()}else z.__webglFramebuffer[J]=t.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)z.__webglFramebuffer[J]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(_e)for(let J=0,Z=ie.length;J<Z;J++){const le=i.get(ie[J]);le.__webglTexture===void 0&&(le.__webglTexture=t.createTexture(),o.memory.textures++)}if(C.samples>0&&ye(C)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<ie.length;J++){const Z=ie[J];z.__webglColorRenderbuffer[J]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[J]);const le=s.convert(Z.format,Z.colorSpace),L=s.convert(Z.type),re=A(Z.internalFormat,le,L,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),te=qe(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,te,re,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+J,t.RENDERBUFFER,z.__webglColorRenderbuffer[J])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=t.createRenderbuffer(),jt(z.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ue){n.bindTexture(t.TEXTURE_CUBE_MAP,ae.__webglTexture),Xe(t.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)He(z.__webglFramebuffer[J][Z],C,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else He(z.__webglFramebuffer[J],C,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(E)?_(t.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(_e){for(let J=0,Z=ie.length;J<Z;J++){const le=ie[J],L=i.get(le);let re=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(re,L.__webglTexture),Xe(re,le),He(z.__webglFramebuffer,C,le,t.COLOR_ATTACHMENT0+J,re,0),M(le)&&_(re)}n.unbindTexture()}else{let J=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(J,ae.__webglTexture),Xe(J,E),E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)He(z.__webglFramebuffer[Z],C,E,t.COLOR_ATTACHMENT0,J,Z);else He(z.__webglFramebuffer,C,E,t.COLOR_ATTACHMENT0,J,0);M(E)?_(J):E.mipmaps.length>0&&t.texParameteri(J,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&bt(C)}function k(C){const E=C.textures;for(let z=0,ae=E.length;z<ae;z++){const ie=E[z];if(M(ie)&&ie.mipmapsAutoUpdate===!0){const ue=T(C),_e=i.get(ie).__webglTexture;n.bindTexture(ue,_e),_(ue),n.unbindTexture()}}}const et=[];function Qe(C){if(C.samples>0){if(ye(C)===!1){const E=C.textures,z=C.width,ae=C.height;let ie=t.COLOR_BUFFER_BIT;const ue=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=i.get(C),J=E.length>1;if(J)for(let le=0;le<E.length;le++)n.bindFramebuffer(t.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,_e.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let le=0;le<E.length;le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=t.STENCIL_BUFFER_BIT)),J){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,_e.__webglColorRenderbuffer[le]);const L=i.get(E[le]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,L,0)}t.blitFramebuffer(0,0,z,ae,0,0,z,ae,ie,t.NEAREST),c===!0&&(et.length=0,et.push(t.COLOR_ATTACHMENT0+le),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&et.push(ue),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,et))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),J)for(let le=0;le<E.length;le++){n.bindFramebuffer(t.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.RENDERBUFFER,_e.__webglColorRenderbuffer[le]);const L=i.get(E[le]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,_e.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.TEXTURE_2D,L,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){const E=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function qe(C){return Math.min(r.maxSamples,C.samples)}function ye(C){const E=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ot(C){const E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Oe(C,E){const z=C.colorSpace,ae=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==tc&&z!==dr&&(ct.getTransfer(z)===Mt?(ae!==Ei||ie!==Bn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",z)),E}function G(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=Ie,this.resetTextureUnits=q,this.getTextureUnits=ne,this.setTextureUnits=fe,this.setTexture2D=ve,this.setTexture2DArray=oe,this.setTexture3D=De,this.setTextureCube=he,this.rebindTextures=Ce,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=He,this.useMultisampledRTT=ye,this.dispose=I}function FT(t,e){function n(i,r=dr){let s;const o=ct.getTransfer(r);if(i===Bn)return t.UNSIGNED_BYTE;if(i===yh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===_h)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Fx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Ox)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===kx)return t.BYTE;if(i===Ux)return t.SHORT;if(i===io)return t.UNSIGNED_SHORT;if(i===vh)return t.INT;if(i===Ci)return t.UNSIGNED_INT;if(i===Mi)return t.FLOAT;if(i===Ri)return t.HALF_FLOAT;if(i===zx)return t.ALPHA;if(i===Bx)return t.RGB;if(i===Ei)return t.RGBA;if(i===br)return t.DEPTH_COMPONENT;if(i===mr)return t.DEPTH_STENCIL;if(i===jx)return t.RED;if(i===Sh)return t.RED_INTEGER;if(i===Zr)return t.RG;if(i===Mh)return t.RG_INTEGER;if(i===Eh)return t.RGBA_INTEGER;if(i===Sl||i===Ml||i===El||i===wl)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Sl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===El)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Sl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ml)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===El)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ud||i===Fd||i===Od||i===zd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ud)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Od)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bd||i===jd||i===Hd||i===Gd||i===Vd||i===Jl||i===Wd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Bd||i===jd)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Hd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gd)return s.COMPRESSED_R11_EAC;if(i===Vd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Jl)return s.COMPRESSED_RG11_EAC;if(i===Wd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xd||i===qd||i===$d||i===Yd||i===Kd||i===Qd||i===Zd||i===Jd||i===ef||i===tf||i===nf||i===rf||i===sf||i===af)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$d)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ef)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tf)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nf)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rf)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sf)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===af)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===of||i===lf||i===cf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===of)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uf||i===df||i===ec||i===ff)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===uf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===df)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ec)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ff)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const OT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zT=`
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

}`;class BT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new ev(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Jr({vertexShader:OT,fragmentShader:zT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new $e(new mo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jT extends ns{constructor(e,n){super();const i=this;let r=null,s=1,o=null,l="local-floor",c=1,u=null,h=null,m=null,d=null,p=null,y=null;const w=typeof XRWebGLBinding<"u",v=new BT,f={},g=n.getContextAttributes();let M=null,_=null;const T=[],A=[],x=new dt;let S=null,N=null;const R=new zn;R.viewport=new Ut;const P=new zn;P.viewport=new Ut;const O=[R,P],V=new JS;let D=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ve=T[ee];return ve===void 0&&(ve=new du,T[ee]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ee){let ve=T[ee];return ve===void 0&&(ve=new du,T[ee]=ve),ve.getGripSpace()},this.getHand=function(ee){let ve=T[ee];return ve===void 0&&(ve=new du,T[ee]=ve),ve.getHandSpace()};function B(ee){const ve=A.indexOf(ee.inputSource);if(ve===-1)return;const oe=T[ve];oe!==void 0&&(oe.update(ee.inputSource,ee.frame,u||o),oe.dispatchEvent({type:ee.type,data:ee.inputSource}))}function U(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",H);for(let ee=0;ee<T.length;ee++){const ve=A[ee];ve!==null&&(A[ee]=null,T[ee].disconnect(ve))}D=null,I=null,v.reset();for(const ee in f)delete f[ee];if(e.setRenderTarget(M),p=null,d=null,m=null,r=null,_=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),N!==null){const ee=N.camera;ee.fov=N.fov,ee.zoom=N.zoom,ee.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){l=ee,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ee){u=ee},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return m===null&&w&&(m=new XRWebGLBinding(r,n)),m},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",U),r.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,De=null,he=null;g.depth&&(he=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,oe=g.stencil?mr:br,De=g.stencil?qs:Ci);const ce={colorFormat:n.RGBA8,depthFormat:he,scaleFactor:s};m=this.getBinding(),d=m.createProjectionLayer(ce),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new bi(d.textureWidth,d.textureHeight,{format:Ei,type:Bn,depthTexture:new $s(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,oe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new bi(p.framebufferWidth,p.framebufferHeight,{format:Ei,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(l),Ie.setContext(r),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(ee){for(let ve=0;ve<ee.removed.length;ve++){const oe=ee.removed[ve],De=A.indexOf(oe);De>=0&&(A[De]=null,T[De].disconnect(oe))}for(let ve=0;ve<ee.added.length;ve++){const oe=ee.added[ve];let De=A.indexOf(oe);if(De===-1){for(let ce=0;ce<T.length;ce++)if(ce>=A.length){A.push(oe),De=ce;break}else if(A[ce]===null){A[ce]=oe,De=ce;break}if(De===-1)break}const he=T[De];he&&he.connect(oe)}}function j(ee,ve){ve===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ve.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let ve=ee.near,oe=ee.far;v.texture!==null&&(v.depthNear>0&&(ve=v.depthNear),v.depthFar>0&&(oe=v.depthFar)),V.near=P.near=R.near=ve,V.far=P.far=R.far=oe,(D!==V.near||I!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,I=V.far),V.layers.mask=ee.layers.mask|6,R.layers.mask=V.layers.mask&-5,P.layers.mask=V.layers.mask&-3;const De=ee.parent,he=V.cameras;j(V,De);for(let ce=0;ce<he.length;ce++)j(he[ce],De);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&ee.isPerspectiveCamera&&(N={camera:ee,fov:ee.fov,zoom:ee.zoom}),q(ee,V,De)};function q(ee,ve,oe){oe===null?ee.matrix.copy(ve.matrixWorld):(ee.matrix.copy(oe.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ve.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ve.projectionMatrix),ee.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=rc*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(ee){c=ee,d!==null&&(d.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(V)},this.getCameraTexture=function(ee){return f[ee]};let ne=null;function fe(ee,ve){if(h=ve.getViewerPose(u||o),y=ve,h!==null){const oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let De=!1;oe.length!==V.cameras.length&&(V.cameras.length=0,De=!0);for(let Fe=0;Fe<oe.length;Fe++){const Xe=oe[Fe];let rt=null;if(p!==null)rt=p.getViewport(Xe);else{const se=m.getViewSubImage(d,Xe);rt=se.viewport,Fe===0&&(e.setRenderTargetTextures(_,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(_))}let $=O[Fe];$===void 0&&($=new zn,$.layers.enable(Fe),$.viewport=new Ut,O[Fe]=$),$.matrix.fromArray(Xe.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Xe.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(rt.x,rt.y,rt.width,rt.height),Fe===0&&(V.matrix.copy($.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),De===!0&&V.cameras.push($)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){m=i.getBinding();const Fe=m.getDepthInformation(oe[0]);Fe&&Fe.isValid&&Fe.texture&&v.init(Fe,r.renderState)}if(he&&he.includes("camera-access")&&w){e.state.unbindTexture(),m=i.getBinding();for(let Fe=0;Fe<oe.length;Fe++){const Xe=oe[Fe].camera;if(Xe){let rt=f[Xe];rt||(rt=new ev,f[Xe]=rt);const $=m.getCameraImage(Xe);rt.sourceTexture=$}}}}for(let oe=0;oe<T.length;oe++){const De=A[oe],he=T[oe];De!==null&&he!==void 0&&he.update(De,ve,u||o)}ne&&ne(ee,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),y=null}const Ie=new rv;Ie.setAnimationLoop(fe),this.setAnimationLoop=function(ee){ne=ee},this.dispose=function(){}}}const HT=new Ot,pv=new Ye;pv.set(-1,0,0,0,1,0,0,0,1);function GT(t,e){function n(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,tv(t)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function r(v,f,g,M,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(v,f):f.isMeshLambertMaterial?(s(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(v,f),m(v,f)):f.isMeshPhongMaterial?(s(v,f),h(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(v,f),d(v,f),f.isMeshPhysicalMaterial&&p(v,f,_)):f.isMeshMatcapMaterial?(s(v,f),y(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),w(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(o(v,f),f.isLineDashedMaterial&&l(v,f)):f.isPointsMaterial?c(v,f,g,M):f.isSpriteMaterial?u(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,n(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===In&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,n(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===In&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,n(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,n(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const g=e.get(f),M=g.envMap,_=g.envMapRotation;M&&(v.envMap.value=M,v.envMapRotation.value.setFromMatrix4(HT.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(pv),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,v.aoMapTransform))}function o(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform))}function l(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function c(v,f,g,M){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*g,v.scale.value=M*.5,f.map&&(v.map.value=f.map,n(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function h(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function m(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function d(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function p(v,f,g){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===In&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,f){f.matcap&&(v.matcap.value=f.matcap)}function w(v,f){const g=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function VT(t,e,n,i){let r={},s={};function o(g,M){const _=M.program;i.uniformBlockBinding(g,_,r[g.id])}function l(g,M){let _=r[g.id];_===void 0&&(y(g),_=c(g),r[g.id]=_,g.addEventListener("dispose",v));const T=M.program;i.updateUBOMapping(g,T);const A=e.render.frame;s[g.id]!==A&&(u(g),s[g.id]=A)}function c(g){const M=t.createBuffer(),_=g.__size,T=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,_,T),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function u(g){const M=r[g.id],_=g.uniforms,T=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let A=0,x=_.length;A<x;A++){const S=_[A];if(Array.isArray(S))for(let N=0,R=S.length;N<R;N++)h(S[N],A,N,T);else h(S,A,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(g,M,_,T){if(d(g,M,_,T)===!0){const A=g.__offset,x=g.value;if(Array.isArray(x)){let S=0;for(let N=0;N<x.length;N++){const R=x[N],P=w(R,!0);m(R,g.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else m(x,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,g.__data)}}function m(g,M,_){typeof g=="number"||typeof g=="boolean"?M[_]=g:g.isMatrix3?(M[_]=g.elements[0],M[_+1]=g.elements[1],M[_+2]=g.elements[2],M[_+3]=0,M[_+4]=g.elements[3],M[_+5]=g.elements[4],M[_+6]=g.elements[5],M[_+7]=0,M[_+8]=g.elements[6],M[_+9]=g.elements[7],M[_+10]=g.elements[8],M[_+11]=0):ArrayBuffer.isView(g)?M.set(g.subarray(0,M.length-_),_):g.toArray(M,_)}function d(g,M,_,T){const A=g.value,x=M+"_"+_;if(Array.isArray(A)){T[x]===void 0&&(T[x]=[]);const S=T[x];let N=!1;for(let R=0;R<A.length;R++)p(A[R],S,R)===!0&&(N=!0);return N}return p(A,T,x)}function p(g,M,_){if(M[_]===void 0)return typeof g=="number"||typeof g=="boolean"?M[_]=g:ArrayBuffer.isView(g)?M[_]=g.slice():M[_]=g.clone(),!0;{const T=M[_];if(typeof g=="number"||typeof g=="boolean"){if(T!==g)return M[_]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(T.equals(g)===!1)return T.copy(g),!0}}return!1}function y(g){const M=g.uniforms;let _=0;const T=16;for(let x=0,S=M.length;x<S;x++){const N=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,P=N.length;R<P;R++){const O=N[R],V=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(M[x])||Array.isArray(O.value);let I=_;for(let U=0,H=V.length;U<H;U++){const j=V[U],q=w(j,D),ne=_%T,fe=ne%q.boundary,Ie=ne+fe;_+=fe,Ie!==0&&T-Ie<q.storage&&(_+=T-Ie),U===0&&(I=_),_+=q.storage}const B=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new B((_-I)/Float32Array.BYTES_PER_ELEMENT),O.__offset=I}}const A=_%T;return A>0&&(_+=T-A),g.__size=_,g.__cache={},this}function w(g,M){const _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=16,_.storage=48):g.isMatrix4?(_.boundary=16,_.storage=64):g.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(_.boundary=16,_.storage=g.byteLength):We("WebGLRenderer: Unsupported uniform value type.",g),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function v(g){const M=g.target;M.removeEventListener("dispose",v),t.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(const g in r)t.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:l,dispose:f}}const WT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vi=null;function XT(){return vi===null&&(vi=new US(WT,16,16,Zr,Ri),vi.name="DFG_LUT",vi.minFilter=Rn,vi.magFilter=Rn,vi.wrapS=Vi,vi.wrapT=Vi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}class qT{constructor(e={}){const{canvas:n=oS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Bn}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=o;const w=p,v=new Set([Eh,Mh,Sh]),f=new Set([Bn,Ci,io,qs,yh,_h]),g=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let T=null,A=null;const x=[],S=[];let N=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let P=!1,O=null,V=null,D=null,I=null;this._outputColorSpace=On;let B=0,U=0,H=null,j=-1,q=null;const ne=new Ut,fe=new Ut;let Ie=null;const ee=new lt(0);let ve=0,oe=n.width,De=n.height,he=1,ce=null,ze=null;const Fe=new Ut(0,0,oe,De),Xe=new Ut(0,0,oe,De);let rt=!1;const $=new so,se=new Ch;let pe=!1,je=!1;const He=new Ot,jt=new Y,xt=new Ut,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ce=!1;function Ge(){return H===null?he:1}let k=i;function et(b,F){return n.getContext(b,F)}let Qe,qe,ye,ot,Oe,G,C,E,z,ae,ie,ue,_e,J,Z,le,L,re,te,Me,me,Se,Be;try{const b={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${gh}`),n.addEventListener("webglcontextlost",Re,!1),n.addEventListener("webglcontextrestored",Ke,!1),n.addEventListener("webglcontextcreationerror",Te,!1),k===null){const F="webgl2";if(k=et(F,b),k===null)throw et(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(b){throw n.removeEventListener("webglcontextlost",Re,!1),n.removeEventListener("webglcontextrestored",Ke,!1),n.removeEventListener("webglcontextcreationerror",Te,!1),yt("WebGLRenderer: "+b.message),b}function Ze(){Qe=new Kw(k),Qe.init(),me=new FT(k,Qe),qe=new zw(k,Qe,e,me),ye=new kT(k,Qe),qe.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),V=k.createFramebuffer(),D=k.createFramebuffer(),I=k.createFramebuffer(),ot=new Jw(k),Oe=new ST,G=new UT(k,Qe,ye,Oe,qe,me,ot),C=new Yw(R),E=new tM(k),Se=new Fw(k,E),z=new Qw(k,E,ot,Se),ae=new t2(k,z,E,Se,ot),re=new e2(k,qe,G),Z=new Bw(Oe),ie=new _T(R,C,Qe,qe,Se,Z),ue=new GT(R,Oe),_e=new ET,J=new RT(Qe),L=new Uw(R,C,ye,ae,y,c),le=new DT(R,ae,qe),Be=new VT(k,ot,qe,ye),te=new Ow(k,Qe,ot),Me=new Zw(k,Qe,ot),ot.programs=ie.programs,R.capabilities=qe,R.extensions=Qe,R.properties=Oe,R.renderLists=_e,R.shadowMap=le,R.state=ye,R.info=ot}w!==Bn&&(N=new i2(w,n.width,n.height,l,r,s));const ge=new jT(R,k);this.xr=ge,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const b=Qe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Qe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(b){b!==void 0&&(he=b,this.setSize(oe,De,!1))},this.getSize=function(b){return b.set(oe,De)},this.setSize=function(b,F,Q=!0){if(ge.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=b,De=F,n.width=Math.floor(b*he),n.height=Math.floor(F*he),Q===!0&&(n.style.width=b+"px",n.style.height=F+"px"),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(oe*he,De*he).floor()},this.setDrawingBufferSize=function(b,F,Q){oe=b,De=F,he=Q,n.width=Math.floor(b*Q),n.height=Math.floor(F*Q),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(w===Bn){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ne)},this.getViewport=function(b){return b.copy(Fe)},this.setViewport=function(b,F,Q,W){b.isVector4?Fe.set(b.x,b.y,b.z,b.w):Fe.set(b,F,Q,W),ye.viewport(ne.copy(Fe).multiplyScalar(Ge()).round())},this.getScissor=function(b){return b.copy(Xe)},this.setScissor=function(b,F,Q,W){b.isVector4?Xe.set(b.x,b.y,b.z,b.w):Xe.set(b,F,Q,W),ye.scissor(fe.copy(Xe).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(b){ye.setScissorTest(rt=b)},this.setOpaqueSort=function(b){ce=b},this.setTransparentSort=function(b){ze=b},this.getClearColor=function(b){return b.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,Q=!0){let W=0;if(b){let X=!1;if(H!==null){const we=H.texture.format;X=v.has(we)}if(X){const we=H.texture.type,Le=f.has(we),Ee=L.getClearColor(),de=L.getClearAlpha(),Pe=Ee.r,Ve=Ee.g,Je=Ee.b;Le?(g[0]=Pe,g[1]=Ve,g[2]=Je,g[3]=de,k.clearBufferuiv(k.COLOR,0,g)):(M[0]=Pe,M[1]=Ve,M[2]=Je,M[3]=de,k.clearBufferiv(k.COLOR,0,M))}else W|=k.COLOR_BUFFER_BIT}F&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Re,!1),n.removeEventListener("webglcontextrestored",Ke,!1),n.removeEventListener("webglcontextcreationerror",Te,!1),L.dispose(),_e.dispose(),J.dispose(),G.dispose(),Oe.dispose(),C.dispose(),ae.dispose(),z.dispose(),Se.dispose(),Be.dispose(),ie.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",ta),ge.removeEventListener("sessionend",na),tt.stop()};function Re(b){b.preventDefault(),im("WebGLRenderer: Context Lost."),P=!0}function Ke(){im("WebGLRenderer: Context Restored."),P=!1;const b=ot.autoReset,F=le.enabled,Q=le.autoUpdate,W=le.needsUpdate,X=le.type;Ze(),ot.autoReset=b,le.enabled=F,le.autoUpdate=Q,le.needsUpdate=W,le.type=X}function Te(b){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ft(b){const F=b.target;F.removeEventListener("dispose",ft),Ht(F)}function Ht(b){an(b),Oe.remove(b)}function an(b){const F=Oe.get(b).programs;F!==void 0&&(F.forEach(function(Q){ie.releaseProgram(Q)}),b.isShaderMaterial&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,Q,W,X,we){F===null&&(F=bt);const Le=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ee=yo(b,F,Q,W,X);ye.setMaterial(W,Le);let de=Q.index,Pe=1;if(W.wireframe===!0){if(de=z.getWireframeAttribute(Q),de===void 0)return;Pe=2}const Ve=Q.drawRange,Je=Q.attributes.position;let ke=Ve.start*Pe,st=(Ve.start+Ve.count)*Pe;we!==null&&(ke=Math.max(ke,we.start*Pe),st=Math.min(st,(we.start+we.count)*Pe)),de!==null?(ke=Math.max(ke,0),st=Math.min(st,de.count)):Je!=null&&(ke=Math.max(ke,0),st=Math.min(st,Je.count));const It=st-ke;if(It<0||It===1/0)return;Se.setup(X,W,Ee,Q,de);let _t,vt=te;if(de!==null&&(_t=E.get(de),vt=Me,vt.setIndex(_t)),X.isMesh)W.wireframe===!0?(ye.setLineWidth(W.wireframeLinewidth*Ge()),vt.setMode(k.LINES)):vt.setMode(k.TRIANGLES);else if(X.isLine){let Vt=W.linewidth;Vt===void 0&&(Vt=1),ye.setLineWidth(Vt*Ge()),X.isLineSegments?vt.setMode(k.LINES):X.isLineLoop?vt.setMode(k.LINE_LOOP):vt.setMode(k.LINE_STRIP)}else X.isPoints?vt.setMode(k.POINTS):X.isSprite&&vt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))vt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Vt=X._multiDrawStarts,Ae=X._multiDrawCounts,on=X._multiDrawCount,pt=de?E.get(de).bytesPerElement:1,Li=Oe.get(W).currentProgram.getUniforms();for(let qt=0;qt<on;qt++)Li.setValue(k,"_gl_DrawID",qt),vt.render(Vt[qt]/pt,Ae[qt])}else if(X.isInstancedMesh)vt.renderInstances(ke,It,X.count);else if(Q.isInstancedBufferGeometry){const Vt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ae=Math.min(Q.instanceCount,Vt);vt.renderInstances(ke,It,Ae)}else vt.render(ke,It)};function Pi(b,F,Q,W){O!==null&&b.isNodeMaterial&&O.setObject(W,b),pe===!0&&Z.setState(b,Q,!1),b.transparent===!0&&b.side===ji&&b.forceSinglePass===!1?(b.side=In,b.needsUpdate=!0,Dn(b,F,W),b.side=Qr,b.needsUpdate=!0,Dn(b,F,W),b.side=ji):Dn(b,F,W)}this.compile=function(b,F,Q=null){Q===null&&(Q=b),O!==null&&O.renderStart(b,F,Q),A=J.get(Q),A.init(F),S.push(A),Q.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),b!==Q&&b.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),je=this.localClippingEnabled,pe=Z.init(this.clippingPlanes,je),pe===!0&&Z.setGlobalState(this.clippingPlanes,F),O!==null&&le.render(A.state.shadowsArray,Q,F);const W=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const we=X.material;if(we)if(Array.isArray(we))for(let Le=0;Le<we.length;Le++){const Ee=we[Le];Pi(Ee,Q,F,X),W.add(Ee)}else Pi(we,Q,F,X),W.add(we)}),A=S.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(b,F,Q=null){const W=this.compile(b,F,Q);return new Promise(X=>{function we(){if(W.forEach(function(Le){const de=Oe.get(Le).currentProgram;(de===void 0||de.isReady())&&W.delete(Le)}),W.size===0){X(b);return}setTimeout(we,10)}Qe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Ji=null;function xo(b){Ji&&Ji(b)}function ta(){tt.stop()}function na(){tt.start()}const tt=new rv;tt.setAnimationLoop(xo),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(b){Ji=b,ge.setAnimationLoop(b),b===null?tt.stop():tt.start()},ge.addEventListener("sessionstart",ta),ge.addEventListener("sessionend",na),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(b,F);const Q=ge.enabled===!0&&ge.isPresenting===!0,W=N!==null&&(H===null||Q)&&N.begin(R,H);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(F),F=ge.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,F,H),A=J.get(b,S.length),A.init(F),A.state.textureUnits=G.getTextureUnits(),S.push(A),He.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?se.setFromArrayCamera(F):$.setFromProjectionMatrix(He,fi,F.reversedDepth),je=this.localClippingEnabled,pe=Z.init(this.clippingPlanes,je),T=_e.get(b,x.length),T.init(),x.push(T),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){const Le=R.xr.getDepthSensingMesh();Le!==null&&St(Le,F,-1/0,R.sortObjects)}St(b,F,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(A.state.lightsArray),R.sortObjects===!0&&T.sort(ce,ze),Ce=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Ce&&L.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),pe===!0&&Z.beginShadows();const X=A.state.shadowsArray;if(le.render(X,b,F),pe===!0&&Z.endShadows(),(W&&N.hasRenderPass())===!1){const Le=T.opaque,Ee=T.transmissive;if(A.setupLights(),F.isArrayCamera){const de=F.cameras;if(Ee.length>0)for(let Pe=0,Ve=de.length;Pe<Ve;Pe++){const Je=de[Pe];Xn(Le,Ee,b,Je)}Ce&&L.render(b);for(let Pe=0,Ve=de.length;Pe<Ve;Pe++){const Je=de[Pe];_n(T,b,Je,Je.viewport)}}else Ee.length>0&&Xn(Le,Ee,b,F),Ce&&L.render(b),_n(T,b,F)}H!==null&&U===0&&(G.updateMultisampleRenderTarget(H),G.updateRenderTargetMipmap(H)),W&&N.end(R),b.isScene===!0&&b.onAfterRender(R,b,F),Se.resetDefaultState(),j=-1,q=null,S.pop(),S.length>0?(A=S[S.length-1],G.setTextureUnits(A.state.textureUnits),pe===!0&&Z.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,O!==null&&O.renderEnd()};function St(b,F,Q,W){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){const Le=F.isArrayCamera?se:$;if(!b.frustumCulled||b.intersectsFrustum(Le)){W&&xt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(He);const Ee=ae.update(b),de=b.material;de.visible&&T.push(b,Ee,de,Q,xt.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){const Le=F.isArrayCamera?se:$;if(!b.frustumCulled||b.intersectsFrustum(Le)){const Ee=ae.update(b),de=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),xt.copy(b.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),xt.copy(Ee.boundingSphere.center)),xt.applyMatrix4(b.matrixWorld).applyMatrix4(He)),Array.isArray(de)){const Pe=Ee.groups;for(let Ve=0,Je=Pe.length;Ve<Je;Ve++){const ke=Pe[Ve],st=de[ke.materialIndex];st&&st.visible&&T.push(b,Ee,st,Q,xt.z,ke,F)}}else de.visible&&T.push(b,Ee,de,Q,xt.z,null,F)}}}const we=b.children;for(let Le=0,Ee=we.length;Le<Ee;Le++)St(we[Le],F,Q,W)}function _n(b,F,Q,W){const{opaque:X,transmissive:we,transparent:Le}=b;A.setupLightsView(Q),pe===!0&&Z.setGlobalState(R.clippingPlanes,Q),W&&ye.viewport(ne.copy(W)),X.length>0&&nt(X,F,Q),we.length>0&&nt(we,F,Q),Le.length>0&&nt(Le,F,Q),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Xn(b,F,Q,W){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[W.id]===void 0){const ke=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[W.id]=new bi(1,1,{generateMipmaps:!0,type:ke?Ri:Bn,minFilter:pr,samples:Math.max(4,qe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const we=A.state.transmissionRenderTarget[W.id],Le=W.viewport||ne;we.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);const Ee=R.getRenderTarget(),de=R.getActiveCubeFace(),Pe=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(ee),ve=R.getClearAlpha(),ve<1&&R.setClearColor(16777215,.5),R.clear(),Ce&&L.render(Q);const Ve=R.toneMapping;R.toneMapping=Xi;const Je=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),A.setupLightsView(W),pe===!0&&Z.setGlobalState(R.clippingPlanes,W),nt(b,Q,W),G.updateMultisampleRenderTarget(we),G.updateRenderTargetMipmap(we),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let st=0,It=F.length;st<It;st++){const _t=F[st],{object:vt,geometry:Vt,material:Ae,group:on}=_t;if(Ae.side===ji&&vt.layers.test(W.layers)){const pt=Ae.side;Ae.side=In,Ae.needsUpdate=!0,ia(vt,Q,W,Vt,Ae,on),Ae.side=pt,Ae.needsUpdate=!0,ke=!0}}ke===!0&&(G.updateMultisampleRenderTarget(we),G.updateRenderTargetMipmap(we))}R.setRenderTarget(Ee,de,Pe),R.setClearColor(ee,ve),Je!==void 0&&(W.viewport=Je),R.toneMapping=Ve}function nt(b,F,Q){const W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,we=b.length;X<we;X++){const Le=b[X],{object:Ee,geometry:de,group:Pe}=Le;let Ve=Le.material;Ve.allowOverride===!0&&W!==null&&(Ve=W),Ee.layers.test(Q.layers)&&ia(Ee,F,Q,de,Ve,Pe)}}function ia(b,F,Q,W,X,we){O!==null&&X.isNodeMaterial&&O.setObject(b,X),b.onBeforeRender(R,F,Q,W,X,we),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(R,F,Q,W,b,we),X.transparent===!0&&X.side===ji&&X.forceSinglePass===!1?(X.side=In,X.needsUpdate=!0,R.renderBufferDirect(Q,F,W,X,b,we),X.side=Qr,X.needsUpdate=!0,R.renderBufferDirect(Q,F,W,X,b,we),X.side=ji):R.renderBufferDirect(Q,F,W,X,b,we),b.onAfterRender(R,F,Q,W,X,we)}function ti(b){let F=0;for(const Q of b)Q.texture!==null&&F++;return F}function Dn(b,F,Q){F.isScene!==!0&&(F=bt);const W=Oe.get(b),X=A.state.lights,we=A.state.shadowsArray,Le=X.state.version,Ee=ie.getParameters(b,X.state,we,F,Q,A.state.lightProbeGridArray),de=ie.getProgramCacheKey(Ee);let Pe=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;const Ve=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=C.get(b.envMap||W.environment,Ve),W.envMapRotation=W.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Pe===void 0&&(b.addEventListener("dispose",ft),Pe=new Map,W.programs=Pe,W.programVariants=new Map);let Je=Pe.get(de);if(Je!==void 0){if(W.currentProgram===Je&&W.lightsStateVersion===Le)return sa(b,Ee),Je}else Ee.uniforms=ie.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,Q,Ee),b.onBeforeCompile(Ee,R),Je=ie.acquireProgram(Ee,de),Pe.set(de,Je),W.uniforms=Ee.uniforms;const ke=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=Z.uniform),sa(b,Ee),W.needsLights=aa(b),W.lightsStateVersion=Le,W.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.sunLights.value=X.state.sun,ke.sunLightShadows.value=X.state.sunShadow,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.sunShadowMatrix.value=X.state.sunShadowMatrix,ke.sunShadowCascade.value=X.state.sunShadowCascade,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=ti(A.state.lightProbeGridArray),W.currentProgram=Je,W.uniformsList=null,Je}function ra(b,F,Q,W,X){const we=Oe.get(b),Le=we.currentProgram.id+","+W+","+X;let Ee=we.programVariants.get(Le);return Ee===void 0?(Ee=Dn(b,F,Q),we.programVariants.set(Le,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=W,we.toneMapping=X),Ee}function vo(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=bl.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function sa(b,F){const Q=Oe.get(b);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function yo(b,F,Q,W,X){F.isScene!==!0&&(F=bt),G.resetTextureUnits();const we=F.fog,Le=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,Ee=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ct.workingColorSpace,de=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Pe=C.get(W.envMap||Le,de),Ve=W.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Je=!!Q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ke=!!Q.morphAttributes.position,st=!!Q.morphAttributes.normal,It=!!Q.morphAttributes.color;let _t=Xi;W.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(_t=R.toneMapping);const vt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Vt=vt!==void 0?vt.length:0,Ae=Oe.get(W),on=A.state.lights;if(pe===!0&&(je===!0||b!==q)){const Dt=b===q&&W.id===j;Z.setState(W,b,Dt)}let pt=!1,Li=!1;W.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==on.state.version||X.isBatchedMesh&&Ae.batching===!1||!X.isBatchedMesh&&Ae.batching===!0||X.isBatchedMesh&&Ae.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ae.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ae.instancing===!1||!X.isInstancedMesh&&Ae.instancing===!0||X.isSkinnedMesh&&Ae.skinning===!1||!X.isSkinnedMesh&&Ae.skinning===!0||X.isInstancedMesh&&Ae.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ae.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ae.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ae.instancingMorph===!1&&X.morphTexture!==null||Ae.envMap!==Pe||W.fog===!0&&Ae.fog!==we||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Z.numPlanes||Ae.numIntersection!==Z.numIntersection)||Ae.vertexAlphas!==Ve||Ae.vertexTangents!==Je||Ae.morphTargets!==ke||Ae.morphNormals!==st||Ae.morphColors!==It||Ae.morphTargetsCount!==Vt||Ae.numLightProbeGrids!==ti(A.state.lightProbeGridArray)?pt=!0:(Ae.outputColorSpace!==Ee||Ae.toneMapping!==_t)&&(Li=!0):(pt=!0,Ae.__version=W.version);let qt=Ae.currentProgram;(pt===!0||Li===!0)&&(qt=Li===!0?ra(W,F,X,Ee,_t):Dn(W,F,X),O&&W.isNodeMaterial&&O.onUpdateProgram(W,qt,Ae));let Pr=!1,ni=!1,Lr=!1;const mt=qt.getUniforms(),ln=Ae.uniforms;if(ye.useProgram(qt.program)&&(Pr=!0,ni=!0,Lr=!0),W.id!==j&&(j=W.id,ni=!0),Pr||q!==b){ye.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),mt.setValue(k,"projectionMatrix",b.projectionMatrix),mt.setValue(k,"viewMatrix",b.matrixWorldInverse);const Jt=mt.map.cameraPosition;Jt!==void 0&&Jt.setValue(k,jt.setFromMatrixPosition(b.matrixWorld)),qe.logarithmicDepthBuffer&&mt.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&mt.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),q!==b&&(q=b,ni=!0,Lr=!0)}if(Ae.needsLights&&(on.state.sunShadowMap.length>0&&mt.setValue(k,"sunShadowMap",on.state.sunShadowMap,G),on.state.directionalShadowMap.length>0&&mt.setValue(k,"directionalShadowMap",on.state.directionalShadowMap,G),on.state.spotShadowMap.length>0&&mt.setValue(k,"spotShadowMap",on.state.spotShadowMap,G),on.state.pointShadowMap.length>0&&mt.setValue(k,"pointShadowMap",on.state.pointShadowMap,G)),X.isSkinnedMesh){mt.setOptional(k,X,"bindMatrix"),mt.setOptional(k,X,"bindMatrixInverse");const Dt=X.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),mt.setValue(k,"boneTexture",Dt.boneTexture,G))}X.isBatchedMesh&&(mt.setOptional(k,X,"batchingTexture"),mt.setValue(k,"batchingTexture",X._matricesTexture,G),mt.setOptional(k,X,"batchingIdTexture"),mt.setValue(k,"batchingIdTexture",X._indirectTexture,G),mt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&mt.setValue(k,"batchingColorTexture",X._colorsTexture,G));const ii=Q.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&re.update(X,Q,qt),(ni||Ae.receiveShadow!==X.receiveShadow)&&(Ae.receiveShadow=X.receiveShadow,mt.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(ln.envMapIntensity.value=F.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=XT()),ni){if(mt.setValue(k,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&_o(ln,Lr),we&&W.fog===!0&&ue.refreshFogUniforms(ln,we),ue.refreshMaterialUniforms(ln,W,he,De,A.state.transmissionRenderTarget[b.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){const Dt=_;let Jt=0;for(const Ii of A.state.lightProbeGridArray)Ii.texture!==null&&(Dt.textures[Jt]=Ii.texture,Dt.min[Jt]=Ii.boundingBox.min,Dt.max[Jt]=Ii.boundingBox.max,Dt.resolution[Jt]=Ii.resolution,Jt++);for(const Ii in Dt)Dt[Ii].length=Jt;ln.probesSH.value=Dt.textures,ln.probesMin.value=Dt.min,ln.probesMax.value=Dt.max,ln.probesResolution.value=Dt.resolution}bl.upload(k,vo(Ae),ln,G)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(bl.upload(k,vo(Ae),ln,G),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&mt.setValue(k,"center",X.center),mt.setValue(k,"modelViewMatrix",X.modelViewMatrix),mt.setValue(k,"normalMatrix",X.normalMatrix),mt.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const Dt=W.uniformsGroups;for(let Jt=0,Ii=Dt.length;Jt<Ii;Jt++){const Fh=Dt[Jt];Be.update(Fh,qt),Be.bind(Fh,qt)}}return qt}function _o(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function aa(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(b,F,Q){const W=Oe.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Oe.get(b.texture).__webglTexture=F,Oe.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){const Q=Oe.get(b);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,Q=0){H=b,B=F,U=Q;let W=null,X=!1,we=!1;if(b){const Ee=Oe.get(b);if(Ee.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(k.FRAMEBUFFER,Ee.__webglFramebuffer),ne.copy(b.viewport),fe.copy(b.scissor),Ie=b.scissorTest,ye.viewport(ne),ye.scissor(fe),ye.setScissorTest(Ie),j=-1;return}else if(Ee.__webglFramebuffer===void 0)G.setupRenderTarget(b);else if(Ee.__hasExternalTextures)G.rebindTextures(b,Oe.get(b.texture).__webglTexture,Oe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ve=b.depthTexture;if(Ee.__boundDepthTexture!==Ve){if(Ve!==null&&Oe.has(Ve)&&(b.width!==Ve.image.width||b.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(b)}}const de=b.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(we=!0);const Pe=Oe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Pe[F])?W=Pe[F][Q]:W=Pe[F],X=!0):b.samples>0&&G.useMultisampledRTT(b)===!1?W=Oe.get(b).__webglMultisampledFramebuffer:Array.isArray(Pe)?W=Pe[Q]:W=Pe,ne.copy(b.viewport),fe.copy(b.scissor),Ie=b.scissorTest}else ne.copy(Fe).multiplyScalar(he).floor(),fe.copy(Xe).multiplyScalar(he).floor(),Ie=rt;if(Q!==0&&(W=V),ye.bindFramebuffer(k.FRAMEBUFFER,W)&&ye.drawBuffers(b,W),ye.viewport(ne),ye.scissor(fe),ye.setScissorTest(Ie),X){const Ee=Oe.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,Q)}else if(we){const Ee=F;for(let de=0;de<b.textures.length;de++){const Pe=Oe.get(b.textures[de]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+de,Pe.__webglTexture,Q,Ee)}}else if(b!==null&&Q!==0){const Ee=Oe.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ee.__webglTexture,Q)}j=-1};function is(b){const F=Oe.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=qe.textureFormatReadable(b.format),F.__typeReadable=qe.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,Q,W,X,we,Le,Ee=0){if(!(b&&b.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=Oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(de=de[Le],Array.isArray(de)&&(de=de[0])),de){ye.bindFramebuffer(k.FRAMEBUFFER,de);try{const Pe=b.textures[Ee],Ve=Pe.format,Je=Pe.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee);const ke=is(Pe);if(ke.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-W&&Q>=0&&Q<=b.height-X&&k.readPixels(F,Q,W,X,me.convert(Ve),me.convert(Je),we)}finally{const Pe=H!==null?Oe.get(H).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,F,Q,W,X,we,Le,Ee=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=Oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(de=de[Le],Array.isArray(de)&&(de=de[0])),de)if(F>=0&&F<=b.width-W&&Q>=0&&Q<=b.height-X){ye.bindFramebuffer(k.FRAMEBUFFER,de);const Pe=b.textures[Ee],Ve=Pe.format,Je=Pe.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee);const ke=is(Pe);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,st),k.bufferData(k.PIXEL_PACK_BUFFER,we.byteLength,k.STREAM_READ),k.readPixels(F,Q,W,X,me.convert(Ve),me.convert(Je),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const It=H!==null?Oe.get(H).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,It);const _t=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await lS(k,_t,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,st),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,we),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(st),k.deleteSync(_t),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,Q=0){const W=Math.pow(2,-Q),X=Math.floor(b.image.width*W),we=Math.floor(b.image.height*W),Le=F!==null?F.x:0,Ee=F!==null?F.y:0;G.setTexture2D(b,0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,Le,Ee,X,we),ye.unbindTexture()},this.copyTextureToTexture=function(b,F,Q=null,W=null,X=0,we=0){let Le,Ee,de,Pe,Ve,Je,ke,st,It;const _t=b.isCompressedTexture?b.mipmaps[we]:b.image;if(Q!==null)Le=Q.max.x-Q.min.x,Ee=Q.max.y-Q.min.y,de=Q.isBox3?Q.max.z-Q.min.z:1,Pe=Q.min.x,Ve=Q.min.y,Je=Q.isBox3?Q.min.z:0;else{const mt=Math.pow(2,-X);Le=Math.floor(_t.width*mt),Ee=Math.floor(_t.height*mt),b.isDataArrayTexture?de=_t.depth:b.isData3DTexture?de=Math.floor(_t.depth*mt):de=1,Pe=0,Ve=0,Je=0}W!==null?(ke=W.x,st=W.y,It=W.z):(ke=0,st=0,It=0);const vt=me.convert(F.format),Vt=me.convert(F.type);let Ae;F.isData3DTexture?(G.setTexture3D(F,0),Ae=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(G.setTexture2DArray(F,0),Ae=k.TEXTURE_2D_ARRAY):(G.setTexture2D(F,0),Ae=k.TEXTURE_2D),ye.activeTexture(k.TEXTURE0),ye.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),ye.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ye.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);const on=ye.getParameter(k.UNPACK_ROW_LENGTH),pt=ye.getParameter(k.UNPACK_IMAGE_HEIGHT),Li=ye.getParameter(k.UNPACK_SKIP_PIXELS),qt=ye.getParameter(k.UNPACK_SKIP_ROWS),Pr=ye.getParameter(k.UNPACK_SKIP_IMAGES);ye.pixelStorei(k.UNPACK_ROW_LENGTH,_t.width),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_t.height),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,Pe),ye.pixelStorei(k.UNPACK_SKIP_ROWS,Ve),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,Je);const ni=b.isDataArrayTexture||b.isData3DTexture,Lr=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const mt=Oe.get(b),ln=Oe.get(F),ii=Oe.get(mt.__renderTarget),Dt=Oe.get(ln.__renderTarget);ye.bindFramebuffer(k.READ_FRAMEBUFFER,ii.__webglFramebuffer),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Jt=0;Jt<de;Jt++)ni&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.get(b).__webglTexture,X,Je+Jt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.get(F).__webglTexture,we,It+Jt)),k.blitFramebuffer(Pe,Ve,Pe+Le,Ve+Ee,ke,st,ke+Le,st+Ee,k.DEPTH_BUFFER_BIT,k.NEAREST);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||Oe.has(b)){const mt=Oe.get(b),ln=Oe.get(F);ye.bindFramebuffer(k.READ_FRAMEBUFFER,D),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,I);for(let ii=0;ii<de;ii++)ni?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,mt.__webglTexture,X,Je+ii):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mt.__webglTexture,X),Lr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ln.__webglTexture,we,It+ii):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ln.__webglTexture,we),X!==0?k.blitFramebuffer(Pe,Ve,Pe+Le,Ve+Ee,ke,st,ke+Le,st+Ee,k.COLOR_BUFFER_BIT,k.NEAREST):Lr?k.copyTexSubImage3D(Ae,we,ke,st,It+ii,Pe,Ve,Le,Ee):k.copyTexSubImage2D(Ae,we,ke,st,Pe,Ve,Le,Ee);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Lr?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(Ae,we,ke,st,It,Le,Ee,de,vt,Vt,_t.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Ae,we,ke,st,It,Le,Ee,de,vt,_t.data):k.texSubImage3D(Ae,we,ke,st,It,Le,Ee,de,vt,Vt,_t):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,we,ke,st,Le,Ee,vt,Vt,_t.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,we,ke,st,_t.width,_t.height,vt,_t.data):k.texSubImage2D(k.TEXTURE_2D,we,ke,st,Le,Ee,vt,Vt,_t);ye.pixelStorei(k.UNPACK_ROW_LENGTH,on),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pt),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,Li),ye.pixelStorei(k.UNPACK_SKIP_ROWS,qt),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,Pr),we===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Ae),ye.unbindTexture()},this.initRenderTarget=function(b){Oe.get(b).__webglFramebuffer===void 0&&G.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?G.setTextureCube(b,0):b.isData3DTexture?G.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?G.setTexture2DArray(b,0):G.setTexture2D(b,0),ye.unbindTexture()},this.resetState=function(){B=0,U=0,H=null,ye.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),n.unpackColorSpace=ct._getUnpackColorSpace()}}const Lh=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),Pt=(t,e,n)=>t+(e-t)*Lh(n),tn=(t,e,n)=>{const i=Lh((n-t)/Math.max(1e-4,e-t));return i*i*(3-2*i)},$T=[{label:"01 • GA 15M",color:"#0284c7",accent:"#bae6fd"},{label:"02 • ALGO & DS",color:"#7c3aed",accent:"#ddd6fe"},{label:"03 • OS & DBMS",color:"#059669",accent:"#a7f3d0"},{label:"04 • CN & COA",color:"#d97706",accent:"#fde68a"},{label:"05 • ML & MATH",color:"#dc2626",accent:"#fecaca"}],Xm=[{id:0,tag:"01 • Captain POV & Anchor",title:"Man's Perspective: Big Container Ship Drops Anchor at Sea",desc:"Standing on the forward deck of the flagship container vessel, watch from your perspective as the ship slows and drops its heavy steel anchor into the 4D ocean.",icon:X_},{id:1,tag:"02 • Feeder Boat Transfer",title:"Small Feeder Boat Pulls Alongside — Loading Container",desc:"A nimble feeder boat arrives beside the anchored container ship while the deck crane hoists calibrated GATE cargo cleanly onto the small boat.",icon:g1},{id:2,tag:"03 • Port Docking",title:"Slowly Docking at the Illuminated IITM Port Terminal",desc:"The vessel glides smoothly into the concrete berth alongside the towering gantry crane and waiting 5-car freight train.",icon:e1},{id:3,tag:"04 • 5-Container Train Load",title:"Gantry Crane Loads 5 Containers One-by-One Onto Train",desc:"Watch as the automated crane lifts 5 distinct syllabus & paper containers one by one and locks each onto 5 separate freight train cars.",icon:f1},{id:4,tag:"05 • Train Departure",title:"All 5 Cars Filled — Express Train Surges Forward",desc:"With all 5 containers secured, the locomotive powers up its headlight and drives forward down the railway straight into your GATE 2027 Exam Center.",icon:M1}];function YT(t,e,n){const i=document.createElement("canvas");i.width=512,i.height=256;const r=i.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,256);for(let o=0;o<512;o+=24)r.fillStyle="rgba(0,0,0,0.18)",r.fillRect(o,0,10,256),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(o+10,0,5,256);r.strokeStyle="rgba(255,255,255,0.35)",r.lineWidth=10,r.strokeRect(6,6,500,244),r.fillStyle="rgba(15, 23, 42, 0.78)",r.fillRect(46,76,420,104),r.strokeStyle=n,r.lineWidth=3,r.strokeRect(46,76,420,104),r.fillStyle="#f8fafc",r.font="bold 36px Inter, system-ui, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(t,256,120),r.fillStyle=n,r.font="600 18px ui-monospace, monospace",r.fillText("GATE 2027 • VERIFIED CARGO",256,158);const s=new OS(i);return s.colorSpace=On,s}function KT(){const t=new bn,e=new wt({color:1976635,roughness:.7}),n=new wt({color:16347926,roughness:.5}),i=new wt({color:15843965,roughness:.6}),r=new wt({color:16436245,roughness:.3,metalness:.2}),s=new $e(new Tt(.9,1.3,.45),e);s.position.y=.65,s.castShadow=!0,t.add(s);const o=new $e(new Tt(1.05,1.25,.55),n);o.position.y=1.9,o.castShadow=!0,t.add(o);const l=new $e(new ac(.36,16,16),i);l.position.y=2.85,l.castShadow=!0,t.add(l);const c=new $e(new ac(.4,16,12,0,Math.PI*2,0,Math.PI*.55),r);return c.position.y=2.92,c.castShadow=!0,t.add(c),t}function QT({activeField:t="CS",fieldName:e="Computer Science & IT",health:n,onStartExam:i,onScrollToHub:r}){var M;const s=K.useRef(null),o=K.useRef(null),l=K.useRef(0),c=K.useRef(0),u=K.useRef({x:0,y:0}),[h,m]=K.useState(0),[d,p]=K.useState({x:0,y:0});K.useEffect(()=>{const _=()=>{const T=s.current;if(!T)return;const A=T.getBoundingClientRect(),x=Math.max(300,T.offsetHeight-window.innerHeight*.92),S=Lh(-A.top/x);l.current=S};return _(),window.addEventListener("scroll",_,{passive:!0}),window.addEventListener("resize",_),()=>{window.removeEventListener("scroll",_),window.removeEventListener("resize",_)}},[]),K.useEffect(()=>{const _=o.current;if(!_)return;const T=new qT({antialias:!0,powerPreference:"high-performance"});T.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),T.shadowMap.enabled=!0,T.shadowMap.type=wx,T.toneMapping=xh,T.toneMappingExposure=1.12,T.domElement.style.width="100%",T.domElement.style.height="100%",T.domElement.style.display="block",_.innerHTML="",_.appendChild(T.domElement);const A=new AS;A.background=new lt(398118),A.fog=new bh(663096,.0052);const x=new zn(54,16/9,.5,650),S=new XS(9684477,988970,.85);A.add(S);const N=new ZS(16773590,2.2);N.position.set(55,78,42),N.castShadow=!0,N.shadow.mapSize.set(2048,2048),N.shadow.camera.near=10,N.shadow.camera.far=260;const R=110;N.shadow.camera.left=-R,N.shadow.camera.right=R,N.shadow.camera.top=R,N.shadow.camera.bottom=-R,A.add(N);const P=new KS(3718648,0,140);P.position.set(42,32,6),A.add(P);const O=new mo(520,360,96,72);O.rotateX(-Math.PI/2);const V=O.attributes.position,D=new Float32Array(V.count);for(let tt=0;tt<V.count;tt++)D[tt]=V.getY(tt);const I=new wt({color:741250,roughness:.18,metalness:.55,flatShading:!1}),B=new $e(O,I);B.position.set(-40,0,0),B.receiveShadow=!0,A.add(B);const U=new bn;A.add(U);const H=new wt({color:3359061,roughness:.85,metalness:.1}),j=new wt({color:1976635,roughness:.45,metalness:.75}),q=new $e(new Tt(260,6,76),H);q.position.set(135,1.2,16),q.receiveShadow=!0,U.add(q);for(let tt=15;tt<=245;tt+=28){const St=new $e(new $n(1.1,1.1,10,12),j);St.position.set(tt,-3,-20),U.add(St);const _n=new $e(new $n(.6,.75,1.4,12),new wt({color:16436245,roughness:.4}));_n.position.set(tt,4.8,-18),U.add(_n)}const ne=new wt({color:9741240,metalness:.9,roughness:.25});for(const tt of[23.8,28.2]){const St=new $e(new Tt(255,.45,.35),ne);St.position.set(135,4.5,tt),U.add(St)}const fe=new wt({color:2696484,roughness:.9});for(let tt=12;tt<=255;tt+=3.2){const St=new $e(new Tt(.9,.3,6.2),fe);St.position.set(tt,4.3,26),U.add(St)}const Ie=new bn;Ie.position.set(228,4.2,26);const ee=new wt({color:5195493,emissive:3223169,emissiveIntensity:.7,roughness:.3}),ve=new $e(new Tt(3,22,3),ee);ve.position.set(0,11,-11);const oe=ve.clone();oe.position.set(0,11,11);const De=new $e(new Tt(3.6,3.6,26),ee);De.position.set(0,22,0),Ie.add(ve,oe,De),A.add(Ie);const he=new bn;A.add(he);const ce=new wt({color:993602,roughness:.45,metalness:.35}),ze=new wt({color:10033947,roughness:.5}),Fe=new wt({color:1981023,roughness:.6}),Xe=new wt({color:16317180,roughness:.35}),rt=new $e(new Tt(44,6.5,16),ce);rt.position.set(-4,3.2,0),rt.castShadow=!0,rt.receiveShadow=!0,he.add(rt);const $=new $e(new Tt(45,2.2,15.2),ze);$.position.set(-4,.2,0),he.add($);const se=new sc(8.2,14,4);se.rotateY(Math.PI/4),se.rotateZ(-Math.PI/2);const pe=new $e(se,ce);pe.scale.set(1,.72,1.38),pe.position.set(24.5,3.6,0),pe.castShadow=!0,he.add(pe);const je=new $e(new Tt(42,.5,15.2),Fe);je.position.set(-3.5,6.6,0),je.receiveShadow=!0,he.add(je);const He=new $e(new Tt(9,7,13.5),Xe);He.position.set(-20,10.2,0),He.castShadow=!0;const jt=new $e(new Tt(6.5,3.6,15),Xe);jt.position.set(-19.5,15.5,0);const xt=new $e(new $n(1.4,1.8,5,14),new wt({color:15357964,roughness:.4}));xt.position.set(-23.5,15.2,0);const bt=new $e(new $n(.25,.35,6,8),ne);bt.position.set(-19.5,20,0),he.add(He,jt,xt,bt);const Ce=new bn;Ce.position.set(5,7,6);const Ge=new $e(new $n(.7,.9,9,12),new wt({color:16096779,roughness:.4}));Ge.position.y=4.5;const k=new $e(new Tt(.8,.8,13),new wt({color:16498468,roughness:.4}));k.position.set(0,8.8,5.5),k.rotation.x=-.22,Ce.add(Ge,k),he.add(Ce);const et=new bn;et.position.set(22,4.5,-6.5);const Qe=new $e(new Rh(1.2,.32,8,16,Math.PI),j);Qe.rotation.z=Math.PI;const qe=new $e(new $n(.22,.22,2.6,8),j);qe.position.y=.6,et.add(Qe,qe),he.add(et);const ye=new wt({color:6583435,metalness:.85,roughness:.3}),ot=new $e(new $n(.14,.14,1,6),ye);ot.position.set(22,4.5,-6.5),he.add(ot);const Oe=new bn,G=new $e(new Tt(15,2.4,6.4),new wt({color:165063,roughness:.35}));G.position.y=1.1,G.castShadow=!0;const C=new $e(new sc(3.2,5.5,4),new wt({color:223649,roughness:.35}));C.rotation.y=Math.PI/4,C.rotation.z=-Math.PI/2,C.scale.set(1,.7,1.3),C.position.set(10,1.2,0);const E=new $e(new Tt(4,2.6,4.4),Xe);E.position.set(-4.5,3.2,0),Oe.add(G,C,E),A.add(Oe);const z=new bn;z.position.set(55,4.2,-12);const ae=new wt({color:14753096,roughness:.4,metalness:.4}),ie=new Tt(1.8,32,1.8);for(const tt of[-10,10])for(const St of[-8,8]){const _n=new $e(ie,ae);_n.position.set(tt,16,St),_n.castShadow=!0,z.add(_n)}const ue=new $e(new Tt(24,2.2,56),ae);ue.position.set(0,32,14),ue.castShadow=!0,z.add(ue);const _e=new $e(new Tt(6,1.8,6),new wt({color:16436245,roughness:.3}));_e.position.set(0,30.2,12),z.add(_e);const J=new $e(new Tt(7.2,.7,3.6),j);J.position.set(0,24,12),z.add(J);const Z=new Qx({color:14870768}),le=new $e(new $n(.12,.12,1,6),Z);z.add(le),A.add(z);const L=new bn;L.position.set(60,4.7,26),A.add(L);const re=new bn;re.position.set(42,0,0);const te=new $e(new Tt(13,4.6,4.2),new wt({color:959977,metalness:.5,roughness:.3}));te.position.y=2.8,te.castShadow=!0;const Me=new $e(new Tt(4.5,5.4,4.3),new wt({color:988970,roughness:.3}));Me.position.set(3.2,3.2,0);const me=new $S(16707722,0,65,.45,.5);me.position.set(6.8,3.4,0),me.target.position.set(35,1,0),re.add(te,Me,me,me.target),L.add(re);const Se=[27,15.5,4,-7.5,-19],Be=new wt({color:4674921,metalness:.6,roughness:.45}),Ze=new wt({color:988970,metalness:.8,roughness:.3});for(const tt of Se){const St=new $e(new Tt(10.2,.8,4.2),Be);St.position.set(tt,1,0),St.castShadow=!0,St.receiveShadow=!0,L.add(St);for(const _n of[tt-3.6,tt+3.6])for(const Xn of[-2,2]){const nt=new $e(new $n(.65,.65,.35,12),Ze);nt.rotation.x=Math.PI/2,nt.position.set(_n,.5,Xn),L.add(nt)}}const ge=$T.map(tt=>{const St=YT(tt.label,tt.color,tt.accent),_n=new wt({map:St,roughness:.42,metalness:.25}),Xn=new $e(new Tt(8.8,3.6,3.6),_n);return Xn.castShadow=!0,Xn.receiveShadow=!0,A.add(Xn),Xn}),Re=KT();A.add(Re);const Ke=()=>{const tt=_.clientWidth,St=_.clientHeight;tt>0&&St>0&&(T.setSize(tt,St,!1),x.aspect=tt/St,x.updateProjectionMatrix())};Ke();const Te=new ResizeObserver(Ke);Te.observe(_);let ft=null,Ht=performance.now(),an=0;const Pi=new Y,Ji=new Y,xo=new Y(-42,16,18),ta=new Y(10,6,0),na=tt=>{const St=Math.min(.05,(tt-Ht)/1e3);Ht=tt,an+=St;const _n=1-Math.exp(-7.5*St),Xn=l.current-c.current;c.current+=Xn*_n;const nt=c.current;Math.abs(Xn)>3e-4&&m(nt);const ia=tn(.45,.95,nt);N.intensity=Pt(2.3,1.35,ia),P.intensity=Pt(.5,4.5,ia),me.intensity=nt>.85?5:.4;for(let de=0;de<V.count;de++){const Pe=V.getX(de),Ve=V.getZ(de),Je=Math.sin(Pe*.09+an*1.9)*.65+Math.cos(Ve*.11+an*1.45)*.5+Math.sin((Pe+Ve)*.06-an*1.1)*.35;V.setY(de,D[de]+Je)}V.needsUpdate=!0,O.computeVertexNormals();const ti=nt<.4?Pt(-28,-12,tn(0,.16,nt)):Pt(-12,42,tn(.4,.58,nt)),Dn=nt<.4?-12:Pt(-12,-16,tn(.4,.58,nt)),ra=Math.sin(an*1.4)*(1-tn(.45,.58,nt))*.45;he.position.set(ti,ra,Dn),he.rotation.z=Math.sin(an*1.1)*.015*(1-tn(.45,.58,nt));const vo=tn(.07,.2,nt)*(1-tn(.36,.44,nt)),sa=Pt(4.5,-3.5,vo);et.position.y=sa;const yo=Math.max(.5,4.5-sa);ot.scale.y=yo,ot.position.y=4.5-yo*.5;const _o=tn(.18,.3,nt),aa=nt<.4?Pt(ti-38,ti+4,_o):Pt(ti+4,54,tn(.4,.56,nt)),is=nt<.4?Pt(28,13,_o)+Dn:Pt(Dn+13,-6,tn(.4,.56,nt));Oe.position.set(aa,Math.sin(an*2.1)*.35,is);const b=tn(.86,1,nt),F=Pt(60,178,b*b);L.position.set(F,4.7,26);let Q=0,W=12,X=25;for(let de=0;de<5;de++){const Pe=ge[de],Ve=.58+de*.056,Je=Ve+.054,ke=F+Se[de],st=7.5,It=26,_t=ti+de%3*10-12,vt=8.6+Math.floor(de/3)*3.8+ra,Vt=Dn+(de<3?-3.5:3.5);if(de===0&&nt>=.24&&nt<.58){const Ae=tn(.24,.36,nt);Ce.rotation.y=Pt(0,-1.35,Ae),Pe.position.set(Pt(_t,aa+1,Ae),Pt(vt,4.2,Ae)+Math.sin(Ae*Math.PI)*9,Pt(Vt,is,Ae))}else if(nt<Ve)Pe.position.set(_t,vt,Vt);else if(nt>=Ve&&nt<Je){const Ae=tn(Ve,Je,nt),on=de===0?aa+1:_t,pt=de===0?4.2:vt,Li=de===0?is:Vt,qt=Pt(on,ke,Ae),Pr=Pt(Li,It,Ae),ni=Pt(pt,st,Ae)+Math.sin(Ae*Math.PI)*13.5;Pe.position.set(qt,ni,Pr),Q=qt-z.position.x,W=Pr-z.position.z,X=ni+2.2-z.position.y}else Pe.position.set(ke,st,It)}_e.position.set(Q,30.2,W),J.position.set(Q,X,W);const we=Math.max(.5,30.2-X);le.scale.y=we,le.position.set(Q,X+we*.5,W);const Le=Math.sin(an*3.5)*.12;if(nt<.42)Re.position.set(ti-11,7+ra,Dn+3.5),Re.rotation.y=Pt(.15,-.55,tn(.16,.36,nt)),Pi.set(Re.position.x-4.2,Re.position.y+4+Le,Re.position.z+2.8),Ji.set(ti+18,3.5,Dn+Pt(-4,10,tn(.16,.36,nt)));else if(nt<.86){const de=tn(.42,.56,nt);Re.position.set(Pt(ti-11,32,de),Pt(7,4.3,de),Pt(Dn+3.5,11,de)),Re.rotation.y=-.35,Pi.set(Re.position.x-6.5,Re.position.y+5.2+Le,Re.position.z+4.5),Ji.set(66,11,14)}else Re.position.set(Pt(32,46,tn(.86,.96,nt)),4.3,12),Pi.set(Re.position.x-5.5,Re.position.y+4.8,Re.position.z+4),Ji.set(F+14,8.5,26);Pi.x+=u.current.x*2.2,Pi.y-=u.current.y*1.4;const Ee=1-Math.exp(-5.5*St);xo.lerp(Pi,Ee),ta.lerp(Ji,Ee),x.position.copy(xo),x.lookAt(ta),T.render(A,x),ft=requestAnimationFrame(na)};return ft=requestAnimationFrame(na),()=>{ft&&cancelAnimationFrame(ft),Te.disconnect(),T.dispose()}},[]);const y=K.useMemo(()=>h<.18?0:h<.4?1:h<.58?2:h<.86?3:4,[h]),w=K.useMemo(()=>h<.58?0:h>=.86?5:Math.min(5,Math.floor((h-.58)/.28*5)+1),[h]),v=_=>{const T=s.current;if(!T)return;const A=Math.max(300,T.offsetHeight-window.innerHeight*.92),x=[.06,.28,.49,.72,.96][_]??0,S=T.getBoundingClientRect().top+window.scrollY-60+x*A;window.scrollTo({top:Math.max(0,S),behavior:"smooth"})},f=Xm[y],g=f.icon;return a.jsx("section",{ref:s,className:"cinema-voyage-runway",children:a.jsxs("div",{className:"cinema-sticky-viewport",onMouseMove:_=>{const T=_.currentTarget.getBoundingClientRect(),A=((_.clientX-T.left)/T.width-.5)*2,x=((_.clientY-T.top)/T.height-.5)*2;u.current={x:A,y:x},p({x:A,y:x})},onMouseLeave:()=>{u.current={x:0,y:0},p({x:0,y:0})},children:[a.jsx("div",{ref:o,className:"cinema-canvas-3d"}),a.jsxs("div",{className:"cinema-hud-top",children:[a.jsxs("div",{className:"cinema-glass-overlay",style:{transform:`perspective(1100px) rotateX(${(-d.y*2).toFixed(2)}deg) rotateY(${(d.x*2.2).toFixed(2)}deg)`},children:[a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[a.jsxs("span",{className:"prism-tag blue",style:{color:"#bae6fd",borderColor:"rgba(56,189,248,0.45)"},children:[a.jsx(g,{size:12})," ",f.tag]}),a.jsxs("span",{className:"prism-tag purple",style:{color:"#ddd6fe",borderColor:"rgba(167,139,250,0.4)"},children:[a.jsx(mx,{size:12})," 4D Man Perspective • ",t]})]}),a.jsx("h1",{style:{margin:"0 0 6px",fontSize:"clamp(19px, 2.3vw, 27px)",fontWeight:800,letterSpacing:"-0.02em",lineHeight:1.18},children:f.title}),a.jsx("p",{style:{margin:0,fontSize:13,lineHeight:1.55,color:"rgba(226, 232, 240, 0.90)"},children:f.desc})]}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",pointerEvents:"auto"},children:[a.jsxs("button",{type:"button",className:"btn-prism-glass btn-prism-sm",style:{background:"rgba(15, 23, 42, 0.66)",color:"#e2e8f0",borderColor:"rgba(148,163,184,0.35)"},onClick:r,children:["Skip to Studio Hub ",a.jsx(q_,{size:13})]}),a.jsxs("button",{type:"button",className:"btn-prism-primary",style:{padding:"7px 15px",fontSize:12.5},onClick:()=>i({field:t,mode:"ml-mock-2027"}),children:[a.jsx(eo,{size:14})," Launch ",t," CBT"]})]})]}),a.jsxs("div",{className:"cinema-callout-layer",children:[y===0&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"12%",bottom:"26%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#7dd3fc"},children:"ANCHOR DROPPED"}),a.jsxs("div",{style:{fontSize:12.5,fontWeight:700},children:[e," • ",((M=n==null?void 0:n.counts)==null?void 0:M.totalPapersAllFields)??560," Papers Ready"]})]}),y===1&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"14%",top:"40%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#38bdf8"},children:"FEEDER BOAT TRANSFER"}),a.jsx("div",{style:{fontSize:13,fontWeight:700},children:"Loading Container 1 onto Small Boat"})]}),y===2&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"12%",top:"38%"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#34d399"},children:"PORT DOCKING"}),a.jsx("div",{style:{fontSize:13,fontWeight:700},children:"Aligning Under Gantry Crane & 5-Car Train"})]}),y===3&&a.jsxs("div",{className:"cinema-3d-chip",style:{right:"12%",top:"38%",borderColor:"rgba(250,204,21,0.65)"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#fcd34d"},children:"AUTOMATED TRAIN LOADING"}),a.jsxs("div",{style:{fontSize:13,fontWeight:700},children:["Container ",w," / 5 Loaded onto Train Car ",w]})]}),y===4&&a.jsxs("div",{className:"cinema-3d-chip",style:{left:"50%",top:"40%",transform:"translate(-50%, -50%)",borderColor:"rgba(16,185,129,0.75)"},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#34d399"},children:"5/5 CONTAINERS FILLED • DEPARTING"}),a.jsxs("div",{style:{fontSize:13.5,fontWeight:800},children:["Express Train Driving Forward to ",t," Exam Center!"]})]})]}),a.jsxs("div",{className:"cinema-hud-bottom",children:[a.jsx("div",{className:"prism-progress-track",style:{height:5,marginBottom:10,background:"rgba(255,255,255,0.14)"},children:a.jsx("div",{className:"prism-progress-fill",style:{width:`${Math.max(6,Math.round(h*100))}%`}})}),a.jsxs("div",{className:"cinema-sandwich-dots",children:[a.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Xm.map((_,T)=>a.jsxs("button",{type:"button",onClick:()=>v(T),className:`prism-pill ${y===T?"active":""}`,style:{fontSize:11.5,padding:"5px 11px",color:y===T?"#fff":"rgba(226,232,240,0.82)"},children:[T<y&&a.jsx(Kr,{size:11}),_.tag]},_.id))}),a.jsxs("span",{style:{fontSize:11.5,color:"rgba(186,230,253,0.85)",fontWeight:600},children:["Scroll to pilot 4D journey • ",Math.round(h*100),"%"]})]})]})]})})}function ZT({license:t,onVerify:e}){const[n,i]=K.useState(!1),[r,s]=K.useState(""),[o,l]=K.useState(""),[c,u]=K.useState(""),[h,m]=K.useState(""),[d,p]=K.useState(!1),[y,w]=K.useState(""),v=async(g=!1)=>{p(!0),w("");try{const M=g?{...r.trim()?{licenseKey:r.trim()}:{},...o.trim()?{authKey:o.trim()}:{},...c.trim()?{tokenKey:c.trim()}:{},...h.trim()?{vercelKey:h.trim()}:{},saveToEnv:!0}:{},_=await e(M);w((_==null?void 0:_.message)||(_!=null&&_.ok?"License Verified!":"Verification failed."))}catch(M){w(M.message)}finally{p(!1)}},f=(t==null?void 0:t.configuredKeys)||{};return a.jsxs("div",{className:"glass-card prism-edge",style:{padding:"14px 20px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"},children:[a.jsx("div",{style:{width:36,height:36,borderRadius:12,display:"grid",placeItems:"center",background:t!=null&&t.verified?"linear-gradient(135deg, #10b981, #059669)":"linear-gradient(135deg, #f59e0b, #d97706)",color:"#fff"},children:t!=null&&t.verified?a.jsx(Ai,{size:18}):a.jsx(Kp,{size:18})}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[a.jsx("strong",{style:{fontSize:14.5},children:"License & Credits"}),a.jsx("span",{className:`prism-tag ${t!=null&&t.verified?"green":"amber"}`,children:(t==null?void 0:t.statusText)||"Not Verified"}),a.jsxs("span",{className:"prism-tag blue",children:[a.jsx(px,{size:13})," ",(t==null?void 0:t.credits)??0," Credits"]}),(t==null?void 0:t.plan)&&a.jsx("span",{className:"prism-tag purple",children:t.plan})]})]}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:d,onClick:()=>v(!1),children:[a.jsx(yx,{size:13}),d?"Verifying...":"Verify"]}),a.jsxs("button",{className:"btn-prism-primary",style:{padding:"6px 14px",fontSize:12},onClick:()=>i(g=>!g),children:[a.jsx(Kp,{size:13}),n?"Close Keys":"License Keys"]}),(t==null?void 0:t.loginUrl)&&a.jsxs("a",{href:t.loginUrl,target:"_blank",rel:"noreferrer",className:"btn-prism-glass btn-prism-sm",style:{textDecoration:"none"},children:[a.jsx(t1,{size:13})," Portal"]})]})]}),y&&a.jsxs("div",{className:"glass-subcard prism-page-enter",style:{marginTop:10,padding:"8px 12px",fontSize:12.5,color:t!=null&&t.verified?"#10b981":"#f59e0b",display:"flex",alignItems:"center",gap:8},children:[t!=null&&t.verified?a.jsx(Ai,{size:15}):a.jsx(ph,{size:15}),a.jsx("span",{children:y})]}),n&&a.jsxs("div",{className:"glass-subcard prism-page-enter",style:{marginTop:12,padding:16},children:[a.jsxs("div",{style:{fontSize:12,marginBottom:10},className:"prism-muted",children:["Server: ",a.jsx("code",{children:(t==null?void 0:t.serverUrl)||"https://license-server-8k98-git-main-quantum-physics-065s-projects.vercel.app"})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"LIENCE_Key"}),a.jsx("input",{className:"prism-input",value:r,onChange:g=>s(g.target.value),placeholder:f.licenseKeyMasked||"Enter LIENCE_Key"})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"AUTH_Key"}),a.jsx("input",{className:"prism-input",value:o,onChange:g=>l(g.target.value),placeholder:f.authKeyMasked||"Enter AUTH_Key"})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"TOKEN_KEY"}),a.jsx("input",{className:"prism-input",value:c,onChange:g=>u(g.target.value),placeholder:f.tokenKeyMasked||"Enter TOKEN_KEY"})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:11.5,fontWeight:700,display:"block",marginBottom:4},children:"VERCEL_KEY (Bypass Secret)"}),a.jsx("input",{className:"prism-input",value:h,onChange:g=>m(g.target.value),placeholder:f.vercelKeyMasked||"Enter VERCEL_KEY"})]})]}),a.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:12},children:a.jsx("button",{className:"btn-prism-primary",disabled:d,onClick:()=>v(!0),children:d?"Syncing...":"Save to .env & Verify Credits"})})]})]})}const Ru=[{id:"step-1",phase:"Phase 1",title:"Strict Syllabus Boundary Lock",duration:"Week 1",summary:"Stay 100% inside the official GATE 2027 syllabus (15m GA + 85m Core) — zero out-of-syllabus waste.",actionLabel:"Syllabus",tab:"syllabus"},{id:"step-2",phase:"Phase 2",title:"Core Concepts & Formula Mastery",duration:"Weeks 2–14",summary:"Build high-yield fundamentals sequentially and lock key equations in your Formula Vault.",actionLabel:"Vault",tab:"vault"},{id:"step-3",phase:"Phase 3",title:"25-Year Paper Archive & Solver",duration:"Weeks 15–20",summary:"Practice authentic past papers side-by-side with step-by-step solutions and answer-key verification.",actionLabel:"Papers",tab:"papers"},{id:"step-4",phase:"Phase 4",title:"ML Blueprint & Rank Calibration",duration:"Weeks 21–24",summary:"Prioritize high-weightage ML-predicted sections and eliminate weak-topic negative marking.",actionLabel:"ML Lab",tab:"ml"},{id:"step-5",phase:"Phase 5",title:"180-Min Official CBT Simulation",duration:"Final 4 Weeks",summary:"Simulate the exact 65-question, 100-mark IIT Madras Exam Center environment under timed pacing.",actionLabel:"Start CBT",actionType:"start-ml-mock"}],JT=["IIT Madras 65-Question Official CBT Simulator","Strict Official GATE 2027 Syllabus Boundary","25-Year Paper Archive & Split-Pane Reader","Live Study Clock & Persistent Backend Calendar"],eb=["Full 35-Branch GATE Corpus (560+ Papers, 27,700+ Qs)","Unlimited 3x Answer-Key Verified Step-by-Step Solutions","5-Algorithm ML Blueprint Forecast & AIR Rank Simulator","Cloud Vercel License Verification, Credits & Priority Sync"];function tb({activeField:t="CS",fieldName:e="Computer Science & IT",health:n,syllabus:i,mlMetrics:r,license:s,onVerifyLicense:o,verificationReport:l,progress:c,history:u,onToggleStep:h,onToggleTopic:m,onUpdateName:d,onStartExam:p,onNavigate:y,loadingExam:w}){var V,D;const[v,f]=K.useState("procedure"),[g,M]=K.useState("ALL"),_=(i==null?void 0:i.sections)||[],T=K.useMemo(()=>new Map(((r==null?void 0:r.blueprint2027)||[]).map(I=>[I.code,I])),[r]),A=new Set((c==null?void 0:c.completedSteps)||[]),x=new Set((c==null?void 0:c.completedTopics)||[]),S=Math.round(A.size/Ru.length*100),N=_.length?Math.round(x.size/_.length*100):0,R=K.useMemo(()=>g==="GA"?_.filter(I=>I.paper==="GA"):g==="CORE"?_.filter(I=>I.paper!=="GA"):_,[_,g]),P=!!(s!=null&&s.verified),O=()=>{var I;(I=document.getElementById("home-studio-hub"))==null||I.scrollIntoView({behavior:"smooth",block:"start"})};return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:26},children:[a.jsx(QT,{activeField:t,fieldName:e,health:n,onStartExam:p,onScrollToHub:O}),a.jsxs("section",{id:"home-studio-hub",className:"glass-card prism-edge unified-home-shell prism-page-enter",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:22,flexWrap:"wrap"},children:[a.jsxs("div",{style:{flex:"1 1 500px",minWidth:0},children:[a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10},children:[a.jsxs("span",{className:"prism-tag blue",children:[a.jsx(Ai,{size:13})," GATE 2027 [",t,"] Studio Hub"]}),a.jsxs("span",{className:`prism-tag ${P?"green":"amber"}`,children:[P?a.jsx(bd,{size:12}):a.jsx(Ws,{size:12}),"Current Plan: ",P?"Paid Pro Active":"Free Tier"]})]}),a.jsxs("h1",{style:{margin:"0 0 8px",fontSize:"clamp(24px, 2.7vw, 31px)",fontWeight:800,letterSpacing:"-0.03em",lineHeight:1.15},children:[e," Command Center"]}),a.jsx("p",{style:{margin:"0 0 16px",fontSize:13.5,lineHeight:1.55,maxWidth:640},className:"prism-muted",children:"Everything unified in one glass workspace: launch authentic CBT mocks, review preparation steps, track subject coverage, and manage your subscription plan."}),a.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"},children:[a.jsxs("button",{className:"btn-prism-primary",disabled:w,onClick:()=>p({field:t,mode:"ml-mock-2027"}),children:[a.jsx(eo,{size:15}),w?"Preparing Exam...":`Launch 65-Q ${t} CBT Mock`]}),a.jsxs("button",{className:"btn-prism-glass",disabled:w,onClick:()=>p({field:t,mode:"verified-mock"}),children:[a.jsx(vx,{size:14})," Verified Keyed Mock"]}),a.jsxs("button",{className:"btn-prism-glass",onClick:()=>y("papers"),children:[a.jsx(K_,{size:14})," Past Papers"]}),a.jsxs("button",{className:"btn-prism-glass",onClick:()=>y("vault"),children:[a.jsx(mh,{size:14})," 5-Min Blitz"]})]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:"16px 18px",flex:"0 1 285px",minWidth:245},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[a.jsx("span",{style:{fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em"},className:"prism-muted",children:"Candidate Readiness"}),a.jsx("span",{className:"prism-tag blue",children:t})]}),a.jsx("input",{className:"prism-input",style:{padding:"8px 12px",marginBottom:12},value:(c==null?void 0:c.candidateName)||"John Smith",onChange:I=>d(I.target.value),placeholder:"Candidate Name"}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4},children:[a.jsx("span",{className:"prism-muted",children:"Roadmap Phases"}),a.jsxs("strong",{children:[A.size,"/",Ru.length," (",S,"%)"]})]}),a.jsx("div",{className:"prism-progress-track",style:{marginBottom:10},children:a.jsx("div",{className:"prism-progress-fill",style:{width:`${S}%`}})}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4},children:[a.jsx("span",{className:"prism-muted",children:"Subjects Covered"}),a.jsxs("strong",{children:[x.size,"/",_.length||14," (",N,"%)"]})]}),a.jsx("div",{className:"prism-progress-track",children:a.jsx("div",{className:"prism-progress-fill",style:{width:`${N}%`}})})]})]}),a.jsxs("div",{className:"prism-grid-4 prism-stagger",children:[a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"In-Syllabus Qs"}),a.jsx(_1,{size:16,color:"#0071e3"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:((V=n==null?void 0:n.counts)==null?void 0:V.inSyllabusQuestions)??"—"}),a.jsxs("div",{style:{fontSize:11.5,color:"#10b981",fontWeight:600},children:[((D=n==null?void 0:n.counts)==null?void 0:D.outOfSyllabusFiltered)??0," outside syllabus blocked"]})]}),a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"Exam Blueprint"}),a.jsx(dh,{size:16,color:"#6366f1"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:"65 Qs / 180m"}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["15m Aptitude + 85m ",t]})]}),a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"ML Classifier CV"}),a.jsx(fh,{size:16,color:"#0ea5e9"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:n!=null&&n.mlAccuracy?`${(n.mlAccuracy*100).toFixed(1)}%`:"—"}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["Macro-F1: ",n!=null&&n.mlMacroF1?`${(n.mlMacroF1*100).toFixed(1)}%`:"—"]})]}),a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"Keyed & Audited"}),a.jsx(dx,{size:16,color:"#10b981"})]}),a.jsx("div",{style:{fontSize:24,fontWeight:800,margin:"5px 0 2px"},children:(l==null?void 0:l.totalKeyedQuestions)??(u==null?void 0:u.length)??0}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:[(u==null?void 0:u.length)??0," saved CBT attempt(s)"]})]})]}),a.jsxs("div",{id:"subscription-panel",className:"glass-subcard",style:{padding:"18px 20px",display:"flex",flexDirection:"column",gap:16},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10},children:[a.jsxs("div",{children:[a.jsx("h3",{style:{margin:0,fontSize:17,fontWeight:800},children:"Subscription & Plan Benefits"}),a.jsx("p",{style:{margin:"3px 0 0",fontSize:12.5},className:"prism-muted",children:"Compare what is included in your current Free tier versus upgrading to Paid Pro with a verified license key."})]}),a.jsx("span",{className:`prism-tag ${P?"green":"amber"}`,children:P?"Active: Paid Pro Subscription":"Current Plan: Free Tier"})]}),a.jsxs("div",{className:"sub-plan-grid",children:[a.jsxs("div",{className:"sub-tier-card",children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[a.jsx("strong",{style:{fontSize:15},children:"Free Edition"}),a.jsx("span",{className:`prism-tag ${P?"":"green"}`,children:P?"Included":"Current Plan"})]}),a.jsx("div",{style:{fontSize:12.5,marginBottom:10},className:"prism-muted",children:"Core exam simulation and study clock tracking ready out of the box."}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:JT.map(I=>a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontSize:12.5},children:[a.jsx(wd,{size:14,color:"#10b981",style:{flexShrink:0}}),a.jsx("span",{children:I})]},I))})]}),a.jsx("div",{style:{fontSize:12,fontWeight:600},className:"prism-muted",children:"Price: ₹0 / Free Forever"})]}),a.jsxs("div",{className:"sub-tier-card pro",children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[a.jsxs("strong",{style:{fontSize:15,display:"inline-flex",alignItems:"center",gap:6},children:[a.jsx(bd,{size:15,color:"#f59e0b"})," Paid Pro Subscription"]}),a.jsx("span",{className:`prism-tag ${P?"green":"purple"}`,children:P?"Active Now":"Unlock with Key"})]}),a.jsx("div",{style:{fontSize:12.5,marginBottom:10},className:"prism-muted",children:"Full 35-field AI prep suite, triple-verified keys, and cloud license credits."}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7},children:eb.map(I=>a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontSize:12.5},children:[a.jsx(wd,{size:14,color:"#38bdf8",style:{flexShrink:0}}),a.jsx("span",{children:I})]},I))})]}),a.jsx("div",{style:{fontSize:12,fontWeight:700,color:P?"#10b981":"var(--prism-accent)"},children:P?`Verified • ${(s==null?void 0:s.credits)??0} Credits Available`:"Enter your LIENCE_Key / AUTH_Key below to unlock Paid Pro"})]})]}),a.jsx(ZT,{license:s,onVerify:o})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:"18px 20px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12,marginBottom:16},children:[a.jsxs("div",{className:"prism-segmented",children:[a.jsxs("button",{className:`prism-pill ${v==="procedure"?"active":""}`,onClick:()=>f("procedure"),children:[a.jsx(Ws,{size:13})," Preparation Procedure (",A.size,"/5)"]}),a.jsxs("button",{className:`prism-pill ${v==="contents"?"active":""}`,onClick:()=>f("contents"),children:[a.jsx(xx,{size:13})," Subject Contents (",_.length,")"]}),a.jsxs("button",{className:`prism-pill ${v==="attempts"?"active":""}`,onClick:()=>f("attempts"),children:[a.jsx(gx,{size:13})," Recent Attempts (",(u==null?void 0:u.length)??0,")"]})]}),v==="contents"&&a.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center"},children:[["ALL","GA","CORE"].map(I=>a.jsx("button",{className:`prism-pill ${g===I?"active":""}`,style:{padding:"5px 11px",fontSize:11.5},onClick:()=>M(I),children:I==="ALL"?"All Sections":I==="GA"?"Aptitude (GA)":`${t} Core`},I)),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>y("syllabus"),children:["Full Syllabus ",a.jsx(qp,{size:12})]})]})]}),v==="procedure"&&a.jsx("div",{className:"prism-page-enter prism-grid-2 prism-stagger",children:Ru.map(I=>{const B=A.has(I.id);return a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"14px 16px",display:"flex",flexDirection:"column",justifyContent:"space-between",gap:10,borderColor:B?"rgba(16, 185, 129, 0.45)":void 0},children:[a.jsxs("div",{style:{display:"flex",gap:12,alignItems:"flex-start"},children:[a.jsx("button",{onClick:()=>h(I.id),style:{background:"transparent",border:"none",cursor:"pointer",padding:2,color:B?"#10b981":"var(--prism-muted)",flexShrink:0},title:"Mark phase complete",children:B?a.jsx(Kr,{size:20}):a.jsx($p,{size:20})}),a.jsxs("div",{style:{minWidth:0},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:4},children:[a.jsx("span",{className:"prism-tag blue",children:I.phase}),a.jsx("span",{className:"prism-tag",children:I.duration})]}),a.jsx("div",{style:{fontWeight:700,fontSize:14,textDecoration:B?"line-through":"none"},children:I.title}),a.jsx("p",{style:{margin:"4px 0 0",fontSize:12.5,lineHeight:1.5},className:"prism-muted",children:I.summary})]})]}),a.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>I.actionType==="start-ml-mock"?p({field:t,mode:"ml-mock-2027"}):y(I.tab),children:[I.actionLabel," ",a.jsx(qp,{size:12})]})})]},I.id)})},"procedure"),v==="contents"&&a.jsx("div",{className:"prism-page-enter prism-grid-2 prism-stagger",children:R.map(I=>{const B=T.get(I.code),U=x.has(I.code);return a.jsxs("div",{className:"glass-subcard glass-subcard-hover",style:{padding:"13px 15px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,borderColor:U?"rgba(16, 185, 129, 0.45)":void 0},children:[a.jsxs("div",{style:{display:"flex",alignItems:"flex-start",gap:10,minWidth:0,flex:1},children:[a.jsx("button",{onClick:()=>m(I.code),style:{background:"transparent",border:"none",cursor:"pointer",padding:2,color:U?"#10b981":"var(--prism-muted)",flexShrink:0,marginTop:2},title:"Mark subject covered",children:U?a.jsx(Kr,{size:18}):a.jsx($p,{size:18})}),a.jsxs("div",{style:{minWidth:0},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:3},children:[a.jsx("span",{className:`prism-tag ${I.paper==="GA"?"amber":"blue"}`,children:I.code}),a.jsx("span",{className:"prism-tag purple",children:B?`${B.mlPredicted2027Marks}m`:`${I.avgMarks}m`})]}),a.jsx("div",{style:{fontWeight:700,fontSize:13.5},children:I.title}),a.jsx("div",{style:{fontSize:12,marginTop:2,overflow:"hidden",textOverflow:"ellipsis",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"},className:"prism-muted",children:I.officialDescription})]})]}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:w,onClick:()=>p({field:t,mode:"section-drill",syllabusCode:I.code}),children:"Drill"})]},I.code)})},"contents"),v==="attempts"&&a.jsx("div",{className:"prism-page-enter",children:(u==null?void 0:u.length)>0?a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Attempt"}),a.jsx("th",{children:"Exam Title"}),a.jsx("th",{children:"Mode"}),a.jsx("th",{children:"Status"}),a.jsx("th",{children:"Score"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:u.slice(0,10).map(I=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsx("code",{children:I.attemptId})}),a.jsx("td",{children:I.title}),a.jsx("td",{children:a.jsx("span",{className:"prism-tag",children:I.mode})}),a.jsx("td",{children:a.jsx("span",{className:`prism-tag ${I.status==="submitted"?"green":"amber"}`,children:I.status})}),a.jsx("td",{children:I.scoreSummary?`${I.scoreSummary.rawScore} / ${I.scoreSummary.maxKeyedMarks} (${I.scoreSummary.percentage}%)`:"In Progress"}),a.jsx("td",{children:a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>y("resume-attempt",I.attemptId),children:I.status==="submitted"?"Scorecard":"Resume"})})]},I.attemptId))})]})}):a.jsxs("div",{className:"glass-subcard",style:{padding:26,textAlign:"center"},children:[a.jsxs("p",{style:{margin:"0 0 12px",fontSize:13.5},className:"prism-muted",children:["No CBT exam attempts recorded yet for ",t,"."]}),a.jsxs("button",{className:"btn-prism-primary",disabled:w,onClick:()=>p({field:t,mode:"ml-mock-2027"}),children:[a.jsx(eo,{size:15})," Launch First ",t," Mock"]})]})},"attempts")]})]})]})}function nb({activeField:t="CS",fieldName:e="Computer Science & IT",syllabus:n,onStartExam:i,loadingExam:r}){const[s,o]=K.useState("ALL"),l=(n==null?void 0:n.sections)||[],c=(n==null?void 0:n.outOfSyllabusRules)||[],u=l.filter(h=>s==="ALL"||h.paper===s);return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsx("div",{className:"glass-card prism-edge",style:{padding:24},children:a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:14},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Ai,{size:14})," Strict Syllabus Boundary Policy"]}),a.jsxs("h1",{style:{margin:"10px 0 6px",fontSize:25},children:["Official GATE 2027 [",t,"] ",e," Syllabus"]}),a.jsx("p",{style:{margin:0,fontSize:13.5,maxWidth:780},className:"prism-muted",children:(n==null?void 0:n.strictBoundaryPolicy)||"Nothing outside CS_GATE2027_Syllabus.pdf and GA_GATE2027_Syllabus.pdf is asked in exams or generated by ML."})]}),a.jsx("div",{className:"prism-nav-pills",children:["ALL","GA","CS"].map(h=>a.jsx("button",{className:`prism-pill ${s===h?"active":""}`,onClick:()=>o(h),children:h==="ALL"?`All ${l.length} Sections`:h==="GA"?"General Aptitude (15m)":`${t} Core (85m)`},h))})]})}),a.jsx("div",{className:"prism-grid-2",children:u.map(h=>a.jsxs("div",{className:"glass-card glass-card-hover",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:10},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",marginBottom:6},children:[a.jsx("span",{className:`prism-tag ${h.paper==="GA"?"amber":"blue"}`,children:h.code}),a.jsxs("span",{className:"prism-tag",children:["~",h.avgMarks," Marks"]})]}),a.jsx("h3",{style:{margin:0,fontSize:18},children:h.title})]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:r,onClick:()=>i({field:t,mode:"section-drill",syllabusCode:h.code}),children:[a.jsx(vx,{size:13})," Practice"]})]}),a.jsx("div",{style:{marginTop:14,display:"flex",flexDirection:"column",gap:8},children:(h.subtopics||[]).map((m,d)=>a.jsxs("div",{className:"glass-subcard",style:{padding:"9px 12px"},children:[a.jsxs("div",{style:{fontSize:12.5,fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[a.jsx($_,{size:14,color:"#0071e3"}),m.name]}),a.jsx("div",{style:{fontSize:12.5,marginTop:4},className:"prism-muted",children:(m.topics||[]).join(" • ")})]},d))})]},h.code))}),a.jsxs("div",{className:"glass-card prism-edge",style:{padding:24,borderColor:"rgba(239, 68, 68, 0.35)"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:10},children:[a.jsx(ph,{size:22,color:"#ef4444"}),a.jsx("h2",{style:{margin:0,fontSize:20,color:"#ef4444"},children:"Out-of-Syllabus Guardrail (Excluded Topics — Never Asked)"})]}),a.jsx("p",{style:{margin:"0 0 14px",fontSize:13.5},className:"prism-muted",children:"Our ML Boundary Classifier automatically flags and blocks historical or external questions from these excluded areas so your preparation stays strictly inside the GATE 2027 syllabus pages:"}),a.jsx("div",{className:"prism-grid-3",children:c.map((h,m)=>a.jsxs("div",{className:"glass-subcard",style:{borderColor:"rgba(239,68,68,0.28)",padding:14},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,fontWeight:700,fontSize:13,color:"#ef4444"},children:[a.jsx(T1,{size:14})," ",h.topic]}),a.jsxs("div",{style:{fontSize:12,marginTop:6},className:"prism-muted",children:["Filtered terms: ",h.patterns.slice(0,7).join(", "),"..."]})]},m))})]})]})}function qm(t){const{qType:e="MCQ",marks:n=1,userAns:i,keyAns:r}=t,s=i!=null&&String(i).trim()!==""&&!(Array.isArray(i)&&i.length===0),o=r!=null&&String(r).trim()!=="";if(!s)return{status:"blank",delta:0};if(!o)return{status:"unkeyed",delta:0};const l=Array.isArray(i)?[...i].map(d=>d.trim().toUpperCase()).sort().join(","):String(i).trim().toUpperCase(),c=String(r).trim().toUpperCase();if(c==="MTA")return{status:"correct",delta:n};if(e==="MCQ")return l===c?{status:"correct",delta:n}:{status:"wrong",delta:-(n/3)};if(e==="MSQ"){const d=c.split(/[;,]/).map(p=>p.trim()).filter(Boolean).sort().join(",");return l===d?{status:"correct",delta:n}:{status:"wrong",delta:0}}const u=Number(l),h=c.match(/(-?\d+(?:\.\d+)?)\s+to\s+(-?\d+(?:\.\d+)?)/i);if(!Number.isNaN(u)&&h)return u>=Number(h[1])&&u<=Number(h[2])?{status:"correct",delta:n}:{status:"wrong",delta:0};const m=Number(c);return!Number.isNaN(u)&&!Number.isNaN(m)&&Math.abs(u-m)<=.05?{status:"correct",delta:n}:{status:"wrong",delta:0}}function ib({field:t="CS",fieldName:e="Computer Science & IT",papers:n,contentSettings:i={},bookmarks:r=[],onToggleBookmark:s,onStartExam:o,loadingExam:l}){var et,Qe,qe,ye,ot,Oe;const[c,u]=K.useState(((et=n==null?void 0:n[0])==null?void 0:et.paperId)||""),[h,m]=K.useState(null),[d,p]=K.useState((i==null?void 0:i.defaultPaperView)||"pdf-omr"),[y,w]=K.useState((i==null?void 0:i.strictSyllabusOnly)===!1),[v,f]=K.useState(""),[g,M]=K.useState("ALL"),[_,T]=K.useState("ALL"),[A,x]=K.useState(!1),[S,N]=K.useState(1),[R,P]=K.useState({}),[O,V]=K.useState(!0),[D,I]=K.useState(null),[B,U]=K.useState(0),[H,j]=K.useState({}),[q,ne]=K.useState({}),[fe,Ie]=K.useState({}),[ee,ve]=K.useState({}),[oe,De]=K.useState(!1),he=new Set(r.map(G=>G.qid));K.useEffect(()=>{i!=null&&i.defaultPaperView&&p(i.defaultPaperView)},[i==null?void 0:i.defaultPaperView]),K.useEffect(()=>{n!=null&&n.length?n.some(G=>G.paperId===c)||u(n[0].paperId):(u(""),m(null))},[n,c,t]),K.useEffect(()=>{if(!c)return;let G=!0;return x(!0),U(0),N(1),ht.getPaperDetail(c,t,y).then(C=>{var ie,ue,_e,J;if(!G)return;m(C);const E=`gate_omr_${t}_${c}`;let z={};try{z=JSON.parse(localStorage.getItem(E)||"{}")}catch{z={}}const ae={};for(let Z=1;Z<=65;Z++){const le=(C.questions||[]).find(re=>re.qNum===Z),L=Z<=5?1:Z<=10?2:Z<=35?1:2;ae[Z]={qNum:Z,qType:(le==null?void 0:le.qType)||((ie=z[Z])==null?void 0:ie.qType)||"MCQ",marks:(le==null?void 0:le.marks)||((ue=z[Z])==null?void 0:ue.marks)||L,userAns:((_e=z[Z])==null?void 0:_e.userAns)??"",keyAns:(le==null?void 0:le.answer)||((J=z[Z])==null?void 0:J.keyAns)||""}}P(ae)}).catch(()=>{}).finally(()=>{G&&x(!1)}),()=>{G=!1}},[c,t,y]),K.useEffect(()=>{if(!(!c||Object.keys(R).length===0))try{localStorage.setItem(`gate_omr_${t}_${c}`,JSON.stringify(R))}catch{}},[R,t,c]);const ce=K.useMemo(()=>((h==null?void 0:h.questions)||[]).find(G=>G.qNum===S)||null,[h,S]),ze=R[S]||{qNum:S,qType:(ce==null?void 0:ce.qType)||"MCQ",marks:(ce==null?void 0:ce.marks)||(S<=5?1:S<=10?2:S<=35?1:2),userAns:"",keyAns:(ce==null?void 0:ce.answer)||""};K.useEffect(()=>{if(!O||!c)return;let G=!0;return ht.solveAssist({qid:ce==null?void 0:ce.qid,userResponse:ze.userAns,stem:(ce==null?void 0:ce.stem)||`Question ${S} from ${c}`,options:(ce==null?void 0:ce.options)||{},syllabusCode:ce==null?void 0:ce.syllabusCode,syllabusTitle:ce==null?void 0:ce.syllabusTitle,qType:ze.qType,marks:ze.marks,answer:ze.keyAns||(ce==null?void 0:ce.answer)}).then(C=>{G&&I(C)}).catch(()=>{}),()=>{G=!1}},[S,c,O,ce,ze.userAns,ze.keyAns,ze.qType,ze.marks]);const Fe=K.useMemo(()=>{let G=0,C=0,E=0,z=0,ae=0,ie=0;const ue={};for(let J=1;J<=65;J++){const Z=R[J]||{qType:"MCQ",marks:J<=5?1:J<=10?2:J<=35?1:2},le=qm(Z);ue[J]=le.status,le.status!=="blank"&&(G+=1),Z.keyAns&&String(Z.keyAns).trim()!==""&&(z+=1,ie+=Z.marks||1),le.status==="correct"?(C+=1,ae+=le.delta):le.status==="wrong"&&(E+=1,ae+=le.delta)}const _e=C+E>0?Math.round(C/(C+E)*100):0;return{attempted:G,correct:C,wrong:E,keyedCount:z,score:Number(ae.toFixed(2)),maxKeyedMarks:ie,accuracy:_e,statusMap:ue}},[R]),Xe=G=>{P(C=>({...C,[S]:{...ze,...G}}))},rt=G=>{const C=Array.isArray(ze.userAns)?ze.userAns:ze.userAns?String(ze.userAns).split(/[;,]/).filter(Boolean):[],E=C.includes(G)?C.filter(z=>z!==G):[...C,G];Xe({userAns:E})},$=((h==null?void 0:h.questions)||[]).filter(G=>{if(g!=="ALL"&&G.qType!==g||_!=="ALL"&&G.difficulty!==_)return!1;if(!v.trim())return!0;const C=v.toLowerCase();return G.stem.toLowerCase().includes(C)||(G.syllabusTitle||"").toLowerCase().includes(C)||(G.syllabusCode||"").toLowerCase().includes(C)}),se=$[B]||$[0]||null,pe=se?!!fe[se.qid]:!1,je=se?ee[se.qid]:null,He=se?H[se.qid]:void 0,jt=async()=>{if(!se)return;const G=!fe[se.qid];if(Ie(C=>({...C,[se.qid]:G})),G){De(!0);try{const C=await ht.solveAssist({qid:se.qid,userResponse:He,stem:se.stem,options:se.options,syllabusCode:se.syllabusCode,syllabusTitle:se.syllabusTitle,qType:se.qType,marks:se.marks,answer:se.answer});ve(E=>({...E,[se.qid]:C}))}catch{}finally{De(!1)}}},xt=(G,C)=>{const E=Array.isArray(H[G])?H[G]:[],z=E.includes(C)?E.filter(ae=>ae!==C):[...E,C];j(ae=>({...ae,[G]:z}))},bt=$.filter(G=>G.section==="GA"||G.sectionGroup==="GA"),Ce=$.filter(G=>G.section!=="GA"&&G.sectionGroup!=="GA"),Ge=c?`/api/papers/${encodeURIComponent(c)}/pdf?field=${encodeURIComponent(t)}#view=FitH`:"",k=(ce==null?void 0:ce.options)instanceof Map?Object.fromEntries(ce.options.entries()):(ce==null?void 0:ce.options)||{};return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[a.jsxs("div",{className:"glass-card prism-edge no-print",style:{padding:"12px 16px"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[a.jsxs("span",{className:"prism-tag blue",children:[t," — ",e]}),a.jsxs("h2",{style:{margin:0,fontSize:18},children:["Papers Archive (",(n==null?void 0:n.length)||0," PDFs)"]})]}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[a.jsxs("div",{className:"prism-nav-pills",children:[a.jsxs("button",{className:`prism-pill ${d==="pdf-omr"?"active":""}`,onClick:()=>p("pdf-omr"),children:[a.jsx(r1,{size:13})," Full PDF + Confirm & Solve"]}),a.jsxs("button",{className:`prism-pill ${d==="sheet"?"active":""}`,onClick:()=>p("sheet"),children:[a.jsx(hh,{size:13})," Parsed Sheet"]}),a.jsxs("button",{className:`prism-pill ${d==="raw"?"active":""}`,onClick:()=>p("raw"),children:[a.jsx(i1,{size:13})," .TXT"]})]}),a.jsxs("button",{className:"btn-prism-primary",style:{padding:"7px 14px",fontSize:12.5},disabled:l||!c,onClick:()=>o({field:t,mode:"past-paper",paperId:c}),children:[a.jsx(eo,{size:14})," CBT Exam"]})]})]}),a.jsx("div",{style:{display:"flex",gap:5,flexWrap:"wrap",marginTop:10,maxHeight:74,overflowY:"auto"},children:(n||[]).map(G=>a.jsx("button",{className:`prism-pill ${c===G.paperId?"active":""}`,style:{padding:"4px 10px",fontSize:11.5,border:"1px solid var(--glass-border)",background:c===G.paperId?"linear-gradient(135deg, #0071e3, #4f46e5)":"var(--glass-surface-subtle)"},onClick:()=>u(G.paperId),children:G.paperId.replace(/_/g," ")},G.paperId))})]}),d==="pdf-omr"&&a.jsxs("div",{style:{display:"flex",gap:14,alignItems:"stretch",width:"100%",height:"calc(100vh - 205px)",minHeight:560},children:[a.jsx("div",{className:"glass-card",style:{flex:1.5,minWidth:0,height:"100%",overflow:"hidden",padding:6,display:"flex",flexDirection:"column"},children:c?a.jsx("iframe",{src:Ge,title:`${c} Original PDF`,style:{width:"100%",height:"100%",border:"none",borderRadius:16,background:"#ffffff"}},`${t}_${c}`):a.jsx("div",{style:{margin:"auto"},className:"prism-muted",children:"Select a paper above to view its original PDF."})}),a.jsxs("div",{className:"glass-card prism-edge",style:{width:450,maxWidth:"46%",minWidth:340,height:"100%",overflowY:"auto",padding:15,display:"flex",flexDirection:"column",gap:11},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:11},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[a.jsx("strong",{style:{fontSize:13},children:"Live GATE Scorer & Answer Confirm"}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",style:{padding:"3px 8px",fontSize:11},onClick:()=>{const G={};for(let C=1;C<=65;C++)G[C]={...R[C],userAns:""};P(G)},children:[a.jsx(_x,{size:11})," Reset"]})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:6,textAlign:"center"},children:[a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Tried"}),a.jsxs("div",{style:{fontSize:15,fontWeight:800},children:[Fe.attempted,"/65"]})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Correct"}),a.jsx("div",{style:{fontSize:15,fontWeight:800,color:"#10b981"},children:Fe.correct})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Wrong"}),a.jsx("div",{style:{fontSize:15,fontWeight:800,color:"#ef4444"},children:Fe.wrong})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:10.5},className:"prism-muted",children:"Score"}),a.jsx("div",{style:{fontSize:15,fontWeight:800,color:"#0071e3"},children:Fe.score})]})]}),a.jsxs("div",{style:{fontSize:11,marginTop:5,display:"flex",justifyContent:"space-between"},className:"prism-muted",children:[a.jsxs("span",{children:["Accuracy: ",a.jsxs("strong",{children:[Fe.accuracy,"%"]})]}),a.jsxs("span",{children:["Official Keys Loaded: ",a.jsxs("strong",{children:[Fe.keyedCount,"/65"]})," (Max ",Fe.maxKeyedMarks,"m)"]})]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:12},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,marginBottom:8},children:[a.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"},children:[a.jsxs("span",{className:"prism-tag blue",children:["Q.",S," (",S<=10?"GA":t,")"]}),a.jsxs("span",{className:"prism-tag purple",children:[ze.qType," • ",ze.marks,"m"]}),(ce==null?void 0:ce.syllabusCode)&&a.jsx("span",{className:"prism-tag",children:ce.syllabusCode})]}),a.jsxs("div",{style:{display:"flex",gap:5},children:[a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:S<=1,onClick:()=>N(G=>Math.max(1,G-1)),children:a.jsx(Ql,{size:13})}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:S>=65,onClick:()=>N(G=>Math.min(65,G+1)),children:a.jsx(Zl,{size:13})})]})]}),a.jsxs("div",{style:{fontSize:11,fontWeight:700,marginBottom:4,display:"flex",alignItems:"center",gap:5},className:"prism-muted",children:[a.jsx(Ai,{size:12,color:"#10b981"}),"Confirm Question Taken from Left PDF:"]}),a.jsx("div",{style:{fontSize:13,lineHeight:1.5,whiteSpace:"pre-wrap",maxHeight:145,overflowY:"auto",padding:"8px 10px",borderRadius:10,background:"var(--glass-surface)",border:"1px solid var(--glass-border)"},children:ce!=null&&ce.stem?ce.stem:`Question ${S} (Scanned/diagram PDF — verify stem on the left PDF and enter your answer & key below).`})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:12},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},children:[a.jsxs("strong",{style:{fontSize:12.5,display:"flex",alignItems:"center",gap:6},children:[a.jsx(Ws,{size:14,color:"#0071e3"}),"How It Is Solved & Verified Answer"]}),a.jsxs("button",{type:"button",className:"prism-pill",style:{padding:"2px 8px",fontSize:11},onClick:()=>V(G=>!G),children:[O?a.jsx(n1,{size:11}):a.jsx(mx,{size:11}),O?"Hide":"Show"]})]}),O&&a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:7,fontSize:12.5},children:[a.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[ze.keyAns?a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Ai,{size:12})," Verified Answer Key: ",ze.keyAns]}):a.jsx("span",{className:"prism-tag amber",children:"No Embedded Key — Enter Manually Below"}),(ce==null?void 0:ce.keySource)&&a.jsx("span",{className:"prism-tag",children:ce.keySource})]}),((D==null?void 0:D.solutionSteps)||[]).map((G,C)=>a.jsxs("div",{style:{padding:"6px 9px",borderRadius:8,background:"var(--glass-surface)",border:"1px solid var(--glass-border)"},children:[a.jsx("div",{style:{fontWeight:700,fontSize:11.5,color:"var(--prism-accent)"},children:G.step}),a.jsx("div",{style:{fontSize:12,marginTop:2,lineHeight:1.45},children:G.detail})]},C))]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:12,display:"flex",flexDirection:"column",gap:8},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsxs("strong",{style:{fontSize:12.5},children:["Confirm Data (",ze.qType==="NAT"?"NAT Numeric Input":"4 MCQ Options A–D","):"]}),a.jsxs("div",{style:{display:"flex",gap:4},children:[a.jsxs("select",{className:"prism-select",style:{width:"auto",padding:"3px 6px",fontSize:11},value:ze.qType,onChange:G=>Xe({qType:G.target.value,userAns:""}),children:[a.jsx("option",{value:"MCQ",children:"MCQ"}),a.jsx("option",{value:"MSQ",children:"MSQ"}),a.jsx("option",{value:"NAT",children:"NAT"})]}),a.jsxs("select",{className:"prism-select",style:{width:"auto",padding:"3px 6px",fontSize:11},value:ze.marks,onChange:G=>Xe({marks:Number(G.target.value)}),children:[a.jsx("option",{value:1,children:"1m"}),a.jsx("option",{value:2,children:"2m"})]})]})]}),ze.qType==="NAT"?a.jsx("input",{className:"prism-input",style:{padding:"8px 10px",fontSize:13},value:ze.userAns||"",onChange:G=>Xe({userAns:G.target.value}),placeholder:"Enter numeric value to confirm..."}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:["A","B","C","D"].map(G=>{const C=Array.isArray(ze.userAns)?ze.userAns:String(ze.userAns||"").split(/[;,]/).filter(Boolean),E=ze.qType==="MSQ"?C.includes(G):String(ze.userAns||"").toUpperCase()===G,z=String(ze.keyAns||"").toUpperCase(),ae=z&&(ze.qType==="MSQ"?z.split(/[;,]/).includes(G):z===G);let ie=E?"#0071e3":"var(--glass-border)",ue=E?"rgba(0, 113, 227, 0.16)":"var(--glass-surface)";return O&&E&&z?(ie=ae?"#10b981":"#ef4444",ue=ae?"rgba(16, 185, 129, 0.18)":"rgba(239, 68, 68, 0.18)"):O&&ae&&ze.userAns&&(ie="#10b981",ue="rgba(16, 185, 129, 0.12)"),a.jsxs("button",{type:"button",onClick:()=>ze.qType==="MSQ"?rt(G):Xe({userAns:E?"":G}),style:{textAlign:"left",padding:"8px 10px",borderRadius:10,border:`1.5px solid ${ie}`,background:ue,color:"var(--prism-ink)",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,fontSize:12.5},children:[a.jsxs("span",{children:[a.jsxs("strong",{children:["(",G,")"]})," ",k[G]?k[G]:`Option ${G}`]}),O&&ae&&ze.userAns&&a.jsx(Kr,{size:15,color:"#10b981"}),O&&E&&z&&!ae&&a.jsx(Td,{size:15,color:"#ef4444"})]},G)})}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginTop:2},children:[a.jsx("span",{style:{fontSize:11,fontWeight:700,whiteSpace:"nowrap"},className:"prism-muted",children:"Official / Manual Key:"}),a.jsx("input",{className:"prism-input",style:{padding:"5px 8px",fontSize:12},value:ze.keyAns||"",onChange:G=>Xe({keyAns:G.target.value}),placeholder:"A/B/C/D or number..."})]}),(()=>{const G=qm(ze);return G.status==="correct"?a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Kr,{size:13})," Q.",S," Confirmed Correct (+",G.delta,")"]}):G.status==="wrong"?a.jsxs("span",{className:"prism-tag red",children:[a.jsx(Td,{size:13})," Q.",S," Incorrect (",Number(G.delta.toFixed(2)),")"]}):null})(),a.jsxs("button",{className:"btn-prism-primary",style:{justifyContent:"center",padding:"8px 12px",fontSize:12.5},onClick:()=>N(G=>G<65?G+1:1),children:["Confirm & Next Question (",S<65?`Q.${S+1}`:"Q.1",")"]})]}),a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,marginBottom:5},className:"prism-muted",children:"Jump to Question (1–65):"}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(8, 1fr)",gap:4},children:Array.from({length:65},(G,C)=>C+1).map(G=>{const C=Fe.statusMap[G];let E="var(--glass-surface-subtle)",z="var(--prism-ink)";return C==="correct"?(E="rgba(16, 185, 129, 0.28)",z="#10b981"):C==="wrong"?(E="rgba(239, 68, 68, 0.25)",z="#ef4444"):C==="unkeyed"&&(E="rgba(0, 113, 227, 0.22)",z="#0071e3"),a.jsx("button",{type:"button",onClick:()=>N(G),style:{padding:"4px 0",fontSize:11,fontWeight:700,borderRadius:6,border:G===S?"2px solid var(--prism-accent)":"1px solid var(--glass-border)",background:E,color:z,cursor:"pointer"},children:G},G)})})]})]})]}),d==="sheet"&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"glass-card no-print",style:{padding:14,display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[a.jsxs("div",{style:{position:"relative",minWidth:200,flex:"1 1 210px",maxWidth:300},children:[a.jsx(Sx,{size:14,style:{position:"absolute",left:12,top:12,opacity:.6}}),a.jsx("input",{className:"prism-input",style:{paddingLeft:32},value:v,onChange:G=>{f(G.target.value),U(0)},placeholder:"Search stem or syllabus topic..."})]}),a.jsxs("select",{className:"prism-select",style:{width:"auto"},value:g,onChange:G=>M(G.target.value),children:[a.jsx("option",{value:"ALL",children:"All Types"}),a.jsx("option",{value:"MCQ",children:"MCQ"}),a.jsx("option",{value:"MSQ",children:"MSQ"}),a.jsx("option",{value:"NAT",children:"NAT"})]}),a.jsxs("select",{className:"prism-select",style:{width:"auto"},value:_,onChange:G=>T(G.target.value),children:[a.jsx("option",{value:"ALL",children:"All Difficulty"}),a.jsx("option",{value:"Easy",children:"Easy"}),a.jsx("option",{value:"Medium",children:"Medium"}),a.jsx("option",{value:"Hard",children:"Hard"})]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:6,fontSize:12.5,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:y,onChange:G=>w(G.target.checked)}),"Show Out-of-Syllabus"]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>window.print(),children:[a.jsx(p1,{size:14})," Print"]})]}),A?a.jsxs("div",{className:"glass-card",style:{padding:40,textAlign:"center"},children:["Loading ",c,"..."]}):a.jsxs("div",{className:`paper-split-layout ${pe?"answer-open":""}`,children:[a.jsx("div",{className:"paper-left-pane",children:a.jsxs("div",{className:"paper-sheet-container",style:{padding:"26px 30px",maxWidth:"100%",fontSize:(i==null?void 0:i.paperFontSize)||15},children:[a.jsxs("div",{className:"paper-sheet-header",children:[a.jsxs("h2",{children:["GATE ",(Qe=h==null?void 0:h.paper)==null?void 0:Qe.year," — ",e," (",t,")"]}),a.jsxs("div",{className:"paper-sheet-meta",children:[a.jsxs("span",{children:["Paper: ",c]}),a.jsxs("span",{children:["Extraction: ",(qe=h==null?void 0:h.paper)==null?void 0:qe.extractionMethod]}),a.jsxs("span",{children:["Questions: ",$.length]})]})]}),bt.length>0&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"paper-section-banner",children:"Section A: General Aptitude (GA)"}),bt.map(G=>{const C=$.findIndex(E=>E.qid===G.qid);return a.jsx($m,{q:G,isActive:(se==null?void 0:se.qid)===G.qid,onSelect:()=>U(C),bookmarked:he.has(G.qid),onToggleBookmark:s,showConfidence:(i==null?void 0:i.showConfidenceBadges)!==!1},G.qid)})]}),Ce.length>0&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"paper-section-banner",children:["Section B: ",e," (",t,")"]}),Ce.map(G=>{const C=$.findIndex(E=>E.qid===G.qid);return a.jsx($m,{q:G,isActive:(se==null?void 0:se.qid)===G.qid,onSelect:()=>U(C),bookmarked:he.has(G.qid),onToggleBookmark:s,showConfidence:(i==null?void 0:i.showConfidenceBadges)!==!1},G.qid)})]})]})}),a.jsx("div",{className:"solver-pane glass-card prism-edge",style:{padding:20},children:se?a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8},children:[a.jsxs("span",{className:"prism-tag blue",children:["Q.",se.qNum," (",B+1,"/",$.length,")"]}),a.jsxs("div",{style:{display:"flex",gap:5},children:[a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:B<=0,onClick:()=>U(G=>G-1),children:[a.jsx(Ql,{size:14})," Prev"]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",disabled:B>=$.length-1,onClick:()=>U(G=>G+1),children:["Next ",a.jsx(Zl,{size:14})]})]})]}),a.jsx("div",{style:{fontSize:13.5,whiteSpace:"pre-wrap",maxHeight:160,overflowY:"auto"},children:se.stem}),se.options&&Object.keys(se.options).length>0?a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:["A","B","C","D"].map(G=>se.options[G]?a.jsxs("label",{className:"glass-subcard",style:{padding:"8px 10px",display:"flex",gap:8,cursor:"pointer"},children:[a.jsx("input",{type:se.qType==="MSQ"?"checkbox":"radio",name:`s_${se.qid}`,checked:se.qType==="MSQ"?Array.isArray(He)&&He.includes(G):He===G,onChange:()=>se.qType==="MSQ"?xt(se.qid,G):j(C=>({...C,[se.qid]:G}))}),a.jsxs("span",{style:{fontSize:13},children:[a.jsxs("strong",{children:["(",G,")"]})," ",se.options[G]]})]},G):null)}):a.jsx("input",{className:"prism-input",value:He||"",onChange:G=>j(C=>({...C,[se.qid]:G.target.value})),placeholder:"Enter NAT value..."}),a.jsx("textarea",{className:"prism-textarea",rows:2,value:q[se.qid]||"",onChange:G=>ne(C=>({...C,[se.qid]:G.target.value})),placeholder:"Rough work..."}),a.jsxs("button",{className:"btn-prism-primary",style:{justifyContent:"center"},disabled:oe,onClick:jt,children:[a.jsx(h1,{size:14})," ",pe?"Hide Answer":"Show Answer & Details"]}),a.jsx("div",{className:`answer-slide-drawer ${pe?"open":""}`,children:je&&a.jsxs("div",{className:"glass-subcard",style:{padding:12,fontSize:13},children:[je.officialAnswer&&a.jsxs("div",{style:{marginBottom:6},children:[a.jsx("strong",{children:"Key:"})," ",je.officialAnswer]}),a.jsx("div",{style:{whiteSpace:"pre-wrap"},children:je.explanation})]})})]}):a.jsx("div",{style:{padding:20,textAlign:"center"},className:"prism-muted",children:"No parsed text questions available. Use Original PDF + Confirm & Solve view."})})]})]}),d==="raw"&&a.jsxs("div",{className:"glass-card",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:12,flexWrap:"wrap",gap:8},children:[a.jsxs("strong",{children:["Extracted Plain Text: data/extracted_fields/",t,"/",c,".txt"]}),a.jsxs("span",{className:"prism-tag",children:["Method: ",(ye=h==null?void 0:h.paper)==null?void 0:ye.extractionMethod," • ",(Oe=(ot=h==null?void 0:h.paper)==null?void 0:ot.textChars)==null?void 0:Oe.toLocaleString()," chars"]})]}),a.jsx("pre",{className:"paper-raw-text",children:(h==null?void 0:h.rawText)||"No extracted text available."})]})]})}function $m({q:t,isActive:e,onSelect:n,bookmarked:i,onToggleBookmark:r,showConfidence:s=!0}){const o=t.options||{};return a.jsxs("div",{className:`paper-question-block ${e?"active-q":""}`,style:{cursor:"pointer"},onClick:n,children:[a.jsxs("div",{className:"paper-q-header",children:[a.jsxs("span",{className:"paper-q-num",children:["Q.",t.qNum," ",a.jsxs("span",{style:{fontWeight:500,fontSize:12,opacity:.75},children:["(",t.qType," • ",t.marks,"m)"]})]}),a.jsxs("div",{className:"paper-q-badges",children:[t.answer&&a.jsxs("span",{className:"paper-q-badge",style:{background:"#dcfce7",color:"#166534",borderColor:"#86efac"},children:["Key: ",t.answer]}),s&&a.jsxs("span",{className:"paper-q-badge syl",children:[a.jsx(Ws,{size:10,style:{marginRight:3,verticalAlign:"middle"}}),t.syllabusCode," (",Math.round((t.mlConfidence||0)*100),"%)"]}),a.jsxs("button",{className:"paper-q-badge no-print",style:{cursor:"pointer",background:i?"#fef3c7":void 0,color:i?"#b45309":void 0},onClick:l=>{l.stopPropagation(),r&&r(t)},children:[a.jsx(fx,{size:10,style:{verticalAlign:"middle",marginRight:2}}),i?"Saved":"Save"]})]})]}),a.jsx("div",{className:"paper-q-stem",children:t.stem}),Object.keys(o).length>0&&a.jsx("div",{className:"paper-options-grid",children:["A","B","C","D"].map(l=>o[l]?a.jsxs("div",{className:"paper-option-item",children:[a.jsxs("span",{className:"paper-option-label",children:["(",l,")"]}),a.jsx("span",{children:o[l]})]},l):null)})]})}function rb({blueprint:t=[]}){const[e,n]=K.useState(11),[i,r]=K.useState(48),[s,o]=K.useState(null),l=e+i,c=Math.min(1e3,Math.max(120,Math.round(350+(l-28.5)/(76-28.5)*550)));let u="Below Qualifying Cutoff (~28.5 Marks)",h="Focus on PYQ Drilling & Conceptual Clarity",m="#ef4444";l>=74?(u="AIR 1 – 80",h="IISc Bengaluru / IIT Bombay / IIT Madras (Top CS)",m="#10b981"):l>=62?(u="AIR 80 – 350",h="Old IITs (IIT Delhi, Kanpur, Kharagpur, Roorkee)",m="#0071e3"):l>=50?(u="AIR 350 – 1,200",h="IIT Hyderabad, Guwahati, BHU, Top NITs",m="#6366f1"):l>=38?(u="AIR 1,200 – 4,500",h="NIT Trichy, Surathkal, Warangal / New IITs / IIITs",m="#0ea5e9"):l>=28.5&&(u="AIR 4,500 – 16,000 (GATE Qualified)",h="State Govt / NITs / PSU Shortlists (with higher score)",m="#f59e0b");const d=Math.max(14,...t.map(p=>Math.max(p.officialTargetMarks||0,p.mlPredicted2027Marks||0)));return a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12,flexWrap:"wrap",gap:8},children:[a.jsxs("h3",{style:{margin:0,display:"flex",alignItems:"center",gap:8,fontSize:17},children:[a.jsx(Z_,{size:18,color:"#0071e3"}),"GATE 2027 Weightage: Target vs ML Forecast"]}),a.jsxs("div",{style:{display:"flex",gap:10,fontSize:11.5},children:[a.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[a.jsx("span",{style:{width:10,height:10,borderRadius:3,background:"rgba(148,163,184,0.6)",display:"inline-block"}}),"Official"]}),a.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[a.jsx("span",{style:{width:10,height:10,borderRadius:3,background:"#0071e3",display:"inline-block"}}),"ML 2027"]})]})]}),a.jsx("div",{style:{width:"100%",overflowX:"auto"},children:a.jsxs("svg",{viewBox:"0 0 640 245",style:{width:"100%",height:"auto",minWidth:440},children:[[0,5,10,15].map(p=>{const y=200-p/d*170;return a.jsxs("g",{children:[a.jsx("line",{x1:"32",y1:y,x2:"625",y2:y,stroke:"rgba(148,163,184,0.25)",strokeDasharray:"3,3"}),a.jsxs("text",{x:"24",y:y+4,fontSize:"10",fill:"currentColor",opacity:"0.6",textAnchor:"end",children:[p,"m"]})]},p)}),t.map((p,y)=>{const w=42+y*41.5,v=(p.officialTargetMarks||0)/d*170,f=(p.mlPredicted2027Marks||0)/d*170,g=s===p.code;return a.jsxs("g",{onMouseEnter:()=>o(p.code),onMouseLeave:()=>o(null),style:{cursor:"pointer"},children:[a.jsx("rect",{x:w,y:200-v,width:"13",height:Math.max(2,v),rx:"3",fill:"rgba(148,163,184,0.55)"}),a.jsx("rect",{x:w+15,y:200-f,width:"13",height:Math.max(2,f),rx:"3",fill:g?"#6366f1":"#0071e3"}),a.jsx("text",{x:w+14,y:"218",fontSize:"9.5",fontWeight:g?"700":"500",fill:"currentColor",opacity:g?"1":"0.75",textAnchor:"middle",children:p.code})]},p.code)})]})}),a.jsx("div",{style:{fontSize:12.5,minHeight:20},className:"prism-muted",children:s?(()=>{const p=t.find(y=>y.code===s);return p?`${p.code} (${p.title}): Official ~${p.officialTargetMarks}m | ML 2027 Forecast: ${p.mlPredicted2027Marks}m (${p.historicalQuestions} PYQs)`:""})():"Hover any bar to compare official syllabus target vs ML 25-year Ridge forecast."})]}),a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 12px",display:"flex",alignItems:"center",gap:8,fontSize:17},children:[a.jsx(v1,{size:18,color:"#6366f1"}),"GATE 2027 Score & AIR Rank Predictor"]}),a.jsx("p",{style:{margin:"0 0 16px",fontSize:13},className:"prism-muted",children:"Simulate your target GA + CS marks to estimate your normalized GATE Score (/1000) and All-India Rank admission tier."}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:14},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:4},children:[a.jsx("span",{children:"General Aptitude (GA) Target"}),a.jsxs("strong",{children:[e," / 15 Marks"]})]}),a.jsx("input",{type:"range",min:"0",max:"15",step:"0.5",value:e,onChange:p=>n(Number(p.target.value)),style:{width:"100%",accentColor:"#0071e3"}})]}),a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:4},children:[a.jsx("span",{children:"CS Core + Engg. Math Target"}),a.jsxs("strong",{children:[i," / 85 Marks"]})]}),a.jsx("input",{type:"range",min:"0",max:"85",step:"0.5",value:i,onChange:p=>r(Number(p.target.value)),style:{width:"100%",accentColor:"#6366f1"}})]})]}),a.jsxs("div",{className:"glass-subcard",style:{marginTop:18,padding:16,display:"flex",flexDirection:"column",gap:8},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8},children:[a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Projected Raw Marks"}),a.jsxs("div",{style:{fontSize:26,fontWeight:800,color:m},children:[l.toFixed(1)," ",a.jsx("span",{style:{fontSize:14,opacity:.7},children:"/ 100"})]})]}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Est. GATE Score"}),a.jsxs("div",{style:{fontSize:26,fontWeight:800},children:[c," ",a.jsx("span",{style:{fontSize:13,opacity:.7},children:"/ 1000"})]})]})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginTop:4},children:[a.jsx(dx,{size:16,color:m}),a.jsx("strong",{style:{fontSize:14,color:m},children:u})]}),a.jsxs("div",{style:{fontSize:12.5},className:"prism-muted",children:[a.jsx(w1,{size:13,style:{verticalAlign:"middle",marginRight:5}}),h]})]})]})]})}function sb({activeField:t="CS",fieldName:e="Computer Science & IT",mlMetrics:n,verificationReport:i,onRetrained:r}){var A,x,S,N,R,P,O,V,D,I,B;const[s,o]=K.useState("Consider a 4-way set-associative cache of size 64 KB with 64-byte blocks and 32-bit physical addresses. Find the number of tag bits."),[l,c]=K.useState(null),[u,h]=K.useState(!1),[m,d]=K.useState(!1),p=async()=>{if(s.trim()){h(!0);try{const U=await ht.classifyQuestion(s);c(U)}catch(U){c({error:U.message})}finally{h(!1)}}},y=async()=>{d(!0);try{await ht.retrainMl(),await r()}finally{d(!1)}},w=n==null?void 0:n.evaluation,v=n==null?void 0:n.split40_60,f=n==null?void 0:n.marksModel,g=n==null?void 0:n.trainingStats,M=(n==null?void 0:n.classes)||[],_=(w==null?void 0:w.confusionMatrix)||[],T=Math.max(1,..._.flat());return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsxs("div",{className:"glass-card prism-edge",style:{padding:26},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:14},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag purple",children:[a.jsx(Ed,{size:14})," Trained on 25 Years of GATE CS PDFs (Converted to Text)"]}),a.jsxs("h1",{style:{margin:"10px 0 6px",fontSize:25},children:["[",t,"] ",e," — ML Prediction Suite & Pattern Analyzer"]}),(n==null?void 0:n.pattern)&&a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:8},children:[a.jsxs("span",{className:"prism-tag blue",children:["Exam Pattern: ",n.pattern.gaQuestionsPerPaper," GA + ",n.pattern.coreQuestionsPerPaper," Core = 100 Marks"]}),a.jsxs("span",{className:"prism-tag green",children:["MCQ: ",n.pattern.mcqPct,"%"]}),a.jsxs("span",{className:"prism-tag purple",children:["NAT: ",n.pattern.natPct,"%"]}),a.jsxs("span",{className:"prism-tag amber",children:["MSQ: ",n.pattern.msqPct,"%"]}),(n==null?void 0:n.branchClassifier)&&a.jsxs("span",{className:"prism-tag",children:["35-Field Branch Classifier CV: ",(n.branchClassifier.accuracy*100).toFixed(1),"%"]})]}),a.jsxs("p",{style:{margin:0,fontSize:13.5,maxWidth:820},className:"prism-muted",children:[a.jsx("strong",{children:"Architecture:"})," ",(n==null?void 0:n.architecture)||"TF-IDF + Balanced-NB + Class-Weighted LogReg + CosineCentroid + Ridge Trend"]})]}),a.jsxs("button",{className:"btn-prism-glass",disabled:m,onClick:y,children:[a.jsx(yx,{size:15}),m?"Retraining on Corpus...":"Retrain All 3 ML Models"]})]}),a.jsxs("div",{className:"prism-grid-4",style:{marginTop:18},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Model 1: Topic CV Accuracy"}),a.jsx("div",{style:{fontSize:28,fontWeight:800,color:"#0071e3"},children:w?`${(w.accuracy*100).toFixed(2)}%`:"—"}),a.jsxs("div",{style:{fontSize:12,color:"#10b981",fontWeight:600},children:["Macro-F1: ",w?`${(w.macroF1*100).toFixed(2)}%`:"—"]}),v&&a.jsxs("div",{style:{fontSize:11.5,marginTop:4,color:"#38bdf8",fontWeight:600},children:["40/60 Split Acc: ",(v.accuracy*100).toFixed(2),"% (",v.trainSamples,"tr / ",v.testSamples,"te)"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Model 2: Marks (1m vs 2m) CV"}),a.jsx("div",{style:{fontSize:28,fontWeight:800,color:"#6366f1"},children:f!=null&&f.cvAccuracy?`${(f.cvAccuracy*100).toFixed(2)}%`:"—"}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:["Trained on ",(f==null?void 0:f.samples)??0," digital Qs"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Training Corpus"}),a.jsx("div",{style:{fontSize:28,fontWeight:800},children:(g==null?void 0:g.totalCorpusQuestions)??"—"}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(g==null?void 0:g.highConfidenceTrainingSamples)??0," labeled + ",(g==null?void 0:g.syllabusAnchorSamples)??0," anchors"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"TF-IDF Vocabulary"}),a.jsx("div",{style:{fontSize:28,fontWeight:800},children:((A=g==null?void 0:g.vocabSize)==null?void 0:A.toLocaleString())??"—"}),a.jsxs("div",{style:{fontSize:12,color:"#ef4444",fontWeight:600},children:[(g==null?void 0:g.outOfSyllabusFiltered)??0," out-of-syllabus rejected"]})]})]})]}),a.jsx(rb,{blueprint:(n==null?void 0:n.blueprint2027)||[]}),i&&a.jsxs("div",{className:"glass-card prism-edge",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 8px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(Ai,{size:18,color:"#10b981"}),"3-Pass Answer Key & ML Prediction Audit (",i.totalKeyedQuestions," Keyed Questions / ",i.keyedPapersCount," Papers)"]}),a.jsxs("div",{className:"prism-grid-3",style:{marginTop:12},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Pass 1: Key & Marking Integrity"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800,color:"#10b981",marginTop:4},children:[(x=i.pass1_keyAndMarkingIntegrity)==null?void 0:x.ratePct,"%"]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(S=i.pass1_keyAndMarkingIntegrity)==null?void 0:S.passed," / ",(N=i.pass1_keyAndMarkingIntegrity)==null?void 0:N.total," verified"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Pass 2: MCQ Option Alignment"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800,color:"#0071e3",marginTop:4},children:[(R=i.pass2_optionAndPaperAlignment)==null?void 0:R.ratePct,"%"]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(P=i.pass2_optionAndPaperAlignment)==null?void 0:P.passed," / ",(O=i.pass2_optionAndPaperAlignment)==null?void 0:O.total," options matched"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Pass 3: ML Syllabus Consistency"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800,color:"#6366f1",marginTop:4},children:[(V=i.pass3_mlSyllabusAlignment)==null?void 0:V.ratePct,"%"]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:[(D=i.pass3_mlSyllabusAlignment)==null?void 0:D.passed," / ",(I=i.pass3_mlSyllabusAlignment)==null?void 0:I.total," aligned"]})]})]})]}),((B=n==null?void 0:n.algorithmBenchmarks)==null?void 0:B.length)>0&&a.jsxs("div",{className:"glass-card prism-edge",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 6px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(Ed,{size:18,color:"#6366f1"}),"Multi-Algorithm 5-Fold Cross-Validation Leaderboard (",t,")"]}),a.jsx("p",{style:{margin:"0 0 12px",fontSize:13},className:"prism-muted",children:"Long-run benchmark comparing 5 distinct ML architectures + Stacked Meta-Ensemble on the same stratified folds."}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Rank"}),a.jsx("th",{children:"ML Algorithm"}),a.jsx("th",{children:"5-Fold CV Accuracy"}),a.jsx("th",{children:"Macro-F1 Score"}),a.jsx("th",{children:"Training Time"})]})}),a.jsx("tbody",{children:n.algorithmBenchmarks.map((U,H)=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsxs("strong",{children:["#",H+1]})}),a.jsxs("td",{children:[a.jsx("strong",{children:U.algorithm}),H===0&&a.jsx("span",{className:"prism-tag green",style:{marginLeft:8},children:"Best"})]}),a.jsx("td",{children:a.jsxs("strong",{children:[(U.accuracy*100).toFixed(2),"%"]})}),a.jsxs("td",{children:[(U.macroF1*100).toFixed(2),"%"]}),a.jsxs("td",{children:[U.cvSeconds,"s"]})]},U.algorithm))})]})})]}),a.jsxs("div",{className:"glass-card prism-edge",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8},children:[a.jsx(Ws,{size:18,color:"#0071e3"}),a.jsx("h2",{style:{margin:0,fontSize:20},children:"Live GATE 2027 Syllabus Boundary, Topic & Marks Predictor"})]}),a.jsx("p",{style:{margin:"0 0 12px",fontSize:13.5},className:"prism-muted",children:"Paste any question below to predict its GATE 2027 syllabus section, expected marks tier (1m vs 2m), and verify whether it passes the strict Out-of-Syllabus Gate."}),a.jsx("textarea",{className:"prism-textarea",rows:3,value:s,onChange:U=>o(U.target.value)}),a.jsxs("div",{style:{display:"flex",gap:10,marginTop:10,flexWrap:"wrap"},children:[a.jsxs("button",{className:"btn-prism-primary",disabled:u,onClick:p,children:[a.jsx(fh,{size:16}),u?"Predicting...":"Predict Topic, Marks & Syllabus Gate"]}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o("Compute the cyclomatic complexity of a control flow graph in software engineering testing using COCOMO."),children:"Test Out-of-Syllabus Example"}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o("Find the conflict serializability precedence graph and B+ tree order for a relational database transaction."),children:"Test DBMS Example"})]}),l&&!l.error&&a.jsxs("div",{className:"glass-subcard",style:{marginTop:16,padding:18,borderColor:l.inSyllabus?"rgba(16,185,129,0.45)":"rgba(239,68,68,0.45)"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[l.inSyllabus?a.jsxs("span",{className:"prism-tag green",children:[a.jsx(Ai,{size:14})," IN GATE 2027 SYLLABUS"]}):a.jsxs("span",{className:"prism-tag red",children:[a.jsx(ph,{size:14})," OUT OF GATE 2027 SYLLABUS — BLOCKED"]}),a.jsxs("strong",{style:{fontSize:16},children:[l.predictedCode,": ",l.predictedTitle]}),a.jsxs("span",{className:"prism-tag blue",children:["Confidence: ",(l.confidence*100).toFixed(1),"%"]}),l.predictedMarks&&a.jsxs("span",{className:"prism-tag amber",children:[a.jsx(a1,{size:13})," Est. ",l.predictedMarks,"-Mark Tier"]})]}),l.outOfSyllabusReason&&a.jsxs("div",{style:{marginTop:8,color:"#ef4444",fontSize:13.5,fontWeight:600},children:["Boundary Gate Reason: ",l.outOfSyllabusReason]}),a.jsx("div",{style:{display:"flex",gap:10,marginTop:10,flexWrap:"wrap"},children:(l.top3||[]).map(U=>a.jsxs("span",{className:"prism-tag",children:[U.code," (",U.title,"): ",(U.probability*100).toFixed(1),"%"]},U.code))})]})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 12px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(ux,{size:18,color:"#0071e3"}),"GATE 2027 Predicted Blueprint (Ridge Trend)"]}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Section"}),a.jsx("th",{children:"Hist Qs"}),a.jsx("th",{children:"Recent (22–26)"}),a.jsx("th",{children:"ML 2027 Marks"})]})}),a.jsx("tbody",{children:((n==null?void 0:n.blueprint2027)||[]).map(U=>a.jsxs("tr",{children:[a.jsxs("td",{children:[a.jsx("strong",{children:U.code})," ",U.title]}),a.jsx("td",{children:U.historicalQuestions}),a.jsxs("td",{children:[U.recent2022_2026Marks,"m"]}),a.jsx("td",{children:a.jsxs("span",{className:"prism-tag purple",children:[U.mlPredicted2027Marks,"m"]})})]},U.code))})]})})]}),a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("h3",{style:{margin:"0 0 12px",display:"flex",alignItems:"center",gap:8},children:[a.jsx(Kr,{size:18,color:"#10b981"}),"Per-Section Precision / Recall / F1 (5-Fold CV)"]}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Class"}),a.jsx("th",{children:"Support"}),a.jsx("th",{children:"Precision"}),a.jsx("th",{children:"Recall"}),a.jsx("th",{children:"F1"})]})}),a.jsx("tbody",{children:((w==null?void 0:w.perClass)||[]).map(U=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsx("strong",{children:U.code})}),a.jsx("td",{children:U.support}),a.jsxs("td",{children:[(U.precision*100).toFixed(1),"%"]}),a.jsxs("td",{children:[(U.recall*100).toFixed(1),"%"]}),a.jsx("td",{children:a.jsxs("strong",{children:[(U.f1*100).toFixed(1),"%"]})})]},U.code))})]})})]})]}),_.length>0&&a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsx("h3",{style:{margin:"0 0 12px"},children:"14 × 14 Syllabus Confusion Matrix (Out-of-Fold CV)"}),a.jsx("div",{style:{overflowX:"auto"},children:a.jsxs("table",{style:{borderCollapse:"collapse",fontSize:11.5,width:"100%"},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{style:{padding:6,textAlign:"left"},children:"True \\ Pred"}),M.map(U=>a.jsx("th",{style:{padding:6,textAlign:"center"},children:U},U))]})}),a.jsx("tbody",{children:_.map((U,H)=>a.jsxs("tr",{children:[a.jsx("td",{style:{padding:6,fontWeight:700},children:M[H]}),U.map((j,q)=>{const ne=j/T,fe=H===q,Ie=fe?`rgba(16, 185, 129, ${.14+ne*.72})`:j>0?`rgba(239, 68, 68, ${.14+ne*.52})`:"transparent";return a.jsx("td",{style:{padding:6,textAlign:"center",background:Ie,border:"1px solid rgba(148,163,184,0.22)",fontWeight:fe?700:400},children:j},q)})]},M[H]))})]})})]})]})}const ab=[{code:"CS-1",title:"Discrete Math & Probability",formulas:["Euler Planar Formula: V - E + F = 2 (connected planar graph); E <= 3V - 6","Bayes Theorem: P(A|B) = P(B|A)P(A) / P(B); Variance Var(X) = E[X²] - (E[X])²","Poisson: P(X=k) = (e^-λ λ^k)/k!, Mean = Var = λ; Exponential Mean = 1/λ","Eigenvalues of f(A): f(λ); det(A) = Π λ_i; trace(A) = Σ λ_i"]},{code:"CS-2",title:"Digital Logic & IEEE 754",formulas:["n-bit 2's Complement Range: -2^(n-1) to +(2^(n-1) - 1)","Boolean: A + A'B = A + B; (A+B)(A+C) = A + BC; De Morgan: (AB)' = A' + B'","IEEE-754 Single (32-bit): 1 Sign + 8 Exp (bias 127) + 23 Mantissa: (-1)^S × 1.M × 2^(E-127)","Mod-N Ripple Counter needs ceil(log2(N)) flip-flops"]},{code:"CS-3",title:"COA: Cache & Pipelining",formulas:["Address = [Tag | Index | Block Offset]; Offset = log2(Block Size), Index = log2(#Sets)","k-stage Pipeline Speedup S = (k · n) / (k + n - 1) -> k as n -> ∞","Effective CPI = Base CPI + Stall Cycles/Inst; AMAT = Hit Time + Miss Rate × Miss Penalty","DMA Cycle Stealing vs Burst Mode: Data transfer rate = Bus Width / Bus Cycle"]},{code:"CS-4 / CS-5",title:"DS, Algorithms & Recurrences",formulas:["Master Theorem: T(n) = aT(n/b) + Θ(n^d): compare log_b(a) vs d","Binary Tree: Leaf nodes n0 = n2 + 1; Max nodes at height h = 2^(h+1) - 1","Sorting Worst Case: Merge/Heap = Θ(n log n); Quick/Insertion = Θ(n²)","Dijkstra (Min-Heap): O((V+E) log V); Bellman-Ford: O(VE); Floyd-Warshall: O(V³)"]},{code:"CS-6 / CS-7",title:"TOC & Compiler Design",formulas:["Closure: Regular closed under Union, Concat, Kleene*, Complement, Intersection, Reversal","CFL NOT closed under Intersection and Complement (DCFL closed under Complement)","Parser Power: LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)","LL(1) requires no Left Recursion, Left Factored, disjoint FIRST/FOLLOW sets"]},{code:"CS-8",title:"Operating Systems",formulas:["Turnaround = Completion - Arrival; Waiting = Turnaround - Burst","Effective Memory Access Time (TLB): EMAT = α(t_TLB + t_mem) + (1-α)(t_TLB + 2·t_mem)","Page Fault EMAT = (1-p)·t_mem + p·t_pagefault; Multi-level page table reduces memory","Deadlock Avoidance (Banker's): Safe sequence exists => No deadlock"]},{code:"CS-9",title:"Databases & Transactions",formulas:["BCNF: For every X -> Y (non-trivial), X must be a Superkey","3NF: X -> Y either X is Superkey OR Y is a Prime Attribute","Conflict Serializability: Precedence graph must be acyclic (DAG)","B+ Tree Order p: Max pointers = p, Max keys = p-1; Leaf has data pointers + next pointer"]},{code:"CS-10",title:"Computer Networks",formulas:["Transmission Delay Tt = L / BW; Propagation Delay Tp = d / v; Efficiency (Stop&Wait) = 1 / (1 + 2a), a = Tp/Tt","Go-Back-N max window = 2^k - 1; Selective Repeat max window = 2^(k-1)","IPv4 Fragmentation: Fragment Offset is in units of 8 bytes; Payload must be multiple of 8","TCP Throughput <= W_max / RTT; Slow Start doubles cwnd per RTT until ssthresh"]}],_a=[{id:"BLZ-1",code:"CS-3",stem:"A direct-mapped cache has 256 KB capacity with 64-byte block size. For a 32-bit physical address, how many bits are used for the TAG?",options:{A:"14",B:"16",C:"18",D:"12"},ans:"A",exp:"256 KB / 64 B = 4096 blocks => Index = 12 bits. Offset = log2(64) = 6 bits. Tag = 32 - 12 - 6 = 14 bits."},{id:"BLZ-2",code:"CS-8",stem:"If TLB hit ratio is 90%, TLB access time is 10 ns, and main memory access time is 100 ns (single-level paging), what is the Effective Memory Access Time (ns)?",options:{A:"110 ns",B:"120 ns",C:"130 ns",D:"140 ns"},ans:"B",exp:"EMAT = 0.9*(10 + 100) + 0.1*(10 + 200) = 99 + 21 = 120 ns."},{id:"BLZ-3",code:"CS-9",stem:"Which normal form eliminates all partial functional dependencies of non-prime attributes on candidate keys, while still permitting transitive dependencies?",options:{A:"1NF",B:"2NF",C:"3NF",D:"BCNF"},ans:"B",exp:"2NF eliminates partial dependencies; 3NF eliminates transitive dependencies."},{id:"BLZ-4",code:"CS-10",stem:"In Selective Repeat ARQ with 4-bit sequence numbers, what is the maximum sender window size?",options:{A:"15",B:"16",C:"8",D:"7"},ans:"C",exp:"Selective Repeat max window = 2^(k-1) = 2^(4-1) = 8."},{id:"BLZ-5",code:"GA-3",stem:"In a knock-out tournament with 128 players and no ties, how many total matches are needed to determine the champion?",options:{A:"128",B:"127",C:"64",D:"63"},ans:"B",exp:"Each match eliminates 1 player; 127 eliminations require 127 matches."}];function ob({bookmarks:t=[],onRemoveBookmark:e,onClearBookmarks:n}){const[i,r]=K.useState("formulas"),[s,o]=K.useState(0),[l,c]=K.useState({}),u=_a[s],h=l[u.id],m=_a.filter(d=>l[d.id]===d.ans).length;return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsx("div",{className:"glass-card prism-edge",style:{padding:24},children:a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag purple",children:[a.jsx(mh,{size:14})," High-Yield Revision Suite"]}),a.jsx("h1",{style:{margin:"8px 0 4px",fontSize:25},children:"Formula Vault, 5-Min Quick Blitz & Saved Bookmarks"}),a.jsx("p",{style:{margin:0,fontSize:13.5},className:"prism-muted",children:"Rapidly revise GATE 2027 formulas, drill 60-second conceptual questions, and review your bookmarked PYQs."})]}),a.jsxs("div",{className:"prism-nav-pills",children:[a.jsxs("button",{className:`prism-pill ${i==="formulas"?"active":""}`,onClick:()=>r("formulas"),children:[a.jsx(Y_,{size:14})," Formula Vault (8)"]}),a.jsxs("button",{className:`prism-pill ${i==="blitz"?"active":""}`,onClick:()=>r("blitz"),children:[a.jsx(s1,{size:14})," Quick Blitz (5 Qs)"]}),a.jsxs("button",{className:`prism-pill ${i==="bookmarks"?"active":""}`,onClick:()=>r("bookmarks"),children:[a.jsx(fx,{size:14})," Bookmarks (",t.length,")"]})]})]})}),i==="formulas"&&a.jsx("div",{className:"prism-grid-2",children:ab.map(d=>a.jsxs("div",{className:"glass-card glass-card-hover",style:{padding:20},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:10},children:[a.jsx("span",{className:"prism-tag blue",children:d.code}),a.jsx("h3",{style:{margin:0,fontSize:17},children:d.title})]}),a.jsx("ul",{style:{margin:0,paddingLeft:18,display:"flex",flexDirection:"column",gap:8,fontSize:13.5,lineHeight:1.5},children:d.formulas.map((p,y)=>a.jsx("li",{children:p},y))})]},d.code))}),i==="blitz"&&a.jsxs("div",{className:"glass-card prism-edge",style:{padding:26,maxWidth:820,margin:"0 auto",width:"100%"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[a.jsxs("span",{className:"prism-tag blue",children:["Question ",s+1," / ",_a.length]}),a.jsx("span",{className:"prism-tag purple",children:u.code})]}),a.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center"},children:[a.jsxs("span",{className:"prism-tag green",children:["Score: ",m," / ",_a.length]}),a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>{c({}),o(0)},children:[a.jsx(_x,{size:13})," Reset"]})]})]}),a.jsx("p",{style:{fontSize:16,fontWeight:600,lineHeight:1.55,margin:"0 0 16px"},children:u.stem}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:["A","B","C","D"].map(d=>{const p=h===d,y=u.ans===d;let w="var(--glass-surface-subtle)",v="var(--glass-border)";return h&&(y?(w="rgba(16, 185, 129, 0.18)",v="#10b981"):p&&(w="rgba(239, 68, 68, 0.18)",v="#ef4444")),a.jsxs("button",{onClick:()=>c(f=>({...f,[u.id]:d})),style:{textAlign:"left",padding:"12px 16px",borderRadius:14,border:`1.5px solid ${v}`,background:w,color:"var(--prism-ink)",fontSize:14.5,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsxs("span",{children:[a.jsxs("strong",{children:["(",d,")"]})," ",u.options[d]]}),h&&y&&a.jsx(Kr,{size:18,color:"#10b981"}),h&&p&&!y&&a.jsx(Td,{size:18,color:"#ef4444"})]},d)})}),h&&a.jsxs("div",{className:"glass-subcard",style:{marginTop:16,padding:14,fontSize:13.5},children:[a.jsx("strong",{children:"Explanation:"})," ",u.exp]}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginTop:18},children:[a.jsx("button",{className:"btn-prism-glass btn-prism-sm",disabled:s===0,onClick:()=>o(d=>d-1),children:"Previous"}),a.jsx("button",{className:"btn-prism-primary",style:{padding:"7px 16px",fontSize:13},disabled:s===_a.length-1,onClick:()=>o(d=>d+1),children:"Next Question"})]})]}),i==="bookmarks"&&a.jsxs("div",{className:"glass-card",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("h3",{style:{margin:0},children:["Saved Revision Bookmarks (",t.length,")"]}),t.length>0&&a.jsxs("button",{className:"btn-prism-glass btn-prism-sm",onClick:n,children:[a.jsx(E1,{size:13})," Clear All"]})]}),t.length===0?a.jsxs("p",{className:"prism-muted",children:["No questions bookmarked yet. Open the ",a.jsx("strong",{children:"25-Year Papers"})," tab and click the Bookmark icon on any tricky question to save it here for final revision."]}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:t.map(d=>a.jsxs("div",{className:"glass-subcard",style:{padding:16},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:10,marginBottom:6},children:[a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[a.jsxs("span",{className:"prism-tag blue",children:[d.paperId," Q.",d.qNum]}),a.jsxs("span",{className:"prism-tag purple",children:[d.syllabusCode,": ",d.syllabusTitle]})]}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>e(d.qid),children:"Remove"})]}),a.jsx("div",{style:{fontSize:14,whiteSpace:"pre-wrap"},children:d.stem})]},d.qid))})]})]})}function al(t){const e=Math.max(0,Math.floor(t||0)),n=Math.floor(e/3600),i=Math.floor(e%3600/60),r=e%60;return n>0?`${n}h ${i}m ${r}s`:i>0?`${i}m ${r}s`:`${r}s`}function lb(t){const e=Math.max(0,Math.floor(t||0)),n=Math.floor(e/3600),i=Math.floor(e%3600/60);return n>0?`${n}h ${i}m`:i>0?`${i}m`:e>0?`${e}s`:""}function Ym(t){return t?new Date(t).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"—"}function cb({calendarData:t,sessionStartTime:e,elapsedSeconds:n,activeField:i,onRefresh:r}){var _;const[s,o]=K.useState(()=>new Date),[l,c]=K.useState(()=>{const T=new Date;return`${T.getFullYear()}-${String(T.getMonth()+1).padStart(2,"0")}-${String(T.getDate()).padStart(2,"0")}`}),[u,h]=K.useState(()=>new Date);K.useEffect(()=>{const T=setInterval(()=>h(new Date),1e3);return()=>clearInterval(T)},[]),K.useEffect(()=>{r&&r()},[]);const m=K.useMemo(()=>{const T=new Map;for(const A of(t==null?void 0:t.days)||[])T.set(A.dateKey,A);return T},[t]),d=s.getFullYear(),p=s.getMonth(),y=s.toLocaleDateString([],{month:"long",year:"numeric"}),w=new Date(d,p,1).getDay(),v=new Date(d,p+1,0).getDate(),f=K.useMemo(()=>((t==null?void 0:t.days)||[]).reduce((T,A)=>T+(A.totalSeconds||0),0),[t]),g=m.get(l),M=[];for(let T=0;T<w;T++)M.push(null);for(let T=1;T<=v;T++)M.push(T);return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20},children:[a.jsxs("div",{className:"glass-card prism-edge",style:{padding:24},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:14},children:[a.jsxs("div",{children:[a.jsxs("span",{className:"prism-tag blue",children:[a.jsx(dh,{size:14})," Live App Clock & Study Time Tracker"]}),a.jsx("h1",{style:{margin:"8px 0 4px",fontSize:25},children:"Study Calendar & Session Activity Log"}),a.jsx("p",{style:{margin:0,fontSize:13.5},className:"prism-muted",children:"Automatically logs when you start and close the app, writing daily study time into your persistent calendar."})]}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsx("div",{style:{fontSize:12},className:"prism-muted",children:"Current Wall Clock"}),a.jsx("div",{style:{fontSize:24,fontWeight:800,fontFamily:"monospace"},children:u.toLocaleTimeString()})]})]}),a.jsxs("div",{className:"prism-grid-4",style:{marginTop:18},children:[a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"App Started At"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,color:"#0071e3",marginTop:4},children:e?e.toLocaleTimeString():"—"}),a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:e?e.toLocaleDateString():""})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Current Session Time"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,color:"#10b981",fontFamily:"monospace",marginTop:4},children:al(n)}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["Active Field: ",i]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Total Logged Study Time"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,color:"#6366f1",marginTop:4},children:al(f)}),a.jsxs("div",{style:{fontSize:11.5},className:"prism-muted",children:["Across ",((t==null?void 0:t.days)||[]).length," active day(s)"]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14},children:[a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Recorded Sessions"}),a.jsx("div",{style:{fontSize:20,fontWeight:800,marginTop:4},children:((t==null?void 0:t.recentSessions)||[]).length}),a.jsx("div",{style:{fontSize:11.5},className:"prism-muted",children:"Auto-saved on close"})]})]})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("h3",{style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[a.jsx(uh,{size:18,color:"#0071e3"})," ",y]}),a.jsxs("div",{style:{display:"flex",gap:6},children:[a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o(new Date(d,p-1,1)),children:a.jsx(Ql,{size:14})}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o(new Date),children:"Today"}),a.jsx("button",{className:"btn-prism-glass btn-prism-sm",onClick:()=>o(new Date(d,p+1,1)),children:a.jsx(Zl,{size:14})})]})]}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(7, 1fr)",gap:6,textAlign:"center",fontSize:11.5,fontWeight:700,marginBottom:6},className:"prism-muted",children:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(T=>a.jsx("div",{children:T},T))}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(7, 1fr)",gap:6},children:M.map((T,A)=>{if(!T)return a.jsx("div",{},`empty-${A}`);const x=`${d}-${String(p+1).padStart(2,"0")}-${String(T).padStart(2,"0")}`,S=m.get(x),N=(S==null?void 0:S.totalSeconds)||0,R=l===x,P=Math.min(.45,N/7200);return a.jsxs("button",{onClick:()=>c(x),style:{minHeight:56,padding:6,borderRadius:12,border:R?"2px solid var(--prism-accent)":"1px solid var(--glass-border)",background:N>0?`rgba(16, 185, 129, ${.12+P})`:"var(--glass-surface-subtle)",color:"var(--prism-ink)",cursor:"pointer",display:"flex",flexDirection:"column",justifyContent:"space-between",alignItems:"flex-start"},children:[a.jsx("span",{style:{fontSize:12.5,fontWeight:700},children:T}),N>0&&a.jsx("span",{style:{fontSize:10.5,fontWeight:700,color:"#10b981"},children:lb(N)})]},x)})})]}),a.jsxs("div",{className:"glass-card",style:{padding:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[a.jsxs("h3",{style:{margin:0,display:"flex",alignItems:"center",gap:8},children:[a.jsx(gx,{size:18,color:"#6366f1"})," Sessions on ",l]}),a.jsxs("span",{className:"prism-tag green",children:[a.jsx(S1,{size:13})," Total: ",al((g==null?void 0:g.totalSeconds)||0)]})]}),(_=g==null?void 0:g.sessions)!=null&&_.length?a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10,maxHeight:360,overflowY:"auto"},children:g.sessions.map(T=>a.jsxs("div",{className:"glass-subcard",style:{padding:"10px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"},children:[a.jsxs("div",{children:[a.jsxs("div",{style:{fontSize:13.5,fontWeight:700},children:[Ym(T.startedAt)," → ",T.status==="active"?"Active Now":Ym(T.endedAt)]}),a.jsxs("div",{style:{fontSize:12},className:"prism-muted",children:["Field: ",a.jsx("strong",{children:T.field})," • Status: ",T.status]})]}),a.jsx("span",{className:"prism-tag blue",children:al(T.durationSeconds)})]},T.sessionId))}):a.jsxs("p",{className:"prism-muted",children:["No app sessions recorded for ",l,"."]})]})]})]})}function ub({onClose:t}){const[e,n]=K.useState("0"),[i,r]=K.useState(""),[s,o]=K.useState(0),[l,c]=K.useState(!0),[u,h]=K.useState(null),[m,d]=K.useState(null),[p,y]=K.useState(!1),w=R=>l?R*Math.PI/180:R,v=R=>l?R*180/Math.PI:R,f=R=>{const P=Math.floor(R);if(P<0||P>170)return NaN;let O=1;for(let V=2;V<=P;V++)O*=V;return O},g=R=>Number.isFinite(R)?String(Number(R.toPrecision(12))):"Error",M=R=>{if(p||e==="0"||e==="Error")n(R==="."?"0.":R),y(!1);else{if(R==="."&&e.includes("."))return;n(e+R)}},_=(R,P)=>{const O=parseFloat(e);if(Number.isNaN(O))return;const V=P(O);r(`${R}(${e})`),n(g(V)),y(!0)},T=R=>{const P=parseFloat(e);if(!Number.isNaN(P)){if(u&&m!==null&&!p){const O=A(m,P,u);d(O),n(g(O)),r(`${g(O)} ${R}`)}else d(P),r(`${e} ${R}`);h(R),y(!0)}},A=(R,P,O)=>{switch(O){case"+":return R+P;case"-":return R-P;case"*":return R*P;case"/":return P===0?NaN:R/P;case"^":return Math.pow(R,P);case"mod":return R%P;case"yroot":return Math.pow(R,1/P);default:return P}},x=()=>{if(!u||m===null)return;const R=parseFloat(e),P=A(m,R,u);r(`${m} ${u} ${R} =`),n(g(P)),d(null),h(null),y(!0)},S=()=>{n("0"),r(""),h(null),d(null),y(!1)},N=(R="#f8fafc",P="#111827")=>({padding:"6px 4px",fontSize:12,fontWeight:700,border:"1px solid #cbd5e1",borderRadius:3,background:R,color:P,cursor:"pointer"});return a.jsxs("div",{style:{position:"fixed",top:96,right:280,width:390,background:"#e5e7eb",border:"2px solid #2b77b5",borderRadius:6,boxShadow:"0 18px 42px rgba(0,0,0,0.32)",zIndex:280,fontFamily:"Arial, sans-serif"},children:[a.jsxs("div",{style:{background:"#2b77b5",color:"#fff",padding:"7px 12px",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:13,fontWeight:700},children:[a.jsx("span",{children:"Scientific Calculator (GATE Official)"}),a.jsx("button",{onClick:t,style:{background:"transparent",border:"none",color:"#fff",cursor:"pointer",display:"grid",placeItems:"center"},children:a.jsx(Ex,{size:16})})]}),a.jsxs("div",{style:{padding:10},children:[a.jsxs("div",{style:{background:"#fff",border:"1px solid #9ca3af",padding:"6px 10px",marginBottom:8,borderRadius:3,textAlign:"right"},children:[a.jsxs("div",{style:{fontSize:11,color:"#64748b",minHeight:15,fontFamily:"monospace"},children:[i," ",s!==0?`[M=${g(s)}]`:""]}),a.jsx("div",{style:{fontSize:20,fontWeight:700,fontFamily:"monospace",color:"#0f172a"},children:e})]}),a.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8,alignItems:"center",fontSize:12},children:[a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:4,cursor:"pointer"},children:[a.jsx("input",{type:"radio",checked:l,onChange:()=>c(!0)})," Deg"]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:4,cursor:"pointer"},children:[a.jsx("input",{type:"radio",checked:!l,onChange:()=>c(!1)})," Rad"]}),a.jsxs("div",{style:{marginLeft:"auto",display:"flex",gap:4},children:[a.jsx("button",{style:N("#fef2f2","#b91c1c"),onClick:()=>o(0),children:"MC"}),a.jsx("button",{style:N(),onClick:()=>{n(g(s)),y(!0)},children:"MR"}),a.jsx("button",{style:N(),onClick:()=>o(parseFloat(e)||0),children:"MS"}),a.jsx("button",{style:N(),onClick:()=>o(R=>R+(parseFloat(e)||0)),children:"M+"}),a.jsx("button",{style:N(),onClick:()=>o(R=>R-(parseFloat(e)||0)),children:"M-"})]})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(6, 1fr)",gap:5},children:[a.jsx("button",{style:N(),onClick:()=>_("sin",R=>Math.sin(w(R))),children:"sin"}),a.jsx("button",{style:N(),onClick:()=>_("cos",R=>Math.cos(w(R))),children:"cos"}),a.jsx("button",{style:N(),onClick:()=>_("tan",R=>Math.tan(w(R))),children:"tan"}),a.jsx("button",{style:N(),onClick:()=>_("ln",Math.log),children:"ln"}),a.jsx("button",{style:N(),onClick:()=>_("log",Math.log10),children:"log"}),a.jsx("button",{style:N("#fee2e2","#b91c1c"),onClick:S,children:"C"}),a.jsx("button",{style:N(),onClick:()=>_("asin",R=>v(Math.asin(R))),children:"sin⁻¹"}),a.jsx("button",{style:N(),onClick:()=>_("acos",R=>v(Math.acos(R))),children:"cos⁻¹"}),a.jsx("button",{style:N(),onClick:()=>_("atan",R=>v(Math.atan(R))),children:"tan⁻¹"}),a.jsx("button",{style:N(),onClick:()=>_("e^x",Math.exp),children:"eˣ"}),a.jsx("button",{style:N(),onClick:()=>_("10^x",R=>Math.pow(10,R)),children:"10ˣ"}),a.jsx("button",{style:N("#fee2e2","#b91c1c"),onClick:()=>n(R=>R.length>1?R.slice(0,-1):"0"),children:"⌫"}),a.jsx("button",{style:N(),onClick:()=>_("x^2",R=>R*R),children:"x²"}),a.jsx("button",{style:N(),onClick:()=>_("x^3",R=>R*R*R),children:"x³"}),a.jsx("button",{style:N(),onClick:()=>T("^"),children:"xʸ"}),a.jsx("button",{style:N(),onClick:()=>_("sqrt",Math.sqrt),children:"√x"}),a.jsx("button",{style:N(),onClick:()=>_("1/x",R=>1/R),children:"1/x"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>T("/"),children:"÷"}),a.jsx("button",{style:N(),onClick:()=>_("n!",f),children:"n!"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("7"),children:"7"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("8"),children:"8"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("9"),children:"9"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>T("mod"),children:"Mod"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>T("*"),children:"×"}),a.jsx("button",{style:N(),onClick:()=>{n(g(Math.PI)),y(!0)},children:"π"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("4"),children:"4"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("5"),children:"5"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("6"),children:"6"}),a.jsx("button",{style:N(),onClick:()=>{n(g(Math.E)),y(!0)},children:"e"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>T("-"),children:"−"}),a.jsx("button",{style:N(),onClick:()=>_("+/-",R=>-R),children:"±"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("1"),children:"1"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("2"),children:"2"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("3"),children:"3"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("0"),children:"0"}),a.jsx("button",{style:N("#e0f2fe","#0369a1"),onClick:()=>T("+"),children:"+"}),a.jsx("button",{style:N(),onClick:()=>_("log2",Math.log2),children:"log₂"}),a.jsx("button",{style:N(),onClick:()=>T("yroot"),children:"ʸ√x"}),a.jsx("button",{style:N("#fff"),onClick:()=>M("."),children:"."}),a.jsx("button",{style:N(),onClick:()=>_("|x|",Math.abs),children:"|x|"}),a.jsx("button",{style:{...N("#16a34a","#ffffff"),gridColumn:"span 2"},onClick:x,children:"="})]})]})]})}function Km(t){const e=Math.max(0,Math.floor(t)),n=Math.floor(e/60),i=e%60;return`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function db({initialAttempt:t,onExitToStudio:e}){var rt;const[n,i]=K.useState(t),r=n.questionsSnapshot||[],[s,o]=K.useState(r.some($=>$.section==="GA")?"GA":((rt=r[0])==null?void 0:rt.section)||"CORE"),[l,c]=K.useState(0),[u,h]=K.useState(n.responses||{}),[m,d]=K.useState(n.paletteStates||{}),[p,y]=K.useState(n.timeLeftSeconds??180*60),[w,v]=K.useState(!0),[f,g]=K.useState(!1),[M,_]=K.useState(!1),[T,A]=K.useState(!1),[x,S]=K.useState(!1),[N,R]=K.useState(!1),[P,O]=K.useState(!1),[V,D]=K.useState(!1),I=K.useRef(null),B=r[l],U=($,se=u)=>{const pe=se[$];return pe==null?!1:Array.isArray(pe)?pe.length>0:String(pe).trim()!==""};K.useEffect(()=>{if(n.status==="submitted")return;const $=setInterval(()=>{y(se=>se<=1?(clearInterval($),Fe(!0),0):se-1)},1e3);return()=>clearInterval($)},[n.status]),K.useEffect(()=>{if(n.status==="submitted")return;const $=setInterval(()=>{ht.saveExam(n.attemptId,{responses:u,paletteStates:m,timeLeftSeconds:p}).catch(()=>{})},2e4);return()=>clearInterval($)},[n.attemptId,n.status,u,m,p]);const H=K.useMemo(()=>r.map(($,se)=>({...$,globalIdx:se})).filter($=>$.section===s),[r,s]),j=K.useMemo(()=>r.filter($=>$.section==="GA").length,[r]),q=K.useMemo(()=>{var $;return(($=r.find(se=>se.section!=="GA"))==null?void 0:$.section)||"CORE"},[r]),ne=K.useMemo(()=>r.filter($=>$.section!=="GA").length,[r]),fe=K.useMemo(()=>{const $=H.length?H:r,se={answered:0,not_answered:0,not_visited:0,marked:0,answered_marked:0};for(const pe of $){const je=m[pe.qid]||"not_visited";se[je]!==void 0&&(se[je]+=1)}return se},[H,r,m]),Ie=K.useMemo(()=>{const $={answered:0,not_answered:0,not_visited:0,marked:0,answered_marked:0};for(const se of r){const pe=m[se.qid]||"not_visited";$[pe]!==void 0&&($[pe]+=1)}return $},[r,m]),ee=$=>{if($<0||$>=r.length)return;const se=r[$];d(pe=>{const je={...pe};return(!je[se.qid]||je[se.qid]==="not_visited")&&(je[se.qid]="not_answered"),je}),o(se.section),c($),I.current&&(I.current.scrollTop=0)},ve=$=>{o($);const se=r.findIndex(pe=>pe.section===$);se!==-1&&ee(se)},oe=($,se)=>{h(pe=>({...pe,[$]:se}))},De=($,se)=>{const pe=Array.isArray(u[$])?u[$]:[],He=pe.includes(se)?pe.filter(jt=>jt!==se):[...pe,se];oe($,He)},he=()=>{if(!B)return;const se=U(B.qid)?"answered":"not_answered",pe={...m,[B.qid]:se};if(d(pe),ht.saveExam(n.attemptId,{responses:u,paletteStates:pe,timeLeftSeconds:p}).catch(()=>{}),l+1<r.length){const je=r[l+1];d(He=>({...He,[B.qid]:se,[je.qid]:!He[je.qid]||He[je.qid]==="not_visited"?"not_answered":He[je.qid]})),o(je.section),c(l+1),I.current&&(I.current.scrollTop=0)}},ce=()=>{if(!B)return;const se=U(B.qid)?"answered_marked":"marked",pe={...m,[B.qid]:se};if(d(pe),l+1<r.length){const je=r[l+1];d(He=>({...He,[B.qid]:se,[je.qid]:!He[je.qid]||He[je.qid]==="not_visited"?"not_answered":He[je.qid]})),o(je.section),c(l+1),I.current&&(I.current.scrollTop=0)}},ze=()=>{if(!B)return;const $={...u};delete $[B.qid],h($),d(se=>({...se,[B.qid]:"not_answered"}))},Fe=async($=!1)=>{if(!V){D(!0);try{const{attempt:se}=await ht.submitExam(n.attemptId,{responses:u,paletteStates:m,timeLeftSeconds:$?0:p});i(se),S(!1),N&&await Xe(!1)}finally{D(!1)}}},Xe=async($=null)=>{var pe;const se=$!==null?$:!N;try{if((pe=window.electronAPI)!=null&&pe.setFullscreen){const je=await window.electronAPI.setFullscreen(se);R(je)}else se&&document.documentElement.requestFullscreen?(await document.documentElement.requestFullscreen(),R(!0)):!se&&document.fullscreenElement&&(await document.exitFullscreen(),R(!1));se&&(O(!0),setTimeout(()=>O(!1),3500))}catch{R(se)}};if(n.status==="submitted"&&n.scoreSummary){const $=n.scoreSummary,se=new Map(($.detailed||[]).map(pe=>[pe.qid,pe]));return a.jsx("div",{className:"prism-shell",style:{padding:"24px 20px 60px"},children:a.jsxs("div",{className:"prism-container",children:[a.jsxs("div",{className:"glass-card prism-edge",style:{padding:28,marginBottom:22},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12},children:[a.jsxs("div",{children:[a.jsx("span",{className:"prism-tag blue",children:"Official GATE 2027 CBT Result"}),a.jsx("h1",{style:{margin:"10px 0 4px",fontSize:26},children:n.title}),a.jsxs("div",{style:{color:"#475569",fontSize:13.5},children:["Attempt ID: ",a.jsx("code",{children:n.attemptId})," • Candidate: ",a.jsx("strong",{children:n.candidateName})]})]}),a.jsx("button",{className:"btn-prism-primary",onClick:e,children:"Return to Home Studio"})]}),a.jsxs("div",{className:"prism-grid-4",style:{marginTop:20},children:[a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Raw Score (Keyed Qs)"}),a.jsxs("div",{style:{fontSize:28,fontWeight:800,color:"#0071e3"},children:[$.rawScore," ",a.jsxs("span",{style:{fontSize:15,color:"#64748b"},children:["/ ",$.maxKeyedMarks]})]}),a.jsxs("div",{style:{fontSize:12,color:"#059669",fontWeight:600},children:[$.percentage,"% Accuracy"]})]}),a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Correct / Wrong / Skipped"}),a.jsxs("div",{style:{fontSize:22,fontWeight:800},children:[a.jsx("span",{style:{color:"#16a34a"},children:$.correctCount})," / ",a.jsx("span",{style:{color:"#dc2626"},children:$.wrongCount})," / ",a.jsx("span",{style:{color:"#64748b"},children:$.unattemptedCount})]}),a.jsx("div",{style:{fontSize:12,color:"#475569"},children:$.unkeyedCount>0?`${$.unkeyedCount} archive Qs unkeyed`:"All questions keyed"})]}),a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Projected AIR Band"}),a.jsx("div",{style:{fontSize:16,fontWeight:800,color:"#4338ca",marginTop:4},children:$.estimatedRankBand})]}),a.jsxs("div",{className:"glass-card",style:{padding:16},children:[a.jsx("div",{style:{fontSize:12,color:"#64748b"},children:"Time Utilized"}),a.jsx("div",{style:{fontSize:22,fontWeight:800},children:Km((n.durationSeconds||10800)-(n.timeLeftSeconds||0))}),a.jsxs("div",{style:{fontSize:12,color:"#475569"},children:["of ",Math.round((n.durationSeconds||10800)/60)," mins"]})]})]}),a.jsx("h3",{style:{margin:"24px 0 10px"},children:"Syllabus Section-Wise Breakdown"}),a.jsx("div",{className:"prism-table-wrap",children:a.jsxs("table",{className:"prism-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Section"}),a.jsx("th",{children:"Questions"}),a.jsx("th",{children:"Attempted"}),a.jsx("th",{children:"Correct"}),a.jsx("th",{children:"Wrong"}),a.jsx("th",{children:"Marks Earned"})]})}),a.jsx("tbody",{children:($.bySection||[]).map(pe=>a.jsxs("tr",{children:[a.jsxs("td",{children:[a.jsx("strong",{children:pe.code})," — ",pe.title]}),a.jsx("td",{children:pe.total}),a.jsx("td",{children:pe.attempted}),a.jsx("td",{style:{color:"#15803d",fontWeight:700},children:pe.correct}),a.jsx("td",{style:{color:"#dc2626",fontWeight:700},children:pe.wrong}),a.jsxs("td",{children:[a.jsx("strong",{children:Number(pe.marksEarned.toFixed(2))})," / ",pe.maxMarks]})]},pe.code))})]})})]}),a.jsxs("div",{className:"paper-sheet-container",children:[a.jsxs("div",{className:"paper-sheet-header",children:[a.jsx("h2",{children:"Detailed Solution & Response Sheet"}),a.jsxs("div",{className:"paper-sheet-meta",children:[a.jsx("span",{children:"GATE 2027 Syllabus-Strict Review"}),a.jsx("span",{children:"Negative Marking: -1/3 (1m MCQ), -2/3 (2m MCQ), 0 (MSQ/NAT)"})]})]}),r.map(pe=>{var xt;const je=se.get(pe.qid),He=(xt=n.responses)==null?void 0:xt[pe.qid],jt=Array.isArray(He)?He.join(", "):He??"Not Attempted";return a.jsxs("div",{className:"paper-question-block",children:[a.jsxs("div",{className:"paper-q-header",children:[a.jsxs("span",{className:"paper-q-num",children:["Q.",pe.displayNum," (",pe.section," • ",pe.qType," • +",pe.marks,"/-",pe.negativeMarks,")"]}),a.jsxs("div",{className:"paper-q-badges",children:[a.jsxs("span",{className:"paper-q-badge syl",children:[pe.syllabusCode,": ",pe.syllabusTitle]}),je&&a.jsxs("span",{className:"paper-q-badge",style:{background:je.status==="correct"?"#dcfce7":je.status==="wrong"?"#fee2e2":"#f1f5f9",color:je.status==="correct"?"#166534":je.status==="wrong"?"#991b1b":"#475569"},children:[je.status.toUpperCase()," (",je.delta>=0?`+${je.delta}`:je.delta,")"]})]})]}),a.jsx("div",{className:"paper-q-stem",children:pe.stem}),pe.options&&Object.keys(pe.options).length>0&&a.jsx("div",{className:"paper-options-grid",children:["A","B","C","D"].map(bt=>pe.options[bt]&&a.jsxs("div",{className:"paper-option-item",children:[a.jsxs("span",{className:"paper-option-label",children:["(",bt,")"]}),a.jsx("span",{children:pe.options[bt]})]},bt))}),a.jsxs("div",{className:"paper-answer-box",children:[a.jsx("strong",{children:"Your Response:"})," ",String(jt),pe.answer&&a.jsxs(a.Fragment,{children:[" ","| ",a.jsx("strong",{children:"Official Key:"})," ",pe.answer]}),pe.explanation&&a.jsx("div",{style:{marginTop:4},children:pe.explanation})]})]},pe.qid)})]})]})})}return a.jsxs("div",{className:"cbt-root",children:[P&&a.jsxs("div",{className:"cbt-fs-toast",children:["To exit full screen, press and hold ",a.jsx("span",{className:"cbt-fs-kbd",children:"Esc"})]}),a.jsxs("div",{className:"cbt-top-banner",children:[a.jsx("div",{className:"cbt-emblem",children:"IITM"}),a.jsxs("div",{className:"cbt-banner-text",children:[a.jsx("div",{className:"cbt-banner-title",children:"GRADUATE APTITUDE TEST IN ENGINEERING 2027"}),a.jsx("div",{className:"cbt-banner-sub",children:"Organizing Institute : INDIAN INSTITUTE OF TECHNOLOGY MADRAS"})]}),a.jsx("div",{className:"cbt-emblem",children:"GATE"})]}),a.jsxs("div",{className:"cbt-dark-bar",children:[a.jsx("span",{children:n.title}),a.jsxs("div",{className:"cbt-dark-actions",children:[a.jsxs("button",{className:"cbt-dark-btn",onClick:()=>_(!0),children:[a.jsx("span",{className:"cbt-icon-circle",style:{background:"#2b77b5"},children:"i"}),"Instructions"]}),a.jsxs("button",{className:"cbt-dark-btn",onClick:()=>A(!0),children:[a.jsx("span",{className:"cbt-icon-circle",style:{background:"#16a34a"},children:a.jsx(hh,{size:11})}),"Question Paper"]}),a.jsxs("button",{className:"cbt-dark-btn",onClick:()=>Xe(),children:[N?a.jsx(u1,{size:14}):a.jsx(l1,{size:14}),N?"Exit Fullscreen":"Fullscreen"]}),a.jsx("button",{className:"cbt-dark-btn",onClick:e,style:{color:"#fca5a5"},children:"Exit Exam"})]})]}),a.jsxs("div",{className:"cbt-workspace",children:[a.jsxs("div",{className:"cbt-left-pane",children:[a.jsx("button",{className:"cbt-collapse-handle",onClick:()=>v($=>!$),title:w?"Collapse Question Palette":"Expand Question Palette",children:w?a.jsx(Zl,{size:12}):a.jsx(Ql,{size:12})}),a.jsxs("div",{className:"cbt-sub-bar",children:[a.jsxs("div",{className:"cbt-paper-pill",children:[n.field||"CS"," — ",n.fieldName||"Computer Science and Information Technology",a.jsx("span",{className:"cbt-icon-circle",style:{background:"#1e5685",width:16,height:16},children:"i"})]}),a.jsx("button",{className:"cbt-calc-btn",onClick:()=>g($=>!$),title:"Open Official GATE Scientific Calculator",children:a.jsx(Q_,{size:18})})]}),a.jsxs("div",{className:"cbt-sections-meta",children:[a.jsx("span",{children:"Sections"}),a.jsxs("span",{className:`cbt-timer ${p<300?"danger":""}`,children:["Time Left : ",Km(p)]})]}),a.jsxs("div",{className:"cbt-sections-tabs",children:[j>0&&a.jsxs("button",{className:`cbt-sec-tab ${s==="GA"?"active":""}`,onClick:()=>ve("GA"),children:["General Aptitude",a.jsx(Yp,{size:13})]}),ne>0&&a.jsxs("button",{className:`cbt-sec-tab ${s!=="GA"?"active":""}`,onClick:()=>ve(q),children:[n.field||"CS"," ",(n.fieldName||"Technical Core").slice(0,22),"...",a.jsx(Yp,{size:13})]})]}),B&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"cbt-qtype-bar",children:[a.jsxs("span",{children:["Question Type: ",B.qType]}),a.jsxs("span",{className:"cbt-marks-info",children:["Marks for correct answer:"," ",a.jsx("span",{className:"cbt-marks-pos",children:B.marks})," | ","Negative Marks:"," ",a.jsx("span",{className:"cbt-marks-neg",children:B.qType==="MCQ"?B.marks===1?"1/3":"2/3":"0"})]})]}),a.jsxs("div",{className:"cbt-qno-bar",children:[a.jsxs("span",{children:["Question No. ",B.displayNum,a.jsxs("span",{style:{fontWeight:500,fontSize:11.5,color:"#64748b",marginLeft:10},children:["[",B.syllabusCode,": ",B.syllabusTitle,"]"]})]}),a.jsx(J_,{size:18,color:"#2b77b5",style:{cursor:"pointer"},onClick:()=>{I.current&&I.current.scrollTo({top:I.current.scrollHeight,behavior:"smooth"})}})]}),a.jsxs("div",{className:"cbt-question-canvas",ref:I,children:[a.jsx("div",{className:"cbt-q-stem",children:B.stem}),B.qType==="MCQ"&&a.jsx("div",{className:"cbt-options-list",children:["A","B","C","D"].map($=>{var se;return(se=B.options)!=null&&se[$]?a.jsxs("label",{className:`cbt-option-row ${u[B.qid]===$?"selected":""}`,children:[a.jsx("input",{type:"radio",name:`q_${B.qid}`,checked:u[B.qid]===$,onChange:()=>oe(B.qid,$)}),a.jsx("span",{children:B.options[$]})]},$):null})}),B.qType==="MSQ"&&a.jsxs("div",{className:"cbt-options-list",children:[a.jsx("div",{style:{fontSize:12,color:"#1d4ed8",fontWeight:700},children:"Multiple Select Question — Select all correct option(s):"}),["A","B","C","D"].map($=>{var se;return(se=B.options)!=null&&se[$]?a.jsxs("label",{className:`cbt-option-row ${Array.isArray(u[B.qid])&&u[B.qid].includes($)?"selected":""}`,children:[a.jsx("input",{type:"checkbox",checked:Array.isArray(u[B.qid])&&u[B.qid].includes($),onChange:()=>De(B.qid,$)}),a.jsx("span",{children:B.options[$]})]},$):null})]}),B.qType==="NAT"&&a.jsxs("div",{className:"cbt-nat-box",children:[a.jsx("div",{style:{fontSize:12,fontWeight:700,marginBottom:6},children:"Virtual Numeric Keypad (NAT):"}),a.jsx("input",{className:"cbt-nat-input",type:"text",value:u[B.qid]||"",onChange:$=>oe(B.qid,$.target.value),placeholder:"Enter numeric value..."}),a.jsxs("div",{className:"cbt-nat-grid",children:[["7","8","9","4","5","6","1","2","3","0",".","-"].map($=>a.jsx("button",{type:"button",className:"cbt-nat-key",onClick:()=>oe(B.qid,`${u[B.qid]||""}${$}`),children:$},$)),a.jsx("button",{type:"button",className:"cbt-nat-key",onClick:()=>oe(B.qid,String(u[B.qid]||"").slice(0,-1)),children:"Backspace"}),a.jsx("button",{type:"button",className:"cbt-nat-key wide",onClick:()=>oe(B.qid,""),children:"Clear All"})]})]})]})]}),a.jsxs("div",{className:"cbt-bottom-actions",children:[a.jsxs("div",{style:{display:"flex",gap:10},children:[a.jsx("button",{className:"cbt-btn",onClick:ce,children:"Mark for Review & Next"}),a.jsx("button",{className:"cbt-btn",onClick:ze,children:"Clear Response"})]}),a.jsxs("div",{style:{display:"flex",gap:10},children:[a.jsx("button",{className:"cbt-btn",disabled:l===0,onClick:()=>ee(l-1),children:"Previous"}),a.jsx("button",{className:"cbt-btn cbt-btn-save",onClick:he,children:"Save & Next"})]})]})]}),w&&a.jsxs("div",{className:"cbt-right-pane",children:[a.jsxs("div",{className:"cbt-candidate-box",children:[a.jsx("div",{className:"cbt-avatar",children:a.jsx(b1,{size:32})}),a.jsx("div",{className:"cbt-candidate-name",children:n.candidateName||"John Smith"})]}),a.jsxs("div",{className:"cbt-legend",children:[a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge answered",children:fe.answered}),a.jsx("span",{children:"Answered"})]}),a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge not_answered",children:fe.not_answered}),a.jsx("span",{children:"Not Answered"})]}),a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge not_visited",children:fe.not_visited}),a.jsx("span",{children:"Not Visited"})]}),a.jsxs("div",{className:"cbt-legend-item",children:[a.jsx("span",{className:"cbt-badge marked",children:fe.marked}),a.jsx("span",{children:"Marked for Review"})]}),a.jsxs("div",{className:"cbt-legend-item full",children:[a.jsx("span",{className:"cbt-badge answered_marked",children:fe.answered_marked}),a.jsx("span",{children:"Answered & Marked for Review (will also be evaluated)"})]})]}),a.jsx("div",{className:"cbt-palette-header",children:s==="GA"?"General Aptitude":`${n.field||"CS"} ${n.fieldName||"Technical Core"}`}),a.jsxs("div",{className:"cbt-palette-area",children:[a.jsx("div",{className:"cbt-palette-subtitle",children:"Choose a Question"}),a.jsx("div",{className:"cbt-palette-grid",children:H.map(($,se)=>{const pe=m[$.qid]||"not_visited";return a.jsx("button",{className:`cbt-pal-btn ${$.globalIdx===l?"current":""}`,onClick:()=>ee($.globalIdx),children:a.jsx("span",{className:`cbt-badge ${pe}`,children:se+1})},$.qid)})})]}),a.jsx("div",{className:"cbt-submit-wrap",children:a.jsx("button",{className:"cbt-btn-submit",onClick:()=>S(!0),children:"Submit"})})]})]}),a.jsx("div",{className:"cbt-version-footer",children:"Version : 17.07.00"}),f&&a.jsx(ub,{onClose:()=>g(!1)}),M&&a.jsx("div",{className:"cbt-modal-backdrop",children:a.jsxs("div",{className:"cbt-modal",children:[a.jsxs("div",{className:"cbt-modal-head",children:[a.jsx("span",{children:"GATE 2027 General Instructions during Examination"}),a.jsx("button",{className:"cbt-dark-btn",onClick:()=>_(!1),children:"✕"})]}),a.jsx("div",{className:"cbt-modal-body",children:a.jsxs("ol",{style:{paddingLeft:18},children:[a.jsxs("li",{children:["Total duration of the GATE CS examination is ",a.jsx("strong",{children:"180 minutes"})," (65 Questions, 100 Marks)."]}),a.jsxs("li",{children:[a.jsx("strong",{children:"General Aptitude (GA)"})," carries 15 marks (5 × 1-mark + 5 × 2-mark). ",a.jsx("strong",{children:"Technical CS"})," carries 85 marks (25 × 1-mark + 30 × 2-mark)."]}),a.jsxs("li",{children:[a.jsx("strong",{children:"Negative Marking:"})," 1-mark MCQ deducts 1/3 mark; 2-mark MCQ deducts 2/3 mark. ",a.jsx("strong",{children:"MSQ and NAT carry ZERO negative marking."})]}),a.jsxs("li",{children:["Click ",a.jsx("strong",{children:"Save & Next"})," to save your answer for the current question and proceed."]}),a.jsxs("li",{children:["Questions marked as ",a.jsx("strong",{children:"Answered & Marked for Review"})," WILL be evaluated in the final score."]}),a.jsxs("li",{children:["Use the built-in ",a.jsx("strong",{children:"Scientific Calculator"})," (orange icon) and ",a.jsx("strong",{children:"NAT Virtual Keypad"})," just like at the official GATE center."]})]})}),a.jsx("div",{className:"cbt-modal-foot",children:a.jsx("button",{className:"cbt-btn cbt-btn-save",onClick:()=>_(!1),children:"Close"})})]})}),T&&a.jsx("div",{className:"cbt-modal-backdrop",children:a.jsxs("div",{className:"cbt-modal",style:{maxWidth:980},children:[a.jsxs("div",{className:"cbt-modal-head",children:[a.jsx("span",{children:"Complete Question Paper View"}),a.jsx("button",{className:"cbt-dark-btn",onClick:()=>A(!1),children:"✕"})]}),a.jsx("div",{className:"cbt-modal-body",style:{background:"#f3f4f6"},children:a.jsxs("div",{className:"paper-sheet-container",style:{padding:"24px 28px"},children:[a.jsxs("div",{className:"paper-sheet-header",children:[a.jsx("h2",{children:n.title}),a.jsxs("div",{className:"paper-sheet-meta",children:[a.jsxs("span",{children:["Total Questions: ",r.length]}),a.jsx("span",{children:"Strict GATE 2027 Syllabus"})]})]}),r.map($=>a.jsxs("div",{className:"paper-question-block",children:[a.jsxs("div",{className:"paper-q-header",children:[a.jsxs("span",{className:"paper-q-num",children:["Q.",$.displayNum," [",$.section," • ",$.qType," • ",$.marks," Mark(s)]"]}),a.jsx("span",{className:"paper-q-badge syl",children:$.syllabusCode})]}),a.jsx("div",{className:"paper-q-stem",children:$.stem}),$.options&&Object.keys($.options).length>0&&a.jsx("div",{className:"paper-options-grid",children:["A","B","C","D"].map(se=>$.options[se]&&a.jsxs("div",{className:"paper-option-item",children:[a.jsxs("span",{className:"paper-option-label",children:["(",se,")"]}),a.jsx("span",{children:$.options[se]})]},se))})]},$.qid))]})}),a.jsx("div",{className:"cbt-modal-foot",children:a.jsx("button",{className:"cbt-btn cbt-btn-save",onClick:()=>A(!1),children:"Back to Exam"})})]})}),x&&a.jsx("div",{className:"cbt-modal-backdrop",children:a.jsxs("div",{className:"cbt-modal",style:{maxWidth:560},children:[a.jsxs("div",{className:"cbt-modal-head",children:[a.jsx("span",{children:"Exam Summary — Confirm Submission"}),a.jsx("button",{className:"cbt-dark-btn",onClick:()=>S(!1),children:"✕"})]}),a.jsxs("div",{className:"cbt-modal-body",children:[a.jsx("p",{style:{marginTop:0},children:"Are you sure you want to submit your examination? Once submitted, responses cannot be modified."}),a.jsx("table",{className:"prism-table",style:{border:"1px solid #cbd5e1"},children:a.jsxs("tbody",{children:[a.jsxs("tr",{children:[a.jsx("td",{children:"Answered"}),a.jsx("td",{children:a.jsx("strong",{children:Ie.answered})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Answered & Marked for Review (Evaluated)"}),a.jsx("td",{children:a.jsx("strong",{children:Ie.answered_marked})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Marked for Review (Not Answered)"}),a.jsx("td",{children:a.jsx("strong",{children:Ie.marked})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Not Answered"}),a.jsx("td",{children:a.jsx("strong",{children:Ie.not_answered})})]}),a.jsxs("tr",{children:[a.jsx("td",{children:"Not Visited"}),a.jsx("td",{children:a.jsx("strong",{children:Ie.not_visited})})]})]})})]}),a.jsxs("div",{className:"cbt-modal-foot",children:[a.jsx("button",{className:"cbt-btn",onClick:()=>S(!1),children:"Cancel"}),a.jsx("button",{className:"cbt-btn cbt-btn-save",disabled:V,onClick:()=>Fe(!1),children:V?"Grading...":"Confirm & Submit"})]})]})})]})}const ol={Popular:new Set(["CS","EE","EC","ME","CE","DA","IN","AE"]),Sciences:new Set(["MA","PH","CY","BT","XL","ST","GG","ES","EY"]),Humanities:new Set(["XH-C1","XH-C2","XH-C3","XH-C4","XH-C5","XH-C6"])};function fb({activeField:t,fieldsList:e=[],onSelect:n}){const[i,r]=K.useState(!1),[s,o]=K.useState(""),[l,c]=K.useState("All"),u=K.useRef(null);K.useEffect(()=>{const d=y=>{u.current&&!u.current.contains(y.target)&&r(!1)},p=y=>{y.key==="Escape"&&r(!1)};return document.addEventListener("mousedown",d),document.addEventListener("keydown",p),()=>{document.removeEventListener("mousedown",d),document.removeEventListener("keydown",p)}},[]);const h=e.find(d=>d.field===t),m=K.useMemo(()=>{const d=s.trim().toLowerCase();return e.filter(p=>{var y;if(l!=="All"){if(l==="Other"){if(ol.Popular.has(p.field)||ol.Sciences.has(p.field)||ol.Humanities.has(p.field))return!1}else if(!((y=ol[l])!=null&&y.has(p.field)))return!1}return d?p.field.toLowerCase().includes(d)||(p.fieldName||"").toLowerCase().includes(d):!0})},[e,s,l]);return a.jsxs("div",{ref:u,style:{position:"relative"},children:[a.jsxs("button",{type:"button",onClick:()=>r(d=>!d),className:"btn-prism-glass btn-prism-sm",style:{padding:"6px 12px",borderRadius:12,display:"flex",alignItems:"center",gap:8,maxWidth:260},title:"Change GATE Subject / Field",children:[a.jsx(xx,{size:14,color:"#0071e3"}),a.jsx("span",{style:{fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:h?`${h.field} — ${h.fieldName}`:`${t} — GATE 2027`}),a.jsx(hx,{size:14,style:{opacity:.7,flexShrink:0}})]}),i&&a.jsxs("div",{className:"glass-card prism-edge",style:{position:"absolute",top:"calc(100% + 8px)",left:0,width:380,maxWidth:"90vw",zIndex:120,padding:14,background:"var(--glass-surface-strong)"},children:[a.jsxs("div",{style:{position:"relative",marginBottom:10},children:[a.jsx(Sx,{size:14,style:{position:"absolute",left:11,top:11,opacity:.6}}),a.jsx("input",{className:"prism-input",style:{paddingLeft:32,paddingTop:8,paddingBottom:8,fontSize:13},placeholder:"Search 35 GATE subjects (e.g. EE, EC, CS, ME)...",value:s,onChange:d=>o(d.target.value),autoFocus:!0})]}),a.jsx("div",{style:{display:"flex",gap:4,flexWrap:"wrap",marginBottom:10},children:["All","Popular","Sciences","Humanities","Other"].map(d=>a.jsx("button",{type:"button",className:`prism-pill ${l===d?"active":""}`,style:{padding:"4px 10px",fontSize:11.5},onClick:()=>c(d),children:d},d))}),a.jsx("div",{style:{maxHeight:310,overflowY:"auto",display:"flex",flexDirection:"column",gap:5},children:m.length===0?a.jsx("div",{style:{padding:14,textAlign:"center",fontSize:12.5},className:"prism-muted",children:"No matching subject found."}):m.map(d=>{const p=d.field===t;return a.jsxs("button",{type:"button",onClick:()=>{n(d.field),r(!1)},style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,width:"100%",textAlign:"left",padding:"8px 10px",borderRadius:11,border:p?"1.5px solid var(--prism-accent)":"1px solid transparent",background:p?"rgba(0, 113, 227, 0.14)":"var(--glass-surface-subtle)",color:"var(--prism-ink)",cursor:"pointer"},children:[a.jsxs("div",{style:{minWidth:0},children:[a.jsxs("div",{style:{fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[a.jsx("span",{children:d.field}),a.jsx("span",{style:{fontWeight:500,opacity:.9,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:d.fieldName})]}),a.jsxs("div",{style:{fontSize:11},className:"prism-muted",children:[d.papers," PDFs • ",d.questions," Qs",d.topicCvAccuracy?` • ML ${(d.topicCvAccuracy*100).toFixed(0)}%`:""]})]}),p&&a.jsx(wd,{size:16,color:"#0071e3"})]},d.field)})})]})]})}function hb({progress:t,onSave:e,onClose:n}){const i=(t==null?void 0:t.contentSettings)||{},[r,s]=K.useState((t==null?void 0:t.candidateName)||"John Smith"),[o,l]=K.useState((t==null?void 0:t.dailyGoalHours)??4),[c,u]=K.useState(i.defaultPaperView||"pdf-omr"),[h,m]=K.useState(i.strictSyllabusOnly!==void 0?i.strictSyllabusOnly:!0),[d,p]=K.useState(i.targetScore??68),[y,w]=K.useState(i.paperFontSize??15),[v,f]=K.useState(i.showConfidenceBadges!==void 0?i.showConfidenceBadges:!0),[g,M]=K.useState(Array.isArray(i.preferredTypes)?i.preferredTypes:["MCQ","MSQ","NAT"]),[_,T]=K.useState(!1),A=S=>{M(N=>N.includes(S)?N.length>1?N.filter(R=>R!==S):N:[...N,S])},x=async()=>{T(!0);try{await e({candidateName:r,dailyGoalHours:Number(o),contentSettings:{defaultPaperView:c,strictSyllabusOnly:h,targetScore:Number(d),paperFontSize:Number(y),showConfidenceBadges:v,preferredTypes:g}}),n()}finally{T(!1)}};return a.jsx("div",{style:{position:"fixed",inset:0,zIndex:200,background:"rgba(15, 23, 42, 0.55)",backdropFilter:"blur(8px)",display:"grid",placeItems:"center",padding:20},children:a.jsxs("div",{className:"glass-card prism-edge",style:{width:"100%",maxWidth:620,maxHeight:"88vh",overflowY:"auto",padding:24,background:"var(--glass-surface-strong)"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsx(Mx,{size:20,color:"#0071e3"}),a.jsx("h2",{style:{margin:0,fontSize:20},children:"Content & Study Preferences"})]}),a.jsx("button",{className:"prism-theme-btn",onClick:n,children:a.jsx(Ex,{size:16})})]}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:"Candidate Display Name"}),a.jsx("input",{className:"prism-input",value:r,onChange:S=>s(S.target.value)})]}),a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:"Daily Study Goal (Hours/Day)"}),a.jsx("input",{className:"prism-input",type:"number",min:1,max:16,value:o,onChange:S=>l(S.target.value)})]})]}),a.jsxs("div",{className:"prism-grid-2",children:[a.jsxs("div",{children:[a.jsx("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:"Default Past Paper Layout"}),a.jsxs("select",{className:"prism-select",value:c,onChange:S=>u(S.target.value),children:[a.jsx("option",{value:"pdf-omr",children:"Original PDF (Full Screen) + Manual OMR Scorer"}),a.jsx("option",{value:"sheet",children:"Parsed Paper Sheet + AI Solver"}),a.jsx("option",{value:"raw",children:"Raw Extracted .TXT"})]})]}),a.jsxs("div",{children:[a.jsxs("label",{style:{fontSize:12.5,fontWeight:700,display:"block",marginBottom:6},children:["Target GATE Score (",d," / 100)"]}),a.jsx("input",{type:"range",min:30,max:95,value:d,onChange:S=>p(S.target.value),style:{width:"100%",marginTop:8,accentColor:"#0071e3"}})]})]}),a.jsxs("div",{className:"glass-subcard",style:{padding:14,display:"flex",flexDirection:"column",gap:10},children:[a.jsxs("div",{style:{fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[a.jsx(x1,{size:15,color:"#6366f1"})," Exam & Question Filtering"]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:h,onChange:S=>m(S.target.checked)}),"Strict GATE 2027 Syllabus Only (exclude out-of-syllabus questions)"]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:v,onChange:S=>f(S.target.checked)}),"Show ML Topic Confidence Badges on Questions"]}),a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginTop:4},children:[a.jsx("span",{style:{fontSize:12.5,fontWeight:600},children:"Included Question Types:"}),["MCQ","MSQ","NAT"].map(S=>a.jsx("button",{type:"button",className:`prism-pill ${g.includes(S)?"active":""}`,style:{border:"1px solid var(--glass-border)",padding:"4px 12px"},onClick:()=>A(S),children:S},S))]}),a.jsxs("div",{children:[a.jsxs("label",{style:{fontSize:12.5,fontWeight:600},children:["Paper Sheet Font Size: ",y,"px"]}),a.jsx("input",{type:"range",min:13,max:18,value:y,onChange:S=>w(S.target.value),style:{width:"100%",accentColor:"#6366f1"}})]})]}),a.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:10},children:[a.jsx("button",{className:"btn-prism-glass",onClick:n,children:"Cancel"}),a.jsxs("button",{className:"btn-prism-primary",disabled:_,onClick:x,children:[a.jsx(m1,{size:15}),_?"Saving...":"Save Content Settings"]})]})]})]})})}function pb({candidateName:t="John Smith",activeField:e="CS",theme:n="light",onToggleTheme:i,license:r,onOpenSettings:s,onOpenCalendar:o,onOpenSubscription:l}){const[c,u]=K.useState(!1),h=K.useRef(null);K.useEffect(()=>{const p=w=>{h.current&&!h.current.contains(w.target)&&u(!1)},y=w=>{w.key==="Escape"&&u(!1)};return document.addEventListener("mousedown",p),document.addEventListener("keydown",y),()=>{document.removeEventListener("mousedown",p),document.removeEventListener("keydown",y)}},[]);const m=String(t||"JS").trim().split(/\s+/).slice(0,2).map(p=>{var y;return((y=p[0])==null?void 0:y.toUpperCase())||""}).join("")||"U",d=!!(r!=null&&r.verified);return a.jsxs("div",{ref:h,className:"profile-menu-wrap",children:[a.jsxs("button",{type:"button",className:`profile-trigger-btn ${c?"open":""}`,onClick:()=>u(p=>!p),title:"Account, Credits, Theme & Settings",children:[a.jsx("span",{className:"profile-avatar",children:m}),a.jsx("span",{className:`profile-plan-dot ${d?"pro":"free"}`}),a.jsx(hx,{size:13,style:{transition:"transform 0.2s ease",transform:c?"rotate(180deg)":"rotate(0deg)"}})]}),c&&a.jsxs("div",{className:"profile-dropdown glass-card prism-edge prism-page-enter",children:[a.jsxs("div",{className:"profile-dropdown-header",children:[a.jsx("div",{className:"profile-avatar profile-avatar-lg",children:m}),a.jsxs("div",{style:{minWidth:0,flex:1},children:[a.jsx("div",{style:{fontWeight:700,fontSize:14,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:t||"Candidate"}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginTop:3,flexWrap:"wrap"},children:[a.jsxs("span",{className:`prism-tag ${d?"green":"amber"}`,style:{padding:"2px 8px",fontSize:11},children:[d?a.jsx(bd,{size:11}):a.jsx(Ws,{size:11}),d?"Pro Verified":"Free Plan"]}),a.jsx("span",{className:"prism-tag blue",style:{padding:"2px 8px",fontSize:11},children:e})]})]})]}),a.jsx("div",{className:"profile-dropdown-divider"}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>{u(!1),l==null||l()},children:[a.jsx("span",{className:"profile-menu-icon blue",children:a.jsx(px,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsx("span",{style:{display:"block",fontWeight:600,fontSize:13},children:"Credits & Subscription"}),a.jsxs("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:[(r==null?void 0:r.credits)??0," Credits • ",d?"All Pro features active":"Upgrade with License Key"]})]}),a.jsxs("span",{className:`prism-tag ${d?"green":"blue"}`,style:{fontSize:11,padding:"2px 8px"},children:[(r==null?void 0:r.credits)??0," Cr"]})]}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>i==null?void 0:i(),children:[a.jsx("span",{className:"profile-menu-icon purple",children:n==="dark"?a.jsx(y1,{size:15}):a.jsx(d1,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsxs("span",{style:{display:"block",fontWeight:600,fontSize:13},children:["Appearance: ",n==="dark"?"Dark Prism":"Light Prism"]}),a.jsxs("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:["Switch to ",n==="dark"?"Light":"Dark"," glass theme"]})]}),a.jsx("span",{className:`profile-switch ${n==="dark"?"on":""}`,children:a.jsx("span",{className:"profile-switch-thumb"})})]}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>{u(!1),s==null||s()},children:[a.jsx("span",{className:"profile-menu-icon teal",children:a.jsx(Mx,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsx("span",{style:{display:"block",fontWeight:600,fontSize:13},children:"Content & Study Settings"}),a.jsx("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:"Syllabus gate, mock size, target score"})]})]}),a.jsxs("button",{type:"button",className:"profile-menu-item",onClick:()=>{u(!1),o==null||o()},children:[a.jsx("span",{className:"profile-menu-icon green",children:a.jsx(uh,{size:15})}),a.jsxs("span",{style:{flex:1,textAlign:"left"},children:[a.jsx("span",{style:{display:"block",fontWeight:600,fontSize:13},children:"Study Clock & Calendar"}),a.jsx("span",{style:{display:"block",fontSize:11.5},className:"prism-muted",children:"View daily logged study sessions"})]})]}),a.jsx("div",{className:"profile-dropdown-divider"}),a.jsxs("div",{style:{padding:"6px 10px 2px",fontSize:11,display:"flex",alignItems:"center",gap:6},className:"prism-muted",children:[a.jsx(Ai,{size:13,color:"#10b981"}),a.jsx("span",{children:"Backend session sync & Vercel licensing active"})]})]})]})}function mb(t){const e=Math.max(0,Math.floor(t)),n=Math.floor(e/3600),i=Math.floor(e%3600/60),r=e%60;return`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}:${String(r).padStart(2,"0")}`}function gb(){var bt;const[t,e]=K.useState("home"),[n,i]=K.useState(()=>localStorage.getItem("gate_theme")||"light"),[r,s]=K.useState(()=>localStorage.getItem("gate_field")||"CS"),[o,l]=K.useState([]),[c,u]=K.useState(()=>{try{return JSON.parse(localStorage.getItem("gate_bookmarks")||"[]")}catch{return[]}}),[h,m]=K.useState(null),[d,p]=K.useState(null),[y,w]=K.useState([]),[v,f]=K.useState(null),[g,M]=K.useState({candidateName:"John Smith",selectedField:"CS",completedSteps:[],completedTopics:[]}),[_,T]=K.useState([]),[A,x]=K.useState(null),[S,N]=K.useState(null),[R,P]=K.useState(null),[O,V]=K.useState(!1),[D,I]=K.useState(!1),[B,U]=K.useState(""),[H,j]=K.useState(null),[q,ne]=K.useState(()=>new Date),[fe,Ie]=K.useState(0),[ee,ve]=K.useState({days:[],recentSessions:[]}),[oe,De]=K.useState(null),he=K.useRef(null);K.useEffect(()=>{document.documentElement.setAttribute("data-theme",n),localStorage.setItem("gate_theme",n)},[n]),K.useEffect(()=>{localStorage.setItem("gate_bookmarks",JSON.stringify(c))},[c]),K.useEffect(()=>{localStorage.setItem("gate_field",r)},[r]);const ce=async Ce=>{try{const[Ge,k,et,Qe,qe,ye,ot,Oe]=await Promise.all([ht.getHealth(Ce),ht.getSyllabus(Ce),ht.getPapers(Ce),ht.getExamHistory(Ce),ht.getProgress(),ht.getFields(),ht.getLicenseStatus().catch(()=>({})),ht.getVerificationReport().catch(()=>({}))]);m(Ge),p(k),w(et.papers||[]),T(Qe.attempts||[]),qe.progress&&M(qe.progress),ye.fields&&l(ye.fields),ot.license&&x(ot.license),Oe.report&&N(Oe.report),ht.getMlMetrics(Ce).then(f).catch(()=>{})}catch(Ge){U(Ge.message)}};K.useEffect(()=>{ce(r)},[r]),K.useEffect(()=>{let Ce=!0;ht.startStudySession(r).then(et=>{var ye,ot;if(!Ce)return;const Qe=(ye=et.session)==null?void 0:ye.sessionId,qe=new Date(((ot=et.session)==null?void 0:ot.startedAt)||Date.now());he.current=Qe,j(Qe),ne(qe),Ie(Math.max(0,Math.round((Date.now()-qe.getTime())/1e3))),ht.getStudyCalendar().then(ve).catch(()=>{})}).catch(()=>{});const Ge=setInterval(()=>{Ie(et=>et+1)},1e3),k=()=>{if(he.current&&navigator.sendBeacon){const et=new Blob([JSON.stringify({sessionId:he.current})],{type:"application/json"});navigator.sendBeacon("/api/sessions/end",et)}};return window.addEventListener("beforeunload",k),()=>{Ce=!1,clearInterval(Ge),window.removeEventListener("beforeunload",k)}},[]),K.useEffect(()=>{if(!H)return;const Ce=setInterval(()=>{ht.heartbeatStudySession(H,r).catch(()=>{})},15e3);return()=>clearInterval(Ce)},[H,r]),K.useEffect(()=>{let Ce=!0;const Ge=async()=>{var et;try{const[Qe,qe]=await Promise.all([ht.getSystemMetrics().catch(()=>null),(et=window.electronAPI)!=null&&et.getSystemMetrics?window.electronAPI.getSystemMetrics().catch(()=>null):Promise.resolve(null)]);if(!Ce||!Qe)return;const ye=typeof performance<"u"&&performance.memory?Math.round(performance.memory.usedJSHeapSize/(1024*1024)*10)/10:0,ot=Math.round(((Qe.appRamMb||0)+((qe==null?void 0:qe.electronRamMb)||0)+(qe?0:ye))*10)/10,Oe=Math.min(100,Math.round(((Qe.appCpuPct||0)+((qe==null?void 0:qe.electronCpuPct)||0))*10)/10),G=Qe.systemRamTotalMb>0?Math.min(100,Math.round(ot/Qe.systemRamTotalMb*1e3)/10):0;De({ramMb:ot,ramPct:G,cpuPct:Oe,heapMb:Qe.heapUsedMb||0,cores:Qe.cpuCores||1,isElectron:!!qe})}catch{}};Ge();const k=setInterval(Ge,2500);return()=>{Ce=!1,clearInterval(k)}},[]);const ze=()=>{H?ht.heartbeatStudySession(H,r).then(()=>ht.getStudyCalendar().then(ve)).catch(()=>ht.getStudyCalendar().then(ve).catch(()=>{})):ht.getStudyCalendar().then(ve).catch(()=>{})},Fe=async Ce=>{s(Ce),U(""),await ht.saveProgress({selectedField:Ce}).catch(()=>{})},Xe=async Ce=>{const Ge=g.completedSteps||[],k=Ge.includes(Ce)?Ge.filter(et=>et!==Ce):[...Ge,Ce];M(et=>({...et,completedSteps:k})),await ht.saveProgress({completedSteps:k}).catch(()=>{})},rt=async Ce=>{const Ge=g.completedTopics||[],k=Ge.includes(Ce)?Ge.filter(et=>et!==Ce):[...Ge,Ce];M(et=>({...et,completedTopics:k})),await ht.saveProgress({completedTopics:k}).catch(()=>{})},$=async Ce=>{M(Ge=>({...Ge,candidateName:Ce})),await ht.saveProgress({candidateName:Ce}).catch(()=>{})},se=async Ce=>{const Ge=await ht.saveProgress(Ce);Ge.progress&&M(Ge.progress)},pe=async Ce=>{const Ge=await ht.verifyLicense(Ce),k=await ht.getLicenseStatus();return k.license&&x(k.license),Ge},je=Ce=>{u(Ge=>Ge.some(k=>k.qid===Ce.qid)?Ge.filter(k=>k.qid!==Ce.qid):[Ce,...Ge])},He=async Ce=>{V(!0),U("");try{const{attempt:Ge}=await ht.startExam({field:r,...Ce,candidateName:(g==null?void 0:g.candidateName)||"John Smith"});P(Ge)}catch(Ge){U(Ge.message)}finally{V(!1)}},jt=async(Ce,Ge)=>{if(Ce==="resume-attempt"&&Ge){V(!0);try{const{attempt:k}=await ht.getExamAttempt(Ge);P(k)}catch(k){U(k.message)}finally{V(!1)}return}e(Ce),window.scrollTo({top:0,behavior:"smooth"})},xt=((bt=o.find(Ce=>Ce.field===r))==null?void 0:bt.fieldName)||(d==null?void 0:d.fieldName)||r;return R?a.jsx(db,{initialAttempt:R,onExitToStudio:()=>{P(null),ce(r)}}):a.jsxs("div",{className:"prism-shell",children:[a.jsx("div",{className:"prism-orb prism-orb-1"}),a.jsx("div",{className:"prism-orb prism-orb-2"}),a.jsxs("header",{className:"prism-static-bar no-print",children:[a.jsxs("div",{className:"prism-brand",children:[a.jsx("div",{className:"prism-brand-badge",children:r}),a.jsx(fb,{activeField:r,fieldsList:o,onSelect:Fe})]}),a.jsxs("nav",{className:"prism-nav-pills",children:[a.jsxs("button",{className:`prism-pill ${t==="home"?"active":""}`,onClick:()=>e("home"),children:[a.jsx(o1,{size:13})," Home"]}),a.jsxs("button",{className:`prism-pill ${t==="syllabus"?"active":""}`,onClick:()=>e("syllabus"),children:[a.jsx(Ai,{size:13})," Syllabus"]}),a.jsxs("button",{className:`prism-pill ${t==="papers"?"active":""}`,onClick:()=>e("papers"),children:[a.jsx(hh,{size:13})," Papers & Solve"]}),a.jsxs("button",{className:`prism-pill ${t==="ml"?"active":""}`,onClick:()=>e("ml"),children:[a.jsx(Ed,{size:13})," ML & Rank"]}),a.jsxs("button",{className:`prism-pill ${t==="vault"?"active":""}`,onClick:()=>e("vault"),children:[a.jsx(mh,{size:13})," Vault"]}),a.jsxs("button",{className:`prism-pill ${t==="calendar"?"active":""}`,onClick:()=>e("calendar"),children:[a.jsx(uh,{size:13})," Calendar"]})]}),a.jsxs("div",{className:"prism-bar-actions",children:[a.jsxs("button",{className:"prism-tag blue",style:{cursor:"pointer",fontFamily:"monospace",padding:"6px 10px"},onClick:()=>e("calendar"),title:`Session started at ${q.toLocaleTimeString()} — Click to open Study Calendar`,children:[a.jsx("span",{className:"prism-live-dot"}),a.jsx(dh,{size:13}),mb(fe)]}),a.jsxs("button",{className:"btn-prism-primary",style:{padding:"8px 14px",fontSize:12.5},disabled:O,onClick:()=>He({field:r,mode:"ml-mock-2027"}),children:[a.jsx(eo,{size:14}),O?"Launching...":"Exam Center"]}),a.jsx(pb,{candidateName:(g==null?void 0:g.candidateName)||"John Smith",activeField:r,theme:n,onToggleTheme:()=>i(Ce=>Ce==="dark"?"light":"dark"),license:A,onOpenSettings:()=>I(!0),onOpenCalendar:()=>e("calendar"),onOpenSubscription:()=>{e("home"),setTimeout(()=>{var Ce;(Ce=document.getElementById("subscription-panel"))==null||Ce.scrollIntoView({behavior:"smooth",block:"center"})},120)}})]})]}),a.jsxs("main",{className:"prism-container",children:[B&&a.jsx("div",{className:"glass-card",style:{padding:"12px 18px",marginBottom:18,borderColor:"rgba(239,68,68,0.45)",color:"#ef4444",fontWeight:600},children:B}),a.jsxs("div",{className:"prism-page-enter",children:[t==="home"&&a.jsx(tb,{activeField:r,fieldName:xt,health:h,syllabus:d,mlMetrics:v,license:A,onVerifyLicense:pe,verificationReport:S,progress:g,history:_,onToggleStep:Xe,onToggleTopic:rt,onUpdateName:$,onStartExam:He,onNavigate:jt,loadingExam:O}),t==="syllabus"&&a.jsx(nb,{activeField:r,fieldName:xt,syllabus:d,onStartExam:He,loadingExam:O}),t==="papers"&&a.jsx(ib,{field:r,fieldName:xt,papers:y,contentSettings:g==null?void 0:g.contentSettings,bookmarks:c,onToggleBookmark:je,onStartExam:He,loadingExam:O}),t==="ml"&&a.jsx(sb,{activeField:r,fieldName:xt,mlMetrics:v,verificationReport:S,onRetrained:()=>ce(r)}),t==="vault"&&a.jsx(ob,{bookmarks:c,onRemoveBookmark:Ce=>u(Ge=>Ge.filter(k=>k.qid!==Ce)),onClearBookmarks:()=>u([])}),t==="calendar"&&a.jsx(cb,{calendarData:ee,sessionStartTime:q,elapsedSeconds:fe,activeField:r,onRefresh:ze})]},t)]}),D&&a.jsx(hb,{progress:g,onSave:se,onClose:()=>I(!1)}),a.jsxs("footer",{className:"app-telemetry-bar","aria-label":"Application Resource Monitor",children:[a.jsxs("div",{className:"app-telemetry-left",children:[a.jsx("span",{className:"telemetry-dot"}),a.jsxs("span",{className:"telemetry-label",children:["GATE 2027 Studio • ",oe!=null&&oe.isElectron?"Electron Desktop":"Web Mode"," • ",r]})]}),a.jsxs("div",{className:"app-telemetry-metrics",children:[a.jsxs("div",{className:"telemetry-pill",title:"Total RAM used by application",children:[a.jsx(c1,{size:13,className:"telemetry-icon-ram"}),a.jsx("span",{children:"App RAM:"}),a.jsx("strong",{children:oe?`${oe.ramMb.toFixed(1)} MB`:"—"}),a.jsxs("span",{className:"telemetry-sub",children:["(",oe?`${oe.ramPct.toFixed(1)}%`:"—",")"]}),a.jsx("span",{className:"telemetry-mini-track",children:a.jsx("span",{className:"telemetry-mini-fill ram",style:{width:`${Math.min(100,Math.max(4,((oe==null?void 0:oe.ramPct)||0)*4))}%`}})})]}),a.jsxs("div",{className:"telemetry-pill",title:`CPU usage across ${(oe==null?void 0:oe.cores)??1} cores`,children:[a.jsx(fh,{size:13,className:"telemetry-icon-cpu"}),a.jsx("span",{children:"App CPU:"}),a.jsx("strong",{children:oe?`${oe.cpuPct.toFixed(1)}%`:"—"}),a.jsx("span",{className:"telemetry-mini-track",children:a.jsx("span",{className:"telemetry-mini-fill cpu",style:{width:`${Math.min(100,Math.max(4,(oe==null?void 0:oe.cpuPct)||0))}%`}})})]}),a.jsxs("div",{className:"telemetry-pill telemetry-hide-sm",title:"Node.js V8 Heap Used",children:[a.jsx(ux,{size:13,style:{color:"#a78bfa"}}),a.jsx("span",{children:"Heap:"}),a.jsx("strong",{children:oe?`${oe.heapMb.toFixed(1)} MB`:"—"})]})]})]})]})}Nu.createRoot(document.getElementById("root")).render(a.jsx(Pv.StrictMode,{children:a.jsx(gb,{})}));
